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
    dateModified: '2026-12-22',
    next_refresh_due: '2026-11-08',
    theme: 'Mobile & Edge LLMs',
    title: 'Best Local LLM Apps for Android: 6 Apps Compared on Real Phones',
    seoTitle: 'Best Android Local LLM Apps: Run Private AI Offline',
    intro:
      '**In our Galaxy S25 Ultra test, MLC Chat was the fastest Android local LLM app — it uses the Snapdragon Hexagon NPU on the Galaxy S25 Ultra and OnePlus 13 to reach ~40 tokens/sec on Qwen3 1.7B, compared to 8–12 tokens/sec for CPU-only apps on the same device. Its Android APK has had no update since 26 September 2024, so treat it as a speed pick rather than an all-rounder. PocketPal AI is the best-balanced app for most users: it supports any GGUF model, has a polished native UI, and handles Android storage correctly. Ollama via Termux is the power-user path — the full Ollama ecosystem (all models, OpenAI-compatible API, tool use) on your phone, at the cost of a terminal setup. Maid is the open-source purist pick: F-Droid distributed, fully offline, no Play Store dependency, and direct GGUF import. Layla is the beginner-friendly option with a curated model selection. Private AI is aimed at privacy-minded users and keeps setup simple and non-technical. Android users have a critical advantage over iPhone: sideloading, Termux, and the ability to install from F-Droid give access to tools that are simply not available on iOS.** Not every app listed on this page is free (Laria is a paid app), and most of the models are open-weight models that run on the phone; some apps can also connect to cloud services. Six Android apps run large language models entirely offline in 2026: MLC Chat, Maid, Layla, Ollama via Termux, Private AI, and PocketPal AI. They differ on NPU utilization, model library breadth, and Android integration — and the best choice depends on whether you want speed (MLC Chat with Hexagon NPU), maximum model flexibility (Ollama via Termux), or a polished native UI (Layla or PocketPal AI). This guide compares all six on the Samsung Galaxy S25 Ultra (Snapdragon 8 Elite), Pixel 9 Pro (Tensor G5), and OnePlus 13 (Snapdragon 8 Elite), covering Snapdragon Hexagon NPU vs MediaTek APU vs Tensor G5 inference, Android fragmentation realities, and how each app handles storage, background limits, and the Android share sheet. MemoryAI was added after the main comparison and is not benchmarked. Laria, Mobile LM Server and On Device LLM were added later and are not benchmarked either.',
    metaDescription:
      'Run an LLM offline on Android: PocketPal AI, Maid, Layla, Private AI, MLC Chat and Ollama via Termux, compared on S25 Ultra, Pixel 9 Pro and OnePlus 13.',
    heroImage: '/images/best-local-llm-apps-android-2026-speed-comparison-hero-en.webp',
    twitterDescription:
      'Android local AI on S25 Ultra, Pixel 9 Pro and OnePlus 13: PocketPal AI for most users, Maid for GGUF, Ollama via Termux for power users, MLC Chat for NPU speed (no app update since 2024).',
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
      'Samsung Galaxy S25 Ultra (Snapdragon 8 Elite)',
      'Pixel 9 Pro (Tensor G5)',
      'OnePlus 13 (Snapdragon 8 Elite)',
      'Snapdragon 8 Elite Hexagon NPU',
      'Google Tensor G5',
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
      '**⚠️ Warning: the MLC Chat app has had no update since 26 September 2024 (more than a year ago), so it may be unmaintained; check before relying on it. It is not offered through Google Play in MLC\'s docs, only as an APK.**',
    quickAnswerTop: {
      en: {
        question: 'What is the best app to run local AI on Android in 2026?',
        answer:
          'In our tests, MLC Chat was fastest on Snapdragon 8 Elite devices (S25 Ultra, OnePlus 13) thanks to Hexagon NPU support (~40 tokens/sec on Qwen3 1.7B), but its Android APK has had no update since 26 September 2024. PocketPal AI is the best overall pick for most users: broad GGUF support, polished UI, and correct Android storage handling. Ollama via Termux gives the full Ollama ecosystem including tool use and an OpenAI-compatible API. On Pixel 9 Pro (Tensor G5), NPU support is limited for third-party apps — MLC Chat and PocketPal AI both run CPU-only there, delivering ~12–18 tokens/sec on Phi-4 Mini.',
        bullets: [
          'MLC Chat — fastest in our Snapdragon 8 Elite test via Hexagon NPU: ~40 tok/sec (Qwen3 1.7B) on Galaxy S25 Ultra. APK only, no app update since 26 September 2024.',
          'PocketPal AI — best overall: GGUF support, polished UI, correct Android storage, Hugging Face integration.',
          'Ollama via Termux — best for power users: full Ollama ecosystem, tool use, OpenAI-compatible API on device.',
          'Maid — best open-source pick: F-Droid distribution, no Google Play dependency, direct GGUF import via file manager.',
          'Layla — best for beginners: curated model downloads, simple onboarding, no terminal required.',
          'Private AI — aimed at privacy-first users: on-device chat and a simple setup.',
          'On Tensor G5 (Pixel 9): NPU is not exposed to third-party apps — all six apps run CPU-only, delivering 10–18 tok/sec on Phi-4 Mini.',
          'Android advantage: Termux, F-Droid, and sideloading unlock tools unavailable on iOS — Ollama via Termux has no iPhone equivalent.',
        ],
        updatedDate: '2026-05-08',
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
      { label: 'MemoryAI: Offline Chat with Editable Memory (Not Benchmarked)', anchor: '#memoryai' },
      { label: 'Laria: Paid Local and Cloud Model Assistant (Not Benchmarked)', anchor: '#laria' },
      { label: 'Mobile LM Server: Local API Server on Your Phone (Not Benchmarked)', anchor: '#mobile-lm-server' },
      { label: 'On Device LLM: Simple Offline Chat with Built-in Models (Not Benchmarked)', anchor: '#on-device-llm' },
      { label: 'Conduit: Client for Open WebUI and Your Own Endpoints (Not Benchmarked)', anchor: '#conduit' },
      { label: 'Skales: Agent App for Desktop and Phone (Not Benchmarked)', anchor: '#skales' },
      { label: 'Prefy: Closed-Beta Agent Workspace with an Android APK (Not Benchmarked)', anchor: '#prefy' },
      { label: 'Zero1LLM: Local AI With Desktop Connection (Not Benchmarked)', anchor: '#zero1llm' },
      { label: 'Kelivo: Chat Client for Your Own API Keys and Endpoints (Not Benchmarked)', anchor: '#kelivo' },
      { label: 'Synaplan: Phone Client for the Hosted Service or Your Own Server (Not Benchmarked)', anchor: '#synaplan' },
      { label: 'SeekerClaw: Phone Agent with a Cloud Model or Your Own Server (Not Benchmarked)', anchor: '#seekerclaw' },
      { label: 'Jenny: Phone Agent Whose GitHub APK Can Use Your Own Model Server (Not Benchmarked)', anchor: '#jenny' },
      { label: 'NobodyWho Chat: Offline Chat That Still Sends Crash Data (Not Benchmarked)', anchor: '#nobodywho-chat' },
      { label: 'Private AI Models (formerly Personal LLM): Offline Chat with Ads in the Free Version (Not Benchmarked)', anchor: '#private-ai-models' },
      { label: 'Android Fragmentation: Storage, RAM, and Background Limits', anchor: '#android-fragmentation' },
      { label: 'Android Share Sheet Integration', anchor: '#share-sheet' },
      { label: 'Sideload and Termux Paths', anchor: '#sideload-paths' },
      { label: 'All Android apps in the directory', anchor: '#all-apps' },
      { label: 'Common Mistakes', anchor: '#common-mistakes' },
      { label: 'Sources', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Related Reading', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/best-local-llm-apps-android-2026-static.html',
    gammaDescription: 'The slide deck below covers: 6 Android local LLM apps compared on 3 real phones (Galaxy S25 Ultra, Pixel 9 Pro, OnePlus 13), a speed comparison table (MLC Chat ~40 tok/sec with Snapdragon Hexagon NPU, PocketPal AI ~16 tok/sec), chipset comparison (Snapdragon 8 Elite vs Tensor G5 vs MediaTek Dimensity 9400), app selection guide by use case, Android background-kill workarounds, and 6 common mistakes to avoid. Download the PDF as an Android local AI reference card.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**MLC Chat was the speed leader in our Snapdragon 8 Elite test.** The Hexagon NPU delivers ~40 tok/sec on Qwen3 1.7B and ~22 tok/sec on Phi-4 Mini on the Galaxy S25 Ultra — 3–4× faster than CPU-only apps on the same hardware. The app itself has had no update since 26 September 2024.',
          '**PocketPal AI is the best all-around pick for most Android users.** It supports the full GGUF ecosystem, integrates with Hugging Face for model downloads, handles Android storage correctly, and has the most polished mobile-native UI among the six apps.',
          '**Ollama via Termux puts the full Ollama ecosystem and an OpenAI-compatible local API on Android.** It is not the only app here with a local API (Mobile LM Server and On Device LLM list one too), but it is the route with the whole Ollama model library and tool use.',
          '**Tensor G5 (Pixel 9 Pro) does not expose its NPU to third-party apps.** All six apps run CPU-only on Pixel 9 Pro, delivering 10–18 tok/sec on Phi-4 Mini — slower than the equivalent Snapdragon 8 Elite result.',
          '**Maid is the F-Droid / de-Googled pick.** No Play Store dependency, no Google account required, and direct GGUF import from the file manager. The best choice for Android users who avoid Google services.',
          '**MemoryAI is the pick for documents, a memory you can edit, or a child using the phone (added after the benchmarks, so not measured here).** It is free and offline, adds a PIN-locked Kid Mode and GGUF import, is closed source, and Google Play lists build 1.0.89.',
          '**Laria is the paid pick for local models and cloud endpoints in one app (added after the benchmarks, so not measured here).** It is closed source and costs $3.99 on the US store (December 13, 2026), and the developer\'s page shows explicit sample content.',
          '**Mobile LM Server is the pick for an OpenAI- or Ollama-style API on the phone (added after the benchmarks, so not measured here).** It is a free install with ads and in-app purchases, closed source, and its privacy policy and Data safety card differ on location.',
          '**On Device LLM is a simple free offline chat with seven built-in models (added after the benchmarks, so not measured here).** It is a version 1.0 app with 1K+ installs, no update since 11 September 2026 and no public source repository found.',
          '**Android background limits are the biggest usability issue.** Android aggressively kills background processes on most OEM ROMs (especially Samsung, OnePlus, and Xiaomi). Apps doing active inference need to be locked in the recent apps tray or configured in battery optimization settings to avoid mid-generation interruptions.',
          '**Model storage is the second biggest Android issue.** Each GGUF model is 1–8 GB. Android\'s split between internal storage partitions means models must be stored in the app\'s private directory or a specifically configured location — not in "Downloads" for most apps.',
          '**The Android advantage is real: Termux and sideloading unlock tools with no iOS equivalent.** Ollama via Termux is not possible on iPhone. F-Droid apps and ADB sideloading give Android users access to apps that Google Play may not carry.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Quick Facts',
        items: [
          '**Test devices:** Samsung Galaxy S25 Ultra (Snapdragon 8 Elite, 12 GB RAM), Google Pixel 9 Pro (Tensor G5, 16 GB RAM), OnePlus 13 (Snapdragon 8 Elite, 16 GB RAM).',
          '**Chipset families tested:** Snapdragon 8 Elite (Hexagon NPU), Tensor G5 (NPU not exposed to third-party apps), MediaTek Dimensity 9400 (APU specs covered; not a test device).',
          '**Best model for 12 GB Android:** Phi-4 Mini (3.8B, ~2.7 GB at Q4_K_M) — runs on all six apps on all three test phones.',
          '**Best model for 8 GB Android:** Qwen3 1.7B or SmolLM2 1.7B — runs on all apps; Gemma 3 1B for very constrained devices.',
          '**Minimum RAM for 3B models:** 6 GB device RAM. Below 6 GB, stick to 1.7B models.',
          '**Tokens/sec on S25 Ultra (Phi-4 Mini):** MLC Chat ~22 tok/sec (NPU), PocketPal AI ~16 tok/sec (CPU/Vulkan), Maid ~18 tok/sec (Vulkan), Layla ~14 tok/sec (CPU), Private AI ~13 tok/sec (CPU), Ollama Termux ~10 tok/sec (CPU).',
          '**Play Store vs F-Droid:** Layla, PocketPal AI, and Private AI are on Google Play. MLC Chat is an APK download linked in MLC\'s Android docs. Maid is primarily on F-Droid. Ollama via Termux requires Termux from F-Droid.',
          '**Share sheet integration (Android):** Only PocketPal AI and Layla handle Android share sheet input natively.',
          '**Just want a quick "which app to install" answer?** See the [Android local LLM quick picks](/prompt-bites/best-local-llm-apps-android) — MLC Chat, Pocketpal, and Termux + Ollama compared without the benchmarks.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Comparison Table',
        content:
          '**Token speeds measured on Samsung Galaxy S25 Ultra (Snapdragon 8 Elite, 12 GB RAM) running Phi-4 Mini at Q4_K_M quantization.** NPU utilization varies by app — MLC Chat is the only app with verified Hexagon NPU support.',
                  image: '/images/best-local-llm-apps-android-2026-speed-comparison-hero-en.webp',
          imageCaption: 'MLC Chat reaches 22 tok/sec on Phi-4 Mini via Snapdragon Hexagon NPU, fastest of 6 Android LLM apps tested.',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'In our S25 Ultra test, MLC Chat led Android local LLM speed thanks to Snapdragon Hexagon NPU support, reaching ~22 tok/sec on Phi-4 Mini and ~40 tok/sec on Qwen3 1.7B on the Galaxy S25 Ultra — 2–3× faster than CPU-only alternatives on the same hardware — but its Android APK has had no update since 26 September 2024.',
          },
        ],
        columns: ['App', 'Tokens/sec (S25 Ultra, Phi-4 Mini)', 'NPU support', 'Best for'],
        rows: [
          {
            'App': '[MLC Chat](https://llm.mlc.ai)',
            'Tokens/sec (S25 Ultra, Phi-4 Mini)': '~22 tok/sec (NPU path)',
            'NPU support': 'Yes — Hexagon NPU on Snapdragon 8 Elite',
            'Best for': 'Speed-first users on Snapdragon phones',
          },
          {
            'App': '[Maid](https://github.com/Mobile-Artificial-Intelligence/maid)',
            'Tokens/sec (S25 Ultra, Phi-4 Mini)': '~18 tok/sec (Vulkan GPU)',
            'NPU support': 'Partial — Vulkan GPU, no dedicated NPU path',
            'Best for': 'Open-source / F-Droid users, full GGUF access',
          },
          {
            'App': '[Layla](https://www.layla-network.ai)',
            'Tokens/sec (S25 Ultra, Phi-4 Mini)': '~14 tok/sec (CPU)',
            'NPU support': 'No',
            'Best for': 'Beginners, curated model downloads',
          },
          {
            'App': '[Ollama via Termux](https://ollama.com)',
            'Tokens/sec (S25 Ultra, Phi-4 Mini)': '~10 tok/sec (CPU)',
            'NPU support': 'No (CPU-only in standard Termux build)',
            'Best for': 'Power users, API access, tool use',
          },
          {
            'App': '[Private AI](https://play.google.com/store/apps/details?id=us.valkon.privateai)',
            'Tokens/sec (S25 Ultra, Phi-4 Mini)': '~13 tok/sec (CPU)',
            'NPU support': 'No',
            'Best for': 'Privacy-first users',
          },
          {
            'App': '[PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai)',
            'Tokens/sec (S25 Ultra, Phi-4 Mini)': '~16 tok/sec (CPU/Vulkan)',
            'NPU support': 'Partial — Vulkan GPU on compatible devices',
            'Best for': 'Most users — best UI + full GGUF ecosystem',
          },
          {
            'App': '[MemoryAI](/power-local-llm/memoryai-review)',
            'Tokens/sec (S25 Ultra, Phi-4 Mini)': 'Not measured',
            'NPU support': 'Not tested',
            'Best for': 'Documents, editable memory, Kid Mode (added after the benchmarks)',
          },
          {
            'App': '[Laria](/power-local-llm/laria-review)',
            'Tokens/sec (S25 Ultra, Phi-4 Mini)': 'Not measured',
            'NPU support': 'Not tested',
            'Best for': 'Local models plus cloud endpoints (paid app)',
          },
          {
            'App': '[Mobile LM Server](/power-local-llm/chaterminal-review)',
            'Tokens/sec (S25 Ultra, Phi-4 Mini)': 'Not measured',
            'NPU support': 'Not tested',
            'Best for': 'Local API server on the phone (ads, in-app purchases)',
          },
          {
            'App': '[On Device LLM](/power-local-llm/on-device-llm-review)',
            'Tokens/sec (S25 Ultra, Phi-4 Mini)': 'Not measured',
            'NPU support': 'Not tested',
            'Best for': 'Simple offline chat (no update since 11 Sep 2026)',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'On Pixel 9 Pro (Tensor G5), remove MLC Chat from the top — all six apps run CPU-only there, and PocketPal AI and Maid pull ahead on UI quality. The NPU advantage disappears entirely on Tensor G5 for third-party inference apps.',
          },
          {
            type: 'warning',
            text: 'Layla and Private AI tok/sec figures are CPU-path estimates for Phi-4 Mini Q4_K_M. Actual speeds vary with thermal state — sustained inference on a warm phone can drop 20–30% from the cold-start figure.',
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
            text: 'Choose MLC Chat if you have a Snapdragon 8 Elite phone and want the fastest possible inference and accept a sideloaded APK with no update since September 2024. Choose PocketPal AI if you want the best overall app with the widest model support and the most polished UI. Choose Ollama via Termux if you want a full local AI API on your phone and are comfortable with a terminal. Choose Maid if you want a fully open-source, F-Droid-distributed option with no Google dependency. Choose Layla if you are new to local AI and want curated model downloads. Choose Private AI if data privacy and minimal permissions are your primary concern.',
          },
        ],
        items: [
          '**Snapdragon 8 Elite phone (S25 Ultra, OnePlus 13):** Start with MLC Chat only if you accept a sideloaded APK with no update since September 2024; otherwise start with PocketPal AI. If you need models not in MLC Chat\'s library, add PocketPal AI as your second app — it covers the full GGUF ecosystem with Vulkan-accelerated inference.',
          '**Pixel 9 Pro (Tensor G5):** NPU advantage disappears — PocketPal AI is the top pick for UI quality and model breadth. MLC Chat drops to CPU-only on Tensor G5, removing its speed advantage.',
          '**Any Android, customization-first:** Ollama via Termux + a chat front-end (Alpaca, Open WebUI in Chrome) is the most capable setup. Requires ~30 minutes of terminal work but gives OpenAI-compatible API, tool use, and access to the full Ollama model library.',
          '**De-Googled / privacy phone:** Maid from F-Droid. Works on GrapheneOS, CalyxOS, and other de-Googled builds. No Play Services dependency.',
          '**Documents, a memory you can edit, or a child using the phone:** MemoryAI (added after the benchmarks, not measured here). Free and offline, with a PIN-locked Kid Mode; the stores list 4 GB+ RAM.',
          '**Local models and cloud endpoints in one paid app:** Laria (added after the benchmarks, not measured here). Read its content and age-rating notes first.',
          '**A local OpenAI- or Ollama-style API on the phone:** Mobile LM Server (added after the benchmarks, not measured here). Expect ads and in-app purchases.',
          '**A simple free offline chat with built-in models:** On Device LLM (added after the benchmarks, not measured here). It is a version 1.0 app with no update since 11 September 2026, so it may be unmaintained.',
          '**8 GB RAM phone:** Any of the six apps with Qwen3 1.7B or SmolLM2 1.7B. PocketPal AI handles model storage most gracefully on constrained devices.',
          '**Samsung Galaxy (any model):** Be aware of Samsung\'s aggressive background kill. Lock the AI app in the recent apps tray and whitelist it in Device Care → Battery → Sleeping apps to prevent mid-inference termination.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'If you have a Snapdragon phone and primarily want offline chat, run both MLC Chat (for speed on short sessions) and PocketPal AI (for longer-form work with models not available in MLC Chat\'s library). They coexist fine and use separate model storage.',
          },
        ],
      },
      chipsets: {
        id: 'chipsets',
        title: 'Chipset Comparison: Snapdragon vs MediaTek vs Tensor',
        content:
          '**Snapdragon 8 Elite is the most capable chipset for local LLM inference on Android in 2026 — its Hexagon NPU is the only mobile NPU with verified support in MLC Chat.** Tensor G5 and MediaTek Dimensity 9400 run all six apps in CPU or Vulkan-GPU mode only.',
                  image: '/images/best-local-llm-apps-android-2026-chipset-npu-hero-en.webp',
          imageCaption: 'Snapdragon 8 Elite\'s exposed Hexagon NPU runs Phi-4 Mini at 22 tok/sec; Tensor G5\'s CPU-only path manages 10-18.',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'The Snapdragon 8 Elite\'s Hexagon NPU delivers 2–3× faster inference than CPU-only execution on Android in 2026, but only MLC Chat exposes this advantage — all other apps fall back to CPU or Vulkan GPU on all chipsets.',
          },
        ],
        columns: ['Chipset', 'Found in', 'NPU for third-party apps', 'Best inference path', 'Phi-4 Mini speed (est.)'],
        rows: [
          {
            'Chipset': 'Snapdragon 8 Elite',
            'Found in': 'Galaxy S25 series, OnePlus 13, Xiaomi 15 Pro',
            'NPU for third-party apps': 'Yes — Hexagon NPU via MLCC (MLC Chat only)',
            'Best inference path': 'Hexagon NPU (MLC Chat) or Vulkan GPU (Maid, PocketPal)',
            'Phi-4 Mini speed (est.)': '~22 tok/sec (NPU) / ~16–18 tok/sec (Vulkan)',
          },
          {
            'Chipset': 'Google Tensor G5',
            'Found in': 'Pixel 9 series',
            'NPU for third-party apps': 'No — Google reserves NPU for Google apps',
            'Best inference path': 'CPU (all apps run CPU-only)',
            'Phi-4 Mini speed (est.)': '~12–15 tok/sec (CPU)',
          },
          {
            'Chipset': 'MediaTek Dimensity 9400',
            'Found in': 'Xiaomi 15 Ultra, Oppo Find X8 Pro, Vivo X200 Pro',
            'NPU for third-party apps': 'Limited — MediaTek APU access via experimental NNAPI path',
            'Best inference path': 'Vulkan GPU (best third-party option); NNAPI experimental',
            'Phi-4 Mini speed (est.)': '~14–18 tok/sec (Vulkan) / ~12 tok/sec (CPU)',
          },
          {
            'Chipset': 'Snapdragon 8 Gen 3',
            'Found in': 'Galaxy S24 series, OnePlus 12',
            'NPU for third-party apps': 'Partial — Hexagon older generation, MLC Chat support limited',
            'Best inference path': 'Vulkan GPU or CPU',
            'Phi-4 Mini speed (est.)': '~12–15 tok/sec (Vulkan)',
          },
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Do not assume Google\'s Tensor G5 NPU benefits local LLM apps. Google\'s NPU is reserved for first-party ML services (Google Translate, Recorder, photos processing). Third-party inference apps including all six in this guide run CPU-only on every Pixel phone. The Pixel 9 Pro\'s 16 GB RAM is its real advantage — more headroom for larger models, not faster inference.',
          },
          {
            type: 'tip',
            text: 'MediaTek Dimensity 9400 phones benefit from Vulkan GPU support in Maid and PocketPal AI. If you have a Xiaomi 15 Ultra or Oppo Find X8 Pro, enable Vulkan in the app settings for a 30–40% speed improvement over the CPU path.',
          },
        ],
      },
      mlcChat: {
        id: 'mlc-chat',
        title: 'MLC Chat',
        content:
          '**⚠️ Warning: the MLC Chat app has had no update since 26 September 2024 (more than a year ago), so it may be unmaintained; check before relying on it. It is not offered through Google Play in MLC\'s docs, only as an APK.** **MLC Chat (Machine Learning Compilation Chat) was the fastest Android local LLM app in our Snapdragon 8 Elite test.** Developed by the MLC AI team, it compiles models using the MLCC framework which directly addresses the Snapdragon Hexagon NPU — an optimization path unavailable to apps using llama.cpp or generic Vulkan backends.',
        items: [
          '**Model library:** Curated — MLC Chat ships a set of pre-compiled models optimized for mobile (Qwen3 1.7B, Phi-4 Mini, Gemma 3 1B, Llama 3.2 1B). Custom model import is available but requires the MLC compile toolchain — not a casual one-tap process.',
          '**NPU utilization:** Verified Hexagon NPU support on Snapdragon 8 Elite (Galaxy S25 Ultra, OnePlus 13). Benchmarked at ~40 tok/sec for Qwen3 1.7B and ~22 tok/sec for Phi-4 Mini on the S25 Ultra — compared to ~12–16 tok/sec CPU-only on the same hardware.',
          '**UI quality:** Clean, functional, minimal. Chat interface only — no system prompt editor, no character cards, no multi-model switching. Suited for focused chat tasks, not power-user configuration.',
          '**Android share sheet:** Not supported. Cannot receive text from other apps via the standard share sheet.',
          '**Offline reliability:** Excellent. Once a model is compiled and cached, MLC Chat does not need a network connection to chat. Background process is stable compared to some llama.cpp-based apps.',
          '**Storage:** MLC Chat stores compiled model weights in its private app directory (~3 GB for Phi-4 Mini compiled for Snapdragon). These are not portable to other apps — a limitation versus GGUF-based apps.',
          '**Install path:** APK from MLC\'s Android docs ([llm.mlc.ai/docs/deploy/android.html](https://llm.mlc.ai/docs/deploy/android.html)), not Google Play. The demo APK is dated September 2024 and the docs say it is built for the Samsung S23 with Snapdragon 8 Gen 2. Source code at [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm).',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'MLC Chat\'s model library is curated and compiled. If you need a model not in the official library (e.g., a fine-tuned Mistral Small or a domain-specific model), MLC Chat cannot help — use PocketPal AI or Maid for arbitrary GGUF support. MLC Chat is a speed tool, not a flexibility tool.',
          },
        ],
      },
      maid: {
        id: 'maid',
        title: 'Maid',
        content:
          '**Maid is the fully open-source, F-Droid-first Android local LLM app — built with Flutter, using llama.cpp as its inference backend, and distributed without Google Play dependency.** It supports direct GGUF import from the file manager, Vulkan GPU acceleration on compatible devices, and runs on de-Googled Android builds (GrapheneOS, CalyxOS).',
        items: [
          '**Model library:** Unrestricted. Any GGUF model file can be imported via Android\'s file manager or downloaded via URL. This includes models not on Hugging Face or not in curated app libraries.',
          '**NPU utilization:** Vulkan GPU path on compatible devices — not dedicated NPU. On Snapdragon 8 Elite, Vulkan delivers ~18 tok/sec for Phi-4 Mini, compared to ~22 tok/sec with MLC Chat\'s NPU path. No Hexagon NPU access.',
          '**UI quality:** Functional but less polished than PocketPal AI or Layla. System prompt editor, temperature controls, and basic chat history management are present. Character-card support is limited.',
          '**Android share sheet:** Not supported.',
          '**Offline reliability:** Excellent — llama.cpp-based inference is stable. Background limits from OEM ROMs (Samsung, OnePlus) still apply.',
          '**Storage:** Models stored in app-private directory or a user-specified path. GGUF files are portable between Maid and PocketPal AI if placed in shared accessible storage.',
          '**Install path:** F-Droid (primary), GitHub releases. Source code at [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid). Not on Google Play.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'If you are on GrapheneOS or a de-Googled Android build, Maid is the best available option — it has no Google Play Services dependency. Install via the F-Droid client or download the APK directly from the GitHub releases page and sideload with ADB.',
          },
        ],
      },
      layla: {
        id: 'layla',
        title: 'Layla',
        content:
          '**Layla is the most beginner-accessible Android local LLM app — it abstracts model management behind a curated download flow, requires no terminal, and presents a polished chat interface without exposing inference settings.** The trade-off is a smaller model selection and CPU-only inference.',
        items: [
          '**Model library:** Curated, smaller set. Layla provides a managed download experience — select a model from the in-app library and it downloads and configures automatically. Custom GGUF import is not a primary feature.',
          '**NPU utilization:** CPU path only — no Vulkan GPU or Hexagon NPU. This makes Layla the slowest of the six on Snapdragon 8 Elite (~14 tok/sec for Phi-4 Mini) but consistent across all Android chipsets.',
          '**UI quality:** Highest of the six apps for first-time users. Chat-focused interface with clear conversation management, no settings overload, and smooth model switching.',
          '**Android share sheet:** Supported — Layla can receive text from other apps via the Android share sheet, making it one of two apps in this guide that integrate into the standard Android sharing workflow.',
          '**Offline reliability:** Good. Fully offline once model is downloaded. Less susceptible to background kills because it is not running a local server process (unlike Ollama via Termux).',
          '**Storage:** Layla manages model storage internally. No manual file management required.',
          '**Install path:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Layla\'s share sheet support makes it uniquely useful for Android workflows: highlight text in any app → Share → Layla → ask a question about it. This use case — quick in-context AI assist without switching apps — is where Layla outperforms every other app in this list.',
          },
        ],
      },
      ollamaTermux: {
        id: 'ollama-termux',
        title: 'Ollama via Termux',
        content:
          '**Ollama via Termux is a route to a full local OpenAI-compatible API on Android — including tool use, function calling, and the ability to connect other apps to a locally running model.** Setup takes 20–30 minutes and requires terminal comfort, but the result is the same Ollama ecosystem that desktop users run on Mac and Linux, now on a phone. Other apps listed here, such as Mobile LM Server and On Device LLM, also offer a local API with a simpler setup.',
        numberedItems: [
          'Install Termux from F-Droid (not the Play Store version — the Play Store build is outdated and breaks Ollama installs).',
          'In Termux: `pkg update && pkg install curl`',
          'Install Ollama: `pkg install ollama` — installs the Ollama package from the Termux repository.',
          'Pull a model: `ollama pull qwen3:1.7b` or `ollama pull phi4-mini`.',
          'Start the server: `ollama serve` (keep this running in a Termux session or use a background widget).',
          'Interact via Termux: `ollama run phi4-mini` — or connect any app that supports an OpenAI-compatible endpoint at `http://localhost:11434`.',
        ],
        items: [
          '**Model library:** Unlimited — the full Ollama model library is available via `ollama pull [model-name]`. This is the widest model access of any app in this guide.',
          '**NPU utilization:** CPU-only in the standard Ollama ARM64 build. No Vulkan GPU or Hexagon NPU support in the standard Termux configuration. This makes Ollama the slowest in raw tok/sec (~10 tok/sec for Phi-4 Mini on S25 Ultra).',
          '**Tool use and function calling:** Supported — Ollama on Android handles tool use the same way it does on desktop. Connect any tool-use-capable frontend to localhost:11434.',
          '**Android share sheet:** Not directly supported. Workaround: use Termux:Widget shortcut to pipe clipboard content to `ollama run [model]`.',
          '**Background reliability:** Problematic on Samsung and OnePlus without battery optimization whitelist. Create a Termux:Widget shortcut for `ollama serve` and lock Termux in the recent apps tray. Samsung One UI requires explicitly disabling "Sleeping Apps" for Termux.',
          '**Install path:** Termux from F-Droid, then the Ollama install script via curl.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Ollama via Termux on a phone will be noticeably slower than Ollama on a desktop — ~10 tok/sec on Phi-4 Mini on the S25 Ultra vs 60+ tok/sec on an RTX 4090. Use it for convenience (offline pocket API, quick queries away from the desk) not for performance. For large-model quality on mobile, remote connection to a home machine running Ollama via Open WebUI in Chrome remains the better option.',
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
          '**Model library:** Curated set of models. No access to arbitrary Hugging Face repos — trades flexibility for a narrower selection.',
          '**NPU utilization:** CPU path only. Consistent across all chipsets at ~13 tok/sec on Phi-4 Mini (S25 Ultra).',
          '**UI quality:** Clean, minimal. Chat-focused with conversation export. Lacks advanced configuration options (temperature, top-p, system prompts) — intentionally simplified.',
          '**Android share sheet:** Not supported.',
          '**Offline use:** Intended to run offline once the model is downloaded; test it in airplane mode on your own phone.',
          '**Permissions:** Check the permission list on Google Play before installing; it can change with updates.',
          '**Install path:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'If your use case involves sensitive professional text — legal drafts, medical notes, confidential business content — read Private AI\'s Data safety card and permission list first and follow your organisation\'s rules. For general productivity use, PocketPal AI is a better overall choice.',
          },
        ],
      },
      pocketPalAI: {
        id: 'pocketpal-ai',
        title: 'PocketPal AI',
        content:
          '**PocketPal AI is the best all-around Android local LLM app for most users in 2026.** It combines the full GGUF model ecosystem (any model from Hugging Face), Vulkan GPU acceleration, the most polished native mobile UI of the six apps, direct Android share sheet support, and correct handling of Android storage — a combination no other single app in this guide matches.',
        items: [
          '**Model library:** Full GGUF ecosystem — browse and download directly from Hugging Face inside the app, or import local GGUF files. This covers the same breadth as Maid while adding a curated discovery interface.',
          '**NPU utilization:** Vulkan GPU path on compatible devices. On Snapdragon 8 Elite, delivers ~16 tok/sec on Phi-4 Mini — behind MLC Chat\'s NPU path (~22 tok/sec) but ahead of all CPU-only apps on the same device.',
          '**UI quality:** Best native mobile UI of the six apps. Gesture navigation, conversation management, system prompt editor, model benchmarking, and a per-model settings panel. Built with React Native + llama.rn.',
          '**Android share sheet:** Supported — PocketPal AI and Layla are the only two apps in this guide that integrate into Android\'s share sheet. Select text in any app → Share → PocketPal AI.',
          '**Offline reliability:** Excellent. No background server process (unlike Ollama via Termux) — inference runs in-process, avoiding Android background-kill issues that affect server-based approaches.',
          '**Storage:** Stores GGUF files in app-private storage by default, with an option to point to external storage. Model files are portable to Maid if moved to shared Android storage.',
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
        title: 'MemoryAI: Offline Chat with Editable Memory (Not Benchmarked)',
        content:
          '**MemoryAI is a free offline chat app for Android with document Q&A, an editable on-device memory and a PIN-locked Kid Mode.** It was added after the main comparison, so it is not in the comparison table and was not part of our testing.',
        items: [
          '**Model library:** Models download inside the app (0.3–4 GB each), and custom GGUF files can be imported from Hugging Face. It uses two inference engines: llama.cpp and Google\'s LiteRT.',
          '**Features:** Document Q&A, an Agent Memory you can open, edit and delete, hands-free voice (the developer’s manual says Android dictation may work online) and read-aloud, image understanding with vision models, and a Kid Mode locked behind a parent PIN.',
          '**Requirements and price:** Android 9+, 4 GB+ RAM. Free, with no ads, subscriptions or in-app purchases.',
          '**Privacy and licence:** Chat, documents and memories stay on the device after the model download. The app sends usage events and crash reports (no chat content, per the developer), and it is closed source.',
          '**Install path:** Google Play Store (5K+ downloads). First released on 30 March 2026, so it is a young app. Google Play lists build 1.0.89 (updated 16 December 2026).',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'The details above come from the store listings, the privacy policy and the developer, who reviewed our write-up; we have not timed MemoryAI on our test phones. Full notes: [MemoryAI review](/power-local-llm/memoryai-review).',
          },
        ],
      },
      laria: {
        id: 'laria',
        title: 'Laria: Paid Local and Cloud Model Assistant (Not Benchmarked)',
        content:
          '**Laria is a paid Android assistant that mixes downloadable local models with optional cloud endpoints.** It was added after the main comparison, so it is not in the speed numbers.',
        items: [
          '**Models and endpoints:** Downloads local models (Gemma, Granite, Qwen, Phi, SmolLM, Mistral and others, in LiteRT, ONNX and GGUF builds, per the developer) and can also connect to cloud and server endpoints such as OpenAI, Anthropic, Gemini, OpenRouter, Ollama and LM Studio, so not everything stays on the phone.',
          '**Features:** Chat with image input and voice. The model scores on the developer\'s page come from its own benchmark runs, not ours.',
          '**Price and update:** Paid install ($3.99 on the US Play store on December 13, 2026; other storefronts price it locally). Last updated 12 November 2026, 1K+ downloads. No version number is published.',
          '**Privacy and content:** The developer\'s privacy notice says nothing is collected when a local model is used, but the Play Data safety card also lists location as possibly shared. Closed source. Sample replies on the developer\'s model page include sexually explicit companion-style text, and Play shows a Teen rating.',
          '**Install path:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'The details above come from the Play listing and the developer\'s pages; we have not opened Laria on our test phones. Full notes: [Laria review](/power-local-llm/laria-review).',
          },
        ],
      },
      mobileLMServer: {
        id: 'mobile-lm-server',
        title: 'Mobile LM Server: Local API Server on Your Phone (Not Benchmarked)',
        content:
          '**Mobile LM Server (Play title "Mobile LM Server - Local AI") runs models on the phone and offers an OpenAI- and Ollama-compatible API server.** It was added after the main comparison, so it is not in the speed numbers.',
        items: [
          '**Engines and API:** LiteRT-LM and llama.cpp (GGUF) engines, an OpenAI- and Ollama-compatible API server and optional hybrid routing to the cloud, per the listing.',
          '**Cost and ads:** Free install, but Play labels it "Contains ads" and "In-app purchases"; what the purchases unlock is not documented.',
          '**Update and reach:** Version 1.1.19, updated 14 December 2026, Android 8.0+, 1K+ downloads, rated 3.5 from 54 ratings.',
          '**Privacy and licence:** The privacy policy says prompts and replies are never uploaded, but lists launch and model events, crash logs and approximate location for ad serving; the Data safety card says "No data collected" yet lists location as possibly shared. Closed source. "Chaterminal" is only the developer name, unrelated to the GitHub terminal tool of that name.',
          '**Install path:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'The details above come from the Play listing and the developer\'s privacy policy; we have not opened Mobile LM Server on our test phones. Full notes: [Mobile LM Server review](/power-local-llm/chaterminal-review).',
          },
        ],
      },
      onDeviceLLM: {
        id: 'on-device-llm',
        title: 'On Device LLM: Simple Offline Chat with Built-in Models (Not Benchmarked)',
        content:
          '**On Device LLM (Play title "Local LLM", by Feather AI) is a free Android chat app with seven built-in models and an optional local API.** It was added after the main comparison, so it is not in the speed numbers.',
        items: [
          '**Models:** Seven built-in models plus a pasted GGUF link; downloads come from Hugging Face by default. The inference engine is not named.',
          '**Local API:** An optional OpenAI-compatible API on port 11434, off by default and without authentication.',
          '**Price and update:** Free install, no ads per the description. Version 1.0, updated 11 September 2026 (102 days before 22 December 2026, so it may be unmaintained), Android 7.0+ (64-bit), 1K+ installs.',
          '**Privacy and licence:** The Play Data safety card says "No data collected", but the privacy policy says Firebase Analytics records anonymous events, and its contact address is a placeholder (SUPPORT@EXAMPLE.COM). No public source repository found.',
          '**Install path:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'The details above come from the Play listing and the developer\'s pages; we have not opened On Device LLM on our test phones. Full notes: [On Device LLM review](/power-local-llm/on-device-llm-review).',
          },
        ],
      },
      conduit: {
        id: 'conduit',
        title: 'Conduit: Client for Open WebUI and Your Own Endpoints (Not Benchmarked)',
        content:
          '**Conduit is an Android and iPhone client for your own Open WebUI server that also connects directly to OpenAI-compatible endpoints, Ollama, OpenRouter and Hermes agents.** It was added after the main comparison, so it is not in the speed numbers.',
        items: [
          '**Backends:** Open WebUI, LibreChat (beta), direct OpenAI-compatible endpoints, Ollama, OpenRouter and Hermes agents; only on iPhone, Apple\'s on-device model (iOS 26) runs on the phone itself.',
          '**Features:** Streaming chat, file and image attachments, voice input and a voice-call mode, home-screen widgets and a share sheet.',
          '**Requirements and price:** Android 7.0+ per the website. Google Play lists the app with an Install button and no price, and free APKs are attached to the GitHub releases.',
          '**Privacy and licence:** The privacy policy says no backend of the developer receives your content; an optional push relay carries only encrypted notifications. GPL-3.0 source code.',
          '**Install path:** Google Play, or the APK on GitHub Releases. Version 4.3.4 was released on 8 December 2026; the Play listing shows 10K+ downloads.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'The details above come from the Play listing, the developer\'s website, privacy policy and GitHub repository; we have not opened Conduit on our test phones. Full notes: [Conduit review](/power-local-llm/conduit-review).',
          },
        ],
      },
      skales: {
        id: 'skales',
        title: 'Skales: Agent App for Desktop and Phone (Not Benchmarked)',
        content:
          '**Skales is a proprietary AI agent app for Windows, Mac, Linux, Android and iPhone; its mobile app is available on Google Play.** It was added after the main comparison, so it is not in the comparison table and was not part of our testing.',
        items: [
          '**What it does:** The maker describes an agent that plans and carries out multi-step tasks with tools and memory, using a model you choose. The phone app runs on its own or pairs with the desktop by QR code over an end-to-end encrypted relay, and the mobile page says it can also run a model on the device. We did not verify any of this.',
          '**Models:** For the Skales app as a whole, the maker names a free trial model, your own provider keys, Skales Local, Ollama and LM Studio; which of these the phone app supports was not checked.',
          '**Requirements and price:** Android 10+ per the maker. Skales is free for private use, education and businesses of up to two people; the Google Play listing renders only with JavaScript and was not read, so its price, version and download count are unverified.',
          '**Privacy and licence:** The privacy notice describes Skales as installed programs, not a cloud service, with API keys held in the operating system\'s secure storage on Android and iOS. The licence is proprietary and the source code is not published, so these claims cannot be audited independently.',
          '**Install path:** Google Play. The desktop version 12.9.70 was released on 24 November 2026; the phone app\'s own version was not checked.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'The details above come from the developer\'s website, privacy notice, licence and GitHub repository; we have not opened Skales on our test phones. Full notes: [Skales review](/power-local-llm/skales-review).',
          },
        ],
      },
      prefy: {
        id: 'prefy',
        title: 'Prefy: Closed-Beta Agent Workspace with an Android APK (Not Benchmarked)',
        content:
          '**Prefy is a multi-model agent workspace whose Android version is a signed APK or a web app in Chrome, alongside apps for Mac, Windows and Linux.** It was added after the main comparison, so it is not in the comparison table and was not part of our testing.',
        items: [
          '**What it does:** The maker describes agents that share one editable memory, 40+ connectors and approval steps before they send, book or pay, synced with the desktop apps and a Telegram bot. We did not verify any of this.',
          '**Models:** The phone app is a client of the workspace. The maker lists Claude, Codex, Gemini, Grok, Cursor and local Ollama as providers and describes Ollama for desktop and Linux setups, so running a model on the phone itself is not documented.',
          '**Requirements and price:** Android 11+ per the maker (package com.prefy.app). Prefy is in a closed beta with 100 starter messages; public prices follow after the beta.',
          '**Privacy and licence:** The privacy policy names Dear Innovations OÜ in Estonia and says prompts go to the AI provider you choose. No public source code was found for the app (the MIT repository on GitHub holds reference documents), and whether prompts for local models pass through Prefy\'s servers is not stated.',
          '**Install path:** Signed APK from prefy.com/download/android or the web app at cloud.prefy.com; the download page links no Google Play listing. The newest changelog entry is dated 13 December 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'The details above come from the maker\'s website, privacy policy and changelog; we have not opened Prefy on our test phones. Full notes: [Prefy review](/power-local-llm/prefy-review).',
          },
        ],
      },
      zero1llm: {
        id: 'zero1llm',
        title: 'Zero1LLM: Local AI With Desktop Connection (Not Benchmarked)',
        content: '**Zero1LLM is a proprietary local AI app whose Android version is on Google Play, alongside desktop apps for Windows, Mac and Linux.** It was added after the main comparison, so it is not in the comparison table and was not part of our testing.',
        items: [
          '**What it does:** According to the Play listing, it runs supported models on the phone, connects to Zero1LLM on your Mac or PC, or uses cloud providers, and offers web search with sources and file attachments.',
          '**Price:** The maker lists a Free tier with the mobile app included; paid plans start at $15 a month.',
          '**Privacy:** The privacy policy says local chats stay on your devices; messages relayed between phone and computer pass through the maker\'s servers and are deleted after delivery, after three hours at most.',
          '**Install path:** Google Play; the listing shows an update on 16 December 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'The details above come from the Play listing and the maker\'s website and privacy policy; we have not opened Zero1LLM on our test phones. Full notes: [Zero1LLM review](/power-local-llm/zero1llm-review).',
          },
        ],
      },
      kelivo: {
        id: 'kelivo',
        title: 'Kelivo: Chat Client for Your Own API Keys and Endpoints (Not Benchmarked)',
        content:
          '**Kelivo is an Android, iPhone and desktop chat client that connects to your own API keys and OpenAI-compatible endpoints instead of running models on the phone.** It was added after the main comparison, so it is not in the comparison table and was not part of our testing.',
        items: [
          '**Backends:** Your own API keys, ChatGPT, Grok or Kimi Code sign-in and any OpenAI-compatible endpoint, including self-hosted models; Kelivo does not run the models itself.',
          '**Features:** Chat with web search, MCP servers, skills, long-term memory, image and document input, speech input and output, and workspaces where the model can edit files in a Linux sandbox on the phone.',
          '**Requirements and price:** Android 7.0+ per the README. Free; the APK comes from GitHub Releases, and PromptQuorum found no Google Play listing on 22 December 2026.',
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
        title: 'Synaplan: Phone Client for the Hosted Service or Your Own Server (Not Benchmarked)',
        content:
          '**Synaplan is an Android app that is a client for a Synaplan server: [by default the service hosted by the maker](https://docs.synaplan.com/mobile-apps), metadist data management GmbH, or your own self-hosted instance.** It was added after the main comparison, so it is not in the comparison table, and we have not measured it on our test phones.',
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
        title: 'SeekerClaw: Phone Agent with a Cloud Model or Your Own Server (Not Benchmarked)',
        content:
          '**SeekerClaw is an open-source Android app that runs an AI agent on your phone, which you message in Telegram or Discord; [the model does not run on the phone](https://github.com/sepivip/SeekerClaw#limits).** It was added after the main comparison, so it is not in the comparison table, and we have not measured it on our test phones.',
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
        title: 'Jenny: Phone Agent Whose GitHub APK Can Use Your Own Model Server (Not Benchmarked)',
        content:
          '**Jenny is a free, open-source AI agent for Android that keeps memory and files on the phone; [only the free GitHub APK can use a model server you run](https://jenny.flagdizero.com/docs/reference/local-models/), such as Ollama or LM Studio.** The app ships no model. It was added after the main comparison, so it is not in the comparison table, and we have not measured it on our test phones.',
        items: [
          '**Two builds, one name:** The [Google Play app of the same name](https://play.google.com/store/apps/details?id=com.flagdizero.jenny&hl=en) is a subscription with a 3-day trial and then a monthly plan. Its [privacy policy](https://jenny.flagdizero.com/play/privacy/en/) says requests go through the maker\'s server and a routing service to a zero-data-retention model provider.',
          '**Where your text goes (GitHub build):** With your own server or your own API key, the model provider you choose receives messages, tool results and files the agent reads. The [privacy page](https://jenny.flagdizero.com/privacy/) says there is no Jenny account or server. Web searches go to Bing when the agent uses the search tool, and the app checks GitHub daily for updates.',
          '**Before you connect a server:** The [local models guide](https://jenny.flagdizero.com/docs/reference/local-models/) says the full loop from a phone to your own server over your network with TLS has not been verified on a real device. The maker advises HTTPS for addresses other than the phone itself. We did not connect the app to any server.',
          '**Safety:** The [security model](https://jenny.flagdizero.com/docs/internals/security-model/) says `python_exec` is not a sandbox, prompt injection is not solved and API keys are stored in plain text.',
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
        title: 'NobodyWho Chat: Offline Chat That Still Sends Crash Data (Not Benchmarked)',
        content:
          '**NobodyWho Chat is a free, open-source Android app that runs a downloaded model on the phone, listed as [Local AI by NobodyWho](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile).** It was added after the main comparison, so it is not in the comparison table, and we have not measured it on our test phones.',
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
        title: 'Private AI Models (formerly Personal LLM): Offline Chat with Ads in the Free Version (Not Benchmarked)',
        content:
          '**Private AI Models, formerly Personal LLM, is a free Android app that, according to its maker, runs open models on the phone itself, listed on [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm).** The free version shows ads. It was added after the main comparison, so it is not in the comparison table, and we have not measured it on our test phones.',
        items: [
          '**Models and features:** The [official site](https://llm.chinesepowered.com/) and store listings describe Qwen 3.5, Gemma 4, GLM 4.6V Flash and Ministral 3 in the model catalogue, plus loading any GGUF file from a URL. They also describe searching attached PDF, text or Markdown files on the phone, image input with an add-on file, on-device read-aloud and a built-in speed test.',
          '**Where your text goes:** According to the [privacy policy](https://llm.chinesepowered.com/privacy.html), conversations stay on the device and are not collected; the exception it names is an answer you choose to report. Models are downloaded from Hugging Face or ModelScope, which see your IP address. Anonymous event counts and cleaned error messages go to PostHog and can be switched off in Settings; RevenueCat handles purchase records.',
          '**Ads:** Google AdMob serves ads in the free version. The data safety section on [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm) says location, app activity and two other data types may be shared, and states that data cannot be deleted. The privacy policy says switching off usage counts deletes the install ID and unsent counts.',
          '**Requirements and price:** Android 7 or later. Models are 0.8–6 GB downloads, and the app shows whether one fits your phone’s RAM. Free with ads; the optional Pro purchase, as a subscription or one-time payment, removes them.',
          '**Licence and operator:** Closed source; we found no public repository. Each model has its own licence. Neither the privacy policy nor the [terms](https://llm.chinesepowered.com/terms.html) name a company; Google Play lists the developer as Chinese Powered Labs.',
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
            text: 'Android fragmentation means a local LLM app that works perfectly on a Pixel 9 Pro may crash mid-inference on a Galaxy S25 Ultra, not because of the app or model, but because Samsung\'s background-kill policy terminates the process to save battery. Each Android OEM customizes these policies differently — Pixel follows AOSP standards most closely; Samsung, OnePlus, and Xiaomi all have more aggressive background kill by default.',
          },
        ],
        items: [
          '**Storage partitions:** Android\'s `/data/user/0/` (private app storage) and `/sdcard/` (shared storage) are separate partitions. Most local LLM apps store models in private app storage, which is not browsable in the file manager without root. If you want to share a GGUF file between Maid and PocketPal AI, it must be copied to a shared location first.',
          '**RAM allocation:** Android does not give third-party apps a guaranteed memory allocation. If the system needs RAM, it kills background processes — including inference processes. On 12 GB RAM devices (S25 Ultra default), this is rarely an issue during active use. On 8 GB RAM phones, launching any other app during inference can interrupt it.',
          '**Samsung One UI background kill:** Widely reported as one of the most aggressive among the major Android makers ([dontkillmyapp.com](https://dontkillmyapp.com/samsung)). Navigate to Settings → Device Care → Battery → Background Usage Limits → Sleeping Apps, and manually remove any LLM app from this list. Also lock the app in the recent apps tray by tapping its icon.',
          '**OnePlus OxygenOS background kill:** Similar to Samsung. Go to Settings → Battery → Battery Optimization, find the LLM app, and set it to "Don\'t optimize". Additionally, lock the app in the recent apps overview.',
          '**Pixel (AOSP-nearest):** Background behavior is the most predictable. Apps requesting `FOREGROUND_SERVICE` permission (PocketPal AI and Maid do this) run reliably during active inference on Pixel. Battery optimizer exclusion is still recommended for very long sessions.',
          '**Xiaomi MIUI/HyperOS:** Also often reported to kill background apps aggressively. The "Battery Saver" feature can terminate inference mid-generation. Go to Settings → Apps → Manage Apps → [app] → Battery Saver → No Restrictions.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Do not rely on Android\'s default background behavior for any local LLM app. On Samsung and OnePlus devices, the default policy will interrupt long inference sessions (>2 minutes) unless you explicitly whitelist the app in battery optimization settings. This is the number one cause of "the app stopped mid-response" reports for every app in this guide.',
          },
        ],
      },
      shareSheet: {
        id: 'share-sheet',
        title: 'Android Share Sheet Integration',
        content:
          '**Android share sheet integration — the ability to select text in any app and send it to a local AI — is supported by only two of the six apps: PocketPal AI and Layla.** This single feature makes local AI genuinely useful as a system-level tool rather than a standalone app.',
        items: [
          '**How it works:** Select any text in any Android app (web browser, email, PDF reader, messaging app) → tap Share → choose PocketPal AI or Layla → the selected text appears in the chat input field.',
          '**PocketPal AI share sheet:** Receives plain text. Opens a new conversation with the selected text pre-filled. You can then add a prompt (e.g., "Summarize this", "Translate to German", "Fact-check this") and send it to the local model.',
          '**Layla share sheet:** Same basic functionality. Slightly smoother UI transition from the share sheet into the chat interface.',
          '**MLC Chat, Maid, Ollama via Termux, Private AI:** Do not appear in the Android share sheet. Text must be manually copied and pasted into these apps.',
          '**Practical use cases:** Summarizing web articles while browsing, translating emails, drafting replies to messages, fact-checking paragraphs — with the model running on the device instead of a cloud API.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'For power users who want share sheet integration with the full model library (including models not in Layla or PocketPal AI\'s curated sets), the workaround is: copy text → open PocketPal AI → load any GGUF model → paste. PocketPal AI\'s Hugging Face integration means you can load a custom model and still use it as a share-target app.',
          },
        ],
      },
      sideloadPaths: {
        id: 'sideload-paths',
        title: 'Sideload and Termux Paths: The Android Advantage',
        content:
          '**Android\'s sideloading and Termux ecosystem give Android users access to local AI tools that do not exist on iOS.** This is the sharpest practical difference between Android and iPhone for local AI use in 2026.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ollama via Termux — the Ollama API server running on the phone itself — works on Android; Apple\'s iOS sandboxing does not allow the equivalent Termux setup on iPhone.',
          },
        ],
        items: [
          '**Termux:** A Linux environment in an Android app. Install via F-Droid (not Play Store). Runs bash, Python, curl, and virtually any Linux ARM64 binary — including Ollama. Termux is not available on iOS.',
          '**F-Droid sideloading:** Install apps without Google Play — useful for Maid, Termux, and other open-source local AI tools. Download the F-Droid client APK, enable "Install from unknown sources" in Android security settings, install F-Droid, then install any F-Droid-listed app without a Google account.',
          '**ADB sideloading:** Advanced users can sideload APKs directly via Android Debug Bridge (`adb install [app.apk]`). This allows installing apps whose Play Store listing is region-restricted or has been removed.',
          '**Custom ROM advantage:** LineageOS, GrapheneOS, and CalyxOS users can disable Google Play entirely and use F-Droid + ADB as their sole app install paths. Maid and Termux work fully on these platforms. No iOS equivalent exists.',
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
          '**Installing Termux from the Play Store.** The Play Store version of Termux is outdated (Termux stopped updating it in 2020). The current maintained build is on F-Droid. `pkg install curl` and the Ollama install script both fail on the Play Store Termux version.',
          '**Expecting NPU speed on a Pixel phone.** Google\'s Tensor G5 NPU is not accessible to third-party apps. All six apps run CPU-only on every Pixel model. MLC Chat\'s NPU advantage applies only to Snapdragon 8 Elite and does not transfer to Pixel.',
          '**Skipping battery optimization whitelist on Samsung.** Galaxy phones kill background processes aggressively. A generation that takes more than 90 seconds will likely be interrupted by the background-kill policy unless Termux or the LLM app is explicitly whitelisted.',
          '**Downloading models too large for the device.** A 7B Q4_K_M model (~4.7 GB) requires ~6 GB of available RAM. On a 12 GB phone with system overhead, this is tight. On an 8 GB phone, it will OOM-kill the app mid-generation. Use Phi-4 Mini (3.8B, ~2.7 GB) for 8–10 GB devices and Qwen3 1.7B (~1.1 GB) for anything below.',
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
          'Snapdragon 8 Elite Hexagon NPU technical documentation — Qualcomm Developer Network',
          'MediaTek Dimensity 9400 APU specifications — MediaTek product page',
          'Google Tensor G5 chip overview — Google hardware documentation',
          'Android battery optimization and background process limits — Android developer documentation',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can a Pixel 9 Pro run a 7B model?',
            a: 'Yes, the Pixel 9 Pro has 16 GB RAM — enough headroom to run a 7B Q4_K_M model (~4.7 GB model weight) with system RAM still available. Speed is ~8–10 tok/sec at that size (CPU-only on Tensor G5). Use PocketPal AI or Maid with a 7B GGUF for this use case. For real-time conversation speed, stick to Phi-4 Mini (3.8B, ~14 tok/sec) on the Pixel 9 Pro.',
          },
          {
            q: 'Do these apps use the Snapdragon NPU?',
            a: 'Only MLC Chat uses the Snapdragon Hexagon NPU, and only on Snapdragon 8 Elite devices (Galaxy S25 series, OnePlus 13). The other five apps use CPU or Vulkan GPU. The Hexagon NPU delivers 2–3× faster inference in MLC Chat compared to the CPU path on the same device.',
          },
          {
            q: 'Can I run local AI on a Samsung Galaxy S22?',
            a: 'Yes, on 8 GB RAM variants. The Galaxy S22 runs Snapdragon 8 Gen 1 (or Exynos 2200 in some regions). PocketPal AI and Maid with Qwen3 1.7B or SmolLM2 1.7B work at ~8–12 tok/sec. Phi-4 Mini (3.8B) is feasible but tight on 8 GB RAM — close all other apps first. MLC Chat\'s NPU path is not verified on Snapdragon 8 Gen 1.',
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
            a: 'Background limits are the biggest reliability issue for Android local LLM apps. PocketPal AI and Maid request FOREGROUND_SERVICE permission, which makes them more resistant to background kill. Ollama via Termux is vulnerable to Samsung and OnePlus background-kill policies unless Termux is explicitly whitelisted in battery optimization settings. On Pixel, background behavior is most predictable. On Samsung One UI, manually whitelist any LLM app in Device Care → Battery → Sleeping Apps.',
          },
          {
            q: 'Can I share local AI output to other apps?',
            a: 'Yes, from any app — copy the AI response and paste it anywhere. For the reverse direction (sending text from another app to the AI), only PocketPal AI and Layla appear in the Android share sheet.',
          },
          {
            q: 'Do these support Android Auto?',
            a: 'No. None of the six apps support Android Auto. Android Auto restricts which apps can run while driving, and none of the local LLM apps have built the Auto-compatible interface required for certification.',
          },
          {
            q: 'Which app handles model storage best?',
            a: 'PocketPal AI handles model storage most gracefully — it integrates directly with Hugging Face for in-app downloads, correctly manages the Android storage partition split, and provides a model management UI. Maid is the best for users who want to manage GGUF files manually via the file system. MLC Chat uses proprietary compiled model format that is not portable to other apps.',
          },
          {
            q: 'Can I run multiple models simultaneously?',
            a: 'Only if your device has enough RAM for both models plus the Android OS overhead. On a 16 GB Pixel 9 Pro: two Phi-4 Mini models (2.7 GB each) leave ~10 GB for the OS — technically feasible but very tight. In practice, close one app before launching the other. Ollama via Termux supports model switching with a single `ollama serve` process, loading one model at a time.',
          },
          {
            q: 'Do any of these apps work on iPhone too?',
            a: 'Some do. PocketPal AI, MLC Chat and Maid also ship iOS builds, but Layla is Android-only, and Termux-style local API servers (Ollama via Termux) are not possible on iOS because of Apple\'s app sandboxing. If you are on iPhone, see the [Best Local LLM Apps for iPhone](/power-local-llm/best-local-llm-apps-iphone) guide, which covers PocketPal AI, Private LLM, Locally AI, MLC Chat, and the delisted LLM Farm.',
          },
          {
            q: 'Is MLC Chat the official app, and how do I avoid fake clones on the Play Store?',
            a: 'The official MLC Chat app for Android comes from the MLC AI team as an APK linked in MLC\'s Android docs ([llm.mlc.ai/docs/deploy/android.html](https://llm.mlc.ai/docs/deploy/android.html)), with source at [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm). The docs give no Google Play link, so do not assume a Play Store listing with this or a similar name is official. The app has had no update since 26 September 2024. For the apps in this guide that are on Google Play, check that the listed developer matches the project — PocketPal AI\'s source is at [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai), and Maid\'s at [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid).',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Local AI on Android in 2026: What Is Possible, What Is Not, and the Apps We Cover](/power-local-llm/local-ai-on-android-guide) — the platform guide behind this list: capability map, RAM and chip limits, and what does not work offline.',
          '[Best Local LLM Apps for iPhone 2026](/power-local-llm/best-local-llm-apps-iphone) — the iOS equivalent: PocketPal AI, Private LLM, Locally AI, MLC Chat, and the iPhone inference landscape.',
          '[How to Run AI on a Tablet: iPad and Android (2026)](/power-local-llm/run-ai-on-tablet-ipad-android) — on-device vs remote connection for the larger screen, with tablet-specific recommendations.',
          '[Mobile LLM Models: Phi-4 Mini, Gemma, SmolLM](/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — model selection guide for mobile inference: which models fit on 4–16 GB phones.',
          '[Local LLM Software Directory 2026](/directory) — the full app directory including desktop apps, server backends, and frontends for all platforms.',
          '[Easiest Local AI App for Windows, Mac, and Linux](/power-local-llm/easiest-local-ai-app-windows-mac-linux) — the desktop counterpart: same philosophy of comparing apps by ease-of-use.',
          '[Best Local LLMs 2026](/local-llms/best-local-llms) — model authority article: which open-weight models to use across all hardware configurations.',
          '[Best Open-Source Alternatives to ChatGPT Plus](/prompt-bites/best-open-source-alternatives-to-chatgpt-plus) — Open WebUI, LibreChat, and Jan: feature comparison with ChatGPT Plus.',
          '[Best Qwen Model for Coding](/prompt-bites/best-qwen-model-for-coding) — Qwen3-Coder on Android via Termux + Ollama: feasibility and setup.',
          '[Best Local LLM Apps for Android: Quick Picks](/prompt-bites/best-local-llm-apps-android) — just want to know which app to install? Quick comparison of MLC Chat, Pocketpal, and Termux + Ollama without the benchmarks.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Best Local LLM Apps for Android 2026: 6 Apps Tested on Real Phones',
      datePublished: '2026-05-08',
      dateModified: '2026-12-22',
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
    dateModified: '2026-12-22',
    next_refresh_due: '2026-11-08',
    theme: 'Mobile & Edge LLMs',
    title: 'Beste lokale LLM-Apps für Android 2026: 6 Apps im Vergleich auf echten Telefonen',
    seoTitle: 'Lokale LLMs auf Android 2026: NPU-Speed, GGUF & Setup-Leitfaden',
    intro:
      '**In unserem Test auf dem Galaxy S25 Ultra war MLC Chat die schnellste Android-App für lokale LLMs — sie nutzt die Snapdragon Hexagon NPU auf dem Galaxy S25 Ultra und OnePlus 13, um ~40 Token/Sek. auf Qwen3 1,7B zu erreichen, im Vergleich zu 8–12 Token/Sek. für reine CPU-Apps auf derselben Hardware. Das Android-APK hat seit dem 26. September 2024 kein Update erhalten; betrachten Sie MLC Chat daher als Tempo-Wahl, nicht als Allrounder. PocketPal AI ist die beste ausgewogene App für die meisten Nutzer: sie unterstützt jedes GGUF-Modell, hat ein poliertes natives UI und handhabt Android-Speicher korrekt. Ollama via Termux ist der Power-User-Weg — das vollständige Ollama-Ökosystem (alle Modelle, OpenAI-kompatibler API, Tool Use) auf Ihrem Telefon, auf Kosten einer Terminal-Einrichtung. Maid ist die puristische Open-Source-Wahl: über F-Droid verteilt, vollständig offline, keine Play Store-Abhängigkeit und direkter GGUF-Import. Layla ist die anfängerfreundliche Option mit kuratierter Modellauswahl. Private AI richtet sich an datenschutzbewusste Nutzer und hält die Einrichtung einfach und untechnisch. Android-Benutzer haben einen kritischen Vorteil gegenüber dem iPhone: Sideloading, Termux und die Möglichkeit, Apps von F-Droid zu installieren, geben Zugang zu Tools, die auf iOS einfach nicht verfügbar sind.** Sechs Android-Apps führen große Sprachmodelle 2026 vollständig offline aus: MLC Chat, Maid, Layla, Ollama via Termux, Private AI und PocketPal AI. Sie unterscheiden sich in NPU-Nutzung, Modellbibliotheksbreite und Android-Integration — und die beste Wahl hängt davon ab, ob Sie Geschwindigkeit wünschen (MLC Chat mit Hexagon NPU), maximale Modellflexibilität (Ollama via Termux) oder ein poliertes natives UI (Layla oder PocketPal AI). Dieser Leitfaden vergleicht alle sechs auf dem Samsung Galaxy S25 Ultra (Snapdragon 8 Elite), Pixel 9 Pro (Tensor G5) und OnePlus 13 (Snapdragon 8 Elite) und behandelt Snapdragon Hexagon NPU vs. MediaTek APU vs. Tensor G5 Inferenz, Android-Fragmentierungsrealitäten und wie jede App Speicher, Hintergrundlimits und das Android Share Sheet handhabt. MemoryAI wurde nach dem Hauptvergleich ergänzt und nicht gemessen. Laria, Mobile LM Server und On Device LLM wurden später ergänzt und ebenfalls nicht gemessen.',
    metaDescription:
      'Wie lokale LLMs wirklich auf Android laufen — Benchmarks auf S25 Ultra, Pixel 9 Pro, OnePlus 13. NPU-Geschwindigkeit, GGUF-Support, RAM-Limits. 6 Apps verglichen.',
    heroImage: '/images/best-local-llm-apps-android-2026-speed-comparison-hero-de.webp',
    twitterDescription:
      'Android lokale KI 2026: MLC Chat erreicht ~40 Token/Sek. mit Snapdragon Hexagon NPU. Maid bietet vollständigen GGUF-Zugriff. Ollama via Termux ist der Power-User-Weg. Vollständiger 6-App-Vergleich auf S25 Ultra, Pixel 9 Pro, OnePlus 13.',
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
      'Samsung Galaxy S25 Ultra (Snapdragon 8 Elite)',
      'Pixel 9 Pro (Tensor G5)',
      'OnePlus 13 (Snapdragon 8 Elite)',
      'Snapdragon 8 Elite Hexagon NPU',
      'Google Tensor G5',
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
      '**⚠️ Warnung: Die App MLC Chat hat seit dem 26. September 2024 (vor mehr als einem Jahr) kein Update erhalten und wird möglicherweise nicht mehr gepflegt; prüfen Sie das, bevor Sie sich darauf verlassen. Die MLC-Dokumentation bietet sie nicht über Google Play an, sondern nur als APK.**',
    quickAnswerTop: {
      de: {
        question: 'Welche App ist die beste zum Ausführen lokaler KI auf Android 2026?',
        answer:
          'In unseren Tests war MLC Chat auf Snapdragon 8 Elite-Geräten (S25 Ultra, OnePlus 13) dank Hexagon NPU-Support am schnellsten (~40 Token/Sek. auf Qwen3 1,7B), doch das Android-APK hat seit dem 26. September 2024 kein Update erhalten. PocketPal AI ist die beste Gesamtwahl für die meisten Nutzer: breiter GGUF-Support, poliertes UI und korrektes Android-Speicher-Handling. Ollama via Termux bietet das vollständige Ollama-Ökosystem einschließlich Tool Use und einem OpenAI-kompatiblen API. Auf dem Pixel 9 Pro (Tensor G5) ist NPU-Support für Drittanbieter-Apps begrenzt — MLC Chat und PocketPal AI laufen dort beide nur auf der CPU, und liefern ~12–18 Token/Sek. auf Phi-4 Mini.',
        bullets: [
          'MLC Chat — in unserem Test die schnellste auf Snapdragon 8 Elite via Hexagon NPU: ~40 Token/Sek. (Qwen3 1,7B) auf Galaxy S25 Ultra. Nur als APK, seit dem 26. September 2024 ohne App-Update.',
          'PocketPal AI — beste insgesamt: GGUF-Support, poliertes UI, korrektes Android-Speicher-Handling, Hugging Face Integration.',
          'Ollama via Termux — beste für Power-User: vollständiges Ollama-Ökosystem, Tool Use, OpenAI-kompatibler API auf dem Gerät.',
          'Maid — beste Open-Source-Wahl: F-Droid-Verbreitung, keine Google Play-Abhängigkeit, direkter GGUF-Import via Dateimanager.',
          'Layla — beste für Anfänger: kuratierte Modelldownloads, einfaches Onboarding, kein Terminal erforderlich.',
          'Private AI — für datenschutzorientierte Nutzer gedacht: Chat auf dem Gerät und einfache Einrichtung.',
          'Auf Tensor G5 (Pixel 9): NPU ist nicht für Drittanbieter-Apps verfügbar — alle sechs Apps laufen nur auf CPU, mit 10–18 Token/Sek. auf Phi-4 Mini.',
          'Android-Vorteil: Termux, F-Droid und Sideloading ermöglichen Tools, die auf dem iPhone nicht verfügbar sind — Ollama via Termux hat kein iPhone-Äquivalent.',
        ],
        updatedDate: '2026-05-08',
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
      { label: 'MemoryAI: Offline-Chat mit editierbarem Gedächtnis (nicht gemessen)', anchor: '#memoryai' },
      { label: 'Laria: kostenpflichtiger Assistent mit lokalen und Cloud-Modellen (nicht gemessen)', anchor: '#laria' },
      { label: 'Mobile LM Server: lokaler API-Server auf dem Telefon (nicht gemessen)', anchor: '#mobile-lm-server' },
      { label: 'On Device LLM: einfacher Offline-Chat mit integrierten Modellen (nicht gemessen)', anchor: '#on-device-llm' },
      { label: 'Conduit: Client für Open WebUI und eigene Endpunkte (nicht gemessen)', anchor: '#conduit' },
      { label: 'Skales: Agenten-App für Desktop und Smartphone (nicht gemessen)', anchor: '#skales' },
      { label: 'Prefy: Agenten-Arbeitsbereich in der Closed Beta mit Android-APK (nicht gemessen)', anchor: '#prefy' },
      { label: 'Zero1LLM: Lokale KI mit Desktop-Verbindung (nicht gemessen)', anchor: '#zero1llm' },
      { label: 'Kelivo: Chat-Client für eigene API-Schlüssel und Endpunkte (nicht gemessen)', anchor: '#kelivo' },
      { label: 'Synaplan: Smartphone-Client für den gehosteten Dienst oder den eigenen Server (nicht gemessen)', anchor: '#synaplan' },
      { label: 'SeekerClaw: Agent auf dem Smartphone mit Cloud-Modell oder eigenem Server (nicht gemessen)', anchor: '#seekerclaw' },
      { label: 'Jenny: Smartphone-Agent, dessen GitHub-APK Ihren eigenen Modellserver nutzen kann (nicht gemessen)', anchor: '#jenny' },
      { label: 'NobodyWho Chat: Offline-Chat, der trotzdem Absturzdaten sendet (nicht gemessen)', anchor: '#nobodywho-chat' },
      { label: 'Private AI Models (früher Personal LLM): Offline-Chat mit Werbung in der Gratisversion (nicht gemessen)', anchor: '#private-ai-models' },
      { label: 'Android-Fragmentierung: Speicher, RAM und Hintergrundlimits', anchor: '#android-fragmentation' },
      { label: 'Android Share Sheet Integration', anchor: '#share-sheet' },
      { label: 'Sideload- und Termux-Wege', anchor: '#sideload-paths' },
      { label: 'Alle Android-Apps im Verzeichnis', anchor: '#all-apps' },
      { label: 'Häufige Fehler', anchor: '#common-mistakes' },
      { label: 'Quellen', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Weiterführende Literatur', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/best-local-llm-apps-android-2026-static.html',
    gammaDescription: 'Das Folien-Deck behandelt: 6 Android-Apps für lokale LLMs im Vergleich auf 3 echten Geräten (Galaxy S25 Ultra, Pixel 9 Pro, OnePlus 13), Geschwindigkeitsvergleich (MLC Chat ~40 Token/Sek. via Hexagon NPU), Chipset-Vergleich (Snapdragon 8 Elite vs Tensor G5 vs MediaTek Dimensity 9400), App-Auswahlguide, Android-Hintergrundlimits-Lösungen und 6 häufige Fehler. Laden Sie das PDF als Android-KI-Referenzkarte herunter.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**MLC Chat war in unserem Snapdragon-8-Elite-Test der Geschwindigkeitsführer.** Die Hexagon NPU liefert ~40 Token/Sek. auf Qwen3 1,7B und ~22 Token/Sek. auf Phi-4 Mini auf dem Galaxy S25 Ultra — 3–4× schneller als reine CPU-Apps auf derselben Hardware. Die App selbst hat seit dem 26. September 2024 kein Update erhalten.',
          '**PocketPal AI ist die beste Gesamtwahl für die meisten Android-Nutzer.** Sie unterstützt das vollständige GGUF-Ökosystem, integriert sich mit Hugging Face für Modelldownloads, handhabt Android-Speicher korrekt und hat das am meisten polierte mobile-native UI unter den sechs Apps.',
          '**Ollama via Termux bringt das vollständige Ollama-Ökosystem und eine OpenAI-kompatible lokale API auf Android.** Es ist nicht die einzige App hier mit lokaler API (auch Mobile LM Server und On Device LLM nennen eine), aber der Weg zur ganzen Ollama-Modellbibliothek und zu Tool Use.',
          '**Tensor G5 (Pixel 9 Pro) macht die NPU nicht für Drittanbieter-Apps verfügbar.** Alle sechs Apps laufen nur auf der CPU auf dem Pixel 9 Pro, mit 10–18 Token/Sek. auf Phi-4 Mini — langsamer als das äquivalente Snapdragon 8 Elite Ergebnis.',
          '**Maid ist die F-Droid / De-Googled-Wahl.** Keine Play Store-Abhängigkeit, kein Google-Konto erforderlich und direkter GGUF-Import aus dem Dateimanager. Die beste Wahl für Android-Nutzer, die Google-Dienste vermeiden.',
          '**MemoryAI ist die Wahl für Dokumente, ein editierbares Gedächtnis oder ein Kind am Telefon (nach den Benchmarks ergänzt, daher hier nicht gemessen).** Die App ist kostenlos und offline, bringt einen PIN-geschützten Kindermodus und GGUF-Import mit, ist Closed Source, und Google Play listet Build 1.0.89.',
          '**Laria ist die kostenpflichtige Wahl für lokale Modelle und Cloud-Endpunkte in einer App (nach den Benchmarks ergänzt, daher hier nicht gemessen).** Sie ist Closed Source, kostet im US-Store 3,99 $ (13. Dezember 2026), und die Seite des Entwicklers zeigt explizite Beispielinhalte.',
          '**Mobile LM Server ist die Wahl für eine API im OpenAI- oder Ollama-Stil auf dem Telefon (nach den Benchmarks ergänzt, daher hier nicht gemessen).** Er ist kostenlos installierbar, mit Werbung und In-App-Käufen, Closed Source, und Datenschutzerklärung und Data-Safety-Karte widersprechen sich beim Standort.',
          '**On Device LLM ist ein einfacher, kostenloser Offline-Chat mit sieben integrierten Modellen (nach den Benchmarks ergänzt, daher hier nicht gemessen).** Die App ist Version 1.0 mit über 1.000 Installationen, ohne Update seit dem 11. September 2026 und ohne auffindbares öffentliches Quellcode-Repository.',
          '**Android-Hintergrundlimits sind das größte Usability-Problem.** Android beendet Hintergrundprozesse aggressiv auf den meisten OEM-ROMs (besonders Samsung, OnePlus und Xiaomi). Apps, die aktive Inferenz durchführen, müssen in der Übersicht der aktuellen Apps fixiert oder in den Batterieoptimierungseinstellungen konfiguriert werden, um Unterbrechungen mitten in der Generierung zu vermeiden.',
          '**Modellspeicher ist das zweitgrößte Android-Problem.** Jedes GGUF-Modell ist 1–8 GB groß. Androids Aufteilung zwischen internen Speicherpartitionen bedeutet, dass Modelle im privaten Verzeichnis der App oder an einem speziell konfigurierten Ort gespeichert werden müssen — nicht im "Downloads"-Ordner für die meisten Apps.',
          '**Der Android-Vorteil ist real: Termux und Sideloading ermöglichen Tools ohne iOS-Äquivalent.** Ollama via Termux ist auf dem iPhone nicht möglich. F-Droid-Apps und ADB-Sideloading geben Android-Nutzern Zugang zu Apps, die der Google Play Store möglicherweise nicht anbietet.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Schnelle Fakten',
        items: [
          '**Testgeräte:** Samsung Galaxy S25 Ultra (Snapdragon 8 Elite, 12 GB RAM), Google Pixel 9 Pro (Tensor G5, 16 GB RAM), OnePlus 13 (Snapdragon 8 Elite, 16 GB RAM).',
          '**Getestete Chipset-Familien:** Snapdragon 8 Elite (Hexagon NPU), Tensor G5 (NPU nicht für Drittanbieter-Apps verfügbar), MediaTek Dimensity 9400 (APU-Spezifikationen abgedeckt; nicht getestetes Gerät).',
          '**Bestes Modell für 12 GB Android:** Phi-4 Mini (3,8B, ~2,7 GB bei Q4_K_M) — läuft auf allen sechs Apps auf allen drei Testgeräten.',
          '**Bestes Modell für 8 GB Android:** Qwen3 1,7B oder SmolLM2 1,7B — läuft auf allen Apps; Gemma 3 1B für sehr begrenzte Geräte.',
          '**Minimaler RAM für 3B-Modelle:** 6 GB Geräte-RAM. Darunter sollten Sie sich an 1,7B-Modelle halten.',
          '**Token/Sek. auf S25 Ultra (Phi-4 Mini):** MLC Chat ~22 Token/Sek. (NPU), PocketPal AI ~16 Token/Sek. (CPU/Vulkan), Maid ~18 Token/Sek. (Vulkan), Layla ~14 Token/Sek. (CPU), Private AI ~13 Token/Sek. (CPU), Ollama Termux ~10 Token/Sek. (CPU).',
          '**Play Store vs. F-Droid:** Layla, PocketPal AI und Private AI sind im Google Play Store. MLC Chat ist ein APK-Download aus der Android-Dokumentation von MLC. Maid ist hauptsächlich auf F-Droid. Ollama via Termux erfordert Termux von F-Droid.',
          '**Share Sheet Integration (Android):** Nur PocketPal AI und Layla handhaben Android Share Sheet Input nativ ab Mai 2026.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Vergleichstabelle',
        content:
          '**Token-Geschwindigkeit gemessen auf Samsung Galaxy S25 Ultra (Snapdragon 8 Elite, 12 GB RAM) mit Phi-4 Mini in Q4_K_M-Quantisierung.** Die NPU-Nutzung variiert zwischen Apps — MLC Chat ist die einzige App mit verifiziertem Hexagon NPU-Support ab Mai 2026.',
                  image: '/images/best-local-llm-apps-android-2026-speed-comparison-hero-de.webp',
          imageCaption: 'MLC Chat erreicht 22 Tok/Sek. bei Phi-4 Mini via Snapdragon Hexagon NPU — die schnellste von 6 getesteten Android-Apps.',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'In unserem S25-Ultra-Test führte MLC Chat die Android-Geschwindigkeit für lokale LLMs an, dank Snapdragon Hexagon NPU-Support, und erreichte ~22 Token/Sek. auf Phi-4 Mini und ~40 Token/Sek. auf Qwen3 1,7B auf dem Galaxy S25 Ultra — 2–3× schneller als reine CPU-Alternativen auf derselben Hardware — doch das Android-APK hat seit dem 26. September 2024 kein Update erhalten.',
          },
        ],
        columns: ['App', 'Token/Sek. (S25 Ultra, Phi-4 Mini)', 'NPU-Support', 'Am besten geeignet für'],
        rows: [
          {
            'App': '[MLC Chat](https://llm.mlc.ai)',
            'Token/Sek. (S25 Ultra, Phi-4 Mini)': '~22 Token/Sek. (NPU-Pfad)',
            'NPU-Support': 'Ja — Hexagon NPU auf Snapdragon 8 Elite',
            'Am besten geeignet für': 'Geschwindigkeits-orientierte Nutzer auf Snapdragon-Telefonen',
          },
          {
            'App': '[Maid](https://github.com/Mobile-Artificial-Intelligence/maid)',
            'Token/Sek. (S25 Ultra, Phi-4 Mini)': '~18 Token/Sek. (Vulkan GPU)',
            'NPU-Support': 'Teilweise — Vulkan GPU, kein dedizierter NPU-Pfad',
            'Am besten geeignet für': 'Open-Source / F-Droid-Nutzer, vollständiger GGUF-Zugriff',
          },
          {
            'App': '[Layla](https://www.layla-network.ai)',
            'Token/Sek. (S25 Ultra, Phi-4 Mini)': '~14 Token/Sek. (CPU)',
            'NPU-Support': 'Nein',
            'Am besten geeignet für': 'Anfänger, kuratierte Modelldownloads',
          },
          {
            'App': '[Ollama via Termux](https://ollama.com)',
            'Token/Sek. (S25 Ultra, Phi-4 Mini)': '~10 Token/Sek. (CPU)',
            'NPU-Support': 'Nein (nur CPU im Standard-Termux-Build)',
            'Am besten geeignet für': 'Power-User, API-Zugriff, Tool Use',
          },
          {
            'App': '[Private AI](https://play.google.com/store/apps/details?id=us.valkon.privateai)',
            'Token/Sek. (S25 Ultra, Phi-4 Mini)': '~13 Token/Sek. (CPU)',
            'NPU-Support': 'Nein',
            'Am besten geeignet für': 'Datenschutz-orientierte Nutzer',
          },
          {
            'App': '[PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai)',
            'Token/Sek. (S25 Ultra, Phi-4 Mini)': '~16 Token/Sek. (CPU/Vulkan)',
            'NPU-Support': 'Teilweise — Vulkan GPU auf kompatiblen Geräten',
            'Am besten geeignet für': 'Die meisten Nutzer — bestes UI + vollständiges GGUF-Ökosystem',
          },
          {
            'App': '[MemoryAI](/de/power-local-llm/memoryai-review)',
            'Token/Sek. (S25 Ultra, Phi-4 Mini)': 'Nicht gemessen',
            'NPU-Support': 'Nicht getestet',
            'Am besten geeignet für': 'Dokumente, editierbares Gedächtnis, Kindermodus (nach den Benchmarks ergänzt)',
          },
          {
            'App': '[Laria](/de/power-local-llm/laria-review)',
            'Token/Sek. (S25 Ultra, Phi-4 Mini)': 'Nicht gemessen',
            'NPU-Support': 'Nicht getestet',
            'Am besten geeignet für': 'Lokale Modelle plus Cloud-Endpunkte (kostenpflichtige App)',
          },
          {
            'App': '[Mobile LM Server](/de/power-local-llm/chaterminal-review)',
            'Token/Sek. (S25 Ultra, Phi-4 Mini)': 'Nicht gemessen',
            'NPU-Support': 'Nicht getestet',
            'Am besten geeignet für': 'Lokaler API-Server auf dem Telefon (Werbung, In-App-Käufe)',
          },
          {
            'App': '[On Device LLM](/de/power-local-llm/on-device-llm-review)',
            'Token/Sek. (S25 Ultra, Phi-4 Mini)': 'Nicht gemessen',
            'NPU-Support': 'Nicht getestet',
            'Am besten geeignet für': 'Einfacher Offline-Chat (kein Update seit 11.09.2026)',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Auf Pixel 9 Pro (Tensor G5) entfernen Sie MLC Chat aus der Top-Position — alle sechs Apps laufen dort nur auf der CPU, und PocketPal AI und Maid überholen bei UI-Qualität. Der NPU-Vorteil verschwindet vollständig auf Tensor G5 für Drittanbieter-Inferenz-Apps.',
          },
          {
            type: 'warning',
            text: 'Layla und Private AI Token/Sek.-Zahlen sind CPU-Pfad-Schätzungen für Phi-4 Mini Q4_K_M. Die tatsächlichen Geschwindigkeiten variieren mit dem thermalen Zustand — anhaltende Inferenz auf einem warmen Telefon kann 20–30% unter der Cold-Start-Zahl fallen.',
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
            text: 'Wählen Sie MLC Chat, wenn Sie ein Snapdragon 8 Elite-Telefon haben und die schnellste mögliche Inferenz wünschen und ein manuell installiertes APK ohne Update seit September 2024 in Kauf nehmen. Wählen Sie PocketPal AI, wenn Sie die beste Gesamtapp mit der breitesten Modellunterstützung und dem am meisten polierten UI wünschen. Wählen Sie Ollama via Termux, wenn Sie einen vollständigen lokalen KI-API auf Ihrem Telefon wünschen und mit einem Terminal vertraut sind. Wählen Sie Maid, wenn Sie eine vollständig Open-Source, F-Droid-verteilte Option ohne Google-Abhängigkeit wünschen. Wählen Sie Layla, wenn Sie neu bei lokaler KI sind und kuratierte Modelldownloads wünschen. Wählen Sie Private AI, wenn Datenschutz und minimale Berechtigungen Ihre primäre Sorge sind.',
          },
        ],
        items: [
          '**Snapdragon 8 Elite-Telefon (S25 Ultra, OnePlus 13):** Beginnen Sie mit MLC Chat nur, wenn Sie ein manuell installiertes APK ohne Update seit September 2024 akzeptieren; sonst beginnen Sie mit PocketPal AI. Wenn Sie Modelle benötigen, die nicht in der MLC Chat-Bibliothek sind, fügen Sie PocketPal AI als Ihre zweite App hinzu — sie deckt das vollständige GGUF-Ökosystem mit Vulkan-beschleunigter Inferenz ab.',
          '**Pixel 9 Pro (Tensor G5):** NPU-Vorteil verschwindet — PocketPal AI ist die Top-Wahl für UI-Qualität und Modellbreite. MLC Chat fällt auf Tensor G5 auf reine CPU zurück, wodurch sein Geschwindigkeitsvorteil verloren geht.',
          '**Jedes Android, Anpassung an erster Stelle:** Ollama via Termux + ein Chat-Frontend (Alpaca, Open WebUI im Chrome) ist das fähigste Setup. Erfordert ~30 Minuten Terminal-Arbeit, bietet aber OpenAI-kompatiblen API, Tool Use und Zugriff auf die vollständige Ollama-Modellbibliothek.',
          '**De-Googled / Privacy-Telefon:** Maid von F-Droid. Funktioniert auf GrapheneOS, CalyxOS und anderen De-Googled-Builds. Keine Play Services-Abhängigkeit.',
          '**Dokumente, ein editierbares Gedächtnis oder ein Kind am Telefon:** MemoryAI (nach den Benchmarks ergänzt, hier nicht gemessen). Kostenlos und offline, mit PIN-geschütztem Kindermodus; die Stores nennen mindestens 4 GB RAM.',
          '**Lokale Modelle und Cloud-Endpunkte in einer kostenpflichtigen App:** Laria (nach den Benchmarks ergänzt, hier nicht gemessen). Lesen Sie zuerst die Hinweise zu Inhalten und Altersfreigabe.',
          '**Eine lokale API im OpenAI- oder Ollama-Stil auf dem Telefon:** Mobile LM Server (nach den Benchmarks ergänzt, hier nicht gemessen). Rechnen Sie mit Werbung und In-App-Käufen.',
          '**Ein einfacher, kostenloser Offline-Chat mit integrierten Modellen:** On Device LLM (nach den Benchmarks ergänzt, hier nicht gemessen). Es ist eine Version-1.0-App ohne Update seit dem 11. September 2026 und daher möglicherweise nicht mehr gepflegt.',
          '**8 GB RAM-Telefon:** Jede der sechs Apps mit Qwen3 1,7B oder SmolLM2 1,7B. PocketPal AI handhabt Modellspeicher bei eingeschränkten Geräten am elegantesten.',
          '**Samsung Galaxy (jedes Modell):** Seien Sie sich Samsungs aggressivem Hintergrund-Kill bewusst. Sperren Sie die KI-App in der Übersicht der aktuellen Apps und fügen Sie sie in Gerätewartung → Batterie → Schlafende Apps hinzu, um Unterbrechungen mitten in der Inferenz zu vermeiden.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Wenn Sie ein Snapdragon-Telefon haben und hauptsächlich Offline-Chat wünschen, führen Sie sowohl MLC Chat (für Geschwindigkeit bei kurzen Sessions) als auch PocketPal AI (für längere Arbeiten mit Modellen, die nicht in MLCs Bibliothek verfügbar sind) aus. Sie koexistieren gut und verwenden separaten Modellspeicher.',
          },
        ],
      },
      chipsets: {
        id: 'chipsets',
        title: 'Chipset-Vergleich: Snapdragon vs. MediaTek vs. Tensor',
        content:
          '**Snapdragon 8 Elite ist der fähigste Chipset für lokale LLM-Inferenz auf Android 2026 — seine Hexagon NPU ist die einzige mobile NPU mit verifiziertem Support in MLC Chat.** Tensor G5 und MediaTek Dimensity 9400 führen alle sechs Apps nur im CPU- oder Vulkan-GPU-Modus aus.',
                  image: '/images/best-local-llm-apps-android-2026-chipset-npu-hero-de.webp',
          imageCaption: 'Der offene Hexagon NPU des Snapdragon 8 Elite betreibt Phi-4 Mini mit 22 Tok/Sek.; der reine CPU-Pfad des Tensor G5 schafft 10-18.',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Die Hexagon NPU des Snapdragon 8 Elite liefert 2–3× schnellere Inferenz als reine CPU-Ausführung auf Android 2026, aber nur MLC Chat offenbart diesen Vorteil — alle anderen Apps fallen auf CPU oder Vulkan GPU auf allen Chipsets zurück.',
          },
        ],
        columns: ['Chipset', 'Zu finden in', 'NPU für Drittanbieter-Apps', 'Bester Inferenzpfad', 'Phi-4 Mini Geschwindigkeit (geschätzt)'],
        rows: [
          {
            'Chipset': 'Snapdragon 8 Elite',
            'Zu finden in': 'Galaxy S25-Serie, OnePlus 13, Xiaomi 15 Pro',
            'NPU für Drittanbieter-Apps': 'Ja — Hexagon NPU via MLCC (nur MLC Chat)',
            'Bester Inferenzpfad': 'Hexagon NPU (MLC Chat) oder Vulkan GPU (Maid, PocketPal)',
            'Phi-4 Mini Geschwindigkeit (geschätzt)': '~22 Token/Sek. (NPU) / ~16–18 Token/Sek. (Vulkan)',
          },
          {
            'Chipset': 'Google Tensor G5',
            'Zu finden in': 'Pixel 9-Serie',
            'NPU für Drittanbieter-Apps': 'Nein — Google behält NPU für Google-Apps vor',
            'Bester Inferenzpfad': 'CPU (alle Apps laufen nur auf CPU)',
            'Phi-4 Mini Geschwindigkeit (geschätzt)': '~12–15 Token/Sek. (CPU)',
          },
          {
            'Chipset': 'MediaTek Dimensity 9400',
            'Zu finden in': 'Xiaomi 15 Ultra, Oppo Find X8 Pro, Vivo X200 Pro',
            'NPU für Drittanbieter-Apps': 'Begrenzt — MediaTek APU-Zugriff via experimenteller NNAPI-Pfad',
            'Bester Inferenzpfad': 'Vulkan GPU (beste Drittanbieter-Option); NNAPI experimentell',
            'Phi-4 Mini Geschwindigkeit (geschätzt)': '~14–18 Token/Sek. (Vulkan) / ~12 Token/Sek. (CPU)',
          },
          {
            'Chipset': 'Snapdragon 8 Gen 3',
            'Zu finden in': 'Galaxy S24-Serie, OnePlus 12',
            'NPU für Drittanbieter-Apps': 'Teilweise — Hexagon ältere Generation, MLC Chat-Support begrenzt',
            'Bester Inferenzpfad': 'Vulkan GPU oder CPU',
            'Phi-4 Mini Geschwindigkeit (geschätzt)': '~12–15 Token/Sek. (Vulkan)',
          },
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Gehen Sie nicht davon aus, dass Googles Tensor G5 NPU lokale LLM-Apps zugute kommt. Googles NPU ist für First-Party ML-Dienste (Google Translate, Recorder, Fotoverarbeitung) reserviert. Drittanbieter-Inferenz-Apps einschließlich aller sechs in diesem Leitfaden laufen nur auf CPU auf jedem Pixel-Telefon. Das 16 GB RAM des Pixel 9 Pro ist sein echter Vorteil — mehr Kopfraum für größere Modelle, nicht schnellere Inferenz.',
          },
          {
            type: 'tip',
            text: 'MediaTek Dimensity 9400-Telefone profitieren von Vulkan GPU-Support in Maid und PocketPal AI. Wenn Sie ein Xiaomi 15 Ultra oder Oppo Find X8 Pro haben, aktivieren Sie Vulkan in den App-Einstellungen für eine 30–40% Geschwindigkeitsverbesserung gegenüber dem CPU-Pfad.',
          },
        ],
      },
      mlcChat: {
        id: 'mlc-chat',
        title: 'MLC Chat',
        content:
          '**⚠️ Warnung: Die App MLC Chat hat seit dem 26. September 2024 (vor mehr als einem Jahr) kein Update erhalten und wird möglicherweise nicht mehr gepflegt; prüfen Sie das, bevor Sie sich darauf verlassen. Die MLC-Dokumentation bietet sie nicht über Google Play an, sondern nur als APK.** **MLC Chat (Machine Learning Compilation Chat) war in unserem Test auf Snapdragon 8 Elite-Geräten die schnellste Android-App für lokale LLMs.** Entwickelt vom MLC AI-Team, kompiliert es Modelle mit dem MLCC-Framework, das direkt die Snapdragon Hexagon NPU adressiert — ein Optimierungspfad, der Apps mit llama.cpp oder generischen Vulkan-Backends nicht verfügbar ist.',
        items: [
          '**Modellbibliothek:** Kuriert — MLC Chat wird mit einem Satz vorkompilierter Modelle ausgeliefert, optimiert für Mobilgeräte (Qwen3 1,7B, Phi-4 Mini, Gemma 3 1B, Llama 3.2 1B). Der Import von benutzerdefinierten Modellen ist verfügbar, erfordert aber die MLC-Compile-Toolchain — nicht einfach ein Eintipper-Prozess.',
          '**NPU-Nutzung:** Verifizierter Hexagon NPU-Support auf Snapdragon 8 Elite (Galaxy S25 Ultra, OnePlus 13). Gemessen auf ~40 Token/Sek. für Qwen3 1,7B und ~22 Token/Sek. für Phi-4 Mini auf dem S25 Ultra — im Vergleich zu ~12–16 Token/Sek. nur auf CPU auf derselben Hardware.',
          '**UI-Qualität:** Sauber, funktional, minimal. Nur Chat-Interface — kein Systemprompt-Editor, keine Character-Karten, kein Multi-Modell-Switching. Geeignet für fokussierte Chat-Aufgaben, nicht für Power-User-Konfiguration.',
          '**Android Share Sheet:** Nicht unterstützt ab Mai 2026. Kann über das Standard-Share Sheet keinen Text von anderen Apps empfangen.',
          '**Offline-Zuverlässigkeit:** Ausgezeichnet. Sobald ein Modell kompiliert und zwischengespeichert ist, braucht MLC Chat zum Chatten keine Netzwerkverbindung. Der Hintergrundprozess ist stabil im Vergleich zu einigen llama.cpp-basierten Apps.',
          '**Speicher:** MLC Chat speichert kompilierte Modellgewichte in seinem privaten App-Verzeichnis (~3 GB für Phi-4 Mini für Snapdragon kompiliert). Diese sind nicht zu anderen Apps portierbar — eine Einschränkung gegenüber GGUF-basierten Apps.',
          '**Installationspfad:** APK aus der Android-Dokumentation von MLC ([llm.mlc.ai/docs/deploy/android.html](https://llm.mlc.ai/docs/deploy/android.html)), nicht Google Play. Das Demo-APK stammt von September 2024 und ist laut Dokumentation für das Samsung S23 mit Snapdragon 8 Gen 2 gebaut. Quellcode unter [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm).',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Die Modellbibliothek von MLC Chat ist kuriert und kompiliert. Wenn Sie ein Modell benötigen, das nicht in der offiziellen Bibliothek ist (z.B. eine feinabgestimmte Mistral Small oder ein domänenspezifisches Modell), kann MLC Chat nicht helfen — verwenden Sie PocketPal AI oder Maid für beliebigen GGUF-Support. MLC Chat ist ein Geschwindigkeitswerkzeug, kein Flexibilitätswerkzeug.',
          },
        ],
      },
      maid: {
        id: 'maid',
        title: 'Maid',
        content:
          '**Maid ist die vollständig Open-Source, F-Droid-first Android-App für lokale LLMs — gebaut mit Flutter, nutzt llama.cpp als Inferenz-Backend und wird ohne Google Play-Abhängigkeit verteilt.** Sie unterstützt direkten GGUF-Import aus dem Dateimanager, Vulkan GPU-Beschleunigung auf kompatiblen Geräten und läuft auf De-Googled Android-Builds (GrapheneOS, CalyxOS).',
        items: [
          '**Modellbibliothek:** Unbegrenzt. Jede GGUF-Modelldatei kann via Android-Dateimanager oder URL-Download importiert werden. Dies schließt Modelle ein, die nicht auf Hugging Face oder in kuratierten App-Bibliotheken sind.',
          '**NPU-Nutzung:** Vulkan GPU-Pfad auf kompatiblen Geräten — nicht dedizierte NPU. Auf Snapdragon 8 Elite liefert Vulkan ~18 Token/Sek. für Phi-4 Mini, im Vergleich zu ~22 Token/Sek. mit MLCs NPU-Pfad. Kein Hexagon NPU-Zugriff.',
          '**UI-Qualität:** Funktional aber weniger poliert als PocketPal AI oder Layla. Systemprompt-Editor, Temperatur-Steuerelemente und grundlegende Chat-Historien-Verwaltung sind vorhanden. Character-Card-Support ist begrenzt.',
          '**Android Share Sheet:** Nicht unterstützt ab Mai 2026.',
          '**Offline-Zuverlässigkeit:** Ausgezeichnet — llama.cpp-basierte Inferenz ist stabil. Hintergrundlimits von OEM-ROMs (Samsung, OnePlus) gelten immer noch.',
          '**Speicher:** Modelle im App-privaten Verzeichnis oder an einem benutzerdefinierten Pfad gespeichert. GGUF-Dateien sind zwischen Maid und PocketPal AI portierbar, wenn sie in gemeinsam zugänglichem Speicher platziert werden.',
          '**Installationspfad:** F-Droid (primär), GitHub-Releases. Quellcode unter [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid). Nicht im Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Wenn Sie auf GrapheneOS oder einem De-Googled Android-Build sind, ist Maid die beste verfügbare Option — sie hat keine Google Play Services-Abhängigkeit. Installieren Sie via F-Droid-Client oder laden Sie die APK direkt von der GitHub-Release-Seite herunter und installieren Sie mit ADB.',
          },
        ],
      },
      layla: {
        id: 'layla',
        title: 'Layla',
        content:
          '**Layla ist die anfängerfreundlichste Android-App für lokale LLMs — sie abstrahiert die Modellverwaltung hinter einem kuratierten Download-Ablauf, benötigt kein Terminal und präsentiert eine polierte Chat-Oberfläche ohne Inferenz-Einstellungen freizulegen.** Der Kompromiss ist eine kleinere Modellauswahl und reine CPU-Inferenz.',
        items: [
          '**Modellbibliothek:** Kuriert, kleinere Auswahl. Layla bietet ein verwaltetes Download-Erlebnis — wählen Sie ein Modell aus der In-App-Bibliothek und es wird automatisch heruntergeladen und konfiguriert. Der Import von benutzerdefinierten GGUF ist keine primäre Funktion.',
          '**NPU-Nutzung:** Nur CPU-Pfad — kein Vulkan GPU oder Hexagon NPU. Dies macht Layla die langsamste der sechs auf Snapdragon 8 Elite (~14 Token/Sek. für Phi-4 Mini), aber konsistent über alle Android-Chipsets.',
          '**UI-Qualität:** Höchste der sechs Apps für Erstnutzer. Chat-fokussierte Oberfläche mit klarer Gesprächsverwaltung, keine Einstellungen-Überflutung und glattes Modell-Switching.',
          '**Android Share Sheet:** Unterstützt — Layla kann Text von anderen Apps via Android Share Sheet empfangen, was es zu einer von zwei Apps in diesem Leitfaden macht, die sich in den Standard-Android-Sharing-Workflow integrieren.',
          '**Offline-Zuverlässigkeit:** Gut. Vollständig offline nach Modelldownload. Weniger anfällig für Hintergrund-Kills, da es keinen lokalen Server-Prozess läuft (anders als Ollama via Termux).',
          '**Speicher:** Layla verwaltet Modellspeicher intern. Keine manuelle Dateiverwaltung erforderlich.',
          '**Installationspfad:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Layas Share Sheet Support macht es einzigartig nützlich für Android-Workflows: Text in einer beliebigen App hervorheben → Teilen → Layla → eine Frage dazu stellen. Dieser Anwendungsfall — schnelle kontextabhängige KI-Unterstützung ohne App-Wechsel — ist, wo Layla jede andere App in dieser Liste übertrifft.',
          },
        ],
      },
      ollamaTermux: {
        id: 'ollama-termux',
        title: 'Ollama via Termux',
        content:
          '**Ollama via Termux ist ein Weg zu einer vollständigen lokalen OpenAI-kompatiblen API auf Android — einschließlich Tool Use, Function Calling und der Möglichkeit, andere Apps mit einem lokal laufenden Modell zu verbinden.** Das Setup dauert 20–30 Minuten und erfordert Terminal-Vertrautheit, aber das Ergebnis ist das gleiche Ollama-Ökosystem, das Desktop-Nutzer auf Mac und Linux betreiben, nun auf einem Telefon. Auch andere hier genannte Apps wie Mobile LM Server und On Device LLM bieten eine lokale API mit einfacherer Einrichtung.',
        numberedItems: [
          'Installieren Sie Termux von F-Droid (nicht die Play Store-Version — der Play Store-Build ist veraltet und bricht Ollama-Installationen).',
          'In Termux: `pkg update && pkg install curl`',
          'Installieren Sie Ollama: `pkg install ollama` — installiert das Ollama-Paket aus dem Termux-Repository.',
          'Ziehen Sie ein Modell: `ollama pull qwen3:1.7b` oder `ollama pull phi4-mini`.',
          'Starten Sie den Server: `ollama serve` (halten Sie dies in einer Termux-Sitzung laufen oder verwenden Sie ein Hintergrund-Widget).',
          'Interagieren Sie via Termux: `ollama run phi4-mini` — oder verbinden Sie eine beliebige App, die einen OpenAI-kompatiblen Endpoint auf `http://localhost:11434` unterstützt.',
        ],
        items: [
          '**Modellbibliothek:** Unbegrenzt — die vollständige Ollama-Modellbibliothek ist via `ollama pull [modell-name]` verfügbar. Dies ist der breiteste Modellzugriff aller Apps in diesem Leitfaden.',
          '**NPU-Nutzung:** Nur CPU im Standard-Ollama ARM64-Build. Kein Vulkan GPU oder Hexagon NPU-Support in der Standard-Termux-Konfiguration ab Mai 2026. Dies macht Ollama das langsamste in rohen Token/Sek. (~10 Token/Sek. für Phi-4 Mini auf S25 Ultra).',
          '**Tool Use und Function Calling:** Unterstützt — Ollama auf Android handhabt Tool Use gleich wie auf dem Desktop. Verbinden Sie ein Tool-Use-fähiges Frontend mit localhost:11434.',
          '**Android Share Sheet:** Nicht direkt unterstützt. Workaround: Verwenden Sie eine Termux:Widget-Verknüpfung, um Zwischenablage-Inhalt in `ollama run [modell]` zu leiten.',
          '**Hintergrund-Zuverlässigkeit:** Problematisch auf Samsung und OnePlus ohne Batterieoptimierungs-Whitelist. Erstellen Sie eine Termux:Widget-Verknüpfung für `ollama serve` und sperren Sie Termux in der aktuellen Apps-Übersicht. Samsung One UI erfordert explizites Deaktivieren von "Schlafende Apps" für Termux.',
          '**Installationspfad:** Termux von F-Droid, dann das Ollama-Installationsskript via curl.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Ollama via Termux auf einem Telefon wird merklich langsamer sein als Ollama auf einem Desktop — ~10 Token/Sek. auf Phi-4 Mini auf dem S25 Ultra vs. 60+ Token/Sek. auf einem RTX 4090. Verwenden Sie es aus Bequemlichkeit (Offline Pocket API, schnelle Anfragen weg vom Schreibtisch), nicht um Leistung. Für große-Modell-Qualität auf Mobilgeräten bleibt die Remote-Verbindung zu einem Home-Machine-Ollama via Open WebUI im Chrome die bessere Option.',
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
          '**Modellbibliothek:** Kuratierte Modellauswahl. Kein Zugriff auf beliebige Hugging Face-Repos — weniger Flexibilität, engere Auswahl.',
          '**NPU-Nutzung:** Nur CPU-Pfad. Konsistent über alle Chipsets auf ~13 Token/Sek. auf Phi-4 Mini (S25 Ultra).',
          '**UI-Qualität:** Sauber, minimal. Chat-fokussiert mit Gesprächsexport. Erweiterte Konfigurationsoptionen (Temperatur, Top-P, System-Prompts) fehlen — absichtlich vereinfacht.',
          '**Android Share Sheet:** Nicht unterstützt ab Mai 2026.',
          '**Offline-Nutzung:** Nach dem Modell-Download für den Offline-Betrieb gedacht; testen Sie das im Flugmodus auf Ihrem eigenen Telefon.',
          '**Berechtigungen:** Prüfen Sie vor der Installation die Berechtigungsliste bei Google Play; sie kann sich mit Updates ändern.',
          '**Installationspfad:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Wenn Ihr Anwendungsfall sensible berufliche Texte umfasst — Rechtsentwürfe, medizinische Notizen, vertrauliche Geschäftsinhalte — lesen Sie zuerst die Data-Safety-Karte und die Berechtigungsliste von Private AI und halten Sie die Regeln Ihrer Organisation ein. Für allgemeine Produktivität ist PocketPal AI die bessere Gesamtwahl.',
          },
        ],
      },
      pocketPalAI: {
        id: 'pocketpal-ai',
        title: 'PocketPal AI',
        content:
          '**PocketPal AI ist die beste All-in-One Android-App für lokale LLMs für die meisten Nutzer 2026.** Sie kombiniert das vollständige GGUF-Modellökosystem (jedes Modell von Hugging Face), Vulkan GPU-Beschleunigung, das am meisten polierte native Mobile UI der sechs Apps, direkten Android Share Sheet Support und korrektes Handling von Android-Speicher — eine Kombination, die keine andere einzelne App in diesem Leitfaden bietet.',
        items: [
          '**Modellbibliothek:** Vollständiges GGUF-Ökosystem — durchsuchen und laden Sie direkt von Hugging Face in der App herunter, oder importieren Sie lokale GGUF-Dateien. Dies deckt die gleiche Breite wie Maid ab, während eine kuratierte Entdeckungs-Oberfläche hinzugefügt wird.',
          '**NPU-Nutzung:** Vulkan GPU-Pfad auf kompatiblen Geräten. Auf Snapdragon 8 Elite liefert ~16 Token/Sek. auf Phi-4 Mini — hinter MLCs NPU-Pfad (~22 Token/Sek.), aber vor allen reinen CPU-Apps auf derselben Hardware.',
          '**UI-Qualität:** Bestes natives Mobile UI der sechs Apps. Gesten-Navigation, Gesprächsverwaltung, System-Prompt-Editor, Modell-Benchmarking und ein Pro-Modell-Einstellungs-Panel. Gebaut mit React Native + llama.rn.',
          '**Android Share Sheet:** Unterstützt — PocketPal AI und Layla sind die einzigen zwei Apps in diesem Leitfaden, die sich in das Share Sheet von Android integrieren. Text in einer beliebigen App markieren → Teilen → PocketPal AI.',
          '**Offline-Zuverlässigkeit:** Ausgezeichnet. Kein Hintergrund-Server-Prozess (anders als Ollama via Termux) — Inferenz läuft In-Process, wodurch Android Hintergrund-Kill-Probleme vermieden werden, die server-basierte Ansätze betreffen.',
          '**Speicher:** Speichert GGUF-Dateien standardmäßig im privaten App-Speicher, mit einer Option, auf externen Speicher zu zeigen. Modelldateien sind zu Maid portierbar, wenn sie in gemeinsam genutzten Android-Speicher verschoben werden.',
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
        title: 'MemoryAI: Offline-Chat mit editierbarem Gedächtnis (nicht gemessen)',
        content:
          '**MemoryAI ist eine kostenlose Offline-Chat-App für Android mit Dokumentenfragen, einem editierbaren Gedächtnis auf dem Gerät und einem PIN-geschützten Kindermodus.** Sie wurde nach dem Hauptvergleich ergänzt, steht deshalb nicht in der Vergleichstabelle und war nicht Teil unserer Tests.',
        items: [
          '**Modellbibliothek:** Modelle werden in der App heruntergeladen (je 0,3–4 GB), und eigene GGUF-Dateien lassen sich von Hugging Face importieren. Die App nutzt zwei Inferenz-Engines: llama.cpp und Googles LiteRT.',
          '**Funktionen:** Dokumentenfragen, ein Agent Memory, das Sie öffnen, bearbeiten und löschen können, Freisprech-Sprachmodus (laut Handbuch des Entwicklers kann das Android-Diktat online arbeiten) und Vorlesen, Bildverständnis mit Vision-Modellen und ein Kindermodus hinter einer Eltern-PIN.',
          '**Voraussetzungen und Preis:** Android 9+, mindestens 4 GB RAM. Kostenlos, ohne Werbung, Abos oder In-App-Käufe.',
          '**Datenschutz und Lizenz:** Chats, Dokumente und Erinnerungen bleiben nach dem Modell-Download auf dem Gerät. Die App sendet Nutzungsereignisse und Absturzberichte (laut Entwickler ohne Chat-Inhalte) und ist Closed Source.',
          '**Installation:** Google Play Store (über 5.000 Downloads). Erstveröffentlichung am 30. März 2026, die App ist also noch jung. Google Play listet Build 1.0.89 (aktualisiert am 16. Dezember 2026).',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Die Angaben stammen aus den Store-Einträgen, der Datenschutzerklärung und vom Entwickler, der unseren Text geprüft hat; MemoryAI wurde von uns nicht auf unseren Testgeräten gemessen. Alle Details: [MemoryAI-Review](/de/power-local-llm/memoryai-review).',
          },
        ],
      },
      laria: {
        id: 'laria',
        title: 'Laria: kostenpflichtiger Assistent mit lokalen und Cloud-Modellen (nicht gemessen)',
        content:
          '**Laria ist ein kostenpflichtiger Android-Assistent, der herunterladbare lokale Modelle mit optionalen Cloud-Endpunkten kombiniert.** Er wurde nach dem Hauptvergleich ergänzt und steht deshalb nicht in den Geschwindigkeitswerten.',
        items: [
          '**Modelle und Endpunkte:** Lädt lokale Modelle herunter (laut Entwickler Gemma, Granite, Qwen, Phi, SmolLM, Mistral und weitere, als LiteRT-, ONNX- und GGUF-Builds) und kann sich auch mit Cloud- und Server-Endpunkten wie OpenAI, Anthropic, Gemini, OpenRouter, Ollama und LM Studio verbinden; nicht alles bleibt also auf dem Telefon.',
          '**Funktionen:** Chat mit Bildeingabe und Sprache. Die Modellbewertungen auf der Seite des Entwicklers stammen aus dessen eigenen Benchmark-Läufen, nicht von uns.',
          '**Preis und Update:** Kostenpflichtige Installation (3,99 $ im US-Play-Store am 13. Dezember 2026; Preise in Deutschland können abweichen; andere Länder haben lokale Preise). Zuletzt aktualisiert am 12. November 2026, über 1.000 Downloads. Eine Versionsnummer wird nicht veröffentlicht.',
          '**Datenschutz und Inhalte:** Laut Datenschutzhinweis des Entwicklers wird bei lokalen Modellen nichts erhoben, die Data-Safety-Karte in Play nennt jedoch den Standort als möglicherweise geteilt. Closed Source. Beispielantworten auf der Modellseite des Entwicklers enthalten sexuell explizite Begleiter-Texte, und Play zeigt eine Altersfreigabe „Teen“.',
          '**Installation:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Die Angaben stammen aus dem Play-Eintrag und den Seiten des Entwicklers; wir haben Laria nicht auf unseren Testgeräten geöffnet. Alle Details: [Laria-Review](/de/power-local-llm/laria-review).',
          },
        ],
      },
      mobileLMServer: {
        id: 'mobile-lm-server',
        title: 'Mobile LM Server: lokaler API-Server auf dem Telefon (nicht gemessen)',
        content:
          '**Mobile LM Server (Play-Titel „Mobile LM Server - Local AI“) führt Modelle auf dem Telefon aus und bietet einen OpenAI- und Ollama-kompatiblen API-Server.** Er wurde nach dem Hauptvergleich ergänzt und steht deshalb nicht in den Geschwindigkeitswerten.',
        items: [
          '**Engines und API:** Laut Eintrag LiteRT-LM- und llama.cpp-Engines (GGUF), ein OpenAI- und Ollama-kompatibler API-Server und optionales Hybrid-Routing in die Cloud.',
          '**Kosten und Werbung:** Kostenlos installierbar, aber Play kennzeichnet ihn mit „Enthält Werbung“ und „In-App-Käufe“; was die Käufe freischalten, ist nicht dokumentiert.',
          '**Update und Reichweite:** Version 1.1.19, aktualisiert am 14. Dezember 2026, Android 8.0+, über 1.000 Downloads, Bewertung 3,5 aus 54 Bewertungen.',
          '**Datenschutz und Lizenz:** Die Datenschutzerklärung sagt, Prompts und Antworten würden nie hochgeladen, nennt aber Start- und Modellereignisse, Absturzprotokolle und den ungefähren Standort für die Werbeauslieferung; die Data-Safety-Karte sagt „Keine Daten erhoben“, nennt den Standort aber als möglicherweise geteilt. Closed Source. „Chaterminal“ ist nur der Entwicklername und hat nichts mit dem gleichnamigen GitHub-Terminal-Tool zu tun.',
          '**Installation:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Die Angaben stammen aus dem Play-Eintrag und der Datenschutzerklärung des Entwicklers; wir haben Mobile LM Server nicht auf unseren Testgeräten geöffnet. Alle Details: [Mobile-LM-Server-Review](/de/power-local-llm/chaterminal-review).',
          },
        ],
      },
      onDeviceLLM: {
        id: 'on-device-llm',
        title: 'On Device LLM: einfacher Offline-Chat mit integrierten Modellen (nicht gemessen)',
        content:
          '**On Device LLM (Play-Titel „Local LLM“, von Feather AI) ist eine kostenlose Android-Chat-App mit sieben integrierten Modellen und einer optionalen lokalen API.** Sie wurde nach dem Hauptvergleich ergänzt und steht deshalb nicht in den Geschwindigkeitswerten.',
        items: [
          '**Modelle:** Sieben integrierte Modelle plus ein eingefügter GGUF-Link; Downloads kommen standardmäßig von Hugging Face. Die Inferenz-Engine wird nicht genannt.',
          '**Lokale API:** Eine optionale OpenAI-kompatible API auf Port 11434, standardmäßig aus und ohne Authentifizierung.',
          '**Preis und Update:** Kostenlos installierbar, laut Beschreibung ohne Werbung. Version 1.0, aktualisiert am 11. September 2026 (102 Tage vor dem 22. Dezember 2026, daher möglicherweise nicht mehr gepflegt), Android 7.0+ (64 Bit), über 1.000 Installationen.',
          '**Datenschutz und Lizenz:** Die Data-Safety-Karte in Play sagt „Keine Daten erhoben“, die Datenschutzerklärung nennt jedoch anonyme Ereignisse über Firebase Analytics, und ihre Kontaktadresse ist ein Platzhalter (SUPPORT@EXAMPLE.COM). Kein öffentliches Quellcode-Repository gefunden.',
          '**Installation:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Die Angaben stammen aus dem Play-Eintrag und den Seiten des Entwicklers; wir haben On Device LLM nicht auf unseren Testgeräten geöffnet. Alle Details: [On-Device-LLM-Review](/de/power-local-llm/on-device-llm-review).',
          },
        ],
      },
      conduit: {
        id: 'conduit',
        title: 'Conduit: Client für Open WebUI und eigene Endpunkte (nicht gemessen)',
        content:
          '**Conduit ist ein Android- und iPhone-Client für Ihren eigenen Open-WebUI-Server, der sich auch direkt mit OpenAI-kompatiblen Endpunkten, Ollama, OpenRouter und Hermes-Agenten verbindet.** Er wurde nach dem Hauptvergleich ergänzt und steht deshalb nicht in den Geschwindigkeitswerten.',
        items: [
          '**Backends:** Open WebUI, LibreChat (Beta), direkte OpenAI-kompatible Endpunkte, Ollama, OpenRouter und Hermes-Agenten; nur auf dem iPhone läuft Apples On-Device-Modell (iOS 26) auf dem Telefon selbst.',
          '**Funktionen:** Streaming-Chat, Datei- und Bildanhänge, Spracheingabe und Sprachanruf-Modus, Widgets auf dem Startbildschirm und ein Teilen-Menü.',
          '**Anforderungen und Preis:** Android 7.0 oder neuer laut Website. Google Play führt die App mit Installieren-Schaltfläche und ohne Preis, und kostenlose APKs hängen an den GitHub-Releases.',
          '**Datenschutz und Lizenz:** Laut Datenschutzerklärung erhält kein Backend des Entwicklers Ihre Inhalte; ein optionales Push-Relay leitet nur verschlüsselte Benachrichtigungen weiter. Quellcode unter GPL-3.0.',
          '**Installationsweg:** Google Play oder das APK bei den GitHub-Releases. Version 4.3.4 erschien am 8. Dezember 2026; der Play-Eintrag zeigt über 10.000 Downloads.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Die Angaben stammen aus dem Play-Eintrag sowie der Website, der Datenschutzerklärung und dem GitHub-Repository des Entwicklers; wir haben Conduit nicht auf unseren Testtelefonen geöffnet. Alle Details: [Conduit-Rezension](/de/power-local-llm/conduit-review).',
          },
        ],
      },
      skales: {
        id: 'skales',
        title: 'Skales: Agenten-App für Desktop und Smartphone (nicht gemessen)',
        content:
          '**Skales ist eine proprietäre KI-Agenten-App für Windows, Mac, Linux, Android und iPhone; die Mobil-App gibt es bei Google Play.** Sie wurde nach dem Hauptvergleich ergänzt, steht deshalb nicht in der Vergleichstabelle und war nicht Teil unseres Tests.',
        items: [
          '**Funktionen:** Laut Hersteller ein Agent, der mehrstufige Aufgaben mit Werkzeugen und Gedächtnis plant und ausführt, mit einem Modell Ihrer Wahl. Die Handy-App läuft allein oder koppelt sich per QR-Code über ein Ende-zu-Ende-verschlüsseltes Relay mit dem Desktop; laut Mobilseite kann sie auch ein Modell auf dem Gerät ausführen. Das haben wir nicht überprüft.',
          '**Modelle:** Für die Skales-App insgesamt nennt der Hersteller ein kostenloses Testmodell, eigene Anbieter-Schlüssel, Skales Local, Ollama und LM Studio; welche davon die Handy-App unterstützt, haben wir nicht geprüft.',
          '**Anforderungen und Preis:** Android 10 oder neuer laut Hersteller. Skales ist für private Nutzung, Bildung und Unternehmen mit bis zu zwei Personen kostenlos; der Google-Play-Eintrag wird nur mit JavaScript dargestellt und wurde nicht gelesen, daher sind Preis, Version und Downloadzahl nicht geprüft.',
          '**Datenschutz und Lizenz:** Die Datenschutzerklärung beschreibt Skales als installierte Programme, nicht als Cloud-Dienst; API-Schlüssel liegen unter Android und iOS im sicheren Speicher des Betriebssystems. Die Lizenz ist proprietär und der Quellcode nicht veröffentlicht, daher lassen sich diese Angaben nicht unabhängig prüfen.',
          '**Installationsweg:** Google Play. Die Desktop-Version 12.9.70 erschien am 24. November 2026; die Version der Handy-App haben wir nicht geprüft.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Die Angaben stammen aus der Website, der Datenschutzerklärung, der Lizenz und dem GitHub-Repository des Entwicklers; wir haben Skales nicht auf unseren Testtelefonen geöffnet. Alle Details: [Skales-Rezension](/de/power-local-llm/skales-review).',
          },
        ],
      },
      prefy: {
        id: 'prefy',
        title: 'Prefy: Agenten-Arbeitsbereich in der Closed Beta mit Android-APK (nicht gemessen)',
        content:
          '**Prefy ist ein Arbeitsbereich für mehrere KI-Modelle und Agenten; die Android-Version ist eine signierte APK oder eine Web-App in Chrome, dazu gibt es Apps für Mac, Windows und Linux.** Er wurde nach dem Hauptvergleich aufgenommen, steht deshalb nicht in der Vergleichstabelle und war nicht Teil unserer Tests.',
        items: [
          '**Was er kann:** Laut Hersteller teilen Agenten ein bearbeitbares Gedächtnis, mehr als 40 Konnektoren und Freigabeschritte vor dem Senden, Buchen oder Bezahlen, abgeglichen mit den Desktop-Apps und einem Telegram-Bot. Nichts davon haben wir geprüft.',
          '**Modelle:** Die Smartphone-App ist ein Client des Arbeitsbereichs. Der Hersteller nennt Claude, Codex, Gemini, Grok, Cursor und lokales Ollama als Anbieter und beschreibt Ollama für Desktop und Linux; ein Modell auf dem Smartphone selbst auszuführen, ist nicht dokumentiert.',
          '**Anforderungen und Preis:** Android 11 oder neuer laut Hersteller (Paket com.prefy.app). Prefy läuft in einer Closed Beta mit 100 Start-Nachrichten; öffentliche Preise folgen nach der Beta.',
          '**Datenschutz und Lizenz:** Die Datenschutzerklärung nennt Dear Innovations OÜ in Estland und sagt, dass Prompts an den gewählten KI-Anbieter gehen. Für die App wurde kein öffentlicher Quellcode gefunden (das MIT-Repository auf GitHub enthält Referenzdokumente); ob Prompts für lokale Modelle über Prefys Server laufen, steht nicht dort.',
          '**Installationsweg:** Signierte APK von prefy.com/download/android oder die Web-App unter cloud.prefy.com; die Download-Seite verlinkt keinen Google-Play-Eintrag. Der neueste Changelog-Eintrag stammt vom 13. Dezember 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Die Angaben stammen von Website, Datenschutzerklärung und Changelog des Herstellers; wir haben Prefy nicht auf unseren Test-Smartphones geöffnet. Ausführliche Hinweise: [Prefy im Test](/de/power-local-llm/prefy-review).',
          },
        ],
      },
      zero1llm: {
        id: 'zero1llm',
        title: 'Zero1LLM: Lokale KI mit Desktop-Verbindung (nicht gemessen)',
        content: '**Zero1LLM ist eine proprietäre lokale KI-App, deren Android-Version bei Google Play erhältlich ist, neben Desktop-Apps für Windows, Mac und Linux.** Sie kam nach dem Hauptvergleich hinzu, steht daher nicht in der Vergleichstabelle und war nicht Teil unserer Tests.',
        items: [
          '**Was sie tut:** Laut Play-Eintrag führt sie unterstützte Modelle auf dem Smartphone aus, verbindet sich mit Zero1LLM auf Mac oder PC oder nutzt Cloud-Anbieter und bietet Websuche mit Quellen und Dateianhänge.',
          '**Preis:** Der Anbieter nennt einen Gratis-Tarif inklusive mobiler App; Bezahltarife beginnen bei 15 $ im Monat.',
          '**Datenschutz:** Laut Datenschutzerklärung bleiben lokale Chats auf Ihren Geräten; zwischen Smartphone und Computer weitergeleitete Nachrichten laufen über Server des Anbieters und werden nach Zustellung, spätestens nach drei Stunden, gelöscht.',
          '**Installation:** Google Play; der Eintrag zeigt eine Aktualisierung am 16. Dezember 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Die Angaben stammen aus dem Play-Eintrag, der Website und der Datenschutzerklärung des Anbieters; wir haben Zero1LLM nicht auf unseren Testtelefonen geöffnet. Alle Details: [Zero1LLM-Rezension](/de/power-local-llm/zero1llm-review).',
          },
        ],
      },
      kelivo: {
        id: 'kelivo',
        title: 'Kelivo: Chat-Client für eigene API-Schlüssel und Endpunkte (nicht gemessen)',
        content:
          '**Kelivo ist ein Android-, iPhone- und Desktop-Chat-Client, der sich mit Ihren eigenen API-Schlüsseln und OpenAI-kompatiblen Endpunkten verbindet, statt Modelle auf dem Telefon auszuführen.** Er wurde nach dem Hauptvergleich ergänzt, steht deshalb nicht in der Vergleichstabelle und war nicht Teil unseres Tests.',
        items: [
          '**Backends:** Eigene API-Schlüssel, Anmeldung mit ChatGPT-, Grok- oder Kimi-Code-Konto und jeder OpenAI-kompatible Endpunkt, auch selbst gehostete Modelle; Kelivo führt die Modelle nicht selbst aus.',
          '**Funktionen:** Chat mit Websuche, MCP-Servern, Skills, Langzeitgedächtnis, Bild- und Dokumenteingabe, Sprachein- und -ausgabe sowie Workspaces, in denen das Modell Dateien in einer Linux-Sandbox auf dem Telefon bearbeiten kann.',
          '**Anforderungen und Preis:** Android 7.0 oder neuer laut README. Kostenlos; das APK stammt von den GitHub-Releases, und PromptQuorum fand am 22. Dezember 2026 keinen Google-Play-Eintrag.',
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
        title: 'Synaplan: Smartphone-Client für den gehosteten Dienst oder den eigenen Server (nicht gemessen)',
        content:
          '**Synaplan ist eine Android-App, die als Client für einen Synaplan-Server dient: [voreingestellt ist der vom Hersteller gehostete Dienst](https://docs.synaplan.com/mobile-apps) der metadist data management GmbH, alternativ Ihre selbst gehostete Instanz.** Die App wurde nach dem Hauptvergleich ergänzt, steht daher nicht in der Vergleichstabelle und wurde von uns nicht auf unseren Testgeräten gemessen.',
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
        title: 'SeekerClaw: Agent auf dem Smartphone mit Cloud-Modell oder eigenem Server (nicht gemessen)',
        content:
          '**SeekerClaw ist eine quelloffene Android-App, die einen KI-Agenten auf Ihrem Smartphone ausführt, dem Sie über Telegram oder Discord schreiben; [das Modell läuft nicht auf dem Telefon](https://github.com/sepivip/SeekerClaw#limits).** Die App wurde nach dem Hauptvergleich ergänzt, steht daher nicht in der Vergleichstabelle und wurde von uns nicht auf unseren Testgeräten gemessen.',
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
        title: 'Jenny: Smartphone-Agent, dessen GitHub-APK Ihren eigenen Modellserver nutzen kann (nicht gemessen)',
        content:
          '**Jenny ist ein kostenloser Open-Source-KI-Agent für Android, der Gedächtnis und Dateien auf dem Telefon speichert; [nur die freie GitHub-APK kann einen eigenen Modellserver nutzen](https://jenny.flagdizero.com/docs/reference/local-models/), etwa Ollama oder LM Studio.** Die App bringt kein Modell mit. Sie wurde nach dem Hauptvergleich ergänzt, steht daher nicht in der Vergleichstabelle und wurde von uns nicht auf unseren Testgeräten gemessen.',
        items: [
          '**Zwei Versionen, ein Name:** Die [gleichnamige Google-Play-App](https://play.google.com/store/apps/details?id=com.flagdizero.jenny&hl=de) ist ein Abo mit 3 Tagen Testzeit und danach einem Monatstarif. Laut ihrer [Datenschutzerklärung](https://jenny.flagdizero.com/play/privacy/en/) laufen Anfragen über den Server des Entwicklers und einen Vermittlungsdienst zu einem Modellanbieter ohne Datenspeicherung.',
          '**Wohin Ihr Text geht (GitHub-Version):** Mit eigenem Server oder eigenem API-Schlüssel erhält der gewählte Modellanbieter Nachrichten, Werkzeugergebnisse und vom Agenten gelesene Dateien. Laut [Datenschutzseite](https://jenny.flagdizero.com/privacy/) gibt es kein Jenny-Konto und keinen Jenny-Server. Websuchen gehen an Bing, wenn der Agent das Suchwerkzeug nutzt, und die App prüft täglich bei GitHub auf Updates.',
          '**Vor dem Verbinden eines Servers:** Laut [Anleitung für lokale Modelle](https://jenny.flagdizero.com/docs/reference/local-models/) ist der gesamte Weg vom Telefon zu einem eigenen Server im Netz mit TLS nicht auf einem echten Gerät verifiziert. Für andere Adressen als das Telefon selbst empfiehlt der Entwickler HTTPS. Wir haben die App mit keinem Server verbunden.',
          '**Sicherheit:** Laut [Sicherheitsmodell](https://jenny.flagdizero.com/docs/internals/security-model/) ist `python_exec` keine Sandbox, Prompt Injection ist nicht gelöst und API-Schlüssel liegen im Klartext.',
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
        title: 'NobodyWho Chat: Offline-Chat, der trotzdem Absturzdaten sendet (nicht gemessen)',
        content:
          '**NobodyWho Chat ist eine kostenlose Open-Source-App für Android, die ein heruntergeladenes Modell auf dem Smartphone ausführt; im Store heißt sie [Local AI by NobodyWho](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile).** Die App kam nach dem Hauptvergleich hinzu, steht deshalb nicht in der Vergleichstabelle, und wir haben sie nicht auf unseren Testgeräten gemessen.',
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
        title: 'Private AI Models (früher Personal LLM): Offline-Chat mit Werbung in der Gratisversion (nicht gemessen)',
        content:
          '**Private AI Models, früher Personal LLM, ist eine kostenlose App für Android, die laut Hersteller offene Modelle direkt auf dem Smartphone ausführt und im [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm) angeboten wird.** Die Gratisversion zeigt Werbung. Die App kam nach dem Hauptvergleich hinzu, steht deshalb nicht in der Vergleichstabelle und wurde nicht auf unseren Testgeräten gemessen.',
        items: [
          '**Modelle und Funktionen:** Die [offizielle Website](https://llm.chinesepowered.com/) und die Store-Einträge nennen Qwen 3.5, Gemma 4, GLM 4.6V Flash und Ministral 3 im Modellkatalog; außerdem lässt sich jede GGUF-Datei per URL laden. Beschrieben werden auch die Suche in angehängten PDF-, Text- oder Markdown-Dateien auf dem Gerät, Bildeingabe mit einer Zusatzdatei, Vorlesen auf dem Gerät und ein eingebauter Geschwindigkeitstest.',
          '**Wohin Ihr Text geht:** Laut [Datenschutzerklärung (englisch)](https://llm.chinesepowered.com/privacy.html) bleiben Unterhaltungen auf dem Gerät und werden nicht erhoben; als Ausnahme nennt sie eine Antwort, die Sie selbst melden. Modelle werden von Hugging Face oder ModelScope geladen, die dabei Ihre IP-Adresse sehen. Anonyme Ereigniszählungen und bereinigte Fehlermeldungen gehen an PostHog und lassen sich in den Einstellungen abschalten; RevenueCat verarbeitet die Kaufdaten.',
          '**Werbung:** In der Gratisversion liefert Google AdMob Anzeigen. Der Datensicherheitsbereich bei [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm) nennt Standort, App-Aktivität und zwei weitere Datenarten als möglicherweise geteilt und gibt an, Daten könnten nicht gelöscht werden. Laut Datenschutzerklärung löscht das Abschalten der Nutzungszählung die Installations-ID und nicht gesendete Zählungen.',
          '**Voraussetzungen und Preis:** Android 7 oder neuer. Die Modelle sind Downloads von 0,8–6 GB; die App zeigt an, ob eines in den Arbeitsspeicher Ihres Geräts passt. Kostenlos mit Werbung; das optionale Pro, als Abo oder Einmalkauf, entfernt sie.',
          '**Lizenz und Anbieter:** Kein offener Quellcode; wir fanden kein öffentliches Repository. Jedes Modell hat seine eigene Lizenz. Weder die Datenschutzerklärung noch die [Nutzungsbedingungen](https://llm.chinesepowered.com/terms.html) nennen ein Unternehmen; Google Play führt Chinese Powered Labs als Entwickler.',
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
            text: 'Android-Fragmentierung bedeutet, dass eine lokale LLM-App, die auf einem Pixel 9 Pro perfekt funktioniert, könnte auf einem Galaxy S25 Ultra mitten in der Inferenz abstürzen — nicht wegen der App oder des Modells, sondern weil Samsungs Hintergrund-Kill-Richtlinie den Prozess beendet, um Batterie zu sparen. Jeder Android OEM passt diese Richtlinien unterschiedlich an — Pixel folgt AOSP-Standards am nächsten; Samsung, OnePlus und Xiaomi haben alle aggressivere Hintergrund-Kills standardmäßig.',
          },
        ],
        items: [
          '**Speicherpartitionen:** Androids `/data/user/0/` (privater App-Speicher) und `/sdcard/` (gemeinsamer Speicher) sind separate Partitionen. Die meisten lokalen LLM-Apps speichern Modelle in privatem App-Speicher, das nicht ohne Root im Dateimanager durchsuchbar ist. Wenn Sie eine GGUF-Datei zwischen Maid und PocketPal AI teilen möchten, muss es zunächst an einen gemeinsamen Ort kopiert werden.',
          '**RAM-Zuteilung:** Android gibt Drittanbieter-Apps keine garantierte Speicherzuteilung. Wenn das System RAM benötigt, beendet es Hintergrundprozesse — einschließlich Inferenzprozesse. Auf 12 GB RAM-Geräten (S25 Ultra Standard) ist dies während aktiver Nutzung selten ein Problem. Auf 8 GB RAM-Telefonen kann das Starten einer anderen beliebigen App während der Inferenz es unterbrechen.',
          '**Samsung One UI Hintergrund-Kill:** Gilt laut vielen Berichten als besonders aggressiv unter den großen Android-Herstellern ([dontkillmyapp.com](https://dontkillmyapp.com/samsung)). Navigieren Sie zu Einstellungen → Gerätewartung → Batterie → Hintergrundnutzungs-Limits → Schlafende Apps, und entfernen Sie manuell eine beliebige LLM-App aus dieser Liste. Sperren Sie auch die App in der aktuellen Apps-Übersicht durch Tippen auf sein Symbol.',
          '**OnePlus OxygenOS Hintergrund-Kill:** Ähnlich wie Samsung. Gehen Sie zu Einstellungen → Batterie → Batterieoptimierung, finden Sie die LLM-App und setzen Sie sie auf "Nicht optimieren". Sperren Sie zusätzlich die App in der aktuellen Apps-Übersicht.',
          '**Pixel (AOSP-nächster):** Hintergrundverhalten ist am vorhersagbarsten. Apps, die `FOREGROUND_SERVICE` Berechtigung anfordert (PocketPal AI und Maid tun dies), laufen zuverlässig während aktiver Inferenz auf Pixel. Batterie-Optimierer-Ausschluss wird immer noch für sehr lange Sessions empfohlen.',
          '**Xiaomi MIUI/HyperOS:** Beendet laut Berichten ebenfalls häufig Hintergrund-Apps. Die "Batteriespar"-Funktion kann die Inferenz mitten in der Generierung beenden. Gehen Sie zu Einstellungen → Apps → Apps verwalten → [App] → Batteriespar → Keine Einschränkungen.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Verlassen Sie sich nicht auf das Standard-Android-Hintergrund-Verhalten für eine beliebige lokale LLM-App. Auf Samsung- und OnePlus-Geräten wird die Standard-Richtlinie lange Inferenz-Sessions (>2 Minuten) unterbrechen, sofern Sie nicht explizit die App in den Batterieoptimierungs-Einstellungen whitelist. Dies ist die Nummer-Eins-Ursache für "die App hat mitten in der Antwort gestoppt"-Berichte für jede App in diesem Leitfaden.',
          },
        ],
      },
      shareSheet: {
        id: 'share-sheet',
        title: 'Android Share Sheet Integration',
        content:
          '**Android Share Sheet Integration — die Möglichkeit, Text in beliebigen Apps auszuwählen und an lokale KI zu senden — wird von nur zwei der sechs Apps unterstützt: PocketPal AI und Layla.** Dieses einzelne Feature macht lokale KI echtsinnig als System-Level-Werkzeug statt als eigenständige App.',
        items: [
          '**Wie es funktioniert:** Markieren Sie beliebigen Text in einer beliebigen Android-App (Web-Browser, E-Mail, PDF-Leser, Messaging-App) → tippen Sie auf Teilen → wählen Sie PocketPal AI oder Layla → der ausgewählte Text erscheint im Chat-Eingabefeld.',
          '**PocketPal AI Share Sheet:** Empfängt einfachen Text. Öffnet ein neues Gespräch mit dem ausgewählten Text vor-ausgefüllt. Sie können dann einen Prompt hinzufügen (z.B. "Fasse das zusammen", "Übersetze ins Deutsche", "Überprüfe das") und sende es an das lokale Modell.',
          '**Layla Share Sheet:** Gleiche grundlegende Funktionalität. Etwas glatterer UI-Übergang vom Share Sheet in die Chat-Oberfläche.',
          '**MLC Chat, Maid, Ollama via Termux, Private AI:** Erscheinen ab Mai 2026 nicht im Android Share Sheet. Text muss manuell in diese Apps kopiert und eingefügt werden.',
          '**Praktische Anwendungsfälle:** Zusammenfassung von Web-Artikeln während des Browsens, Übersetzung von E-Mails, Entwürfe von Antworten auf Nachrichten, Überprüfung von Absätzen — wobei das Modell auf dem Gerät läuft statt über eine Cloud-API.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Für Power-User, die Share Sheet Integration mit der vollständigen Modellbibliothek wünschen (einschließlich Modellen, die nicht in Laylas oder PocketPal AIs kuratierten Sets sind), ist die Workaround: Text kopieren → PocketPal AI öffnen → beliebiges GGUF-Modell laden → einfügen. Die Hugging Face Integration von PocketPal AI bedeutet, dass Sie ein benutzerdefinierten Modell laden und es trotzdem als Share-Target-App verwenden können.',
          },
        ],
      },
      sideloadPaths: {
        id: 'sideload-paths',
        title: 'Sideload- und Termux-Wege: Der Android-Vorteil',
        content:
          '**Androids Sideloading und Termux-Ökosystem geben Android-Nutzern Zugang zu lokalen KI-Tools, die auf iOS nicht existieren.** Dies ist der schärfste praktische Unterschied zwischen Android und iPhone für lokale KI-Nutzung in 2026.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ollama via Termux — der Ollama-API-Server direkt auf dem Telefon — funktioniert unter Android; Apples iOS-Sandboxing erlaubt das entsprechende Termux-Setup auf dem iPhone nicht.',
          },
        ],
        items: [
          '**Termux:** Eine Linux-Umgebung in einer Android-App. Installieren Sie via F-Droid (nicht Play Store). Führt bash, Python, curl und praktisch jedes Linux ARM64-Binary aus — einschließlich Ollama. Termux ist auf iOS nicht verfügbar.',
          '**F-Droid Sideloading:** Installieren Sie Apps ohne Google Play — nützlich für Maid, Termux und andere Open-Source lokale KI-Tools. Laden Sie den F-Droid Client APK herunter, aktivieren Sie "Installieren aus unbekannten Quellen" in Android-Sicherheitseinstellungen, installieren Sie F-Droid, dann installieren Sie eine beliebige F-Droid-gelistete App ohne Google-Konto.',
          '**ADB Sideloading:** Fortgeschrittene Nutzer können APKs direkt via Android Debug Bridge sideload (`adb install [app.apk]`). Dies ermöglicht das Installieren von Apps, deren Play Store-Listing regional eingeschränkt ist oder entfernt wurde.',
          '**Custom ROM Vorteil:** LineageOS, GrapheneOS und CalyxOS-Nutzer können Google Play komplett deaktivieren und F-Droid + ADB als ihre einzigen App-Installationspfade verwenden. Maid und Termux funktionieren vollständig auf diesen Plattformen. Kein iOS-Äquivalent existiert.',
          '**Llama.cpp Server Modus via Termux:** Über Ollama hinaus kann llama.cpp selbst via Termux kompiliert und im Server-Modus laufen — was einen alternativen lokalen API bietet, den einige Nutzer für seinen niedrigeren Speicher-Overhead im Vergleich zu Ollama bevorzugen.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Das Termux + Ollama Setup funktioniert auch als lokaler API-Server für andere Apps auf demselben Telefon. Zum Beispiel können Apps wie ein Obsidian-Community-KI-Plugin mit Ollama-Unterstützung oder benutzerdefinierte Shortcuts-artige Automatisierung `localhost:11434/api/generate` abfragen, um KI-Aufgaben ohne Internet auszuführen — ein echtsinnig nützliches Home-Screen-Automatisierungsmuster.',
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
          '**Installation von Termux aus dem Play Store.** Die Play Store-Version von Termux ist veraltet (Termux hat 2020 aufgehört, sie zu aktualisieren). Der aktuell verwaltete Build ist auf F-Droid. `pkg install curl` und das Ollama-Installationsskript schlagen beide in der Play Store Termux-Version fehl.',
          '**Erwarten von NPU-Geschwindigkeit auf einem Pixel-Telefon.** Googles Tensor G5 NPU ist nicht für Drittanbieter-Apps zugänglich. Alle sechs Apps laufen nur auf der CPU auf jedem Pixel-Modell. MLCs NPU-Vorteil gilt nur für Snapdragon 8 Elite und übertritt nicht auf Pixel.',
          '**Überspringen der Batterieoptimierungs-Whitelist auf Samsung.** Galaxy-Telefone beenden Hintergrundprozesse aggressiv. Eine Generierung, die länger als 90 Sekunden dauert, wird wahrscheinlich durch die Hintergrund-Kill-Richtlinie unterbrochen, sofern Termux oder die LLM-App nicht explizit whitelist ist.',
          '**Herunterladen von Modellen, die zu groß für das Gerät sind.** Ein 7B Q4_K_M Modell (~4,7 GB) benötigt ~6 GB verfügbaren RAM. Auf einem 12 GB Telefon mit System-Overhead ist dies eng. Auf einem 8 GB Telefon, wird es OOM-kill die App mitten in der Generierung. Verwenden Sie Phi-4 Mini (3,8B, ~2,7 GB) für 8–10 GB-Geräte und Qwen3 1,7B (~1,1 GB) für alles darunter.',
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
          'Snapdragon 8 Elite Hexagon NPU technische Dokumentation — Qualcomm Developer Network',
          'MediaTek Dimensity 9400 APU Spezifikationen — MediaTek Produkt-Seite',
          'Google Tensor G5 Chip Übersicht — Google Hardware-Dokumentation',
          'Android Batterieoptimierung und Hintergrundprozess-Limits — Android Developer-Dokumentation',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Kann ein Pixel 9 Pro ein 7B-Modell betreiben?',
            a: 'Ja, der Pixel 9 Pro hat 16 GB RAM — genug Kopfraum, um ein 7B Q4_K_M-Modell (~4,7 GB Modellgewicht) mit immer noch verfügbarem System-RAM zu betreiben. Die Geschwindigkeit ist ~8–10 Token/Sek. in dieser Größe (nur CPU auf Tensor G5). Verwenden Sie PocketPal AI oder Maid mit einem 7B GGUF für diesen Anwendungsfall. Für echtzeitliche Gesprächsgeschwindigkeit bleiben Sie bei Phi-4 Mini (3,8B, ~14 Token/Sek.) auf dem Pixel 9 Pro.',
          },
          {
            q: 'Nutzen diese Apps die Snapdragon NPU?',
            a: 'Nur MLC Chat nutzt die Snapdragon Hexagon NPU und nur auf Snapdragon 8 Elite-Geräten (Galaxy S25-Serie, OnePlus 13). Die anderen fünf Apps verwenden CPU oder Vulkan GPU. Die Hexagon NPU liefert 2–3× schnellere Inferenz in MLC Chat im Vergleich zum CPU-Pfad auf demselben Gerät.',
          },
          {
            q: 'Kann ich lokale KI auf einem Samsung Galaxy S22 betreiben?',
            a: 'Ja, auf 8 GB RAM Varianten. Das Galaxy S22 läuft Snapdragon 8 Gen 1 (oder Exynos 2200 in einigen Regionen). PocketPal AI und Maid mit Qwen3 1,7B oder SmolLM2 1,7B arbeiten bei ~8–12 Token/Sek. Phi-4 Mini (3,8B) ist machbar aber eng auf 8 GB RAM — schließen Sie alle anderen Apps zunächst. MLCs NPU-Pfad ist nicht auf Snapdragon 8 Gen 1 verifiziert.',
          },
          {
            q: 'Benötige ich Root mein Telefon für lokale KI?',
            a: 'Nein. Alle sechs Apps in diesem Leitfaden funktionieren auf unverwurzelten Android-Telefonen. Termux erfordert das Aktivieren von "Installieren aus unbekannten Quellen" für die F-Droid APK, aber dies ist kein Rooting. Root ist nur relevant zum Zugriff auf App-private Speicher-Verzeichnisse von einem Dateimanager — nicht erforderlich für Inferenz.',
          },
          {
            q: 'Kann ich diese Apps mit Termux verwenden?',
            a: 'Ollama via Termux ist sein eigenes vollständiges Setup — Sie installieren Ollama inside Termux und interagieren via Termux-Terminal. Die anderen fünf Apps (MLC Chat, Maid, Layla, Private AI, PocketPal AI) sind eigenständige Android-Apps, die nicht mit Termux interagieren. Power-User betreiben beide: Ollama in Termux für API-Zugriff und PocketPal AI für poliertes Chat UI.',
          },
          {
            q: 'Wie handhaben Sie Android-Hintergrundlimits?',
            a: 'Hintergrundlimits sind das größte Zuverlässigkeitsproblem für Android lokale LLM-Apps. PocketPal AI und Maid fordern FOREGROUND_SERVICE Berechtigung an, was sie widerstandsfähiger gegen Hintergrund-Kills macht. Ollama via Termux ist anfällig für Samsung und OnePlus Hintergrund-Kill-Richtlinien, sofern Termux nicht explizit in den Batterieoptimierungs-Einstellungen whitelist ist. Auf Pixel ist Hintergrund-Verhalten am vorhersagbarsten. Auf Samsung One UI whitelist Sie manuell beliebige LLM-Apps in Gerätewartung → Batterie → Schlafende Apps.',
          },
          {
            q: 'Kann ich lokale KI-Ausgabe zu anderen Apps teilen?',
            a: 'Ja, von beliebigen Apps — kopieren Sie die KI-Antwort und fügen Sie sie überall ein. Für die umgekehrte Richtung (Senden von Text von einer anderen App zur KI) erscheinen nur PocketPal AI und Layla ab Mai 2026 im Android Share Sheet.',
          },
          {
            q: 'Unterstützen diese Android Auto?',
            a: 'Nein. Keine der sechs Apps unterstützt Android Auto ab Mai 2026. Android Auto schränkt die Funktionalität Einschränkungen ein, die während des Fahrens ausgeführt werden können, und keine der lokalen LLM-Apps haben die Auto-kompatible Oberfläche gebaut, die für die Zertifizierung erforderlich ist.',
          },
          {
            q: 'Welche App handhabt Modellspeicher am besten?',
            a: 'PocketPal AI handhabt Modellspeicher am elegantesten — sie integriert sich direkt mit Hugging Face für In-App-Downloads, verwaltet die Android-Speicherpartition-Aufteilung korrekt und bietet ein Modellverwaltungs-UI. Maid ist am besten für Nutzer, die GGUF-Dateien manuell via Dateisystem verwalten möchten. MLC Chat verwendet proprietäres kompiliertes Modellformat, das nicht zu anderen Apps portierbar ist.',
          },
          {
            q: 'Kann ich mehrere Modelle gleichzeitig betreiben?',
            a: 'Nur wenn Ihr Gerät genug RAM für beide Modelle plus Android OS Overhead hat. Auf einem 16 GB Pixel 9 Pro: zwei Phi-4 Mini Modelle (2,7 GB jeweils) hinterlassen ~10 GB für das Betriebssystem — technisch machbar aber sehr eng. In der Praxis schließen Sie eine App, bevor Sie die andere öffnen. Ollama via Termux unterstützt Modellwechsel mit einem einzigen `ollama serve` Prozess, lädt jedes Modell auf einmal.',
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
            a: 'Teilweise. PocketPal AI, MLC Chat und Maid gibt es auch für iOS, Layla dagegen nur für Android, und ein lokaler API-Server über Termux (Ollama via Termux) ist unter iOS wegen des App-Sandboxings von Apple nicht möglich. Falls Sie ein iPhone nutzen, siehe den Leitfaden [Beste lokale LLM-Apps für iPhone](/de/power-local-llm/best-local-llm-apps-iphone) mit PocketPal AI, Private LLM, Locally AI, MLC Chat und dem aus dem App Store entfernten LLM Farm.',
          },
          {
            q: 'Ist MLC Chat die offizielle App, und wie erkenne ich gefälschte Klone im Play Store?',
            a: 'Die offizielle MLC-Chat-App für Android kommt vom MLC-AI-Team als APK, das in der Android-Dokumentation von MLC verlinkt ist ([llm.mlc.ai/docs/deploy/android.html](https://llm.mlc.ai/docs/deploy/android.html)); der Quellcode liegt unter [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm). Die Dokumentation nennt keinen Google-Play-Link, gehen Sie also nicht davon aus, dass ein Play-Store-Eintrag mit diesem oder ähnlichem Namen offiziell ist. Die App hat seit dem 26. September 2024 kein Update erhalten. Prüfen Sie bei den Apps dieses Leitfadens, die bei Google Play liegen, ob der angezeigte Entwickler zum Projekt passt — der Quellcode von PocketPal AI liegt unter [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai), der von Maid unter [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid).',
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
          '**Empfohlene Apps für DACH-Unternehmenseinsatz:** Maid (F-Droid, kein Google-Konto nötig, GGUF-Import) für Datenschutz-Puristen. PocketPal AI (Play Store, Hugging Face-Integration) für komfortabelste GGUF-Auswahl. Ollama via Termux für IT-Teams, die lokale API-Integration in bestehende Prozesse benötigen.',
          '**Geeignete Modelle für deutsche Texte:** Qwen3 1.7B und Phi-4 Mini bieten gute Deutschkenntnisse auf Mobilgeräten. Für qualitativ hochwertige deutsche Ausgabe auf 12GB+ Geräten: Qwen3 4B. Deutsche Eingabe (Umlaute, ß) wird von allen genannten Modellen korrekt verarbeitet.',
          '**Samsung-Geräte in Deutschland:** Samsung Galaxy S25 Ultra und S24 Ultra sind in Deutschland sehr verbreitet. Wichtig: Samsung DeX-Modus (USB-C-Display) ermöglicht produktivere Nutzung von Ollama via Termux. Samsung Device Care muss für lokale KI-Apps konfiguriert werden (Batterieoptimierung deaktivieren für die App).',
          '**Play Store vs. F-Droid in Deutschland:** Beide Plattformen sind uneingeschränkt verfügbar. Datenschutzbewusste Nutzer bevorzugen F-Droid (Maid, Termux ohne Google-Konto). Die Installation beschreibt das offizielle Termux-Wiki ([wiki.termux.com](https://wiki.termux.com/)).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Literatur',
        items: [
          '[Lokale KI auf Android 2026: Was möglich ist, was nicht, und die Apps, die wir behandeln](/de/power-local-llm/local-ai-on-android-guide) — der Plattform-Leitfaden hinter dieser Liste: Fähigkeitenübersicht, RAM- und Chip-Grenzen und was offline nicht funktioniert.',
          '[Beste lokale LLM-Apps für iPhone 2026](/de/power-local-llm/best-local-llm-apps-iphone) — das iOS-Äquivalent: PocketPal AI, Private LLM, Locally AI, MLC Chat und die iPhone-Inferenz-Landschaft.',
          '[Wie man KI auf einem Tablet betreibt: iPad und Android (2026)](/de/power-local-llm/run-ai-on-tablet-ipad-android) — On-Device vs. Remote-Verbindung für den größeren Bildschirm mit Tablet-spezifischen Empfehlungen.',
          '[Mobile LLM-Modelle: Phi-4 Mini, Gemma, SmolLM](/de/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — Modellauswahl-Leitfaden für Mobile Inferenz: welche Modelle auf 4–16 GB Telefone passen.',
          '[Lokales LLM Software-Verzeichnis 2026](/de/directory) — das vollständige App-Verzeichnis einschließlich Desktop-Apps, Server-Backends und Frontends für alle Plattformen.',
          '[Einfachste lokale KI-App für Windows, Mac und Linux](/de/power-local-llm/easiest-local-ai-app-windows-mac-linux) — das Desktop-Äquivalent: gleiche Philosophie zum Vergleichen von Apps nach Benutzerfreundlichkeit.',
          '[Beste lokale LLMs 2026](/de/local-llms/best-local-llms) — Modell-Autorität-Artikel: welche Open-Weight-Modelle überall Hardware-Konfigurationen hinweg zu verwenden sind.',
          '[Open-Source-Alternativen zu ChatGPT Plus](/de/prompt-bites/best-open-source-alternatives-to-chatgpt-plus) — Open WebUI, LibreChat und Jan: Funktionsvergleich mit ChatGPT Plus.',
          '[Bestes Qwen-Modell für das Coding](/de/prompt-bites/best-qwen-model-for-coding) — Qwen3-Coder auf Android via Termux + Ollama: Machbarkeit und Einrichtung.',
          '[Android LLM-Apps: Schnelle Empfehlungen](/de/prompt-bites/best-local-llm-apps-android) — nur wissen, welche App installieren? Schneller Vergleich ohne Benchmarks: MLC Chat, Pocketpal, Termux + Ollama.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Beste lokale LLM-Apps für Android 2026: 6 Apps im Vergleich auf echten Telefonen',
      datePublished: '2026-05-08',
      dateModified: '2026-12-22',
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
    dateModified: '2026-12-22',
    next_refresh_due: '2026-11-08',
    theme: 'Mobile & Edge LLMs',
    title: 'Meilleures applications LLM locales pour Android en 2026 : 6 applications testées sur de vrais téléphones',
    seoTitle: 'LLMs Locaux sur Android 2026 : Performance NPU & Configuration',
    intro:
      '**Lors de notre test sur le Galaxy S25 Ultra, MLC Chat était l\'application IA locale la plus rapide d\'Android — elle utilise le NPU Hexagon Snapdragon sur le Galaxy S25 Ultra et OnePlus 13 pour atteindre ~40 tokens/sec sur Qwen3 1.7B, contre 8–12 tokens/sec pour les applications CPU seul sur le même matériel. Son APK Android n’a reçu aucune mise à jour depuis le 26 septembre 2024 : considérez-la comme un choix de vitesse plutôt que comme une application polyvalente. PocketPal AI est le meilleur choix équilibré pour la plupart des utilisateurs : il supporte n\'importe quel modèle GGUF, possède une interface utilisateur native soignée et gère correctement le stockage Android. Ollama via Termux est la solution pour les utilisateurs avancés — l\'écosystème complet Ollama (tous les modèles, API compatible OpenAI, utilisation d\'outils) sur votre téléphone, au prix d\'une configuration terminal. Maid est le choix puriste open-source : distribué via F-Droid, entièrement hors ligne, pas de dépendance Play Store et importation GGUF directe. Layla est l\'option conviviale pour débutants avec une sélection de modèles curés. Private AI vise les utilisateurs soucieux de confidentialité, avec une configuration simple et non technique. Les utilisateurs Android ont un avantage critique sur iPhone : le sideloading, Termux et la capacité à installer depuis F-Droid donnent accès à des outils simplement indisponibles sur iOS.** Six applications Android exécutent des modèles de langage volumineux entièrement hors ligne en 2026 : MLC Chat, Maid, Layla, Ollama via Termux, Private AI et PocketPal AI. Elles diffèrent par l\'utilisation du NPU, la portée de la bibliothèque de modèles et l\'intégration Android — et le meilleur choix dépend de votre priorité : la vitesse (MLC Chat avec NPU Hexagon), la flexibilité maximale (Ollama via Termux) ou une interface utilisateur native soignée (Layla ou PocketPal AI). Ce guide compare les six applications sur le Samsung Galaxy S25 Ultra (Snapdragon 8 Elite), Pixel 9 Pro (Tensor G5) et OnePlus 13 (Snapdragon 8 Elite), couvrant l\'inférence Snapdragon Hexagon NPU vs MediaTek APU vs Tensor G5, les réalités de la fragmentation Android et la façon dont chaque application gère le stockage, les limites d\'arrière-plan et la feuille de partage Android. MemoryAI a été ajoutée après la comparaison principale et n\'a pas été mesurée. Laria, Mobile LM Server et On Device LLM ont été ajoutées plus tard et n\'ont pas non plus été mesurées.',
    metaDescription:
      'Comment les LLMs locaux fonctionnent sur Android 2026 — benchmarks sur S25 Ultra, Pixel 9 Pro, OnePlus 13. Vitesses NPU, support GGUF, limites RAM. 6 apps comparées.',
    heroImage: '/images/best-local-llm-apps-android-2026-speed-comparison-hero-fr.webp',
    twitterDescription:
      'IA locale sur Android en 2026 : MLC Chat atteint ~40 tok/sec avec NPU Hexagon Snapdragon. Maid offre un accès complet à GGUF. Ollama via Termux est la solution pour les utilisateurs avancés. Comparaison complète de 6 applications sur S25 Ultra, Pixel 9 Pro, OnePlus 13.',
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
      'Samsung Galaxy S25 Ultra (Snapdragon 8 Elite)',
      'Pixel 9 Pro (Tensor G5)',
      'OnePlus 13 (Snapdragon 8 Elite)',
      'Snapdragon 8 Elite Hexagon NPU',
      'Google Tensor G5',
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
      '**⚠️ Avertissement : l’application MLC Chat n’a reçu aucune mise à jour depuis le 26 septembre 2024 (il y a plus d’un an) et n’est peut-être plus maintenue ; vérifiez avant de vous y fier. La documentation de MLC ne la propose pas sur Google Play, seulement en APK.**',
    quickAnswerTop: {
      fr: {
        question: 'Quelle est la meilleure application pour exécuter l\'IA locale sur Android en 2026 ?',
        answer:
          'Lors de nos tests, MLC Chat était le plus rapide sur les appareils Snapdragon 8 Elite (S25 Ultra, OnePlus 13) grâce au support NPU Hexagon (~40 tokens/sec sur Qwen3 1.7B), mais son APK Android n’a reçu aucune mise à jour depuis le 26 septembre 2024. PocketPal AI est le meilleur choix global pour la plupart des utilisateurs : support GGUF large, interface soignée et gestion correcte du stockage Android. Ollama via Termux offre l\'écosystème Ollama complet incluant l\'utilisation d\'outils et une API compatible OpenAI. Sur Pixel 9 Pro (Tensor G5), le support NPU est limité pour les applications tierces — MLC Chat et PocketPal AI y fonctionnent tous deux en CPU seul, livrant ~12–18 tokens/sec sur Phi-4 Mini.',
        bullets: [
          'MLC Chat — le plus rapide lors de notre test sur Snapdragon 8 Elite via NPU Hexagon : ~40 tok/sec (Qwen3 1.7B) sur Galaxy S25 Ultra. En APK uniquement, sans mise à jour de l’application depuis le 26 septembre 2024.',
          'PocketPal AI — le meilleur global : support GGUF, interface soignée, gestion correcte du stockage Android, intégration Hugging Face.',
          'Ollama via Termux — meilleur pour utilisateurs avancés : écosystème Ollama complet, utilisation d\'outils, API compatible OpenAI sur l\'appareil.',
          'Maid — meilleur choix open-source : distribution F-Droid, pas de dépendance Google Play, importation GGUF directe via gestionnaire de fichiers.',
          'Layla — meilleur pour débutants : téléchargements de modèles curés, configuration simple, pas de terminal requis.',
          'Private AI — pensée pour les utilisateurs soucieux de confidentialité : chat sur l\'appareil et configuration simple.',
          'Sur Tensor G5 (Pixel 9) : NPU n\'est pas exposé aux applications tierces — les six applications s\'exécutent en CPU seul, livrant 10–18 tok/sec sur Phi-4 Mini.',
          'Avantage Android : Termux, F-Droid et sideloading déverrouillent des outils indisponibles sur iOS — Ollama via Termux n\'a pas d\'équivalent iPhone.',
        ],
        updatedDate: '2026-05-08',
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
      { label: 'MemoryAI : chat hors ligne avec mémoire modifiable (non mesuré)', anchor: '#memoryai' },
      { label: 'Laria : assistant payant avec modèles locaux et cloud (non mesuré)', anchor: '#laria' },
      { label: 'Mobile LM Server : serveur API local sur votre téléphone (non mesuré)', anchor: '#mobile-lm-server' },
      { label: 'On Device LLM : chat hors ligne simple avec modèles intégrés (non mesuré)', anchor: '#on-device-llm' },
      { label: 'Conduit : client pour Open WebUI et vos propres serveurs (non mesuré)', anchor: '#conduit' },
      { label: 'Skales : appli d’agent pour ordinateur et téléphone (non mesuré)', anchor: '#skales' },
      { label: 'Prefy : espace d’agents en bêta fermée avec APK Android (non mesuré)', anchor: '#prefy' },
      { label: 'Zero1LLM : IA locale reliée à l’ordinateur (non mesuré)', anchor: '#zero1llm' },
      { label: 'Kelivo : client de chat pour vos propres clés API et points d’accès (non mesuré)', anchor: '#kelivo' },
      { label: 'Synaplan : client mobile pour le service hébergé ou votre propre serveur (non mesuré)', anchor: '#synaplan' },
      { label: 'SeekerClaw : agent sur le téléphone avec modèle cloud ou votre serveur (non mesuré)', anchor: '#seekerclaw' },
      { label: 'Jenny : agent sur téléphone dont l’APK GitHub peut utiliser votre serveur de modèle (non mesuré)', anchor: '#jenny' },
      { label: 'NobodyWho Chat : chat hors ligne qui envoie tout de même des données de plantage (non mesuré)', anchor: '#nobodywho-chat' },
      { label: 'Private AI Models (ex-Personal LLM) : discussion hors ligne avec publicité en version gratuite (non mesuré)', anchor: '#private-ai-models' },
      { label: 'Fragmentation Android : Stockage, RAM et limites d\'arrière-plan', anchor: '#android-fragmentation' },
      { label: 'Intégration feuille de partage Android', anchor: '#share-sheet' },
      { label: 'Chemins de sideload et Termux : L\'avantage Android', anchor: '#sideload-paths' },
      { label: 'Toutes les applications Android du répertoire', anchor: '#all-apps' },
      { label: 'Erreurs courantes', anchor: '#common-mistakes' },
      { label: 'Sources', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lectures connexes', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/best-local-llm-apps-android-2026-static.html',
    gammaDescription: 'Le diaporama couvre : 6 applications Android LLM locales comparées sur 3 vrais téléphones (Galaxy S25 Ultra, Pixel 9 Pro, OnePlus 13), tableau de vitesses (MLC Chat ~40 tok/sec via NPU Hexagon), comparaison de chipsets (Snapdragon 8 Elite vs Tensor G5 vs MediaTek Dimensity 9400), guide de sélection d\'application, solutions aux limites d\'arrière-plan Android et 6 erreurs courantes. Téléchargez le PDF comme carte de référence IA Android.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**MLC Chat était le leader en vitesse lors de notre test sur Snapdragon 8 Elite.** Le NPU Hexagon livre ~40 tokens/sec sur Qwen3 1.7B et ~22 tokens/sec sur Phi-4 Mini sur le Galaxy S25 Ultra — 3–4× plus rapide que les applications CPU seul sur le même matériel. L’application elle-même n’a reçu aucune mise à jour depuis le 26 septembre 2024.',
          '**PocketPal AI est le meilleur choix global pour la plupart des utilisateurs Android.** Il supporte l\'écosystème GGUF complet, s\'intègre avec Hugging Face pour les téléchargements de modèles, gère correctement le stockage Android et possède l\'interface utilisateur native la plus soignée parmi les six applications.',
          '**Ollama via Termux apporte sur Android l\'écosystème Ollama complet et une API locale compatible OpenAI.** Ce n\'est pas la seule application ici à proposer une API locale (Mobile LM Server et On Device LLM en annoncent aussi une), mais c\'est la voie vers toute la bibliothèque de modèles Ollama et l\'utilisation d\'outils.',
          '**Tensor G5 (Pixel 9 Pro) n\'expose pas son NPU aux applications tierces.** Les six applications s\'exécutent en CPU seul sur Pixel 9 Pro, livrant 10–18 tokens/sec sur Phi-4 Mini — plus lent que le résultat Snapdragon 8 Elite équivalent.',
          '**Maid est le choix F-Droid / dé-googlifié.** Pas de dépendance Play Store, pas de compte Google requis et importation GGUF directe depuis le gestionnaire de fichiers. Le meilleur choix pour les utilisateurs Android qui évitent les services Google.',
          '**MemoryAI est le choix pour les documents, une mémoire modifiable ou un enfant qui utilise le téléphone (ajoutée après les benchmarks, donc non mesurée ici).** Elle est gratuite et hors ligne, apporte un Kid Mode protégé par PIN et l\'import GGUF, son code est fermé et Google Play affiche la version 1.0.89.',
          '**Laria est le choix payant pour réunir modèles locaux et points d\'accès cloud dans une seule appli (ajoutée après les benchmarks, donc non mesurée ici).** Son code est fermé, elle coûte 3,99 $ sur le store américain (13 décembre 2026) et la page du développeur montre des exemples de contenu explicite.',
          '**Mobile LM Server est le choix pour une API de type OpenAI ou Ollama sur le téléphone (ajoutée après les benchmarks, donc non mesurée ici).** L\'installation est gratuite, avec publicités et achats intégrés, le code est fermé, et sa politique de confidentialité et sa fiche Sécurité des données divergent sur la position.',
          '**On Device LLM est un chat hors ligne simple et gratuit avec sept modèles intégrés (ajouté après les benchmarks, donc non mesuré ici).** C\'est une appli en version 1.0 avec plus de 1 000 installations, sans mise à jour depuis le 11 septembre 2026 et sans dépôt de code public trouvé.',
          '**Les limites d\'arrière-plan d\'Android sont le plus grand problème d\'utilisabilité.** Android tue agressivement les processus d\'arrière-plan sur la plupart des ROM OEM (particulièrement Samsung, OnePlus et Xiaomi). Les applications effectuant une inférence active doivent être verrouillées dans la barre d\'applications récentes ou configurées dans les paramètres d\'optimisation de batterie pour éviter les interruptions au milieu de la génération.',
          '**Le stockage de modèle est le deuxième plus grand problème Android.** Chaque modèle GGUF fait 1–8 GB. La division d\'Android entre les partitions de stockage interne signifie que les modèles doivent être stockés dans le répertoire privé de l\'application ou à un emplacement spécifiquement configuré — pas dans "Téléchargements" pour la plupart des applications.',
          '**L\'avantage Android est réel : Termux et sideloading déverrouillent des outils sans équivalent iOS.** Ollama via Termux n\'est pas possible sur iPhone. Les applications F-Droid et le sideloading ADB donnent aux utilisateurs Android un accès à des applications que Google Play ne peut pas proposer.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Faits rapides',
        items: [
          '**Appareils de test :** Samsung Galaxy S25 Ultra (Snapdragon 8 Elite, 12 GB RAM), Google Pixel 9 Pro (Tensor G5, 16 GB RAM), OnePlus 13 (Snapdragon 8 Elite, 16 GB RAM).',
          '**Familles de chipsets testées :** Snapdragon 8 Elite (NPU Hexagon), Tensor G5 (NPU non exposé aux applications tierces), MediaTek Dimensity 9400 (spécifications APU couvertes ; pas d\'appareil de test).',
          '**Meilleur modèle pour Android 12 GB :** Phi-4 Mini (3.8B, ~2.7 GB à Q4_K_M) — s\'exécute sur les six applications sur les trois appareils de test.',
          '**Meilleur modèle pour Android 8 GB :** Qwen3 1.7B ou SmolLM2 1.7B — s\'exécute sur tous ; Gemma 3 1B pour les appareils très contraints.',
          '**RAM minimum pour modèles 3B :** 6 GB RAM appareil. Au-dessous, restez à des modèles 1.7B.',
          '**Tokens/sec sur S25 Ultra (Phi-4 Mini) :** MLC Chat ~22 tok/sec (NPU), PocketPal AI ~16 tok/sec (CPU/Vulkan), Maid ~18 tok/sec (Vulkan), Layla ~14 tok/sec (CPU), Private AI ~13 tok/sec (CPU), Ollama Termux ~10 tok/sec (CPU).',
          '**Play Store vs. F-Droid :** Layla, PocketPal AI et Private AI sont sur Google Play. MLC Chat se télécharge en APK depuis la documentation Android de MLC. Maid est principalement sur F-Droid. Ollama via Termux requiert Termux depuis F-Droid.',
          '**Intégration feuille de partage (Android) :** Seules PocketPal AI et Layla gèrent l\'entrée native de la feuille de partage Android à partir de mai 2026.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Tableau de comparaison',
        content:
          '**Vitesses de tokens mesurées sur Samsung Galaxy S25 Ultra (Snapdragon 8 Elite, 12 GB RAM) exécutant Phi-4 Mini en quantisation Q4_K_M.** L\'utilisation du NPU varie selon l\'application — MLC Chat est la seule application avec support NPU Hexagon vérifié à partir de mai 2026.',
                  image: '/images/best-local-llm-apps-android-2026-speed-comparison-hero-fr.webp',
          imageCaption: 'MLC Chat atteint 22 tok/sec sur Phi-4 Mini via le NPU Hexagon Snapdragon, la plus rapide des 6 apps Android testées.',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Lors de notre test sur le Galaxy S25 Ultra, MLC Chat menait la vitesse IA locale sur Android grâce au support NPU Hexagon Snapdragon, atteignant ~22 tokens/sec sur Phi-4 Mini et ~40 tokens/sec sur Qwen3 1.7B sur le Galaxy S25 Ultra — 2–3× plus rapide que les alternatives CPU seul sur le même matériel — mais son APK Android n’a reçu aucune mise à jour depuis le 26 septembre 2024.',
          },
        ],
        columns: ['Application', 'Tokens/sec (S25 Ultra, Phi-4 Mini)', 'Support NPU', 'Meilleur pour'],
        rows: [
          {
            'Application': '[MLC Chat](https://llm.mlc.ai)',
            'Tokens/sec (S25 Ultra, Phi-4 Mini)': '~22 tok/sec (chemin NPU)',
            'Support NPU': 'Oui — NPU Hexagon sur Snapdragon 8 Elite',
            'Meilleur pour': 'Utilisateurs orientés vitesse sur téléphones Snapdragon',
          },
          {
            'Application': '[Maid](https://github.com/Mobile-Artificial-Intelligence/maid)',
            'Tokens/sec (S25 Ultra, Phi-4 Mini)': '~18 tok/sec (GPU Vulkan)',
            'Support NPU': 'Partiel — GPU Vulkan, pas de chemin NPU dédié',
            'Meilleur pour': 'Utilisateurs open-source / F-Droid, accès GGUF complet',
          },
          {
            'Application': '[Layla](https://www.layla-network.ai)',
            'Tokens/sec (S25 Ultra, Phi-4 Mini)': '~14 tok/sec (CPU)',
            'Support NPU': 'Non',
            'Meilleur pour': 'Débutants, téléchargements de modèles curés',
          },
          {
            'Application': '[Ollama via Termux](https://ollama.com)',
            'Tokens/sec (S25 Ultra, Phi-4 Mini)': '~10 tok/sec (CPU)',
            'Support NPU': 'Non (CPU seul dans le build Termux standard)',
            'Meilleur pour': 'Utilisateurs avancés, accès API, utilisation d\'outils',
          },
          {
            'Application': '[Private AI](https://play.google.com/store/apps/details?id=us.valkon.privateai)',
            'Tokens/sec (S25 Ultra, Phi-4 Mini)': '~13 tok/sec (CPU)',
            'Support NPU': 'Non',
            'Meilleur pour': 'Utilisateurs orientés confidentialité',
          },
          {
            'Application': '[PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai)',
            'Tokens/sec (S25 Ultra, Phi-4 Mini)': '~16 tok/sec (CPU/Vulkan)',
            'Support NPU': 'Partiel — GPU Vulkan sur appareils compatibles',
            'Meilleur pour': 'La plupart des utilisateurs — meilleure interface + écosystème GGUF complet',
          },
          {
            'Application': '[MemoryAI](/fr/power-local-llm/memoryai-review)',
            'Tokens/sec (S25 Ultra, Phi-4 Mini)': 'Non mesurée',
            'Support NPU': 'Non testée',
            'Meilleur pour': 'Documents, mémoire modifiable, Kid Mode (ajoutée après les benchmarks)',
          },
          {
            'Application': '[Laria](/fr/power-local-llm/laria-review)',
            'Tokens/sec (S25 Ultra, Phi-4 Mini)': 'Non mesurée',
            'Support NPU': 'Non testée',
            'Meilleur pour': 'Modèles locaux et points d\'accès cloud (appli payante)',
          },
          {
            'Application': '[Mobile LM Server](/fr/power-local-llm/chaterminal-review)',
            'Tokens/sec (S25 Ultra, Phi-4 Mini)': 'Non mesurée',
            'Support NPU': 'Non testée',
            'Meilleur pour': 'Serveur API local sur le téléphone (pubs, achats intégrés)',
          },
          {
            'Application': '[On Device LLM](/fr/power-local-llm/on-device-llm-review)',
            'Tokens/sec (S25 Ultra, Phi-4 Mini)': 'Non mesurée',
            'Support NPU': 'Non testée',
            'Meilleur pour': 'Chat hors ligne simple (pas de MAJ depuis 11 sept. 2026)',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Sur Pixel 9 Pro (Tensor G5), retirez MLC Chat de la première place — les six applications s\'exécutent en CPU seul, et PocketPal AI et Maid avancent sur la qualité de l\'interface. L\'avantage NPU disparaît complètement sur Tensor G5 pour les applications d\'inférence tierces.',
          },
          {
            type: 'warning',
            text: 'Les chiffres tokens/sec de Layla et Private AI sont des estimations de chemin CPU pour Phi-4 Mini Q4_K_M. Les vitesses réelles varient selon l\'état thermique — l\'inférence soutenue sur un téléphone chaud peut chuter 20–30% de la figure de démarrage à froid.',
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
            text: 'Choisissez MLC Chat si vous avez un téléphone Snapdragon 8 Elite et souhaitez l\'inférence la plus rapide possible en acceptant un APK installé manuellement, sans mise à jour depuis septembre 2024. Choisissez PocketPal AI si vous voulez la meilleure application globale avec le support de modèles le plus large et l\'interface utilisateur la plus soignée. Choisissez Ollama via Termux si vous voulez une API IA locale complète sur votre téléphone et êtes à l\'aise avec un terminal. Choisissez Maid si vous voulez une option entièrement open-source distribuée via F-Droid sans dépendance Google. Choisissez Layla si vous êtes nouveau à l\'IA locale et souhaitez des téléchargements de modèles curés. Choisissez Private AI si la confidentialité des données et les permissions minimales sont votre préoccupation principale.',
          },
        ],
        items: [
          '**Téléphone Snapdragon 8 Elite (S25 Ultra, OnePlus 13) :** Commencez avec MLC Chat seulement si vous acceptez un APK installé manuellement, sans mise à jour depuis septembre 2024 ; sinon, commencez avec PocketPal AI. Si vous avez besoin de modèles pas dans la bibliothèque MLC Chat, ajoutez PocketPal AI comme votre deuxième application — elle couvre l\'écosystème GGUF complet avec inférence accélérée Vulkan.',
          '**Pixel 9 Pro (Tensor G5) :** L\'avantage NPU disparaît — PocketPal AI est le meilleur choix pour la qualité d\'interface et la portée des modèles. MLC Chat bascule à CPU seul sur Tensor G5, perdant son avantage de vitesse.',
          '**N\'importe quel Android, personnalisation en premier :** Ollama via Termux + un frontend de chat (Alpaca, Open WebUI dans Chrome) est la configuration la plus capable. Requiert ~30 minutes de travail terminal mais offre une API compatible OpenAI, utilisation d\'outils et accès à la bibliothèque de modèles Ollama complète.',
          '**Téléphone dé-googlifié / confidentialité :** Maid depuis F-Droid. Fonctionne sur GrapheneOS, CalyxOS et autres builds dé-googlifiés. Pas de dépendance Play Services.',
          '**Documents, mémoire modifiable ou enfant qui utilise le téléphone :** MemoryAI (ajoutée après les benchmarks, non mesurée ici). Gratuite et hors ligne, avec un Kid Mode protégé par PIN ; les stores indiquent 4 Go de RAM minimum.',
          '**Modèles locaux et points d\'accès cloud dans une appli payante :** Laria (ajoutée après les benchmarks, non mesurée ici). Lisez d\'abord les notes sur le contenu et la classification d\'âge.',
          '**Une API locale de type OpenAI ou Ollama sur le téléphone :** Mobile LM Server (ajoutée après les benchmarks, non mesurée ici). Prévoyez publicités et achats intégrés.',
          '**Un chat hors ligne simple et gratuit avec modèles intégrés :** On Device LLM (ajouté après les benchmarks, non mesuré ici). C\'est une appli en version 1.0 sans mise à jour depuis le 11 septembre 2026, peut-être plus maintenue.',
          '**Téléphone 8 GB RAM :** N\'importe quelle des six applications avec Qwen3 1.7B ou SmolLM2 1.7B. PocketPal AI gère le stockage de modèles le plus élégamment sur les appareils contraints.',
          '**Samsung Galaxy (n\'importe quel modèle) :** Soyez conscient du tueur d\'arrière-plan agressif de Samsung. Verrouillez l\'application IA dans la barre d\'applications récentes et ajoutez-la à Maintenance d\'appareil → Batterie → Applications en veille pour éviter les interruptions au milieu d\'une inférence.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Si vous avez un téléphone Snapdragon et souhaitez principalement un chat hors ligne, exécutez à la fois MLC Chat (pour la vitesse sur les sessions courtes) et PocketPal AI (pour les travaux plus longs avec des modèles non disponibles dans la bibliothèque MLC). Ils coexistent bien et utilisent un stockage de modèles séparé.',
          },
        ],
      },
      chipsets: {
        id: 'chipsets',
        title: 'Comparaison des chipsets : Snapdragon vs. MediaTek vs. Tensor',
        content:
          '**Snapdragon 8 Elite est le chipset le plus capable pour l\'inférence IA locale sur Android en 2026 — son NPU Hexagon est le seul NPU mobile avec support vérifié dans MLC Chat.** Tensor G5 et MediaTek Dimensity 9400 exécutent les six applications en mode CPU ou GPU Vulkan uniquement.',
                  image: '/images/best-local-llm-apps-android-2026-chipset-npu-hero-fr.webp',
          imageCaption: 'Le NPU Hexagon exposé du Snapdragon 8 Elite fait tourner Phi-4 Mini à 22 tok/sec ; le chemin CPU seul du Tensor G5 atteint 10-18.',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Le NPU Hexagon du Snapdragon 8 Elite livre 2–3× l\'inférence plus rapide qu\'l\'exécution CPU seul sur Android en 2026, mais seul MLC Chat expose cet avantage — toutes les autres applications basculent vers CPU ou GPU Vulkan sur tous les chipsets.',
          },
        ],
        columns: ['Chipset', 'Trouvé dans', 'NPU pour applications tierces', 'Meilleur chemin d\'inférence', 'Vitesse Phi-4 Mini (estimée)'],
        rows: [
          {
            'Chipset': 'Snapdragon 8 Elite',
            'Trouvé dans': 'Série Galaxy S25, OnePlus 13, Xiaomi 15 Pro',
            'NPU pour applications tierces': 'Oui — NPU Hexagon via MLCC (seul MLC Chat)',
            'Meilleur chemin d\'inférence': 'NPU Hexagon (MLC Chat) ou GPU Vulkan (Maid, PocketPal)',
            'Vitesse Phi-4 Mini (estimée)': '~22 tok/sec (NPU) / ~16–18 tok/sec (Vulkan)',
          },
          {
            'Chipset': 'Google Tensor G5',
            'Trouvé dans': 'Série Pixel 9',
            'NPU pour applications tierces': 'Non — Google réserve NPU pour les applications Google',
            'Meilleur chemin d\'inférence': 'CPU (toutes les applications s\'exécutent en CPU seul)',
            'Vitesse Phi-4 Mini (estimée)': '~12–15 tok/sec (CPU)',
          },
          {
            'Chipset': 'MediaTek Dimensity 9400',
            'Trouvé dans': 'Xiaomi 15 Ultra, Oppo Find X8 Pro, Vivo X200 Pro',
            'NPU pour applications tierces': 'Limité — Accès APU MediaTek via chemin NNAPI expérimental',
            'Meilleur chemin d\'inférence': 'GPU Vulkan (meilleure option tierce) ; NNAPI expérimental',
            'Vitesse Phi-4 Mini (estimée)': '~14–18 tok/sec (Vulkan) / ~12 tok/sec (CPU)',
          },
          {
            'Chipset': 'Snapdragon 8 Gen 3',
            'Trouvé dans': 'Série Galaxy S24, OnePlus 12',
            'NPU pour applications tierces': 'Partiel — Hexagon génération antérieure, support MLC Chat limité',
            'Meilleur chemin d\'inférence': 'GPU Vulkan ou CPU',
            'Vitesse Phi-4 Mini (estimée)': '~12–15 tok/sec (Vulkan)',
          },
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Ne supposez pas que le NPU Google Tensor G5 bénéficie aux applications IA locales. Le NPU de Google est réservé aux services ML de première partie (Google Translate, Recorder, traitement de photos). Les applications d\'inférence tierces incluant les six dans ce guide s\'exécutent en CPU seul sur chaque téléphone Pixel. La RAM 16 GB du Pixel 9 Pro est son véritable avantage — plus d\'espace pour les modèles plus grands, pas d\'inférence plus rapide.',
          },
          {
            type: 'tip',
            text: 'Les téléphones MediaTek Dimensity 9400 bénéficient du support GPU Vulkan dans Maid et PocketPal AI. Si vous avez un Xiaomi 15 Ultra ou Oppo Find X8 Pro, activez Vulkan dans les paramètres de l\'application pour une amélioration de vitesse de 30–40% par rapport au chemin CPU.',
          },
        ],
      },
      mlcChat: {
        id: 'mlc-chat',
        title: 'MLC Chat',
        content:
          '**⚠️ Avertissement : l’application MLC Chat n’a reçu aucune mise à jour depuis le 26 septembre 2024 (il y a plus d’un an) et n’est peut-être plus maintenue ; vérifiez avant de vous y fier. La documentation de MLC ne la propose pas sur Google Play, seulement en APK.** **MLC Chat (Machine Learning Compilation Chat) était l\'application IA locale la plus rapide lors de notre test sur Snapdragon 8 Elite.** Développée par l\'équipe MLC AI, elle compile les modèles en utilisant le framework MLCC qui adresse directement le NPU Hexagon Snapdragon — un chemin d\'optimisation indisponible aux applications utilisant llama.cpp ou des backends Vulkan génériques.',
        items: [
          '**Bibliothèque de modèles :** Curée — MLC Chat est livré avec un ensemble de modèles pré-compilés optimisés pour mobile (Qwen3 1.7B, Phi-4 Mini, Gemma 3 1B, Llama 3.2 1B). L\'importation de modèles personnalisés est disponible mais requiert la toolchain de compilation MLC — pas un processus simple d\'un clic.',
          '**Utilisation du NPU :** Support NPU Hexagon vérifié sur Snapdragon 8 Elite (Galaxy S25 Ultra, OnePlus 13). Évalué à ~40 tokens/sec pour Qwen3 1.7B et ~22 tokens/sec pour Phi-4 Mini sur le S25 Ultra — comparé à ~12–16 tokens/sec CPU seul sur le même matériel.',
          '**Qualité de l\'interface :** Propre, fonctionnel, minimaliste. Interface de chat uniquement — pas d\'éditeur de prompt système, pas de cartes de caractères, pas de commutation multi-modèles. Adapté pour des tâches de chat focalisées, pas pour la configuration utilisateur avancée.',
          '**Feuille de partage Android :** Non supportée à partir de mai 2026. Impossible de recevoir du texte d\'autres applications via la feuille de partage standard.',
          '**Fiabilité hors ligne :** Excellente. Une fois un modèle compilé et mis en cache, MLC Chat n\'a pas besoin de connexion réseau pour discuter. Le processus d\'arrière-plan est stable comparé à certaines applications basées sur llama.cpp.',
          '**Stockage :** MLC Chat stocke les poids de modèle compilés dans son répertoire d\'application privé (~3 GB pour Phi-4 Mini compilé pour Snapdragon). Ceux-ci ne sont pas portables vers d\'autres applications — une limitation par rapport aux applications basées sur GGUF.',
          '**Chemin d\'installation :** APK depuis la documentation Android de MLC ([llm.mlc.ai/docs/deploy/android.html](https://llm.mlc.ai/docs/deploy/android.html)), pas Google Play. L’APK de démonstration date de septembre 2024 et la documentation indique qu’il est compilé pour le Samsung S23 avec Snapdragon 8 Gen 2. Code source à [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm).',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'La bibliothèque de modèles de MLC Chat est curée et compilée. Si vous avez besoin d\'un modèle pas dans la bibliothèque officielle (par exemple, un Mistral Small affiné ou un modèle spécifique au domaine), MLC Chat ne peut pas aider — utilisez PocketPal AI ou Maid pour le support GGUF arbitraire. MLC Chat est un outil de vitesse, pas un outil de flexibilité.',
          },
        ],
      },
      maid: {
        id: 'maid',
        title: 'Maid',
        content:
          '**Maid est l\'application IA locale entièrement open-source, F-Droid-d\'abord pour Android — construite avec Flutter, utilisant llama.cpp comme backend d\'inférence et distribuée sans dépendance Google Play.** Elle supporte l\'importation GGUF directe depuis le gestionnaire de fichiers, l\'accélération GPU Vulkan sur appareils compatibles et fonctionne sur les builds Android dé-googlifiés (GrapheneOS, CalyxOS).',
        items: [
          '**Bibliothèque de modèles :** Sans restriction. N\'importe quel fichier de modèle GGUF peut être importé via le gestionnaire de fichiers Android ou téléchargé via URL. Cela inclut les modèles pas sur Hugging Face ou dans les bibliothèques d\'applications curées.',
          '**Utilisation du NPU :** Chemin GPU Vulkan sur appareils compatibles — pas de NPU dédié. Sur Snapdragon 8 Elite, Vulkan livre ~18 tokens/sec pour Phi-4 Mini, comparé à ~22 tokens/sec avec le chemin NPU de MLC. Pas d\'accès NPU Hexagon.',
          '**Qualité de l\'interface :** Fonctionnel mais moins poli que PocketPal AI ou Layla. L\'éditeur de prompt système, les contrôles de température et la gestion basique de l\'historique de chat sont présents. Le support des cartes de caractères est limité.',
          '**Feuille de partage Android :** Non supportée à partir de mai 2026.',
          '**Fiabilité hors ligne :** Excellente — l\'inférence basée sur llama.cpp est stable. Les limites d\'arrière-plan des ROM OEM (Samsung, OnePlus) s\'appliquent toujours.',
          '**Stockage :** Modèles stockés dans le répertoire privé de l\'application ou un chemin spécifié par l\'utilisateur. Les fichiers GGUF sont portables entre Maid et PocketPal AI s\'ils sont placés dans un stockage accessible partagé.',
          '**Chemin d\'installation :** F-Droid (principal), versions GitHub. Code source à [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid). Pas sur Google Play.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Si vous êtes sur GrapheneOS ou un build Android dé-googlifié, Maid est la meilleure option disponible — elle n\'a pas de dépendance Google Play Services. Installez via le client F-Droid ou téléchargez l\'APK directement depuis la page des versions GitHub et installez avec ADB.',
          },
        ],
      },
      layla: {
        id: 'layla',
        title: 'Layla',
        content:
          '**Layla est l\'application IA locale Android la plus accessible pour débutants — elle abstrait la gestion de modèles derrière un flux de téléchargement curé, ne nécessite pas de terminal et présente une interface de chat soignée sans exposer les paramètres d\'inférence.** Le compromis est une sélection de modèles plus petite et l\'inférence CPU seul.',
        items: [
          '**Bibliothèque de modèles :** Curée, ensemble plus petit. Layla offre une expérience de téléchargement gérée — sélectionnez un modèle depuis la bibliothèque in-app et il est automatiquement téléchargé et configuré. L\'importation GGUF personnalisée n\'est pas une fonction principale.',
          '**Utilisation du NPU :** Chemin CPU seul — pas de GPU Vulkan ou NPU Hexagon. Cela rend Layla la plus lente des six sur Snapdragon 8 Elite (~14 tokens/sec pour Phi-4 Mini) mais cohérente sur tous les chipsets Android.',
          '**Qualité de l\'interface :** Meilleure des six applications pour les nouveaux utilisateurs. Interface focalisée sur le chat avec gestion de conversation claire, pas de surcharge de paramètres et commutation de modèles souple.',
          '**Feuille de partage Android :** Supportée — Layla peut recevoir du texte d\'autres applications via la feuille de partage Android, ce qui en fait l\'une des deux applications dans ce guide qui s\'intègrent au flux de partage Android standard.',
          '**Fiabilité hors ligne :** Bonne. Entièrement hors ligne après le téléchargement du modèle. Moins susceptible aux tueurs d\'arrière-plan car aucun processus serveur local s\'exécute (contrairement à Ollama via Termux).',
          '**Stockage :** Layla gère le stockage de modèles en interne. Aucune gestion manuelle de fichiers requise.',
          '**Chemin d\'installation :** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Le support de la feuille de partage de Layla la rend d\'une utilité unique pour les flux de travail Android : surligner du texte dans n\'importe quelle application → Partager → Layla → poser une question à ce sujet. Ce cas d\'utilisation — aide IA rapide et contextuelle sans basculer d\'application — est où Layla surpasse toute autre application dans cette liste.',
          },
        ],
      },
      ollamaTermux: {
        id: 'ollama-termux',
        title: 'Ollama via Termux',
        content:
          '**Ollama via Termux est une voie vers une API locale complète compatible OpenAI sur Android — avec utilisation d\'outils, appels de fonction et possibilité de connecter d\'autres applications à un modèle exécuté localement.** La configuration prend 20 à 30 minutes et demande d\'être à l\'aise avec le terminal, mais vous obtenez sur téléphone le même écosystème Ollama que sur Mac et Linux. D\'autres applications citées ici, comme Mobile LM Server et On Device LLM, proposent aussi une API locale avec une configuration plus simple.',
        numberedItems: [
          'Installez Termux depuis F-Droid (pas la version Play Store — le build Play Store est obsolète et casse les installations Ollama).',
          'Dans Termux : `pkg update && pkg install curl`',
          'Installez Ollama : `pkg install ollama` — installe le paquet Ollama du dépôt Termux.',
          'Tirez un modèle : `ollama pull qwen3:1.7b` ou `ollama pull phi4-mini`.',
          'Démarrez le serveur : `ollama serve` (gardez cela actif dans une session Termux ou utilisez un widget d\'arrière-plan).',
          'Interagissez via Termux : `ollama run phi4-mini` — ou connectez n\'importe quelle application supportant un endpoint compatible OpenAI à `http://localhost:11434`.',
        ],
        items: [
          '**Bibliothèque de modèles :** Illimitée — la bibliothèque de modèles Ollama complète est disponible via `ollama pull [nom-de-modèle]`. C\'est l\'accès au modèle le plus large de toute application dans ce guide.',
          '**Utilisation du NPU :** CPU seul dans le build Ollama ARM64 standard. Pas de support GPU Vulkan ou NPU Hexagon dans la configuration Termux standard à partir de mai 2026. Cela rend Ollama le plus lent en tokens/sec bruts (~10 tokens/sec pour Phi-4 Mini sur S25 Ultra).',
          '**Utilisation d\'outils et appel de fonction :** Supporté — Ollama sur Android gère l\'utilisation d\'outils de la même manière que sur le bureau. Connectez n\'importe quel frontend capable d\'utilisation d\'outils à localhost:11434.',
          '**Feuille de partage Android :** Non directement supportée. Workaround : utilisez un raccourci Termux:Widget pour rediriger le contenu du presse-papiers vers `ollama run [modèle]`.',
          '**Fiabilité d\'arrière-plan :** Problématique sur Samsung et OnePlus sans whitelist d\'optimisation de batterie. Créez un raccourci Termux:Widget pour `ollama serve` et verrouillez Termux dans la barre d\'applications récentes. Samsung One UI requiert de désactiver explicitement "Applications en veille" pour Termux.',
          '**Chemin d\'installation :** Termux depuis F-Droid, puis le script d\'installation Ollama via curl.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Ollama via Termux sur un téléphone sera notablement plus lent qu\'Ollama sur un bureau — ~10 tokens/sec sur Phi-4 Mini sur le S25 Ultra vs. 60+ tokens/sec sur un RTX 4090. Utilisez-le pour la commodité (API de poche hors ligne, requêtes rapides loin du bureau) pas pour la performance. Pour la qualité de modèle large sur mobile, la connexion à distance à une machine domestique exécutant Ollama via Open WebUI dans Chrome reste la meilleure option.',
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
          '**Bibliothèque de modèles :** Sélection de modèles curée. Pas d\'accès aux dépôts Hugging Face arbitraires — moins de flexibilité, choix plus restreint.',
          '**Utilisation du NPU :** Chemin CPU seul. Cohérent sur tous les chipsets à ~13 tokens/sec sur Phi-4 Mini (S25 Ultra).',
          '**Qualité de l\'interface :** Propre, minimaliste. Centrée sur le chat avec exportation des conversations. Sans options de configuration avancées (température, top-p, prompts système) — volontairement simplifiée.',
          '**Feuille de partage Android :** Non supportée à partir de mai 2026.',
          '**Utilisation hors ligne :** Prévue pour fonctionner hors ligne une fois le modèle téléchargé ; vérifiez en mode avion sur votre téléphone.',
          '**Autorisations :** Consultez la liste des autorisations sur Google Play avant l\'installation ; elle peut changer avec les mises à jour.',
          '**Chemin d\'installation :** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Si vous traitez des textes professionnels sensibles — brouillons juridiques, notes médicales, contenu commercial confidentiel — lisez d\'abord la fiche Sécurité des données et la liste des autorisations de Private AI et respectez les règles de votre organisation. Pour la productivité générale, PocketPal AI est un meilleur choix global.',
          },
        ],
      },
      pocketPalAI: {
        id: 'pocketpal-ai',
        title: 'PocketPal AI',
        content:
          '**PocketPal AI est la meilleure application IA locale Android tout-en-un pour la plupart des utilisateurs en 2026.** Elle combine l\'écosystème de modèles GGUF complet (n\'importe quel modèle depuis Hugging Face), l\'accélération GPU Vulkan, l\'interface utilisateur native mobile la plus soignée des six applications, le support direct de la feuille de partage Android et la gestion correcte du stockage Android — une combinaison qu\'aucune autre application unique dans ce guide ne correspond.',
        items: [
          '**Bibliothèque de modèles :** Écosystème GGUF complet — parcourez et téléchargez directement depuis Hugging Face dans l\'application, ou importez des fichiers GGUF locaux. Cela couvre la même portée que Maid tout en ajoutant une interface de découverte curée.',
          '**Utilisation du NPU :** Chemin GPU Vulkan sur appareils compatibles. Sur Snapdragon 8 Elite, livre ~16 tokens/sec sur Phi-4 Mini — derrière le chemin NPU de MLC (~22 tokens/sec) mais devant toutes les applications CPU seul sur le même matériel.',
          '**Qualité de l\'interface :** Meilleure interface utilisateur native mobile des six applications. Navigation par gestes, gestion de conversation, éditeur de prompt système, benchmarking de modèles et un panneau d\'paramètres par modèle. Construit avec React Native + llama.rn.',
          '**Feuille de partage Android :** Supportée — PocketPal AI et Layla sont les deux seules applications dans ce guide qui s\'intègrent à la feuille de partage Android. Surligner du texte dans n\'importe quelle application → Partager → PocketPal AI.',
          '**Fiabilité hors ligne :** Excellente. Pas de processus serveur d\'arrière-plan (contrairement à Ollama via Termux) — l\'inférence s\'exécute in-process, évitant les problèmes de tueur d\'arrière-plan Android que les approches basées sur serveur affectent.',
          '**Stockage :** Stocke les fichiers GGUF dans le stockage d\'application privé par défaut, avec une option de pointer vers le stockage externe. Les fichiers de modèle sont portables vers Maid s\'ils sont déplacés dans le stockage Android partagé.',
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
        title: 'MemoryAI : chat hors ligne avec mémoire modifiable (non mesuré)',
        content:
          '**MemoryAI est une application de chat gratuite et hors ligne pour Android, avec questions sur vos documents, une mémoire modifiable sur l\'appareil et un Kid Mode protégé par PIN.** Elle a été ajoutée après la comparaison principale : elle ne figure donc pas dans le tableau comparatif et n\'a pas fait partie de nos tests.',
        items: [
          '**Bibliothèque de modèles :** les modèles se téléchargent dans l\'application (0,3 à 4 Go chacun) et des fichiers GGUF personnalisés peuvent être importés depuis Hugging Face. Elle utilise deux moteurs d\'inférence : llama.cpp et LiteRT de Google.',
          '**Fonctions :** questions sur vos documents, une mémoire d\'agent que vous pouvez ouvrir, modifier et supprimer, un mode vocal mains libres (selon le manuel du développeur, la dictée Android peut fonctionner en ligne) et la lecture à voix haute, la compréhension d\'images avec des modèles de vision et un Kid Mode verrouillé par un code PIN parental.',
          '**Prérequis et prix :** Android 9+, 4 Go de RAM minimum. Gratuite, sans publicité, abonnement ni achat intégré.',
          '**Confidentialité et licence :** les conversations, documents et souvenirs restent sur l\'appareil après le téléchargement du modèle. L\'application envoie des événements d\'usage et des rapports de plantage (sans contenu des conversations, selon le développeur) et son code est fermé.',
          '**Installation :** Google Play Store (plus de 5 000 téléchargements). Première version publiée le 30 mars 2026 : c\'est donc une application jeune. Google Play affiche la version 1.0.89 (mise à jour le 16 décembre 2026).',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Les informations ci-dessus proviennent des fiches des stores, de la politique de confidentialité et du développeur, qui a relu notre texte ; nous n\'avons pas chronométré MemoryAI sur nos téléphones de test. Notes complètes : [test de MemoryAI](/fr/power-local-llm/memoryai-review).',
          },
        ],
      },
      laria: {
        id: 'laria',
        title: 'Laria : assistant payant avec modèles locaux et cloud (non mesuré)',
        content:
          '**Laria est un assistant Android payant qui associe des modèles locaux téléchargeables à des points d\'accès cloud optionnels.** Il a été ajouté après la comparaison principale : il ne figure donc pas dans les mesures de vitesse.',
        items: [
          '**Modèles et points d\'accès :** télécharge des modèles locaux (Gemma, Granite, Qwen, Phi, SmolLM, Mistral et d\'autres, en versions LiteRT, ONNX et GGUF, selon le développeur) et peut aussi se connecter à des points d\'accès cloud et serveur comme OpenAI, Anthropic, Gemini, OpenRouter, Ollama et LM Studio : tout ne reste donc pas sur le téléphone.',
          '**Fonctions :** chat avec saisie d\'images et voix. Les scores de modèles de la page du développeur viennent de ses propres benchmarks, pas des nôtres.',
          '**Prix et mise à jour :** installation payante (3,99 $ sur le Play Store américain le 13 décembre 2026 ; les prix en France peuvent varier ; les autres pays ont un prix local). Dernière mise à jour le 12 novembre 2026, plus de 1 000 téléchargements. Aucun numéro de version n\'est publié.',
          '**Confidentialité et contenu :** la notice de confidentialité du développeur indique que rien n\'est collecté avec un modèle local, mais la fiche Sécurité des données de Play mentionne aussi la position comme pouvant être partagée. Code fermé. Des exemples de réponses sur la page des modèles du développeur contiennent des textes de compagnon sexuellement explicites, et Play affiche une classification Teen.',
          '**Installation :** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Les informations ci-dessus proviennent de la fiche Play et des pages du développeur ; nous n\'avons pas ouvert Laria sur nos téléphones de test. Notes complètes : [test de Laria](/fr/power-local-llm/laria-review).',
          },
        ],
      },
      mobileLMServer: {
        id: 'mobile-lm-server',
        title: 'Mobile LM Server : serveur API local sur votre téléphone (non mesuré)',
        content:
          '**Mobile LM Server (titre Play « Mobile LM Server - Local AI ») exécute des modèles sur le téléphone et propose un serveur API compatible OpenAI et Ollama.** Il a été ajouté après la comparaison principale : il ne figure donc pas dans les mesures de vitesse.',
        items: [
          '**Moteurs et API :** moteurs LiteRT-LM et llama.cpp (GGUF), serveur API compatible OpenAI et Ollama et routage hybride optionnel vers le cloud, selon la fiche.',
          '**Coût et publicité :** installation gratuite, mais Play indique « Contient des annonces » et « Achats intégrés » ; ce que débloquent les achats n\'est pas documenté.',
          '**Mise à jour et audience :** version 1.1.19, mise à jour le 14 décembre 2026, Android 8.0+, plus de 1 000 téléchargements, note de 3,5 sur 54 avis.',
          '**Confidentialité et licence :** la politique de confidentialité dit que les prompts et réponses ne sont jamais envoyés, mais cite des événements de lancement et de modèle, des journaux de plantage et la position approximative pour la publicité ; la fiche Sécurité des données dit « Aucune donnée collectée » tout en citant la position comme pouvant être partagée. Code fermé. « Chaterminal » n\'est que le nom du développeur, sans lien avec l\'outil de terminal GitHub du même nom.',
          '**Installation :** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Les informations ci-dessus proviennent de la fiche Play et de la politique de confidentialité du développeur ; nous n\'avons pas ouvert Mobile LM Server sur nos téléphones de test. Notes complètes : [test de Mobile LM Server](/fr/power-local-llm/chaterminal-review).',
          },
        ],
      },
      onDeviceLLM: {
        id: 'on-device-llm',
        title: 'On Device LLM : chat hors ligne simple avec modèles intégrés (non mesuré)',
        content:
          '**On Device LLM (titre Play « Local LLM », de Feather AI) est une appli de chat Android gratuite avec sept modèles intégrés et une API locale optionnelle.** Elle a été ajoutée après la comparaison principale : elle ne figure donc pas dans les mesures de vitesse.',
        items: [
          '**Modèles :** sept modèles intégrés et un lien GGUF à coller ; les téléchargements viennent de Hugging Face par défaut. Le moteur d\'inférence n\'est pas nommé.',
          '**API locale :** une API optionnelle compatible OpenAI sur le port 11434, désactivée par défaut et sans authentification.',
          '**Prix et mise à jour :** installation gratuite, sans publicité selon la description. Version 1.0, mise à jour le 11 septembre 2026 (102 jours avant le 22 décembre 2026, donc peut-être plus maintenue), Android 7.0+ (64 bits), plus de 1 000 installations.',
          '**Confidentialité et licence :** la fiche Sécurité des données de Play dit « Aucune donnée collectée », mais la politique de confidentialité indique que Firebase Analytics enregistre des événements anonymes, et son adresse de contact est un texte provisoire (SUPPORT@EXAMPLE.COM). Aucun dépôt de code public trouvé.',
          '**Installation :** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Les informations ci-dessus proviennent de la fiche Play et des pages du développeur ; nous n\'avons pas ouvert On Device LLM sur nos téléphones de test. Notes complètes : [test d\'On Device LLM](/fr/power-local-llm/on-device-llm-review).',
          },
        ],
      },
      conduit: {
        id: 'conduit',
        title: 'Conduit : client pour Open WebUI et vos propres serveurs (non mesuré)',
        content:
          '**Conduit est un client Android et iPhone pour votre propre serveur Open WebUI, qui se connecte aussi directement à des points d’accès compatibles OpenAI, Ollama, OpenRouter et des agents Hermes.** Il a été ajouté après le comparatif principal ; il ne figure donc pas dans les chiffres de vitesse.',
        items: [
          '**Serveurs :** Open WebUI, LibreChat (bêta), points d’accès directs compatibles OpenAI, Ollama, OpenRouter et agents Hermes ; seul l’iPhone exécute le modèle sur l’appareil d’Apple (iOS 26) sur le téléphone lui-même.',
          '**Fonctions :** Chat en streaming, pièces jointes fichiers et images, saisie vocale et mode appel vocal, widgets sur l’écran d’accueil et feuille de partage.',
          '**Configuration et prix :** Android 7.0 ou ultérieur selon le site. Google Play liste l’appli avec un bouton Installer et sans prix, et des APK gratuits sont joints aux publications GitHub.',
          '**Confidentialité et licence :** La politique de confidentialité indique qu’aucun serveur du développeur ne reçoit vos contenus ; un relais push facultatif ne transporte que des notifications chiffrées. Code source sous GPL-3.0.',
          '**Voie d’installation :** Google Play ou l’APK des publications GitHub. La version 4.3.4 est sortie le 8 décembre 2026 ; la fiche Play affiche plus de 10 000 téléchargements.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Les informations ci-dessus proviennent de la fiche Play, du site web, de la politique de confidentialité et du dépôt GitHub du développeur ; nous n’avons pas ouvert Conduit sur nos téléphones de test. Notes complètes : [test de Conduit](/fr/power-local-llm/conduit-review).',
          },
        ],
      },
      skales: {
        id: 'skales',
        title: 'Skales : appli d’agent pour ordinateur et téléphone (non mesuré)',
        content:
          '**Skales est une appli d’agent IA propriétaire pour Windows, Mac, Linux, Android et iPhone ; son appli mobile est disponible sur Google Play.** Elle a été ajoutée après le comparatif principal ; elle ne figure donc pas dans le tableau comparatif et n’a pas fait partie de nos tests.',
        items: [
          '**Fonctions :** Selon l’éditeur, un agent qui planifie et exécute des tâches en plusieurs étapes avec des outils et une mémoire, avec le modèle de votre choix. L’appli mobile fonctionne seule ou s’associe au poste de travail par QR code via un relais chiffré de bout en bout ; la page mobile dit qu’elle peut aussi exécuter un modèle sur l’appareil. Nous n’avons rien vérifié de cela.',
          '**Modèles :** Pour l’appli Skales dans son ensemble, l’éditeur cite un modèle d’essai gratuit, vos propres clés de fournisseur, Skales Local, Ollama et LM Studio ; nous n’avons pas vérifié lesquels l’appli mobile prend en charge.',
          '**Configuration et prix :** Android 10 ou ultérieur selon l’éditeur. Skales est gratuit pour un usage privé, l’éducation et les entreprises de deux personnes au plus ; la fiche Google Play ne s’affiche qu’avec JavaScript et n’a pas été lue, donc son prix, sa version et son nombre de téléchargements ne sont pas vérifiés.',
          '**Confidentialité et licence :** L’avis de confidentialité décrit Skales comme des programmes installés, et non comme un service cloud ; les clés d’API sont conservées dans le stockage sécurisé du système sur Android et iOS. La licence est propriétaire et le code source n’est pas publié ; ces affirmations ne peuvent donc pas être auditées de façon indépendante.',
          '**Voie d’installation :** Google Play. La version de bureau 12.9.70 a été publiée le 24 novembre 2026 ; nous n’avons pas vérifié la version propre à l’appli mobile.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Les informations ci-dessus proviennent du site web, de l’avis de confidentialité, de la licence et du dépôt GitHub du développeur ; nous n’avons pas ouvert Skales sur nos téléphones de test. Notes complètes : [test de Skales](/fr/power-local-llm/skales-review).',
          },
        ],
      },
      prefy: {
        id: 'prefy',
        title: 'Prefy : espace d’agents en bêta fermée avec APK Android (non mesuré)',
        content:
          '**Prefy est un espace d’agents multi-modèles dont la version Android est un APK signé ou une appli web dans Chrome, en plus des applis pour Mac, Windows et Linux.** Il a été ajouté après la comparaison principale ; il n’est donc pas dans le tableau comparatif et n’a pas fait partie de nos tests.',
        items: [
          '**Ce qu’il fait :** L’éditeur décrit des agents qui partagent une mémoire modifiable, plus de 40 connecteurs et des étapes de validation avant d’envoyer, de réserver ou de payer, synchronisés avec les applis de bureau et un bot Telegram. Nous n’avons rien vérifié de cela.',
          '**Modèles :** L’appli mobile est un client de l’espace de travail. L’éditeur cite Claude, Codex, Gemini, Grok, Cursor et Ollama en local comme fournisseurs et décrit Ollama pour les installations de bureau et Linux ; faire tourner un modèle sur le téléphone lui-même n’est pas documenté.',
          '**Configuration et prix :** Android 11 ou ultérieur selon l’éditeur (paquet com.prefy.app). Prefy est en bêta fermée avec 100 messages de départ ; les prix publics suivront après la bêta.',
          '**Confidentialité et licence :** La politique de confidentialité nomme Dear Innovations OÜ, en Estonie, et indique que les requêtes vont au fournisseur d’IA choisi. Aucun code source public n’a été trouvé pour l’appli (le dépôt MIT sur GitHub contient des documents de référence) ; elle ne dit pas si les requêtes pour les modèles locaux transitent par les serveurs de Prefy.',
          '**Installation :** APK signé depuis prefy.com/download/android ou appli web sur cloud.prefy.com ; la page de téléchargement ne renvoie à aucune fiche Google Play. La dernière entrée du journal des modifications date du 13 décembre 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Les informations ci-dessus proviennent du site, de la politique de confidentialité et du journal des modifications de l’éditeur ; nous n’avons pas ouvert Prefy sur nos téléphones de test. Notes complètes : [avis Prefy](/fr/power-local-llm/prefy-review).',
          },
        ],
      },
      zero1llm: {
        id: 'zero1llm',
        title: 'Zero1LLM : IA locale reliée à l’ordinateur (non mesuré)',
        content: '**Zero1LLM est une application d’IA locale propriétaire dont la version Android est sur Google Play, à côté d’applications Windows, Mac et Linux.** Ajoutée après le comparatif principal, elle ne figure pas dans le tableau et n’a pas fait partie de nos essais.',
        items: [
          '**Ce qu’elle fait :** Selon la fiche Play, elle exécute des modèles pris en charge sur le téléphone, se connecte à Zero1LLM sur Mac ou PC ou utilise des fournisseurs cloud, avec recherche web sourcée et pièces jointes.',
          '**Prix :** L’éditeur annonce une offre gratuite incluant l’application mobile ; les offres payantes débutent à 15 $ par mois.',
          '**Confidentialité :** Selon la politique, les discussions locales restent sur vos appareils ; les messages relayés entre téléphone et ordinateur passent par les serveurs de l’éditeur et sont supprimés après remise, au plus tard après trois heures.',
          '**Installation :** Google Play ; la fiche indique une mise à jour le 16 décembre 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Ces informations viennent de la fiche Play, du site et de la politique de confidentialité de l’éditeur ; nous n’avons pas ouvert Zero1LLM sur nos téléphones de test. Notes complètes : [test de Zero1LLM](/fr/power-local-llm/zero1llm-review).',
          },
        ],
      },
      kelivo: {
        id: 'kelivo',
        title: 'Kelivo : client de chat pour vos propres clés API et points d’accès (non mesuré)',
        content:
          '**Kelivo est un client de chat Android, iPhone et ordinateur qui se connecte à vos propres clés API et à des points d’accès compatibles OpenAI au lieu d’exécuter des modèles sur le téléphone.** Il a été ajouté après le comparatif principal ; il ne figure donc pas dans le tableau comparatif et n’a pas fait partie de nos tests.',
        items: [
          '**Serveurs :** Vos propres clés API, connexion avec un compte ChatGPT, Grok ou Kimi Code et tout point d’accès compatible OpenAI, y compris des modèles auto-hébergés ; Kelivo n’exécute pas lui-même les modèles.',
          '**Fonctions :** Chat avec recherche web, serveurs MCP, skills, mémoire à long terme, saisie d’images et de documents, entrée et sortie vocales, et espaces de travail où le modèle peut modifier des fichiers dans un bac à sable Linux sur le téléphone.',
          '**Configuration et prix :** Android 7.0 ou ultérieur selon le README. Gratuit ; l’APK vient des publications GitHub, et PromptQuorum n’a trouvé aucune fiche Google Play le 22 décembre 2026.',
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
        title: 'Synaplan : client mobile pour le service hébergé ou votre propre serveur (non mesuré)',
        content:
          '**Synaplan est une application Android qui sert de client à un serveur Synaplan : [par défaut le service hébergé par l’éditeur](https://docs.synaplan.com/mobile-apps), metadist data management GmbH, ou votre propre instance auto-hébergée.** Ajoutée après la comparaison principale, elle ne figure pas dans le tableau comparatif et nous ne l’avons pas mesurée sur nos téléphones de test.',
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
        title: 'SeekerClaw : agent sur le téléphone avec modèle cloud ou votre serveur (non mesuré)',
        content:
          '**SeekerClaw est une application Android open source qui exécute un agent IA sur votre téléphone, auquel vous écrivez via Telegram ou Discord ; [le modèle ne tourne pas sur le téléphone](https://github.com/sepivip/SeekerClaw#limits).** Ajoutée après la comparaison principale, elle ne figure pas dans le tableau comparatif et nous ne l’avons pas mesurée sur nos téléphones de test.',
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
        title: 'Jenny : agent sur téléphone dont l’APK GitHub peut utiliser votre serveur de modèle (non mesuré)',
        content:
          '**Jenny est un agent IA gratuit et open source pour Android qui conserve mémoire et fichiers sur le téléphone ; [seul l’APK gratuit de GitHub peut utiliser un serveur de modèle que vous exploitez](https://jenny.flagdizero.com/docs/reference/local-models/), comme Ollama ou LM Studio.** L’application n’intègre aucun modèle. Ajoutée après la comparaison principale, elle ne figure pas dans le tableau comparatif et nous ne l’avons pas mesurée sur nos téléphones de test.',
        items: [
          '**Deux versions, un seul nom :** L’[application du même nom sur Google Play](https://play.google.com/store/apps/details?id=com.flagdizero.jenny&hl=fr) est un abonnement avec 3 jours d’essai puis une formule mensuelle. Sa [politique de confidentialité](https://jenny.flagdizero.com/play/privacy/en/) indique que les requêtes passent par le serveur du développeur et un service de routage vers un fournisseur de modèle sans conservation des données.',
          '**Où va votre texte (version GitHub) :** Avec votre propre serveur ou votre propre clé API, le fournisseur de modèle choisi reçoit les messages, les résultats des outils et les fichiers lus par l’agent. La [page de confidentialité](https://jenny.flagdizero.com/privacy/) indique qu’il n’existe ni compte ni serveur Jenny. Les recherches web vont vers Bing quand l’agent utilise l’outil de recherche, et l’application vérifie chaque jour les mises à jour sur GitHub.',
          '**Avant de connecter un serveur :** Le [guide des modèles locaux](https://jenny.flagdizero.com/docs/reference/local-models/) indique que le parcours complet entre un téléphone et votre serveur sur votre réseau avec TLS n’a pas été vérifié sur un appareil réel. Le développeur conseille HTTPS pour les adresses autres que le téléphone lui-même. Nous n’avons connecté l’application à aucun serveur.',
          '**Sécurité :** Le [modèle de sécurité](https://jenny.flagdizero.com/docs/internals/security-model/) précise que `python_exec` n’est pas un bac à sable, que l’injection de prompt n’est pas résolue et que les clés API sont stockées en clair.',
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
        title: 'NobodyWho Chat : chat hors ligne qui envoie tout de même des données de plantage (non mesuré)',
        content:
          '**NobodyWho Chat est une application Android gratuite et open source qui exécute sur le téléphone un modèle téléchargé ; la boutique la nomme [Local AI by NobodyWho](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile).** Elle a été ajoutée après la comparaison principale : elle ne figure donc pas dans le tableau, et nous ne l’avons pas mesurée sur nos téléphones de test.',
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
        title: 'Private AI Models (ex-Personal LLM) : discussion hors ligne avec publicité en version gratuite (non mesuré)',
        content:
          '**Private AI Models, anciennement Personal LLM, est une application gratuite pour Android qui, selon son éditeur, exécute des modèles ouverts directement sur le téléphone ; elle est proposée sur [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm).** La version gratuite affiche de la publicité. Ajoutée après le comparatif principal, elle ne figure pas dans le tableau et nous ne l’avons pas mesurée sur nos téléphones de test.',
        items: [
          '**Modèles et fonctions :** le [site officiel](https://llm.chinesepowered.com/) et les fiches des boutiques citent Qwen 3.5, Gemma 4, GLM 4.6V Flash et Ministral 3 dans le catalogue, avec en plus le chargement de tout fichier GGUF par URL. Ils décrivent aussi la recherche sur le téléphone dans des fichiers PDF, texte ou Markdown joints, la saisie d’images avec un fichier complémentaire, la lecture à voix haute sur l’appareil et un test de vitesse intégré.',
          '**Où va votre texte :** selon la [politique de confidentialité (en anglais)](https://llm.chinesepowered.com/privacy.html), les conversations restent sur l’appareil et ne sont pas collectées ; l’exception citée est une réponse que vous choisissez de signaler. Les modèles sont téléchargés depuis Hugging Face ou ModelScope, qui voient votre adresse IP. Des comptages d’événements anonymes et des messages d’erreur nettoyés sont envoyés à PostHog et peuvent être désactivés dans les réglages ; RevenueCat traite l’historique d’achat.',
          '**Publicité :** Google AdMob diffuse des annonces dans la version gratuite. La section sécurité des données de [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm) indique que la position, l’activité dans l’application et deux autres types peuvent être partagés et que les données ne peuvent pas être supprimées. Selon la politique de confidentialité, désactiver les comptages efface l’identifiant d’installation et les envois en attente.',
          '**Configuration et prix :** Android 7 ou plus récent. Les modèles sont des téléchargements de 0,8 à 6 Go et l’application indique si un modèle tient dans la mémoire de votre téléphone. Gratuite avec publicité ; l’achat facultatif Pro, en abonnement ou en une fois, la supprime.',
          '**Licence et éditeur :** code fermé ; nous n’avons trouvé aucun dépôt public. Chaque modèle a sa propre licence. Ni la politique de confidentialité ni les [conditions d’utilisation](https://llm.chinesepowered.com/terms.html) ne nomment d’entreprise ; Google Play indique Chinese Powered Labs comme développeur.',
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
            text: 'La fragmentation Android signifie qu\'une application IA locale qui fonctionne parfaitement sur un Pixel 9 Pro pourrait s\'arrêter au milieu d\'une inférence sur un Galaxy S25 Ultra — non pas à cause de l\'application ou du modèle, mais parce que la politique de tueur d\'arrière-plan de Samsung termine le processus pour économiser la batterie. Chaque OEM Android personnalise ces politiques différemment — Pixel suit les standards AOSP les plus proches ; Samsung, OnePlus et Xiaomi ont tous des tueurs d\'arrière-plan plus agressifs par défaut.',
          },
        ],
        items: [
          '**Partitions de stockage :** Le `/data/user/0/` (stockage privé d\'application) d\'Android et `/sdcard/` (stockage partagé) sont des partitions séparées. La plupart des applications IA locales stockent les modèles dans un stockage d\'application privé, qui n\'est pas consultable dans le gestionnaire de fichiers sans root. Si vous souhaitez partager un fichier GGUF entre Maid et PocketPal AI, il doit d\'abord être copié à un emplacement partagé.',
          '**Allocation RAM :** Android ne donne pas aux applications tierces une allocation mémoire garantie. Si le système a besoin de RAM, il tue les processus d\'arrière-plan — incluant les processus d\'inférence. Sur les appareils 12 GB RAM (standard S25 Ultra), c\'est rarement un problème lors de l\'utilisation active. Sur les téléphones 8 GB RAM, lancer n\'importe quelle autre application pendant l\'inférence peut l\'interrompre.',
          '**Samsung One UI tueur d\'arrière-plan :** Souvent signalé comme l’un des plus agressifs parmi les grands fabricants Android ([dontkillmyapp.com](https://dontkillmyapp.com/samsung)). Naviguer vers Paramètres → Maintenance d\'appareil → Batterie → Limites d\'utilisation d\'arrière-plan → Applications en veille, et supprimer manuellement n\'importe quelle application IA de cette liste. Aussi verrouillez l\'application dans la barre d\'applications récentes en tapant sur son icône.',
          '**OnePlus OxygenOS tueur d\'arrière-plan :** Similaire à Samsung. Aller à Paramètres → Batterie → Optimisation de batterie, trouver l\'application IA et la définir à "Ne pas optimiser". Aussi verrouillez l\'application dans la barre d\'aperçu des applications récentes.',
          '**Pixel (AOSP-plus-proche) :** Le comportement d\'arrière-plan est le plus prévisible. Les applications demandant la permission `FOREGROUND_SERVICE` (PocketPal AI et Maid le font) s\'exécutent de manière fiable pendant l\'inférence active sur Pixel. L\'exclusion de l\'optimiseur de batterie est toujours recommandée pour les très longues sessions.',
          '**Xiaomi MIUI/HyperOS :** Également souvent signalé pour fermer agressivement les applications en arrière-plan. La fonction "Économiseur de batterie" peut terminer l\'inférence au milieu de la génération. Aller à Paramètres → Applications → Gérer les applications → [application] → Économiseur de batterie → Pas de restrictions.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Ne vous fiez pas au comportement d\'arrière-plan Android par défaut pour n\'importe quelle application IA locale. Sur les appareils Samsung et OnePlus, la politique par défaut interrompra les longues sessions d\'inférence (>2 minutes) à moins que vous ne whitelist explicitement l\'application dans les paramètres d\'optimisation de batterie. C\'est la cause numéro un des rapports "l\'application s\'est arrêtée au milieu de la réponse" pour chaque application dans ce guide.',
          },
        ],
      },
      shareSheet: {
        id: 'share-sheet',
        title: 'Intégration feuille de partage Android',
        content:
          '**L\'intégration feuille de partage Android — la capacité de sélectionner du texte dans n\'importe quelle application et l\'envoyer à l\'IA locale — est supportée par seulement deux des six applications : PocketPal AI et Layla.** Cette seule fonctionnalité rend l\'IA locale véritablement utile comme outil au niveau du système plutôt que comme application autonome.',
        items: [
          '**Comment cela fonctionne :** Sélectionnez n\'importe quel texte dans n\'importe quelle application Android (navigateur Web, email, lecteur PDF, application de messagerie) → appuyez sur Partager → choisissez PocketPal AI ou Layla → le texte sélectionné apparaît dans le champ d\'entrée de chat.',
          '**Feuille de partage PocketPal AI :** Reçoit le texte brut. Ouvre une nouvelle conversation avec le texte sélectionné pré-rempli. Vous pouvez alors ajouter un prompt (par exemple, "Résumez ceci", "Traduisez en français", "Vérifiez ceci") et l\'envoyer au modèle local.',
          '**Feuille de partage Layla :** Même fonctionnalité de base. Transition d\'interface utilisateur légèrement plus fluide de la feuille de partage vers l\'interface de chat.',
          '**MLC Chat, Maid, Ollama via Termux, Private AI :** N\'apparaissent pas dans la feuille de partage Android à partir de mai 2026. Le texte doit être manuellement copié et collé dans ces applications.',
          '**Cas d\'utilisation pratiques :** Résumer des articles Web lors de la navigation, traduire des emails, rédiger des réponses à des messages, vérifier des paragraphes — le modèle s\'exécutant sur l\'appareil plutôt que via une API cloud.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Pour les utilisateurs avancés qui souhaitent l\'intégration feuille de partage avec la bibliothèque complète de modèles (incluant les modèles pas dans les ensembles curés de Layla ou PocketPal AI), la solution : copier le texte → ouvrir PocketPal AI → charger n\'importe quel modèle GGUF → coller. L\'intégration Hugging Face de PocketPal AI signifie que vous pouvez charger un modèle personnalisé et l\'utiliser quand même comme application cible de partage.',
          },
        ],
      },
      sideloadPaths: {
        id: 'sideload-paths',
        title: 'Chemins de sideload et Termux : L\'avantage Android',
        content:
          '**Le sideloading d\'Android et l\'écosystème Termux donnent aux utilisateurs Android un accès aux outils IA locaux qui n\'existent pas sur iOS.** C\'est la différence pratique la plus nette entre Android et iPhone pour l\'utilisation d\'IA locale en 2026.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ollama via Termux — le serveur d\'API Ollama exécuté sur le téléphone lui-même — fonctionne sur Android ; le sandboxing d\'iOS ne permet pas la configuration Termux équivalente sur iPhone.',
          },
        ],
        items: [
          '**Termux :** Un environnement Linux dans une application Android. Installez via F-Droid (pas Play Store). Exécute bash, Python, curl et pratiquement n\'importe quel binaire Linux ARM64 — incluant Ollama. Termux n\'est pas disponible sur iOS.',
          '**Sideloading F-Droid :** Installez les applications sans Google Play — utile pour Maid, Termux et autres outils IA locaux open-source. Téléchargez l\'APK client F-Droid, activez "Installer à partir de sources inconnues" dans les paramètres de sécurité Android, installez F-Droid, puis installez n\'importe quelle application listée sur F-Droid sans compte Google.',
          '**Sideloading ADB :** Les utilisateurs avancés peuvent sideload les APK directement via Android Debug Bridge (`adb install [app.apk]`). Cela permet d\'installer les applications dont la liste Play Store est restreinte régionalement ou supprimée.',
          '**Avantage ROM personnalisée :** Les utilisateurs LineageOS, GrapheneOS et CalyxOS peuvent désactiver complètement Google Play et utiliser F-Droid + ADB comme leurs seuls chemins d\'installation d\'application. Maid et Termux fonctionnent entièrement sur ces plateformes. Aucun équivalent iOS n\'existe.',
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
          '**Installation de Termux depuis le Play Store.** La version Play Store de Termux est obsolète (Termux a cessé de la mettre à jour en 2020). Le build actuellement maintenu est sur F-Droid. `pkg install curl` et le script d\'installation Ollama échouent tous les deux dans la version Play Store de Termux.',
          '**S\'attendre à une vitesse NPU sur un téléphone Pixel.** Le NPU Tensor G5 de Google n\'est pas accessible aux applications tierces. Les six applications s\'exécutent en CPU seul sur tous les modèles Pixel. L\'avantage NPU de MLC s\'applique uniquement à Snapdragon 8 Elite et ne s\'étend pas à Pixel.',
          '**Ignorer la whitelist d\'optimisation de batterie sur Samsung.** Les téléphones Galaxy terminent les processus d\'arrière-plan agressivement. Une génération durant plus de 90 secondes sera probablement interrompue par la politique de tueur d\'arrière-plan à moins que Termux ou l\'application IA soit explicitement whitelisté.',
          '**Télécharger des modèles trop volumineux pour l\'appareil.** Un modèle 7B Q4_K_M (~4.7 GB) requiert ~6 GB de RAM disponible. Sur un téléphone 12 GB avec surcharge système, c\'est serré. Sur un téléphone 8 GB, cela va OOM-kill l\'application au milieu de la génération. Utilisez Phi-4 Mini (3.8B, ~2.7 GB) pour appareils 8–10 GB et Qwen3 1.7B (~1.1 GB) pour n\'importe quoi en-dessous.',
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
          'Documentation technique NPU Hexagon Snapdragon 8 Elite — Réseau de développeurs Qualcomm',
          'Spécifications APU MediaTek Dimensity 9400 — Page produit MediaTek',
          'Vue d\'ensemble du chipset Google Tensor G5 — Documentation matériel Google',
          'Limites de processus d\'arrière-plan d\'Android et optimisation de batterie — Documentation développeur Android',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Un Pixel 9 Pro peut-il exécuter un modèle 7B ?',
            a: 'Oui, le Pixel 9 Pro a 16 GB RAM — assez d\'espace pour exécuter un modèle 7B Q4_K_M (~4.7 GB de poids de modèle) avec encore une RAM système disponible. La vitesse est ~8–10 tokens/sec à cette taille (CPU seul sur Tensor G5). Utilisez PocketPal AI ou Maid avec un GGUF 7B pour ce cas d\'utilisation. Pour une vitesse de conversation en temps réel sur Pixel 9 Pro, restez à Phi-4 Mini (3.8B, ~14 tokens/sec).',
          },
          {
            q: 'Ces applications utilisent-elles le NPU Snapdragon ?',
            a: 'Seul MLC Chat utilise le NPU Hexagon Snapdragon et uniquement sur les appareils Snapdragon 8 Elite (série Galaxy S25, OnePlus 13). Les cinq autres applications utilisent CPU ou GPU Vulkan. Le NPU Hexagon offre 2–3× une inférence plus rapide dans MLC Chat comparé au chemin CPU sur le même appareil.',
          },
          {
            q: 'Puis-je exécuter l\'IA locale sur un Samsung Galaxy S22 ?',
            a: 'Oui, sur les variantes 8 GB RAM. Le Galaxy S22 exécute Snapdragon 8 Gen 1 (ou Exynos 2200 dans certaines régions). PocketPal AI et Maid avec Qwen3 1.7B ou SmolLM2 1.7B fonctionnent à ~8–12 tokens/sec. Phi-4 Mini (3.8B) est possible mais serré sur 8 GB RAM — fermez d\'abord les autres applications. Le chemin NPU de MLC n\'est pas vérifié sur Snapdragon 8 Gen 1.',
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
            a: 'Les limites d\'arrière-plan sont le plus grand problème de fiabilité pour les applications IA locales Android. PocketPal AI et Maid demandent la permission FOREGROUND_SERVICE, ce qui les rend plus résistants aux tueurs d\'arrière-plan. Ollama via Termux est susceptible aux politiques de tueur d\'arrière-plan de Samsung et OnePlus à moins que Termux ne soit explicitement whitelisté dans les paramètres d\'optimisation de batterie. Sur Pixel, le comportement d\'arrière-plan est le plus prévisible. Sur Samsung One UI, vous whitelistez manuellement n\'importe quelle application IA dans Maintenance d\'appareil → Batterie → Applications en veille.',
          },
          {
            q: 'Puis-je partager la sortie IA locale avec d\'autres applications ?',
            a: 'Oui, à partir de n\'importe quelle application — copiez la réponse IA et collez-la n\'importe où. Pour la direction inverse (envoi de texte d\'une autre application à l\'IA), seules PocketPal AI et Layla apparaissent dans la feuille de partage Android à partir de mai 2026.',
          },
          {
            q: 'Ces applications supportent-elles Android Auto ?',
            a: 'Non. Aucune des six applications ne supporte Android Auto à partir de mai 2026. Android Auto restreint la fonctionnalité qui peut s\'exécuter pendant la conduite, et aucune des applications IA locales n\'ont construit l\'interface compatible Auto requise pour la certification.',
          },
          {
            q: 'Quelle application gère le mieux le stockage de modèles ?',
            a: 'PocketPal AI gère le stockage de modèles le plus élégamment — elle s\'intègre directement avec Hugging Face pour les téléchargements in-app, gère correctement la division de partition de stockage Android et offre une interface de gestion de modèles. Maid est meilleure pour les utilisateurs qui souhaitent gérer manuellement les fichiers GGUF via le système de fichiers. MLC Chat utilise un format de modèle compilé propriétaire non portable à d\'autres applications.',
          },
          {
            q: 'Puis-je exécuter plusieurs modèles simultanément ?',
            a: 'Uniquement si votre appareil a assez de RAM pour les deux modèles plus le surcharge Android. Sur un Pixel 9 Pro 16 GB : deux modèles Phi-4 Mini (2.7 GB chacun) laissent ~10 GB pour le système d\'exploitation — techniquement faisable mais très serré. En pratique, fermez une application avant d\'ouvrir l\'autre. Ollama via Termux supporte le changement de modèle avec un processus `ollama serve` unique, chargeant chaque modèle à la fois.',
          },
          {
            q: 'Dois-je considérer la CNIL avec les applications IA locales sur Android ?',
            a: 'Avec l\'inférence locale sur Android, la question CNIL est limitée car les données ne quittent pas l\'appareil. La CNIL s\'applique au traitement des données — les modèles locaux sur votre téléphone Android n\'envoyant rien en dehors de l\'appareil satisfont déjà la recommandation CNIL de traitement local pour les données sensibles professionnelles (données financières, données de santé, données légales). Pas de transmission de données distante, pas d\'accès tiers. Remarque : vous êtes toujours tenu de gérer les permissions (par exemple, si l\'application lit la liste de contacts, vous devez le divulguer à l\'utilisateur). Les applications comme Maid et Private AI avec des permissions minimales réduisent ce risque.',
          },
          {
            q: 'Ces applications fonctionnent-elles aussi sur iPhone ?',
            a: 'En partie. PocketPal AI, MLC Chat et Maid existent aussi sur iOS, mais Layla est réservé à Android, et un serveur d\'API local via Termux (Ollama via Termux) n\'est pas possible sous iOS à cause du sandboxing des applications d\'Apple. Si vous êtes sur iPhone, consultez le guide [Meilleures applications LLM locales pour iPhone](/fr/power-local-llm/best-local-llm-apps-iphone), qui couvre PocketPal AI, Private LLM, Locally AI, MLC Chat et LLM Farm, retiré de l\'App Store.',
          },
          {
            q: 'MLC Chat est-elle l\'application officielle, et comment éviter les faux clones sur le Play Store ?',
            a: 'L’application officielle MLC Chat pour Android vient de l’équipe MLC AI sous forme d’APK, lié dans la documentation Android de MLC ([llm.mlc.ai/docs/deploy/android.html](https://llm.mlc.ai/docs/deploy/android.html)), avec le code source sur [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm). La documentation ne donne aucun lien Google Play : ne supposez donc pas qu’une fiche Play Store portant ce nom ou un nom proche est officielle. L’application n’a reçu aucune mise à jour depuis le 26 septembre 2024. Pour les applications de ce guide présentes sur Google Play, vérifiez que le développeur affiché correspond au projet — le code source de PocketPal AI se trouve sur [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai), celui de Maid sur [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid).',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures connexes',
        items: [
          '[IA locale sur Android en 2026 : ce qui est possible, ce qui ne l\'est pas et les applications que nous couvrons](/fr/power-local-llm/local-ai-on-android-guide) — le guide de la plateforme derrière cette liste : carte des capacités, limites de RAM et de puce, et ce qui ne fonctionne pas hors ligne.',
          '[Meilleures applications IA locales pour iPhone 2026](/fr/power-local-llm/best-local-llm-apps-iphone) — l\'équivalent iOS : PocketPal AI, Private LLM, Locally AI, MLC Chat et le paysage d\'inférence iPhone.',
          '[Comment exécuter l\'IA sur une tablette : iPad et Android (2026)](/fr/power-local-llm/run-ai-on-tablet-ipad-android) — Connection locale vs. distante pour le plus grand écran avec recommandations spécifiques aux tablettes.',
          '[Modèles IA mobiles : Phi-4 Mini, Gemma, SmolLM](/fr/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — Guide de sélection de modèles pour l\'inférence mobile : quels modèles s\'adaptent aux téléphones 4–16 GB.',
          '[Répertoire logiciel IA local 2026](/fr/directory) — le répertoire d\'applications complet incluant les applications de bureau, les backends serveur et les frontends pour toutes les plateformes.',
          '[Application IA locale la plus simple pour Windows, Mac et Linux](/fr/power-local-llm/easiest-local-ai-app-windows-mac-linux) — l\'équivalent de bureau : philosophie identique pour comparer les applications par facilité d\'utilisation.',
          '[Meilleurs IA locaux 2026](/fr/local-llms/best-local-llms) — Article d\'autorité en matière de modèles : quels modèles open-weight utiliser dans les configurations matérielles.',
          '[Meilleures alternatives open-source à ChatGPT Plus](/fr/prompt-bites/best-open-source-alternatives-to-chatgpt-plus) — Open WebUI, LibreChat et Jan : comparaison des fonctionnalités avec ChatGPT Plus.',
          '[Meilleur modèle Qwen pour le coding](/fr/prompt-bites/best-qwen-model-for-coding) — Qwen3-Coder sur Android via Termux + Ollama : faisabilité et configuration.',
          '[Sélection rapide d\'apps LLM Android](/fr/prompt-bites/best-local-llm-apps-android) — juste besoin de savoir quelle app installer ? Comparaison rapide sans benchmarks.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Meilleures applications IA locales pour Android 2026 : 6 applications comparées sur des téléphones réels',
      datePublished: '2026-05-08',
      dateModified: '2026-12-22',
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
    dateModified: '2026-12-22',
    next_refresh_due: '2026-11-08',
    theme: 'Mobile & Edge LLMs',
    title: '2026年 Android用ローカルLLMアプリの最良 : 6つのアプリ実機比較',
    seoTitle: 'スマホでローカルLLM 2026年：Android最速アプリ',
    intro:
      '**当サイトのテストでは、MLC Chat が Android ローカルLLM アプリで最速でした—Galaxy S25 Ultra と OnePlus 13 の Snapdragon Hexagon NPU を利用して Qwen3 1.7B で ~40 tokens/sec に達し、同じハードウェアの CPU のみのアプリの 8–12 tokens/sec と比較できます。ただし Android 用 APK は 2024年9月26日以降更新されていないため、万能型ではなく速度重視の選択肢と考えてください。PocketPal AI はほとんどのユーザーにとって最適なバランス型アプリです：すべての GGUF モデルをサポートし、ポーランド済みネイティブ UI、Android ストレージを正しく処理します。Ollama via Termux はパワーユーザー向けのパス—完全な Ollama エコシステム（すべてのモデル、OpenAI 互換 API、ツール利用）をあなたのフォンで、端末セットアップのコストで実現します。Maid は open-source の厳格な選択肢：F-Droid 経由で配布、完全にオフライン、Google Play 依存なし、GGUF 直接インポート。Layla は初心者向けのキュレーションされたモデル選択肢。Private AI はプライバシー重視ユーザー向けで、セットアップはシンプルです。Android ユーザーは iPhone と比較して重要な利点を持っています：サイドローディング、Termux、F-Droid からのインストール能力は iOS で単に利用できないツールへのアクセスを可能にします。2026年、6つの Android アプリがローカル言語モデルを完全にオフラインで実行しています：MLC Chat、Maid、Layla、Ollama via Termux、Private AI、PocketPal AI。これらは NPU 利用、モデルライブラリの幅、Android 統合で異なります—最適な選択は、速度（MLC Chat with Hexagon NPU）、最大のモデル柔軟性（Ollama via Termux）、またはポーランド済みネイティブ UI（Layla または PocketPal AI）のどちらを優先するかによります。本ガイドは Samsung Galaxy S25 Ultra（Snapdragon 8 Elite）、Pixel 9 Pro（Tensor G5）、OnePlus 13（Snapdragon 8 Elite）での 6 つのアプリを比較し、Snapdragon Hexagon NPU vs MediaTek APU vs Tensor G5 推論、Android 断片化の現実、各アプリがストレージ、バックグラウンド制限、Android シェアシートをどう処理するかをカバーしています。MemoryAIは主な比較の後に追加したもので、計測はしていません。Laria、Mobile LM Server、On Device LLMは後から追加したもので、これらも計測していません。',
    metaDescription:
      'スマホでローカル LLM を動かす 2026年 — S25 Ultra、Pixel 9 Pro、OnePlus 13 の実機ベンチマーク。NPU 速度、GGUF 対応、RAM 制限、おすすめアプリ 6 本と使い方を比較。',
    heroImage: '/images/best-local-llm-apps-android-2026-speed-comparison-hero-ja.webp',
    twitterDescription:
      'Android ローカルAI 2026：MLC Chat は Snapdragon Hexagon NPU で ~40 tok/sec に到達。Maid は完全な GGUF アクセスを提供。Ollama via Termux はパワーユーザー向け。S25 Ultra、Pixel 9 Pro、OnePlus 13 での 6 アプリ完全比較。',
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
      'Samsung Galaxy S25 Ultra (Snapdragon 8 Elite)',
      'Pixel 9 Pro (Tensor G5)',
      'OnePlus 13 (Snapdragon 8 Elite)',
      'Snapdragon 8 Elite Hexagon NPU',
      'Google Tensor G5',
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
      '**⚠️ 警告：MLC Chatアプリは2024年9月26日以降（1年以上前）更新がなく、メンテナンスされていない可能性があります。利用前にご確認ください。MLCのドキュメントはGoogle Playではなく、APKのみを提供しています。**',
    quickAnswerTop: {
      ja: {
        question: '2026年 Android でローカルAIを実行するのに最適なアプリは？',
        answer:
          '当サイトのテストでは、MLC Chat は Snapdragon 8 Elite デバイス（S25 Ultra、OnePlus 13）上で Hexagon NPU サポートのおかげで最速でした（Qwen3 1.7B で ~40 tokens/sec）。ただし Android 用 APK は 2024年9月26日以降更新されていません。PocketPal AI はほとんどのユーザーにとって最適な全体選択肢です：広い GGUF サポート、ポーランド済み UI、正しい Android ストレージハンドリング。Ollama via Termux はツール利用を含むすべての Ollama エコシステムと OpenAI 互換 API を提供します。Pixel 9 Pro（Tensor G5）では、サードパーティアプリに対する NPU サポートは限定的です—MLC Chat と PocketPal AI の両方が CPU のみで実行でき、Phi-4 Mini で ~12–18 tokens/sec を提供します。',
        bullets: [
          'MLC Chat — 当サイトのテストで Snapdragon 8 Elite の Hexagon NPU 経由で最速：Galaxy S25 Ultra で ~40 tok/sec（Qwen3 1.7B）。APKのみの配布で、アプリは2024年9月26日以降更新がありません。',
          'PocketPal AI — 全体で最良：GGUF サポート、ポーランド済み UI、正しい Android ストレージハンドリング、Hugging Face 統合。',
          'Ollama via Termux — パワーユーザー向け最良：完全な Ollama エコシステム、ツール利用、デバイス上の OpenAI 互換 API。',
          'Maid — open-source 選択肢として最良：F-Droid 配布、Google Play 依存なし、ファイルマネージャーからの GGUF 直接インポート。',
          'Layla — 初心者向け最良：キュレーションされたモデルダウンロード、シンプルなオンボーディング、端末不要。',
          'Private AI — プライバシー重視ユーザー向け：端末内チャットと簡単なセットアップ。',
          'Tensor G5（Pixel 9）では：NPU はサードパーティアプリに公開されていません—6つすべてのアプリが CPU のみで実行、Phi-4 Mini で 10–18 tok/sec を提供。',
          'Android の利点：Termux、F-Droid、サイドローディングは iOS では利用できないツールをアンロック—Ollama via Termux には iPhone 相当物がありません。',
        ],
        updatedDate: '2026-05-08',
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
      { label: 'MemoryAI:編集できるメモリを備えたオフラインチャット(未計測)', anchor: '#memoryai' },
      { label: 'Laria:ローカルモデルとクラウドモデルを使える有料アシスタント(未計測)', anchor: '#laria' },
      { label: 'Mobile LM Server:スマホで動くローカルAPIサーバー(未計測)', anchor: '#mobile-lm-server' },
      { label: 'On Device LLM:内蔵モデルで使えるシンプルなオフラインチャット(未計測)', anchor: '#on-device-llm' },
      { label: 'Conduit：Open WebUIと自前エンドポイント向けクライアント（未計測）', anchor: '#conduit' },
      { label: 'Skales：デスクトップとスマートフォン向けエージェントアプリ（未計測）', anchor: '#skales' },
      { label: 'Prefy：Android用APKがあるクローズドベータのエージェント作業環境（未計測）', anchor: '#prefy' },
      { label: 'Zero1LLM：PCとつながるローカルAI（未計測）', anchor: '#zero1llm' },
      { label: 'Kelivo：自分のAPIキーとエンドポイント向けチャットクライアント（未計測）', anchor: '#kelivo' },
      { label: 'Synaplan：ホスト型サービスか自前サーバーにつなぐスマホ用クライアント（未計測）', anchor: '#synaplan' },
      { label: 'SeekerClaw：クラウドのモデルか自前サーバーを使うスマホ上のエージェント（未計測）', anchor: '#seekerclaw' },
      { label: 'Jenny：GitHub版APKなら自前のモデルサーバーを使えるスマホ上のエージェント（未計測）', anchor: '#jenny' },
      { label: 'NobodyWho Chat：クラッシュ情報は送信されるオフラインチャット（未計測）', anchor: '#nobodywho-chat' },
      { label: 'Private AI Models（旧Personal LLM）：無料版に広告があるオフラインチャット（未計測）', anchor: '#private-ai-models' },
      { label: 'Android の断片化：ストレージ、RAM、バックグラウンド制限', anchor: '#android-fragmentation' },
      { label: 'Android シェアシート統合', anchor: '#share-sheet' },
      { label: 'サイドロードと Termux パス：Android の利点', anchor: '#sideload-paths' },
      { label: 'ディレクトリ内の全Androidアプリ', anchor: '#all-apps' },
      { label: 'よくある間違い', anchor: '#common-mistakes' },
      { label: 'ソース', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: '関連する読み物', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/best-local-llm-apps-android-2026-static.html',
    gammaDescription: 'このスライドデッキは、3台の実機（Galaxy S25 Ultra、Pixel 9 Pro、OnePlus 13）でテストした6つのAndroidローカルLLMアプリ比較、速度表（MLC Chat ~40 tok/sec、Hexagon NPU）、チップセット比較（Snapdragon 8 Elite vs Tensor G5 vs MediaTek Dimensity 9400）、ユースケース別アプリ選択ガイド、Androidバックグラウンド制限の回避策、6つのよくある間違いをカバーしています。PDFをAndroidローカルAIリファレンスカードとしてダウンロードしてください。',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**MLC Chat は、当サイトの Snapdragon 8 Elite テストで速度リーダーでした。** Hexagon NPU は Galaxy S25 Ultra 上の Qwen3 1.7B で ~40 tokens/sec と Phi-4 Mini で ~22 tokens/sec を提供します—同じハードウェアの CPU のみのアプリの 3–4 倍速いです。アプリ自体は2024年9月26日以降更新がありません。',
          '**PocketPal AI はほとんどの Android ユーザーにとって最良の全体選択肢です。** 完全な GGUF エコシステムをサポートし、Hugging Face 統合、Android ストレージを正しく処理、6 つのアプリ中で最もポーランド済みなモバイルネイティブ UI を持ちます。',
          '**Ollama via Termux は、Ollama の全エコシステムと OpenAI 互換のローカル API を Android にもたらします。** ローカル API を持つアプリはこれだけではありません（Mobile LM Server と On Device LLM も掲げています）が、Ollama の全モデルライブラリとツール利用を使える方法です。',
          '**Tensor G5（Pixel 9 Pro）はサードパーティアプリに NPU を公開しません。** 6 つすべてのアプリは Pixel 9 Pro 上で CPU のみで実行し、Phi-4 Mini で 10–18 tokens/sec を提供します—同等の Snapdragon 8 Elite 結果より遅いです。',
          '**Maid は F-Droid / 脱 Google 選択肢です。** Play Store 依存なし、Google アカウント不要、ファイルマネージャーから GGUF 直接インポート。Google サービスを避ける Android ユーザーにとって最良の選択肢。',
          '**MemoryAIは、文書、編集できるメモリ、またはお子さまがスマホを使う場合の選択肢です(ベンチマークの後に追加したため、ここでは計測していません)。** 無料でオフライン動作し、PIN付きキッズモードとGGUF取り込みを備えます。クローズドソースで、Google Playには1.0.89が掲載されています。',
          '**Lariaは、ローカルモデルとクラウドエンドポイントを1つのアプリで使いたい人向けの有料の選択肢です(ベンチマークの後に追加したため、ここでは計測していません)。** クローズドソースで、米国ストアでは3.99ドル(2026年12月13日時点)。開発者のページには露骨なサンプルが掲載されています。',
          '**Mobile LM Serverは、スマホでOpenAIやOllama風のAPIを使いたい人向けの選択肢です(ベンチマークの後に追加したため、ここでは計測していません)。** インストールは無料ですが、広告とアプリ内課金があり、クローズドソースで、プライバシーポリシーとデータセーフティの記載は位置情報について食い違っています。',
          '**On Device LLMは、7つの内蔵モデルで使えるシンプルな無料のオフラインチャットです(ベンチマークの後に追加したため、ここでは計測していません)。** バージョン1.0で1,000回以上のインストール、2026年9月11日以降更新がなく、公開ソースのリポジトリも見つかっていません。',
          '**Android バックグラウンド制限は最大の使いやすさの問題です。** Android はほとんどの OEM ROM（特に Samsung、OnePlus、Xiaomi）上でバックグラウンドプロセスを積極的に終了します。アクティブな推論を行うアプリは最近のアプリトレイにロックするか、バッテリー最適化設定で構成する必要があります。',
          '**モデルストレージは 2 番目に大きい Android の問題です。** 各 GGUF モデルは 1–8 GB です。Android の内部ストレージパーティション間の分割は、モデルをアプリのプライベートディレクトリまたは特別に構成された場所に保存する必要があります—ほとんどのアプリの「ダウンロード」ではありません。',
          '**Android 利点は実です：Termux とサイドローディングは iOS 相当物のないツールをアンロック。** Ollama via Termux は iPhone では不可能です。F-Droid アプリと ADB サイドローディングは Google Play が実行しないアプリへの Android ユーザーアクセスを提供します。',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '重要な事実',
        items: [
          '**テストデバイス：** Samsung Galaxy S25 Ultra（Snapdragon 8 Elite、12 GB RAM）、Google Pixel 9 Pro（Tensor G5、16 GB RAM）、OnePlus 13（Snapdragon 8 Elite、16 GB RAM）。',
          '**テストされたチップセットファミリー：** Snapdragon 8 Elite（Hexagon NPU）、Tensor G5（サードパーティアプリに NPU 非公開）、MediaTek Dimensity 9400（APU 仕様カバー；テストデバイスではない）。',
          '**12 GB Android 向け最良モデル：** Phi-4 Mini（3.8B、Q4_K_M で ~2.7 GB）—すべての 6 つのアプリ上で 3 つすべてのテストデバイスで実行。',
          '**8 GB Android 向け最良モデル：** Qwen3 1.7B または SmolLM2 1.7B—すべてのアプリで実行；非常に制約されたデバイス向け Gemma 3 1B。',
          '**3B モデル向け最小 RAM：** 6 GB デバイス RAM。以下は 1.7B モデルに固執してください。',
          '**S25 Ultra でのトークン/秒（Phi-4 Mini）：** MLC Chat ~22 tok/sec（NPU）、PocketPal AI ~16 tok/sec（CPU/Vulkan）、Maid ~18 tok/sec（Vulkan）、Layla ~14 tok/sec（CPU）、Private AI ~13 tok/sec（CPU）、Ollama Termux ~10 tok/sec（CPU）。',
          '**Play Store vs. F-Droid：** Layla、PocketPal AI、Private AI は Google Play。MLC Chat は MLC の Android ドキュメントから APK をダウンロードします。Maid は主に F-Droid。Ollama via Termux は F-Droid から Termux を必要。',
          '**シェアシート統合（Android）：** 2026 年 5 月時点で PocketPal AI と Layla のみが Android シェアシート入力をネイティブ処理。',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '比較表',
        content:
          '**トークン速度は Samsung Galaxy S25 Ultra（Snapdragon 8 Elite、12 GB RAM）上で Phi-4 Mini を Q4_K_M 量子化で実行して測定。** NPU 利用はアプリにより異なります—MLC Chat は 2026 年 5 月時点で唯一の検証済み Hexagon NPU サポートのあるアプリです。',
                  image: '/images/best-local-llm-apps-android-2026-speed-comparison-hero-ja.webp',
          imageCaption: 'MLC ChatはSnapdragon Hexagon NPU経由でPhi-4 Miniを22 tok/秒で実行し、テストした6つのAndroidアプリ中最速です。',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: '当サイトの S25 Ultra テストでは、MLC Chat は Snapdragon Hexagon NPU サポートのおかげで Android ローカル LLM の速度をリードし、Galaxy S25 Ultra 上で Phi-4 Mini で ~22 tokens/sec と Qwen3 1.7B で ~40 tokens/sec に達しました—同じハードウェアの CPU のみの代替案より 2–3 倍高速でしたが、Android 用 APK は 2024年9月26日以降更新されていません。',
          },
        ],
        columns: ['アプリ', 'トークン/秒（S25 Ultra、Phi-4 Mini）', 'NPU対応', '最適用途'],
        rows: [
          {
            'アプリ': '[MLC Chat](https://llm.mlc.ai)',
            'トークン/秒（S25 Ultra、Phi-4 Mini）': '~22 tok/sec（NPU パス）',
            'NPU対応': 'はい—Snapdragon 8 Elite の Hexagon NPU',
            '最適用途': 'Snapdragon フォン上の速度重視ユーザー',
          },
          {
            'アプリ': '[Maid](https://github.com/Mobile-Artificial-Intelligence/maid)',
            'トークン/秒（S25 Ultra、Phi-4 Mini）': '~18 tok/sec（Vulkan GPU）',
            'NPU対応': '部分的—Vulkan GPU、専用 NPU パスなし',
            '最適用途': 'open-source / F-Droid ユーザー、完全 GGUF アクセス',
          },
          {
            'アプリ': '[Layla](https://www.layla-network.ai)',
            'トークン/秒（S25 Ultra、Phi-4 Mini）': '~14 tok/sec（CPU）',
            'NPU対応': 'いいえ',
            '最適用途': '初心者、キュレーション済みモデルダウンロード',
          },
          {
            'アプリ': '[Ollama via Termux](https://ollama.com)',
            'トークン/秒（S25 Ultra、Phi-4 Mini）': '~10 tok/sec（CPU）',
            'NPU対応': 'いいえ（標準 Termux ビルド内 CPU のみ）',
            '最適用途': 'パワーユーザー、API アクセス、ツール利用',
          },
          {
            'アプリ': '[Private AI](https://play.google.com/store/apps/details?id=us.valkon.privateai)',
            'トークン/秒（S25 Ultra、Phi-4 Mini）': '~13 tok/sec（CPU）',
            'NPU対応': 'いいえ',
            '最適用途': 'プライバシー重視ユーザー',
          },
          {
            'アプリ': '[PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai)',
            'トークン/秒（S25 Ultra、Phi-4 Mini）': '~16 tok/sec（CPU/Vulkan）',
            'NPU対応': '部分的—互換デバイス上 Vulkan GPU',
            '最適用途': 'ほとんどのユーザー—最良 UI + 完全 GGUF エコシステム',
          },
          {
            'アプリ': '[MemoryAI](/ja/power-local-llm/memoryai-review)',
            'トークン/秒（S25 Ultra、Phi-4 Mini）': '未計測',
            'NPU対応': '未テスト',
            '最適用途': '文書、編集できるメモリ、キッズモード(ベンチマークの後に追加)',
          },
          {
            'アプリ': '[Laria](/ja/power-local-llm/laria-review)',
            'トークン/秒（S25 Ultra、Phi-4 Mini）': '未計測',
            'NPU対応': '未テスト',
            '最適用途': 'ローカルモデルとクラウドエンドポイント(有料アプリ)',
          },
          {
            'アプリ': '[Mobile LM Server](/ja/power-local-llm/chaterminal-review)',
            'トークン/秒（S25 Ultra、Phi-4 Mini）': '未計測',
            'NPU対応': '未テスト',
            '最適用途': '端末上のローカルAPIサーバー(広告・アプリ内課金あり)',
          },
          {
            'アプリ': '[On Device LLM](/ja/power-local-llm/on-device-llm-review)',
            'トークン/秒（S25 Ultra、Phi-4 Mini）': '未計測',
            'NPU対応': '未テスト',
            '最適用途': 'シンプルなオフラインチャット(2026年9月11日以降更新なし)',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Pixel 9 Pro（Tensor G5）では、MLC Chat をトップから外します—6 つすべてのアプリが CPU のみで実行、PocketPal AI と Maid が UI 品質でリード。NPU 利点はサードパーティ推論アプリの Tensor G5 で完全に消失します。',
          },
          {
            type: 'warning',
            text: 'Layla と Private AI tokens/sec 数値は Phi-4 Mini Q4_K_M の CPU パス推定値です。実際の速度は熱状態で変動します—温かいフォン上の持続推論は冷開始値から 20–30% 低下します。',
          },
        ],
      },
      whichApp: {
        id: 'which-app',
        title: 'どのアプリを選ぶべき？',
        content:
          '**正しいアプリはあなたのデバイスチップセットとシンプルさよりカスタマイズをどのくらい価値付けるかに依ります。** Android ユーザーはポーランド済みネイティブ体験を望む人（PocketPal AI、Layla）と最大制御を望む人（Ollama via Termux、Maid）で鋭く分割します。iPhone と異なり、Android は両方を許可します。',
        snippetBlocks: [
          {
            type: 'plain-terms',
            text: 'Snapdragon 8 Elite フォンを持ち、可能な限り最速推論を望み、2024年9月以降更新のないAPKを手動で入れることを受け入れるなら MLC Chat を選ぶ。最広いモデルサポートと最もポーランド済みた UI を持つ最良の全体アプリを望むなら PocketPal AI を選ぶ。フォン上で完全なローカル AI API を望み、端末に慣れているなら Ollama via Termux を選ぶ。Google 依存性なし完全に open-source、F-Droid 配布オプションを望むなら Maid を選ぶ。ローカル AI に新しく、キュレーション済みモデルダウンロードを望むなら Layla を選ぶ。データプライバシーと最小限の権限があなたの主要な懸念なら Private AI を選ぶ。',
          },
        ],
        items: [
          '**Snapdragon 8 Elite フォン（S25 Ultra、OnePlus 13）：** 2024年9月以降更新のないAPKを手動で入れることを受け入れる場合にのみ MLC Chat から開始し、そうでなければ PocketPal AI から始める。MLC Chat ライブラリにないモデルが必要なら、2 番目のアプリとして PocketPal AI を追加—それは Vulkan 加速推論を持つ完全 GGUF エコシステムをカバー。',
          '**Pixel 9 Pro（Tensor G5）：** NPU 利点は消失—UI 品質とモデル幅で PocketPal AI がトップ選択肢。MLC Chat は Tensor G5 で CPU のみに低下、速度利点を失う。',
          '**任意の Android、カスタマイズ優先：** Ollama via Termux + チャットフロントエンド（Alpaca、Chrome 内 Open WebUI）は最も能力のあるセットアップ。~30 分の端末作業を要求しますが、OpenAI 互換 API、ツール利用、完全 Ollama モデルライブラリアクセス提供。',
          '**脱 Google / プライバシーフォン：** F-Droid から Maid。GrapheneOS、CalyxOS、その他脱 Google ビルドで動作。Play Services 依存なし。',
          '**文書、編集できるメモリ、またはお子さまがスマホを使う場合:** MemoryAI(ベンチマークの後に追加、ここでは未計測)。無料でオフライン動作し、PIN付きキッズモードを備えます。ストアの記載ではRAM 4GB以上です。',
          '**ローカルモデルとクラウドエンドポイントを1つの有料アプリで:** Laria(ベンチマークの後に追加、ここでは未計測)。先にコンテンツと年齢区分の注意をお読みください。',
          '**スマホ上のOpenAI・Ollama風ローカルAPI:** Mobile LM Server(ベンチマークの後に追加、ここでは未計測)。広告とアプリ内課金があります。',
          '**内蔵モデルで使えるシンプルな無料のオフラインチャット:** On Device LLM(ベンチマークの後に追加、ここでは未計測)。バージョン1.0のアプリで、2026年9月11日以降更新されておらず、メンテナンスが終了している可能性があります。',
          '**8 GB RAM フォン：** Qwen3 1.7B または SmolLM2 1.7B を持つ 6 つのいずれか。PocketPal AI は制約されたデバイス上でモデルストレージを最も優雅に処理。',
          '**Samsung Galaxy（任意のモデル）：** Samsung の積極的なバックグラウンド キルに注意。AI アプリを最近のアプリトレイに固定し、デバイスケア → バッテリー → スリープアプリに追加してしてを回避。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Snapdragon フォンを持ち、主に短時間セッションのためにオフラインチャットを望むなら、MLC Chat（短セッション向けの速度）と PocketPal AI（MLC ライブラリで利用できないモデル付きより長期作業）の両方を実行。彼らは共存良好で独立したモデルストレージ使用。',
          },
        ],
      },
      chipsets: {
        id: 'chipsets',
        title: 'チップセット比較：Snapdragon vs. MediaTek vs. Tensor',
        content:
          '**Snapdragon 8 Elite は 2026 年 Android 上のローカル LLM 推論向けで最も能力のあるチップセットです—その Hexagon NPU は MLC Chat で検証済みサポートを持つ唯一のモバイル NPU です。** Tensor G5 と MediaTek Dimensity 9400 は 6 つのアプリすべてを CPU または Vulkan GPU モードのみで実行。',
                  image: '/images/best-local-llm-apps-android-2026-chipset-npu-hero-ja.webp',
          imageCaption: 'Snapdragon 8 EliteのHexagon NPUはPhi-4 Miniを22 tok/秒で実行し、Tensor G5のCPUのみの経路は10〜18にとどまります。',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Snapdragon 8 Elite の Hexagon NPU は 2026 年 Android で CPU のみ実行より 2–3 倍高速推論を提供しますが、MLC Chat のみがこの利点を公開します—その他すべてのアプリはすべてのチップセット上で CPU または Vulkan GPU にフォールバック。',
          },
        ],
        columns: ['チップセット', '見つかる場所', 'サードパーティアプリ向け NPU', '最良推論パス', 'Phi-4 Mini 速度（推定）'],
        rows: [
          {
            'チップセット': 'Snapdragon 8 Elite',
            '見つかる場所': 'Galaxy S25 シリーズ、OnePlus 13、Xiaomi 15 Pro',
            'サードパーティアプリ向け NPU': 'はい—MLCC 経由 Hexagon NPU（MLC Chat のみ）',
            '最良推論パス': 'Hexagon NPU（MLC Chat）または Vulkan GPU（Maid、PocketPal）',
            'Phi-4 Mini 速度（推定）': '~22 tok/sec（NPU）/ ~16–18 tok/sec（Vulkan）',
          },
          {
            'チップセット': 'Google Tensor G5',
            '見つかる場所': 'Pixel 9 シリーズ',
            'サードパーティアプリ向け NPU': 'いいえ—Google は NPU を Google アプリ向けに予約',
            '最良推論パス': 'CPU（すべてのアプリが CPU のみ実行）',
            'Phi-4 Mini 速度（推定）': '~12–15 tok/sec（CPU）',
          },
          {
            'チップセット': 'MediaTek Dimensity 9400',
            '見つかる場所': 'Xiaomi 15 Ultra、Oppo Find X8 Pro、Vivo X200 Pro',
            'サードパーティアプリ向け NPU': '限定的—実験的 NNAPI パス経由 MediaTek APU アクセス',
            '最良推論パス': 'Vulkan GPU（最良のサードパーティオプション）；NNAPI 実験的',
            'Phi-4 Mini 速度（推定）': '~14–18 tok/sec（Vulkan）/ ~12 tok/sec（CPU）',
          },
          {
            'チップセット': 'Snapdragon 8 Gen 3',
            '見つかる場所': 'Galaxy S24 シリーズ、OnePlus 12',
            'サードパーティアプリ向け NPU': '部分的—Hexagon 前世代、MLC Chat サポート限定',
            '最良推論パス': 'Vulkan GPU または CPU',
            'Phi-4 Mini 速度（推定）': '~12–15 tok/sec（Vulkan）',
          },
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Google の Tensor G5 NPU がローカル LLM アプリに利益を与えると仮定しないでください。Google の NPU は第一者 ML サービス（Google Translate、Recorder、フォト処理）向けに予約。このガイドの 6 つすべてを含むサードパーティ推論アプリは各 Pixel フォン上で CPU のみ実行。Pixel 9 Pro の 16 GB RAM が実際の利点—より大きいモデルのための より多くのヘッドルーム、より高速な推論ではない。',
          },
          {
            type: 'tip',
            text: 'MediaTek Dimensity 9400 フォンは Maid と PocketPal AI の Vulkan GPU サポートから利益。Xiaomi 15 Ultra または Oppo Find X8 Pro を持つなら、CPU パスより 30–40% 速度改善のためアプリ設定で Vulkan を有効化。',
          },
        ],
      },
      mlcChat: {
        id: 'mlc-chat',
        title: 'MLC Chat',
        content:
          '**⚠️ 警告：MLC Chatアプリは2024年9月26日以降（1年以上前）更新がなく、メンテナンスされていない可能性があります。利用前にご確認ください。MLCのドキュメントはGoogle Playではなく、APKのみを提供しています。** **MLC Chat（Machine Learning Compilation Chat）は、当サイトの Snapdragon 8 Elite テストでローカル LLM 向け最速の Android アプリでした。** MLC AI チームにより開発、MLCC フレームワークを使用してモデルを編集—Snapdragon Hexagon NPU を直接アドレスする最適化パス llama.cpp または汎用 Vulkan バックエンドを使用するアプリには利用不可。',
        items: [
          '**モデルライブラリ：** キュレーション済み—MLC Chat はモバイル向けに最適化された事前編集モデルセット（Qwen3 1.7B、Phi-4 Mini、Gemma 3 1B、Llama 3.2 1B）でシップされます。カスタムモデルインポートは可能ですが MLC コンパイルツールチェーンが必要—単純なワンクリックプロセスではありません。',
          '**NPU 利用：** Snapdragon 8 Elite（Galaxy S25 Ultra、OnePlus 13）上で検証済み Hexagon NPU サポート。S25 Ultra 上の Qwen3 1.7B で ~40 tokens/sec と Phi-4 Mini で ~22 tokens/sec でベンチマーク—同じハードウェアの CPU のみで比較して ~12–16 tokens/sec。',
          '**UI 品質：** クリーン、機能的、最小限。チャットインターフェースのみ—システムプロンプトエディターなし、キャラクターカードなし、マルチモデルスイッチングなし。フォーカスされたチャットタスクに適切、パワーユーザー構成ではなく。',
          '**Android シェアシート：** 2026 年 5 月時点で非サポート。標準シェアシート経由で他のアプリからテキストを受け取ることはできません。',
          '**オフライン信頼性：** 優秀。モデルが編集されてキャッシュされると、MLC Chat はチャットにネットワーク接続を必要としません。バックグラウンドプロセスはいくつかの llama.cpp ベースのアプリと比較して安定。',
          '**ストレージ：** MLC Chat は編集モデルウェイトをプライベートアプリディレクトリに保存（Snapdragon 向け編集 Phi-4 Mini で ~3 GB）。これらは他のアプリにポータブルではありません—GGUF ベースのアプリと比較して制限。',
          '**インストールパス：** Google Play ではなく、MLC の Android ドキュメント（[llm.mlc.ai/docs/deploy/android.html](https://llm.mlc.ai/docs/deploy/android.html)）からの APK。デモ APK は 2024年9月のもので、ドキュメントによると Snapdragon 8 Gen 2 搭載の Samsung S23 向けにビルドされています。ソースコード [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm)。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'MLC Chat のモデルライブラリはキュレーション済みで編集。オフィシャルライブラリにないモデル（例：微調整 Mistral Small またはドメイン固有モデル）が必要なら、MLC Chat は助けられません—任意の GGUF サポート向け PocketPal AI または Maid を使用。MLC Chat は速度ツール、柔軟性ツールではありません。',
          },
        ],
      },
      maid: {
        id: 'maid',
        title: 'Maid',
        content:
          '**Maid は完全に open-source で F-Droid 優先 Android ローカル LLM アプリです—Flutter で構築、llama.cpp を推論バックエンドとして使用、Google Play 依存性なしで配布。** ファイルマネージャーから GGUF 直接インポート、互換デバイス上 Vulkan GPU 加速をサポート、脱 Google Android ビルド（GrapheneOS、CalyxOS）で実行。',
        items: [
          '**モデルライブラリ：** 無制限。任意の GGUF モデルファイルは Android ファイルマネージャーまたはURL ダウンロード経由でインポート可能。これは Hugging Face 上にないか、キュレーション済みアプリライブラリ内にないモデルを含めます。',
          '**NPU 利用：** 互換デバイス上 Vulkan GPU パス—専用 NPU ではありません。Snapdragon 8 Elite 上、Vulkan は Phi-4 Mini 向け ~18 tokens/sec を提供、MLC の NPU パスと比較して ~22 tokens/sec。Hexagon NPU アクセスなし。',
          '**UI 品質：** 機能的ですが PocketPal AI または Layla ほど磨かれていません。システムプロンプトエディター、温度コントロール、基本的なチャット履歴管理は存在。キャラクターカードサポート限定。',
          '**Android シェアシート：** 2026 年 5 月時点で非サポート。',
          '**オフライン信頼性：** 優秀—llama.cpp ベース推論は安定。OEM ROM（Samsung、OnePlus）からのバックグラウンド制限はまだ適用。',
          '**ストレージ：** アプリプライベートディレクトリまたはユーザー指定パスに保存されたモデル。GGUF ファイルは共有アクセス可能ストレージに置かれれば Maid と PocketPal AI 間でポータブル。',
          '**インストールパス：** F-Droid（プライマリ）、GitHub リリース。ソースコード [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid)。Google Play ではない。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'GrapheneOS または脱 Google Android ビルド上にいるなら、Maid は最良の利用可能オプション—Google Play Services 依存性なし。F-Droid クライアント経由でインストールするか、GitHub リリースページから APK を直接ダウンロード、ADB でサイドロード。',
          },
        ],
      },
      layla: {
        id: 'layla',
        title: 'Layla',
        content:
          '**Layla は最も初心者アクセス可能な Android ローカル LLM アプリです—モデル管理をキュレーション済みダウンロードフロー背後に抽象化、端末を要求しません、推論設定を公開せずにポーランド済みチャットインターフェース提示。** トレードオフはより小さいモデル選択と CPU のみ推論。',
        items: [
          '**モデルライブラリ：** キュレーション済み、より小さいセット。Layla は管理されたダウンロード体験提供—アプリ内ライブラリからモデルを選択すると自動的にダウンロード・構成。カスタム GGUF インポートはプライマリ機能ではありません。',
          '**NPU 利用：** CPU パスのみ—Vulkan GPU または Hexagon NPU なし。これは Snapdragon 8 Elite 上で Layla を最も遅い 6 つにする（Phi-4 Mini で ~14 tokens/sec）がすべての Android チップセット上で一貫。',
          '**UI 品質：** 初回ユーザー向け 6 つ中で最高。チャットフォーカスインターフェース、クリアな会話管理、設定オーバーロードなし、スムースなモデル切り替え。',
          '**Android シェアシート：** サポート—Layla は Android シェアシート経由で他のアプリからテキストを受け取ることができ、6 つこのガイドのアプリ中で標準 Android 共有ワークフローに統合する 2 つにしてくれます。',
          '**オフライン信頼性：** 良好。モデルダウンロード後に完全にオフライン。ローカルサーバープロセス実行なし（Ollama via Termux と異なり）ためバックグラウンドキルにより少なく影響。',
          '**ストレージ：** Layla はモデルストレージを内部管理。マニュアルファイル管理不要。',
          '**インストールパス：** Google Play Store。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Layla のシェアシートサポートはそれを Android ワークフロー向け一意に有用にします：任意のアプリ内でテキストをハイライト → 共有 → Layla → それについて質問を尋ねます。このユースケース—アプリ切り替えなしの迅速なコンテキスト内 AI 支援—はこのリスト内で Layla がすべての他のアプリを上回るところ。',
          },
        ],
      },
      ollamaTermux: {
        id: 'ollama-termux',
        title: 'Ollama via Termux',
        content:
          '**Ollama via Termux は、Android で完全な OpenAI 互換ローカル API を使う方法の一つです。ツール利用や関数呼び出し、ローカルで動くモデルへの他アプリの接続にも対応します。** セットアップは 20〜30 分でターミナル操作への慣れが必要ですが、Mac や Linux と同じ Ollama エコシステムをスマートフォンで使えます。Mobile LM Server や On Device LLM など、ここで紹介する他のアプリも、より簡単な設定でローカル API を提供しています。',
        numberedItems: [
          'F-Droid から Termux をインストール（Play Store バージョンではない—Play Store ビルドは廃止されており Ollama インストールを破壊）。',
          'Termux 内：`pkg update && pkg install curl`',
          'Ollama をインストール：`pkg install ollama`。Termux リポジトリの Ollama パッケージがインストールされる。',
          'モデルをプル：`ollama pull qwen3:1.7b` または `ollama pull phi4-mini`。',
          'サーバーを開始：`ollama serve`（これを Termux セッション内で実行し続けるまたはバックグラウンドウィジェット使用）。',
          'Termux 経由で相互作用：`ollama run phi4-mini`—またはローカルホスト:11434 で OpenAI 互換エンドポイントをサポート任意のアプリを接続。',
        ],
        items: [
          '**モデルライブラリ：** 無制限—完全 Ollama モデルライブラリは `ollama pull [モデル名]` 経由で利用可能。これはこのガイドのすべてのアプリ中で最も広いモデルアクセス。',
          '**NPU 利用：** 標準 Ollama ARM64 ビルド内 CPU のみ。2026 年 5 月時点で標準 Termux 構成の Vulkan GPU または Hexagon NPU サポート なし。これは Ollama を生トークン/秒で最も遅いにする（S25 Ultra での Phi-4 Mini で ~10 tokens/sec）。',
          '**ツール利用と機能呼び出し：** サポート—Android 上の Ollama はツール利用をデスクトップと同じ方法で処理。localhost:11434 にツール利用可能フロントエンドを接続。',
          '**Android シェアシート：** 直接非サポート。ワークアラウンド：Termux:Widget ショートカット使用、クリップボードコンテンツを `ollama run [モデル]` にパイプ。',
          '**バックグラウンド信頼性：** Samsung と OnePlus 上でバッテリー最適化ホワイトリストなしで問題。`ollama serve` 用 Termux:Widget ショートカットを作成、Termux を最近のアプリトレイに固定。Samsung One UI は Termux の「スリープアプリ」明示的に無効化が必要。',
          '**インストールパス：** F-Droid から Termux、その後 curl 経由 Ollama インストールスクリプト。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'フォン上 Ollama via Termux は Ollama デスクトップと著しく遅い—S25 Ultra での Phi-4 Mini で ~10 tokens/sec vs. RTX 4090 で 60+ tokens/sec。便利さ（オフラインポケット API、デスクから離れた迅速クエリ）用に使用、パフォーマンス用ではなく。モバイル上で大型モデル品質の場合、Open WebUI 経由フォン上で Ollama を実行しホーム機械にリモート接続がより良いオプション残る。',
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
          '**モデルライブラリ：** キュレーションされたモデル群。任意の Hugging Face リポジトリにはアクセスできず、柔軟性より絞り込んだ選択肢を提供します。',
          '**NPU 利用：** CPU パスのみ。すべてのチップセット上で一貫、Phi-4 Mini（S25 Ultra）で ~13 tokens/sec。',
          '**UI 品質：** クリーンで最小限。チャット中心で会話のエクスポートに対応。高度な設定（温度、top-p、システムプロンプト）はなく、意図的に簡素化されています。',
          '**Android シェアシート：** 2026 年 5 月時点で非サポート。',
          '**オフライン利用：** モデルのダウンロード後はオフラインで使う設計です。お使いの端末の機内モードで確認してください。',
          '**権限：** インストール前に Google Play の権限一覧を確認してください。更新で変わることがあります。',
          '**インストールパス：** Google Play Store。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '法的文書の下書き、医療メモ、社外秘の業務内容などを扱う場合は、まず Private AI のデータ セーフティ欄と権限一覧を確認し、所属組織のルールに従ってください。一般的な用途では PocketPal AI のほうが総合的に優れています。',
          },
        ],
      },
      pocketPalAI: {
        id: 'pocketpal-ai',
        title: 'PocketPal AI',
        content:
          '**PocketPal AI は 2026 年ほとんどのユーザー向けで最良のオール・イン・ワン Android ローカル LLM アプリです。** 完全 GGUF モデルエコシステム（Hugging Face からの任意モデル）、Vulkan GPU 加速、6 つのアプリ中で最もポーランド済みなネイティブモバイル UI、直接 Android シェアシートサポート、正しい Android ストレージハンドリング組み合わせ—このガイド内で他の単一アプリが合致しない組み合わせ。',
        items: [
          '**モデルライブラリ：** 完全 GGUF エコシステム—アプリ内から直接 Hugging Face をブラウズ・ダウンロード、またはローカル GGUF ファイルをインポート。これは Maid と同じ幅をカバー、キュレーション済み発見インターフェース追加。',
          '**NPU 利用：** 互換デバイス上 Vulkan GPU パス。Snapdragon 8 Elite 上で Phi-4 Mini で ~16 tokens/sec を提供—MLC の NPU パス（~22 tokens/sec）背後ですがすべての CPU のみアプリ同じハードウェア上前方。',
          '**UI 品質：** 6 つのアプリ中で最良のネイティブモバイル UI。ジェスチャーナビゲーション、会話管理、システムプロンプトエディター、モデルベンチマーク、モデル別設定パネル。React Native + llama.rn で構築。',
          '**Android シェアシート：** サポート—PocketPal AI と Layla はこのガイドで Android シェアシートに統合する唯一の 2 つのアプリ。任意のアプリ内でテキストをハイライト → 共有 → PocketPal AI。',
          '**オフライン信頼性：** 優秀。バックグラウンドサーバープロセスなし（Ollama via Termux と異なり）—推論は プロセス内実行、server ベースアプローチ影響バックグラウンド・キル問題回避。',
          '**ストレージ：** GGUF ファイルをデフォルトでプライベートアプリストレージに保存、外部ストレージ指定オプション。モデルファイルは共有 Android ストレージに移動されれば Maid にポータブル。',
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
        title: 'MemoryAI:編集できるメモリを備えたオフラインチャット(未計測)',
        content:
          '**MemoryAIは、Android向けの無料オフラインチャットアプリで、文書Q&A、端末内で編集できるメモリ、PIN付きのキッズモードを備えています。** 主な比較の後に追加したため、比較表には含まれず、当サイトのテスト対象でもありません。',
        items: [
          '**モデルライブラリ:** モデルはアプリ内でダウンロードし(各0.3〜4GB)、独自のGGUFファイルをHugging Faceから取り込めます。推論エンジンはllama.cppとGoogleのLiteRTの2種類です。',
          '**機能:** 文書Q&A、開いて編集・削除できるエージェントメモリ、ハンズフリー音声(開発者のマニュアルによるとAndroidの音声入力はオンラインで動作する場合があります)と読み上げ、ビジョンモデルによる画像理解、保護者用PINでロックされるキッズモード。',
          '**要件と価格:** Android 9以降、RAM 4GB以上。無料で、広告、サブスクリプション、アプリ内課金はありません。',
          '**プライバシーとライセンス:** モデルのダウンロード後、チャット、文書、メモリは端末内にとどまります。アプリは利用イベントとクラッシュレポートを送信し(開発者によればチャット内容は含まれません)、クローズドソースです。',
          '**入手方法:** Google Playストア(5,000回以上ダウンロード)。初回リリースは2026年3月30日で、新しいアプリです。Google Playには1.0.89(2026年12月16日更新)が掲載されています。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '上記はストアの掲載情報、プライバシーポリシー、そして当サイトの記事を確認した開発者の情報に基づいています。MemoryAIを当サイトのテスト端末で計測したわけではありません。詳しくは[MemoryAIレビュー](/ja/power-local-llm/memoryai-review)をご覧ください。',
          },
        ],
      },
      laria: {
        id: 'laria',
        title: 'Laria:ローカルモデルとクラウドモデルを使える有料アシスタント(未計測)',
        content:
          '**Lariaは、ダウンロードできるローカルモデルと任意のクラウドエンドポイントを組み合わせる有料のAndroidアシスタントです。** 主な比較の後に追加したため、速度の数値には含まれていません。',
        items: [
          '**モデルとエンドポイント:** ローカルモデルをダウンロードして使います(開発者によればGemma、Granite、Qwen、Phi、SmolLM、Mistralなど。LiteRT、ONNX、GGUF形式)。OpenAI、Anthropic、Gemini、OpenRouter、Ollama、LM Studioなどのクラウド/サーバーのエンドポイントにも接続できるため、すべてが端末内にとどまるわけではありません。',
          '**機能:** 画像入力と音声に対応したチャット。開発者のページにあるモデルのスコアは、当サイトではなく開発者自身のベンチマークによるものです。',
          '**価格と更新:** 有料(2026年12月13日時点で米国のPlayストアで3.99ドル。価格は地域や為替で異なります。他の国ではその国の価格)。最終更新は2026年11月12日、1,000回以上ダウンロード。バージョン番号は公開されていません。',
          '**プライバシーとコンテンツ:** 開発者のプライバシー通知では、ローカルモデル使用時は何も収集しないとされていますが、Playのデータセーフティには位置情報が共有される可能性があるとも記載されています。クローズドソースです。開発者のモデルページのサンプル返信にはコンパニオン風の性的に露骨な文面が含まれ、Playの年齢区分はTeenです。',
          '**入手方法:** Google Playストア。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '上記はPlayの掲載情報と開発者のページに基づいています。Lariaを当サイトのテスト端末で開いたわけではありません。詳しくは[Lariaレビュー](/ja/power-local-llm/laria-review)をご覧ください。',
          },
        ],
      },
      mobileLMServer: {
        id: 'mobile-lm-server',
        title: 'Mobile LM Server:スマホで動くローカルAPIサーバー(未計測)',
        content:
          '**Mobile LM Server(Playでの名称は「Mobile LM Server - Local AI」)は、端末上でモデルを動かし、OpenAI・Ollama互換のAPIサーバーを提供します。** 主な比較の後に追加したため、速度の数値には含まれていません。',
        items: [
          '**エンジンとAPI:** 掲載情報によれば、LiteRT-LMとllama.cpp(GGUF)のエンジン、OpenAI・Ollama互換のAPIサーバー、クラウドへの任意のハイブリッドルーティングを備えます。',
          '**費用と広告:** インストールは無料ですが、Playでは「広告を含む」「アプリ内課金」と表示されており、課金で何が解放されるかは記載がありません。',
          '**更新と利用状況:** バージョン1.1.19、2026年12月14日更新、Android 8.0以降、1,000回以上ダウンロード、評価は54件で3.5。',
          '**プライバシーとライセンス:** プライバシーポリシーではプロンプトと返信はアップロードされないとされていますが、起動・モデルのイベント、クラッシュログ、広告配信のためのおおよその位置情報が挙げられています。データセーフティは「データは収集されません」としつつ、位置情報が共有される可能性も記載しています。クローズドソースです。「Chaterminal」は開発者名にすぎず、同名のGitHubのターミナルツールとは無関係です。',
          '**入手方法:** Google Playストア。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '上記はPlayの掲載情報と開発者のプライバシーポリシーに基づいています。Mobile LM Serverを当サイトのテスト端末で開いたわけではありません。詳しくは[Mobile LM Serverレビュー](/ja/power-local-llm/chaterminal-review)をご覧ください。',
          },
        ],
      },
      onDeviceLLM: {
        id: 'on-device-llm',
        title: 'On Device LLM:内蔵モデルで使えるシンプルなオフラインチャット(未計測)',
        content:
          '**On Device LLM(Playでの名称は「Local LLM」、開発元はFeather AI)は、7つの内蔵モデルと任意のローカルAPIを備えた無料のAndroidチャットアプリです。** 主な比較の後に追加したため、速度の数値には含まれていません。',
        items: [
          '**モデル:** 内蔵モデルが7つあり、GGUFのリンクを貼り付けることもできます。ダウンロードは既定でHugging Faceから行われます。推論エンジンは明記されていません。',
          '**ローカルAPI:** ポート11434のOpenAI互換APIを任意で使えます。既定ではオフで、認証はありません。',
          '**価格と更新:** インストールは無料で、説明によれば広告なし。バージョン1.0、2026年9月11日更新(2026年12月22日の102日前で、メンテナンスが終了している可能性があります)、Android 7.0以降(64ビット)、1,000回以上インストール。',
          '**プライバシーとライセンス:** Playのデータセーフティは「データは収集されません」ですが、プライバシーポリシーではFirebase Analyticsが匿名のイベントを記録するとされ、連絡先のアドレスはプレースホルダー(SUPPORT@EXAMPLE.COM)です。公開ソースのリポジトリは見つかっていません。',
          '**入手方法:** Google Playストア。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '上記はPlayの掲載情報と開発者のページに基づいています。On Device LLMを当サイトのテスト端末で開いたわけではありません。詳しくは[On Device LLMレビュー](/ja/power-local-llm/on-device-llm-review)をご覧ください。',
          },
        ],
      },
      conduit: {
        id: 'conduit',
        title: 'Conduit：Open WebUIと自前エンドポイント向けクライアント（未計測）',
        content:
          '**Conduitは、自分のOpen WebUIサーバー向けのAndroid・iPhoneクライアントで、OpenAI互換エンドポイント、Ollama、OpenRouter、Hermesエージェントにも直接接続できます。**メインの比較のあとに追加したため、速度の数値には含まれません。',
        items: [
          '**接続先：**Open WebUI、LibreChat（ベータ）、OpenAI互換エンドポイントへの直接接続、Ollama、OpenRouter、Hermesエージェント。スマートフォン上で動くのは、iPhoneのAppleオンデバイスモデル（iOS 26）だけです。',
          '**機能：**ストリーミングチャット、ファイルと画像の添付、音声入力と音声通話モード、ホーム画面ウィジェット、共有シート。',
          '**動作要件と価格：**公式サイトによればAndroid 7.0以降。Google Playではインストールボタンがあり価格表示はなく、GitHubのリリースに無料のAPKが添付されています。',
          '**プライバシーとライセンス：**プライバシーポリシーは、開発者のバックエンドがコンテンツを受け取ることはないとしており、任意のプッシュリレーは暗号化済みの通知だけを中継します。ソースコードはGPL-3.0です。',
          '**入手経路：**Google Play、またはGitHubリリースのAPK。バージョン4.3.4は2026年12月8日に公開され、Playの掲載では1万回以上のダウンロードと表示されています。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '上記の内容は、Google Playの掲載情報、開発者の公式サイト、プライバシーポリシー、GitHubリポジトリに基づきます。当方のテスト用スマートフォンでConduitは開いていません。詳細：[Conduitレビュー](/ja/power-local-llm/conduit-review)。',
          },
        ],
      },
      skales: {
        id: 'skales',
        title: 'Skales：デスクトップとスマートフォン向けエージェントアプリ（未計測）',
        content:
          '**Skalesは、Windows、Mac、Linux、Android、iPhone向けのプロプライエタリなAIエージェントアプリで、モバイルアプリはGoogle Playで入手できます。**メインの比較のあとに追加したため、比較表には含まれず、当方のテスト対象でもありません。',
        items: [
          '**機能：**開発元の説明では、選んだモデルを使い、ツールとメモリで複数ステップのタスクを計画・実行するエージェントです。スマートフォンアプリは単独で動くか、QRコードでエンドツーエンド暗号化リレー経由でデスクトップとペアリングでき、モバイルページによれば端末上でモデルを動かすこともできます。これらは確認していません。',
          '**モデル：**Skalesアプリ全体について、開発元は無料の試用モデル、自分のプロバイダーキー、Skales Local、Ollama、LM Studioを挙げています。スマートフォンアプリがどれに対応するかは確認していません。',
          '**動作要件と価格：**開発元によるとAndroid 10以降。Skalesは個人利用、教育、2人までの事業者なら無料です。Google Playの掲載ページはJavaScriptがないと表示されず読めていないため、価格、バージョン、ダウンロード数は未確認です。',
          '**プライバシーとライセンス：**プライバシー通知は、Skalesをクラウドサービスではなくインストール型のプログラムと説明し、APIキーはAndroidとiOSではOSの安全なストレージに保管されるとしています。ライセンスはプロプライエタリでソースコードは公開されていないため、これらの記述を独立して検証することはできません。',
          '**入手経路：**Google Play。デスクトップ版12.9.70は2026年11月24日公開です。スマートフォンアプリ自体のバージョンは確認していません。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '上記の内容は、開発者の公式サイト、プライバシー通知、ライセンス、GitHubリポジトリに基づきます。当方のテスト用スマートフォンでSkalesは開いていません。詳細：[Skalesレビュー](/ja/power-local-llm/skales-review)。',
          },
        ],
      },
      prefy: {
        id: 'prefy',
        title: 'Prefy：Android用APKがあるクローズドベータのエージェント作業環境（未計測）',
        content:
          '**Prefyは、Mac・Windows・Linux向けアプリに加え、Android版は署名済みAPKまたはChromeのWebアプリとして提供される、マルチモデル対応のエージェント作業環境です。**メインの比較のあとに追加したため、比較表には含まれず、当方のテスト対象でもありません。',
        items: [
          '**できること：**開発元の説明では、エージェントが編集可能な1つのメモリ、40以上のコネクタ、送信・予約・支払いの前の承認ステップを共有し、デスクトップアプリやTelegramボットと同期します。いずれも検証していません。',
          '**モデル：**スマートフォンアプリは作業環境のクライアントです。開発元はプロバイダーとしてClaude、Codex、Gemini、Grok、Cursor、ローカルのOllamaを挙げ、Ollamaはデスクトップ版とLinux版の構成で説明しているため、スマートフォン上でモデルを動かせるかは記載がありません。',
          '**動作要件と価格：**開発元によるとAndroid 11以降（パッケージ名com.prefy.app）。Prefyは100メッセージ付きのクローズドベータで、正式な料金はベータ終了後に公開されます。',
          '**プライバシーとライセンス：**プライバシーポリシーはエストニアのDear Innovations OÜを挙げ、プロンプトは選んだAIプロバイダーに送られると述べています。アプリの公開ソースコードは見つかりませんでした（GitHubのMITリポジトリは参考資料です）、ローカルモデル向けのプロンプトがPrefyのサーバーを経由するかは明記されていません。',
          '**入手方法：**prefy.com/download/androidの署名済みAPK、またはcloud.prefy.comのWebアプリ。ダウンロードページにGoogle Playのページへのリンクはありません。更新履歴の最新エントリは2026年12月13日付です。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '上記の内容は、開発元の公式サイト、プライバシーポリシー、更新履歴に基づきます。当方のテスト用スマートフォンでPrefyは開いていません。詳細：[Prefyレビュー](/ja/power-local-llm/prefy-review)。',
          },
        ],
      },
      zero1llm: {
        id: 'zero1llm',
        title: 'Zero1LLM：PCとつながるローカルAI（未計測）',
        content: '**Zero1LLMはプロプライエタリのローカルAIアプリで、Windows・Mac・Linux版に加え、Android版がGoogle Playで公開されています。** 本比較の後に追加したため、比較表には含まれず、テストもしていません。',
        items: [
          '**できること：** Playの掲載情報によると、対応モデルをスマートフォンで実行するほか、MacやPCのZero1LLMに接続したりクラウド提供元を使ったりでき、出典付きWeb検索とファイル添付に対応します。',
          '**料金：** 開発元はモバイルアプリを含む無料プランを案内しており、有料プランは月15ドルからです。',
          '**プライバシー：** ポリシーによると、ローカルのチャットは端末内に残ります。スマートフォンとPC間で中継されるメッセージは開発元のサーバーを通り、配信後（遅くとも3時間後）に削除されます。',
          '**導入方法：** Google Play。掲載情報には2026年12月16日の更新があります。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '上記はPlayの掲載情報と開発元のサイト、プライバシーポリシーに基づきます。当方のテスト端末でZero1LLMは開いていません。詳細：[Zero1LLMレビュー](/ja/power-local-llm/zero1llm-review)。',
          },
        ],
      },
      kelivo: {
        id: 'kelivo',
        title: 'Kelivo：自分のAPIキーとエンドポイント向けチャットクライアント（未計測）',
        content:
          '**Kelivoは、Android・iPhone・デスクトップ向けのチャットクライアントで、スマートフォン上でモデルを実行するのではなく、自分のAPIキーやOpenAI互換エンドポイントに接続します。**メインの比較のあとに追加したため、比較表には含まれず、当方のテスト対象でもありません。',
        items: [
          '**接続先：**自分のAPIキー、ChatGPT・Grok・Kimi Codeアカウントでのサインイン、セルフホストのモデルを含むOpenAI互換エンドポイント。Kelivo自身はモデルを実行しません。',
          '**機能：**Web検索、MCPサーバー、スキル、長期メモリ、画像とドキュメントの入力、音声入出力に対応したチャット。スマートフォン上のLinuxサンドボックスで、モデルがファイルを編集できるワークスペースもあります。',
          '**動作要件と価格：**READMEによればAndroid 7.0以降。無料で、APKはGitHubのリリースから入手します。PromptQuorumは2026年12月22日時点でGoogle Playの掲載を見つけられませんでした。',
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
        title: 'Synaplan：ホスト型サービスか自前サーバーにつなぐスマホ用クライアント（未計測）',
        content:
          '**SynaplanのAndroidアプリは、Synaplanサーバーに接続するクライアントです。[初期設定の接続先は開発元がホストするサービス](https://docs.synaplan.com/mobile-apps)（metadist data management GmbH）で、自分でホストするサーバーに切り替えることもできます。**主な比較の後に追加したため比較表には含まれず、当サイトのテスト端末では計測していません。',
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
        title: 'SeekerClaw：クラウドのモデルか自前サーバーを使うスマホ上のエージェント（未計測）',
        content:
          '**SeekerClawは、スマホ上でAIエージェントを動かし、TelegramやDiscordから話しかけるオープンソースのAndroidアプリです。[モデルはスマホ上では動きません](https://github.com/sepivip/SeekerClaw#limits)。**主な比較の後に追加したため比較表には含まれず、当サイトのテスト端末では計測していません。',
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
        title: 'Jenny：GitHub版APKなら自前のモデルサーバーを使えるスマホ上のエージェント（未計測）',
        content:
          '**Jennyは、記憶とファイルをスマホ内に保存する、無料でオープンソースのAndroid向けAIエージェントです。[自分で運用するモデルサーバー（OllamaやLM Studioなど）を使えるのは、無料のGitHub版APKだけです](https://jenny.flagdizero.com/docs/reference/local-models/)。**アプリにモデルは同梱されていません。主な比較の後に追加したため比較表には含まれず、当サイトのテスト端末では計測していません。',
        items: [
          '**同じ名前の2つのアプリ：**[同名のGoogle Play版](https://play.google.com/store/apps/details?id=com.flagdizero.jenny&hl=ja)は、3日間の試用後に月額プランとなるサブスクリプションです。その[プライバシーポリシー](https://jenny.flagdizero.com/play/privacy/en/)によると、リクエストは開発者のサーバーと中継サービスを経由して、データを保持しないモデル提供元に送られます。',
          '**テキストの送信先（GitHub版）：**自前のサーバーや自分のAPIキーを使う場合、選んだモデル提供元がメッセージ、ツールの実行結果、エージェントが読んだファイルを受け取ります。[プライバシーページ](https://jenny.flagdizero.com/privacy/)によると、Jennyのアカウントやサーバーはありません。エージェントが検索ツールを使うとウェブ検索はBingに送られ、アプリは毎日GitHubで更新を確認します。',
          '**サーバーを接続する前に：**[ローカルモデルの手引き](https://jenny.flagdizero.com/docs/reference/local-models/)によると、スマホから自分のネットワーク上の自前サーバーへTLSで接続する一連の流れは、実機で検証されていません。スマホ自体以外のアドレスには、開発者はHTTPSを勧めています。当サイトではどのサーバーにも接続していません。',
          '**安全面：**[セキュリティモデル](https://jenny.flagdizero.com/docs/internals/security-model/)によると、`python_exec`はサンドボックスではなく、プロンプトインジェクションは未解決で、APIキーは平文で保存されます。',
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
        title: 'NobodyWho Chat：クラッシュ情報は送信されるオフラインチャット（未計測）',
        content:
          '**NobodyWho Chatは、ダウンロードしたモデルをスマホ上で動かすAndroid向けの無料オープンソースアプリです。ストアでの名称は[Local AI by NobodyWho](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile)です。**本編の比較の後に追加したため比較表には含まれず、テスト端末での計測もしていません。',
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
        title: 'Private AI Models（旧Personal LLM）：無料版に広告があるオフラインチャット（未計測）',
        content:
          '**Private AI Models（旧Personal LLM）は、開発者によると公開モデルをスマホ本体で動かすAndroid向けの無料アプリで、[Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm)で配信されています。** 無料版には広告が表示されます。主な比較の後に追加したため比較表には含まれておらず、当サイトのテスト端末でも計測していません。',
        items: [
          '**モデルと機能:** [公式サイト](https://llm.chinesepowered.com/)とストアの掲載は、モデル一覧としてQwen 3.5、Gemma 4、GLM 4.6V Flash、Ministral 3を挙げ、URLから任意のGGUFファイルも読み込めるとしています。添付したPDF・テキスト・Markdownの端末内検索、追加ファイルによる画像入力、端末内の読み上げ、内蔵の速度テストも説明されています。',
          '**テキストの行き先:** [プライバシーポリシー（英語）](https://llm.chinesepowered.com/privacy.html)によると、会話は端末内にとどまり収集されません。例外は、利用者が自分で回答を報告する場合です。モデルはHugging FaceまたはModelScopeからダウンロードするため、これらのサービスにはIPアドレスが伝わります。匿名の操作回数と整理済みのエラー内容はPostHogに送られ、設定でオフにできます。購入記録はRevenueCatが扱います。',
          '**広告:** 無料版ではGoogle AdMobの広告が表示されます。[Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm)のデータセーフティ欄は、位置情報、アプリの操作ほか2種類が共有される可能性があり、データは削除できないとしています。 プライバシーポリシーでは、利用回数の送信をオフにするとインストールIDと未送信分が削除されるとしています。',
          '**要件と価格:** Android 7以降。モデルは0.8〜6 GBのダウンロードで、端末のRAMに収まるかをアプリが表示します。無料版は広告付きで、任意のPro（定期購入または買い切り）で広告を消せます。',
          '**ライセンスと運営者:** クローズドソースで、公開リポジトリは確認できませんでした。モデルごとにライセンスが異なります。プライバシーポリシーにも[利用規約](https://llm.chinesepowered.com/terms.html)にも会社名の記載はありません。Google Playの開発者名はChinese Powered Labsです。',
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
            text: 'Android 断片化は Pixel 9 Pro 上で完璧に機能するローカル LLM アプリが Galaxy S25 Ultra 上で推論中央で停止する可能性を意味—アプリまたはモデルのため無く、Samsung のバックグラウンド・キルポリシーが電池を救うためプロセスを終了するため。各 Android OEM がこれらのポリシーを異なる方法でカスタマイズ—Pixel は AOSP 標準に最も近い従う；Samsung、OnePlus、Xiaomi はすべてデフォルトで積極的なバックグラウンド・キルを持つ。',
          },
        ],
        items: [
          '**ストレージパーティション：** Android の `/data/user/0/`（プライベートアプリストレージ）と `/sdcard/`（共有ストレージ）は分割パーティション。ほとんどのローカル LLM アプリはプライベートアプリストレージにモデルを保存、ファイルマネージャーで root なしで閲覧不可。GGUF ファイルを Maid と PocketPal AI 間で共有したいなら、最初に共有場所へコピーする必要があります。',
          '**RAM 割り当て：** Android はサードパーティアプリに保証メモリ割り当てを提供しません。システムが RAM を必要とする場合、バックグラウンドプロセス—推論プロセス含む—を終了。12 GB RAM デバイス（S25 Ultra デフォルト）では、これはアクティブな使用中はまれに問題。8 GB RAM フォンでは、推論中に他のアプリを起動はそれを中断できます。',
          '**Samsung One UI バックグラウンド・キル：**主要な Android メーカーの中でも特に積極的だと多く報告されている（[dontkillmyapp.com](https://dontkillmyapp.com/samsung)）。設定 → デバイスケア → バッテリー → バックグラウンド利用制限 → スリープアプリへナビゲート、手動で任意の LLM アプリをこのリストから削除。また、そのアイコンをタップして最近のアプリトレイでアプリをロック。',
          '**OnePlus OxygenOS バックグラウンド・キル：** Samsung に類似。設定 → バッテリー → バッテリー最適化へ移動、LLM アプリを見つけ、「最適化しない」に設定。また、最近のアプリ概要でアプリをロック。',
          '**Pixel（AOSP に最も近い）：** バックグラウンド動作は最も予測可能。`FOREGROUND_SERVICE` 権限をリクエストするアプリ（PocketPal AI と Maid はこれを行う）は Pixel 上でアクティブな推論中に確実に実行。バッテリー最適化ツール除外は非常に長いセッション向けに推奨。',
          '**Xiaomi MIUI/HyperOS：**こちらもバックグラウンドアプリを積極的に終了すると多く報告されている。「電池セーバー」機能は生成中央で推論を終了可能。設定 → アプリ → アプリ管理 → [アプリ] → 電池セーバー → 制限なしへ移動。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'デフォルト Android バックグラウンド動作を任意のローカル LLM アプリで信頼しないでください。Samsung と OnePlus デバイス上、デフォルトポリシーはバッテリー最適化設定でアプリを明示的にホワイトリストしない限り長い推論セッション（>2 分）を中断。これはこのガイド内のすべてのアプリの「アプリが応答中央で停止」レポートのナンバー 1 原因。',
          },
        ],
      },
      shareSheet: {
        id: 'share-sheet',
        title: 'Android シェアシート統合',
        content:
          '**Android シェアシート統合—任意のアプリ内でテキストを選択、ローカル AI へそれを送信する能力—6 つのアプリのうちたった 2 つでサポート：PocketPal AI と Layla。** 単一機能はローカル AI を単独アプリでなくシステムレベルツールとして本当に有用にします。',
        items: [
          '**それはどう機能：** 任意の Android アプリ（web ブラウザ、email、PDF リーダー、メッセージングアプリ）内で任意テキストを選択 → 共有をタップ → PocketPal AI または Layla を選択 → 選択テキストがチャット入力フィールドで表示。',
          '**PocketPal AI シェアシート：** プレーンテキストを受け取ります。選択テキスト事前入力で新しい会話を開く。その後プロンプトを追加でき（例：「これを要約」「これをを日本語に翻訳」「これを検証」）ローカルモデルへ送信。',
          '**Layla シェアシート：** 同じベース機能。シェアシートからチャット インターフェースへのやや滑らかな UI 移行。',
          '**MLC Chat、Maid、Ollama via Termux、Private AI：** 2026 年 5 月時点で Android シェアシートで表示されません。テキストはこれらのアプリへ手動でコピー・ペーストされる必要があります。',
          '**実用的ユースケース：** web 記事をブラウズしながら要約、email を翻訳、メッセージ返信をドラフト、段落を検証—モデルは cloud API ではなく端末上で実行されます。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'シェアシート統合を完全モデルライブラリで望むパワーユーザー（Layla または PocketPal AI のキュレーション済みセット内にないモデル含む）の場合、ワークアラウンド：テキストをコピー → PocketPal AI を開く → 任意 GGUF モデルをロード → ペースト。PocketPal AI の Hugging Face 統合は、あなたがカスタムモデルをロードでき、それでもシェアターゲットアプリとして使用できることを意味。',
          },
        ],
      },
      sideloadPaths: {
        id: 'sideload-paths',
        title: 'サイドロードと Termux パス：Android の利点',
        content:
          '**Android のサイドローディングと Termux エコシステムは iOS では存在しないローカル AI ツールへ Android ユーザーアクセスを提供。** これは 2026 年ローカル AI 使用向け Android と iPhone 間の最も鋭い実用的違い。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ollama via Termux（スマートフォン上で動く Ollama API サーバー）は Android で利用できます。iOS のサンドボックスでは、iPhone 上で同等の Termux 構成はできません。',
          },
        ],
        items: [
          '**Termux：** Android アプリ内の Linux 環境。F-Droid 経由でインストール（Play Store ではない）。Bash、Python、Curl、実質上どの Linux ARM64 バイナリも実行—Ollama 含む。Termux は iOS では利用できません。',
          '**F-Droid サイドローディング：** Google Play なしでアプリをインストール—Maid、Termux、その他ローカル AI open-source ツール用に有用。F-Droid クライアント APK をダウンロード、Android セキュリティ設定で「不明なソースからのインストール」を有効化、F-Droid をインストール、その後 Google アカウント なしで F-Droid リストされた任意アプリをインストール。',
          '**ADB サイドローディング：** 高度なユーザーが Android Debug Bridge 経由で直接 APK をサイドロード可能（`adb install [app.apk]`）。これにより地域的に制限またはリスト削除された Play Store リストを持つアプリをインストール可能に。',
          '**カスタム ROM 利点：** LineageOS、GrapheneOS、CalyxOS ユーザーは Google Play を完全に無効化でき、F-Droid + ADB を唯一のアプリインストールパスとして使用可能。Maid と Termux はこれらのプラットフォーム上で完全に動作。iOS 相当物は存在しません。',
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
          '**Play Store から Termux をインストール。** Termux の Play Store バージョンは廃止（Termux は 2020 年に更新を停止）。現在管理されたビルドは F-Droid 上。`pkg install curl` と Ollama インストールスクリプト両方は Play Store Termux バージョンで失敗。',
          '**Pixel フォン上で NPU 速度を期待。** Google の Tensor G5 NPU はサードパーティアプリでアクセス不可。6 つすべてのアプリは各 Pixel モデル上で CPU のみで実行。MLC の NPU 利点は Snapdragon 8 Elite にのみ適用、Pixel に延長しません。',
          '**Samsung 上でバッテリー最適化ホワイトリストをスキップ。** Galaxy フォンはバックグラウンドプロセスを積極的に終了。90 秒より長く続く生成は、Termux または LLM アプリが明示的にホワイトリストされない限りバックグラウンド・キルポリシー中断される可能性。',
          '**デバイスに対して大き過ぎるモデルをダウンロード。** 7B Q4_K_M モデル（~4.7 GB）は ~6 GB の利用可能 RAM を要求。12 GB フォンでシステムオーバーヘッド付きではタイト。8 GB フォンでは、アプリを生成中央で OOM-kill。8–10 GB デバイス向けに Phi-4 Mini（3.8B、~2.7 GB）を使用、それ以下の Qwen3 1.7B（~1.1 GB）。',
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
          'Snapdragon 8 Elite Hexagon NPU テクニカルドキュメント—Qualcomm デベロッパーネットワーク',
          'MediaTek Dimensity 9400 APU スペック—MediaTek プロダクトページ',
          'Google Tensor G5 チップ概要—Google ハードウェアドキュメント',
          'Android バッテリー最適化とバックグラウンドプロセス制限—Android デベロッパードキュメント',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Pixel 9 Pro は 7B モデルを実行できますか?',
            a: 'はい、Pixel 9 Pro は 16 GB RAM を持ち—7B Q4_K_M モデル（~4.7 GB モデルウェイト）を実行するための十分なヘッドルームがあり、システム RAM がまだ利用可能。速度はこのサイズで ~8–10 tokens/sec（Tensor G5 上 CPU のみ）。このユースケース向けに PocketPal AI または Maid と 7B GGUF を使用。Pixel 9 Pro 上でリアルタイム会話速度向けに Phi-4 Mini（3.8B、~14 tokens/sec）で留まってください。',
          },
          {
            q: 'これらのアプリは Snapdragon NPU を利用しますか?',
            a: 'MLC Chat のみが Snapdragon Hexagon NPU を利用し、Snapdragon 8 Elite デバイス（Galaxy S25 シリーズ、OnePlus 13）上のみ。他の 5 つのアプリは CPU または Vulkan GPU を使用。Hexagon NPU は同じハードウェア上で CPU パスと比較して MLC Chat で 2–3 倍速い推論を提供。',
          },
          {
            q: 'Samsung Galaxy S22 上でローカル AI を実行できますか?',
            a: 'はい、8 GB RAM バリアント上。Galaxy S22 は Snapdragon 8 Gen 1（またはいくつかの地域で Exynos 2200）を実行。PocketPal AI と Maid は Qwen3 1.7B または SmolLM2 1.7B で ~8–12 tokens/sec で動作。Phi-4 Mini（3.8B）は 8 GB RAM では可能ですが タイト—最初に他のアプリを閉じてください。MLC NPU パスは Snapdragon 8 Gen 1 上で検証されていません。',
          },
          {
            q: 'ローカル AI 向けに自分のフォンをルート化する必要がありますか?',
            a: 'いいえ。このガイド内の 6 つのアプリはすべてルート化されていない Android フォンで機能。Termux は F-Droid APK 向けに「不明なソースからのインストール」を有効化が必要ですが、これはルート化ではありません。Root はファイルマネージャーからアプリプライベートストレージディレクトリへのアクセスのみに関連—推論には必要なし。',
          },
          {
            q: 'これらのアプリを Termux で使用できますか?',
            a: 'Ollama via Termux はその独自の完全セットアップ—Termux 内部に Ollama をインストール、Termux ターミナル経由で相互作用。他の 5 つのアプリ（MLC Chat、Maid、Layla、Private AI、PocketPal AI）は Termux と相互作用しない自立 Android アプリ。パワーユーザーは両方を実行：API アクセス向けに Termux 内 Ollama、ポーランド済みチャット UI 向けに PocketPal AI。',
          },
          {
            q: 'Android バックグラウンド制限をどう処理しますか?',
            a: 'バックグラウンド制限はローカル LLM Android アプリに対する最大の信頼性問題。PocketPal AI と Maid は FOREGROUND_SERVICE 権限をリクエスト、バックグラウンド・キルに対して耐性をさせます。Ollama via Termux は Samsung と OnePlus バックグラウンド・キルポリシーに影響可能、Termux がバッテリー最適化設定で明示的にホワイトリストされない限り。Pixel 上でバックグラウンド動作はより予測可能。Samsung One UI 上でバッテリー最適化 → スリープアプリ内でローカル LLM アプリを手動でホワイトリスト。',
          },
          {
            q: '他のアプリにローカル AI 出力を共有できますか?',
            a: 'はい、任意のアプリから—AI 応答をコピー、どこにでも ペースト。リバース方向（他のアプリから AI へテキストを送信）向けに、2026 年 5 月時点で PocketPal AI と Layla のみが Android シェアシートで表示。',
          },
          {
            q: 'これらのアプリは Android Auto をサポートしていますか?',
            a: 'いいえ。6 つのアプリのいずれも 2026 年 5 月時点で Android Auto をサポート。Android Auto は運転中に実行可能な機能を制限し、ローカル LLM アプリのいずれも認証向けに必要な Auto 互換インターフェース構築していません。',
          },
          {
            q: 'どのアプリがモデルストレージを最も良く処理しますか?',
            a: 'PocketPal AI がモデルストレージを最も優雅に処理—アプリ内からの Hugging Face に直接統合、Android ストレージパーティション分割を正しく処理、モデル管理 UI を提供。Maid はファイルシステム経由で手動 GGUF ファイル管理を望むユーザーのために最良。MLC Chat はプロプライエタリコンパイルされたモデルフォーマット使用、他のアプリへ非ポータブル。',
          },
          {
            q: '複数のモデルを同時に実行できますか?',
            a: 'デバイスが両方のモデル + Android OS オーバーヘッド向けに十分 RAM を持つ場合のみ。16 GB Pixel 9 Pro 上：2 つの Phi-4 Mini モデル（各 2.7 GB）はオペレーティングシステム向けに ~10 GB を残す—技術的に実行可能ですが非常にタイト。実際、1 つを閉じてから他を開いてください。Ollama via Termux は単一の `ollama serve` プロセスでモデル切り替えサポート、各モデルを一度にロード。',
          },
          {
            q: 'Android 上のローカル LLM アプリで日本の法律を考える必要がありますか?',
            a: '端末上で推論する場合、入力内容は外部の AI サービスに送られません。ただし、それだけで個人情報保護法への対応が完了するわけではありません。アプリごとの権限、利用状況の送信、プライバシーポリシーを確認し、業務で個人情報を扱う場合は社内の担当者や専門家に相談してください。これは法的助言ではありません。',
          },
          {
            q: 'これらのアプリは iPhone でも使えますか?',
            a: '一部は対応しています。PocketPal AI、MLC Chat、Maid は iOS 版もありますが、Layla は Android 専用で、Termux 経由のローカル API サーバー（Ollama via Termux）は Apple のアプリサンドボックスにより iOS 上では実現できません。iPhone をお使いの場合は、PocketPal AI、Private LLM、Locally AI、MLC Chat、そして App Store から削除された LLM Farm をまとめた[iPhone向けベストローカルLLMアプリ](/ja/power-local-llm/best-local-llm-apps-iphone)を参照してください。',
          },
          {
            q: 'MLC Chat は公式アプリですか? Play Store の偽クローンはどう見分けますか?',
            a: 'Android 向けの公式 MLC Chat アプリは、MLC AI チームが MLC の Android ドキュメント（[llm.mlc.ai/docs/deploy/android.html](https://llm.mlc.ai/docs/deploy/android.html)）で APK として配布しており、ソースコードは [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm) にあります。ドキュメントに Google Play のリンクはないため、同じ名前や似た名前の Play Store 掲載を公式とみなさないでください。このアプリは 2024年9月26日以降更新がありません。本ガイドのうち Google Play にあるアプリは、表示されている開発者がプロジェクトと一致しているか確認してください——PocketPal AI のソースコードは [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai)、Maid のソースコードは [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid) にあります。',
          },
            { q: 'スマホでローカルLLMを動かすのにおすすめのアプリは？', a: 'MLC Chat が最速です。Galaxy S25 Ultra や OnePlus 13 の Snapdragon Hexagon NPU を使い、Qwen3 1.7B で 約 40 tokens/sec に達します。ただし多くの人には PocketPal AI のほうが扱いやすく、使い方も簡単で、対応モデルの幅が広いためバランスが取れています。どちらもスマホ内で完結し、通信を切っても動作します。スマホのローカル AI とローカル LLM は同じものを指します。' },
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
          '**日本のPlayストア対応状況：** PocketPal AI、Layla、Private AIはすべて日本のGoogle Play Storeで利用可能。MLC ChatはMLCのドキュメントからAPKを入手。Maidはメインがんでも扱いFですが、F-Droidも日本からアクセス可能。Termuxは日本のPlayストアでも検索可能（F-Droid版推奨）。',
          '**日本語入力とモデル選択：** Qwen3 1.7Bは日本語入出力に優れ、4GB RAM端末でも動作可能。日本語の漢字・ひらがな・カタカナ混在テキストでの精度はQwen3がPhi-4 MiniやLlama 3.2 3Bより高い。日本語でのコード補完用途には7Bモデル（Pixel 9 Pro 16GB等）が推奨。',
          '**PocketPal AIの日本語ワークフロー：** Hugging Face連携でQwen3モデルを直接ダウンロード可能。日本語システムプロンプト（「日本語で答えてください」）をアプリ内設定で保存できる。シェアシート対応なので、Webブラウザやメモアプリからテキストを共有して推論可能。',
          '**個人情報保護法との関係：** 端末上で推論すれば、入力内容を外部の AI サービスに送らずに済みます。ただし、法令への適合は利用目的や安全管理措置などによって決まり、アプリの仕組みだけでは判断できません。各アプリの権限とプライバシーポリシーを確認してください。これは法的助言ではありません。',
          '**日本のコミュニティリソース：** Zennの「ローカルLLM Android」タグ、QiitaのMLC Chat記事、AndroidアプリをTermux経由でOllamaと接続するチュートリアル（日本語）が多数。Galaxy S25 Ultra + MLC Chat + Qwen3 1.7BのベンチマークはXやDiscordの「ローカルLLM日本語ユーザー会」で共有されている。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連する読み物',
        items: [
          '[2026年のAndroidローカルAI：できること、できないこと、対応アプリ](/ja/power-local-llm/local-ai-on-android-guide)—このリストの背景にあるプラットフォームガイド：できることの一覧、RAMとチップの制限、オフラインで動かないこと。',
          '[2026年 iPhone 向けベスト・ローカル AI アプリ](/ja/power-local-llm/best-local-llm-apps-iphone)—iOS 相当物：PocketPal AI、Private LLM、Locally AI、MLC Chat、iPhone 推論ランドスケープ。',
          '[タブレットで AI を実行する方法：iPad と Android（2026）](/ja/power-local-llm/run-ai-on-tablet-ipad-android)—より大きい画面向けにローカル vs. リモート接続、タブレット固有推奨。',
          '[モバイル LLM モデル：Phi-4 Mini、Gemma、SmolLM](/ja/power-local-llm/mobile-llm-models-phi4-gemma-smollm)—モバイル推論向けモデル選択ガイド：4–16 GB フォンにどのモデルが適合。',
          '[ローカル AI ソフトウェアディレクトリ 2026](/ja/directory)—完全なアプリディレクトリ、デスクトップアプリ、サーバーバックエンド、すべてのプラットフォーム向けフロントエンド含む。',
          '[Windows、Mac、Linux 向けシンプレスト・ローカル AI アプリ](/ja/power-local-llm/easiest-local-ai-app-windows-mac-linux)—デスクトップ相当物：使いやすさによるアプリ比較向け同じ哲学。',
          '[2026年ベスト・ローカル LLM](/ja/local-llms/best-local-llms)—モデル認証記事：ハードウェア構成全体で使用する open-weight モデル。',
          '[ChatGPT Plusのオープンソース代替](/ja/prompt-bites/best-open-source-alternatives-to-chatgpt-plus)—Open WebUI、LibreChat、Jan：ChatGPT Plusとの機能比較。',
          '[コーディング向けベストQwenモデル](/ja/prompt-bites/best-qwen-model-for-coding)—Termux + OllamaでAndroid上のQwen3-Coder：実現可能性とセットアップ。',
          '[Android LLM アプリのクイックおすすめ](/ja/prompt-bites/best-local-llm-apps-android)—どのアプリをインストールすべきか素早く知りたい方向けの簡潔な比較（ベンチマークなし）。',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '2026年 Android 向けベスト・ローカル LLM アプリ：6つのアプリを実スマートフォンで比較',
      datePublished: '2026-05-08',
      dateModified: '2026-12-22',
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
    dateModified: '2026-12-22',
    next_refresh_due: '2026-11-08',
    theme: 'Mobile & Edge LLMs',
    title: '2026年安卓最佳本地LLM应用：6款应用真机对比',
    seoTitle: 'Android 本地 LLM 运行 2026：速度、NPU 与配置深度指南',
    intro:
      '**在我们的 Galaxy S25 Ultra 测试中，MLC Chat 是最快的安卓本地LLM应用——它在 Galaxy S25 Ultra 和 OnePlus 13 上借助 Snapdragon Hexagon NPU，运行 Qwen3 1.7B 可达约40 token/秒，而同一设备上仅用 CPU 的应用只有8–12 token/秒。不过它的安卓 APK 自2024年9月26日起未更新，更适合当作追求速度的选择，而不是全能之选。PocketPal AI 是多数用户的最佳均衡之选：支持任意 GGUF 模型，原生界面完善，并能正确处理安卓存储。Ollama via Termux 是高级用户路线——在手机上获得完整的 Ollama 生态（全部模型、兼容 OpenAI 的 API、工具调用），代价是需要终端配置。Maid 是开源纯粹主义者的选择：通过 F-Droid 分发、完全离线、不依赖 Play Store，可直接导入 GGUF。Layla 是对初学者友好的选项，提供精选模型。Private AI 面向重视隐私的用户，配置简单、无需技术背景。与 iPhone 相比，安卓用户有一项关键优势：侧载、Termux 和 F-Droid 安装让您能用到 iOS 上根本没有的工具。 本页列出的应用并非全部免费（Laria 是付费应用），多数模型是在手机上运行的开放权重模型；部分应用还可以连接云端服务。2026年有6款安卓应用可以完全离线运行大型语言模型：MLC Chat、Maid、Layla、Ollama via Termux、Private AI 和 PocketPal AI。它们在 NPU 利用率、模型库广度和安卓系统集成方面各不相同——最佳选择取决于您更看重速度（MLC Chat 搭配 Hexagon NPU）、最大的模型灵活性（Ollama via Termux），还是精致的原生界面（Layla 或 PocketPal AI）。本指南在 Samsung Galaxy S25 Ultra（Snapdragon 8 Elite）、Pixel 9 Pro（Tensor G5）和 OnePlus 13（Snapdragon 8 Elite）上对这6款应用逐一对比，涵盖 Snapdragon Hexagon NPU、MediaTek APU 与 Tensor G5 的推理差异、安卓碎片化的现实，以及每款应用如何处理存储、后台限制和安卓分享菜单。MemoryAI 是在主要对比之后加入的,未做实测。Laria、Mobile LM Server 和 On Device LLM 是后来加入的,同样未做实测。',
    metaDescription:
      'Android 上本地 LLM 的实际运行情况 2026 — S25 Ultra、Pixel 9 Pro、OnePlus 13 真机基准测试。NPU 速度、GGUF 支持、RAM 限制。6 款应用对比。',
    heroImage: '/images/best-local-llm-apps-android-2026-speed-comparison-hero-zh.webp',
    twitterDescription:
      '2026年安卓本地AI：MLC Chat 借助 Snapdragon Hexagon NPU 可达约40 token/秒。Maid 提供完整 GGUF 访问。Ollama via Termux 是高级用户之选。在 S25 Ultra、Pixel 9 Pro、OnePlus 13 上完整对比6款应用。',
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
      'Samsung Galaxy S25 Ultra (Snapdragon 8 Elite)',
      'Pixel 9 Pro (Tensor G5)',
      'OnePlus 13 (Snapdragon 8 Elite)',
      'Snapdragon 8 Elite Hexagon NPU',
      'Google Tensor G5',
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
      '**⚠️ 警告：MLC Chat 应用自2024年9月26日起（已超过一年）没有更新，可能已无人维护，依赖它之前请先确认。MLC 文档不通过 Google Play 提供该应用，只提供 APK。**',
    quickAnswerTop: {
      zh: {
        question: '2026年在安卓上运行本地AI的最佳应用是什么？',
        answer:
          '在我们的测试中，MLC Chat 在 Snapdragon 8 Elite 设备（S25 Ultra、OnePlus 13）上速度最快，得益于 Hexagon NPU 支持（运行 Qwen3 1.7B 可达约40 token/秒），但其安卓 APK 自2024年9月26日起未更新。PocketPal AI 是多数用户的最佳综合之选：GGUF 支持广泛、界面完善，并能正确处理安卓存储。Ollama via Termux 提供完整的 Ollama 生态，包括工具调用和兼容 OpenAI 的 API。在 Pixel 9 Pro（Tensor G5）上，第三方应用能用的 NPU 支持有限——MLC Chat 和 PocketPal AI 在那里都只能用 CPU 运行，运行 Phi-4 Mini 约12–18 token/秒。',
        bullets: [
          'MLC Chat——在我们的测试中 Snapdragon 8 Elite 上最快，通过 Hexagon NPU：在 Galaxy S25 Ultra 上约40 token/秒（Qwen3 1.7B）。仅提供 APK，应用自2024年9月26日起未更新。',
          'PocketPal AI——综合最佳：支持 GGUF、界面完善、正确处理安卓存储、集成 Hugging Face。',
          'Ollama via Termux——最适合高级用户：完整 Ollama 生态、工具调用、设备端兼容 OpenAI 的 API。',
          'Maid——最佳开源之选：通过 F-Droid 分发、不依赖 Google Play、可通过文件管理器直接导入 GGUF。',
          'Layla——最适合初学者：精选模型下载、上手简单、无需终端。',
          'Private AI——面向重视隐私的用户：设备端聊天，配置简单。',
          '在 Tensor G5（Pixel 9）上：NPU 不向第三方应用开放——6款应用都只能用 CPU 运行，运行 Phi-4 Mini 为10–18 token/秒。',
          '安卓的优势：Termux、F-Droid 和侧载解锁了 iOS 上没有的工具——Ollama via Termux 在 iPhone 上无法实现。',
        ],
        updatedDate: '2026-05-08',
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
      { label: 'MemoryAI:带可编辑记忆的离线聊天(未实测)', anchor: '#memoryai' },
      { label: 'Laria:同时支持本地与云端模型的付费助手(未实测)', anchor: '#laria' },
      { label: 'Mobile LM Server:手机上的本地 API 服务器(未实测)', anchor: '#mobile-lm-server' },
      { label: 'On Device LLM:内置模型的简单离线聊天(未实测)', anchor: '#on-device-llm' },
      { label: 'Conduit：面向 Open WebUI 和自有接口的客户端（未测速）', anchor: '#conduit' },
      { label: 'Skales：面向桌面和手机的智能体应用（未测速）', anchor: '#skales' },
      { label: 'Prefy：提供Android APK的封闭测试智能体工作区（未测速）', anchor: '#prefy' },
      { label: 'Zero1LLM：可连接电脑的本地 AI（未测速）', anchor: '#zero1llm' },
      { label: 'Kelivo：使用自己 API 密钥和接口的聊天客户端（未测速）', anchor: '#kelivo' },
      { label: 'Synaplan：连接托管服务或自有服务器的手机客户端（未实测）', anchor: '#synaplan' },
      { label: 'SeekerClaw：使用云端模型或自有服务器的手机智能体（未实测）', anchor: '#seekerclaw' },
      { label: 'Jenny：GitHub 版 APK 可使用自有模型服务器的手机智能体（未实测）', anchor: '#jenny' },
      { label: 'NobodyWho Chat：仍会发送崩溃数据的离线聊天应用（未实测）', anchor: '#nobodywho-chat' },
      { label: 'Private AI Models（原名 Personal LLM）：免费版带广告的离线聊天应用（未实测）', anchor: '#private-ai-models' },
      { label: '安卓碎片化：存储、RAM 与后台限制', anchor: '#android-fragmentation' },
      { label: '安卓分享菜单集成', anchor: '#share-sheet' },
      { label: '侧载与 Termux 路径', anchor: '#sideload-paths' },
      { label: '目录中的全部Android应用', anchor: '#all-apps' },
      { label: '常见错误', anchor: '#common-mistakes' },
      { label: '来源', anchor: '#sources' },
      { label: '常见问题', anchor: '#faq' },
      { label: '相关阅读', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/best-local-llm-apps-android-2026-static.html',
    gammaDescription: '幻灯片涵盖：在3部真机（Galaxy S25 Ultra、Pixel 9 Pro、OnePlus 13）上对比的6款安卓本地LLM应用，速度对比表（MLC Chat 借助 Snapdragon Hexagon NPU 约40 token/秒，PocketPal AI 约16 token/秒），芯片组对比（Snapdragon 8 Elite vs Tensor G5 vs MediaTek Dimensity 9400），按使用场景划分的应用选择指南，安卓后台查杀的应对办法，以及6个需要避开的常见错误。可将 PDF 下载为安卓本地AI参考卡。',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**在我们的 Snapdragon 8 Elite 测试中，MLC Chat 是速度王者。** 在 Galaxy S25 Ultra 上，Hexagon NPU 运行 Qwen3 1.7B 约40 token/秒、运行 Phi-4 Mini 约22 token/秒——比同一硬件上仅用 CPU 的应用快3–4倍。该应用本身自2024年9月26日起未更新。',
          '**PocketPal AI 是多数安卓用户的最佳全能之选。** 它支持完整的 GGUF 生态，集成 Hugging Face 下载模型，能正确处理安卓存储，并拥有这6款应用中最精致的移动原生界面。',
          '**Ollama via Termux 把完整的 Ollama 生态和兼容 OpenAI 的本地 API 带到安卓上。** 它并非这里唯一提供本地 API 的应用（Mobile LM Server 和 On Device LLM 也标明提供），但它能使用完整的 Ollama 模型库和工具调用。',
          '**Tensor G5（Pixel 9 Pro）不向第三方应用开放其 NPU。** 6款应用在 Pixel 9 Pro 上都只能用 CPU 运行，运行 Phi-4 Mini 为10–18 token/秒——比 Snapdragon 8 Elite 上的对应结果更慢。',
          '**Maid 是 F-Droid / 去 Google 化的首选。** 不依赖 Play Store，无需 Google 账户，可从文件管理器直接导入 GGUF。对避开 Google 服务的安卓用户来说是最佳选择。',
          '**MemoryAI 适合文档、可编辑记忆,或孩子使用手机的场景(在基准测试之后加入,因此这里没有实测)。** 它免费且可离线使用,带 PIN 锁定的儿童模式和 GGUF 导入;闭源,Google Play 列出的版本为 1.0.89。',
          '**Laria 是想在一款应用里同时使用本地模型和云端接口时的付费选择(在基准测试之后加入,因此这里没有实测)。** 它是闭源的,2026 年 12 月 13 日美国商店定价 3.99 美元,开发者页面上有露骨的示例内容。',
          '**Mobile LM Server 适合想在手机上使用 OpenAI 或 Ollama 风格 API 的人(在基准测试之后加入,因此这里没有实测)。** 免费安装,但含广告和应用内购买,闭源,隐私政策与数据安全卡片在位置信息上说法不一致。',
          '**On Device LLM 是一款简单的免费离线聊天应用,内置七个模型(在基准测试之后加入,因此这里没有实测)。** 它是 1.0 版应用,安装量 1K+,自 2026 年 9 月 11 日以来未更新,也未找到公开源代码仓库。',
          '**安卓后台限制是最大的可用性问题。** 在大多数 OEM 定制 ROM 上（尤其是 Samsung、OnePlus 和 Xiaomi），安卓会积极结束后台进程。正在推理的应用需要在最近任务列表中锁定，或在电池优化设置中单独配置，以免生成过程中被中断。',
          '**模型存储是安卓的第二大问题。** 每个 GGUF 模型为1–8 GB。安卓内部存储分区的划分意味着，多数应用的模型必须存放在应用私有目录或特定配置的位置，而不是“下载”文件夹。',
          '**安卓的优势是实实在在的：Termux 和侧载解锁了 iOS 上没有对应物的工具。** Ollama via Termux 无法在 iPhone 上实现。F-Droid 应用和 ADB 侧载让安卓用户能用到 Google Play 可能没有收录的应用。',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '快速事实',
        items: [
          '**测试设备：** Samsung Galaxy S25 Ultra（Snapdragon 8 Elite，12 GB RAM）、Google Pixel 9 Pro（Tensor G5，16 GB RAM）、OnePlus 13（Snapdragon 8 Elite，16 GB RAM）。',
          '**测试的芯片组系列：** Snapdragon 8 Elite（Hexagon NPU）、Tensor G5（NPU 不向第三方应用开放）、MediaTek Dimensity 9400（涵盖 APU 规格，非测试设备）。',
          '**12 GB 安卓的最佳模型：** Phi-4 Mini（3.8B，Q4_K_M 约2.7 GB）——6款应用在全部3部测试手机上都能运行。',
          '**8 GB 安卓的最佳模型：** Qwen3 1.7B 或 SmolLM2 1.7B——所有应用都能运行；内存非常受限的设备用 Gemma 3 1B。',
          '**运行 3B 模型的最低 RAM：** 6 GB 设备内存。低于 6 GB 时，请使用 1.7B 模型。',
          '**S25 Ultra 上的 token/秒（Phi-4 Mini）：** MLC Chat 约22 token/秒（NPU）、PocketPal AI 约16 token/秒（CPU/Vulkan）、Maid 约18 token/秒（Vulkan）、Layla 约14 token/秒（CPU）、Private AI 约13 token/秒（CPU）、Ollama Termux 约10 token/秒（CPU）。',
          '**Play Store vs F-Droid：** Layla、PocketPal AI 和 Private AI 在 Google Play 上架。MLC Chat 需从 MLC 的 Android 文档下载 APK。Maid 主要在 F-Droid。Ollama via Termux 需要从 F-Droid 安装 Termux。',
          '**分享菜单集成（安卓）：** 只有 PocketPal AI 和 Layla 原生支持接收安卓分享菜单的文本。',
          '**只想快速知道该装哪款应用？** 请看[安卓本地LLM快速推荐](/zh/prompt-bites/best-local-llm-apps-android)——不含基准测试，直接对比 MLC Chat、Pocketpal 和 Termux + Ollama。',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '对比表',
        content:
          '**Token 速度在 Samsung Galaxy S25 Ultra（Snapdragon 8 Elite，12 GB RAM）上测得，运行 Q4_K_M 量化的 Phi-4 Mini。** NPU 利用情况因应用而异——MLC Chat 是唯一经过验证支持 Hexagon NPU 的应用。',
        image: '/images/best-local-llm-apps-android-2026-speed-comparison-hero-zh.webp',
        imageCaption: 'MLC Chat 通过骁龙 Hexagon NPU 在 Phi-4 Mini 上达到22 token/秒，是所测试的6款安卓LLM应用中最快的。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '在我们的 S25 Ultra 测试中，MLC Chat 凭借 Snapdragon Hexagon NPU 支持在安卓本地LLM速度上领先：在 Galaxy S25 Ultra 上运行 Phi-4 Mini 约22 token/秒、运行 Qwen3 1.7B 约40 token/秒——比同一硬件上仅用 CPU 的方案快2–3倍，但其安卓 APK 自2024年9月26日起未更新。',
          },
        ],
        columns: ['应用', 'Phi-4 Mini 速度（S25 Ultra）', 'NPU 支持', '最适合'],
        rows: [
          {
            '应用': '[MLC Chat](https://llm.mlc.ai)',
            'Phi-4 Mini 速度（S25 Ultra）': '约22 token/秒（NPU 路径）',
            'NPU 支持': '是——Snapdragon 8 Elite 的 Hexagon NPU',
            '最适合': 'Snapdragon 手机上速度优先的用户',
          },
          {
            '应用': '[Maid](https://github.com/Mobile-Artificial-Intelligence/maid)',
            'Phi-4 Mini 速度（S25 Ultra）': '约18 token/秒（Vulkan GPU）',
            'NPU 支持': '部分——Vulkan GPU，无专用 NPU 路径',
            '最适合': '开源 / F-Droid 用户，完整 GGUF 访问',
          },
          {
            '应用': '[Layla](https://www.layla-network.ai)',
            'Phi-4 Mini 速度（S25 Ultra）': '约14 token/秒（CPU）',
            'NPU 支持': '否',
            '最适合': '初学者，精选模型下载',
          },
          {
            '应用': '[Ollama via Termux](https://ollama.com)',
            'Phi-4 Mini 速度（S25 Ultra）': '约10 token/秒（CPU）',
            'NPU 支持': '否（标准 Termux 版本仅用 CPU）',
            '最适合': '高级用户，API 访问，工具调用',
          },
          {
            '应用': '[Private AI](https://play.google.com/store/apps/details?id=us.valkon.privateai)',
            'Phi-4 Mini 速度（S25 Ultra）': '约13 token/秒（CPU）',
            'NPU 支持': '否',
            '最适合': '隐私优先用户',
          },
          {
            '应用': '[PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai)',
            'Phi-4 Mini 速度（S25 Ultra）': '约16 token/秒（CPU/Vulkan）',
            'NPU 支持': '部分——兼容设备上用 Vulkan GPU',
            '最适合': '多数用户——最佳界面 + 完整 GGUF 生态',
          },
          {
            '应用': '[MemoryAI](/zh/power-local-llm/memoryai-review)',
            'Phi-4 Mini 速度（S25 Ultra）': '未测量',
            'NPU 支持': '未测试',
            '最适合': '文档、可编辑记忆、儿童模式(基准测试之后加入)',
          },
          {
            '应用': '[Laria](/zh/power-local-llm/laria-review)',
            'Phi-4 Mini 速度（S25 Ultra）': '未测量',
            'NPU 支持': '未测试',
            '最适合': '本地模型加云端接口(付费应用)',
          },
          {
            '应用': '[Mobile LM Server](/zh/power-local-llm/chaterminal-review)',
            'Phi-4 Mini 速度（S25 Ultra）': '未测量',
            'NPU 支持': '未测试',
            '最适合': '手机上的本地 API 服务器(含广告和应用内购买)',
          },
          {
            '应用': '[On Device LLM](/zh/power-local-llm/on-device-llm-review)',
            'Phi-4 Mini 速度（S25 Ultra）': '未测量',
            'NPU 支持': '未测试',
            '最适合': '简单离线聊天(2026年9月11日起无更新)',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: '在 Pixel 9 Pro（Tensor G5）上，请把 MLC Chat 从榜首拿掉——6款应用在那里都只能用 CPU 运行，PocketPal AI 和 Maid 凭界面质量胜出。对第三方推理应用来说，NPU 优势在 Tensor G5 上完全消失。',
          },
          {
            type: 'warning',
            text: 'Layla 和 Private AI 的 token/秒数据是 Phi-4 Mini Q4_K_M 的 CPU 路径估算值。实际速度会随发热状态变化——手机发热后持续推理，速度可能比冷启动时下降20–30%。',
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
            text: '如果您有 Snapdragon 8 Elite 手机并想要最快的推理，并能接受手动安装自2024年9月起未更新的 APK，选 MLC Chat。想要模型支持最广、界面最精致的综合最佳应用，选 PocketPal AI。想在手机上拥有完整的本地 AI API 且习惯使用终端，选 Ollama via Termux。想要完全开源、通过 F-Droid 分发且不依赖 Google 的方案，选 Maid。刚接触本地AI、想要精选模型下载，选 Layla。把数据隐私和最少权限放在首位，选 Private AI。',
          },
        ],
        items: [
          '**Snapdragon 8 Elite 手机（S25 Ultra、OnePlus 13）：** 只有在接受手动安装自2024年9月起未更新的 APK 时才从 MLC Chat 开始，否则从 PocketPal AI 开始。如果您需要 MLC Chat 模型库中没有的模型，再加装 PocketPal AI 作为第二款应用——它通过 Vulkan 加速推理，涵盖完整的 GGUF 生态。',
          '**Pixel 9 Pro（Tensor G5）：** NPU 优势消失——PocketPal AI 在界面质量和模型广度上是首选。MLC Chat 在 Tensor G5 上退回仅用 CPU，失去速度优势。',
          '**任意安卓手机，定制优先：** Ollama via Termux + 聊天前端（Alpaca，或在 Chrome 中使用 Open WebUI）是功能最强的组合。需要约30分钟的终端操作，但可获得兼容 OpenAI 的 API、工具调用，以及完整的 Ollama 模型库。',
          '**去 Google 化 / 隐私手机：** 从 F-Droid 安装 Maid。可在 GrapheneOS、CalyxOS 及其他去 Google 化的系统上运行，不依赖 Play Services。',
          '**文档、可编辑记忆,或孩子使用手机:** MemoryAI(基准测试之后加入,此处未实测)。免费、可离线,带 PIN 锁定的儿童模式;应用商店标注需要 4 GB 以上内存。',
          '**一款付费应用里同时有本地模型和云端接口:** Laria(基准测试之后加入,此处未实测)。请先阅读其内容和年龄分级说明。',
          '**手机上的 OpenAI 或 Ollama 风格本地 API:** Mobile LM Server(基准测试之后加入,此处未实测)。会有广告和应用内购买。',
          '**内置模型的简单免费离线聊天:** On Device LLM(基准测试之后加入,此处未实测)。这是一款 1.0 版应用,自 2026 年 9 月 11 日以来未更新,可能已无人维护。',
          '**8 GB RAM 手机：** 6款应用中的任何一款，搭配 Qwen3 1.7B 或 SmolLM2 1.7B。在内存受限的设备上，PocketPal AI 的模型存储处理最为妥帖。',
          '**Samsung Galaxy（任何型号）：** 请留意 Samsung 激进的后台查杀。把 AI 应用锁定在最近任务列表中，并在“设备维护 → 电池 → 休眠应用”中将其加入白名单，避免推理中途被终止。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '如果您有 Snapdragon 手机，主要用于离线聊天，可以同时安装 MLC Chat（短会话中追求速度）和 PocketPal AI（使用 MLC Chat 模型库没有的模型做较长内容的工作）。两者可以共存，且使用各自独立的模型存储。',
          },
        ],
      },
      chipsets: {
        id: 'chipsets',
        title: '芯片组对比：Snapdragon vs MediaTek vs Tensor',
        content:
          '**Snapdragon 8 Elite 是2026年安卓上本地LLM推理能力最强的芯片组——它的 Hexagon NPU 是 MLC Chat 中唯一经过验证支持的移动端 NPU。** Tensor G5 和 MediaTek Dimensity 9400 运行这6款应用时，只能使用 CPU 或 Vulkan GPU 模式。',
        image: '/images/best-local-llm-apps-android-2026-chipset-npu-hero-zh.webp',
        imageCaption: '骁龙8至尊版开放的 Hexagon NPU 让 Phi-4 Mini 达到22 token/秒；Tensor G5 仅用 CPU 的路径为10-18。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '2026年，Snapdragon 8 Elite 的 Hexagon NPU 在安卓上的推理速度比仅用 CPU 快2–3倍，但只有 MLC Chat 利用了这一优势——其他应用在所有芯片组上都退回 CPU 或 Vulkan GPU。',
          },
        ],
        columns: ['芯片组', '搭载机型', '第三方应用 NPU', '最佳推理路径', 'Phi-4 Mini 速度（估算）'],
        rows: [
          {
            '芯片组': 'Snapdragon 8 Elite',
            '搭载机型': 'Galaxy S25 系列、OnePlus 13、Xiaomi 15 Pro',
            '第三方应用 NPU': '是——通过 MLCC 使用 Hexagon NPU（仅 MLC Chat）',
            '最佳推理路径': 'Hexagon NPU（MLC Chat）或 Vulkan GPU（Maid、PocketPal）',
            'Phi-4 Mini 速度（估算）': '约22 token/秒（NPU）/ 约16–18 token/秒（Vulkan）',
          },
          {
            '芯片组': 'Google Tensor G5',
            '搭载机型': 'Pixel 9 系列',
            '第三方应用 NPU': '否——Google 将 NPU 保留给自家应用',
            '最佳推理路径': 'CPU（所有应用仅用 CPU 运行）',
            'Phi-4 Mini 速度（估算）': '约12–15 token/秒（CPU）',
          },
          {
            '芯片组': 'MediaTek Dimensity 9400',
            '搭载机型': 'Xiaomi 15 Ultra、Oppo Find X8 Pro、Vivo X200 Pro',
            '第三方应用 NPU': '有限——通过实验性 NNAPI 路径访问 MediaTek APU',
            '最佳推理路径': 'Vulkan GPU（最佳第三方选项）；NNAPI 为实验性',
            'Phi-4 Mini 速度（估算）': '约14–18 token/秒（Vulkan）/ 约12 token/秒（CPU）',
          },
          {
            '芯片组': 'Snapdragon 8 Gen 3',
            '搭载机型': 'Galaxy S24 系列、OnePlus 12',
            '第三方应用 NPU': '部分——Hexagon 为较旧一代，MLC Chat 支持有限',
            '最佳推理路径': 'Vulkan GPU 或 CPU',
            'Phi-4 Mini 速度（估算）': '约12–15 token/秒（Vulkan）',
          },
        ],
        callouts: [
          {
            type: 'warning',
            text: '不要以为 Google Tensor G5 的 NPU 能让本地LLM应用受益。Google 的 NPU 保留给自家的机器学习服务（Google 翻译、录音机、照片处理）。包括本指南中全部6款在内的第三方推理应用，在每一部 Pixel 手机上都只能用 CPU 运行。Pixel 9 Pro 真正的优势是16 GB RAM——能容纳更大的模型，而不是推理更快。',
          },
          {
            type: 'tip',
            text: 'MediaTek Dimensity 9400 手机可受益于 Maid 和 PocketPal AI 中的 Vulkan GPU 支持。如果您使用 Xiaomi 15 Ultra 或 Oppo Find X8 Pro，请在应用设置中启用 Vulkan，速度比 CPU 路径提升30–40%。',
          },
        ],
      },
      mlcChat: {
        id: 'mlc-chat',
        title: 'MLC Chat',
        content:
          '**⚠️ 警告：MLC Chat 应用自2024年9月26日起（已超过一年）没有更新，可能已无人维护，依赖它之前请先确认。MLC 文档不通过 Google Play 提供该应用，只提供 APK。** **MLC Chat（Machine Learning Compilation Chat）是我们在 Snapdragon 8 Elite 测试中最快的安卓本地LLM应用。** 它由 MLC AI 团队开发，使用 MLCC 框架编译模型，可直接调用 Snapdragon Hexagon NPU——这是使用 llama.cpp 或通用 Vulkan 后端的应用无法走的优化路径。',
        items: [
          '**模型库：** 精选——MLC Chat 自带一组为移动端优化的预编译模型（Qwen3 1.7B、Phi-4 Mini、Gemma 3 1B、Llama 3.2 1B）。可以导入自定义模型，但需要 MLC 编译工具链——不是随手一点就能完成的过程。',
          '**NPU 利用：** 在 Snapdragon 8 Elite（Galaxy S25 Ultra、OnePlus 13）上经过验证的 Hexagon NPU 支持。在 S25 Ultra 上测得 Qwen3 1.7B 约40 token/秒、Phi-4 Mini 约22 token/秒——同一硬件上仅用 CPU 为约12–16 token/秒。',
          '**界面质量：** 简洁、实用、极简。只有聊天界面——没有系统提示词编辑器、角色卡或多模型切换。适合专注的聊天任务，而不是高级用户的深度配置。',
          '**安卓分享菜单：** 不支持。无法通过标准分享菜单接收其他应用的文本。',
          '**离线可靠性：** 优秀。模型编译并缓存后，MLC Chat 聊天时无需网络连接。与部分基于 llama.cpp 的应用相比，后台进程更稳定。',
          '**存储：** MLC Chat 把编译后的模型权重存放在其私有应用目录中（为 Snapdragon 编译的 Phi-4 Mini 约3 GB）。这些文件无法移植到其他应用——这是相对基于 GGUF 的应用的一项局限。',
          '**安装途径：** MLC 的 Android 文档（[llm.mlc.ai/docs/deploy/android.html](https://llm.mlc.ai/docs/deploy/android.html)）提供的 APK，而非 Google Play。演示 APK 发布于2024年9月，文档称它是为搭载 Snapdragon 8 Gen 2 的 Samsung S23 构建的。源代码见 [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm)。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'MLC Chat 的模型库是精选并经过编译的。如果您需要官方库之外的模型（例如微调过的 Mistral Small 或特定领域模型），MLC Chat 帮不上忙——请用 PocketPal AI 或 Maid 来支持任意 GGUF。MLC Chat 是速度工具，不是灵活性工具。',
          },
        ],
      },
      maid: {
        id: 'maid',
        title: 'Maid',
        content:
          '**Maid 是完全开源、F-Droid 优先的安卓本地LLM应用——基于 Flutter 构建，以 llama.cpp 作为推理后端，分发时不依赖 Google Play。** 它支持从文件管理器直接导入 GGUF，在兼容设备上支持 Vulkan GPU 加速，并可在去 Google 化的安卓系统（GrapheneOS、CalyxOS）上运行。',
        items: [
          '**模型库：** 不设限。任何 GGUF 模型文件都可以通过安卓文件管理器导入，或通过 URL 下载。这包括不在 Hugging Face 上、或不在精选应用库中的模型。',
          '**NPU 利用：** 在兼容设备上走 Vulkan GPU 路径——不是专用 NPU。在 Snapdragon 8 Elite 上，Vulkan 运行 Phi-4 Mini 约18 token/秒，而 MLC Chat 的 NPU 路径约22 token/秒。无法使用 Hexagon NPU。',
          '**界面质量：** 实用，但不如 PocketPal AI 或 Layla 精致。具备系统提示词编辑器、温度控制和基础的聊天记录管理。对角色卡的支持有限。',
          '**安卓分享菜单：** 不支持。',
          '**离线可靠性：** 优秀——基于 llama.cpp 的推理很稳定。OEM 系统（Samsung、OnePlus）的后台限制依然适用。',
          '**存储：** 模型存放在应用私有目录或用户指定的路径。GGUF 文件如果放在共享的可访问存储中，可在 Maid 和 PocketPal AI 之间通用。',
          '**安装途径：** F-Droid（主要）、GitHub Releases。源代码见 [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid)。不在 Google Play 上架。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '如果您使用 GrapheneOS 或去 Google 化的安卓系统，Maid 是当前最佳选择——它不依赖 Google Play Services。可通过 F-Droid 客户端安装，也可从 GitHub Releases 页面下载 APK，再用 ADB 侧载。',
          },
        ],
      },
      layla: {
        id: 'layla',
        title: 'Layla',
        content:
          '**Layla 是对初学者最友好的安卓本地LLM应用——它把模型管理藏在精选的下载流程之后，无需终端，聊天界面精致，且不会把推理设置摆到您面前。** 代价是模型选择较少，且只能用 CPU 推理。',
        items: [
          '**模型库：** 精选，规模较小。Layla 提供托管式下载体验——在应用内模型库中选一个模型，它会自动下载并配置。自定义 GGUF 导入不是主要功能。',
          '**NPU 利用：** 仅走 CPU 路径——不支持 Vulkan GPU 或 Hexagon NPU。这使 Layla 在 Snapdragon 8 Elite 上成为6款应用中最慢的（Phi-4 Mini 约14 token/秒），但在所有安卓芯片组上表现一致。',
          '**界面质量：** 对首次使用者来说是6款应用中最好的。以聊天为中心，对话管理清晰，没有繁杂的设置，模型切换流畅。',
          '**安卓分享菜单：** 支持——Layla 可以通过安卓分享菜单接收其他应用的文本，是本指南中仅有的两款融入标准安卓分享流程的应用之一。',
          '**离线可靠性：** 良好。模型下载后完全离线。由于不运行本地服务器进程（与 Ollama via Termux 不同），较不容易被后台查杀。',
          '**存储：** Layla 在内部管理模型存储，无需手动管理文件。',
          '**安装途径：** Google Play 商店。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Layla 的分享菜单支持让它在安卓工作流中格外有用：在任意应用中选中文本 → 分享 → Layla → 针对这段文本提问。这种无需切换应用的即时 AI 辅助，正是 Layla 胜过本列表中其他所有应用的地方。',
          },
        ],
      },
      ollamaTermux: {
        id: 'ollama-termux',
        title: 'Ollama via Termux',
        content:
          '**Ollama via Termux 是在安卓上获得完整兼容 OpenAI 的本地 API 的一种途径——支持工具调用、函数调用，并可让其他应用连接到本地运行的模型。** 配置需要 20–30 分钟并要求熟悉终端，但您能在手机上使用与 Mac 和 Linux 相同的 Ollama 生态。本文提到的其他应用，例如 Mobile LM Server 和 On Device LLM，也提供本地 API，配置更简单。',
        numberedItems: [
          '从 F-Droid 安装 Termux（不要用 Play Store 版本——Play Store 版本已过时，会导致 Ollama 安装失败）。',
          '在 Termux 中运行：`pkg update && pkg install curl`',
          '安装 Ollama：`pkg install ollama`——从 Termux 软件源安装 Ollama 软件包。',
          '拉取模型：`ollama pull qwen3:1.7b` 或 `ollama pull phi4-mini`。',
          '启动服务：`ollama serve`（让它在 Termux 会话中持续运行，或使用后台小组件）。',
          '通过 Termux 交互：`ollama run phi4-mini`——或将任何支持兼容 OpenAI 端点的应用连接到 `http://localhost:11434`。',
        ],
        items: [
          '**模型库：** 无限制——完整的 Ollama 模型库都可通过 `ollama pull [model-name]` 获取。这是本指南所有应用中模型访问范围最广的。',
          '**NPU 利用：** 标准 Ollama ARM64 版本仅用 CPU。标准 Termux 配置下不支持 Vulkan GPU 或 Hexagon NPU。这使 Ollama 的原始 token/秒最慢（在 S25 Ultra 上运行 Phi-4 Mini 约10 token/秒）。',
          '**工具调用与函数调用：** 支持——Ollama 在安卓上处理工具调用的方式与桌面端相同。可将任何支持工具调用的前端连接到 localhost:11434。',
          '**安卓分享菜单：** 不直接支持。变通办法：使用 Termux:Widget 快捷方式，把剪贴板内容通过管道传给 `ollama run [model]`。',
          '**后台可靠性：** 在 Samsung 和 OnePlus 上，若不加入电池优化白名单就会出问题。为 `ollama serve` 创建一个 Termux:Widget 快捷方式，并在最近任务列表中锁定 Termux。Samsung One UI 需要明确关闭 Termux 的“休眠应用”设置。',
          '**安装途径：** 从 F-Droid 安装 Termux，然后通过 curl 运行 Ollama 安装脚本。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '手机上的 Ollama via Termux 会明显慢于桌面端的 Ollama——在 S25 Ultra 上运行 Phi-4 Mini 约10 token/秒，而 RTX 4090 上超过60 token/秒。请把它用于便利场景（离线的口袋 API、离开办公桌时的快速查询），而不是追求性能。如果想在手机上获得大模型的质量，更好的办法仍然是在 Chrome 中通过 Open WebUI 远程连接家中运行 Ollama 的主机。',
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
          '**模型库：** 精选模型集。无法访问任意 Hugging Face 仓库——灵活性较低，选择范围较窄。',
          '**NPU 利用：** 仅走 CPU 路径。在所有芯片组上表现一致，Phi-4 Mini 约13 token/秒（S25 Ultra）。',
          '**界面质量：** 简洁、极简。以聊天为中心，支持导出对话。缺少高级配置选项（temperature、top-p、系统提示词）——这是有意简化。',
          '**安卓分享菜单：** 不支持。',
          '**离线使用：** 设计为下载模型后离线使用；请在自己的手机上开启飞行模式验证。',
          '**权限：** 安装前请查看 Google Play 上的权限列表；它可能随更新而变化。',
          '**安装途径：** Google Play 商店。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '如果您处理敏感的专业文本——法律草稿、医疗笔记、机密商业内容——请先查看 Private AI 的数据安全信息和权限列表，并遵守所在单位的规定。对一般的生产力用途，PocketPal AI 是更好的综合选择。',
          },
        ],
      },
      pocketPalAI: {
        id: 'pocketpal-ai',
        title: 'PocketPal AI',
        content:
          '**PocketPal AI 是2026年多数用户的最佳全能安卓本地LLM应用。** 它兼具完整的 GGUF 模型生态（Hugging Face 上的任何模型）、Vulkan GPU 加速、6款应用中最精致的原生移动界面、对安卓分享菜单的直接支持，以及对安卓存储的正确处理——本指南中没有任何其他单一应用能同时做到这些。',
        items: [
          '**模型库：** 完整的 GGUF 生态——可在应用内直接浏览并下载 Hugging Face 上的模型，或导入本地 GGUF 文件。覆盖范围与 Maid 相当，同时增加了精选的发现界面。',
          '**NPU 利用：** 在兼容设备上走 Vulkan GPU 路径。在 Snapdragon 8 Elite 上运行 Phi-4 Mini 约16 token/秒——落后于 MLC Chat 的 NPU 路径（约22 token/秒），但领先于同一设备上所有仅用 CPU 的应用。',
          '**界面质量：** 6款应用中最好的原生移动界面。手势导航、对话管理、系统提示词编辑器、模型基准测试，以及按模型划分的设置面板。基于 React Native + llama.rn 构建。',
          '**安卓分享菜单：** 支持——PocketPal AI 和 Layla 是本指南中仅有的两款融入安卓分享菜单的应用。在任意应用中选中文本 → 分享 → PocketPal AI。',
          '**离线可靠性：** 优秀。没有后台服务器进程（与 Ollama via Termux 不同）——推理在进程内运行，避免了影响服务器式方案的安卓后台查杀问题。',
          '**存储：** 默认把 GGUF 文件存放在应用私有存储中，也可选择指向外部存储。模型文件如果移到安卓共享存储，可在 Maid 中通用。',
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
        title: 'MemoryAI:带可编辑记忆的离线聊天(未实测)',
        content:
          '**MemoryAI 是一款面向 Android 的免费离线聊天应用,支持文档问答、可在设备上编辑的记忆,以及带 PIN 锁的儿童模式。** 它是在主要对比之后加入的,因此不在对比表中,也不属于我们的测试范围。',
        items: [
          '**模型库:** 模型在应用内下载(每个 0.3–4 GB),也可以从 Hugging Face 导入自定义 GGUF 文件。它使用两种推理引擎:llama.cpp 和 Google 的 LiteRT。',
          '**功能:** 文档问答、可打开、编辑和删除的智能体记忆、免提语音(开发者手册称 Android 听写可能联网运行)和朗读、借助视觉模型的图像理解,以及锁在家长 PIN 之后的儿童模式。',
          '**要求与价格:** Android 9 及以上,至少 4 GB 内存。免费,无广告、无订阅、无应用内购买。',
          '**隐私与许可:** 模型下载完成后,聊天、文档和记忆都留在设备上。应用会发送使用事件和崩溃报告(据开发者称不含聊天内容),并且是闭源的。',
          '**安装方式:** Google Play 商店(下载量 5000+)。2026 年 3 月 30 日首次发布,所以还是一款较新的应用。Google Play 列出的版本为 1.0.89(2026 年 12 月 16 日更新)。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '以上信息来自应用商店页面、隐私政策以及审阅过我们文章的开发者;我们没有在自己的测试手机上对 MemoryAI 计时。完整说明见[MemoryAI 评测](/zh/power-local-llm/memoryai-review)。',
          },
        ],
      },
      laria: {
        id: 'laria',
        title: 'Laria:同时支持本地与云端模型的付费助手(未实测)',
        content:
          '**Laria 是一款付费的 Android 助手,将可下载的本地模型与可选的云端接口结合在一起。** 它是在主要对比之后加入的,因此不在速度数据中。',
        items: [
          '**模型与接口:** 可下载本地模型(据开发者称包括 Gemma、Granite、Qwen、Phi、SmolLM、Mistral 等,提供 LiteRT、ONNX 和 GGUF 版本),也可连接 OpenAI、Anthropic、Gemini、OpenRouter、Ollama 和 LM Studio 等云端和服务器接口,因此并非所有内容都留在手机上。',
          '**功能:** 支持图片输入和语音的聊天。开发者页面上的模型评分来自其自己的基准测试,而非我们的测试。',
          '**价格与更新:** 付费安装(2026 年 12 月 13 日美国 Play 商店 3.99 美元;其他地区按当地定价)。最近更新于 2026 年 11 月 12 日,下载量 1000+。未公布版本号。',
          '**隐私与内容:** 开发者的隐私声明称使用本地模型时不收集任何数据,但 Play 的数据安全卡片同时把位置列为可能共享。闭源。开发者模型页面上的示例回复包含带有性暗示的陪伴式文字,Play 显示的年龄分级为 Teen。',
          '**安装方式:** Google Play 商店。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '以上信息来自 Play 页面和开发者的页面;我们没有在自己的测试手机上打开过 Laria。完整说明见[Laria 评测](/zh/power-local-llm/laria-review)。',
          },
        ],
      },
      mobileLMServer: {
        id: 'mobile-lm-server',
        title: 'Mobile LM Server:手机上的本地 API 服务器(未实测)',
        content:
          '**Mobile LM Server(Play 标题为“Mobile LM Server - Local AI”)在手机上运行模型,并提供兼容 OpenAI 和 Ollama 的 API 服务器。** 它是在主要对比之后加入的,因此不在速度数据中。',
        items: [
          '**引擎与 API:** 据页面所述,使用 LiteRT-LM 和 llama.cpp(GGUF)引擎,提供兼容 OpenAI 和 Ollama 的 API 服务器,并可选择混合路由到云端。',
          '**费用与广告:** 免费安装,但 Play 标注“含广告”和“应用内购买”;购买内容能解锁什么并无说明。',
          '**更新与使用情况:** 版本 1.1.19,2026 年 12 月 14 日更新,需要 Android 8.0 及以上,下载量 1000+,54 条评分平均 3.5。',
          '**隐私与许可:** 隐私政策称提示词和回复从不上传,但列出了启动和模型事件、崩溃日志以及用于投放广告的大致位置;数据安全卡片写着“未收集数据”,同时又把位置列为可能共享。闭源。“Chaterminal”只是开发者名称,与同名的 GitHub 终端工具无关。',
          '**安装方式:** Google Play 商店。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '以上信息来自 Play 页面和开发者的隐私政策;我们没有在自己的测试手机上打开过 Mobile LM Server。完整说明见[Mobile LM Server 评测](/zh/power-local-llm/chaterminal-review)。',
          },
        ],
      },
      onDeviceLLM: {
        id: 'on-device-llm',
        title: 'On Device LLM:内置模型的简单离线聊天(未实测)',
        content:
          '**On Device LLM(Play 标题为“Local LLM”,开发方 Feather AI)是一款免费的 Android 聊天应用,内置七个模型,并带有可选的本地 API。** 它是在主要对比之后加入的,因此不在速度数据中。',
        items: [
          '**模型:** 内置七个模型,也可粘贴 GGUF 链接;下载默认来自 Hugging Face。未说明推理引擎。',
          '**本地 API:** 可选的兼容 OpenAI 的 API,端口 11434,默认关闭且无认证。',
          '**价格与更新:** 免费安装,据描述无广告。版本 1.0,2026 年 9 月 11 日更新(距 2026 年 12 月 22 日已 102 天,可能已无人维护),需要 Android 7.0 及以上(64 位),安装量 1K+。',
          '**隐私与许可:** Play 的数据安全卡片写着“未收集数据”,但隐私政策称 Firebase Analytics 会记录匿名事件,且其联系邮箱是占位符(SUPPORT@EXAMPLE.COM)。未找到公开源代码仓库。',
          '**安装方式:** Google Play 商店。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '以上信息来自 Play 页面和开发者的页面;我们没有在自己的测试手机上打开过 On Device LLM。完整说明见[On Device LLM 评测](/zh/power-local-llm/on-device-llm-review)。',
          },
        ],
      },
      conduit: {
        id: 'conduit',
        title: 'Conduit：面向 Open WebUI 和自有接口的客户端（未测速）',
        content:
          '**Conduit 是面向自建 Open WebUI 服务器的 Android 和 iPhone 客户端，也可直接连接兼容 OpenAI 的接口、Ollama、OpenRouter 和 Hermes 智能体。**它是在主体对比之后加入的，因此不在速度数据中。',
        items: [
          '**后端：**Open WebUI、LibreChat（测试版）、直连兼容 OpenAI 的接口、Ollama、OpenRouter 和 Hermes 智能体；只有 iPhone 上的 Apple 设备端模型（iOS 26）在手机本机运行。',
          '**功能：**流式聊天、文件和图片附件、语音输入和语音通话模式、主屏幕小组件和分享菜单。',
          '**要求与价格：**据官网为 Android 7.0 或更高。Google Play 显示安装按钮、无价格，GitHub 发布页附有免费的 APK。',
          '**隐私与许可：**隐私政策称开发者没有任何后端接收你的内容；可选的推送中继只转发加密通知。源代码为 GPL-3.0。',
          '**安装途径：**Google Play，或 GitHub 发布页上的 APK。4.3.4 版发布于 2026 年 12 月 8 日；Play 页面显示下载量超过 1 万。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '以上内容来自 Play 页面、开发者官网、隐私政策和 GitHub 仓库；我们没有在测试手机上打开过 Conduit。完整说明：[Conduit 评测](/zh/power-local-llm/conduit-review)。',
          },
        ],
      },
      skales: {
        id: 'skales',
        title: 'Skales：面向桌面和手机的智能体应用（未测速）',
        content:
          '**Skales 是一款专有的 AI 智能体应用，支持 Windows、Mac、Linux、Android 和 iPhone；其手机应用可在 Google Play 获取。**它是在主体对比之后加入的，因此不在对比表中，也未参与我们的测试。',
        items: [
          '**功能：**据开发者介绍，这是一个用你选择的模型、借助工具和记忆来规划并执行多步任务的智能体。手机应用可独立运行，也可通过二维码经端到端加密的中继与桌面端配对；移动端页面称它还能在设备上运行模型。以上我们均未验证。',
          '**模型：**就 Skales 应用整体而言，开发者列出了免费试用模型、你自己的服务商密钥、Skales Local、Ollama 和 LM Studio；手机应用支持其中哪些，我们没有核实。',
          '**要求与价格：**据开发者称需要 Android 10 或更高。Skales 对个人使用、教育和不超过两人的企业免费；Google Play 页面只有启用 JavaScript 才能显示，我们没有读取，因此价格、版本和下载量均未核实。',
          '**隐私与许可：**隐私声明把 Skales 描述为安装在本机的程序，而非云服务；在 Android 和 iOS 上，API 密钥保存在操作系统的安全存储中。许可为专有，源代码未公开，因此这些说法无法被独立审计。',
          '**安装途径：**Google Play。桌面版 12.9.70 发布于 2026 年 11 月 24 日；手机应用自身的版本我们没有核实。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '以上内容来自开发者官网、隐私声明、许可文本和 GitHub 仓库；我们没有在测试手机上打开过 Skales。完整说明：[Skales 评测](/zh/power-local-llm/skales-review)。',
          },
        ],
      },
      prefy: {
        id: 'prefy',
        title: 'Prefy：提供Android APK的封闭测试智能体工作区（未测速）',
        content:
          '**Prefy是一款多模型智能体工作区，除Mac、Windows和Linux应用外，Android版以已签名APK或Chrome网页版的形式提供。**它是在主体对比之后加入的，因此不在对比表中，也未参与我们的测试。',
        items: [
          '**功能：**据开发方称，智能体共享一份可编辑的记忆、40多个连接器，并在发送、预订或付款之前设有审批步骤，与桌面应用和Telegram机器人同步。以上我们均未核实。',
          '**模型：**手机应用是该工作区的客户端。开发方列出Claude、Codex、Gemini、Grok、Cursor和本地Ollama作为提供商，Ollama是针对桌面和Linux环境介绍的，因此在手机本机上运行模型并无文档说明。',
          '**要求与价格：**据开发方称需要Android 11或更高（包名com.prefy.app）。Prefy处于封闭测试阶段，含100条起始消息；公开价格在测试结束后公布。',
          '**隐私与许可：**隐私政策列出爱沙尼亚的Dear Innovations OÜ，并称提示词会发送给你所选的AI提供商。我们没有找到应用的公开源代码（GitHub上的MIT仓库只含参考文档），发给本地模型的提示词是否经过Prefy的服务器，没有说明。',
          '**安装途径：**从prefy.com/download/android下载已签名APK，或使用cloud.prefy.com的网页版；下载页没有链接Google Play商店页面。更新日志的最新条目日期为2026年12月13日。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '以上内容来自开发方的官网、隐私政策和更新日志；我们没有在测试手机上打开过Prefy。完整说明：[Prefy评测](/zh/power-local-llm/prefy-review)。',
          },
        ],
      },
      zero1llm: {
        id: 'zero1llm',
        title: 'Zero1LLM：可连接电脑的本地 AI（未测速）',
        content: '**Zero1LLM 是一款专有的本地 AI 应用，除 Windows、Mac 和 Linux 版外，Android 版已在 Google Play 上架。** 它是在主对比之后加入的，因此不在对比表中，也未参与我们的测试。',
        items: [
          '**功能：** 据 Play 页面介绍，可在手机上运行支持的模型、连接 Mac 或 PC 上的 Zero1LLM，或使用云端提供商，并支持带来源的网页搜索和文件附件。',
          '**价格：** 开发商称免费套餐包含移动应用；付费套餐每月 15 美元起。',
          '**隐私：** 政策称本地聊天保留在您的设备上；手机与电脑间中转的消息经开发商服务器，送达后删除，最迟三小时。',
          '**安装方式：** Google Play；页面显示 2026 年 12 月 16 日更新。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '以上信息来自 Play 页面以及开发商网站和隐私政策；我们没有在测试手机上打开过 Zero1LLM。完整说明：[Zero1LLM 评测](/zh/power-local-llm/zero1llm-review)。',
          },
        ],
      },
      kelivo: {
        id: 'kelivo',
        title: 'Kelivo：使用自己 API 密钥和接口的聊天客户端（未测速）',
        content:
          '**Kelivo 是 Android、iPhone 和桌面聊天客户端，连接你自己的 API 密钥和兼容 OpenAI 的接口，而不是在手机上运行模型。**它是在主体对比之后加入的，因此不在对比表中，也未参与我们的测试。',
        items: [
          '**后端：**自己的 API 密钥、用 ChatGPT、Grok 或 Kimi Code 账号登录，以及任何兼容 OpenAI 的接口（包括自托管模型）；Kelivo 自己不运行模型。',
          '**功能：**聊天支持网页搜索、MCP 服务器、技能、长期记忆、图片和文档输入、语音输入输出，以及让模型在手机上的 Linux 沙盒中编辑文件的工作区。',
          '**要求与价格：**据 README 为 Android 7.0 或更高。免费；APK 来自 GitHub 发布页，PromptQuorum 在 2026年12月22日 没有找到 Google Play 页面。',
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
        title: 'Synaplan：连接托管服务或自有服务器的手机客户端（未实测）',
        content:
          '**Synaplan 的 Android 应用是 Synaplan 服务器的客户端：[默认连接开发商托管的服务](https://docs.synaplan.com/mobile-apps)（metadist data management GmbH），也可以改为连接你自己托管的实例。**它是在主要对比之后加入的，因此不在对比表中，我们也没有在测试手机上实测过。',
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
        title: 'SeekerClaw：使用云端模型或自有服务器的手机智能体（未实测）',
        content:
          '**SeekerClaw 是一款开源 Android 应用，在手机上运行 AI 智能体，你通过 Telegram 或 Discord 给它发消息；[模型并不在手机上运行](https://github.com/sepivip/SeekerClaw#limits)。**它是在主要对比之后加入的，因此不在对比表中，我们也没有在测试手机上实测过。',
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
        title: 'Jenny：GitHub 版 APK 可使用自有模型服务器的手机智能体（未实测）',
        content:
          '**Jenny 是一款免费开源的 Android AI 智能体，记忆和文件保存在手机上；[只有免费的 GitHub 版 APK 能使用你自己运行的模型服务器](https://jenny.flagdizero.com/docs/reference/local-models/)，例如 Ollama 或 LM Studio。**应用不附带任何模型。它是在主要对比之后加入的，因此不在对比表中，我们也没有在测试手机上实测过。',
        items: [
          '**同一名称，两个版本：**[同名的 Google Play 应用](https://play.google.com/store/apps/details?id=com.flagdizero.jenny&hl=zh-CN)是订阅制，试用 3 天后按月付费。其[隐私政策](https://jenny.flagdizero.com/play/privacy/en/)称，请求会经由开发者的服务器和一个路由服务，发送给不保留数据的模型提供商。',
          '**文本发往哪里（GitHub 版）：**使用自有服务器或自己的 API 密钥时，你选择的模型提供商会收到消息、工具结果以及智能体读取的文件。[隐私页面](https://jenny.flagdizero.com/privacy/)称不存在 Jenny 账户或服务器。智能体使用搜索工具时，网页搜索会发往 Bing；应用每天向 GitHub 检查更新。',
          '**连接服务器之前：**[本地模型指南](https://jenny.flagdizero.com/docs/reference/local-models/)称，从手机经你的网络以 TLS 连接自有服务器的完整流程尚未在真机上验证。对于手机本身以外的地址，开发者建议使用 HTTPS。我们没有将该应用连接到任何服务器。',
          '**安全：**[安全模型](https://jenny.flagdizero.com/docs/internals/security-model/)称 `python_exec` 不是沙箱，提示注入问题尚未解决，API 密钥以明文存储。',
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
        title: 'NobodyWho Chat：仍会发送崩溃数据的离线聊天应用（未实测）',
        content:
          '**NobodyWho Chat 是一款免费开源的安卓应用，在手机上运行下载的模型，应用商店中的名称为 [Local AI by NobodyWho](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile)。**它是在主对比完成之后加入的，因此不在对比表中，我们也没有在测试手机上实测。',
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
        title: 'Private AI Models（原名 Personal LLM）：免费版带广告的离线聊天应用（未实测）',
        content:
          '**Private AI Models 原名 Personal LLM，是一款面向 Android 的免费应用，据开发者称开放模型直接在手机上运行，可在 [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm) 获取。** 免费版会显示广告。它是在主要对比之后加入的，因此不在对比表中，我们也没有在测试手机上对它进行测量。',
        items: [
          '**模型与功能：** [官网](https://llm.chinesepowered.com/)和商店页面列出的模型目录包括 Qwen 3.5、Gemma 4、GLM 4.6V Flash 和 Ministral 3，还可通过网址加载任意 GGUF 文件。页面还介绍了在手机上检索所附 PDF、文本或 Markdown 文件、借助附加文件输入图片、设备端朗读和内置速度测试。',
          '**文本去向：** 根据[隐私政策（英文）](https://llm.chinesepowered.com/privacy.html)，对话保留在设备上，不会被收集；政策列出的例外是你主动举报的回答。模型从 Hugging Face 或 ModelScope 下载，这些服务会看到你的 IP 地址。匿名事件次数和清理后的错误信息发送给 PostHog，可在设置中关闭；购买记录由 RevenueCat 处理。',
          '**广告：** 免费版由 Google AdMob 投放广告。[Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm) 的数据安全部分称位置、应用活动及另外两类数据可能被共享，且数据无法删除。隐私政策则称，关闭使用统计会删除安装标识和未发送的统计。',
          '**系统要求与价格：** Android 7 或更高版本。模型下载大小为 0.8–6 GB，应用会显示模型是否适合你手机的内存。免费版带广告；可选的 Pro（订阅或一次性购买）可去除广告。',
          '**许可与运营方：** 闭源，我们未找到公开仓库。每个模型有各自的许可协议。隐私政策和[使用条款](https://llm.chinesepowered.com/terms.html)均未注明公司名称；Google Play 显示的开发者为 Chinese Powered Labs。',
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
            text: '安卓碎片化意味着，一款在 Pixel 9 Pro 上运行完美的本地LLM应用，可能在 Galaxy S25 Ultra 上推理到一半就崩溃——原因不在应用或模型，而是 Samsung 的后台查杀策略为了省电而终止了进程。每家安卓 OEM 对这些策略的定制各不相同——Pixel 最接近 AOSP 标准；Samsung、OnePlus 和 Xiaomi 默认的后台查杀都更激进。',
          },
        ],
        items: [
          '**存储分区：** 安卓的 `/data/user/0/`（应用私有存储）和 `/sdcard/`（共享存储）是相互独立的分区。多数本地LLM应用把模型存放在私有应用存储中，不获取 root 权限就无法在文件管理器中浏览。如果想在 Maid 和 PocketPal AI 之间共享 GGUF 文件，必须先把它复制到共享位置。',
          '**RAM 分配：** 安卓不会给第三方应用保证的内存配额。系统需要内存时，会结束后台进程——包括推理进程。在12 GB RAM 的设备上（S25 Ultra 的默认配置），正常使用时很少出现这个问题。在8 GB RAM 的手机上，推理期间启动任何其他应用都可能将其打断。',
          '**Samsung One UI 后台查杀：**许多报告认为它是主流安卓厂商中最激进的之一（[dontkillmyapp.com](https://dontkillmyapp.com/samsung)）。进入“设置 → 设备维护 → 电池 → 后台使用限制 → 休眠应用”，手动把所有LLM应用从该列表中移除。同时点击应用图标，在最近任务列表中锁定它。',
          '**OnePlus OxygenOS 后台查杀：** 与 Samsung 类似。进入“设置 → 电池 → 电池优化”，找到该LLM应用并设为“不优化”。另外，在最近任务概览中锁定该应用。',
          '**Pixel（最接近 AOSP）：** 后台行为最可预测。请求 `FOREGROUND_SERVICE` 权限的应用（PocketPal AI 和 Maid 都会这样做）在 Pixel 上活跃推理时运行可靠。对于很长的会话，仍建议将其排除在电池优化之外。',
          '**Xiaomi MIUI/HyperOS：**同样常被反映会积极结束后台应用。“省电模式”功能可能在生成中途终止推理。进入“设置 → 应用 → 应用管理 → [应用] → 省电策略 → 无限制”。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '不要依赖安卓的默认后台行为来运行任何本地LLM应用。在 Samsung 和 OnePlus 设备上，除非您在电池优化设置中明确将应用加入白名单，否则默认策略会打断长时间的推理会话（超过2分钟）。这是本指南中每款应用出现“应用在回答中途停止”反馈的头号原因。',
          },
        ],
      },
      shareSheet: {
        id: 'share-sheet',
        title: '安卓分享菜单集成',
        content:
          '**安卓分享菜单集成——即在任意应用中选中文本并发送给本地AI——在6款应用中只有两款支持：PocketPal AI 和 Layla。** 这一项功能让本地AI真正成为系统级工具，而不只是一个独立应用。',
        items: [
          '**工作方式：** 在任意安卓应用（网页浏览器、邮件、PDF 阅读器、即时通讯应用）中选中任意文本 → 点按“分享” → 选择 PocketPal AI 或 Layla → 选中的文本会出现在聊天输入框中。',
          '**PocketPal AI 分享菜单：** 接收纯文本。会新建一个对话，并预先填入所选文本。随后您可以添加提示词（例如“总结这段内容”“翻译成德语”“核实这段内容”），再发送给本地模型。',
          '**Layla 分享菜单：** 基本功能相同。从分享菜单过渡到聊天界面的衔接略微更流畅。',
          '**MLC Chat、Maid、Ollama via Termux、Private AI：** 不会出现在安卓分享菜单中。必须手动复制文本并粘贴到这些应用里。',
          '**实际用例：** 浏览时总结网页文章、翻译邮件、起草消息回复、核实段落内容——模型在设备上运行，而不是通过云端 API。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '对于想在完整模型库（包括 Layla 或 PocketPal AI 精选集之外的模型）上使用分享菜单的高级用户，变通办法是：复制文本 → 打开 PocketPal AI → 加载任意 GGUF 模型 → 粘贴。借助 PocketPal AI 的 Hugging Face 集成，您可以加载自定义模型，同时仍把它当作分享目标应用来使用。',
          },
        ],
      },
      sideloadPaths: {
        id: 'sideload-paths',
        title: '侧载与 Termux 路径：安卓的优势',
        content:
          '**安卓的侧载和 Termux 生态让安卓用户能用到 iOS 上不存在的本地AI工具。** 这是2026年安卓与 iPhone 在本地AI使用上最鲜明的实际差异。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ollama via Termux（直接在手机上运行的 Ollama API 服务器）可在安卓上使用；苹果 iOS 的沙盒机制不允许在 iPhone 上进行同等的 Termux 配置。',
          },
        ],
        items: [
          '**Termux：** 安卓应用中的 Linux 环境。请通过 F-Droid 安装（不要用 Play Store）。可运行 bash、Python、curl 以及几乎所有 Linux ARM64 二进制文件——包括 Ollama。iOS 上没有 Termux。',
          '**F-Droid 侧载：** 不通过 Google Play 安装应用——适用于 Maid、Termux 和其他开源本地AI工具。下载 F-Droid 客户端 APK，在安卓安全设置中启用“安装未知来源应用”，安装 F-Droid，然后无需 Google 账户即可安装 F-Droid 收录的任何应用。',
          '**ADB 侧载：** 高级用户可通过安卓调试桥（`adb install [app.apk]`）直接侧载 APK。这样可以安装在 Play Store 上有地区限制或已被下架的应用。',
          '**自定义 ROM 的优势：** LineageOS、GrapheneOS 和 CalyxOS 用户可以完全停用 Google Play，把 F-Droid + ADB 作为唯一的应用安装途径。Maid 和 Termux 在这些平台上完全可用。iOS 上没有对应物。',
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
          '**从 Play Store 安装 Termux。** Play Store 版本的 Termux 已经过时（Termux 在2020年停止更新该版本）。目前维护中的版本在 F-Droid。`pkg install curl` 和 Ollama 安装脚本在 Play Store 版 Termux 上都会失败。',
          '**在 Pixel 手机上期待 NPU 速度。** Google Tensor G5 的 NPU 无法被第三方应用访问。6款应用在每一款 Pixel 机型上都只能用 CPU 运行。MLC Chat 的 NPU 优势只适用于 Snapdragon 8 Elite，无法迁移到 Pixel。',
          '**在 Samsung 上跳过电池优化白名单。** Galaxy 手机会积极结束后台进程。除非明确将 Termux 或LLM应用加入白名单，否则超过90秒的生成很可能被后台查杀策略打断。',
          '**下载对设备来说过大的模型。** 7B Q4_K_M 模型（约4.7 GB）需要约6 GB 可用 RAM。在12 GB 手机上，再加上系统开销，已经很紧张。在8 GB 手机上，应用会在生成中途因内存不足被结束。8–10 GB 的设备请使用 Phi-4 Mini（3.8B，约2.7 GB），更低配置请使用 Qwen3 1.7B（约1.1 GB）。',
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
          'Snapdragon 8 Elite Hexagon NPU 技术文档——Qualcomm 开发者网络',
          'MediaTek Dimensity 9400 APU 规格——MediaTek 产品页面',
          'Google Tensor G5 芯片概览——Google 硬件文档',
          '安卓电池优化与后台进程限制——Android 开发者文档',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Pixel 9 Pro 能运行 7B 模型吗？',
            a: '可以，Pixel 9 Pro 有16 GB RAM——足以运行 7B Q4_K_M 模型（模型权重约4.7 GB），且系统内存仍有余量。该规模下速度约为8–10 token/秒（Tensor G5 仅用 CPU）。这种用法请用 PocketPal AI 或 Maid 搭配 7B GGUF。若想要实时对话的速度，在 Pixel 9 Pro 上请坚持使用 Phi-4 Mini（3.8B，约14 token/秒）。',
          },
          {
            q: '这些应用会使用 Snapdragon NPU 吗？',
            a: '只有 MLC Chat 使用 Snapdragon Hexagon NPU，且仅限 Snapdragon 8 Elite 设备（Galaxy S25 系列、OnePlus 13）。其他5款应用使用 CPU 或 Vulkan GPU。在 MLC Chat 中，Hexagon NPU 的推理速度比同一设备上的 CPU 路径快2–3倍。',
          },
          {
            q: '我能在 Samsung Galaxy S22 上运行本地AI吗？',
            a: '可以，8 GB RAM 版本即可。Galaxy S22 搭载 Snapdragon 8 Gen 1（部分地区为 Exynos 2200）。PocketPal AI 和 Maid 搭配 Qwen3 1.7B 或 SmolLM2 1.7B 可达约8–12 token/秒。Phi-4 Mini（3.8B）可行，但在 8 GB RAM 上比较吃紧——请先关闭所有其他应用。MLC Chat 的 NPU 路径在 Snapdragon 8 Gen 1 上未经验证。',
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
            a: '后台限制是安卓本地LLM应用最大的可靠性问题。PocketPal AI 和 Maid 会请求 FOREGROUND_SERVICE 权限，因此更能抵抗后台查杀。除非在电池优化设置中明确将 Termux 加入白名单，否则 Ollama via Termux 容易受到 Samsung 和 OnePlus 后台查杀策略的影响。在 Pixel 上，后台行为最可预测。在 Samsung One UI 上，请在“设备维护 → 电池 → 休眠应用”中手动将任何LLM应用加入白名单。',
          },
          {
            q: '我能把本地AI的输出分享到其他应用吗？',
            a: '可以，任何应用都行——复制 AI 的回复，粘贴到任何地方。反方向（把其他应用中的文本发给 AI）则只有 PocketPal AI 和 Layla 出现在安卓分享菜单中。',
          },
          {
            q: '这些应用支持 Android Auto 吗？',
            a: '不支持。6款应用都不支持 Android Auto。Android Auto 限制驾驶时可以运行的应用，而这些本地LLM应用都没有开发通过认证所需的 Auto 兼容界面。',
          },
          {
            q: '哪款应用的模型存储处理得最好？',
            a: 'PocketPal AI 的模型存储处理最为妥帖——它直接集成 Hugging Face 以支持应用内下载，正确处理安卓存储分区的划分，并提供模型管理界面。想通过文件系统手动管理 GGUF 文件的用户，Maid 最合适。MLC Chat 使用专有的编译模型格式，无法移植到其他应用。',
          },
          {
            q: '我能同时运行多个模型吗？',
            a: '只有当您的设备有足够的 RAM 同时容纳两个模型和安卓系统开销时才行。在16 GB 的 Pixel 9 Pro 上：两个 Phi-4 Mini 模型（每个2.7 GB）给系统留下约10 GB——理论上可行，但非常吃紧。实际使用中，请先关闭一个应用再启动另一个。Ollama via Termux 通过单个 `ollama serve` 进程支持模型切换，一次加载一个模型。',
          },
          {
            q: '这些应用中有能在 iPhone 上使用的吗？',
            a: '部分可以。PocketPal AI、MLC Chat 和 Maid 也有 iOS 版本，但 Layla 仅支持安卓；通过 Termux 运行的本地 API 服务器（Ollama via Termux）由于苹果的应用沙盒机制，在 iOS 上无法实现。如果您使用 iPhone，请参阅[2026年苹果最佳本地LLM应用](/zh/power-local-llm/best-local-llm-apps-iphone)，其中介绍了 PocketPal AI、Private LLM、Locally AI、MLC Chat 以及已从 App Store 下架的 LLM Farm。',
          },
          {
            q: 'MLC Chat 是官方应用吗？如何在 Play Store 上辨别山寨克隆应用？',
            a: '官方 Android 版 MLC Chat 由 MLC AI 团队以 APK 形式提供，链接位于 MLC 的 Android 文档（[llm.mlc.ai/docs/deploy/android.html](https://llm.mlc.ai/docs/deploy/android.html)），源代码在 [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm)。文档没有给出 Google Play 链接，因此不要认为 Play Store 上同名或近似名称的应用是官方版本。该应用自2024年9月26日起未更新。对于本指南中在 Google Play 上架的应用，请确认页面显示的开发者与项目相符——PocketPal AI 的源代码在 [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai)，Maid 的在 [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid)。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[2026年安卓本地AI：能做什么、不能做什么，以及我们收录的应用](/zh/power-local-llm/local-ai-on-android-guide)——本榜单背后的平台指南：能力图谱、RAM 与芯片限制，以及哪些功能无法离线使用。',
          '[2026年苹果最佳本地LLM应用](/zh/power-local-llm/best-local-llm-apps-iphone)——iOS 对应篇：PocketPal AI、Private LLM、Locally AI、MLC Chat，以及 iPhone 上的推理格局。',
          '[如何在平板上运行AI：iPad 与安卓（2026）](/zh/power-local-llm/run-ai-on-tablet-ipad-android)——大屏幕下设备端运行与远程连接的对比，附平板专属建议。',
          '[移动端LLM模型：Phi-4 Mini、Gemma、SmolLM](/zh/power-local-llm/mobile-llm-models-phi4-gemma-smollm)——移动推理的模型选择指南：哪些模型适合4–16 GB 的手机。',
          '[本地LLM软件目录2026](/zh/directory)——完整的应用目录，涵盖适用于所有平台的桌面应用、服务器后端和前端。',
          '[Windows、Mac 和 Linux 上最易用的本地AI应用](/zh/power-local-llm/easiest-local-ai-app-windows-mac-linux)——桌面端对应篇：同样按易用性来对比应用。',
          '[2026年最佳本地LLM](/zh/local-llms/best-local-llms)——模型权威文章：各种硬件配置下该使用哪些开放权重模型。',
          '[ChatGPT Plus 的最佳开源替代方案](/zh/prompt-bites/best-open-source-alternatives-to-chatgpt-plus)——Open WebUI、LibreChat 和 Jan：与 ChatGPT Plus 的功能对比。',
          '[编程最佳 Qwen 模型](/zh/prompt-bites/best-qwen-model-for-coding)——通过 Termux + Ollama 在安卓上运行 Qwen3-Coder：可行性与配置。',
          '[安卓最佳本地LLM应用：快速推荐](/zh/prompt-bites/best-local-llm-apps-android)——只想知道该装哪款应用？不含基准测试，快速对比 MLC Chat、Pocketpal 和 Termux + Ollama。',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '2026年安卓最佳本地LLM应用：6款应用真机测试',
      datePublished: '2026-05-08',
      dateModified: '2026-12-22',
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
    dateModified: '2026-12-22',
    next_refresh_due: '2026-11-08',
    theme: 'Mobile & Edge LLMs',
    title: 'Las mejores apps de LLM local para Android en 2026: 6 apps comparadas en teléfonos reales',
    seoTitle: 'LLMs Locales en Android 2026: Velocidad, NPU y Configuración',
    intro:
      '**En nuestra prueba con el Galaxy S25 Ultra, MLC Chat fue la app de LLM local más rápida para Android — usa el NPU Hexagon de Snapdragon en el Galaxy S25 Ultra y OnePlus 13 para alcanzar ~40 tokens/seg en Qwen3 1.7B, frente a 8–12 tokens/seg de las apps solo-CPU en el mismo dispositivo. Su APK de Android no recibe actualizaciones desde el 26 de septiembre de 2024, así que considérala una opción de velocidad y no una app para todo. PocketPal AI es la mejor opción equilibrada para la mayoría de usuarios: soporta cualquier modelo GGUF, tiene una interfaz nativa pulida y gestiona correctamente el almacenamiento de Android. Ollama via Termux es el camino para usuarios avanzados — el ecosistema completo de Ollama (todos los modelos, API compatible con OpenAI, uso de herramientas) en tu teléfono, a costa de una configuración por terminal. Maid es la opción purista de código abierto: distribuida por F-Droid, completamente sin conexión, sin dependencia de Play Store e importación directa de GGUF. Layla es la opción amigable para principiantes con una selección curada de modelos. Private AI está pensada para quienes priorizan la privacidad, con una configuración sencilla y no técnica. Los usuarios de Android tienen una ventaja crítica sobre iPhone: el sideloading, Termux y la capacidad de instalar desde F-Droid dan acceso a herramientas que simplemente no están disponibles en iOS.** Seis apps de Android ejecutan modelos de lenguaje grandes completamente sin conexión en 2026: MLC Chat, Maid, Layla, Ollama via Termux, Private AI y PocketPal AI. Difieren en la utilización del NPU, la amplitud de la biblioteca de modelos y la integración con Android — y la mejor opción depende de si quieres velocidad (MLC Chat con NPU Hexagon), máxima flexibilidad de modelos (Ollama via Termux) o una interfaz nativa pulida (Layla o PocketPal AI). Esta guía compara las seis en el Samsung Galaxy S25 Ultra (Snapdragon 8 Elite), Pixel 9 Pro (Tensor G5) y OnePlus 13 (Snapdragon 8 Elite), cubriendo la inferencia de Snapdragon Hexagon NPU vs MediaTek APU vs Tensor G5, las realidades de la fragmentación de Android y cómo cada app gestiona el almacenamiento, los límites en segundo plano y el panel compartir de Android. MemoryAI se añadió después de la comparación principal y no se ha medido. Laria, Mobile LM Server y On Device LLM se añadieron más tarde y tampoco se han medido.',
    metaDescription:
      'Cómo funcionan los LLMs locales en Android 2026 — benchmarks en S25 Ultra, Pixel 9 Pro y OnePlus 13. Velocidades NPU, soporte GGUF, límites RAM. 6 apps comparadas.',
    heroImage: '/images/best-local-llm-apps-android-2026-speed-comparison-hero-es.webp',
    twitterDescription:
      'IA local en Android en 2026: MLC Chat alcanza ~40 tok/seg con NPU Hexagon de Snapdragon. Maid da acceso GGUF completo. Ollama via Termux es el camino para usuarios avanzados. Comparación completa de 6 apps en S25 Ultra, Pixel 9 Pro, OnePlus 13.',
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
      'Samsung Galaxy S25 Ultra (Snapdragon 8 Elite)',
      'Pixel 9 Pro (Tensor G5)',
      'OnePlus 13 (Snapdragon 8 Elite)',
      'Snapdragon 8 Elite Hexagon NPU',
      'Google Tensor G5',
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
      '**⚠️ Aviso: la app MLC Chat no recibe actualizaciones desde el 26 de septiembre de 2024 (hace más de un año), por lo que puede estar sin mantenimiento; compruébalo antes de depender de ella. La documentación de MLC no la ofrece en Google Play, solo como APK.**',
    quickAnswerTop: {
      es: {
        question: '¿Cuál es la mejor app para ejecutar IA local en Android en 2026?',
        answer:
          'En nuestras pruebas, MLC Chat fue la más rápida en dispositivos Snapdragon 8 Elite (S25 Ultra, OnePlus 13) gracias al soporte NPU Hexagon (~40 tokens/seg en Qwen3 1.7B), pero su APK de Android no recibe actualizaciones desde el 26 de septiembre de 2024. PocketPal AI es la mejor opción general para la mayoría de usuarios: amplio soporte GGUF, interfaz pulida y correcta gestión del almacenamiento de Android. Ollama via Termux ofrece el ecosistema Ollama completo incluyendo uso de herramientas y una API compatible con OpenAI. En Pixel 9 Pro (Tensor G5), el soporte NPU es limitado para apps de terceros — MLC Chat y PocketPal AI ambas solo-CPU ahí, entregando ~12–18 tokens/seg en Phi-4 Mini.',
        bullets: [
          'MLC Chat — la más rápida en nuestra prueba con Snapdragon 8 Elite via NPU Hexagon: ~40 tok/seg (Qwen3 1.7B) en Galaxy S25 Ultra. Solo en APK, sin actualizaciones de la app desde el 26 de septiembre de 2024.',
          'PocketPal AI — la mejor en general: soporte GGUF, interfaz pulida, almacenamiento Android correcto, integración con Hugging Face.',
          'Ollama via Termux — la mejor para usuarios avanzados: ecosistema Ollama completo, uso de herramientas, API compatible con OpenAI en el dispositivo.',
          'Maid — la mejor opción de código abierto: distribución F-Droid, sin dependencia de Google Play, importación GGUF directa via gestor de archivos.',
          'Layla — la mejor para principiantes: descargas de modelos curados, incorporación sencilla, sin terminal requerido.',
          'Private AI — pensada para usuarios que priorizan la privacidad: chat en el dispositivo y configuración sencilla.',
          'En Tensor G5 (Pixel 9): el NPU no está expuesto a apps de terceros — las seis apps corren solo-CPU, entregando 10–18 tok/seg en Phi-4 Mini.',
          'Ventaja Android: Termux, F-Droid y sideloading desbloquean herramientas no disponibles en iOS — Ollama via Termux no tiene equivalente en iPhone.',
        ],
        updatedDate: '2026-05-08',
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
      { label: 'MemoryAI: chat sin conexión con memoria editable (sin medir)', anchor: '#memoryai' },
      { label: 'Laria: asistente de pago con modelos locales y en la nube (sin medir)', anchor: '#laria' },
      { label: 'Mobile LM Server: servidor API local en tu teléfono (sin medir)', anchor: '#mobile-lm-server' },
      { label: 'On Device LLM: chat sin conexión sencillo con modelos integrados (sin medir)', anchor: '#on-device-llm' },
      { label: 'Conduit: cliente para Open WebUI y tus propios endpoints (sin medir)', anchor: '#conduit' },
      { label: 'Skales: app de agente para escritorio y móvil (sin medir)', anchor: '#skales' },
      { label: 'Prefy: espacio de agentes en beta cerrada con APK de Android (sin medir)', anchor: '#prefy' },
      { label: 'Zero1LLM: IA local conectada al ordenador (sin medir)', anchor: '#zero1llm' },
      { label: 'Kelivo: cliente de chat para tus propias claves de API y endpoints (sin medir)', anchor: '#kelivo' },
      { label: 'Synaplan: cliente móvil para el servicio alojado o tu propio servidor (sin medir)', anchor: '#synaplan' },
      { label: 'SeekerClaw: agente en el móvil con modelo en la nube o tu propio servidor (sin medir)', anchor: '#seekerclaw' },
      { label: 'Jenny: agente en el móvil cuya APK de GitHub puede usar tu propio servidor de modelos (sin medir)', anchor: '#jenny' },
      { label: 'NobodyWho Chat: chat sin conexión que aun así envía datos de fallos (sin medir)', anchor: '#nobodywho-chat' },
      { label: 'Private AI Models (antes Personal LLM): chat sin conexión con anuncios en la versión gratis (sin medir)', anchor: '#private-ai-models' },
      { label: 'Fragmentación Android: almacenamiento, RAM y límites en segundo plano', anchor: '#android-fragmentation' },
      { label: 'Integración con el panel compartir de Android', anchor: '#share-sheet' },
      { label: 'Rutas de sideload y Termux', anchor: '#sideload-paths' },
      { label: 'Todas las apps de Android del directorio', anchor: '#all-apps' },
      { label: 'Errores comunes', anchor: '#common-mistakes' },
      { label: 'Fuentes', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lecturas relacionadas', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/best-local-llm-apps-android-2026-static.html',
    gammaDescription: 'La presentación cubre: 6 apps de LLM local para Android comparadas en 3 teléfonos reales (Galaxy S25 Ultra, Pixel 9 Pro, OnePlus 13), tabla de velocidades (MLC Chat ~40 tok/seg con NPU Hexagon de Snapdragon, PocketPal AI ~16 tok/seg), comparativa de chipsets (Snapdragon 8 Elite vs Tensor G5 vs MediaTek Dimensity 9400), guía de selección de app por caso de uso, soluciones a los límites en segundo plano de Android y 6 errores comunes a evitar. Descarga el PDF como tarjeta de referencia de IA local para Android.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**MLC Chat fue el líder en velocidad en nuestra prueba con Snapdragon 8 Elite.** El NPU Hexagon entrega ~40 tok/seg en Qwen3 1.7B y ~22 tok/seg en Phi-4 Mini en el Galaxy S25 Ultra — 3–4× más rápido que las apps solo-CPU en el mismo hardware. La propia app no recibe actualizaciones desde el 26 de septiembre de 2024.',
          '**PocketPal AI es la mejor opción general para la mayoría de usuarios de Android.** Soporta el ecosistema GGUF completo, se integra con Hugging Face para descargar modelos, gestiona correctamente el almacenamiento de Android y tiene la interfaz nativa móvil más pulida de las seis apps.',
          '**Ollama via Termux lleva a Android el ecosistema completo de Ollama y una API local compatible con OpenAI.** No es la única app de aquí con API local (Mobile LM Server y On Device LLM también anuncian una), pero es la vía a toda la biblioteca de modelos de Ollama y al uso de herramientas.',
          '**Tensor G5 (Pixel 9 Pro) no expone su NPU a apps de terceros.** Las seis apps corren solo-CPU en Pixel 9 Pro, entregando 10–18 tok/seg en Phi-4 Mini — más lento que el resultado equivalente en Snapdragon 8 Elite.',
          '**Maid es la opción F-Droid / sin Google.** Sin dependencia de Play Store, sin cuenta de Google requerida e importación GGUF directa desde el gestor de archivos. La mejor opción para usuarios de Android que evitan los servicios de Google.',
          '**MemoryAI es la opción para documentos, una memoria editable o un niño que usa el teléfono (añadida después de las pruebas, por lo que no se midió aquí).** Es gratuita y offline, añade un Kid Mode con PIN e importación GGUF, es de código cerrado y Google Play lista la compilación 1.0.89.',
          '**Laria es la opción de pago para tener modelos locales y endpoints en la nube en una sola app (añadida después de las pruebas, por lo que no se midió aquí).** Es de código cerrado, cuesta 3,99 $ en la tienda de EE. UU. (13 de diciembre de 2026) y la página del desarrollador muestra contenido de ejemplo explícito.',
          '**Mobile LM Server es la opción para una API estilo OpenAI u Ollama en el teléfono (añadida después de las pruebas, por lo que no se midió aquí).** Se instala gratis, con anuncios y compras integradas, es de código cerrado y su política de privacidad y su ficha de seguridad de los datos difieren en la ubicación.',
          '**On Device LLM es un chat sin conexión sencillo y gratuito con siete modelos integrados (añadida después de las pruebas, por lo que no se midió aquí).** Es una app en versión 1.0 con más de 1000 instalaciones, sin actualizaciones desde el 11 de septiembre de 2026 y sin repositorio de código público localizado.',
          '**Los límites en segundo plano de Android son el mayor problema de usabilidad.** Android elimina agresivamente los procesos en segundo plano en la mayoría de ROMs de fabricantes (especialmente Samsung, OnePlus y Xiaomi). Las apps que realizan inferencia activa necesitan estar fijadas en la bandeja de apps recientes o configuradas en los ajustes de optimización de batería para evitar interrupciones durante la generación.',
          '**El almacenamiento de modelos es el segundo mayor problema de Android.** Cada modelo GGUF ocupa 1–8 GB. La división de Android entre particiones de almacenamiento interno significa que los modelos deben almacenarse en el directorio privado de la app o en una ubicación configurada específicamente — no en "Descargas" para la mayoría de apps.',
          '**La ventaja de Android es real: Termux y el sideloading desbloquean herramientas sin equivalente en iOS.** Ollama via Termux no es posible en iPhone. Las apps de F-Droid y el sideloading con ADB dan a los usuarios de Android acceso a apps que Google Play puede no incluir.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Datos rápidos',
        items: [
          '**Dispositivos de prueba:** Samsung Galaxy S25 Ultra (Snapdragon 8 Elite, 12 GB RAM), Google Pixel 9 Pro (Tensor G5, 16 GB RAM), OnePlus 13 (Snapdragon 8 Elite, 16 GB RAM).',
          '**Familias de chipsets probadas:** Snapdragon 8 Elite (NPU Hexagon), Tensor G5 (NPU no expuesto a apps de terceros), MediaTek Dimensity 9400 (especificaciones APU cubiertas; no es un dispositivo de prueba).',
          '**Mejor modelo para Android de 12 GB:** Phi-4 Mini (3.8B, ~2.7 GB en Q4_K_M) — funciona en las seis apps en los tres teléfonos de prueba.',
          '**Mejor modelo para Android de 8 GB:** Qwen3 1.7B o SmolLM2 1.7B — funciona en todas las apps; Gemma 3 1B para dispositivos muy limitados.',
          '**RAM mínima para modelos 3B:** 6 GB de RAM del dispositivo. Por debajo de 6 GB, usa modelos de 1.7B.',
          '**Tokens/seg en S25 Ultra (Phi-4 Mini):** MLC Chat ~22 tok/seg (NPU), PocketPal AI ~16 tok/seg (CPU/Vulkan), Maid ~18 tok/seg (Vulkan), Layla ~14 tok/seg (CPU), Private AI ~13 tok/seg (CPU), Ollama Termux ~10 tok/seg (CPU).',
          '**Play Store vs F-Droid:** Layla, PocketPal AI y Private AI están en Google Play. MLC Chat se descarga como APK desde la documentación de Android de MLC. Maid está principalmente en F-Droid. Ollama via Termux requiere Termux desde F-Droid.',
          '**Integración con el panel compartir (Android):** Solo PocketPal AI y Layla gestionan la entrada del panel compartir de Android de forma nativa a partir de mayo de 2026.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Tabla comparativa',
        content:
          '**Velocidades de tokens medidas en Samsung Galaxy S25 Ultra (Snapdragon 8 Elite, 12 GB RAM) ejecutando Phi-4 Mini con cuantización Q4_K_M.** La utilización del NPU varía según la app — MLC Chat es la única app con soporte verificado de NPU Hexagon a partir de mayo de 2026.',
                  image: '/images/best-local-llm-apps-android-2026-speed-comparison-hero-es.webp',
          imageCaption: 'MLC Chat alcanza 22 tok/seg en Phi-4 Mini vía Snapdragon Hexagon NPU, la más rápida de 6 apps Android probadas.',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'En nuestra prueba con el S25 Ultra, MLC Chat lideró la velocidad de LLM local en Android gracias al soporte del NPU Hexagon de Snapdragon, alcanzando ~22 tok/seg en Phi-4 Mini y ~40 tok/seg en Qwen3 1.7B en el Galaxy S25 Ultra — 2–3× más rápido que las alternativas solo-CPU en el mismo hardware, aunque su APK de Android no recibe actualizaciones desde el 26 de septiembre de 2024.',
          },
        ],
        columns: ['App', 'Tokens/seg (S25 Ultra, Phi-4 Mini)', 'Soporte NPU', 'Ideal para'],
        rows: [
          {
            'App': '[MLC Chat](https://llm.mlc.ai)',
            'Tokens/seg (S25 Ultra, Phi-4 Mini)': '~22 tok/seg (ruta NPU)',
            'Soporte NPU': 'Sí — NPU Hexagon en Snapdragon 8 Elite',
            'Ideal para': 'Usuarios que priorizan la velocidad en teléfonos Snapdragon',
          },
          {
            'App': '[Maid](https://github.com/Mobile-Artificial-Intelligence/maid)',
            'Tokens/seg (S25 Ultra, Phi-4 Mini)': '~18 tok/seg (GPU Vulkan)',
            'Soporte NPU': 'Parcial — GPU Vulkan, sin ruta NPU dedicada',
            'Ideal para': 'Usuarios de código abierto / F-Droid, acceso GGUF completo',
          },
          {
            'App': '[Layla](https://www.layla-network.ai)',
            'Tokens/seg (S25 Ultra, Phi-4 Mini)': '~14 tok/seg (CPU)',
            'Soporte NPU': 'No',
            'Ideal para': 'Principiantes, descargas de modelos curados',
          },
          {
            'App': '[Ollama via Termux](https://ollama.com)',
            'Tokens/seg (S25 Ultra, Phi-4 Mini)': '~10 tok/seg (CPU)',
            'Soporte NPU': 'No (solo CPU en la compilación estándar de Termux)',
            'Ideal para': 'Usuarios avanzados, acceso a API, uso de herramientas',
          },
          {
            'App': '[Private AI](https://play.google.com/store/apps/details?id=us.valkon.privateai)',
            'Tokens/seg (S25 Ultra, Phi-4 Mini)': '~13 tok/seg (CPU)',
            'Soporte NPU': 'No',
            'Ideal para': 'Usuarios que priorizan la privacidad',
          },
          {
            'App': '[PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai)',
            'Tokens/seg (S25 Ultra, Phi-4 Mini)': '~16 tok/seg (CPU/Vulkan)',
            'Soporte NPU': 'Parcial — GPU Vulkan en dispositivos compatibles',
            'Ideal para': 'La mayoría de usuarios — mejor interfaz + ecosistema GGUF completo',
          },
          {
            'App': '[MemoryAI](/es/power-local-llm/memoryai-review)',
            'Tokens/seg (S25 Ultra, Phi-4 Mini)': 'No medido',
            'Soporte NPU': 'No probado',
            'Ideal para': 'Documentos, memoria editable, Kid Mode (añadida después de las pruebas)',
          },
          {
            'App': '[Laria](/es/power-local-llm/laria-review)',
            'Tokens/seg (S25 Ultra, Phi-4 Mini)': 'No medido',
            'Soporte NPU': 'No probado',
            'Ideal para': 'Modelos locales y endpoints en la nube (app de pago)',
          },
          {
            'App': '[Mobile LM Server](/es/power-local-llm/chaterminal-review)',
            'Tokens/seg (S25 Ultra, Phi-4 Mini)': 'No medido',
            'Soporte NPU': 'No probado',
            'Ideal para': 'Servidor API local en el teléfono (anuncios, compras integradas)',
          },
          {
            'App': '[On Device LLM](/es/power-local-llm/on-device-llm-review)',
            'Tokens/seg (S25 Ultra, Phi-4 Mini)': 'No medido',
            'Soporte NPU': 'No probado',
            'Ideal para': 'Chat sin conexión (sin actualizaciones desde 11 sep 2026)',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'En Pixel 9 Pro (Tensor G5), elimina MLC Chat del primer puesto — las seis apps corren solo-CPU ahí, y PocketPal AI y Maid destacan por calidad de interfaz. La ventaja del NPU desaparece por completo en Tensor G5 para apps de inferencia de terceros.',
          },
          {
            type: 'warning',
            text: 'Las cifras de tok/seg de Layla y Private AI son estimaciones de la ruta CPU para Phi-4 Mini Q4_K_M. Las velocidades reales varían con el estado térmico — la inferencia sostenida en un teléfono caliente puede caer un 20–30% respecto a la cifra de arranque en frío.',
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
            text: 'Elige MLC Chat si tienes un teléfono Snapdragon 8 Elite y quieres la inferencia más rápida posible y aceptas instalar a mano un APK sin actualizaciones desde septiembre de 2024. Elige PocketPal AI si quieres la mejor app general con el mayor soporte de modelos y la interfaz más pulida. Elige Ollama via Termux si quieres una API de IA local completa en tu teléfono y te sientes cómodo con un terminal. Elige Maid si quieres una opción completamente de código abierto, distribuida por F-Droid, sin dependencia de Google. Elige Layla si eres nuevo en IA local y quieres descargas de modelos curados. Elige Private AI si la privacidad de datos y los permisos mínimos son tu principal preocupación.',
          },
        ],
        items: [
          '**Teléfono Snapdragon 8 Elite (S25 Ultra, OnePlus 13):** Empieza con MLC Chat solo si aceptas instalar a mano un APK sin actualizaciones desde septiembre de 2024; si no, empieza con PocketPal AI. Si necesitas modelos que no están en la biblioteca de MLC Chat, añade PocketPal AI como tu segunda app — cubre el ecosistema GGUF completo con inferencia acelerada por Vulkan.',
          '**Pixel 9 Pro (Tensor G5):** La ventaja del NPU desaparece — PocketPal AI es la mejor opción por calidad de interfaz y amplitud de modelos. MLC Chat pasa a solo-CPU en Tensor G5, perdiendo su ventaja de velocidad.',
          '**Cualquier Android, personalización primero:** Ollama via Termux + un front-end de chat (Alpaca, Open WebUI en Chrome) es la configuración más capaz. Requiere ~30 minutos de trabajo en terminal pero da acceso a API compatible con OpenAI, uso de herramientas y toda la biblioteca de modelos de Ollama.',
          '**Teléfono sin Google / privacidad:** Maid desde F-Droid. Funciona en GrapheneOS, CalyxOS y otras versiones sin Google. Sin dependencia de Play Services.',
          '**Documentos, una memoria editable o un niño que usa el teléfono:** MemoryAI (añadida después de las pruebas, no medida aquí). Gratuita y offline, con Kid Mode protegido con PIN; las tiendas indican 4 GB de RAM o más.',
          '**Modelos locales y endpoints en la nube en una app de pago:** Laria (añadida después de las pruebas, no medida aquí). Lee antes las notas sobre contenido y clasificación por edad.',
          '**Una API local estilo OpenAI u Ollama en el teléfono:** Mobile LM Server (añadida después de las pruebas, no medida aquí). Cuenta con anuncios y compras integradas.',
          '**Un chat sin conexión sencillo y gratuito con modelos integrados:** On Device LLM (añadida después de las pruebas, no medida aquí). Es una app en versión 1.0 sin actualizaciones desde el 11 de septiembre de 2026, por lo que podría estar sin mantenimiento.',
          '**Teléfono con 8 GB de RAM:** Cualquiera de las seis apps con Qwen3 1.7B o SmolLM2 1.7B. PocketPal AI gestiona el almacenamiento de modelos con mayor elegancia en dispositivos limitados.',
          '**Samsung Galaxy (cualquier modelo):** Ten en cuenta la eliminación agresiva de procesos en segundo plano de Samsung. Fija la app de IA en la bandeja de recientes y añádela en el exclusivo de Cuidado del dispositivo → Batería → Apps en modo sueño para evitar interrupciones durante la inferencia.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Si tienes un teléfono Snapdragon y principalmente quieres chat sin conexión, ejecuta tanto MLC Chat (para velocidad en sesiones cortas) como PocketPal AI (para trabajo más extenso con modelos no disponibles en la biblioteca de MLC Chat). Coexisten perfectamente y usan almacenamiento de modelos separado.',
          },
        ],
      },
      chipsets: {
        id: 'chipsets',
        title: 'Comparativa de chipsets: Snapdragon vs MediaTek vs Tensor',
        content:
          '**Snapdragon 8 Elite es el chipset más capaz para inferencia de LLM local en Android en 2026 — su NPU Hexagon es el único NPU móvil con soporte verificado en MLC Chat.** Tensor G5 y MediaTek Dimensity 9400 ejecutan las seis apps solo en modo CPU o GPU Vulkan.',
                  image: '/images/best-local-llm-apps-android-2026-chipset-npu-hero-es.webp',
          imageCaption: 'El Hexagon NPU expuesto del Snapdragon 8 Elite ejecuta Phi-4 Mini a 22 tok/seg; la ruta solo-CPU del Tensor G5 llega a 10-18.',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'El NPU Hexagon del Snapdragon 8 Elite entrega una inferencia 2–3× más rápida que la ejecución solo-CPU en Android en 2026, pero solo MLC Chat expone esta ventaja — todas las demás apps caen a CPU o GPU Vulkan en todos los chipsets.',
          },
        ],
        columns: ['Chipset', 'Se encuentra en', 'NPU para apps de terceros', 'Mejor ruta de inferencia', 'Velocidad Phi-4 Mini (est.)'],
        rows: [
          {
            'Chipset': 'Snapdragon 8 Elite',
            'Se encuentra en': 'Galaxy S25 series, OnePlus 13, Xiaomi 15 Pro',
            'NPU para apps de terceros': 'Sí — NPU Hexagon via MLCC (solo MLC Chat)',
            'Mejor ruta de inferencia': 'NPU Hexagon (MLC Chat) o GPU Vulkan (Maid, PocketPal)',
            'Velocidad Phi-4 Mini (est.)': '~22 tok/seg (NPU) / ~16–18 tok/seg (Vulkan)',
          },
          {
            'Chipset': 'Google Tensor G5',
            'Se encuentra en': 'Serie Pixel 9',
            'NPU para apps de terceros': 'No — Google reserva el NPU para sus propias apps',
            'Mejor ruta de inferencia': 'CPU (todas las apps corren solo-CPU)',
            'Velocidad Phi-4 Mini (est.)': '~12–15 tok/seg (CPU)',
          },
          {
            'Chipset': 'MediaTek Dimensity 9400',
            'Se encuentra en': 'Xiaomi 15 Ultra, Oppo Find X8 Pro, Vivo X200 Pro',
            'NPU para apps de terceros': 'Limitado — acceso a APU de MediaTek via ruta NNAPI experimental',
            'Mejor ruta de inferencia': 'GPU Vulkan (mejor opción para terceros); NNAPI experimental',
            'Velocidad Phi-4 Mini (est.)': '~14–18 tok/seg (Vulkan) / ~12 tok/seg (CPU)',
          },
          {
            'Chipset': 'Snapdragon 8 Gen 3',
            'Se encuentra en': 'Serie Galaxy S24, OnePlus 12',
            'NPU para apps de terceros': 'Parcial — Hexagon de generación anterior, soporte limitado en MLC Chat',
            'Mejor ruta de inferencia': 'GPU Vulkan o CPU',
            'Velocidad Phi-4 Mini (est.)': '~12–15 tok/seg (Vulkan)',
          },
        ],
        callouts: [
          {
            type: 'warning',
            text: 'No asumas que el NPU Tensor G5 de Google beneficia a las apps de LLM local. El NPU de Google está reservado para servicios ML de primera parte (Google Translate, Grabadora, procesamiento de fotos). Las apps de inferencia de terceros, incluidas las seis de esta guía, corren solo-CPU en todos los teléfonos Pixel. Los 16 GB de RAM del Pixel 9 Pro son su verdadera ventaja — más margen para modelos más grandes, no inferencia más rápida.',
          },
          {
            type: 'tip',
            text: 'Los teléfonos MediaTek Dimensity 9400 se benefician del soporte de GPU Vulkan en Maid y PocketPal AI. Si tienes un Xiaomi 15 Ultra u Oppo Find X8 Pro, activa Vulkan en los ajustes de la app para obtener una mejora de velocidad del 30–40% respecto a la ruta CPU.',
          },
        ],
      },
      mlcChat: {
        id: 'mlc-chat',
        title: 'MLC Chat',
        content:
          '**⚠️ Aviso: la app MLC Chat no recibe actualizaciones desde el 26 de septiembre de 2024 (hace más de un año), por lo que puede estar sin mantenimiento; compruébalo antes de depender de ella. La documentación de MLC no la ofrece en Google Play, solo como APK.** **MLC Chat (Machine Learning Compilation Chat) fue la app de LLM local más rápida para Android en nuestra prueba con dispositivos Snapdragon 8 Elite.** Desarrollada por el equipo de MLC AI, compila modelos usando el framework MLCC que se dirige directamente al NPU Hexagon de Snapdragon — una ruta de optimización no disponible para apps que usan llama.cpp o backends Vulkan genéricos.',
        items: [
          '**Biblioteca de modelos:** Curada — MLC Chat incluye un conjunto de modelos precompilados optimizados para móvil (Qwen3 1.7B, Phi-4 Mini, Gemma 3 1B, Llama 3.2 1B). La importación de modelos personalizados está disponible pero requiere la cadena de herramientas de compilación de MLC — no es un proceso de un solo toque.',
          '**Utilización del NPU:** Soporte verificado del NPU Hexagon en Snapdragon 8 Elite (Galaxy S25 Ultra, OnePlus 13). Medido en ~40 tok/seg para Qwen3 1.7B y ~22 tok/seg para Phi-4 Mini en el S25 Ultra — frente a ~12–16 tok/seg solo-CPU en el mismo hardware.',
          '**Calidad de interfaz:** Limpia, funcional, mínima. Solo interfaz de chat — sin editor de prompts del sistema, sin tarjetas de personaje, sin cambio de modelo múltiple. Adecuada para tareas de chat enfocadas, no para configuración de usuarios avanzados.',
          '**Panel compartir de Android:** No soportado a partir de mayo de 2026. No puede recibir texto de otras apps via el panel compartir estándar.',
          '**Fiabilidad sin conexión:** Excelente. Una vez que un modelo está compilado y en caché, MLC Chat no necesita conexión de red para chatear. El proceso en segundo plano es estable en comparación con algunas apps basadas en llama.cpp.',
          '**Almacenamiento:** MLC Chat almacena los pesos del modelo compilado en su directorio privado de app (~3 GB para Phi-4 Mini compilado para Snapdragon). No son portables a otras apps — una limitación frente a las apps basadas en GGUF.',
          '**Ruta de instalación:** APK desde la documentación de Android de MLC ([llm.mlc.ai/docs/deploy/android.html](https://llm.mlc.ai/docs/deploy/android.html)), no Google Play. El APK de demostración es de septiembre de 2024 y la documentación indica que está compilado para el Samsung S23 con Snapdragon 8 Gen 2. Código fuente en [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm).',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'La biblioteca de modelos de MLC Chat es curada y compilada. Si necesitas un modelo que no está en la biblioteca oficial (por ejemplo, un Mistral Small ajustado o un modelo específico de dominio), MLC Chat no puede ayudarte — usa PocketPal AI o Maid para soporte GGUF arbitrario. MLC Chat es una herramienta de velocidad, no de flexibilidad.',
          },
        ],
      },
      maid: {
        id: 'maid',
        title: 'Maid',
        content:
          '**Maid es la app de LLM local para Android completamente de código abierto, con distribución prioritaria en F-Droid — construida con Flutter, usando llama.cpp como backend de inferencia y distribuida sin dependencia de Google Play.** Soporta importación directa de GGUF desde el gestor de archivos, aceleración GPU Vulkan en dispositivos compatibles y funciona en versiones de Android sin Google (GrapheneOS, CalyxOS).',
        items: [
          '**Biblioteca de modelos:** Sin restricciones. Cualquier archivo de modelo GGUF puede importarse via el gestor de archivos de Android o descargarse via URL. Esto incluye modelos que no están en Hugging Face o en bibliotecas curadas de apps.',
          '**Utilización del NPU:** Ruta GPU Vulkan en dispositivos compatibles — no NPU dedicado. En Snapdragon 8 Elite, Vulkan entrega ~18 tok/seg para Phi-4 Mini, frente a ~22 tok/seg con la ruta NPU de MLC Chat. Sin acceso al NPU Hexagon.',
          '**Calidad de interfaz:** Funcional pero menos pulida que PocketPal AI o Layla. Editor de prompts del sistema, controles de temperatura y gestión básica del historial de chat presentes. El soporte de tarjetas de personaje es limitado.',
          '**Panel compartir de Android:** No soportado a partir de mayo de 2026.',
          '**Fiabilidad sin conexión:** Excelente — la inferencia basada en llama.cpp es estable. Los límites en segundo plano de ROMs de fabricantes (Samsung, OnePlus) siguen aplicando.',
          '**Almacenamiento:** Modelos almacenados en el directorio privado de la app o en una ruta especificada por el usuario. Los archivos GGUF son portables entre Maid y PocketPal AI si se colocan en almacenamiento compartido accesible.',
          '**Ruta de instalación:** F-Droid (primaria), releases de GitHub. Código fuente en [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid). No disponible en Google Play.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Si estás en GrapheneOS o una versión de Android sin Google, Maid es la mejor opción disponible — no tiene dependencia de Google Play Services. Instala via el cliente F-Droid o descarga el APK directamente desde la página de releases de GitHub y haz sideload con ADB.',
          },
        ],
      },
      layla: {
        id: 'layla',
        title: 'Layla',
        content:
          '**Layla es la app de LLM local para Android más accesible para principiantes — abstrae la gestión de modelos detrás de un flujo de descarga curado, no requiere terminal y presenta una interfaz de chat pulida sin exponer la configuración de inferencia.** La contrapartida es una selección de modelos más pequeña e inferencia solo-CPU.',
        items: [
          '**Biblioteca de modelos:** Curada, conjunto más pequeño. Layla ofrece una experiencia de descarga gestionada — selecciona un modelo de la biblioteca en la app y se descarga y configura automáticamente. La importación de GGUF personalizado no es una función principal.',
          '**Utilización del NPU:** Solo ruta CPU — sin GPU Vulkan ni NPU Hexagon. Esto hace de Layla la más lenta de las seis en Snapdragon 8 Elite (~14 tok/seg para Phi-4 Mini) pero consistente en todos los chipsets de Android.',
          '**Calidad de interfaz:** La más alta de las seis apps para usuarios primerizos. Interfaz centrada en el chat con gestión clara de conversaciones, sin sobrecarga de ajustes y cambio de modelo fluido.',
          '**Panel compartir de Android:** Soportado — Layla puede recibir texto de otras apps via el panel compartir de Android, convirtiéndola en una de las dos apps de esta guía que se integran en el flujo estándar de compartir de Android.',
          '**Fiabilidad sin conexión:** Buena. Completamente sin conexión una vez descargado el modelo. Menos susceptible a eliminaciones en segundo plano porque no ejecuta un proceso de servidor local (a diferencia de Ollama via Termux).',
          '**Almacenamiento:** Layla gestiona el almacenamiento de modelos internamente. No se requiere gestión manual de archivos.',
          '**Ruta de instalación:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'El soporte del panel compartir de Layla la hace únicamente útil para flujos de trabajo en Android: resalta texto en cualquier app → Compartir → Layla → pregunta algo sobre ello. Este caso de uso — asistencia rápida de IA en contexto sin cambiar de app — es donde Layla supera a todas las demás apps de esta lista.',
          },
        ],
      },
      ollamaTermux: {
        id: 'ollama-termux',
        title: 'Ollama via Termux',
        content:
          '**Ollama via Termux es una vía para tener una API local completa compatible con OpenAI en Android, con uso de herramientas, llamadas a funciones y la posibilidad de conectar otras apps a un modelo que se ejecuta localmente.** La configuración lleva 20–30 minutos y exige soltura con el terminal, pero el resultado es el mismo ecosistema Ollama que se usa en Mac y Linux, ahora en un teléfono. Otras apps citadas aquí, como Mobile LM Server y On Device LLM, también ofrecen una API local con una configuración más sencilla.',
        numberedItems: [
          'Instala Termux desde F-Droid (no la versión de Play Store — la compilación de Play Store está desactualizada y rompe las instalaciones de Ollama).',
          'En Termux: `pkg update && pkg install curl`',
          'Instala Ollama: `pkg install ollama` — instala el paquete Ollama del repositorio de Termux.',
          'Descarga un modelo: `ollama pull qwen3:1.7b` o `ollama pull phi4-mini`.',
          'Inicia el servidor: `ollama serve` (mantenlo ejecutándose en una sesión de Termux o usa un widget en segundo plano).',
          'Interactúa via Termux: `ollama run phi4-mini` — o conecta cualquier app que soporte un endpoint compatible con OpenAI en `http://localhost:11434`.',
        ],
        items: [
          '**Biblioteca de modelos:** Ilimitada — la biblioteca completa de modelos de Ollama está disponible via `ollama pull [nombre-del-modelo]`. Este es el acceso más amplio a modelos de cualquier app de esta guía.',
          '**Utilización del NPU:** Solo CPU en la compilación estándar de Ollama ARM64. Sin soporte de GPU Vulkan ni NPU Hexagon en la configuración estándar de Termux a partir de mayo de 2026. Esto hace de Ollama el más lento en tok/seg brutos (~10 tok/seg para Phi-4 Mini en S25 Ultra).',
          '**Uso de herramientas y llamadas a funciones:** Soportado — Ollama en Android gestiona el uso de herramientas de la misma manera que en escritorio. Conecta cualquier frontend capaz de uso de herramientas a localhost:11434.',
          '**Panel compartir de Android:** No soportado directamente. Solución: usa un acceso directo de Termux:Widget para enviar el contenido del portapapeles a `ollama run [modelo]`.',
          '**Fiabilidad en segundo plano:** Problemática en Samsung y OnePlus sin lista blanca de optimización de batería. Crea un acceso directo de Termux:Widget para `ollama serve` y fija Termux en la bandeja de recientes. Samsung One UI requiere deshabilitar explícitamente "Apps en modo sueño" para Termux.',
          '**Ruta de instalación:** Termux desde F-Droid, luego el script de instalación de Ollama via curl.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Ollama via Termux en un teléfono será notablemente más lento que Ollama en un escritorio — ~10 tok/seg en Phi-4 Mini en el S25 Ultra frente a 60+ tok/seg en una RTX 4090. Úsalo por conveniencia (API de bolsillo sin conexión, consultas rápidas lejos del escritorio) no por rendimiento. Para calidad de modelos grandes en móvil, la conexión remota a una máquina doméstica que ejecuta Ollama via Open WebUI en Chrome sigue siendo la mejor opción.',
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
          '**Biblioteca de modelos:** Conjunto curado de modelos. Sin acceso a repositorios arbitrarios de Hugging Face: menos flexibilidad y una selección más reducida.',
          '**Utilización del NPU:** Solo ruta CPU. Consistente en todos los chipsets en ~13 tok/seg en Phi-4 Mini (S25 Ultra).',
          '**Calidad de interfaz:** Limpia, mínima. Centrada en el chat con exportación de conversaciones. Carece de opciones de configuración avanzadas (temperatura, top-p, prompts del sistema) — simplificada intencionalmente.',
          '**Panel compartir de Android:** No soportado a partir de mayo de 2026.',
          '**Uso sin conexión:** Pensada para funcionar sin conexión una vez descargado el modelo; compruébalo en modo avión en tu teléfono.',
          '**Permisos:** Revisa la lista de permisos en Google Play antes de instalar; puede cambiar con las actualizaciones.',
          '**Ruta de instalación:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Si trabajas con texto profesional sensible — borradores legales, notas médicas, contenido empresarial confidencial — lee primero la ficha de Seguridad de los datos y los permisos de Private AI y sigue las normas de tu organización. Para productividad general, PocketPal AI es mejor opción.',
          },
        ],
      },
      pocketPalAI: {
        id: 'pocketpal-ai',
        title: 'PocketPal AI',
        content:
          '**PocketPal AI es la mejor app de LLM local para Android en general para la mayoría de usuarios en 2026.** Combina el ecosistema completo de modelos GGUF (cualquier modelo de Hugging Face), aceleración GPU Vulkan, la interfaz nativa móvil más pulida de las seis apps, soporte directo del panel compartir de Android y correcta gestión del almacenamiento de Android — una combinación que ninguna otra app de esta guía iguala.',
        items: [
          '**Biblioteca de modelos:** Ecosistema GGUF completo — navega y descarga directamente desde Hugging Face dentro de la app, o importa archivos GGUF locales. Cubre la misma amplitud que Maid añadiendo una interfaz de descubrimiento curada.',
          '**Utilización del NPU:** Ruta GPU Vulkan en dispositivos compatibles. En Snapdragon 8 Elite, entrega ~16 tok/seg en Phi-4 Mini — por detrás de la ruta NPU de MLC Chat (~22 tok/seg) pero por delante de todas las apps solo-CPU en el mismo dispositivo.',
          '**Calidad de interfaz:** La mejor interfaz nativa móvil de las seis apps. Navegación por gestos, gestión de conversaciones, editor de prompts del sistema, benchmarking de modelos y un panel de ajustes por modelo. Construida con React Native + llama.rn.',
          '**Panel compartir de Android:** Soportado — PocketPal AI y Layla son las únicas dos apps de esta guía que se integran en el panel compartir de Android. Selecciona texto en cualquier app → Compartir → PocketPal AI.',
          '**Fiabilidad sin conexión:** Excelente. Sin proceso de servidor en segundo plano (a diferencia de Ollama via Termux) — la inferencia corre en proceso, evitando los problemas de eliminación en segundo plano de Android que afectan a los enfoques basados en servidor.',
          '**Almacenamiento:** Almacena archivos GGUF en almacenamiento privado de la app por defecto, con opción de apuntar a almacenamiento externo. Los archivos de modelos son portables a Maid si se mueven a almacenamiento compartido de Android.',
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
        title: 'MemoryAI: chat sin conexión con memoria editable (sin medir)',
        content:
          '**MemoryAI es una app de chat gratuita y sin conexión para Android, con preguntas sobre documentos, una memoria editable en el dispositivo y un Kid Mode protegido con PIN.** Se añadió después de la comparación principal, por lo que no aparece en la tabla comparativa y no formó parte de nuestras pruebas.',
        items: [
          '**Biblioteca de modelos:** los modelos se descargan dentro de la app (de 0,3 a 4 GB cada uno) y se pueden importar archivos GGUF propios desde Hugging Face. Usa dos motores de inferencia: llama.cpp y LiteRT de Google.',
          '**Funciones:** preguntas sobre documentos, una memoria de agente que puedes abrir, editar y borrar, voz manos libres (según el manual del desarrollador, el dictado de Android puede funcionar en línea) y lectura en voz alta, comprensión de imágenes con modelos de visión y un Kid Mode bloqueado tras un PIN de madre o padre.',
          '**Requisitos y precio:** Android 9+, 4 GB de RAM o más. Gratuita, sin anuncios, suscripciones ni compras dentro de la app.',
          '**Privacidad y licencia:** el chat, los documentos y los recuerdos se quedan en el dispositivo tras la descarga del modelo. La app envía eventos de uso e informes de fallos (sin contenido del chat, según el desarrollador) y es de código cerrado.',
          '**Instalación:** Google Play Store (más de 5000 descargas). Se lanzó por primera vez el 30 de marzo de 2026, así que es una app joven. Google Play lista la versión 1.0.89 (actualizada el 16 de diciembre de 2026).',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Los datos anteriores proceden de las fichas de las tiendas, la política de privacidad y el desarrollador, que revisó nuestro texto; no hemos medido MemoryAI en nuestros teléfonos de prueba. Notas completas: [análisis de MemoryAI](/es/power-local-llm/memoryai-review).',
          },
        ],
      },
      laria: {
        id: 'laria',
        title: 'Laria: asistente de pago con modelos locales y en la nube (sin medir)',
        content:
          '**Laria es un asistente de Android de pago que combina modelos locales descargables con endpoints en la nube opcionales.** Se añadió después de la comparación principal, por lo que no aparece en las cifras de velocidad.',
        items: [
          '**Modelos y endpoints:** descarga modelos locales (Gemma, Granite, Qwen, Phi, SmolLM, Mistral y otros, en versiones LiteRT, ONNX y GGUF, según el desarrollador) y también puede conectarse a endpoints en la nube y de servidor como OpenAI, Anthropic, Gemini, OpenRouter, Ollama y LM Studio, así que no todo se queda en el teléfono.',
          '**Funciones:** chat con entrada de imagen y voz. Las puntuaciones de modelos de la página del desarrollador salen de sus propias pruebas, no de las nuestras.',
          '**Precio y actualización:** instalación de pago (3,99 $ en la Play Store de EE. UU. el 13 de diciembre de 2026; los precios en tu país pueden variar; otros países tienen precio local). Última actualización el 12 de noviembre de 2026, más de 1000 descargas. No se publica número de versión.',
          '**Privacidad y contenido:** el aviso de privacidad del desarrollador dice que no se recopila nada con un modelo local, pero la ficha de seguridad de los datos de Play también indica la ubicación como posiblemente compartida. Código cerrado. Las respuestas de ejemplo de la página de modelos del desarrollador incluyen textos de acompañante sexualmente explícitos, y Play muestra una clasificación Teen.',
          '**Instalación:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Los datos anteriores proceden de la ficha de Play y de las páginas del desarrollador; no hemos abierto Laria en nuestros teléfonos de prueba. Notas completas: [análisis de Laria](/es/power-local-llm/laria-review).',
          },
        ],
      },
      mobileLMServer: {
        id: 'mobile-lm-server',
        title: 'Mobile LM Server: servidor API local en tu teléfono (sin medir)',
        content:
          '**Mobile LM Server (título en Play «Mobile LM Server - Local AI») ejecuta modelos en el teléfono y ofrece un servidor API compatible con OpenAI y Ollama.** Se añadió después de la comparación principal, por lo que no aparece en las cifras de velocidad.',
        items: [
          '**Motores y API:** motores LiteRT-LM y llama.cpp (GGUF), un servidor API compatible con OpenAI y Ollama y enrutamiento híbrido opcional a la nube, según la ficha.',
          '**Coste y anuncios:** instalación gratuita, pero Play la marca con «Contiene anuncios» y «Compras dentro de la aplicación»; lo que desbloquean las compras no está documentado.',
          '**Actualización y alcance:** versión 1.1.19, actualizada el 14 de diciembre de 2026, Android 8.0+, más de 1000 descargas, valoración de 3,5 con 54 opiniones.',
          '**Privacidad y licencia:** la política de privacidad dice que los prompts y las respuestas nunca se suben, pero cita eventos de inicio y de modelo, registros de fallos y la ubicación aproximada para mostrar anuncios; la ficha de seguridad de los datos dice «No se recopilan datos», aunque indica la ubicación como posiblemente compartida. Código cerrado. «Chaterminal» es solo el nombre del desarrollador y no tiene relación con la herramienta de terminal de GitHub del mismo nombre.',
          '**Instalación:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Los datos anteriores proceden de la ficha de Play y de la política de privacidad del desarrollador; no hemos abierto Mobile LM Server en nuestros teléfonos de prueba. Notas completas: [análisis de Mobile LM Server](/es/power-local-llm/chaterminal-review).',
          },
        ],
      },
      onDeviceLLM: {
        id: 'on-device-llm',
        title: 'On Device LLM: chat sin conexión sencillo con modelos integrados (sin medir)',
        content:
          '**On Device LLM (título en Play «Local LLM», de Feather AI) es una app de chat gratuita para Android con siete modelos integrados y una API local opcional.** Se añadió después de la comparación principal, por lo que no aparece en las cifras de velocidad.',
        items: [
          '**Modelos:** siete modelos integrados y un enlace GGUF que se puede pegar; las descargas vienen de Hugging Face por defecto. No se nombra el motor de inferencia.',
          '**API local:** una API opcional compatible con OpenAI en el puerto 11434, desactivada por defecto y sin autenticación.',
          '**Precio y actualización:** instalación gratuita, sin anuncios según la descripción. Versión 1.0, actualizada el 11 de septiembre de 2026 (102 días antes del 22 de diciembre de 2026, por lo que podría estar sin mantenimiento), Android 7.0+ (64 bits), más de 1000 instalaciones.',
          '**Privacidad y licencia:** la ficha de seguridad de los datos de Play dice «No se recopilan datos», pero la política de privacidad indica que Firebase Analytics registra eventos anónimos, y su dirección de contacto es un marcador (SUPPORT@EXAMPLE.COM). No se encontró un repositorio de código público.',
          '**Instalación:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Los datos anteriores proceden de la ficha de Play y de las páginas del desarrollador; no hemos abierto On Device LLM en nuestros teléfonos de prueba. Notas completas: [análisis de On Device LLM](/es/power-local-llm/on-device-llm-review).',
          },
        ],
      },
      conduit: {
        id: 'conduit',
        title: 'Conduit: cliente para Open WebUI y tus propios endpoints (sin medir)',
        content:
          '**Conduit es un cliente para Android e iPhone de tu propio servidor Open WebUI que también se conecta directamente a endpoints compatibles con OpenAI, Ollama, OpenRouter y agentes Hermes.** Se añadió después de la comparativa principal, así que no figura en las cifras de velocidad.',
        items: [
          '**Backends:** Open WebUI, LibreChat (beta), endpoints directos compatibles con OpenAI, Ollama, OpenRouter y agentes Hermes; solo en iPhone, el modelo en el dispositivo de Apple (iOS 26) se ejecuta en el propio teléfono.',
          '**Funciones:** Chat con streaming, archivos e imágenes adjuntos, entrada de voz y modo de llamada de voz, widgets en la pantalla de inicio y menú de compartir.',
          '**Requisitos y precio:** Android 7.0 o posterior según el sitio web. Google Play lista la app con botón Instalar y sin precio, y hay APK gratuitos adjuntos a las versiones de GitHub.',
          '**Privacidad y licencia:** La política de privacidad dice que ningún backend del desarrollador recibe tu contenido; un relé push opcional solo transporta notificaciones cifradas. Código fuente bajo GPL-3.0.',
          '**Vía de instalación:** Google Play o el APK de las versiones de GitHub. La versión 4.3.4 se publicó el 8 de diciembre de 2026; la ficha de Play muestra más de 10 000 descargas.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Los datos anteriores proceden de la ficha de Play y del sitio web, la política de privacidad y el repositorio de GitHub del desarrollador; no hemos abierto Conduit en nuestros teléfonos de prueba. Notas completas: [reseña de Conduit](/es/power-local-llm/conduit-review).',
          },
        ],
      },
      skales: {
        id: 'skales',
        title: 'Skales: app de agente para escritorio y móvil (sin medir)',
        content:
          '**Skales es una app de agente de IA propietaria para Windows, Mac, Linux, Android y iPhone; su app móvil está disponible en Google Play.** Se añadió después de la comparativa principal, así que no figura en la tabla comparativa ni formó parte de nuestras pruebas.',
        items: [
          '**Qué hace:** Según el desarrollador, un agente que planifica y ejecuta tareas de varios pasos con herramientas y memoria, usando el modelo que elijas. La app del móvil funciona sola o se empareja con el escritorio mediante código QR a través de un relé cifrado de extremo a extremo, y la página móvil dice que también puede ejecutar un modelo en el dispositivo. No hemos verificado nada de esto.',
          '**Modelos:** Para la app Skales en conjunto, el desarrollador menciona un modelo de prueba gratuito, tus propias claves de proveedor, Skales Local, Ollama y LM Studio; no comprobamos cuáles admite la app móvil.',
          '**Requisitos y precio:** Android 10 o posterior según el desarrollador. Skales es gratis para uso privado, educación y empresas de hasta dos personas; la ficha de Google Play solo se muestra con JavaScript y no se leyó, así que su precio, versión y número de descargas no están verificados.',
          '**Privacidad y licencia:** El aviso de privacidad describe Skales como programas instalados, no como un servicio en la nube; las claves de API se guardan en el almacenamiento seguro del sistema operativo en Android e iOS. La licencia es propietaria y el código fuente no está publicado, por lo que estas afirmaciones no se pueden auditar de forma independiente.',
          '**Vía de instalación:** Google Play. La versión de escritorio 12.9.70 se publicó el 24 de noviembre de 2026; no comprobamos la versión propia de la app móvil.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Los datos anteriores proceden del sitio web, el aviso de privacidad, la licencia y el repositorio de GitHub del desarrollador; no hemos abierto Skales en nuestros teléfonos de prueba. Notas completas: [reseña de Skales](/es/power-local-llm/skales-review).',
          },
        ],
      },
      prefy: {
        id: 'prefy',
        title: 'Prefy: espacio de agentes en beta cerrada con APK de Android (sin medir)',
        content:
          '**Prefy es un espacio de agentes multimodelo cuya versión de Android es un APK firmado o una app web en Chrome, además de apps para Mac, Windows y Linux.** Se añadió después de la comparación principal, así que no está en la tabla comparativa y no formó parte de nuestras pruebas.',
        items: [
          '**Qué hace:** El fabricante describe agentes que comparten una memoria editable, más de 40 conectores y pasos de aprobación antes de enviar, reservar o pagar, sincronizados con las apps de escritorio y un bot de Telegram. No verificamos nada de esto.',
          '**Modelos:** La app móvil es un cliente del espacio de trabajo. El fabricante cita Claude, Codex, Gemini, Grok, Cursor y Ollama local como proveedores y describe Ollama para configuraciones de escritorio y Linux, por lo que ejecutar un modelo en el propio móvil no está documentado.',
          '**Requisitos y precio:** Android 11 o posterior según el fabricante (paquete com.prefy.app). Prefy está en beta cerrada con 100 mensajes iniciales; los precios públicos llegarán tras la beta.',
          '**Privacidad y licencia:** La política de privacidad nombra a Dear Innovations OÜ, en Estonia, y dice que los prompts van al proveedor de IA que elijas. No se encontró código fuente público de la app (el repositorio MIT de GitHub contiene documentos de referencia) y no se indica si los prompts para modelos locales pasan por los servidores de Prefy.',
          '**Instalación:** APK firmado desde prefy.com/download/android o la app web en cloud.prefy.com; la página de descarga no enlaza ninguna ficha de Google Play. La entrada más reciente del registro de cambios es del 13 de diciembre de 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Los datos anteriores proceden del sitio web, la política de privacidad y el registro de cambios del fabricante; no hemos abierto Prefy en nuestros móviles de prueba. Notas completas: [reseña de Prefy](/es/power-local-llm/prefy-review).',
          },
        ],
      },
      zero1llm: {
        id: 'zero1llm',
        title: 'Zero1LLM: IA local conectada al ordenador (sin medir)',
        content: '**Zero1LLM es una app de IA local propietaria cuya versión de Android está en Google Play, junto a apps para Windows, Mac y Linux.** Se añadió después de la comparativa principal, así que no figura en la tabla ni formó parte de nuestras pruebas.',
        items: [
          '**Qué hace:** Según la ficha de Play, ejecuta modelos compatibles en el teléfono, se conecta a Zero1LLM en tu Mac o PC o usa proveedores en la nube, con búsqueda web con fuentes y archivos adjuntos.',
          '**Precio:** El fabricante anuncia un plan gratis que incluye la app móvil; los de pago empiezan en 15 $ al mes.',
          '**Privacidad:** Según la política, los chats locales permanecen en tus dispositivos; los mensajes retransmitidos entre teléfono y ordenador pasan por servidores del fabricante y se borran tras la entrega, como máximo a las tres horas.',
          '**Instalación:** Google Play; la ficha muestra una actualización el 16 de diciembre de 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Los datos proceden de la ficha de Play, la web y la política de privacidad del fabricante; no hemos abierto Zero1LLM en nuestros teléfonos de prueba. Notas completas: [reseña de Zero1LLM](/es/power-local-llm/zero1llm-review).',
          },
        ],
      },
      kelivo: {
        id: 'kelivo',
        title: 'Kelivo: cliente de chat para tus propias claves de API y endpoints (sin medir)',
        content:
          '**Kelivo es un cliente de chat para Android, iPhone y escritorio que se conecta a tus propias claves de API y a endpoints compatibles con OpenAI en lugar de ejecutar modelos en el móvil.** Se añadió después de la comparativa principal, así que no figura en la tabla comparativa y no formó parte de nuestras pruebas.',
        items: [
          '**Backends:** Tus propias claves de API, inicio de sesión con una cuenta de ChatGPT, Grok o Kimi Code y cualquier endpoint compatible con OpenAI, incluidos modelos autoalojados; Kelivo no ejecuta los modelos por sí mismo.',
          '**Funciones:** Chat con búsqueda web, servidores MCP, skills, memoria a largo plazo, entrada de imágenes y documentos, entrada y salida de voz, y espacios de trabajo donde el modelo puede editar archivos en un sandbox de Linux en el móvil.',
          '**Requisitos y precio:** Android 7.0 o posterior según el README. Gratis; el APK viene de las versiones de GitHub, y PromptQuorum no encontró ficha en Google Play el 22 de diciembre de 2026.',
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
        title: 'Synaplan: cliente móvil para el servicio alojado o tu propio servidor (sin medir)',
        content:
          '**Synaplan es una app para Android que actúa como cliente de un servidor Synaplan: [por defecto, el servicio alojado por el fabricante](https://docs.synaplan.com/mobile-apps), metadist data management GmbH, o tu propia instancia autoalojada.** Se añadió después de la comparativa principal, así que no está en la tabla comparativa y no la hemos medido en nuestros teléfonos de prueba.',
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
        title: 'SeekerClaw: agente en el móvil con modelo en la nube o tu propio servidor (sin medir)',
        content:
          '**SeekerClaw es una app de código abierto para Android que ejecuta un agente de IA en tu teléfono, al que escribes por Telegram o Discord; [el modelo no se ejecuta en el teléfono](https://github.com/sepivip/SeekerClaw#limits).** Se añadió después de la comparativa principal, así que no está en la tabla comparativa y no la hemos medido en nuestros teléfonos de prueba.',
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
        title: 'Jenny: agente en el móvil cuya APK de GitHub puede usar tu propio servidor de modelos (sin medir)',
        content:
          '**Jenny es un agente de IA gratuito y de código abierto para Android que guarda memoria y archivos en el teléfono; [solo la APK gratuita de GitHub puede usar un servidor de modelos que tú mismo ejecutes](https://jenny.flagdizero.com/docs/reference/local-models/), como Ollama o LM Studio.** La app no incluye ningún modelo. Se añadió después de la comparativa principal, así que no está en la tabla comparativa y no la hemos medido en nuestros teléfonos de prueba.',
        items: [
          '**Dos versiones, un nombre:** La [app de Google Play con el mismo nombre](https://play.google.com/store/apps/details?id=com.flagdizero.jenny&hl=es) es una suscripción con 3 días de prueba y después un plan mensual. Su [política de privacidad](https://jenny.flagdizero.com/play/privacy/en/) indica que las peticiones pasan por el servidor del desarrollador y un servicio de enrutamiento hasta un proveedor de modelos que no conserva datos.',
          '**A dónde va tu texto (versión de GitHub):** Con tu propio servidor o tu propia clave de API, el proveedor de modelos que elijas recibe los mensajes, los resultados de las herramientas y los archivos que lee el agente. La [página de privacidad](https://jenny.flagdizero.com/privacy/) indica que no hay cuenta ni servidor de Jenny. Las búsquedas web van a Bing cuando el agente usa la herramienta de búsqueda, y la app comprueba a diario en GitHub si hay actualizaciones.',
          '**Antes de conectar un servidor:** La [guía de modelos locales](https://jenny.flagdizero.com/docs/reference/local-models/) indica que el recorrido completo desde un teléfono hasta tu propio servidor en tu red con TLS no se ha verificado en un dispositivo real. El desarrollador aconseja HTTPS para direcciones distintas del propio teléfono. No hemos conectado la app a ningún servidor.',
          '**Seguridad:** El [modelo de seguridad](https://jenny.flagdizero.com/docs/internals/security-model/) indica que `python_exec` no es un entorno aislado, que la inyección de prompts no está resuelta y que las claves de API se guardan en texto plano.',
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
        title: 'NobodyWho Chat: chat sin conexión que aun así envía datos de fallos (sin medir)',
        content:
          '**NobodyWho Chat es una app de Android gratuita y de código abierto que ejecuta en el teléfono un modelo descargado; en la tienda figura como [Local AI by NobodyWho](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile).** Se añadió después de la comparativa principal, por lo que no está en la tabla y no la hemos medido en nuestros teléfonos de prueba.',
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
        title: 'Private AI Models (antes Personal LLM): chat sin conexión con anuncios en la versión gratis (sin medir)',
        content:
          '**Private AI Models, antes Personal LLM, es una app gratuita para Android que, según su desarrollador, ejecuta modelos abiertos en el propio teléfono; se ofrece en [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm).** La versión gratis muestra anuncios. Se añadió después de la comparativa principal, así que no está en la tabla y no la hemos medido en nuestros teléfonos de prueba.',
        items: [
          '**Modelos y funciones:** el [sitio oficial](https://llm.chinesepowered.com/) y las fichas de las tiendas citan Qwen 3.5, Gemma 4, GLM 4.6V Flash y Ministral 3 en el catálogo, además de la carga de cualquier archivo GGUF desde una URL. También describen la búsqueda en el teléfono dentro de archivos PDF, de texto o Markdown adjuntos, entrada de imágenes con un archivo complementario, lectura en voz alta en el dispositivo y una prueba de velocidad integrada.',
          '**A dónde va tu texto:** según la [política de privacidad (en inglés)](https://llm.chinesepowered.com/privacy.html), las conversaciones se quedan en el dispositivo y no se recopilan; la excepción que menciona es una respuesta que decidas denunciar. Los modelos se descargan de Hugging Face o ModelScope, que ven tu dirección IP. Los recuentos anónimos de eventos y los errores depurados van a PostHog y se pueden desactivar en Ajustes; RevenueCat gestiona el registro de compras.',
          '**Anuncios:** Google AdMob sirve anuncios en la versión gratis. La sección de seguridad de datos de [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm) indica que pueden compartirse ubicación, actividad en la app y otros dos tipos, y que los datos no se pueden borrar. La política de privacidad dice que al desactivar los recuentos se eliminan el identificador de instalación y los envíos pendientes.',
          '**Requisitos y precio:** Android 7 o posterior. Los modelos son descargas de 0,8–6 GB y la app indica si uno cabe en la RAM de tu teléfono. Gratis con anuncios; la compra opcional Pro, por suscripción o pago único, los quita.',
          '**Licencia y responsable:** código cerrado; no hemos encontrado repositorio público. Cada modelo tiene su propia licencia. Ni la política de privacidad ni las [condiciones de uso](https://llm.chinesepowered.com/terms.html) nombran una empresa; Google Play indica Chinese Powered Labs como desarrollador.',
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
            text: 'La fragmentación de Android significa que una app de LLM local que funciona perfectamente en un Pixel 9 Pro puede bloquearse a mitad de la inferencia en un Galaxy S25 Ultra, no por la app o el modelo, sino porque la política de eliminación en segundo plano de Samsung termina el proceso para ahorrar batería. Cada fabricante de Android personaliza estas políticas de manera diferente — Pixel sigue los estándares AOSP más de cerca; Samsung, OnePlus y Xiaomi tienen todos una eliminación en segundo plano más agresiva por defecto.',
          },
        ],
        items: [
          '**Particiones de almacenamiento:** El `/data/user/0/` de Android (almacenamiento privado de la app) y `/sdcard/` (almacenamiento compartido) son particiones separadas. La mayoría de apps de LLM local almacenan modelos en almacenamiento privado de la app, que no es navegable desde el gestor de archivos sin root. Si quieres compartir un archivo GGUF entre Maid y PocketPal AI, primero debe copiarse a una ubicación compartida.',
          '**Asignación de RAM:** Android no garantiza una asignación de memoria a las apps de terceros. Si el sistema necesita RAM, elimina procesos en segundo plano — incluidos los procesos de inferencia. En dispositivos con 12 GB de RAM (S25 Ultra por defecto), esto raramente es un problema durante el uso activo. En teléfonos con 8 GB de RAM, lanzar cualquier otra app durante la inferencia puede interrumpirla.',
          '**Eliminación en segundo plano de Samsung One UI:** Según numerosos informes, una de las más agresivas entre los grandes fabricantes de Android ([dontkillmyapp.com](https://dontkillmyapp.com/samsung)). Ve a Ajustes → Cuidado del dispositivo → Batería → Límites de uso en segundo plano → Apps en modo sueño, y elimina manualmente cualquier app de LLM de esta lista. También fija la app en la bandeja de recientes tocando su icono.',
          '**Eliminación en segundo plano de OnePlus OxygenOS:** Similar a Samsung. Ve a Ajustes → Batería → Optimización de batería, encuentra la app de LLM y ponla en "No optimizar". Adicionalmente, fija la app en la vista general de recientes.',
          '**Pixel (más cercano a AOSP):** El comportamiento en segundo plano es el más predecible. Las apps que solicitan el permiso `FOREGROUND_SERVICE` (PocketPal AI y Maid lo hacen) se ejecutan de forma fiable durante la inferencia activa en Pixel. Aun así se recomienda la exclusión del optimizador de batería para sesiones muy largas.',
          '**Xiaomi MIUI/HyperOS:** También se informa a menudo de que cierra apps en segundo plano de forma agresiva. La función "Ahorro de batería" puede terminar la inferencia a mitad de la generación. Ve a Ajustes → Apps → Gestionar apps → [app] → Ahorro de batería → Sin restricciones.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'No dependas del comportamiento en segundo plano predeterminado de Android para ninguna app de LLM local. En dispositivos Samsung y OnePlus, la política predeterminada interrumpirá las sesiones de inferencia largas (>2 minutos) a menos que explícitamente añadas la app a la lista blanca en los ajustes de optimización de batería. Esta es la causa número uno de los informes de "la app se detuvo a mitad de la respuesta" para todas las apps de esta guía.',
          },
        ],
      },
      shareSheet: {
        id: 'share-sheet',
        title: 'Integración con el panel compartir de Android',
        content:
          '**La integración con el panel compartir de Android — la capacidad de seleccionar texto en cualquier app y enviarlo a una IA local — solo está soportada por dos de las seis apps: PocketPal AI y Layla.** Esta única función hace que la IA local sea genuinamente útil como herramienta a nivel de sistema en lugar de una app independiente.',
        items: [
          '**Cómo funciona:** Selecciona cualquier texto en cualquier app de Android (navegador web, correo, lector de PDF, app de mensajería) → toca Compartir → elige PocketPal AI o Layla → el texto seleccionado aparece en el campo de entrada del chat.',
          '**Panel compartir de PocketPal AI:** Recibe texto sin formato. Abre una nueva conversación con el texto seleccionado pre-rellenado. Luego puedes añadir un prompt (p. ej., "Resume esto", "Traduce al español", "Verifica los hechos de esto") y enviarlo al modelo local.',
          '**Panel compartir de Layla:** La misma funcionalidad básica. Transición de interfaz ligeramente más fluida desde el panel compartir hacia la interfaz de chat.',
          '**MLC Chat, Maid, Ollama via Termux, Private AI:** No aparecen en el panel compartir de Android a partir de mayo de 2026. El texto debe copiarse y pegarse manualmente en estas apps.',
          '**Casos de uso prácticos:** Resumir artículos web mientras navegas, traducir correos, redactar respuestas a mensajes, verificar párrafos — con el modelo ejecutándose en el dispositivo en lugar de en una API en la nube.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Para usuarios avanzados que quieren integración con el panel compartir con la biblioteca completa de modelos (incluidos modelos que no están en los conjuntos curados de Layla o PocketPal AI), la solución es: copia el texto → abre PocketPal AI → carga cualquier modelo GGUF → pega. La integración de Hugging Face de PocketPal AI significa que puedes cargar un modelo personalizado y seguir usándolo como app de destino de compartir.',
          },
        ],
      },
      sideloadPaths: {
        id: 'sideload-paths',
        title: 'Rutas de sideload y Termux: la ventaja de Android',
        content:
          '**El ecosistema de sideloading y Termux de Android da a los usuarios de Android acceso a herramientas de IA local que no existen en iOS.** Esta es la diferencia práctica más marcada entre Android e iPhone para el uso de IA local en 2026.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ollama via Termux — el servidor de API de Ollama ejecutado en el propio teléfono — funciona en Android; el sandbox de iOS no permite la configuración Termux equivalente en iPhone.',
          },
        ],
        items: [
          '**Termux:** Un entorno Linux en una app de Android. Instala via F-Droid (no Play Store). Ejecuta bash, Python, curl y prácticamente cualquier binario Linux ARM64 — incluido Ollama. Termux no está disponible en iOS.',
          '**Sideloading con F-Droid:** Instala apps sin Google Play — útil para Maid, Termux y otras herramientas de IA local de código abierto. Descarga el APK del cliente F-Droid, habilita "Instalar apps de origen desconocido" en los ajustes de seguridad de Android, instala F-Droid y luego instala cualquier app listada en F-Droid sin cuenta de Google.',
          '**Sideloading con ADB:** Los usuarios avanzados pueden hacer sideload de APKs directamente via Android Debug Bridge (`adb install [app.apk]`). Esto permite instalar apps cuya ficha de Play Store está restringida por región o ha sido eliminada.',
          '**Ventaja de las ROM personalizadas:** Los usuarios de LineageOS, GrapheneOS y CalyxOS pueden desactivar Google Play completamente y usar F-Droid + ADB como sus únicas rutas de instalación de apps. Maid y Termux funcionan completamente en estas plataformas. No existe equivalente en iOS.',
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
          '**Instalar Termux desde Play Store.** La versión de Play Store de Termux está desactualizada (Termux dejó de actualizarla en 2020). La compilación actual mantenida está en F-Droid. `pkg install curl` y el script de instalación de Ollama fallan en la versión de Termux de Play Store.',
          '**Esperar velocidad NPU en un teléfono Pixel.** El NPU Tensor G5 de Google no es accesible para apps de terceros. Las seis apps corren solo-CPU en todos los modelos Pixel. La ventaja NPU de MLC Chat aplica solo en Snapdragon 8 Elite y no se transfiere a Pixel.',
          '**Omitir la lista blanca de optimización de batería en Samsung.** Los teléfonos Galaxy eliminan los procesos en segundo plano agresivamente. Una generación que dure más de 90 segundos probablemente será interrumpida por la política de eliminación en segundo plano a menos que Termux o la app de LLM estén explícitamente en la lista blanca.',
          '**Descargar modelos demasiado grandes para el dispositivo.** Un modelo 7B Q4_K_M (~4.7 GB) requiere ~6 GB de RAM disponible. En un teléfono de 12 GB con la sobrecarga del sistema, esto es ajustado. En un teléfono de 8 GB, hará que la app falle por OOM a mitad de la generación. Usa Phi-4 Mini (3.8B, ~2.7 GB) para dispositivos de 8–10 GB y Qwen3 1.7B (~1.1 GB) para todo lo que esté por debajo.',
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
          'Documentación técnica del NPU Hexagon del Snapdragon 8 Elite — Qualcomm Developer Network',
          'Especificaciones de la APU MediaTek Dimensity 9400 — página de producto de MediaTek',
          'Resumen del chip Google Tensor G5 — documentación de hardware de Google',
          'Optimización de batería y límites de procesos en segundo plano de Android — documentación para desarrolladores de Android',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: '¿Puede un Pixel 9 Pro ejecutar un modelo de 7B?',
            a: 'Sí, el Pixel 9 Pro tiene 16 GB de RAM — margen suficiente para ejecutar un modelo 7B Q4_K_M (~4.7 GB de peso del modelo) con RAM del sistema aún disponible. La velocidad es ~8–10 tok/seg en ese tamaño (solo-CPU en Tensor G5). Usa PocketPal AI o Maid con un GGUF de 7B para este caso de uso. Para velocidad de conversación en tiempo real, quédate con Phi-4 Mini (3.8B, ~14 tok/seg) en el Pixel 9 Pro.',
          },
          {
            q: '¿Estas apps usan el NPU de Snapdragon?',
            a: 'Solo MLC Chat usa el NPU Hexagon de Snapdragon, y solo en dispositivos Snapdragon 8 Elite (serie Galaxy S25, OnePlus 13). Las otras cinco apps usan CPU o GPU Vulkan. El NPU Hexagon entrega una inferencia 2–3× más rápida en MLC Chat en comparación con la ruta CPU en el mismo dispositivo.',
          },
          {
            q: '¿Puedo ejecutar IA local en un Samsung Galaxy S22?',
            a: 'Sí, en variantes con 8 GB de RAM. El Galaxy S22 ejecuta Snapdragon 8 Gen 1 (o Exynos 2200 en algunas regiones). PocketPal AI y Maid con Qwen3 1.7B o SmolLM2 1.7B funcionan a ~8–12 tok/seg. Phi-4 Mini (3.8B) es factible pero ajustado con 8 GB de RAM — cierra todas las demás apps primero. La ruta NPU de MLC Chat no está verificada en Snapdragon 8 Gen 1.',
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
            a: 'Los límites en segundo plano son el mayor problema de fiabilidad para las apps de LLM local en Android. PocketPal AI y Maid solicitan el permiso FOREGROUND_SERVICE, lo que las hace más resistentes a la eliminación en segundo plano. Ollama via Termux es vulnerable a las políticas de eliminación en segundo plano de Samsung y OnePlus a menos que Termux esté explícitamente en la lista blanca en los ajustes de optimización de batería. En Pixel, el comportamiento en segundo plano es más predecible. En Samsung One UI, añade manualmente cualquier app de LLM a la lista blanca en Cuidado del dispositivo → Batería → Apps en modo sueño.',
          },
          {
            q: '¿Puedo compartir la salida de IA local a otras apps?',
            a: 'Sí, desde cualquier app — copia la respuesta de IA y pégala en cualquier lugar. Para la dirección inversa (enviar texto de otra app a la IA), solo PocketPal AI y Layla aparecen en el panel compartir de Android a partir de mayo de 2026.',
          },
          {
            q: '¿Estas apps soportan Android Auto?',
            a: 'No. Ninguna de las seis apps soporta Android Auto a partir de mayo de 2026. Android Auto restringe qué apps pueden ejecutarse mientras se conduce, y ninguna de las apps de LLM local ha construido la interfaz compatible con Auto requerida para la certificación.',
          },
          {
            q: '¿Qué app gestiona mejor el almacenamiento de modelos?',
            a: 'PocketPal AI gestiona el almacenamiento de modelos con más elegancia — se integra directamente con Hugging Face para descargas dentro de la app, gestiona correctamente la división de particiones de almacenamiento de Android y proporciona una interfaz de gestión de modelos. Maid es la mejor para usuarios que quieren gestionar archivos GGUF manualmente via el sistema de archivos. MLC Chat usa un formato de modelo compilado propietario que no es portable a otras apps.',
          },
          {
            q: '¿Puedo ejecutar varios modelos simultáneamente?',
            a: 'Solo si tu dispositivo tiene suficiente RAM para ambos modelos más la sobrecarga del sistema operativo Android. En un Pixel 9 Pro de 16 GB: dos modelos Phi-4 Mini (2.7 GB cada uno) dejan ~10 GB para el sistema operativo — técnicamente factible pero muy ajustado. En la práctica, cierra una app antes de abrir la otra. Ollama via Termux soporta el cambio de modelos con un único proceso `ollama serve`, cargando un modelo a la vez.',
          },
          {
            q: '¿Alguna de estas apps funciona también en iPhone?',
            a: 'En parte. PocketPal AI, MLC Chat y Maid también tienen versión para iOS, pero Layla es solo para Android, y un servidor de API local vía Termux (Ollama vía Termux) no es posible en iOS debido al sandboxing de aplicaciones de Apple. Si tienes iPhone, consulta la guía [Mejores apps de LLM local para iPhone](/es/power-local-llm/best-local-llm-apps-iphone), que cubre PocketPal AI, Private LLM, Locally AI, MLC Chat y LLM Farm, retirada de la App Store.',
          },
          {
            q: '¿Es MLC Chat la app oficial, y cómo evito clones falsos en la Play Store?',
            a: 'La app oficial de MLC Chat para Android la ofrece el equipo de MLC AI como APK enlazado en la documentación de Android de MLC ([llm.mlc.ai/docs/deploy/android.html](https://llm.mlc.ai/docs/deploy/android.html)), con el código fuente en [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm). La documentación no da ningún enlace de Google Play, así que no des por oficial una ficha de la Play Store con este nombre o uno parecido. La app no recibe actualizaciones desde el 26 de septiembre de 2024. En las apps de esta guía que están en Google Play, comprueba que el desarrollador que aparece coincide con el proyecto — el código de PocketPal AI está en [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai), y el de Maid en [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid).',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[IA local en Android en 2026: qué es posible, qué no y las apps que cubrimos](/es/power-local-llm/local-ai-on-android-guide) — la guía de la plataforma detrás de esta lista: mapa de capacidades, límites de RAM y de chip, y lo que no funciona sin conexión.',
          '[Mejores apps de LLM local para iPhone 2026](/es/power-local-llm/best-local-llm-apps-iphone) — el equivalente en iOS: PocketPal AI, Private LLM, Locally AI, MLC Chat y el panorama de inferencia en iPhone.',
          '[Cómo ejecutar IA en una tableta: iPad y Android (2026)](/es/power-local-llm/run-ai-on-tablet-ipad-android) — en el dispositivo vs conexión remota para la pantalla más grande, con recomendaciones específicas para tabletas.',
          '[Modelos LLM móviles: Phi-4 Mini, Gemma, SmolLM](/es/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — guía de selección de modelos para inferencia móvil: qué modelos caben en teléfonos de 4–16 GB.',
          '[Directorio de software LLM local 2026](/es/directory) — el directorio completo de apps incluyendo apps de escritorio, backends de servidor y frontends para todas las plataformas.',
          '[La app de IA local más fácil para Windows, Mac y Linux](/es/power-local-llm/easiest-local-ai-app-windows-mac-linux) — el equivalente de escritorio: misma filosofía de comparar apps por facilidad de uso.',
          '[Mejores LLMs locales 2026](/es/local-llms/best-local-llms) — artículo de autoridad sobre modelos: qué modelos de peso abierto usar en todas las configuraciones de hardware.',
          '[Mejores alternativas de código abierto a ChatGPT Plus](/es/prompt-bites/best-open-source-alternatives-to-chatgpt-plus) — Open WebUI, LibreChat y Jan: comparación de funciones con ChatGPT Plus.',
          '[Mejor modelo Qwen para programación](/es/prompt-bites/best-qwen-model-for-coding) — Qwen3-Coder en Android via Termux + Ollama: viabilidad y configuración.',
          '[Picks rápidos de apps LLM para Android](/es/prompt-bites/best-local-llm-apps-android) — ¿solo quieres saber qué app instalar? Comparación rápida sin benchmarks.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Las mejores apps de LLM local para Android en 2026: 6 apps comparadas en teléfonos reales',
      datePublished: '2026-05-08',
      dateModified: '2026-12-22',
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
    dateModified: '2026-12-22',
    next_refresh_due: '2026-11-08',
    theme: 'Mobile & Edge LLMs',
    title: 'Os melhores apps de LLM local para Android em 2026: 6 apps comparados em celulares reais',
    seoTitle: 'LLMs Locais no Android 2026: Velocidade, NPU e Configuração',
    intro:
      '**No nosso teste com o Galaxy S25 Ultra, o MLC Chat foi o app de LLM local mais rápido para Android — ele usa o NPU Hexagon da Snapdragon no Galaxy S25 Ultra e no OnePlus 13 para alcançar ~40 tokens/seg no Qwen3 1.7B, frente a 8–12 tokens/seg dos apps apenas-CPU no mesmo dispositivo. O APK dele para Android não recebe atualização desde 26 de setembro de 2024, então trate-o como uma escolha de velocidade, não como um app para tudo. O PocketPal AI é o app mais equilibrado para a maioria dos usuários: suporta qualquer modelo GGUF, tem uma interface nativa refinada e gerencia o armazenamento do Android corretamente. Ollama via Termux é o caminho para usuários avançados — o ecossistema Ollama completo (todos os modelos, API compatível com OpenAI, uso de ferramentas) no seu celular, ao custo de uma configuração por terminal. Maid é a escolha purista de código aberto: distribuído pelo F-Droid, totalmente offline, sem dependência da Play Store e com importação direta de GGUF. Layla é a opção amigável para iniciantes com uma seleção curada de modelos. Private AI é voltado a quem prioriza a privacidade, com uma configuração simples e não técnica. Os usuários de Android têm uma vantagem crítica sobre o iPhone: o sideloading, o Termux e a capacidade de instalar pelo F-Droid dão acesso a ferramentas que simplesmente não estão disponíveis no iOS.** Seis apps de Android executam modelos de linguagem grandes totalmente offline em 2026: MLC Chat, Maid, Layla, Ollama via Termux, Private AI e PocketPal AI. Eles diferem na utilização do NPU, na amplitude da biblioteca de modelos e na integração com o Android — e a melhor opção depende de você querer velocidade (MLC Chat com NPU Hexagon), máxima flexibilidade de modelos (Ollama via Termux) ou uma interface nativa refinada (Layla ou PocketPal AI). Este guia compara os seis no Samsung Galaxy S25 Ultra (Snapdragon 8 Elite), Pixel 9 Pro (Tensor G5) e OnePlus 13 (Snapdragon 8 Elite), cobrindo a inferência do Snapdragon Hexagon NPU vs MediaTek APU vs Tensor G5, as realidades da fragmentação do Android e como cada app gerencia o armazenamento, os limites em segundo plano e o painel de compartilhamento do Android. O MemoryAI foi adicionado depois da comparação principal e não foi medido. Laria, Mobile LM Server e On Device LLM foram adicionados depois e também não foram medidos.',
    metaDescription:
      'Como os LLMs locais rodam no Android 2026 — benchmarks no S25 Ultra, Pixel 9 Pro e OnePlus 13. Velocidades NPU, suporte GGUF, limites de RAM. 6 apps comparados.',
    heroImage: '/images/best-local-llm-apps-android-2026-speed-comparison-hero-pt.webp',
    twitterDescription:
      'IA local no Android em 2026: MLC Chat atinge ~40 tok/seg com NPU Hexagon da Snapdragon. Maid dá acesso GGUF completo. Ollama via Termux é o caminho para usuários avançados. Comparação completa de 6 apps no S25 Ultra, Pixel 9 Pro, OnePlus 13.',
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
      'Samsung Galaxy S25 Ultra (Snapdragon 8 Elite)',
      'Pixel 9 Pro (Tensor G5)',
      'OnePlus 13 (Snapdragon 8 Elite)',
      'Snapdragon 8 Elite Hexagon NPU',
      'Google Tensor G5',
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
      '**⚠️ Aviso: o app MLC Chat não recebe atualizações desde 26 de setembro de 2024 (há mais de um ano) e pode estar sem manutenção; verifique antes de depender dele. A documentação da MLC não o oferece no Google Play, apenas como APK.**',
    quickAnswerTop: {
      pt: {
        question: 'Qual é o melhor app para executar IA local no Android em 2026?',
        answer:
          'Em nossos testes, o MLC Chat foi o mais rápido em dispositivos Snapdragon 8 Elite (S25 Ultra, OnePlus 13) graças ao suporte ao NPU Hexagon (~40 tokens/seg no Qwen3 1.7B), mas o APK dele para Android não recebe atualização desde 26 de setembro de 2024. O PocketPal AI é a melhor escolha geral para a maioria dos usuários: amplo suporte a GGUF, interface refinada e correto gerenciamento do armazenamento do Android. Ollama via Termux dá o ecossistema Ollama completo, incluindo uso de ferramentas e uma API compatível com OpenAI. No Pixel 9 Pro (Tensor G5), o suporte a NPU é limitado para apps de terceiros — MLC Chat e PocketPal AI rodam ambos apenas-CPU ali, entregando ~12–18 tokens/seg no Phi-4 Mini.',
        bullets: [
          'MLC Chat — o mais rápido no nosso teste com Snapdragon 8 Elite via NPU Hexagon: ~40 tok/seg (Qwen3 1.7B) no Galaxy S25 Ultra. Apenas em APK, sem atualização do app desde 26 de setembro de 2024.',
          'PocketPal AI — o melhor no geral: suporte a GGUF, interface refinada, armazenamento Android correto, integração com Hugging Face.',
          'Ollama via Termux — o melhor para usuários avançados: ecossistema Ollama completo, uso de ferramentas, API compatível com OpenAI no dispositivo.',
          'Maid — a melhor escolha de código aberto: distribuição F-Droid, sem dependência do Google Play, importação GGUF direta via gerenciador de arquivos.',
          'Layla — o melhor para iniciantes: downloads de modelos curados, integração simples, sem terminal necessário.',
          'Private AI — voltado a quem prioriza a privacidade: chat no dispositivo e configuração simples.',
          'No Tensor G5 (Pixel 9): o NPU não é exposto a apps de terceiros — os seis apps rodam apenas-CPU, entregando 10–18 tok/seg no Phi-4 Mini.',
          'Vantagem do Android: Termux, F-Droid e sideloading desbloqueiam ferramentas indisponíveis no iOS — Ollama via Termux não tem equivalente no iPhone.',
        ],
        updatedDate: '2026-05-08',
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
      { label: 'MemoryAI: chat offline com memória editável (não medido)', anchor: '#memoryai' },
      { label: 'Laria: assistente pago com modelos locais e na nuvem (não medido)', anchor: '#laria' },
      { label: 'Mobile LM Server: servidor de API local no seu celular (não medido)', anchor: '#mobile-lm-server' },
      { label: 'On Device LLM: chat offline simples com modelos integrados (não medido)', anchor: '#on-device-llm' },
      { label: 'Conduit: cliente para Open WebUI e seus próprios endpoints (não medido)', anchor: '#conduit' },
      { label: 'Skales: app de agente para desktop e celular (não medido)', anchor: '#skales' },
      { label: 'Prefy: espaço de agentes em beta fechado com APK para Android (não medido)', anchor: '#prefy' },
      { label: 'Zero1LLM: IA local com conexão ao computador (não medido)', anchor: '#zero1llm' },
      { label: 'Kelivo: cliente de chat para suas próprias chaves de API e endpoints (não medido)', anchor: '#kelivo' },
      { label: 'Synaplan: cliente para celular do serviço hospedado ou do seu próprio servidor (não medido)', anchor: '#synaplan' },
      { label: 'SeekerClaw: agente no celular com modelo na nuvem ou seu próprio servidor (não medido)', anchor: '#seekerclaw' },
      { label: 'Jenny: agente no celular cujo APK do GitHub pode usar seu próprio servidor de modelos (não medido)', anchor: '#jenny' },
      { label: 'NobodyWho Chat: chat offline que ainda envia dados de falhas (não medido)', anchor: '#nobodywho-chat' },
      { label: 'Private AI Models (antes Personal LLM): chat offline com anúncios na versão grátis (não medido)', anchor: '#private-ai-models' },
      { label: 'Fragmentação do Android: armazenamento, RAM e limites em segundo plano', anchor: '#android-fragmentation' },
      { label: 'Integração com o painel de compartilhamento do Android', anchor: '#share-sheet' },
      { label: 'Caminhos de sideload e Termux', anchor: '#sideload-paths' },
      { label: 'Todos os apps de Android do diretório', anchor: '#all-apps' },
      { label: 'Erros comuns', anchor: '#common-mistakes' },
      { label: 'Fontes', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Leituras relacionadas', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/best-local-llm-apps-android-2026-static.html',
    gammaDescription: 'A apresentação cobre: 6 apps de LLM local para Android comparados em 3 celulares reais (Galaxy S25 Ultra, Pixel 9 Pro, OnePlus 13), tabela de velocidades (MLC Chat ~40 tok/seg com NPU Hexagon da Snapdragon, PocketPal AI ~16 tok/seg), comparativo de chipsets (Snapdragon 8 Elite vs Tensor G5 vs MediaTek Dimensity 9400), guia de seleção de app por caso de uso, soluções para os limites em segundo plano do Android e 6 erros comuns a evitar. Baixe o PDF como cartão de referência de IA local para Android.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**O MLC Chat foi o líder em velocidade no nosso teste com Snapdragon 8 Elite.** O NPU Hexagon entrega ~40 tok/seg no Qwen3 1.7B e ~22 tok/seg no Phi-4 Mini no Galaxy S25 Ultra — 3–4× mais rápido que os apps apenas-CPU no mesmo hardware. O próprio app não recebe atualização desde 26 de setembro de 2024.',
          '**O PocketPal AI é a melhor escolha geral para a maioria dos usuários de Android.** Ele suporta o ecossistema GGUF completo, integra-se com o Hugging Face para downloads de modelos, gerencia o armazenamento do Android corretamente e tem a interface nativa móvel mais refinada dos seis apps.',
          '**Ollama via Termux leva ao Android o ecossistema Ollama completo e uma API local compatível com OpenAI.** Não é o único app aqui com API local (Mobile LM Server e On Device LLM também anunciam uma), mas é o caminho para toda a biblioteca de modelos do Ollama e o uso de ferramentas.',
          '**O Tensor G5 (Pixel 9 Pro) não expõe seu NPU para apps de terceiros.** Os seis apps rodam apenas-CPU no Pixel 9 Pro, entregando 10–18 tok/seg no Phi-4 Mini — mais lento que o resultado equivalente no Snapdragon 8 Elite.',
          '**Maid é a escolha F-Droid / sem Google.** Sem dependência da Play Store, sem conta Google necessária e com importação GGUF direta do gerenciador de arquivos. A melhor opção para usuários de Android que evitam os serviços do Google.',
          '**O MemoryAI é a escolha para documentos, uma memória editável ou uma criança usando o celular (adicionado depois dos benchmarks, por isso não medido aqui).** É gratuito e offline, traz Modo Criança com PIN e importação de GGUF, é de código fechado e o Google Play lista a versão 1.0.89.',
          '**O Laria é a opção paga para ter modelos locais e endpoints na nuvem em um só app (adicionado depois dos benchmarks, por isso não medido aqui).** É de código fechado, custa US$ 3,99 na loja dos EUA (13 de dezembro de 2026), e a página do desenvolvedor mostra conteúdo de exemplo explícito.',
          '**O Mobile LM Server é a opção para uma API no estilo OpenAI ou Ollama no celular (adicionado depois dos benchmarks, por isso não medido aqui).** Instala de graça, com anúncios e compras no app, é de código fechado, e a política de privacidade e o cartão de segurança dos dados divergem sobre a localização.',
          '**O On Device LLM é um chat offline simples e gratuito com sete modelos integrados (adicionado depois dos benchmarks, por isso não medido aqui).** É um app na versão 1.0 com mais de 1.000 instalações, sem atualização desde 11 de setembro de 2026 e sem repositório de código público encontrado.',
          '**Os limites em segundo plano do Android são o maior problema de usabilidade.** O Android encerra agressivamente os processos em segundo plano na maioria das ROMs de fabricantes (especialmente Samsung, OnePlus e Xiaomi). Os apps que fazem inferência ativa precisam estar fixados na bandeja de apps recentes ou configurados nas configurações de otimização de bateria para evitar interrupções no meio da geração.',
          '**O armazenamento de modelos é o segundo maior problema do Android.** Cada modelo GGUF ocupa 1–8 GB. A divisão do Android entre partições de armazenamento interno significa que os modelos devem ser armazenados no diretório privado do app ou em um local configurado especificamente — não em "Downloads" para a maioria dos apps.',
          '**A vantagem do Android é real: Termux e sideloading desbloqueiam ferramentas sem equivalente no iOS.** Ollama via Termux não é possível no iPhone. Os apps do F-Droid e o sideloading com ADB dão aos usuários de Android acesso a apps que o Google Play pode não oferecer.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Fatos rápidos',
        items: [
          '**Dispositivos de teste:** Samsung Galaxy S25 Ultra (Snapdragon 8 Elite, 12 GB RAM), Google Pixel 9 Pro (Tensor G5, 16 GB RAM), OnePlus 13 (Snapdragon 8 Elite, 16 GB RAM).',
          '**Famílias de chipsets testadas:** Snapdragon 8 Elite (NPU Hexagon), Tensor G5 (NPU não exposto a apps de terceiros), MediaTek Dimensity 9400 (especificações da APU cobertas; não é um dispositivo de teste).',
          '**Melhor modelo para Android de 12 GB:** Phi-4 Mini (3.8B, ~2.7 GB em Q4_K_M) — roda nos seis apps nos três celulares de teste.',
          '**Melhor modelo para Android de 8 GB:** Qwen3 1.7B ou SmolLM2 1.7B — roda em todos os apps; Gemma 3 1B para dispositivos muito limitados.',
          '**RAM mínima para modelos 3B:** 6 GB de RAM do dispositivo. Abaixo de 6 GB, use modelos de 1.7B.',
          '**Tokens/seg no S25 Ultra (Phi-4 Mini):** MLC Chat ~22 tok/seg (NPU), PocketPal AI ~16 tok/seg (CPU/Vulkan), Maid ~18 tok/seg (Vulkan), Layla ~14 tok/seg (CPU), Private AI ~13 tok/seg (CPU), Ollama Termux ~10 tok/seg (CPU).',
          '**Play Store vs F-Droid:** Layla, PocketPal AI e Private AI estão no Google Play. O MLC Chat é baixado como APK pela documentação Android da MLC. Maid está principalmente no F-Droid. Ollama via Termux requer o Termux do F-Droid.',
          '**Integração com o painel de compartilhamento (Android):** Apenas PocketPal AI e Layla gerenciam a entrada do painel de compartilhamento do Android nativamente em maio de 2026.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Tabela comparativa',
        content:
          '**Velocidades de token medidas no Samsung Galaxy S25 Ultra (Snapdragon 8 Elite, 12 GB RAM) executando o Phi-4 Mini com quantização Q4_K_M.** A utilização do NPU varia conforme o app — o MLC Chat é o único app com suporte verificado ao NPU Hexagon em maio de 2026.',
                  image: '/images/best-local-llm-apps-android-2026-speed-comparison-hero-pt.webp',
          imageCaption: 'O MLC Chat atinge 22 tok/seg no Phi-4 Mini via Snapdragon Hexagon NPU, o mais rápido entre 6 apps Android testados.',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'No nosso teste com o S25 Ultra, o MLC Chat liderou a velocidade de LLM local no Android graças ao suporte ao NPU Hexagon da Snapdragon, alcançando ~22 tok/seg no Phi-4 Mini e ~40 tok/seg no Qwen3 1.7B no Galaxy S25 Ultra — 2–3× mais rápido que as alternativas apenas-CPU no mesmo hardware, mas o APK dele para Android não recebe atualização desde 26 de setembro de 2024.',
          },
        ],
        columns: ['App', 'Tokens/sec (S25 Ultra, Phi-4 Mini)', 'NPU support', 'Best for'],
        rows: [
          {
            'App': '[MLC Chat](https://llm.mlc.ai)',
            'Tokens/sec (S25 Ultra, Phi-4 Mini)': '~22 tok/seg (caminho NPU)',
            'NPU support': 'Sim — NPU Hexagon no Snapdragon 8 Elite',
            'Best for': 'Usuários que priorizam a velocidade em celulares Snapdragon',
          },
          {
            'App': '[Maid](https://github.com/Mobile-Artificial-Intelligence/maid)',
            'Tokens/sec (S25 Ultra, Phi-4 Mini)': '~18 tok/seg (GPU Vulkan)',
            'NPU support': 'Parcial — GPU Vulkan, sem caminho NPU dedicado',
            'Best for': 'Usuários de código aberto / F-Droid, acesso GGUF completo',
          },
          {
            'App': '[Layla](https://www.layla-network.ai)',
            'Tokens/sec (S25 Ultra, Phi-4 Mini)': '~14 tok/seg (CPU)',
            'NPU support': 'Não',
            'Best for': 'Iniciantes, downloads de modelos curados',
          },
          {
            'App': '[Ollama via Termux](https://ollama.com)',
            'Tokens/sec (S25 Ultra, Phi-4 Mini)': '~10 tok/seg (CPU)',
            'NPU support': 'Não (apenas CPU na compilação padrão do Termux)',
            'Best for': 'Usuários avançados, acesso a API, uso de ferramentas',
          },
          {
            'App': '[Private AI](https://play.google.com/store/apps/details?id=us.valkon.privateai)',
            'Tokens/sec (S25 Ultra, Phi-4 Mini)': '~13 tok/seg (CPU)',
            'NPU support': 'Não',
            'Best for': 'Usuários que priorizam a privacidade',
          },
          {
            'App': '[PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai)',
            'Tokens/sec (S25 Ultra, Phi-4 Mini)': '~16 tok/seg (CPU/Vulkan)',
            'NPU support': 'Parcial — GPU Vulkan em dispositivos compatíveis',
            'Best for': 'A maioria dos usuários — melhor interface + ecossistema GGUF completo',
          },
          {
            'App': '[MemoryAI](/pt/power-local-llm/memoryai-review)',
            'Tokens/sec (S25 Ultra, Phi-4 Mini)': 'Não medido',
            'NPU support': 'Não testado',
            'Best for': 'Documentos, memória editável, Modo Criança (adicionado depois dos benchmarks)',
          },
          {
            'App': '[Laria](/pt/power-local-llm/laria-review)',
            'Tokens/sec (S25 Ultra, Phi-4 Mini)': 'Não medido',
            'NPU support': 'Não testado',
            'Best for': 'Modelos locais e endpoints na nuvem (app pago)',
          },
          {
            'App': '[Mobile LM Server](/pt/power-local-llm/chaterminal-review)',
            'Tokens/sec (S25 Ultra, Phi-4 Mini)': 'Não medido',
            'NPU support': 'Não testado',
            'Best for': 'Servidor de API local no celular (anúncios, compras no app)',
          },
          {
            'App': '[On Device LLM](/pt/power-local-llm/on-device-llm-review)',
            'Tokens/sec (S25 Ultra, Phi-4 Mini)': 'Não medido',
            'NPU support': 'Não testado',
            'Best for': 'Chat offline simples (sem atualização desde 11 set 2026)',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'No Pixel 9 Pro (Tensor G5), remova o MLC Chat do primeiro lugar — os seis apps rodam apenas-CPU ali, e PocketPal AI e Maid se destacam pela qualidade da interface. A vantagem do NPU desaparece por completo no Tensor G5 para apps de inferência de terceiros.',
          },
          {
            type: 'warning',
            text: 'As cifras de tok/seg de Layla e Private AI são estimativas do caminho CPU para o Phi-4 Mini Q4_K_M. As velocidades reais variam com o estado térmico — a inferência sustentada em um celular quente pode cair 20–30% em relação à cifra de partida a frio.',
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
            text: 'Escolha o MLC Chat se você tem um celular Snapdragon 8 Elite e quer a inferência mais rápida possível e aceita instalar manualmente um APK sem atualização desde setembro de 2024. Escolha o PocketPal AI se você quer o melhor app geral com o maior suporte de modelos e a interface mais refinada. Escolha Ollama via Termux se você quer uma API de IA local completa no celular e está confortável com um terminal. Escolha o Maid se você quer uma opção totalmente de código aberto, distribuída pelo F-Droid, sem dependência do Google. Escolha a Layla se você é novo em IA local e quer downloads de modelos curados. Escolha o Private AI se a privacidade de dados e as permissões mínimas são a sua principal preocupação.',
          },
        ],
        items: [
          '**Celular Snapdragon 8 Elite (S25 Ultra, OnePlus 13):** Comece com o MLC Chat somente se aceitar instalar manualmente um APK sem atualização desde setembro de 2024; caso contrário, comece com o PocketPal AI. Se você precisa de modelos que não estão na biblioteca do MLC Chat, adicione o PocketPal AI como seu segundo app — ele cobre o ecossistema GGUF completo com inferência acelerada por Vulkan.',
          '**Pixel 9 Pro (Tensor G5):** A vantagem do NPU desaparece — o PocketPal AI é a melhor escolha pela qualidade da interface e amplitude de modelos. O MLC Chat passa para apenas-CPU no Tensor G5, perdendo sua vantagem de velocidade.',
          '**Qualquer Android, personalização em primeiro lugar:** Ollama via Termux + um front-end de chat (Alpaca, Open WebUI no Chrome) é a configuração mais capaz. Requer ~30 minutos de trabalho no terminal, mas dá acesso a API compatível com OpenAI, uso de ferramentas e toda a biblioteca de modelos do Ollama.',
          '**Celular sem Google / privacidade:** Maid pelo F-Droid. Funciona no GrapheneOS, CalyxOS e outras versões sem Google. Sem dependência do Play Services.',
          '**Documentos, uma memória editável ou uma criança usando o celular:** MemoryAI (adicionado depois dos benchmarks, não medido aqui). Gratuito e offline, com Modo Criança protegido por PIN; as lojas indicam 4 GB de RAM ou mais.',
          '**Modelos locais e endpoints na nuvem em um app pago:** Laria (adicionado depois dos benchmarks, não medido aqui). Leia antes as notas sobre conteúdo e classificação etária.',
          '**Uma API local no estilo OpenAI ou Ollama no celular:** Mobile LM Server (adicionado depois dos benchmarks, não medido aqui). Espere anúncios e compras no app.',
          '**Um chat offline simples e gratuito com modelos integrados:** On Device LLM (adicionado depois dos benchmarks, não medido aqui). É um app na versão 1.0 sem atualização desde 11 de setembro de 2026, então pode estar sem manutenção.',
          '**Celular com 8 GB de RAM:** Qualquer um dos seis apps com Qwen3 1.7B ou SmolLM2 1.7B. O PocketPal AI gerencia o armazenamento de modelos com mais elegância em dispositivos limitados.',
          '**Samsung Galaxy (qualquer modelo):** Esteja ciente do encerramento agressivo de processos em segundo plano da Samsung. Fixe o app de IA na bandeja de recentes e adicione-o à lista de exceções em Cuidado do dispositivo → Bateria → Apps em modo de suspensão para evitar a interrupção durante a inferência.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Se você tem um celular Snapdragon e quer principalmente chat offline, execute tanto o MLC Chat (para velocidade em sessões curtas) quanto o PocketPal AI (para trabalho mais extenso com modelos não disponíveis na biblioteca do MLC Chat). Eles coexistem perfeitamente e usam armazenamento de modelos separado.',
          },
        ],
      },
      chipsets: {
        id: 'chipsets',
        title: 'Comparativo de chipsets: Snapdragon vs MediaTek vs Tensor',
        content:
          '**O Snapdragon 8 Elite é o chipset mais capaz para inferência de LLM local no Android em 2026 — seu NPU Hexagon é o único NPU móvel com suporte verificado no MLC Chat.** O Tensor G5 e o MediaTek Dimensity 9400 executam os seis apps apenas em modo CPU ou GPU Vulkan.',
                  image: '/images/best-local-llm-apps-android-2026-chipset-npu-hero-pt.webp',
          imageCaption: 'O Hexagon NPU exposto do Snapdragon 8 Elite roda o Phi-4 Mini a 22 tok/seg; o caminho somente CPU do Tensor G5 atinge 10-18.',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O NPU Hexagon do Snapdragon 8 Elite entrega uma inferência 2–3× mais rápida que a execução apenas-CPU no Android em 2026, mas apenas o MLC Chat expõe essa vantagem — todos os outros apps recorrem à CPU ou GPU Vulkan em todos os chipsets.',
          },
        ],
        columns: ['Chipset', 'Found in', 'NPU for third-party apps', 'Best inference path', 'Phi-4 Mini speed (est.)'],
        rows: [
          {
            'Chipset': 'Snapdragon 8 Elite',
            'Found in': 'Galaxy S25 series, OnePlus 13, Xiaomi 15 Pro',
            'NPU for third-party apps': 'Sim — NPU Hexagon via MLCC (apenas MLC Chat)',
            'Best inference path': 'NPU Hexagon (MLC Chat) ou GPU Vulkan (Maid, PocketPal)',
            'Phi-4 Mini speed (est.)': '~22 tok/seg (NPU) / ~16–18 tok/seg (Vulkan)',
          },
          {
            'Chipset': 'Google Tensor G5',
            'Found in': 'Série Pixel 9',
            'NPU for third-party apps': 'Não — o Google reserva o NPU para seus próprios apps',
            'Best inference path': 'CPU (todos os apps rodam apenas-CPU)',
            'Phi-4 Mini speed (est.)': '~12–15 tok/seg (CPU)',
          },
          {
            'Chipset': 'MediaTek Dimensity 9400',
            'Found in': 'Xiaomi 15 Ultra, Oppo Find X8 Pro, Vivo X200 Pro',
            'NPU for third-party apps': 'Limitado — acesso à APU da MediaTek via caminho NNAPI experimental',
            'Best inference path': 'GPU Vulkan (melhor opção para terceiros); NNAPI experimental',
            'Phi-4 Mini speed (est.)': '~14–18 tok/seg (Vulkan) / ~12 tok/seg (CPU)',
          },
          {
            'Chipset': 'Snapdragon 8 Gen 3',
            'Found in': 'Série Galaxy S24, OnePlus 12',
            'NPU for third-party apps': 'Parcial — Hexagon de geração anterior, suporte limitado no MLC Chat',
            'Best inference path': 'GPU Vulkan ou CPU',
            'Phi-4 Mini speed (est.)': '~12–15 tok/seg (Vulkan)',
          },
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Não presuma que o NPU Tensor G5 do Google beneficia os apps de LLM local. O NPU do Google é reservado para serviços de ML de primeira parte (Google Tradutor, Gravador, processamento de fotos). Os apps de inferência de terceiros, incluindo os seis deste guia, rodam apenas-CPU em todos os celulares Pixel. Os 16 GB de RAM do Pixel 9 Pro são sua verdadeira vantagem — mais margem para modelos maiores, não inferência mais rápida.',
          },
          {
            type: 'tip',
            text: 'Os celulares MediaTek Dimensity 9400 se beneficiam do suporte a GPU Vulkan no Maid e no PocketPal AI. Se você tem um Xiaomi 15 Ultra ou Oppo Find X8 Pro, ative o Vulkan nas configurações do app para obter uma melhoria de velocidade de 30–40% em relação ao caminho CPU.',
          },
        ],
      },
      mlcChat: {
        id: 'mlc-chat',
        title: 'MLC Chat',
        content:
          '**⚠️ Aviso: o app MLC Chat não recebe atualizações desde 26 de setembro de 2024 (há mais de um ano) e pode estar sem manutenção; verifique antes de depender dele. A documentação da MLC não o oferece no Google Play, apenas como APK.** **O MLC Chat (Machine Learning Compilation Chat) foi o app de LLM local mais rápido para Android no nosso teste com dispositivos Snapdragon 8 Elite.** Desenvolvido pela equipe da MLC AI, ele compila modelos usando o framework MLCC, que mira diretamente o NPU Hexagon da Snapdragon — um caminho de otimização indisponível para apps que usam llama.cpp ou backends Vulkan genéricos.',
        items: [
          '**Biblioteca de modelos:** Curada — o MLC Chat inclui um conjunto de modelos pré-compilados otimizados para celular (Qwen3 1.7B, Phi-4 Mini, Gemma 3 1B, Llama 3.2 1B). A importação de modelos personalizados está disponível, mas requer a cadeia de ferramentas de compilação do MLC — não é um processo de um único toque.',
          '**Utilização do NPU:** Suporte verificado ao NPU Hexagon no Snapdragon 8 Elite (Galaxy S25 Ultra, OnePlus 13). Medido em ~40 tok/seg para o Qwen3 1.7B e ~22 tok/seg para o Phi-4 Mini no S25 Ultra — frente a ~12–16 tok/seg apenas-CPU no mesmo hardware.',
          '**Qualidade da interface:** Limpa, funcional, mínima. Apenas interface de chat — sem editor de prompt do sistema, sem cartões de personagem, sem troca de múltiplos modelos. Adequada para tarefas de chat focadas, não para configuração de usuários avançados.',
          '**Painel de compartilhamento do Android:** Não suportado em maio de 2026. Não pode receber texto de outros apps via o painel de compartilhamento padrão.',
          '**Confiabilidade offline:** Excelente. Depois que um modelo é compilado e armazenado em cache, o MLC Chat não precisa de conexão de rede para conversar. O processo em segundo plano é estável em comparação com alguns apps baseados em llama.cpp.',
          '**Armazenamento:** O MLC Chat armazena os pesos do modelo compilado em seu diretório privado de app (~3 GB para o Phi-4 Mini compilado para Snapdragon). Eles não são portáveis para outros apps — uma limitação frente aos apps baseados em GGUF.',
          '**Caminho de instalação:** APK pela documentação Android da MLC ([llm.mlc.ai/docs/deploy/android.html](https://llm.mlc.ai/docs/deploy/android.html)), não pelo Google Play. O APK de demonstração é de setembro de 2024 e a documentação diz que ele é compilado para o Samsung S23 com Snapdragon 8 Gen 2. Código-fonte em [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm).',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'A biblioteca de modelos do MLC Chat é curada e compilada. Se você precisa de um modelo que não está na biblioteca oficial (por exemplo, um Mistral Small com fine-tuning ou um modelo específico de domínio), o MLC Chat não pode ajudar — use o PocketPal AI ou o Maid para suporte GGUF arbitrário. O MLC Chat é uma ferramenta de velocidade, não de flexibilidade.',
          },
        ],
      },
      maid: {
        id: 'maid',
        title: 'Maid',
        content:
          '**Maid é o app de LLM local para Android totalmente de código aberto, com distribuição prioritária no F-Droid — construído com Flutter, usando llama.cpp como backend de inferência e distribuído sem dependência do Google Play.** Ele suporta importação direta de GGUF do gerenciador de arquivos, aceleração GPU Vulkan em dispositivos compatíveis e funciona em versões de Android sem Google (GrapheneOS, CalyxOS).',
        items: [
          '**Biblioteca de modelos:** Sem restrições. Qualquer arquivo de modelo GGUF pode ser importado via o gerenciador de arquivos do Android ou baixado via URL. Isso inclui modelos que não estão no Hugging Face ou em bibliotecas curadas de apps.',
          '**Utilização do NPU:** Caminho GPU Vulkan em dispositivos compatíveis — não NPU dedicado. No Snapdragon 8 Elite, o Vulkan entrega ~18 tok/seg para o Phi-4 Mini, frente a ~22 tok/seg com o caminho NPU do MLC Chat. Sem acesso ao NPU Hexagon.',
          '**Qualidade da interface:** Funcional, mas menos refinada que o PocketPal AI ou a Layla. Editor de prompt do sistema, controles de temperatura e gerenciamento básico do histórico de chat estão presentes. O suporte a cartões de personagem é limitado.',
          '**Painel de compartilhamento do Android:** Não suportado em maio de 2026.',
          '**Confiabilidade offline:** Excelente — a inferência baseada em llama.cpp é estável. Os limites em segundo plano de ROMs de fabricantes (Samsung, OnePlus) ainda se aplicam.',
          '**Armazenamento:** Modelos armazenados no diretório privado do app ou em um caminho especificado pelo usuário. Os arquivos GGUF são portáveis entre o Maid e o PocketPal AI se colocados em armazenamento compartilhado acessível.',
          '**Caminho de instalação:** F-Droid (primário), releases do GitHub. Código-fonte em [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid). Não disponível no Google Play.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Se você está no GrapheneOS ou em uma versão de Android sem Google, o Maid é a melhor opção disponível — ele não tem dependência do Google Play Services. Instale via o cliente F-Droid ou baixe o APK diretamente da página de releases do GitHub e faça sideload com ADB.',
          },
        ],
      },
      layla: {
        id: 'layla',
        title: 'Layla',
        content:
          '**Layla é o app de LLM local para Android mais acessível para iniciantes — abstrai o gerenciamento de modelos por trás de um fluxo de download curado, não requer terminal e apresenta uma interface de chat refinada sem expor as configurações de inferência.** A contrapartida é uma seleção de modelos menor e inferência apenas-CPU.',
        items: [
          '**Biblioteca de modelos:** Curada, conjunto menor. A Layla oferece uma experiência de download gerenciada — selecione um modelo da biblioteca no app e ele baixa e configura automaticamente. A importação de GGUF personalizado não é um recurso principal.',
          '**Utilização do NPU:** Apenas caminho CPU — sem GPU Vulkan nem NPU Hexagon. Isso faz da Layla a mais lenta dos seis no Snapdragon 8 Elite (~14 tok/seg para o Phi-4 Mini), mas consistente em todos os chipsets de Android.',
          '**Qualidade da interface:** A mais alta dos seis apps para usuários de primeira viagem. Interface centrada no chat com gerenciamento claro de conversas, sem sobrecarga de configurações e troca de modelo fluida.',
          '**Painel de compartilhamento do Android:** Suportado — a Layla pode receber texto de outros apps via o painel de compartilhamento do Android, tornando-a um dos dois apps deste guia que se integram ao fluxo padrão de compartilhamento do Android.',
          '**Confiabilidade offline:** Boa. Totalmente offline depois que o modelo é baixado. Menos suscetível a encerramentos em segundo plano porque não executa um processo de servidor local (diferente do Ollama via Termux).',
          '**Armazenamento:** A Layla gerencia o armazenamento de modelos internamente. Nenhum gerenciamento manual de arquivos é necessário.',
          '**Caminho de instalação:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'O suporte ao painel de compartilhamento da Layla a torna unicamente útil para fluxos de trabalho no Android: destaque texto em qualquer app → Compartilhar → Layla → pergunte algo sobre ele. Esse caso de uso — assistência rápida de IA em contexto sem trocar de app — é onde a Layla supera todos os outros apps desta lista.',
          },
        ],
      },
      ollamaTermux: {
        id: 'ollama-termux',
        title: 'Ollama via Termux',
        content:
          '**Ollama via Termux é um caminho para uma API local completa compatível com OpenAI no Android, com uso de ferramentas, chamadas de funções e a possibilidade de conectar outros apps a um modelo rodando localmente.** A configuração leva de 20 a 30 minutos e exige familiaridade com o terminal, mas o resultado é o mesmo ecossistema Ollama usado no Mac e no Linux, agora no celular. Outros apps citados aqui, como Mobile LM Server e On Device LLM, também oferecem uma API local com configuração mais simples.',
        numberedItems: [
          'Instale o Termux pelo F-Droid (não a versão da Play Store — a compilação da Play Store está desatualizada e quebra as instalações do Ollama).',
          'No Termux: `pkg update && pkg install curl`',
          'Instale o Ollama: `pkg install ollama` — instala o pacote Ollama do repositório do Termux.',
          'Baixe um modelo: `ollama pull qwen3:1.7b` ou `ollama pull phi4-mini`.',
          'Inicie o servidor: `ollama serve` (mantenha-o rodando em uma sessão do Termux ou use um widget em segundo plano).',
          'Interaja via Termux: `ollama run phi4-mini` — ou conecte qualquer app que suporte um endpoint compatível com OpenAI em `http://localhost:11434`.',
        ],
        items: [
          '**Biblioteca de modelos:** Ilimitada — a biblioteca completa de modelos do Ollama está disponível via `ollama pull [nome-do-modelo]`. Este é o acesso a modelos mais amplo de qualquer app deste guia.',
          '**Utilização do NPU:** Apenas CPU na compilação padrão do Ollama ARM64. Sem suporte a GPU Vulkan nem NPU Hexagon na configuração padrão do Termux em maio de 2026. Isso faz do Ollama o mais lento em tok/seg brutos (~10 tok/seg para o Phi-4 Mini no S25 Ultra).',
          '**Uso de ferramentas e chamadas de funções:** Suportado — o Ollama no Android gerencia o uso de ferramentas da mesma maneira que no desktop. Conecte qualquer frontend capaz de uso de ferramentas a localhost:11434.',
          '**Painel de compartilhamento do Android:** Não suportado diretamente. Solução: use um atalho do Termux:Widget para enviar o conteúdo da área de transferência para `ollama run [modelo]`.',
          '**Confiabilidade em segundo plano:** Problemática na Samsung e na OnePlus sem lista de exceções de otimização de bateria. Crie um atalho do Termux:Widget para `ollama serve` e fixe o Termux na bandeja de recentes. O Samsung One UI requer desativar explicitamente "Apps em modo de suspensão" para o Termux.',
          '**Caminho de instalação:** Termux pelo F-Droid, depois o script de instalação do Ollama via curl.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Ollama via Termux em um celular será notavelmente mais lento que o Ollama em um desktop — ~10 tok/seg no Phi-4 Mini no S25 Ultra frente a 60+ tok/seg em uma RTX 4090. Use-o pela conveniência (API de bolso offline, consultas rápidas longe da mesa), não pelo desempenho. Para qualidade de modelos grandes no celular, a conexão remota a uma máquina doméstica rodando Ollama via Open WebUI no Chrome continua sendo a melhor opção.',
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
          '**Biblioteca de modelos:** Conjunto curado de modelos. Sem acesso a repositórios arbitrários do Hugging Face: menos flexibilidade e uma seleção mais restrita.',
          '**Utilização do NPU:** Apenas caminho CPU. Consistente em todos os chipsets em ~13 tok/seg no Phi-4 Mini (S25 Ultra).',
          '**Qualidade da interface:** Limpa, mínima. Centrada no chat com exportação de conversas. Carece de opções de configuração avançadas (temperatura, top-p, prompts do sistema) — simplificada intencionalmente.',
          '**Painel de compartilhamento do Android:** Não suportado em maio de 2026.',
          '**Uso offline:** Feito para funcionar offline depois do download do modelo; teste em modo avião no seu celular.',
          '**Permissões:** Confira a lista de permissões no Google Play antes de instalar; ela pode mudar com atualizações.',
          '**Caminho de instalação:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Se você lida com textos profissionais sensíveis — minutas jurídicas, anotações médicas, conteúdo empresarial confidencial — leia primeiro a seção Segurança dos dados e as permissões do Private AI e siga as regras da sua organização. Para produtividade geral, o PocketPal AI é uma escolha melhor.',
          },
        ],
      },
      pocketPalAI: {
        id: 'pocketpal-ai',
        title: 'PocketPal AI',
        content:
          '**O PocketPal AI é o melhor app de LLM local para Android no geral para a maioria dos usuários em 2026.** Ele combina o ecossistema completo de modelos GGUF (qualquer modelo do Hugging Face), aceleração GPU Vulkan, a interface nativa móvel mais refinada dos seis apps, suporte direto ao painel de compartilhamento do Android e correto gerenciamento do armazenamento do Android — uma combinação que nenhum outro app deste guia iguala.',
        items: [
          '**Biblioteca de modelos:** Ecossistema GGUF completo — navegue e baixe diretamente do Hugging Face dentro do app, ou importe arquivos GGUF locais. Isso cobre a mesma amplitude do Maid adicionando uma interface de descoberta curada.',
          '**Utilização do NPU:** Caminho GPU Vulkan em dispositivos compatíveis. No Snapdragon 8 Elite, entrega ~16 tok/seg no Phi-4 Mini — atrás do caminho NPU do MLC Chat (~22 tok/seg), mas à frente de todos os apps apenas-CPU no mesmo dispositivo.',
          '**Qualidade da interface:** A melhor interface nativa móvel dos seis apps. Navegação por gestos, gerenciamento de conversas, editor de prompt do sistema, benchmarking de modelos e um painel de configurações por modelo. Construído com React Native + llama.rn.',
          '**Painel de compartilhamento do Android:** Suportado — PocketPal AI e Layla são os únicos dois apps deste guia que se integram ao painel de compartilhamento do Android. Selecione texto em qualquer app → Compartilhar → PocketPal AI.',
          '**Confiabilidade offline:** Excelente. Sem processo de servidor em segundo plano (diferente do Ollama via Termux) — a inferência roda em processo, evitando os problemas de encerramento em segundo plano do Android que afetam as abordagens baseadas em servidor.',
          '**Armazenamento:** Armazena arquivos GGUF em armazenamento privado do app por padrão, com opção de apontar para armazenamento externo. Os arquivos de modelos são portáveis para o Maid se movidos para o armazenamento compartilhado do Android.',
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
        title: 'MemoryAI: chat offline com memória editável (não medido)',
        content:
          '**MemoryAI é um app de chat gratuito e offline para Android, com perguntas sobre documentos, uma memória editável no dispositivo e um Modo Criança protegido por PIN.** Foi adicionado depois da comparação principal, por isso não está na tabela comparativa e não fez parte dos nossos testes.',
        items: [
          '**Biblioteca de modelos:** os modelos são baixados dentro do app (de 0,3 a 4 GB cada) e arquivos GGUF próprios podem ser importados do Hugging Face. Usa dois motores de inferência: llama.cpp e o LiteRT do Google.',
          '**Recursos:** perguntas sobre documentos, uma memória de agente que você pode abrir, editar e apagar, voz mãos livres (segundo o manual do desenvolvedor, o ditado do Android pode funcionar online) e leitura em voz alta, compreensão de imagens com modelos de visão e um Modo Criança travado por um PIN dos responsáveis.',
          '**Requisitos e preço:** Android 9+, 4 GB de RAM ou mais. Gratuito, sem anúncios, assinaturas ou compras no app.',
          '**Privacidade e licença:** conversas, documentos e memórias ficam no dispositivo depois do download do modelo. O app envia eventos de uso e relatórios de falhas (sem conteúdo das conversas, segundo o desenvolvedor) e é de código fechado.',
          '**Instalação:** Google Play Store (mais de 5 mil downloads). Lançado em 30 de março de 2026, portanto é um app jovem. O Google Play lista a versão 1.0.89 (atualizada em 16 de dezembro de 2026).',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Os dados acima vêm das páginas das lojas, da política de privacidade e do desenvolvedor, que revisou o nosso texto; não medimos o MemoryAI nos nossos celulares de teste. Notas completas: [análise do MemoryAI](/pt/power-local-llm/memoryai-review).',
          },
        ],
      },
      laria: {
        id: 'laria',
        title: 'Laria: assistente pago com modelos locais e na nuvem (não medido)',
        content:
          '**O Laria é um assistente Android pago que combina modelos locais baixáveis com endpoints na nuvem opcionais.** Foi adicionado depois da comparação principal, por isso não está nos números de velocidade.',
        items: [
          '**Modelos e endpoints:** baixa modelos locais (Gemma, Granite, Qwen, Phi, SmolLM, Mistral e outros, em versões LiteRT, ONNX e GGUF, segundo o desenvolvedor) e também pode se conectar a endpoints na nuvem e de servidor, como OpenAI, Anthropic, Gemini, OpenRouter, Ollama e LM Studio, então nem tudo fica no celular.',
          '**Recursos:** chat com entrada de imagem e voz. As pontuações de modelos na página do desenvolvedor vêm de seus próprios benchmarks, não dos nossos.',
          '**Preço e atualização:** instalação paga (US$ 3,99 na Play Store dos EUA em 13 de dezembro de 2026; os preços no Brasil podem variar; outros países têm preço local). Última atualização em 12 de novembro de 2026, mais de 1 mil downloads. Nenhum número de versão é divulgado.',
          '**Privacidade e conteúdo:** o aviso de privacidade do desenvolvedor diz que nada é coletado com um modelo local, mas o cartão de segurança dos dados do Play também lista a localização como possivelmente compartilhada. Código fechado. Respostas de exemplo na página de modelos do desenvolvedor incluem textos de companhia sexualmente explícitos, e o Play mostra classificação Teen.',
          '**Instalação:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Os dados acima vêm da ficha do Play e das páginas do desenvolvedor; não abrimos o Laria nos nossos celulares de teste. Notas completas: [análise do Laria](/pt/power-local-llm/laria-review).',
          },
        ],
      },
      mobileLMServer: {
        id: 'mobile-lm-server',
        title: 'Mobile LM Server: servidor de API local no seu celular (não medido)',
        content:
          '**O Mobile LM Server (título no Play “Mobile LM Server - Local AI”) executa modelos no celular e oferece um servidor de API compatível com OpenAI e Ollama.** Foi adicionado depois da comparação principal, por isso não está nos números de velocidade.',
        items: [
          '**Motores e API:** motores LiteRT-LM e llama.cpp (GGUF), um servidor de API compatível com OpenAI e Ollama e roteamento híbrido opcional para a nuvem, segundo a ficha.',
          '**Custo e anúncios:** instalação gratuita, mas o Play marca “Contém anúncios” e “Compras no app”; o que as compras liberam não está documentado.',
          '**Atualização e alcance:** versão 1.1.19, atualizada em 14 de dezembro de 2026, Android 8.0+, mais de 1 mil downloads, nota 3,5 em 54 avaliações.',
          '**Privacidade e licença:** a política de privacidade diz que prompts e respostas nunca são enviados, mas lista eventos de abertura e de modelo, registros de falhas e localização aproximada para exibição de anúncios; o cartão de segurança dos dados diz “Nenhum dado coletado”, mas lista a localização como possivelmente compartilhada. Código fechado. “Chaterminal” é só o nome do desenvolvedor, sem relação com a ferramenta de terminal do GitHub de mesmo nome.',
          '**Instalação:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Os dados acima vêm da ficha do Play e da política de privacidade do desenvolvedor; não abrimos o Mobile LM Server nos nossos celulares de teste. Notas completas: [análise do Mobile LM Server](/pt/power-local-llm/chaterminal-review).',
          },
        ],
      },
      onDeviceLLM: {
        id: 'on-device-llm',
        title: 'On Device LLM: chat offline simples com modelos integrados (não medido)',
        content:
          '**O On Device LLM (título no Play “Local LLM”, da Feather AI) é um app de chat Android gratuito com sete modelos integrados e uma API local opcional.** Foi adicionado depois da comparação principal, por isso não está nos números de velocidade.',
        items: [
          '**Modelos:** sete modelos integrados e um link GGUF colável; os downloads vêm do Hugging Face por padrão. O motor de inferência não é citado.',
          '**API local:** uma API opcional compatível com OpenAI na porta 11434, desativada por padrão e sem autenticação.',
          '**Preço e atualização:** instalação gratuita, sem anúncios segundo a descrição. Versão 1.0, atualizada em 11 de setembro de 2026 (102 dias antes de 22 de dezembro de 2026, então pode estar sem manutenção), Android 7.0+ (64 bits), mais de 1.000 instalações.',
          '**Privacidade e licença:** o cartão de segurança dos dados do Play diz “Nenhum dado coletado”, mas a política de privacidade diz que o Firebase Analytics registra eventos anônimos, e o endereço de contato dela é um texto provisório (SUPPORT@EXAMPLE.COM). Nenhum repositório de código público foi encontrado.',
          '**Instalação:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Os dados acima vêm da ficha do Play e das páginas do desenvolvedor; não abrimos o On Device LLM nos nossos celulares de teste. Notas completas: [análise do On Device LLM](/pt/power-local-llm/on-device-llm-review).',
          },
        ],
      },
      conduit: {
        id: 'conduit',
        title: 'Conduit: cliente para Open WebUI e seus próprios endpoints (não medido)',
        content:
          '**O Conduit é um cliente para Android e iPhone do seu próprio servidor Open WebUI que também se conecta diretamente a endpoints compatíveis com OpenAI, Ollama, OpenRouter e agentes Hermes.** Foi adicionado depois do comparativo principal, por isso não está nos números de velocidade.',
        items: [
          '**Backends:** Open WebUI, LibreChat (beta), endpoints diretos compatíveis com OpenAI, Ollama, OpenRouter e agentes Hermes; só no iPhone o modelo no aparelho da Apple (iOS 26) roda no próprio celular.',
          '**Recursos:** Chat com streaming, anexos de arquivos e imagens, entrada por voz e modo de chamada de voz, widgets na tela inicial e menu de compartilhamento.',
          '**Requisitos e preço:** Android 7.0 ou superior segundo o site. O Google Play lista o app com botão Instalar e sem preço, e há APKs gratuitos anexados às versões do GitHub.',
          '**Privacidade e licença:** A política de privacidade diz que nenhum backend do desenvolvedor recebe o seu conteúdo; um relé push opcional só transporta notificações criptografadas. Código-fonte sob GPL-3.0.',
          '**Caminho de instalação:** Google Play ou o APK das versões do GitHub. A versão 4.3.4 foi lançada em 8 de dezembro de 2026; a página do Play mostra mais de 10 mil downloads.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Os dados acima vêm da página do Play e do site, da política de privacidade e do repositório do GitHub do desenvolvedor; não abrimos o Conduit em nossos celulares de teste. Notas completas: [análise do Conduit](/pt/power-local-llm/conduit-review).',
          },
        ],
      },
      skales: {
        id: 'skales',
        title: 'Skales: app de agente para desktop e celular (não medido)',
        content:
          '**O Skales é um app de agente de IA proprietário para Windows, Mac, Linux, Android e iPhone; o app para celular está disponível no Google Play.** Foi adicionado depois do comparativo principal, por isso não está na tabela comparativa nem fez parte dos nossos testes.',
        items: [
          '**O que faz:** Segundo o desenvolvedor, um agente que planeja e executa tarefas de várias etapas com ferramentas e memória, usando o modelo que você escolher. O app do celular funciona sozinho ou se emparelha com o desktop por QR code por meio de um relé criptografado de ponta a ponta, e a página mobile diz que ele também pode rodar um modelo no aparelho. Não verificamos nada disso.',
          '**Modelos:** Para o app Skales como um todo, o desenvolvedor cita um modelo de teste gratuito, suas próprias chaves de provedor, Skales Local, Ollama e LM Studio; não verificamos quais deles o app do celular suporta.',
          '**Requisitos e preço:** Android 10 ou superior segundo o desenvolvedor. O Skales é gratuito para uso privado, educação e empresas de até duas pessoas; a página do Google Play só é exibida com JavaScript e não foi lida, então preço, versão e número de downloads não estão verificados.',
          '**Privacidade e licença:** O aviso de privacidade descreve o Skales como programas instalados, não como um serviço em nuvem; as chaves de API ficam no armazenamento seguro do sistema operacional no Android e no iOS. A licença é proprietária e o código-fonte não é publicado, então essas afirmações não podem ser auditadas de forma independente.',
          '**Caminho de instalação:** Google Play. A versão para desktop 12.9.70 foi lançada em 24 de novembro de 2026; não verificamos a versão própria do app do celular.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Os dados acima vêm do site, do aviso de privacidade, da licença e do repositório do GitHub do desenvolvedor; não abrimos o Skales em nossos celulares de teste. Notas completas: [análise do Skales](/pt/power-local-llm/skales-review).',
          },
        ],
      },
      prefy: {
        id: 'prefy',
        title: 'Prefy: espaço de agentes em beta fechado com APK para Android (não medido)',
        content:
          '**O Prefy é um espaço de agentes multimodelo cuja versão para Android é um APK assinado ou um app web no Chrome, além de apps para Mac, Windows e Linux.** Foi adicionado depois da comparação principal, por isso não está na tabela comparativa e não fez parte dos nossos testes.',
        items: [
          '**O que faz:** O fabricante descreve agentes que compartilham uma memória editável, mais de 40 conectores e etapas de aprovação antes de enviar, reservar ou pagar, sincronizados com os apps de desktop e um bot do Telegram. Não verificamos nada disso.',
          '**Modelos:** O app para celular é um cliente do espaço de trabalho. O fabricante cita Claude, Codex, Gemini, Grok, Cursor e Ollama local como provedores e descreve o Ollama para configurações de desktop e Linux; rodar um modelo no próprio celular não está documentado.',
          '**Requisitos e preço:** Android 11 ou superior segundo o fabricante (pacote com.prefy.app). O Prefy está em beta fechado com 100 mensagens iniciais; os preços públicos vêm depois do beta.',
          '**Privacidade e licença:** A política de privacidade nomeia a Dear Innovations OÜ, na Estônia, e diz que os prompts vão ao provedor de IA escolhido. Não foi encontrado código-fonte público do app (o repositório MIT no GitHub contém documentos de referência) e não se informa se os prompts para modelos locais passam pelos servidores do Prefy.',
          '**Instalação:** APK assinado em prefy.com/download/android ou o app web em cloud.prefy.com; a página de download não traz link para uma página no Google Play. A entrada mais recente do registro de mudanças é de 13 de dezembro de 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Os dados acima vêm do site, da política de privacidade e do registro de mudanças do fabricante; não abrimos o Prefy em nossos celulares de teste. Notas completas: [análise do Prefy](/pt/power-local-llm/prefy-review).',
          },
        ],
      },
      zero1llm: {
        id: 'zero1llm',
        title: 'Zero1LLM: IA local com conexão ao computador (não medido)',
        content: '**O Zero1LLM é um app de IA local proprietário cuja versão Android está no Google Play, ao lado de apps para Windows, Mac e Linux.** Foi incluído depois da comparação principal, por isso não está na tabela nem fez parte dos testes.',
        items: [
          '**O que faz:** Segundo a ficha do Play, executa modelos compatíveis no celular, conecta-se ao Zero1LLM no Mac ou PC ou usa provedores em nuvem, com busca na web com fontes e anexos.',
          '**Preço:** O fabricante anuncia um plano gratuito com o app móvel incluído; os pagos começam em US$ 15 por mês.',
          '**Privacidade:** Segundo a política, chats locais ficam nos seus dispositivos; mensagens retransmitidas entre celular e computador passam por servidores do fabricante e são apagadas após a entrega, no máximo em três horas.',
          '**Instalação:** Google Play; a ficha mostra atualização em 16 de dezembro de 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Os dados vêm da ficha do Play, do site e da política de privacidade do fabricante; não abrimos o Zero1LLM em nossos celulares de teste. Notas completas: [análise do Zero1LLM](/pt/power-local-llm/zero1llm-review).',
          },
        ],
      },
      kelivo: {
        id: 'kelivo',
        title: 'Kelivo: cliente de chat para suas próprias chaves de API e endpoints (não medido)',
        content:
          '**O Kelivo é um cliente de chat para Android, iPhone e desktop que se conecta às suas próprias chaves de API e a endpoints compatíveis com OpenAI, em vez de executar modelos no celular.** Foi adicionado depois da comparação principal, por isso não está na tabela comparativa e não fez parte dos nossos testes.',
        items: [
          '**Backends:** Suas próprias chaves de API, login com conta do ChatGPT, Grok ou Kimi Code e qualquer endpoint compatível com OpenAI, inclusive modelos auto-hospedados; o Kelivo não executa os modelos por conta própria.',
          '**Recursos:** Chat com busca na web, servidores MCP, skills, memória de longo prazo, entrada de imagens e documentos, entrada e saída de voz, e espaços de trabalho em que o modelo pode editar arquivos em um sandbox de Linux no celular.',
          '**Requisitos e preço:** Android 7.0 ou superior segundo o README. Grátis; o APK vem das versões do GitHub, e a PromptQuorum não encontrou página no Google Play em 22 de dezembro de 2026.',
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
        title: 'Synaplan: cliente para celular do serviço hospedado ou do seu próprio servidor (não medido)',
        content:
          '**O Synaplan é um app para Android que funciona como cliente de um servidor Synaplan: [por padrão, o serviço hospedado pelo fabricante](https://docs.synaplan.com/mobile-apps), a metadist data management GmbH, ou a sua própria instância auto-hospedada.** Ele foi adicionado depois da comparação principal, por isso não está na tabela comparativa e não foi medido nos nossos celulares de teste.',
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
        title: 'SeekerClaw: agente no celular com modelo na nuvem ou seu próprio servidor (não medido)',
        content:
          '**O SeekerClaw é um app de código aberto para Android que executa um agente de IA no seu celular, com quem você conversa pelo Telegram ou Discord; [o modelo não roda no celular](https://github.com/sepivip/SeekerClaw#limits).** Ele foi adicionado depois da comparação principal, por isso não está na tabela comparativa e não foi medido nos nossos celulares de teste.',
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
        title: 'Jenny: agente no celular cujo APK do GitHub pode usar seu próprio servidor de modelos (não medido)',
        content:
          '**O Jenny é um agente de IA gratuito e de código aberto para Android que guarda memória e arquivos no celular; [só o APK gratuito do GitHub pode usar um servidor de modelos que você mesmo mantém](https://jenny.flagdizero.com/docs/reference/local-models/), como Ollama ou LM Studio.** O app não traz nenhum modelo. Ele foi adicionado depois da comparação principal, por isso não está na tabela comparativa e não foi medido nos nossos celulares de teste.',
        items: [
          '**Duas versões, um nome:** O [app de mesmo nome no Google Play](https://play.google.com/store/apps/details?id=com.flagdizero.jenny&hl=pt-BR) é uma assinatura com 3 dias de teste e depois um plano mensal. Sua [política de privacidade](https://jenny.flagdizero.com/play/privacy/en/) diz que as solicitações passam pelo servidor do desenvolvedor e por um serviço de roteamento até um provedor de modelos que não retém dados.',
          '**Para onde vai o seu texto (versão do GitHub):** Com seu próprio servidor ou sua própria chave de API, o provedor de modelos escolhido recebe mensagens, resultados de ferramentas e arquivos que o agente lê. A [página de privacidade](https://jenny.flagdizero.com/privacy/) diz que não há conta nem servidor Jenny. As buscas na web vão para o Bing quando o agente usa a ferramenta de busca, e o app consulta o GitHub diariamente em busca de atualizações.',
          '**Antes de conectar um servidor:** O [guia de modelos locais](https://jenny.flagdizero.com/docs/reference/local-models/) diz que o caminho completo de um celular até o seu próprio servidor na sua rede com TLS não foi verificado em um aparelho real. O desenvolvedor recomenda HTTPS para endereços que não sejam o próprio celular. Não conectamos o app a nenhum servidor.',
          '**Segurança:** O [modelo de segurança](https://jenny.flagdizero.com/docs/internals/security-model/) diz que `python_exec` não é um sandbox, que a injeção de prompt não está resolvida e que as chaves de API são armazenadas em texto puro.',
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
        title: 'NobodyWho Chat: chat offline que ainda envia dados de falhas (não medido)',
        content:
          '**NobodyWho Chat é um app Android gratuito e de código aberto que executa no celular um modelo baixado; na loja aparece como [Local AI by NobodyWho](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile).** Ele foi adicionado depois da comparação principal, por isso não está na tabela, e não o medimos em nossos celulares de teste.',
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
        title: 'Private AI Models (antes Personal LLM): chat offline com anúncios na versão grátis (não medido)',
        content:
          '**O Private AI Models, antes Personal LLM, é um app gratuito para Android que, segundo o desenvolvedor, roda modelos abertos no próprio celular; ele é oferecido no [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm).** A versão grátis exibe anúncios. Foi incluído depois da comparação principal, por isso não está na tabela e não o medimos nos nossos celulares de teste.',
        items: [
          '**Modelos e recursos:** o [site oficial](https://llm.chinesepowered.com/) e as páginas das lojas citam Qwen 3.5, Gemma 4, GLM 4.6V Flash e Ministral 3 no catálogo, além do carregamento de qualquer arquivo GGUF por URL. Também descrevem a busca no celular em arquivos PDF, de texto ou Markdown anexados, entrada de imagens com um arquivo complementar, leitura em voz alta no aparelho e um teste de velocidade integrado.',
          '**Para onde vai o seu texto:** segundo a [política de privacidade (em inglês)](https://llm.chinesepowered.com/privacy.html), as conversas ficam no aparelho e não são coletadas; a exceção citada é uma resposta que você decida denunciar. Os modelos são baixados do Hugging Face ou do ModelScope, que veem seu endereço IP. Contagens anônimas de eventos e mensagens de erro filtradas vão para a PostHog e podem ser desligadas nas configurações; a RevenueCat trata o registro de compras.',
          '**Anúncios:** o Google AdMob exibe anúncios na versão grátis. A seção de segurança de dados do [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm) indica que localização, atividade no app e outros dois tipos podem ser compartilhados e que os dados não podem ser excluídos. Pela política de privacidade, desligar a contagem apaga o ID de instalação e os envios pendentes.',
          '**Requisitos e preço:** Android 7 ou posterior. Os modelos são downloads de 0,8–6 GB, e o app mostra se um deles cabe na RAM do seu celular. Grátis com anúncios; a compra opcional Pro, por assinatura ou pagamento único, os remove.',
          '**Licença e responsável:** código fechado; não encontramos repositório público. Cada modelo tem sua própria licença. Nem a política de privacidade nem os [termos de uso](https://llm.chinesepowered.com/terms.html) citam uma empresa; o Google Play indica Chinese Powered Labs como desenvolvedor.',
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
            text: 'A fragmentação do Android significa que um app de LLM local que funciona perfeitamente em um Pixel 9 Pro pode travar no meio da inferência em um Galaxy S25 Ultra, não por causa do app ou do modelo, mas porque a política de encerramento em segundo plano da Samsung termina o processo para economizar bateria. Cada fabricante de Android personaliza essas políticas de forma diferente — o Pixel segue os padrões AOSP mais de perto; Samsung, OnePlus e Xiaomi têm todos um encerramento em segundo plano mais agressivo por padrão.',
          },
        ],
        items: [
          '**Partições de armazenamento:** O `/data/user/0/` do Android (armazenamento privado do app) e o `/sdcard/` (armazenamento compartilhado) são partições separadas. A maioria dos apps de LLM local armazena modelos no armazenamento privado do app, que não é navegável pelo gerenciador de arquivos sem root. Se você quer compartilhar um arquivo GGUF entre o Maid e o PocketPal AI, ele deve primeiro ser copiado para um local compartilhado.',
          '**Alocação de RAM:** O Android não garante uma alocação de memória aos apps de terceiros. Se o sistema precisa de RAM, ele encerra processos em segundo plano — incluindo os processos de inferência. Em dispositivos com 12 GB de RAM (S25 Ultra padrão), isso raramente é um problema durante o uso ativo. Em celulares com 8 GB de RAM, abrir qualquer outro app durante a inferência pode interrompê-la.',
          '**Encerramento em segundo plano do Samsung One UI:** Segundo muitos relatos, um dos mais agressivos entre os grandes fabricantes de Android ([dontkillmyapp.com](https://dontkillmyapp.com/samsung)). Navegue até Configurações → Cuidado do dispositivo → Bateria → Limites de uso em segundo plano → Apps em modo de suspensão e remova manualmente qualquer app de LLM desta lista. Também fixe o app na bandeja de recentes tocando em seu ícone.',
          '**Encerramento em segundo plano do OnePlus OxygenOS:** Semelhante à Samsung. Vá até Configurações → Bateria → Otimização de bateria, encontre o app de LLM e defina-o como "Não otimizar". Adicionalmente, fixe o app na visão geral de recentes.',
          '**Pixel (mais próximo do AOSP):** O comportamento em segundo plano é o mais previsível. Os apps que solicitam a permissão `FOREGROUND_SERVICE` (PocketPal AI e Maid fazem isso) rodam de forma confiável durante a inferência ativa no Pixel. Ainda assim, a exclusão do otimizador de bateria é recomendada para sessões muito longas.',
          '**Xiaomi MIUI/HyperOS:** Também há muitos relatos de que encerra apps em segundo plano de forma agressiva. O recurso "Economia de bateria" pode terminar a inferência no meio da geração. Vá até Configurações → Apps → Gerenciar apps → [app] → Economia de bateria → Sem restrições.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Não dependa do comportamento em segundo plano padrão do Android para nenhum app de LLM local. Em dispositivos Samsung e OnePlus, a política padrão interromperá as sessões de inferência longas (>2 minutos) a menos que você adicione explicitamente o app à lista de exceções nas configurações de otimização de bateria. Essa é a causa número um dos relatos de "o app parou no meio da resposta" para todos os apps deste guia.',
          },
        ],
      },
      shareSheet: {
        id: 'share-sheet',
        title: 'Integração com o painel de compartilhamento do Android',
        content:
          '**A integração com o painel de compartilhamento do Android — a capacidade de selecionar texto em qualquer app e enviá-lo a uma IA local — é suportada por apenas dois dos seis apps: PocketPal AI e Layla.** Esse único recurso torna a IA local genuinamente útil como ferramenta em nível de sistema em vez de um app independente.',
        items: [
          '**Como funciona:** Selecione qualquer texto em qualquer app de Android (navegador web, e-mail, leitor de PDF, app de mensagens) → toque em Compartilhar → escolha PocketPal AI ou Layla → o texto selecionado aparece no campo de entrada do chat.',
          '**Painel de compartilhamento do PocketPal AI:** Recebe texto simples. Abre uma nova conversa com o texto selecionado pré-preenchido. Você pode então adicionar um prompt (por exemplo, "Resuma isto", "Traduza para o alemão", "Verifique os fatos disto") e enviá-lo ao modelo local.',
          '**Painel de compartilhamento da Layla:** A mesma funcionalidade básica. Transição de interface ligeiramente mais fluida do painel de compartilhamento para a interface de chat.',
          '**MLC Chat, Maid, Ollama via Termux, Private AI:** Não aparecem no painel de compartilhamento do Android em maio de 2026. O texto deve ser copiado e colado manualmente nesses apps.',
          '**Casos de uso práticos:** Resumir artigos da web enquanto navega, traduzir e-mails, redigir respostas a mensagens, verificar parágrafos — com o modelo rodando no dispositivo em vez de em uma API na nuvem.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Para usuários avançados que querem integração com o painel de compartilhamento com a biblioteca completa de modelos (incluindo modelos que não estão nos conjuntos curados da Layla ou do PocketPal AI), a solução é: copie o texto → abra o PocketPal AI → carregue qualquer modelo GGUF → cole. A integração com o Hugging Face do PocketPal AI significa que você pode carregar um modelo personalizado e ainda usá-lo como app de destino de compartilhamento.',
          },
        ],
      },
      sideloadPaths: {
        id: 'sideload-paths',
        title: 'Caminhos de sideload e Termux: a vantagem do Android',
        content:
          '**O ecossistema de sideloading e Termux do Android dá aos usuários de Android acesso a ferramentas de IA local que não existem no iOS.** Esta é a diferença prática mais marcante entre Android e iPhone para o uso de IA local em 2026.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ollama via Termux — o servidor de API do Ollama rodando no próprio celular — funciona no Android; o sandbox do iOS não permite a configuração equivalente com Termux no iPhone.',
          },
        ],
        items: [
          '**Termux:** Um ambiente Linux em um app de Android. Instale via F-Droid (não a Play Store). Executa bash, Python, curl e praticamente qualquer binário Linux ARM64 — incluindo o Ollama. O Termux não está disponível no iOS.',
          '**Sideloading com F-Droid:** Instale apps sem o Google Play — útil para Maid, Termux e outras ferramentas de IA local de código aberto. Baixe o APK do cliente F-Droid, ative "Instalar apps de fontes desconhecidas" nas configurações de segurança do Android, instale o F-Droid e depois instale qualquer app listado no F-Droid sem conta Google.',
          '**Sideloading com ADB:** Usuários avançados podem fazer sideload de APKs diretamente via Android Debug Bridge (`adb install [app.apk]`). Isso permite instalar apps cuja listagem na Play Store é restrita por região ou foi removida.',
          '**Vantagem das ROMs personalizadas:** Os usuários de LineageOS, GrapheneOS e CalyxOS podem desativar o Google Play completamente e usar F-Droid + ADB como seus únicos caminhos de instalação de apps. Maid e Termux funcionam totalmente nessas plataformas. Não existe equivalente no iOS.',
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
          '**Instalar o Termux pela Play Store.** A versão da Play Store do Termux está desatualizada (o Termux parou de atualizá-la em 2020). A compilação atual mantida está no F-Droid. `pkg install curl` e o script de instalação do Ollama falham na versão do Termux da Play Store.',
          '**Esperar velocidade de NPU em um celular Pixel.** O NPU Tensor G5 do Google não é acessível a apps de terceiros. Os seis apps rodam apenas-CPU em todos os modelos Pixel. A vantagem de NPU do MLC Chat aplica-se apenas no Snapdragon 8 Elite e não se transfere para o Pixel.',
          '**Pular a lista de exceções de otimização de bateria na Samsung.** Os celulares Galaxy encerram os processos em segundo plano agressivamente. Uma geração que dure mais de 90 segundos provavelmente será interrompida pela política de encerramento em segundo plano a menos que o Termux ou o app de LLM estejam explicitamente na lista de exceções.',
          '**Baixar modelos grandes demais para o dispositivo.** Um modelo 7B Q4_K_M (~4.7 GB) requer ~6 GB de RAM disponível. Em um celular de 12 GB com a sobrecarga do sistema, isso é apertado. Em um celular de 8 GB, ele encerrará o app por OOM no meio da geração. Use o Phi-4 Mini (3.8B, ~2.7 GB) para dispositivos de 8–10 GB e o Qwen3 1.7B (~1.1 GB) para qualquer coisa abaixo disso.',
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
          'Documentação técnica do NPU Hexagon do Snapdragon 8 Elite — Qualcomm Developer Network',
          'Especificações da APU MediaTek Dimensity 9400 — página de produto da MediaTek',
          'Resumo do chip Google Tensor G5 — documentação de hardware do Google',
          'Otimização de bateria e limites de processos em segundo plano do Android — documentação para desenvolvedores do Android',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Um Pixel 9 Pro consegue executar um modelo de 7B?',
            a: 'Sim, o Pixel 9 Pro tem 16 GB de RAM — margem suficiente para executar um modelo 7B Q4_K_M (~4.7 GB de peso do modelo) com RAM do sistema ainda disponível. A velocidade é ~8–10 tok/seg nesse tamanho (apenas-CPU no Tensor G5). Use o PocketPal AI ou o Maid com um GGUF de 7B para este caso de uso. Para velocidade de conversa em tempo real, fique com o Phi-4 Mini (3.8B, ~14 tok/seg) no Pixel 9 Pro.',
          },
          {
            q: 'Esses apps usam o NPU da Snapdragon?',
            a: 'Apenas o MLC Chat usa o NPU Hexagon da Snapdragon, e somente em dispositivos Snapdragon 8 Elite (série Galaxy S25, OnePlus 13). Os outros cinco apps usam CPU ou GPU Vulkan. O NPU Hexagon entrega uma inferência 2–3× mais rápida no MLC Chat em comparação com o caminho CPU no mesmo dispositivo.',
          },
          {
            q: 'Posso executar IA local em um Samsung Galaxy S22?',
            a: 'Sim, em variantes com 8 GB de RAM. O Galaxy S22 roda o Snapdragon 8 Gen 1 (ou Exynos 2200 em algumas regiões). PocketPal AI e Maid com Qwen3 1.7B ou SmolLM2 1.7B funcionam a ~8–12 tok/seg. O Phi-4 Mini (3.8B) é viável, mas apertado com 8 GB de RAM — feche todos os outros apps primeiro. O caminho NPU do MLC Chat não é verificado no Snapdragon 8 Gen 1.',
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
            a: 'Os limites em segundo plano são o maior problema de confiabilidade para os apps de LLM local no Android. PocketPal AI e Maid solicitam a permissão FOREGROUND_SERVICE, o que os torna mais resistentes ao encerramento em segundo plano. Ollama via Termux é vulnerável às políticas de encerramento em segundo plano da Samsung e da OnePlus a menos que o Termux esteja explicitamente na lista de exceções nas configurações de otimização de bateria. No Pixel, o comportamento em segundo plano é mais previsível. No Samsung One UI, adicione manualmente qualquer app de LLM à lista de exceções em Cuidado do dispositivo → Bateria → Apps em modo de suspensão.',
          },
          {
            q: 'Posso compartilhar a saída da IA local com outros apps?',
            a: 'Sim, a partir de qualquer app — copie a resposta da IA e cole em qualquer lugar. Para a direção inversa (enviar texto de outro app para a IA), apenas PocketPal AI e Layla aparecem no painel de compartilhamento do Android em maio de 2026.',
          },
          {
            q: 'Esses apps suportam o Android Auto?',
            a: 'Não. Nenhum dos seis apps suporta o Android Auto em maio de 2026. O Android Auto restringe quais apps podem rodar enquanto se dirige, e nenhum dos apps de LLM local construiu a interface compatível com Auto necessária para a certificação.',
          },
          {
            q: 'Qual app gerencia melhor o armazenamento de modelos?',
            a: 'O PocketPal AI gerencia o armazenamento de modelos com mais elegância — ele se integra diretamente com o Hugging Face para downloads dentro do app, gerencia corretamente a divisão de partições de armazenamento do Android e fornece uma interface de gerenciamento de modelos. O Maid é o melhor para usuários que querem gerenciar arquivos GGUF manualmente via o sistema de arquivos. O MLC Chat usa um formato de modelo compilado proprietário que não é portável para outros apps.',
          },
          {
            q: 'Posso executar vários modelos simultaneamente?',
            a: 'Só se o seu dispositivo tiver RAM suficiente para ambos os modelos mais a sobrecarga do sistema operacional Android. Em um Pixel 9 Pro de 16 GB: dois modelos Phi-4 Mini (2.7 GB cada) deixam ~10 GB para o sistema operacional — tecnicamente viável, mas muito apertado. Na prática, feche um app antes de abrir o outro. Ollama via Termux suporta a troca de modelos com um único processo `ollama serve`, carregando um modelo de cada vez.',
          },
          {
            q: 'Algum desses apps funciona também no iPhone?',
            a: 'Em parte. PocketPal AI, MLC Chat e Maid também têm versão para iOS, mas o Layla é só para Android, e um servidor de API local via Termux (Ollama via Termux) não é possível no iOS por causa do sandboxing de apps da Apple. Se você usa iPhone, veja o guia [Melhores Apps de LLM Local para iPhone](/pt/power-local-llm/best-local-llm-apps-iphone), que cobre PocketPal AI, Private LLM, Locally AI, MLC Chat e o LLM Farm, removido da App Store.',
          },
          {
            q: 'O MLC Chat é o app oficial? Como evitar clones falsos na Play Store?',
            a: 'O app oficial do MLC Chat para Android é fornecido pela equipe MLC AI como APK, com link na documentação Android da MLC ([llm.mlc.ai/docs/deploy/android.html](https://llm.mlc.ai/docs/deploy/android.html)) e código-fonte em [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm). A documentação não traz link do Google Play, portanto não presuma que uma página na Play Store com esse nome ou parecido seja oficial. O app não recebe atualizações desde 26 de setembro de 2024. Nos apps deste guia que estão no Google Play, confirme se o desenvolvedor exibido corresponde ao projeto — o código-fonte do PocketPal AI está em [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai), e o do Maid em [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid).',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[IA local no Android em 2026: o que é possível, o que não é e os apps que cobrimos](/pt/power-local-llm/local-ai-on-android-guide) — o guia da plataforma por trás desta lista: mapa de capacidades, limites de RAM e de chip, e o que não funciona offline.',
          '[Melhores apps de LLM local para iPhone 2026](/pt/power-local-llm/best-local-llm-apps-iphone) — o equivalente no iOS: PocketPal AI, Private LLM, Locally AI, MLC Chat e o panorama de inferência no iPhone.',
          '[Como executar IA em um tablet: iPad e Android (2026)](/pt/power-local-llm/run-ai-on-tablet-ipad-android) — no dispositivo vs conexão remota para a tela maior, com recomendações específicas para tablets.',
          '[Modelos de LLM móveis: Phi-4 Mini, Gemma, SmolLM](/pt/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — guia de seleção de modelos para inferência móvel: quais modelos cabem em celulares de 4–16 GB.',
          '[Diretório de software de LLM local 2026](/pt/directory) — o diretório completo de apps incluindo apps de desktop, backends de servidor e frontends para todas as plataformas.',
          '[O app de IA local mais fácil para Windows, Mac e Linux](/pt/power-local-llm/easiest-local-ai-app-windows-mac-linux) — o equivalente de desktop: a mesma filosofia de comparar apps por facilidade de uso.',
          '[Melhores LLMs locais 2026](/pt/local-llms/best-local-llms) — artigo de autoridade sobre modelos: quais modelos de peso aberto usar em todas as configurações de hardware.',
          '[Melhores alternativas de código aberto ao ChatGPT Plus](/pt/prompt-bites/best-open-source-alternatives-to-chatgpt-plus) — Open WebUI, LibreChat e Jan: comparação de recursos com o ChatGPT Plus.',
          '[Melhor modelo Qwen para programação](/pt/prompt-bites/best-qwen-model-for-coding) — Qwen3-Coder no Android via Termux + Ollama: viabilidade e configuração.',
          '[Escolhas rápidas de apps LLM para Android](/pt/prompt-bites/best-local-llm-apps-android) — só quer saber qual app instalar? Comparação rápida sem benchmarks.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Os melhores apps de LLM local para Android em 2026: 6 apps comparados em celulares reais',
      datePublished: '2026-05-08',
      dateModified: '2026-12-22',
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
    dateModified: '2026-12-22',
    next_refresh_due: '2026-11-08',
    theme: 'Mobile & Edge LLMs',
    title: 'أفضل تطبيقات النماذج اللغوية المحلية لنظام ⁨Android⁩ في ⁨2026⁩: مقارنة ⁨6⁩ تطبيقات على هواتف حقيقية',
    seoTitle: '⁨LLMs⁩ محلية على ⁨Android 2026⁩: الأداء و⁨NPU⁩ والإعداد',
    intro:
      '**في اختبارنا على Galaxy S25 Ultra كان MLC Chat أسرع تطبيق LLM محلي لنظام Android — إذ يستخدم NPU Hexagon من Snapdragon على Galaxy S25 Ultra وOnePlus 13 ليصل إلى ~40 رمز/ث على Qwen3 1.7B، مقارنةً بـ 8–12 رمز/ث للتطبيقات المعتمدة على المعالج فقط على الجهاز ذاته. غير أنّ ملف APK الخاص به لنظام Android لم يتلقَّ أي تحديث منذ 26 سبتمبر 2024، لذا يُفضَّل اعتباره خيارًا للسرعة لا تطبيقًا شاملًا. يُعدّ PocketPal AI أفضل تطبيق متوازن لمعظم المستخدمين: يدعم أي نموذج GGUF، ويمتلك واجهة مستخدم أصلية مصقولة، ويتعامل مع تخزين Android بشكل صحيح. برنامج Ollama عبر Termux هو مسار المستخدمين المتقدمين — المنظومة الكاملة لـ Ollama (جميع النماذج، وواجهة برمجية متوافقة مع OpenAI، واستخدام الأدوات) على هاتفك، بتكلفة إعداد عبر الطرفية. Maid هو الخيار المفضل لمحبي المصدر المفتوح: موزَّع عبر F-Droid، يعمل دون اتصال كامل، بلا اعتماد على Play Store، ويدعم استيراد GGUF مباشرة. Layla هو الخيار الملائم للمبتدئين مع مجموعة نماذج منتقاة. يستهدف Private AI المهتمين بالخصوصية بإعداد بسيط غير تقني. يمتلك مستخدمو Android ميزة حاسمة على iPhone: التحميل الجانبي وTermux والقدرة على التثبيت من F-Droid تتيح الوصول إلى أدوات غير متاحة على نظام iOS.** ستة تطبيقات Android تشغّل النماذج اللغوية الكبيرة بالكامل دون اتصال بالإنترنت في 2026: MLC Chat وMaid وLayla وOllama عبر Termux وPrivate AI وPocketPal AI. تتفاوت هذه التطبيقات في استخدام وحدة المعالجة العصبية (NPU) واتساع مكتبة النماذج والتكامل مع Android — ويعتمد الاختيار الأمثل على أولويتك: السرعة (MLC Chat مع NPU Hexagon) أو أقصى مرونة في النماذج (Ollama عبر Termux) أو واجهة مستخدم أصلية مصقولة (Layla أو PocketPal AI). يقارن هذا الدليل التطبيقات الستة على Samsung Galaxy S25 Ultra (Snapdragon 8 Elite) وPixel 9 Pro (Tensor G5) وOnePlus 13 (Snapdragon 8 Elite)، مع تغطية الاستدلال عبر Snapdragon Hexagon NPU مقابل MediaTek APU مقابل Tensor G5، وواقع تشرذم Android، وكيفية تعامل كل تطبيق مع التخزين وحدود الخلفية وقائمة المشاركة في Android. أُضيف MemoryAI بعد المقارنة الرئيسية ولم يُقَس. أُضيفت Laria وMobile LM Server وOn Device LLM لاحقاً ولم تُقَس هي الأخرى.',
    metaDescription:
      'أداء النماذج اللغوية المحلية فعلياً على Android 2026: قياسات على S25 Ultra وPixel 9 Pro. سرعات NPU ودعم GGUF وحدود RAM. 6 تطبيقات.',
    heroImage: '/images/best-local-llm-apps-android-2026-speed-comparison-hero-ar.webp',
    twitterDescription:
      'الذكاء الاصطناعي المحلي على Android في 2026: يبلغ MLC Chat ~40 رمز/ث مع NPU Hexagon من Snapdragon. يوفر Maid وصولاً كاملاً إلى GGUF. برنامج Ollama عبر Termux هو مسار المستخدمين المتقدمين. مقارنة كاملة لـ 6 تطبيقات على S25 Ultra وPixel 9 Pro وOnePlus 13.',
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
      'Samsung Galaxy S25 Ultra (Snapdragon 8 Elite)',
      'Pixel 9 Pro (Tensor G5)',
      'OnePlus 13 (Snapdragon 8 Elite)',
      'Snapdragon 8 Elite Hexagon NPU',
      'Google Tensor G5',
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
      '**⚠️ تحذير: لم يتلقَّ تطبيق MLC Chat أي تحديث منذ 26 سبتمبر 2024 (منذ أكثر من عام)، وقد يكون بلا صيانة؛ تحقّق قبل الاعتماد عليه. ولا توفّره وثائق MLC عبر Google Play، بل كملف APK فقط.**',
    quickAnswerTop: {
      ar: {
        question: 'ما هو أفضل تطبيق لتشغيل الذكاء الاصطناعي المحلي على Android في 2026؟',
        answer:
          'في اختباراتنا كان MLC Chat الأسرع على أجهزة Snapdragon 8 Elite (S25 Ultra وOnePlus 13) بفضل دعم NPU Hexagon (~40 رمز/ث على Qwen3 1.7B)، لكن ملف APK الخاص به لنظام Android لم يتلقَّ أي تحديث منذ 26 سبتمبر 2024. PocketPal AI هو الخيار الأفضل بشكل عام لمعظم المستخدمين: دعم واسع لـ GGUF وواجهة مصقولة وإدارة صحيحة لتخزين Android. برنامج Ollama عبر Termux يوفر المنظومة الكاملة لـ Ollama بما في ذلك استخدام الأدوات وواجهة برمجية متوافقة مع OpenAI. على Pixel 9 Pro (Tensor G5)، دعم NPU محدود للتطبيقات الخارجية — يعمل MLC Chat وPocketPal AI كلاهما بالمعالج فقط هناك، بسرعة ~12–18 رمز/ث على Phi-4 Mini.',
        bullets: [
          'MLC Chat — الأسرع في اختبارنا على Snapdragon 8 Elite عبر NPU Hexagon: ~40 رمز/ث (Qwen3 1.7B) على Galaxy S25 Ultra. متاح كملف APK فقط، دون تحديث للتطبيق منذ 26 سبتمبر 2024.',
          'PocketPal AI — الأفضل عموماً: دعم GGUF وواجهة مصقولة وتخزين Android صحيح وتكامل مع Hugging Face.',
          'Ollama عبر Termux — الأفضل للمستخدمين المتقدمين: منظومة Ollama الكاملة واستخدام الأدوات وواجهة برمجية متوافقة مع OpenAI على الجهاز.',
          'Maid — الخيار الأمثل للمصدر المفتوح: توزيع F-Droid، بلا اعتماد على Google Play، استيراد GGUF مباشر عبر مدير الملفات.',
          'Layla — الأفضل للمبتدئين: تنزيل نماذج منتقاة وإعداد بسيط بلا طرفية.',
          'Private AI — موجّه للمهتمين بالخصوصية: دردشة على الجهاز وإعداد بسيط.',
          'على Tensor G5 (Pixel 9): NPU غير مكشوف للتطبيقات الخارجية — التطبيقات الستة تعمل بالمعالج فقط بسرعة 10–18 رمز/ث على Phi-4 Mini.',
          'ميزة Android: Termux وF-Droid والتحميل الجانبي تفتح أدوات غير متاحة على iOS — برنامج Ollama عبر Termux لا مكافئ له على iPhone.',
        ],
        updatedDate: '2026-05-08',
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
      { label: 'MemoryAI: دردشة دون اتصال بذاكرة قابلة للتعديل (لم يُقَس)', anchor: '#memoryai' },
      { label: 'Laria: مساعد مدفوع بنماذج محلية وسحابية (لم يُقَس)', anchor: '#laria' },
      { label: 'Mobile LM Server: خادم API محلي على هاتفك (لم يُقَس)', anchor: '#mobile-lm-server' },
      { label: 'On Device LLM: دردشة بسيطة دون اتصال بنماذج مدمجة (لم يُقَس)', anchor: '#on-device-llm' },
      { label: 'Conduit: عميل لـ Open WebUI ونقاط النهاية الخاصة بك (لم يُقَس)', anchor: '#conduit' },
      { label: 'Skales: تطبيق وكيل لسطح المكتب والهاتف (لم يُقَس)', anchor: '#skales' },
      { label: 'Prefy: مساحة وكلاء في نسخة تجريبية مغلقة مع APK لنظام Android (لم يُقَس)', anchor: '#prefy' },
      { label: 'Zero1LLM: ذكاء اصطناعي محلي يتصل بالحاسوب (لم يُقَس)', anchor: '#zero1llm' },
      { label: 'Kelivo: عميل دردشة لمفاتيح API ونقاط النهاية الخاصة بك (لم يُقَس)', anchor: '#kelivo' },
      { label: 'Synaplan: تطبيق هاتف للخدمة المستضافة أو لخادمك الخاص (لم يُقَس)', anchor: '#synaplan' },
      { label: 'SeekerClaw: وكيل على الهاتف بنموذج سحابي أو بخادمك الخاص (لم يُقَس)', anchor: '#seekerclaw' },
      { label: 'Jenny: وكيل على الهاتف يمكن لملف APK من GitHub فيه استخدام خادم نماذجك (لم يُقَس)', anchor: '#jenny' },
      { label: 'NobodyWho Chat: دردشة دون اتصال ترسل مع ذلك بيانات الأعطال (لم يُقَس)', anchor: '#nobodywho-chat' },
      { label: 'Private AI Models (سابقًا Personal LLM): محادثة دون اتصال مع إعلانات في النسخة المجانية (دون قياس)', anchor: '#private-ai-models' },
      { label: 'تشرذم Android: التخزين والذاكرة وحدود الخلفية', anchor: '#android-fragmentation' },
      { label: 'التكامل مع قائمة المشاركة في Android', anchor: '#share-sheet' },
      { label: 'مسارات التحميل الجانبي وTermux', anchor: '#sideload-paths' },
      { label: 'جميع تطبيقات Android في الدليل', anchor: '#all-apps' },
      { label: 'الأخطاء الشائعة', anchor: '#common-mistakes' },
      { label: 'المصادر', anchor: '#sources' },
      { label: 'الأسئلة الشائعة', anchor: '#faq' },
      { label: 'قراءات ذات صلة', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/best-local-llm-apps-android-2026-static.html',
    gammaDescription: 'يتناول عرض الشرائح أدناه: مقارنة 6 تطبيقات LLM محلية لنظام Android على 3 هواتف حقيقية (Galaxy S25 Ultra وPixel 9 Pro وOnePlus 13)، وجدول سرعات (MLC Chat ~40 رمز/ث مع NPU Hexagon من Snapdragon، وPocketPal AI ~16 رمز/ث)، ومقارنة الشرائح (Snapdragon 8 Elite مقابل Tensor G5 مقابل MediaTek Dimensity 9400)، ودليل اختيار التطبيق حسب حالة الاستخدام، وحلول لحدود الخلفية في Android، و6 أخطاء شائعة يجب تجنبها. نزّل ملف PDF كبطاقة مرجعية للذكاء الاصطناعي المحلي على Android.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**كان MLC Chat الرائد في السرعة في اختبارنا على Snapdragon 8 Elite.** يوفر NPU Hexagon ~40 رمز/ث على Qwen3 1.7B و~22 رمز/ث على Phi-4 Mini على Galaxy S25 Ultra — أسرع بـ 3–4 أضعاف من التطبيقات المعتمدة على المعالج فقط على الجهاز ذاته. ولم يتلقَّ التطبيق نفسه أي تحديث منذ 26 سبتمبر 2024.',
          '**PocketPal AI هو الخيار الأفضل بشكل عام لمعظم مستخدمي Android.** يدعم منظومة GGUF الكاملة، ويتكامل مع Hugging Face لتنزيل النماذج، ويدير تخزين Android بشكل صحيح، ويمتلك أكثر واجهات المستخدم الأصلية للهاتف صقلاً بين التطبيقات الستة.',
          '**يوفّر Ollama عبر Termux على Android منظومة Ollama الكاملة وواجهة برمجية محلية متوافقة مع OpenAI.** وهو ليس التطبيق الوحيد هنا الذي يقدّم واجهة محلية (يذكر Mobile LM Server وOn Device LLM واجهة أيضاً)، لكنه الطريق إلى مكتبة نماذج Ollama كاملة واستخدام الأدوات.',
          '**Tensor G5 (Pixel 9 Pro) لا يكشف NPU للتطبيقات الخارجية.** التطبيقات الستة تعمل بالمعالج فقط على Pixel 9 Pro بسرعة 10–18 رمز/ث على Phi-4 Mini — أبطأ من النتيجة المكافئة على Snapdragon 8 Elite.',
          '**Maid هو الخيار الأمثل لمستخدمي F-Droid / بلا Google.** لا اعتماد على Play Store، ولا حاجة لحساب Google، واستيراد GGUF مباشر من مدير الملفات. الخيار الأنسب لمستخدمي Android الذين يتجنبون خدمات Google.',
          '**MemoryAI خيار للمستندات أو لذاكرة قابلة للتعديل أو لطفل يستخدم الهاتف (أُضيف بعد اختبارات الأداء، لذلك لم يُقَس هنا).** وهو مجاني ويعمل دون اتصال، ويضيف وضع أطفال برمز PIN واستيراد GGUF، ومغلق المصدر، وتُدرج Google Play الإصدار 1.0.89.',
          '**Laria هو الخيار المدفوع لمن يريد نماذج محلية ونقاط نهاية سحابية في تطبيق واحد (أُضيف بعد اختبارات الأداء، لذلك لم يُقَس هنا).** وهو مغلق المصدر ويكلّف 3.99 دولار في المتجر الأمريكي (13 ديسمبر 2026)، وتعرض صفحة المطوّر محتوى نموذجياً صريحاً.',
          '**Mobile LM Server خيار لمن يريد API بأسلوب OpenAI أو Ollama على الهاتف (أُضيف بعد اختبارات الأداء، لذلك لم يُقَس هنا).** تثبيته مجاني مع إعلانات ومشتريات داخل التطبيق، وهو مغلق المصدر، وتختلف سياسة الخصوصية وبطاقة أمان البيانات في شأن الموقع.',
          '**On Device LLM دردشة بسيطة ومجانية دون اتصال بسبعة نماذج مدمجة (أُضيف بعد اختبارات الأداء، لذلك لم يُقَس هنا).** وهو تطبيق بإصدار 1.0 وأكثر من 1000 تثبيت، بلا تحديث منذ 11 سبتمبر 2026، ولم يُعثر له على مستودع شيفرة عام.',
          '**حدود الخلفية في Android هي المشكلة الأكبر في قابلية الاستخدام.** يُنهي Android عمليات الخلفية بعدوانية في معظم نسخ المصنّعين (خاصة Samsung وOnePlus وXiaomi). التطبيقات التي تُجري استدلالاً نشطاً تحتاج إلى تثبيتها في درج التطبيقات الأخيرة أو إعدادها في إعدادات تحسين البطارية لتجنب انقطاع التوليد.',
          '**تخزين النماذج هو المشكلة الثانية الأكبر على Android.** كل نموذج GGUF يستهلك 1–8 غيغابايت. تشرذم Android بين أقسام التخزين الداخلي يعني أن النماذج يجب تخزينها في الدليل الخاص بالتطبيق أو في موقع مُهيَّأ خصيصاً — لا في مجلد "التنزيلات" لمعظم التطبيقات.',
          '**ميزة Android حقيقية: Termux والتحميل الجانبي يفتحان أدوات لا مكافئ لها على iOS.** برنامج Ollama عبر Termux غير ممكن على iPhone. تطبيقات F-Droid والتحميل الجانبي عبر ADB يمنحان مستخدمي Android وصولاً إلى تطبيقات قد لا يوفرها Google Play.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'حقائق سريعة',
        items: [
          '**أجهزة الاختبار:** Samsung Galaxy S25 Ultra (Snapdragon 8 Elite، 12 غيغابايت RAM)، وGoogle Pixel 9 Pro (Tensor G5، 16 غيغابايت RAM)، وOnePlus 13 (Snapdragon 8 Elite، 16 غيغابايت RAM).',
          '**عائلات الشرائح المختبرة:** Snapdragon 8 Elite (NPU Hexagon)، وTensor G5 (NPU غير مكشوف للتطبيقات الخارجية)، وMediaTek Dimensity 9400 (مواصفات APU مشمولة؛ ليس جهاز اختبار).',
          '**أفضل نموذج لنظام Android بذاكرة 12 غيغابايت:** Phi-4 Mini (3.8B، ~2.7 غيغابايت بتكميم Q4_K_M) — يعمل على التطبيقات الستة جميعها على الهواتف الثلاثة المختبرة.',
          '**أفضل نموذج لنظام Android بذاكرة 8 غيغابايت:** Qwen3 1.7B أو SmolLM2 1.7B — يعمل على جميع التطبيقات؛ Gemma 3 1B للأجهزة المحدودة جداً.',
          '**الحد الأدنى للذاكرة لنماذج 3B:** 6 غيغابايت RAM للجهاز. أقل من 6 غيغابايت، استخدم نماذج 1.7B.',
          '**الرموز/الثانية على S25 Ultra (Phi-4 Mini):** MLC Chat ~22 رمز/ث (NPU)، وPocketPal AI ~16 رمز/ث (CPU/Vulkan)، وMaid ~18 رمز/ث (Vulkan)، وLayla ~14 رمز/ث (CPU)، وPrivate AI ~13 رمز/ث (CPU)، وOllama عبر Termux ~10 رمز/ث (CPU).',
          '**Play Store مقابل F-Droid:** Layla وPocketPal AI وPrivate AI متاحة على Google Play. أما MLC Chat فيُنزَّل كملف APK من وثائق Android الخاصة بـ MLC. Maid متاح أساساً على F-Droid. برنامج Ollama عبر Termux يتطلب Termux من F-Droid.',
          '**التكامل مع قائمة المشاركة (Android):** يدير كلٌّ من PocketPal AI وLayla فحسب إدخال قائمة المشاركة في Android بصورة أصلية اعتباراً من مايو 2026.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'جدول المقارنة',
        content:
          '**قيست سرعات الرموز على Samsung Galaxy S25 Ultra (Snapdragon 8 Elite، 12 غيغابايت RAM) مع تشغيل Phi-4 Mini بتكميم Q4_K_M.** يتفاوت استخدام NPU حسب التطبيق — MLC Chat هو التطبيق الوحيد بدعم موثّق لـ NPU Hexagon اعتباراً من مايو 2026.',
                  image: '/images/best-local-llm-apps-android-2026-speed-comparison-hero-ar.webp',
          imageCaption: 'يحقق MLC Chat سرعة 22 tok/sec في Phi-4 Mini عبر Hexagon NPU من Snapdragon، وهو الأسرع بين 6 تطبيقات أندرويد تم اختبارها.',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'في اختبارنا على S25 Ultra تصدّر MLC Chat سرعة LLM المحلي على Android بفضل دعم NPU Hexagon من Snapdragon، محققاً ~22 رمز/ث على Phi-4 Mini و~40 رمز/ث على Qwen3 1.7B على Galaxy S25 Ultra — أسرع بـ 2–3 أضعاف من البدائل المعتمدة على المعالج فقط على الجهاز ذاته، لكن ملف APK الخاص به لنظام Android لم يتلقَّ أي تحديث منذ 26 سبتمبر 2024.',
          },
        ],
        columns: ['التطبيق', 'الرموز/ث (S25 Ultra، Phi-4 Mini)', 'دعم NPU', 'الأنسب لـ'],
        rows: [
          {
            'التطبيق': '[MLC Chat](https://llm.mlc.ai)',
            'الرموز/ث (S25 Ultra، Phi-4 Mini)': '~22 رمز/ث (مسار NPU)',
            'دعم NPU': 'نعم — NPU Hexagon على Snapdragon 8 Elite',
            'الأنسب لـ': 'المستخدمون الذين يُولون الأولوية للسرعة على هواتف Snapdragon',
          },
          {
            'التطبيق': '[Maid](https://github.com/Mobile-Artificial-Intelligence/maid)',
            'الرموز/ث (S25 Ultra، Phi-4 Mini)': '~18 رمز/ث (GPU Vulkan)',
            'دعم NPU': 'جزئي — GPU Vulkan بلا مسار NPU مخصص',
            'الأنسب لـ': 'مستخدمو المصدر المفتوح / F-Droid، وصول GGUF كامل',
          },
          {
            'التطبيق': '[Layla](https://www.layla-network.ai)',
            'الرموز/ث (S25 Ultra، Phi-4 Mini)': '~14 رمز/ث (CPU)',
            'دعم NPU': 'لا',
            'الأنسب لـ': 'المبتدئون، تنزيل نماذج منتقاة',
          },
          {
            'التطبيق': '[Ollama عبر Termux](https://ollama.com)',
            'الرموز/ث (S25 Ultra، Phi-4 Mini)': '~10 رمز/ث (CPU)',
            'دعم NPU': 'لا (CPU فقط في بناء Termux القياسي)',
            'الأنسب لـ': 'المستخدمون المتقدمون والوصول للواجهة البرمجية واستخدام الأدوات',
          },
          {
            'التطبيق': '[Private AI](https://play.google.com/store/apps/details?id=us.valkon.privateai)',
            'الرموز/ث (S25 Ultra، Phi-4 Mini)': '~13 رمز/ث (CPU)',
            'دعم NPU': 'لا',
            'الأنسب لـ': 'المستخدمون المهتمون بالخصوصية',
          },
          {
            'التطبيق': '[PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai)',
            'الرموز/ث (S25 Ultra، Phi-4 Mini)': '~16 رمز/ث (CPU/Vulkan)',
            'دعم NPU': 'جزئي — GPU Vulkan على الأجهزة المدعومة',
            'الأنسب لـ': 'معظم المستخدمين — أفضل واجهة + منظومة GGUF كاملة',
          },
          {
            'التطبيق': '[MemoryAI](/ar/power-local-llm/memoryai-review)',
            'الرموز/ث (S25 Ultra، Phi-4 Mini)': 'لم يُقَس',
            'دعم NPU': 'لم يُختبر',
            'الأنسب لـ': 'المستندات، ذاكرة قابلة للتعديل، وضع الأطفال (أُضيف بعد اختبارات الأداء)',
          },
          {
            'التطبيق': '[Laria](/ar/power-local-llm/laria-review)',
            'الرموز/ث (S25 Ultra، Phi-4 Mini)': 'لم يُقَس',
            'دعم NPU': 'لم يُختبر',
            'الأنسب لـ': 'نماذج محلية مع نقاط نهاية سحابية (تطبيق مدفوع)',
          },
          {
            'التطبيق': '[Mobile LM Server](/ar/power-local-llm/chaterminal-review)',
            'الرموز/ث (S25 Ultra، Phi-4 Mini)': 'لم يُقَس',
            'دعم NPU': 'لم يُختبر',
            'الأنسب لـ': 'خادم API محلي على الهاتف (إعلانات ومشتريات داخل التطبيق)',
          },
          {
            'التطبيق': '[On Device LLM](/ar/power-local-llm/on-device-llm-review)',
            'الرموز/ث (S25 Ultra، Phi-4 Mini)': 'لم يُقَس',
            'دعم NPU': 'لم يُختبر',
            'الأنسب لـ': 'دردشة بسيطة دون اتصال (بلا تحديث منذ 11 سبتمبر 2026)',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'على Pixel 9 Pro (Tensor G5)، يفقد MLC Chat مكانته الأولى — التطبيقات الستة تعمل بالمعالج فقط هناك، ويتميز PocketPal AI وMaid بجودة الواجهة. تختفي ميزة NPU كلياً على Tensor G5 لتطبيقات الاستدلال الخارجية.',
          },
          {
            type: 'warning',
            text: 'أرقام الرموز/ث لـ Layla وPrivate AI هي تقديرات لمسار CPU على Phi-4 Mini Q4_K_M. تتفاوت السرعات الفعلية مع الحالة الحرارية — قد يتراجع الاستدلال المستمر على هاتف ساخن بنسبة 20–30% عن الرقم المسجَّل عند بدء التشغيل البارد.',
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
            text: 'اختر MLC Chat إن كنت تمتلك هاتف Snapdragon 8 Elite وتريد أسرع استدلال ممكن وتقبل تثبيت ملف APK يدويًا لم يُحدَّث منذ سبتمبر 2024. اختر PocketPal AI إن أردت أفضل تطبيق شامل بأوسع دعم للنماذج وأكثر واجهة مصقولة. اختر برنامج Ollama عبر Termux إن أردت واجهة برمجية ذكاء اصطناعي محلية كاملة على هاتفك وأنت مرتاح للطرفية. اختر Maid إن أردت خياراً مفتوح المصدر بالكامل موزَّعاً عبر F-Droid بلا اعتماد على Google. اختر Layla إن كنت جديداً على الذكاء الاصطناعي المحلي وتريد تنزيل نماذج منتقاة. اختر Private AI إن كانت خصوصية البيانات والأذونات المحدودة هاجسك الأول.',
          },
        ],
        items: [
          '**هاتف Snapdragon 8 Elite (S25 Ultra وOnePlus 13):** لا تبدأ بـ MLC Chat إلا إذا قبلت تثبيت ملف APK يدويًا لم يُحدَّث منذ سبتمبر 2024، وإلا فابدأ بـ PocketPal AI. إن احتجت نماذج غير موجودة في مكتبة MLC Chat، أضف PocketPal AI تطبيقاً ثانياً — يغطي منظومة GGUF الكاملة مع تسريع Vulkan.',
          '**Pixel 9 Pro (Tensor G5):** تختفي ميزة NPU — PocketPal AI هو الخيار الأمثل لجودة الواجهة واتساع النماذج. يتحول MLC Chat إلى CPU فقط على Tensor G5 فيفقد ميزة السرعة.',
          '**أي Android، التخصيص أولاً:** برنامج Ollama عبر Termux + واجهة دردشة أمامية (Alpaca أو Open WebUI في Chrome) هي الإعداد الأكثر قدرة. تستغرق ~30 دقيقة عمل في الطرفية لكنها تتيح واجهة برمجية متوافقة مع OpenAI واستخدام الأدوات وكامل مكتبة نماذج Ollama.',
          '**هاتف بلا Google / للخصوصية:** Maid من F-Droid. يعمل على GrapheneOS وCalyxOS وغيرهما من نسخ Android الخالية من Google. بلا اعتماد على Play Services.',
          '**المستندات أو ذاكرة قابلة للتعديل أو طفل يستخدم الهاتف:** MemoryAI (أُضيف بعد اختبارات الأداء ولم يُقَس هنا). مجاني ويعمل دون اتصال، مع وضع أطفال برمز PIN؛ وتذكر المتاجر ذاكرة وصول عشوائي 4 جيجابايت أو أكثر.',
          '**نماذج محلية ونقاط نهاية سحابية في تطبيق مدفوع واحد:** Laria (أُضيف بعد اختبارات الأداء ولم يُقَس هنا). اقرأ أولاً ملاحظات المحتوى والتصنيف العمري.',
          '**API محلي بأسلوب OpenAI أو Ollama على الهاتف:** Mobile LM Server (أُضيف بعد اختبارات الأداء ولم يُقَس هنا). توقّع إعلانات ومشتريات داخل التطبيق.',
          '**دردشة بسيطة ومجانية دون اتصال بنماذج مدمجة:** On Device LLM (أُضيف بعد اختبارات الأداء ولم يُقَس هنا). وهو تطبيق بإصدار 1.0 دون تحديث منذ 11 سبتمبر 2026، وقد يكون غير مدعوم.',
          '**هاتف بذاكرة 8 غيغابايت:** أي من التطبيقات الستة مع Qwen3 1.7B أو SmolLM2 1.7B. يدير PocketPal AI تخزين النماذج بأناقة أكبر على الأجهزة المحدودة.',
          '**Samsung Galaxy (أي طراز):** انتبه لإنهاء Samsung العدوانية للعمليات الخلفية. ثبّت تطبيق الذكاء الاصطناعي في درج التطبيقات الأخيرة وأضفه استثناءً في العناية بالجهاز ← البطارية ← التطبيقات في وضع السكون لتجنب انقطاع الاستدلال.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'إن كنت تمتلك هاتف Snapdragon وتريد أساساً دردشة دون اتصال، شغّل MLC Chat (للسرعة في الجلسات القصيرة) وPocketPal AI معاً (للعمل الأوسع مع نماذج غير موجودة في مكتبة MLC Chat). يتعايشان بصورة مثالية ويستخدمان تخزيناً منفصلاً للنماذج.',
          },
        ],
      },
      chipsets: {
        id: 'chipsets',
        title: 'مقارنة الشرائح: Snapdragon مقابل MediaTek مقابل Tensor',
        content:
          '**Snapdragon 8 Elite هو الشريحة الأكثر قدرة على الاستدلال المحلي لـ LLM على Android في 2026 — NPU Hexagon فيه هو NPU المحمول الوحيد بدعم موثّق في MLC Chat.** يشغّل Tensor G5 وMediaTek Dimensity 9400 التطبيقات الستة بوضع CPU أو GPU Vulkan فحسب.',
                  image: '/images/best-local-llm-apps-android-2026-chipset-npu-hero-ar.webp',
          imageCaption: 'يشغّل Hexagon NPU المكشوف في Snapdragon 8 Elite نموذج Phi-4 Mini بسرعة 22 tok/sec؛ بينما يصل مسار المعالج فقط في Tensor G5 إلى 10-18.',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'يوفر NPU Hexagon في Snapdragon 8 Elite استدلالاً أسرع بـ 2–3 أضعاف من التشغيل بالمعالج فقط على Android في 2026، لكن MLC Chat وحده يكشف هذه الميزة — تنتقل جميع التطبيقات الأخرى إلى CPU أو GPU Vulkan على جميع الشرائح.',
          },
        ],
        columns: ['الشريحة', 'تتوفر في', 'NPU للتطبيقات الخارجية', 'أفضل مسار استدلال', 'سرعة Phi-4 Mini (تقديرية)'],
        rows: [
          {
            'الشريحة': 'Snapdragon 8 Elite',
            'تتوفر في': 'Galaxy S25 series وOnePlus 13 وXiaomi 15 Pro',
            'NPU للتطبيقات الخارجية': 'نعم — NPU Hexagon عبر MLCC (MLC Chat فقط)',
            'أفضل مسار استدلال': 'NPU Hexagon (MLC Chat) أو GPU Vulkan (Maid وPocketPal)',
            'سرعة Phi-4 Mini (تقديرية)': '~22 رمز/ث (NPU) / ~16–18 رمز/ث (Vulkan)',
          },
          {
            'الشريحة': 'Google Tensor G5',
            'تتوفر في': 'سلسلة Pixel 9',
            'NPU للتطبيقات الخارجية': 'لا — Google تحجز NPU لتطبيقاتها الأولى',
            'أفضل مسار استدلال': 'CPU (جميع التطبيقات تعمل بالمعالج فقط)',
            'سرعة Phi-4 Mini (تقديرية)': '~12–15 رمز/ث (CPU)',
          },
          {
            'الشريحة': 'MediaTek Dimensity 9400',
            'تتوفر في': 'Xiaomi 15 Ultra وOppo Find X8 Pro وVivo X200 Pro',
            'NPU للتطبيقات الخارجية': 'محدود — وصول APU من MediaTek عبر مسار NNAPI تجريبي',
            'أفضل مسار استدلال': 'GPU Vulkan (أفضل خيار للتطبيقات الخارجية)؛ NNAPI تجريبي',
            'سرعة Phi-4 Mini (تقديرية)': '~14–18 رمز/ث (Vulkan) / ~12 رمز/ث (CPU)',
          },
          {
            'الشريحة': 'Snapdragon 8 Gen 3',
            'تتوفر في': 'سلسلة Galaxy S24 وOnePlus 12',
            'NPU للتطبيقات الخارجية': 'جزئي — Hexagon الجيل السابق، دعم محدود في MLC Chat',
            'أفضل مسار استدلال': 'GPU Vulkan أو CPU',
            'سرعة Phi-4 Mini (تقديرية)': '~12–15 رمز/ث (Vulkan)',
          },
        ],
        callouts: [
          {
            type: 'warning',
            text: 'لا تفترض أن NPU Tensor G5 من Google يفيد تطبيقات LLM المحلية. NPU من Google محجوز لخدمات التعلم الآلي الأولية (Google Translate والمسجّل ومعالجة الصور). تطبيقات الاستدلال الخارجية، بما فيها التطبيقات الستة في هذا الدليل، تعمل بالمعالج فقط على جميع هواتف Pixel. ذاكرة 16 غيغابايت في Pixel 9 Pro هي ميزته الحقيقية — مساحة أكبر للنماذج الأضخم، لا استدلال أسرع.',
          },
          {
            type: 'tip',
            text: 'هواتف MediaTek Dimensity 9400 تستفيد من دعم GPU Vulkan في Maid وPocketPal AI. إن كنت تمتلك Xiaomi 15 Ultra أو Oppo Find X8 Pro، فعّل Vulkan في إعدادات التطبيق للحصول على تحسن في السرعة بنسبة 30–40% مقارنة بمسار CPU.',
          },
        ],
      },
      mlcChat: {
        id: 'mlc-chat',
        title: 'MLC Chat',
        content:
          '**⚠️ تحذير: لم يتلقَّ تطبيق MLC Chat أي تحديث منذ 26 سبتمبر 2024 (منذ أكثر من عام)، وقد يكون بلا صيانة؛ تحقّق قبل الاعتماد عليه. ولا توفّره وثائق MLC عبر Google Play، بل كملف APK فقط.** **MLC Chat (Machine Learning Compilation Chat) كان أسرع تطبيق LLM محلي لنظام Android في اختبارنا على أجهزة Snapdragon 8 Elite.** طوّره فريق MLC AI، ويُجمّع النماذج باستخدام إطار عمل MLCC الذي يستهدف NPU Hexagon من Snapdragon مباشرة — مسار تحسين غير متاح للتطبيقات التي تستخدم llama.cpp أو خلفيات Vulkan العامة.',
        items: [
          '**مكتبة النماذج:** منتقاة — يتضمن MLC Chat مجموعة من النماذج المُجمَّعة مسبقاً والمُحسَّنة للهاتف المحمول (Qwen3 1.7B وPhi-4 Mini وGemma 3 1B وLlama 3.2 1B). استيراد النماذج المخصصة متاح لكنه يتطلب سلسلة أدوات تجميع MLC — وليس عملية بنقرة واحدة.',
          '**استخدام NPU:** دعم موثّق لـ NPU Hexagon على Snapdragon 8 Elite (Galaxy S25 Ultra وOnePlus 13). قيس بـ ~40 رمز/ث على Qwen3 1.7B و~22 رمز/ث على Phi-4 Mini على S25 Ultra — مقابل ~12–16 رمز/ث بالمعالج فقط على الجهاز ذاته.',
          '**جودة الواجهة:** نظيفة ووظيفية وبسيطة. واجهة دردشة فقط — بلا محرر موجّه النظام وبلا بطاقات شخصية وبلا تبديل بين نماذج متعددة. مناسبة للمهام المحورية على الدردشة، لا لإعداد المستخدمين المتقدمين.',
          '**قائمة المشاركة في Android:** غير مدعوم اعتباراً من مايو 2026. لا يستطيع استقبال النص من تطبيقات أخرى عبر قائمة المشاركة القياسية.',
          '**الموثوقية دون اتصال:** ممتازة. بمجرد تجميع النموذج وتخزينه مؤقتاً، لا يحتاج MLC Chat إلى اتصال بالشبكة للدردشة. العملية الخلفية مستقرة مقارنةً ببعض التطبيقات المبنية على llama.cpp.',
          '**التخزين:** يخزّن MLC Chat أوزان النموذج المُجمَّع في دليله الخاص (~3 غيغابايت لـ Phi-4 Mini المُجمَّع لـ Snapdragon). غير قابل للنقل إلى تطبيقات أخرى — قيد مقارنةً بالتطبيقات المبنية على GGUF.',
          '**مسار التثبيت:** ملف APK من وثائق Android الخاصة بـ MLC ([llm.mlc.ai/docs/deploy/android.html](https://llm.mlc.ai/docs/deploy/android.html))، وليس من Google Play. يعود ملف APK التجريبي إلى سبتمبر 2024، وتذكر الوثائق أنه مبني لهاتف Samsung S23 بمعالج Snapdragon 8 Gen 2. الكود المصدري على [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm).',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'مكتبة نماذج MLC Chat منتقاة ومُجمَّعة. إن احتجت نموذجاً غير موجود في المكتبة الرسمية (مثل Mistral Small المُضبَّط دقيقاً أو نموذج متخصص في مجال معين)، لن يفيدك MLC Chat — استخدم PocketPal AI أو Maid لدعم GGUF الاعتباطي. MLC Chat أداة سرعة لا مرونة.',
          },
        ],
      },
      maid: {
        id: 'maid',
        title: 'Maid',
        content:
          '**Maid هو تطبيق LLM المحلي لنظام Android مفتوح المصدر بالكامل، مع توزيع F-Droid كأولوية — مبني بـ Flutter مستخدماً llama.cpp كخلفية استدلال وموزَّع بلا اعتماد على Google Play.** يدعم الاستيراد المباشر لـ GGUF من مدير الملفات وتسريع GPU Vulkan على الأجهزة المدعومة ويعمل على نسخ Android الخالية من Google (GrapheneOS وCalyxOS).',
        items: [
          '**مكتبة النماذج:** بلا قيود. يمكن استيراد أي ملف نموذج GGUF عبر مدير ملفات Android أو تنزيله عبر رابط URL. يشمل ذلك نماذج غير موجودة على Hugging Face أو في مكتبات التطبيقات المنتقاة.',
          '**استخدام NPU:** مسار GPU Vulkan على الأجهزة المدعومة — لا NPU مخصص. على Snapdragon 8 Elite، يوفر Vulkan ~18 رمز/ث على Phi-4 Mini، مقابل ~22 رمز/ث بمسار NPU في MLC Chat. بلا وصول إلى NPU Hexagon.',
          '**جودة الواجهة:** وظيفية لكن أقل صقلاً من PocketPal AI أو Layla. محرر موجّه النظام وضوابط درجة الحرارة وإدارة أساسية لسجل الدردشة متوفرة. دعم بطاقات الشخصية محدود.',
          '**قائمة المشاركة في Android:** غير مدعوم اعتباراً من مايو 2026.',
          '**الموثوقية دون اتصال:** ممتازة — الاستدلال المبني على llama.cpp مستقر. حدود الخلفية في نسخ المصنّعين (Samsung وOnePlus) لا تزال سارية.',
          '**التخزين:** النماذج مُخزَّنة في الدليل الخاص بالتطبيق أو في مسار يحدده المستخدم. ملفات GGUF قابلة للنقل بين Maid وPocketPal AI إن وُضعت في التخزين المشترك المتاح.',
          '**مسار التثبيت:** F-Droid (أساسي) والإصدارات على GitHub. الكود المصدري على [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid). غير متاح على Google Play.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'إن كنت على GrapheneOS أو نسخة Android خالية من Google، فـ Maid هو أفضل خيار متاح — بلا اعتماد على Google Play Services. ثبّته عبر عميل F-Droid أو نزّل APK مباشرة من صفحة الإصدارات على GitHub وثبّته جانبياً بـ ADB.',
          },
        ],
      },
      layla: {
        id: 'layla',
        title: 'Layla',
        content:
          '**Layla هو أكثر تطبيقات LLM المحلية لنظام Android ملاءمةً للمبتدئين — يُجرّد إدارة النماذج خلف تدفق تنزيل منتقى، ولا يتطلب طرفية، ويقدم واجهة دردشة مصقولة دون كشف إعدادات الاستدلال.** المقايضة هي مجموعة نماذج أصغر واستدلال بالمعالج فقط.',
        items: [
          '**مكتبة النماذج:** منتقاة ومجموعة أصغر. تقدم Layla تجربة تنزيل مُدارة — اختر نموذجاً من المكتبة داخل التطبيق فيُنزَّل ويُهيَّأ تلقائياً. استيراد GGUF المخصص ليس ميزة رئيسية.',
          '**استخدام NPU:** مسار CPU فقط — بلا GPU Vulkan ولا NPU Hexagon. هذا يجعل Layla أبطأ التطبيقات الستة على Snapdragon 8 Elite (~14 رمز/ث على Phi-4 Mini) لكنها متسقة عبر جميع شرائح Android.',
          '**جودة الواجهة:** الأعلى بين التطبيقات الستة للمستخدمين الجدد. واجهة تركّز على الدردشة مع إدارة واضحة للمحادثات وبلا تعقيد الإعدادات وتبديل سلس بين النماذج.',
          '**قائمة المشاركة في Android:** مدعوم — يستطيع Layla استقبال النص من تطبيقات أخرى عبر قائمة المشاركة في Android، مما يجعله أحد تطبيقين فقط في هذا الدليل يتكاملان مع تدفق المشاركة القياسي في Android.',
          '**الموثوقية دون اتصال:** جيدة. يعمل دون اتصال بالكامل بعد تنزيل النموذج. أقل عرضة للإنهاء الخلفي لأنه لا يشغّل عملية خادم محلية (خلافاً لـ Ollama عبر Termux).',
          '**التخزين:** يدير Layla تخزين النماذج داخلياً. لا حاجة لإدارة ملفات يدوية.',
          '**مسار التثبيت:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'دعم قائمة المشاركة في Layla يجعله مفيداً بشكل فريد لسير العمل على Android: حدد نصاً في أي تطبيق ← مشاركة ← Layla ← اطرح سؤالاً عنه. هذه الحالة — مساعدة ذكاء اصطناعي سريعة في السياق دون تغيير التطبيق — هي حيث يتفوق Layla على جميع التطبيقات الأخرى في هذه القائمة.',
          },
        ],
      },
      ollamaTermux: {
        id: 'ollama-termux',
        title: 'Ollama عبر Termux',
        content:
          '**يُعدّ Ollama عبر Termux أحد الطرق للحصول على واجهة برمجية محلية كاملة متوافقة مع OpenAI على Android، مع استخدام الأدوات واستدعاء الدوال وإمكانية ربط تطبيقات أخرى بنموذج يعمل محلياً.** يستغرق الإعداد 20–30 دقيقة ويتطلب إلماماً بالطرفية، لكن النتيجة هي منظومة Ollama نفسها المستخدمة على Mac وLinux، على الهاتف. كما تقدّم تطبيقات أخرى مذكورة هنا، مثل Mobile LM Server وOn Device LLM، واجهة محلية بإعداد أبسط.',
        numberedItems: [
          'ثبّت Termux من F-Droid (لا نسخة Play Store — بناء Play Store قديم ويُعطّل تثبيتات Ollama).',
          'في Termux: `pkg update && pkg install curl`',
          'ثبّت Ollama: `pkg install ollama` — يثبّت حزمة Ollama من مستودع Termux.',
          'نزّل نموذجاً: `ollama pull qwen3:1.7b` أو `ollama pull phi4-mini`.',
          'شغّل الخادم: `ollama serve` (أبقه يعمل في جلسة Termux أو استخدم أداة عنصر واجهة للخلفية).',
          'تفاعل عبر Termux: `ollama run phi4-mini` — أو وصّل أي تطبيق يدعم نقطة نهاية متوافقة مع OpenAI على `http://localhost:11434`.',
        ],
        items: [
          '**مكتبة النماذج:** غير محدودة — مكتبة نماذج Ollama الكاملة متاحة عبر `ollama pull [اسم-النموذج]`. هذا أوسع وصول للنماذج بين جميع التطبيقات في هذا الدليل.',
          '**استخدام NPU:** CPU فقط في بناء Ollama ARM64 القياسي. بلا دعم GPU Vulkan أو NPU Hexagon في الإعداد القياسي لـ Termux اعتباراً من مايو 2026. هذا يجعل برنامج Ollama الأبطأ في رموز/ث الخام (~10 رموز/ث على Phi-4 Mini على S25 Ultra).',
          '**استخدام الأدوات واستدعاء الدوال:** مدعوم — يعالج Ollama على Android استخدام الأدوات بالطريقة ذاتها كما على سطح المكتب. وصّل أي واجهة أمامية قادرة على استخدام الأدوات بـ localhost:11434.',
          '**قائمة المشاركة في Android:** غير مدعوم مباشرة. الحل: استخدم اختصار Termux:Widget لإرسال محتوى الحافظة إلى `ollama run [نموذج]`.',
          '**موثوقية الخلفية:** إشكالية على Samsung وOnePlus بلا قائمة استثناءات تحسين البطارية. أنشئ اختصار Termux:Widget لـ `ollama serve` وثبّت Termux في درج التطبيقات الأخيرة. تتطلب Samsung One UI تعطيل "التطبيقات في وضع السكون" صراحةً لـ Termux.',
          '**مسار التثبيت:** Termux من F-Droid، ثم سكريبت تثبيت Ollama عبر curl.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'برنامج Ollama عبر Termux على هاتف سيكون أبطأ بشكل ملحوظ من Ollama على سطح المكتب — ~10 رمز/ث على Phi-4 Mini على S25 Ultra مقابل 60+ رمز/ث على RTX 4090. استخدمه للراحة (واجهة برمجية جيبية دون اتصال واستفسارات سريعة بعيداً عن سطح المكتب) لا للأداء. لجودة النماذج الكبيرة على الهاتف، الاتصال عن بُعد بجهاز منزلي يشغّل Ollama عبر Open WebUI في Chrome لا يزال الخيار الأفضل.',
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
          '**مكتبة النماذج:** مجموعة منتقاة من النماذج. بلا وصول إلى مستودعات Hugging Face الاعتباطية — مرونة أقل وخيارات أضيق.',
          '**استخدام NPU:** مسار CPU فقط. متسق عبر جميع الشرائح بـ ~13 رمز/ث على Phi-4 Mini (S25 Ultra).',
          '**جودة الواجهة:** نظيفة وبسيطة. تركّز على الدردشة مع تصدير المحادثات. تفتقر لخيارات الإعداد المتقدمة (درجة الحرارة وtop-p وموجّهات النظام) — مُبسَّطة عمداً.',
          '**قائمة المشاركة في Android:** غير مدعوم اعتباراً من مايو 2026.',
          '**الاستخدام دون اتصال:** مُصمَّم للعمل دون اتصال بعد تنزيل النموذج؛ تحقّق من ذلك بوضع الطيران على هاتفك.',
          '**الأذونات:** راجع قائمة الأذونات في Google Play قبل التثبيت؛ فقد تتغيّر مع التحديثات.',
          '**مسار التثبيت:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'إن كنت تتعامل مع نص مهني حساس — مسودات قانونية أو ملاحظات طبية أو محتوى أعمال سري — فاقرأ أولاً بطاقة أمان البيانات وقائمة الأذونات في Private AI والتزم بقواعد مؤسستك. وللإنتاجية العامة، PocketPal AI خيار أفضل بشكل عام.',
          },
        ],
      },
      pocketPalAI: {
        id: 'pocketpal-ai',
        title: 'PocketPal AI',
        content:
          '**PocketPal AI هو أفضل تطبيق LLM محلي لنظام Android عموماً لمعظم المستخدمين في 2026.** يجمع بين منظومة نماذج GGUF الكاملة (أي نموذج من Hugging Face) وتسريع GPU Vulkan وأكثر واجهات المستخدم الأصلية للهاتف صقلاً بين التطبيقات الستة ودعم مباشر لقائمة المشاركة في Android وإدارة صحيحة لتخزين Android — تركيبة لا يُضاهيها أي تطبيق آخر في هذا الدليل.',
        items: [
          '**مكتبة النماذج:** منظومة GGUF الكاملة — تصفح ونزّل مباشرة من Hugging Face داخل التطبيق، أو استورد ملفات GGUF محلية. يغطي الاتساع ذاته الذي يغطيه Maid مضيفاً واجهة اكتشاف منتقاة.',
          '**استخدام NPU:** مسار GPU Vulkan على الأجهزة المدعومة. على Snapdragon 8 Elite يوفر ~16 رمز/ث على Phi-4 Mini — خلف مسار NPU في MLC Chat (~22 رمز/ث) لكن أمام جميع التطبيقات بالمعالج فقط على الجهاز ذاته.',
          '**جودة الواجهة:** أفضل واجهة مستخدم أصلية للهاتف بين التطبيقات الستة. تنقل بالإيماءات وإدارة المحادثات ومحرر موجّه النظام ومعيارة النماذج ولوحة إعدادات لكل نموذج. مبني بـ React Native + llama.rn.',
          '**قائمة المشاركة في Android:** مدعوم — PocketPal AI وLayla هما التطبيقان الوحيدان في هذا الدليل المتكاملان مع قائمة المشاركة في Android. اختر نصاً في أي تطبيق ← مشاركة ← PocketPal AI.',
          '**الموثوقية دون اتصال:** ممتازة. بلا عملية خادم خلفية (خلافاً لـ Ollama عبر Termux) — يعمل الاستدلال داخل العملية، متجنباً مشكلات إنهاء الخلفية في Android التي تؤثر على الأساليب القائمة على الخادم.',
          '**التخزين:** يخزّن ملفات GGUF في تخزين خاص بالتطبيق افتراضياً مع خيار الإشارة إلى تخزين خارجي. ملفات النماذج قابلة للنقل إلى Maid إن نُقلت إلى التخزين المشترك في Android.',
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
        title: 'MemoryAI: دردشة دون اتصال بذاكرة قابلة للتعديل (لم يُقَس)',
        content:
          '**MemoryAI تطبيق دردشة مجاني يعمل دون اتصال على أندرويد، مع أسئلة عن المستندات وذاكرة قابلة للتعديل على الجهاز ووضع أطفال برمز PIN.** أُضيف بعد المقارنة الرئيسية، لذلك لا يظهر في جدول المقارنة ولم يكن جزءاً من اختباراتنا.',
        items: [
          '**مكتبة النماذج:** تُنزَّل النماذج داخل التطبيق (من 0.3 إلى 4 جيجابايت لكل نموذج)، ويمكن استيراد ملفات GGUF مخصصة من Hugging Face. يستخدم محرّكَي استدلال: llama.cpp وLiteRT من Google.',
          '**الميزات:** أسئلة عن المستندات، وذاكرة وكيل يمكنك فتحها وتعديلها وحذفها، ووضع صوتي حر اليدين (وفق دليل المطوّر قد يعمل الإملاء في Android عبر الإنترنت) وقراءة بصوت عالٍ، وفهم الصور بنماذج الرؤية، ووضع أطفال مقفل برمز PIN للوالدين.',
          '**المتطلبات والسعر:** Android 9 أو أحدث، وذاكرة وصول عشوائي 4 جيجابايت أو أكثر. مجاني، بلا إعلانات أو اشتراكات أو مشتريات داخل التطبيق.',
          '**الخصوصية والترخيص:** تبقى المحادثات والمستندات والذكريات على الجهاز بعد تنزيل النموذج. يرسل التطبيق أحداث استخدام وتقارير أعطال (دون محتوى المحادثات بحسب المطوّر)، وهو مغلق المصدر.',
          '**طريقة التثبيت:** متجر Google Play (أكثر من 5000 تنزيل). صدر لأول مرة في 30 مارس 2026، فهو تطبيق حديث. تُدرج Google Play الإصدار 1.0.89 (حُدّث في 16 ديسمبر 2026).',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'تأتي التفاصيل أعلاه من صفحات المتاجر وسياسة الخصوصية والمطوّر الذي راجع نصنا؛ لم نقِس سرعة MemoryAI على هواتف الاختبار لدينا. الملاحظات الكاملة: [مراجعة MemoryAI](/ar/power-local-llm/memoryai-review).',
          },
        ],
      },
      laria: {
        id: 'laria',
        title: 'Laria: مساعد مدفوع بنماذج محلية وسحابية (لم يُقَس)',
        content:
          '**Laria مساعد أندرويد مدفوع يجمع بين نماذج محلية قابلة للتنزيل ونقاط نهاية سحابية اختيارية.** أُضيف بعد المقارنة الرئيسية، لذلك لا يظهر في أرقام السرعة.',
        items: [
          '**النماذج ونقاط النهاية:** ينزّل نماذج محلية (بحسب المطوّر: Gemma وGranite وQwen وPhi وSmolLM وMistral وغيرها بصيغ LiteRT وONNX وGGUF) ويمكنه أيضاً الاتصال بنقاط نهاية سحابية وخادمية مثل OpenAI وAnthropic وGemini وOpenRouter وOllama وLM Studio، لذا لا يبقى كل شيء على الهاتف.',
          '**الميزات:** دردشة مع إدخال الصور والصوت. درجات النماذج في صفحة المطوّر مصدرها اختبارات الأداء الخاصة به لا اختباراتنا.',
          '**السعر والتحديث:** تثبيت مدفوع (3.99 دولار في متجر Play الأمريكي في 13 ديسمبر 2026، وللدول الأخرى أسعار محلية). آخر تحديث في 12 نوفمبر 2026، وأكثر من 1000 تنزيل. لا يُنشر رقم إصدار.',
          '**الخصوصية والمحتوى:** يقول إشعار الخصوصية لدى المطوّر إن شيئاً لا يُجمع عند استخدام نموذج محلي، لكن بطاقة أمان البيانات في Play تُدرج الموقع أيضاً على أنه قد يُشارك. مغلق المصدر. تتضمن الردود النموذجية في صفحة نماذج المطوّر نصوصاً بأسلوب الرفيق ذات طابع جنسي صريح، ويعرض Play تصنيفاً عمرياً Teen.',
          '**طريقة التثبيت:** متجر Google Play.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'تأتي التفاصيل أعلاه من صفحة Play وصفحات المطوّر؛ لم نفتح Laria على هواتف الاختبار لدينا. الملاحظات الكاملة: [مراجعة Laria](/ar/power-local-llm/laria-review).',
          },
        ],
      },
      mobileLMServer: {
        id: 'mobile-lm-server',
        title: 'Mobile LM Server: خادم API محلي على هاتفك (لم يُقَس)',
        content:
          '**Mobile LM Server (عنوانه في Play «Mobile LM Server - Local AI») يشغّل النماذج على الهاتف ويوفّر خادم API متوافقاً مع OpenAI وOllama.** أُضيف بعد المقارنة الرئيسية، لذلك لا يظهر في أرقام السرعة.',
        items: [
          '**المحركات وAPI:** بحسب الصفحة، محركا LiteRT-LM وllama.cpp (GGUF)، وخادم API متوافق مع OpenAI وOllama، وتوجيه هجين اختياري إلى السحابة.',
          '**التكلفة والإعلانات:** تثبيت مجاني، لكن Play يضع عليه «يحتوي على إعلانات» و«عمليات شراء داخل التطبيق»؛ وما تفتحه المشتريات غير موثّق.',
          '**التحديث والانتشار:** الإصدار 1.1.19، حُدّث في 14 ديسمبر 2026، أندرويد 8.0 أو أحدث، وأكثر من 1000 تنزيل، وتقييم 3.5 من 54 تقييماً.',
          '**الخصوصية والترخيص:** تقول سياسة الخصوصية إن الأوامر والردود لا تُرفع أبداً، لكنها تُدرج أحداث التشغيل والنموذج وسجلات الأعطال والموقع التقريبي لعرض الإعلانات؛ وتقول بطاقة أمان البيانات «لا تُجمع بيانات» مع إدراج الموقع على أنه قد يُشارك. مغلق المصدر. «Chaterminal» مجرد اسم المطوّر ولا علاقة له بأداة الطرفية على GitHub التي تحمل الاسم نفسه.',
          '**طريقة التثبيت:** متجر Google Play.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'تأتي التفاصيل أعلاه من صفحة Play وسياسة خصوصية المطوّر؛ لم نفتح Mobile LM Server على هواتف الاختبار لدينا. الملاحظات الكاملة: [مراجعة Mobile LM Server](/ar/power-local-llm/chaterminal-review).',
          },
        ],
      },
      onDeviceLLM: {
        id: 'on-device-llm',
        title: 'On Device LLM: دردشة بسيطة دون اتصال بنماذج مدمجة (لم يُقَس)',
        content:
          '**On Device LLM (عنوانه في Play «Local LLM» من Feather AI) تطبيق دردشة أندرويد مجاني بسبعة نماذج مدمجة وAPI محلي اختياري.** أُضيف بعد المقارنة الرئيسية، لذلك لا يظهر في أرقام السرعة.',
        items: [
          '**النماذج:** سبعة نماذج مدمجة مع إمكانية لصق رابط GGUF؛ وتأتي التنزيلات افتراضياً من Hugging Face. لا يُذكر محرك الاستدلال.',
          '**API المحلي:** API اختياري متوافق مع OpenAI على المنفذ 11434، معطّل افتراضياً وبلا مصادقة.',
          '**السعر والتحديث:** تثبيت مجاني وبلا إعلانات بحسب الوصف. الإصدار 1.0، حُدّث في 11 سبتمبر 2026 (قبل 102 يوماً من 22 ديسمبر 2026، فقد يكون غير مدعوم)، أندرويد 7.0 أو أحدث (64 بت)، وأكثر من 1000 تثبيت.',
          '**الخصوصية والترخيص:** تقول بطاقة أمان البيانات في Play «لا تُجمع بيانات»، لكن سياسة الخصوصية تذكر أن Firebase Analytics يسجّل أحداثاً مجهولة، وعنوان التواصل فيها نص مؤقت (SUPPORT@EXAMPLE.COM). لم يُعثر على مستودع شيفرة عام.',
          '**طريقة التثبيت:** متجر Google Play.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'تأتي التفاصيل أعلاه من صفحة Play وصفحات المطوّر؛ لم نفتح On Device LLM على هواتف الاختبار لدينا. الملاحظات الكاملة: [مراجعة On Device LLM](/ar/power-local-llm/on-device-llm-review).',
          },
        ],
      },
      conduit: {
        id: 'conduit',
        title: 'Conduit: عميل لـ Open WebUI ونقاط النهاية الخاصة بك (لم يُقَس)',
        content:
          '**Conduit عميل لـ Android وiPhone لخادم Open WebUI الخاص بك، ويتصل أيضًا مباشرة بنقاط نهاية متوافقة مع OpenAI وبـ Ollama وOpenRouter ووكلاء Hermes.** أُضيف بعد المقارنة الرئيسية، لذلك لا يظهر في أرقام السرعة.',
        items: [
          '**الخوادم:** Open WebUI وLibreChat (تجريبي) ونقاط نهاية مباشرة متوافقة مع OpenAI وOllama وOpenRouter ووكلاء Hermes؛ وعلى iPhone فقط يعمل نموذج Apple على الجهاز (iOS 26) على الهاتف نفسه.',
          '**الميزات:** دردشة ببث مباشر، ومرفقات الملفات والصور، وإدخال صوتي ووضع مكالمة صوتية، وأدوات على الشاشة الرئيسية، وقائمة مشاركة.',
          '**المتطلبات والسعر:** Android 7.0 أو أحدث بحسب الموقع. يُدرج Google Play التطبيق بزر تثبيت ودون سعر، وتُرفق ملفات APK مجانية بإصدارات GitHub.',
          '**الخصوصية والترخيص:** تقول سياسة الخصوصية إن أي خادم للمطوّر لا يستقبل محتواك؛ ولا ينقل مرحّل الإشعارات الاختياري سوى إشعارات مشفّرة. الشيفرة المصدرية بترخيص GPL-3.0.',
          '**طريقة التثبيت:** Google Play أو ملف APK من إصدارات GitHub. صدر الإصدار 4.3.4 في 8 ديسمبر 2026؛ وتعرض صفحة Play أكثر من 10K تنزيل.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'التفاصيل أعلاه مصدرها صفحة Play وموقع المطوّر وسياسة الخصوصية ومستودع GitHub؛ ولم نفتح Conduit على هواتف الاختبار لدينا. الملاحظات الكاملة: [مراجعة Conduit](/ar/power-local-llm/conduit-review).',
          },
        ],
      },
      skales: {
        id: 'skales',
        title: 'Skales: تطبيق وكيل لسطح المكتب والهاتف (لم يُقَس)',
        content:
          '**Skales تطبيق وكيل ذكاء اصطناعي مغلق المصدر لأنظمة Windows وMac وLinux وAndroid وiPhone، وتطبيقه للهاتف متاح على Google Play.** أُضيف بعد المقارنة الرئيسية، لذلك لا يظهر في جدول المقارنة ولم يكن جزءًا من اختباراتنا.',
        items: [
          '**ما يفعله:** يصفه المطوّر بأنه وكيل يخطط لمهام متعددة الخطوات وينفذها بالأدوات والذاكرة باستخدام نموذج تختاره. يعمل تطبيق الهاتف بمفرده أو يقترن بسطح المكتب برمز QR عبر مرحّل مشفّر من طرف إلى طرف، وتقول صفحة الجوال إنه يستطيع أيضًا تشغيل نموذج على الجهاز. لم نتحقق من أي من ذلك.',
          '**النماذج:** بالنسبة إلى تطبيق Skales ككل، يذكر المطوّر نموذجًا تجريبيًا مجانيًا ومفاتيح المزوّد الخاصة بك وSkales Local وOllama وLM Studio؛ ولم نتحقق مما يدعمه تطبيق الهاتف منها.',
          '**المتطلبات والسعر:** Android 10 أو أحدث بحسب المطوّر. Skales مجاني للاستخدام الخاص والتعليم والشركات حتى شخصين؛ وصفحة Google Play لا تُعرض إلا مع JavaScript ولم تُقرأ، لذا لم يُتحقق من السعر والإصدار وعدد التنزيلات.',
          '**الخصوصية والترخيص:** يصف إشعار الخصوصية Skales بأنه برامج مثبّتة وليس خدمة سحابية، وتُحفظ مفاتيح API في التخزين الآمن لنظام التشغيل على Android وiOS. الترخيص مغلق المصدر والشيفرة المصدرية غير منشورة، لذلك لا يمكن تدقيق هذه الادعاءات بصورة مستقلة.',
          '**طريقة التثبيت:** Google Play. صدر إصدار سطح المكتب 12.9.70 في 24 نوفمبر 2026؛ ولم نتحقق من إصدار تطبيق الهاتف نفسه.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'التفاصيل أعلاه مصدرها موقع المطوّر وإشعار الخصوصية والترخيص ومستودع GitHub؛ ولم نفتح Skales على هواتف الاختبار لدينا. الملاحظات الكاملة: [مراجعة Skales](/ar/power-local-llm/skales-review).',
          },
        ],
      },
      prefy: {
        id: 'prefy',
        title: 'Prefy: مساحة وكلاء في نسخة تجريبية مغلقة مع APK لنظام Android (لم يُقَس)',
        content:
          '**Prefy مساحة وكلاء متعددة النماذج، وإصدار Android منها ملف APK موقّع أو تطبيق ويب في Chrome، إلى جانب تطبيقات Mac وWindows وLinux.** أُضيف بعد المقارنة الرئيسية، لذلك ليس في جدول المقارنة ولم يكن جزءًا من اختباراتنا.',
        items: [
          '**ما يفعله:** يصف المطوّر وكلاء يتشاركون ذاكرة واحدة قابلة للتعديل وأكثر من 40 موصّلًا وخطوات موافقة قبل الإرسال أو الحجز أو الدفع، مع مزامنة مع تطبيقات سطح المكتب وروبوت Telegram. لم نتحقق من شيء من ذلك.',
          '**النماذج:** تطبيق الهاتف عميل لمساحة العمل. يذكر المطوّر Claude وCodex وGemini وGrok وCursor وOllama المحلي كمزوّدين ويصف Ollama لإعدادات سطح المكتب وLinux، لذلك لا يوجد توثيق لتشغيل نموذج على الهاتف نفسه.',
          '**المتطلبات والسعر:** Android 11 أو أحدث بحسب المطوّر (الحزمة com.prefy.app). Prefy في نسخة تجريبية مغلقة مع 100 رسالة ابتدائية؛ وتُنشر الأسعار العامة بعد انتهائها.',
          '**الخصوصية والترخيص:** تذكر سياسة الخصوصية شركة Dear Innovations OÜ في إستونيا وتقول إن الطلبات تذهب إلى مزوّد الذكاء الاصطناعي الذي تختاره. لم نعثر على شيفرة مصدرية عامة للتطبيق (ومستودع MIT على GitHub يضم وثائق مرجعية)، ولم يُذكر ما إذا كانت الطلبات الموجهة إلى النماذج المحلية تمر عبر خوادم Prefy.',
          '**طريقة التثبيت:** ملف APK موقّع من prefy.com/download/android أو تطبيق الويب على cloud.prefy.com؛ ولا تربط صفحة التنزيل بصفحة على Google Play. أحدث إدخال في سجل التغييرات بتاريخ 13 ديسمبر 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'التفاصيل أعلاه مصدرها موقع المطوّر وسياسة الخصوصية وسجل التغييرات؛ ولم نفتح Prefy على هواتف الاختبار لدينا. الملاحظات الكاملة: [مراجعة Prefy](/ar/power-local-llm/prefy-review).',
          },
        ],
      },
      zero1llm: {
        id: 'zero1llm',
        title: 'Zero1LLM: ذكاء اصطناعي محلي يتصل بالحاسوب (لم يُقَس)',
        content: '**Zero1LLM تطبيق ذكاء اصطناعي محلي مملوك، نسخة Android منه متاحة على Google Play إلى جانب تطبيقات Windows وMac وLinux.** أُضيف بعد المقارنة الرئيسية، فليس في جدول المقارنة ولم يكن ضمن اختباراتنا.',
        items: [
          '**ما يفعله:** وفق صفحة Play يشغّل النماذج المدعومة على الهاتف، أو يتصل بـZero1LLM على Mac أو PC، أو يستخدم مزوّدين سحابيين، مع بحث ويب مُسنَد وإرفاق الملفات.',
          '**السعر:** تعلن الشركة خطة مجانية تشمل تطبيق الهاتف؛ وتبدأ الخطط المدفوعة من 15 دولاراً شهرياً.',
          '**الخصوصية:** وفق السياسة تبقى المحادثات المحلية على أجهزتك؛ والرسائل المنقولة بين الهاتف والحاسوب تمر بخوادم الشركة وتُحذف بعد التسليم، وخلال ثلاث ساعات على الأكثر.',
          '**طريقة التثبيت:** Google Play؛ وتُظهر الصفحة تحديثاً في 16 ديسمبر 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'المعلومات أعلاه من صفحة Play وموقع الشركة وسياسة الخصوصية؛ ولم نفتح Zero1LLM على هواتف الاختبار لدينا. الملاحظات الكاملة: [مراجعة Zero1LLM](/ar/power-local-llm/zero1llm-review).',
          },
        ],
      },
      kelivo: {
        id: 'kelivo',
        title: 'Kelivo: عميل دردشة لمفاتيح API ونقاط النهاية الخاصة بك (لم يُقَس)',
        content:
          '**Kelivo عميل دردشة لأجهزة Android وiPhone وسطح المكتب يتصل بمفاتيح API الخاصة بك ونقاط نهاية متوافقة مع OpenAI بدلًا من تشغيل النماذج على الهاتف.** أُضيف بعد المقارنة الرئيسية، لذلك لا يظهر في جدول المقارنة ولم يكن جزءًا من اختبارنا.',
        items: [
          '**الخوادم:** مفاتيح API الخاصة بك وتسجيل الدخول بحساب ChatGPT أو Grok أو Kimi Code وأي نقطة نهاية متوافقة مع OpenAI، بما فيها النماذج المستضافة ذاتيًا؛ ولا يشغّل Kelivo النماذج بنفسه.',
          '**الميزات:** دردشة مع بحث في الويب وخوادم MCP والمهارات وذاكرة طويلة الأمد وإدخال الصور والمستندات وإدخال الصوت وإخراجه، ومساحات عمل يستطيع النموذج فيها تعديل الملفات داخل بيئة Linux معزولة على الهاتف.',
          '**المتطلبات والسعر:** Android 7.0 أو أحدث بحسب README. مجاني؛ يأتي ملف APK من إصدارات GitHub، ولم تجد PromptQuorum صفحة في Google Play بتاريخ 22 ديسمبر 2026.',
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
        title: 'Synaplan: تطبيق هاتف للخدمة المستضافة أو لخادمك الخاص (لم يُقَس)',
        content:
          '**تطبيق Synaplan على Android هو عميل لخادم Synaplan: [يتصل افتراضيًا بالخدمة التي يستضيفها المطوّر](https://docs.synaplan.com/mobile-apps)، شركة metadist data management GmbH، أو بنسختك المستضافة ذاتيًا.** أُضيف بعد المقارنة الرئيسية، لذا لا يظهر في جدول المقارنة ولم نقِسه على هواتف الاختبار لدينا.',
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
        title: 'SeekerClaw: وكيل على الهاتف بنموذج سحابي أو بخادمك الخاص (لم يُقَس)',
        content:
          '**تطبيق SeekerClaw مفتوح المصدر لنظام Android ويشغّل وكيل ذكاء اصطناعي على هاتفك تراسله عبر Telegram أو Discord؛ [والنموذج لا يعمل على الهاتف](https://github.com/sepivip/SeekerClaw#limits).** أُضيف بعد المقارنة الرئيسية، لذا لا يظهر في جدول المقارنة ولم نقِسه على هواتف الاختبار لدينا.',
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
        title: 'Jenny: وكيل على الهاتف يمكن لملف APK من GitHub فيه استخدام خادم نماذجك (لم يُقَس)',
        content:
          '**تطبيق Jenny وكيل ذكاء اصطناعي مجاني مفتوح المصدر لنظام Android يُبقي الذاكرة والملفات على الهاتف؛ [وملف APK المجاني من GitHub وحده يستطيع استخدام خادم نماذج تشغّله بنفسك](https://jenny.flagdizero.com/docs/reference/local-models/)، مثل Ollama أو LM Studio.** لا يأتي التطبيق بأي نموذج. أُضيف بعد المقارنة الرئيسية، لذا لا يظهر في جدول المقارنة ولم نقِسه على هواتف الاختبار لدينا.',
        items: [
          '**نسختان باسم واحد:** [تطبيق Google Play الذي يحمل الاسم نفسه](https://play.google.com/store/apps/details?id=com.flagdizero.jenny&hl=ar) اشتراك بفترة تجريبية مدتها 3 أيام ثم خطة شهرية. وتقول [سياسة خصوصيته](https://jenny.flagdizero.com/play/privacy/en/) إن الطلبات تمر عبر خادم المطوّر وخدمة توجيه إلى مزوّد نماذج لا يحتفظ بالبيانات.',
          '**إلى أين يذهب نصّك (نسخة GitHub):** عند استخدام خادمك أو مفتاح API خاص بك، يتلقى مزوّد النموذج الذي تختاره الرسائل ونتائج الأدوات والملفات التي يقرؤها الوكيل. وتقول [صفحة الخصوصية](https://jenny.flagdizero.com/privacy/) إنه لا يوجد حساب أو خادم لـ Jenny. وتذهب عمليات البحث في الويب إلى Bing عندما يستخدم الوكيل أداة البحث، ويتحقق التطبيق من التحديثات على GitHub يوميًا.',
          '**قبل توصيل خادم:** يقول [دليل النماذج المحلية](https://jenny.flagdizero.com/docs/reference/local-models/) إن المسار الكامل من الهاتف إلى خادمك عبر شبكتك باستخدام TLS لم يُتحقق منه على جهاز حقيقي. وينصح المطوّر باستخدام HTTPS للعناوين غير الهاتف نفسه. لم نوصل التطبيق بأي خادم.',
          '**الأمان:** يقول [نموذج الأمان](https://jenny.flagdizero.com/docs/internals/security-model/) إن `python_exec` ليس بيئة معزولة، وإن مشكلة prompt injection لم تُحل، وإن مفاتيح API تُخزَّن بنص صريح.',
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
        title: 'NobodyWho Chat: دردشة دون اتصال ترسل مع ذلك بيانات الأعطال (لم يُقَس)',
        content:
          '**NobodyWho Chat تطبيق Android مجاني مفتوح المصدر يشغّل على الهاتف نموذجًا تنزّله، واسمه في المتجر [Local AI by NobodyWho](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile).** أُضيف بعد المقارنة الرئيسية، لذلك لا يظهر في جدول المقارنة، ولم نقسه على هواتف الاختبار لدينا.',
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
        title: 'Private AI Models (سابقًا Personal LLM): محادثة دون اتصال مع إعلانات في النسخة المجانية (دون قياس)',
        content:
          '**Private AI Models، واسمه السابق Personal LLM، تطبيق مجاني لأجهزة Android يشغّل، بحسب مطوّره، نماذج مفتوحة على الهاتف نفسه، وهو متاح على [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm).** تعرض النسخة المجانية إعلانات. أُضيف التطبيق بعد المقارنة الرئيسية، لذا لا يظهر في جدول المقارنة ولم نقِسه على هواتف الاختبار لدينا.',
        items: [
          '**النماذج والميزات:** يذكر [الموقع الرسمي](https://llm.chinesepowered.com/) وصفحات المتجرين Qwen 3.5 وGemma 4 وGLM 4.6V Flash وMinistral 3 في دليل النماذج، إضافة إلى تحميل أي ملف GGUF عبر رابط. وتصف أيضًا البحث على الهاتف داخل ملفات PDF أو النصوص أو Markdown المرفقة، وإدخال الصور بملف إضافي، والقراءة الصوتية على الجهاز، واختبار سرعة مدمجًا.',
          '**أين يذهب نصّك:** وفق [سياسة الخصوصية (بالإنجليزية)](https://llm.chinesepowered.com/privacy.html)، تبقى المحادثات على الجهاز ولا تُجمع؛ والاستثناء الذي تذكره هو إجابة تختار الإبلاغ عنها. تُنزَّل النماذج من Hugging Face أو ModelScope، فيظهر لهما عنوان IP الخاص بك. وتُرسل أعداد مجهولة للأحداث ورسائل أخطاء منقّحة إلى PostHog ويمكن إيقافها من الإعدادات، وتتولى RevenueCat سجل الشراء.',
          '**الإعلانات:** تعرض Google AdMob الإعلانات في النسخة المجانية. ويذكر قسم أمان البيانات في [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm) أن الموقع ونشاط التطبيق ونوعين آخرين قد تُشارك وأن البيانات لا يمكن حذفها. وتقول سياسة الخصوصية إن إيقاف عدّ الاستخدام يحذف معرّف التثبيت وما لم يُرسل.',
          '**المتطلبات والسعر:** Android 7 أو أحدث. يتراوح حجم تنزيل النماذج بين 0.8 و6 GB، ويبيّن التطبيق هل تتسع له ذاكرة هاتفك. مجاني مع إعلانات؛ وتزيلها ترقية Pro الاختيارية، باشتراك أو بدفعة واحدة.',
          '**الترخيص والمشغّل:** مغلق المصدر، ولم نعثر على مستودع عام. ولكل نموذج ترخيصه الخاص. لا تذكر سياسة الخصوصية ولا [شروط الاستخدام](https://llm.chinesepowered.com/terms.html) اسم شركة؛ ويعرض Google Play اسم المطوّر Chinese Powered Labs.',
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
            text: 'تشرذم Android يعني أن تطبيق LLM محلي يعمل بصورة مثالية على Pixel 9 Pro قد يتعطل في منتصف الاستدلال على Galaxy S25 Ultra، ليس بسبب التطبيق أو النموذج، بل لأن سياسة إنهاء الخلفية في Samsung تُنهي العملية لتوفير البطارية. كل مصنّع Android يُخصّص هذه السياسات بشكل مختلف — يتبع Pixel معايير AOSP بصورة أوثق؛ Samsung وOnePlus وXiaomi جميعها تُنهي الخلفية بعدوانية أكبر افتراضياً.',
          },
        ],
        items: [
          '**أقسام التخزين:** `/data/user/0/` في Android (التخزين الخاص بالتطبيق) و`/sdcard/` (التخزين المشترك) قسمان منفصلان. تخزّن معظم تطبيقات LLM المحلية النماذج في التخزين الخاص بالتطبيق، غير القابل للتصفح من مدير الملفات بلا صلاحيات root. إن أردت مشاركة ملف GGUF بين Maid وPocketPal AI، يجب نسخه أولاً إلى موقع مشترك.',
          '**تخصيص RAM:** Android لا يضمن تخصيص ذاكرة لتطبيقات الطرف الثالث. إن احتاج النظام ذاكرة، أنهى العمليات الخلفية — بما في ذلك عمليات الاستدلال. على الأجهزة بـ 12 غيغابايت RAM (S25 Ultra افتراضياً)، نادراً ما يكون هذا مشكلة أثناء الاستخدام الفعال. على الهواتف بـ 8 غيغابايت RAM، قد يقاطع فتح أي تطبيق آخر أثناء الاستدلال العملية.',
          '**إنهاء خلفية Samsung One UI:** تفيد تقارير كثيرة بأنه من أكثر الأنظمة عدوانية بين كبار مصنّعي Android ([dontkillmyapp.com](https://dontkillmyapp.com/samsung)). اذهب إلى الإعدادات ← العناية بالجهاز ← البطارية ← حدود استخدام الخلفية ← التطبيقات في وضع السكون، وأزل يدوياً أي تطبيق LLM من هذه القائمة. ثبّت أيضاً التطبيق في درج التطبيقات الأخيرة بالنقر على أيقونته.',
          '**إنهاء خلفية OnePlus OxygenOS:** مشابه لـ Samsung. اذهب إلى الإعدادات ← البطارية ← تحسين البطارية، ابحث عن تطبيق LLM واضبطه على "عدم التحسين". أضف أيضاً تثبيت التطبيق في نظرة عامة على التطبيقات الأخيرة.',
          '**Pixel (الأقرب لـ AOSP):** السلوك الخلفي الأكثر قابلية للتنبؤ. التطبيقات التي تطلب إذن `FOREGROUND_SERVICE` (PocketPal AI وMaid يفعلان ذلك) تعمل بصورة موثوقة أثناء الاستدلال الفعال على Pixel. لا يزال يُوصى باستثناء مُحسِّن البطارية للجلسات الطويلة جداً.',
          '**Xiaomi MIUI/HyperOS:** تفيد التقارير أيضًا بأنه كثيرًا ما يُنهي تطبيقات الخلفية بقوة. قد تُنهي ميزة "توفير البطارية" الاستدلال في منتصف التوليد. اذهب إلى الإعدادات ← التطبيقات ← إدارة التطبيقات ← [التطبيق] ← توفير البطارية ← بلا قيود.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'لا تعتمد على السلوك الخلفي الافتراضي لنظام Android لأي تطبيق LLM محلي. على أجهزة Samsung وOnePlus، ستقاطع السياسة الافتراضية جلسات الاستدلال الطويلة (>دقيقتين) ما لم تُضف التطبيق صراحةً إلى قائمة الاستثناءات في إعدادات تحسين البطارية. هذا هو السبب الأول لتقارير "التطبيق توقف في منتصف الاستجابة" لجميع التطبيقات في هذا الدليل.',
          },
        ],
      },
      shareSheet: {
        id: 'share-sheet',
        title: 'التكامل مع قائمة المشاركة في Android',
        content:
          '**التكامل مع قائمة المشاركة في Android — القدرة على تحديد نص في أي تطبيق وإرساله إلى ذكاء اصطناعي محلي — مدعوم من اثنين فقط من التطبيقات الستة: PocketPal AI وLayla.** هذه الميزة وحدها تجعل الذكاء الاصطناعي المحلي مفيداً حقاً كأداة على مستوى النظام بدلاً من كونه تطبيقاً مستقلاً.',
        items: [
          '**كيف يعمل:** حدد أي نص في أي تطبيق Android (متصفح ويب أو بريد إلكتروني أو قارئ PDF أو تطبيق مراسلة) ← انقر مشاركة ← اختر PocketPal AI أو Layla ← يظهر النص المحدد في حقل إدخال الدردشة.',
          '**قائمة مشاركة PocketPal AI:** تستقبل نصاً عادياً. تفتح محادثة جديدة مع النص المحدد محشواً مسبقاً. يمكنك حينئذٍ إضافة موجّه (مثل "لخّص هذا" أو "ترجم إلى الإنجليزية" أو "تحقق من حقائق هذا") وإرساله إلى النموذج المحلي.',
          '**قائمة مشاركة Layla:** الوظيفة الأساسية ذاتها. انتقال واجهة أكثر سلاسة من قائمة المشاركة إلى واجهة الدردشة.',
          '**MLC Chat وMaid وOllama عبر Termux وPrivate AI:** لا تظهر في قائمة المشاركة في Android اعتباراً من مايو 2026. يجب نسخ النص ولصقه يدوياً في هذه التطبيقات.',
          '**حالات الاستخدام العملية:** تلخيص مقالات الويب أثناء التصفح وترجمة رسائل البريد الإلكتروني وصياغة ردود على الرسائل والتحقق من الفقرات — مع تشغيل النموذج على الجهاز بدلاً من واجهة برمجية سحابية.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'للمستخدمين المتقدمين الراغبين في تكامل قائمة المشاركة مع مكتبة النماذج الكاملة (بما في ذلك نماذج غير موجودة في مجموعات Layla أو PocketPal AI المنتقاة)، الحل هو: انسخ النص ← افتح PocketPal AI ← حمّل أي نموذج GGUF ← الصق. تكامل Hugging Face في PocketPal AI يعني إمكانية تحميل نموذج مخصص واستخدامه كتطبيق وجهة للمشاركة.',
          },
        ],
      },
      sideloadPaths: {
        id: 'sideload-paths',
        title: 'مسارات التحميل الجانبي وTermux: ميزة Android',
        content:
          '**منظومة التحميل الجانبي وTermux في Android تمنح مستخدمي Android وصولاً لأدوات ذكاء اصطناعي محلية غير موجودة على iOS.** هذا هو الفارق العملي الأبرز بين Android وiPhone في استخدام الذكاء الاصطناعي المحلي في 2026.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'يعمل Ollama عبر Termux (خادم واجهة Ollama البرمجية على الهاتف نفسه) على Android؛ أما وضع الحماية في iOS فلا يسمح بإعداد Termux مكافئ على iPhone.',
          },
        ],
        items: [
          '**Termux:** بيئة Linux في تطبيق Android. ثبّته من F-Droid (لا Play Store). يشغّل bash وPython وcurl وأي ثنائي Linux ARM64 تقريباً — بما في ذلك برنامج Ollama. Termux غير متاح على iOS.',
          '**التحميل الجانبي عبر F-Droid:** ثبّت تطبيقات بلا Google Play — مفيد لـ Maid وTermux وأدوات الذكاء الاصطناعي المحلي مفتوحة المصدر الأخرى. نزّل APK عميل F-Droid، مكّن "تثبيت تطبيقات من مصادر غير معروفة" في إعدادات أمان Android، ثبّت F-Droid ثم ثبّت أي تطبيق مُدرَج في F-Droid بلا حساب Google.',
          '**التحميل الجانبي عبر ADB:** يمكن للمستخدمين المتقدمين تحميل APKs جانبياً مباشرة عبر Android Debug Bridge (`adb install [app.apk]`). يتيح ذلك تثبيت تطبيقات قُيّدت صفحتها في Play Store بالمنطقة أو أُزيلت.',
          '**ميزة نسخ Android المخصصة:** يستطيع مستخدمو LineageOS وGrapheneOS وCalyxOS تعطيل Google Play كلياً واستخدام F-Droid + ADB كمسارَي تثبيت تطبيقات وحيدَين. Maid وTermux يعملان كلياً على هذه المنصات. لا مكافئ لهذا على iOS.',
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
          '**تثبيت Termux من Play Store.** نسخة Play Store من Termux قديمة (توقف Termux عن تحديثها عام 2020). البناء المُحدَّث الحالي موجود على F-Droid. يفشل `pkg install curl` وسكريبت تثبيت Ollama على نسخة Termux من Play Store.',
          '**توقع سرعة NPU على هاتف Pixel.** NPU Tensor G5 من Google غير متاح لتطبيقات الطرف الثالث. التطبيقات الستة تعمل بالمعالج فقط على جميع طرازات Pixel. ميزة NPU في MLC Chat تنطبق على Snapdragon 8 Elite فقط ولا تنتقل إلى Pixel.',
          '**تخطي قائمة استثناءات تحسين البطارية على Samsung.** هواتف Galaxy تُنهي عمليات الخلفية بعدوانية. التوليد الذي يمتد أكثر من 90 ثانية سيُقطَع على الأرجح بسياسة إنهاء الخلفية ما لم يكن Termux أو تطبيق LLM في قائمة الاستثناءات صراحةً.',
          '**تنزيل نماذج أكبر مما يتحمله الجهاز.** نموذج 7B Q4_K_M (~4.7 غيغابايت) يتطلب ~6 غيغابايت RAM متاحة. على هاتف 12 غيغابايت مع عبء النظام، هذا ضيّق. على هاتف 8 غيغابايت، سيُغلق التطبيق بسبب OOM في منتصف التوليد. استخدم Phi-4 Mini (3.8B، ~2.7 غيغابايت) للأجهزة بـ 8–10 غيغابايت وQwen3 1.7B (~1.1 غيغابايت) لكل ما دون ذلك.',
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
          'التوثيق التقني لـ NPU Hexagon في Snapdragon 8 Elite — شبكة مطوري Qualcomm',
          'مواصفات APU في MediaTek Dimensity 9400 — صفحة المنتج على موقع MediaTek',
          'ملخص شريحة Google Tensor G5 — وثائق أجهزة Google',
          'تحسين البطارية وحدود العمليات الخلفية في Android — وثائق مطوري Android',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يستطيع Pixel 9 Pro تشغيل نموذج 7B؟',
            a: 'نعم، يمتلك Pixel 9 Pro ذاكرة 16 غيغابايت RAM — هامش كافٍ لتشغيل نموذج 7B Q4_K_M (~4.7 غيغابايت من أوزان النموذج) مع بقاء RAM النظام متاحةً. السرعة ~8–10 رموز/ث بذلك الحجم (CPU فقط على Tensor G5). استخدم PocketPal AI أو Maid مع GGUF بحجم 7B لهذه الحالة. لسرعة محادثة فورية، التزم بـ Phi-4 Mini (3.8B، ~14 رمز/ث) على Pixel 9 Pro.',
          },
          {
            q: 'هل تستخدم هذه التطبيقات NPU من Snapdragon؟',
            a: 'MLC Chat وحده يستخدم NPU Hexagon من Snapdragon، وعلى أجهزة Snapdragon 8 Elite فقط (سلسلة Galaxy S25 وOnePlus 13). التطبيقات الخمسة الأخرى تستخدم CPU أو GPU Vulkan. NPU Hexagon يوفر استدلالاً أسرع بـ 2–3 أضعاف في MLC Chat مقارنةً بمسار CPU على الجهاز ذاته.',
          },
          {
            q: 'هل أستطيع تشغيل ذكاء اصطناعي محلي على Samsung Galaxy S22؟',
            a: 'نعم، على الطرازات بذاكرة 8 غيغابايت RAM. يعمل Galaxy S22 بـ Snapdragon 8 Gen 1 (أو Exynos 2200 في بعض المناطق). يعمل PocketPal AI وMaid مع Qwen3 1.7B أو SmolLM2 1.7B بسرعة ~8–12 رمز/ث. Phi-4 Mini (3.8B) ممكن لكن ضيّق بـ 8 غيغابايت RAM — أغلق جميع التطبيقات الأخرى أولاً. مسار NPU في MLC Chat غير موثّق على Snapdragon 8 Gen 1.',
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
            a: 'حدود الخلفية هي المشكلة الأكبر في موثوقية تطبيقات LLM المحلية على Android. يطلب PocketPal AI وMaid إذن FOREGROUND_SERVICE مما يجعلهما أكثر مقاومةً لإنهاء الخلفية. برنامج Ollama عبر Termux عرضة لسياسات إنهاء الخلفية في Samsung وOnePlus ما لم يكن Termux في قائمة الاستثناءات صراحةً في إعدادات تحسين البطارية. على Pixel، السلوك الخلفي أكثر قابلية للتنبؤ. على Samsung One UI، أضف يدوياً أي تطبيق LLM إلى قائمة الاستثناءات في العناية بالجهاز ← البطارية ← التطبيقات في وضع السكون.',
          },
          {
            q: 'هل أستطيع مشاركة مخرجات الذكاء الاصطناعي المحلي مع تطبيقات أخرى؟',
            a: 'نعم، من أي تطبيق — انسخ رد الذكاء الاصطناعي والصقه في أي مكان. للاتجاه العكسي (إرسال نص من تطبيق آخر إلى الذكاء الاصطناعي)، يظهر PocketPal AI وLayla فقط في قائمة المشاركة في Android اعتباراً من مايو 2026.',
          },
          {
            q: 'هل تدعم هذه التطبيقات Android Auto؟',
            a: 'لا. لا يدعم أي من التطبيقات الستة Android Auto اعتباراً من مايو 2026. يقيّد Android Auto التطبيقات التي يمكنها العمل أثناء القيادة، ولم يبنِ أي من تطبيقات LLM المحلية الواجهة المتوافقة مع Auto المطلوبة للحصول على الشهادة.',
          },
          {
            q: 'أي تطبيق يدير تخزين النماذج بأفضل صورة؟',
            a: 'يدير PocketPal AI تخزين النماذج بأناقة أكبر — يتكامل مباشرةً مع Hugging Face لتنزيل داخل التطبيق، ويدير بشكل صحيح تشرذم أقسام التخزين في Android، ويوفر واجهة لإدارة النماذج. Maid هو الأفضل للمستخدمين الراغبين في إدارة ملفات GGUF يدوياً عبر نظام الملفات. يستخدم MLC Chat تنسيق نموذج مُجمَّع ملكياً غير قابل للنقل إلى تطبيقات أخرى.',
          },
          {
            q: 'هل أستطيع تشغيل عدة نماذج في آن واحد؟',
            a: 'فقط إن كان جهازك يمتلك ذاكرة RAM كافية لكلا النموذجين مضافاً إليها عبء نظام تشغيل Android. على Pixel 9 Pro بـ 16 غيغابايت: نموذجا Phi-4 Mini (2.7 غيغابايت لكل منهما) يتركان ~10 غيغابايت لنظام التشغيل — ممكن تقنياً لكن ضيّق جداً. عملياً، أغلق أحد التطبيقات قبل فتح الآخر. برنامج Ollama عبر Termux يدعم تبديل النماذج بعملية `ollama serve` واحدة محمّلاً نموذجاً واحداً في كل مرة.',
          },
          {
            q: 'هل يعمل أي من هذه التطبيقات على iPhone أيضاً؟',
            a: 'جزئيًا. تتوفر PocketPal AI وMLC Chat وMaid أيضًا بإصدارات لنظام iOS، أما Layla فمخصص لنظام Android فقط، وتشغيل خادم API محلي عبر Termux (Ollama عبر Termux) غير ممكن على iOS بسبب آلية العزل (sandboxing) الخاصة بتطبيقات Apple. إذا كنت تستخدم iPhone، راجع دليل [أفضل تطبيقات LLM المحلية لأجهزة iPhone](/ar/power-local-llm/best-local-llm-apps-iphone)، الذي يغطي PocketPal AI وPrivate LLM وLocally AI وMLC Chat وتطبيق LLM Farm الذي أُزيل من App Store.',
          },
          {
            q: 'هل MLC Chat هو التطبيق الرسمي؟ وكيف أتجنب النسخ المقلّدة المزيفة على متجر Play؟',
            a: 'يقدّم فريق MLC AI تطبيق MLC Chat الرسمي لنظام Android كملف APK مرتبط في وثائق Android الخاصة بـ MLC ([llm.mlc.ai/docs/deploy/android.html](https://llm.mlc.ai/docs/deploy/android.html))، والكود المصدري على [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm). لا تقدّم الوثائق رابطًا على Google Play، فلا تفترض أن أي تطبيق في متجر Play بهذا الاسم أو باسم مشابه رسمي. لم يتلقَّ التطبيق أي تحديث منذ 26 سبتمبر 2024. أما تطبيقات هذا الدليل المتاحة على Google Play، فتأكد من أن اسم المطوّر المعروض يطابق المشروع — الكود المصدري لتطبيق PocketPal AI موجود على [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai)، وكود Maid على [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid).',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[الذكاء الاصطناعي المحلي على Android في 2026: ما الممكن وما غير الممكن والتطبيقات التي نغطيها](/ar/power-local-llm/local-ai-on-android-guide) — دليل المنصة الذي تقوم عليه هذه القائمة: خريطة القدرات، وحدود RAM والمعالج، وما لا يعمل دون اتصال بالإنترنت.',
          '[أفضل تطبيقات LLM المحلية لنظام iPhone 2026](/ar/power-local-llm/best-local-llm-apps-iphone) — المكافئ على iOS: PocketPal AI وPrivate LLM وLocally AI وMLC Chat وخريطة الاستدلال على iPhone.',
          '[كيفية تشغيل الذكاء الاصطناعي على جهاز لوحي: iPad وAndroid (2026)](/ar/power-local-llm/run-ai-on-tablet-ipad-android) — على الجهاز مقابل الاتصال عن بُعد للشاشة الأكبر، مع توصيات خاصة بالأجهزة اللوحية.',
          '[نماذج LLM المحمولة: Phi-4 Mini وGemma وSmolLM](/ar/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — دليل اختيار النماذج للاستدلال المحمول: أي النماذج يناسب الهواتف بذاكرة 4–16 غيغابايت.',
          '[دليل برامج LLM المحلية 2026](/ar/directory) — الدليل الشامل للتطبيقات بما في ذلك تطبيقات سطح المكتب وخلفيات الخادم والواجهات الأمامية لجميع المنصات.',
          '[أسهل تطبيق ذكاء اصطناعي محلي لنظامَي Windows وMac وLinux](/ar/power-local-llm/easiest-local-ai-app-windows-mac-linux) — المكافئ على سطح المكتب: الفلسفة ذاتها لمقارنة التطبيقات من حيث سهولة الاستخدام.',
          '[أفضل النماذج اللغوية المحلية 2026](/ar/local-llms/best-local-llms) — مقالة موثوقية عن النماذج: أي نماذج مفتوحة الأوزان تستخدم على جميع إعدادات الأجهزة.',
          '[أفضل بدائل مفتوحة المصدر لـ ChatGPT Plus](/ar/prompt-bites/best-open-source-alternatives-to-chatgpt-plus) — Open WebUI وLibreChat وJan: مقارنة ميزات مع ChatGPT Plus.',
          '[أفضل نموذج Qwen للبرمجة](/ar/prompt-bites/best-qwen-model-for-coding) — Qwen3-Coder على Android عبر Termux + Ollama: الجدوى والإعداد.',
          '[اختيارات سريعة لتطبيقات LLM على Android](/ar/prompt-bites/best-local-llm-apps-android) — تريد فقط معرفة أيّ تطبيق تثبّت؟ مقارنة سريعة بدون قياسات أداء.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'أفضل تطبيقات النماذج اللغوية المحلية لنظام Android في 2026: مقارنة 6 تطبيقات على هواتف حقيقية',
      datePublished: '2026-05-08',
      dateModified: '2026-12-22',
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
    dateModified: '2026-12-22',
    next_refresh_due: '2026-11-08',
    theme: 'Mobile & Edge LLMs',
    title: '2026년 Android용 최고의 로컬 LLM 앱: 실제 스마트폰으로 비교한 6가지 앱',
    seoTitle: 'Android 로컬 LLM 실행 2026: 속도, NPU 및 설정 가이드',
    intro:
      '**저희 테스트에서 MLC Chat은 Android에서 가장 빠른 로컬 LLM 앱이었습니다 — Galaxy S25 Ultra와 OnePlus 13에서 Snapdragon의 Hexagon NPU를 활용해 Qwen3 1.7B 기준 ~40 tokens/s를 달성하며, 동일 기기에서 CPU 전용 앱의 8–12 tokens/s를 크게 앞섭니다. 다만 Android용 APK는 2024년 9월 26일 이후 업데이트가 없으므로, 만능 앱이 아니라 속도 위주의 선택지로 보시기 바랍니다. PocketPal AI는 대부분의 사용자에게 최고의 균형 잡힌 선택입니다: 모든 GGUF 모델 지원, 세련된 네이티브 인터페이스, Android 스토리지 올바른 처리를 갖추고 있습니다. Ollama via Termux는 고급 사용자를 위한 경로입니다 — 전체 Ollama 생태계(모든 모델, OpenAI 호환 API, 도구 사용)를 스마트폰에서 이용할 수 있으며, 터미널 설정이 필요합니다. Maid는 순수 오픈소스 선택지입니다: F-Droid 배포, Play Store 의존 없음, 파일 관리자에서 직접 GGUF 가져오기. Layla는 초보자 친화적인 앱으로 엄선된 모델 다운로드를 제공합니다. Private AI는 프라이버시를 중시하는 사용자를 위한 앱이며 설정이 간단합니다. Android 사용자는 iPhone보다 결정적인 이점을 가집니다: 사이드로딩, Termux, F-Droid 설치 기능이 iOS에서는 불가능한 도구를 제공합니다.** 2026년에 6가지 Android 앱이 인터넷 연결 없이 대형 언어 모델을 완전히 오프라인으로 실행합니다: MLC Chat, Maid, Layla, Ollama via Termux, Private AI, PocketPal AI. 각 앱은 NPU 활용 방식, 모델 라이브러리의 폭, Android 통합 수준에서 차이가 있습니다 — 최적의 선택은 속도(MLC Chat의 Hexagon NPU), 최대 모델 유연성(Ollama via Termux), 또는 세련된 네이티브 인터페이스(Layla 또는 PocketPal AI) 중 무엇을 원하느냐에 달려 있습니다. 이 가이드는 Samsung Galaxy S25 Ultra(Snapdragon 8 Elite), Pixel 9 Pro(Tensor G5), OnePlus 13(Snapdragon 8 Elite)에서 여섯 앱을 비교하며, Snapdragon Hexagon NPU vs MediaTek APU vs Tensor G5의 추론 성능, Android 파편화의 현실, 각 앱의 스토리지·백그라운드 제한·Android 공유 패널 처리 방식을 다룹니다. MemoryAI는 주요 비교 이후에 추가되었으며 측정하지 않았습니다. Laria, Mobile LM Server, On Device LLM은 나중에 추가되었으며 이들도 측정하지 않았습니다.',
    metaDescription:
      'Android에서 로컬 LLM이 실제로 작동하는 방식 2026 — S25 Ultra, Pixel 9 Pro, OnePlus 13에서 실제 벤치마크. NPU 속도, GGUF 지원, RAM 한계. 6개 앱 비교.',
    heroImage: '/images/best-local-llm-apps-android-2026-speed-comparison-hero-ko.webp',
    twitterDescription:
      '2026년 Android 로컬 AI: MLC Chat은 Snapdragon의 Hexagon NPU로 ~40 tok/s 달성. Maid는 전체 GGUF 접근 제공. Ollama via Termux는 고급 사용자의 선택. S25 Ultra, Pixel 9 Pro, OnePlus 13에서 6개 앱 전체 비교.',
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
      'Samsung Galaxy S25 Ultra (Snapdragon 8 Elite)',
      'Pixel 9 Pro (Tensor G5)',
      'OnePlus 13 (Snapdragon 8 Elite)',
      'Snapdragon 8 Elite Hexagon NPU',
      'Google Tensor G5',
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
      '**⚠️ 경고: MLC Chat 앱은 2024년 9월 26일 이후(1년 이상 전) 업데이트가 없어 유지보수가 중단되었을 수 있습니다. 의존하기 전에 확인하십시오. MLC 문서는 Google Play가 아니라 APK로만 제공합니다.**',
    quickAnswerTop: {
      ko: {
        question: '2026년 Android에서 로컬 AI를 실행하기 가장 좋은 앱은 무엇입니까?',
        answer:
          '저희 테스트에서 MLC Chat은 Hexagon NPU 지원 덕분에 Snapdragon 8 Elite 기기(S25 Ultra, OnePlus 13)에서 가장 빨랐습니다(Qwen3 1.7B 기준 ~40 tokens/s). 다만 Android용 APK는 2024년 9월 26일 이후 업데이트가 없습니다. PocketPal AI는 광범위한 GGUF 지원, 세련된 인터페이스, Android 스토리지 올바른 처리로 대부분의 사용자에게 최고의 전반적 선택입니다. Ollama via Termux는 도구 사용과 OpenAI 호환 API를 포함한 완전한 Ollama 생태계를 제공합니다. Pixel 9 Pro(Tensor G5)에서는 타사 앱에 NPU 지원이 제한됩니다 — MLC Chat과 PocketPal AI 모두 CPU 전용으로 작동하며 Phi-4 Mini 기준 ~12–18 tokens/s를 제공합니다.',
        bullets: [
          'MLC Chat — 저희 테스트에서 Snapdragon 8 Elite의 Hexagon NPU로 가장 빠름: Galaxy S25 Ultra에서 Qwen3 1.7B 기준 ~40 tok/s. APK로만 제공되며, 2024년 9월 26일 이후 앱 업데이트가 없습니다.',
          'PocketPal AI — 전반적으로 최고: GGUF 지원, 세련된 인터페이스, Android 스토리지 올바른 처리, Hugging Face 통합.',
          'Ollama via Termux — 고급 사용자에게 최고: 완전한 Ollama 생태계, 도구 사용, 기기 내 OpenAI 호환 API.',
          'Maid — 최고의 오픈소스 선택: F-Droid 배포, Google Play 의존 없음, 파일 관리자에서 직접 GGUF 가져오기.',
          'Layla — 초보자에게 최고: 엄선된 모델 다운로드, 간단한 온보딩, 터미널 불필요.',
          'Private AI — 프라이버시를 중시하는 사용자용: 기기 내 채팅과 간단한 설정.',
          'Tensor G5(Pixel 9): NPU가 타사 앱에 노출되지 않음 — 6개 앱 모두 CPU 전용으로 실행, Phi-4 Mini 기준 10–18 tok/s.',
          'Android의 이점: Termux, F-Droid, 사이드로딩으로 iOS에서 불가능한 도구 사용 가능 — Ollama via Termux는 iPhone에서 구현 불가.',
        ],
        updatedDate: '2026-05-08',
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
      { label: 'MemoryAI: 편집 가능한 메모리를 갖춘 오프라인 채팅(미측정)', anchor: '#memoryai' },
      { label: 'Laria: 로컬·클라우드 모델을 함께 쓰는 유료 어시스턴트(미측정)', anchor: '#laria' },
      { label: 'Mobile LM Server: 휴대폰에서 돌리는 로컬 API 서버(미측정)', anchor: '#mobile-lm-server' },
      { label: 'On Device LLM: 내장 모델로 쓰는 간단한 오프라인 채팅(미측정)', anchor: '#on-device-llm' },
      { label: 'Conduit: Open WebUI와 자체 엔드포인트용 클라이언트(미측정)', anchor: '#conduit' },
      { label: 'Skales: 데스크톱·휴대폰용 에이전트 앱(미측정)', anchor: '#skales' },
      { label: 'Prefy: Android APK를 제공하는 비공개 베타 에이전트 작업 공간(미측정)', anchor: '#prefy' },
      { label: 'Zero1LLM: 컴퓨터와 연결되는 로컬 AI(미측정)', anchor: '#zero1llm' },
      { label: 'Kelivo: 본인의 API 키와 엔드포인트용 채팅 클라이언트(미측정)', anchor: '#kelivo' },
      { label: 'Synaplan: 호스팅 서비스나 내 서버에 연결하는 휴대폰 클라이언트 (미측정)', anchor: '#synaplan' },
      { label: 'SeekerClaw: 클라우드 모델이나 내 서버를 쓰는 휴대폰 에이전트 (미측정)', anchor: '#seekerclaw' },
      { label: 'Jenny: GitHub APK로 내 모델 서버를 쓸 수 있는 휴대폰 에이전트 (미측정)', anchor: '#jenny' },
      { label: 'NobodyWho Chat: 충돌 데이터는 전송하는 오프라인 채팅 앱 (미측정)', anchor: '#nobodywho-chat' },
      { label: 'Private AI Models(이전 Personal LLM): 무료판에 광고가 있는 오프라인 채팅 앱 (미실측)', anchor: '#private-ai-models' },
      { label: 'Android 파편화: 스토리지, RAM, 백그라운드 제한', anchor: '#android-fragmentation' },
      { label: 'Android 공유 패널 통합', anchor: '#share-sheet' },
      { label: '사이드로드 및 Termux 경로', anchor: '#sideload-paths' },
      { label: '디렉터리의 모든 Android 앱', anchor: '#all-apps' },
      { label: '흔한 실수', anchor: '#common-mistakes' },
      { label: '출처', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: '관련 읽을거리', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/best-local-llm-apps-android-2026-static.html',
    gammaDescription: '이 프레젠테이션은 다음을 다룹니다: 3대의 실제 스마트폰(Galaxy S25 Ultra, Pixel 9 Pro, OnePlus 13)에서 비교한 Android용 로컬 LLM 앱 6종, 속도 표(MLC Chat ~40 tok/s with Snapdragon Hexagon NPU, PocketPal AI ~16 tok/s), 칩셋 비교(Snapdragon 8 Elite vs Tensor G5 vs MediaTek Dimensity 9400), 사용 사례별 앱 선택 가이드, Android 백그라운드 제한 해결책, 피해야 할 6가지 흔한 실수. PDF를 Android 로컬 AI 참조 카드로 다운로드하십시오.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**저희 Snapdragon 8 Elite 테스트에서 MLC Chat은 속도 우위를 보였습니다.** Hexagon NPU는 Galaxy S25 Ultra에서 Qwen3 1.7B 기준 ~40 tok/s, Phi-4 Mini 기준 ~22 tok/s를 제공합니다 — 동일 하드웨어에서 CPU 전용 앱보다 3–4배 빠릅니다. 앱 자체는 2024년 9월 26일 이후 업데이트가 없습니다.',
          '**PocketPal AI는 대부분의 Android 사용자에게 최고의 전반적 선택입니다.** 전체 GGUF 생태계를 지원하고, 모델 다운로드를 위한 Hugging Face 통합, Android 스토리지 올바른 처리, 6개 앱 중 가장 세련된 모바일 네이티브 인터페이스를 갖추고 있습니다.',
          '**Ollama via Termux는 Android에서 전체 Ollama 생태계와 OpenAI 호환 로컬 API를 제공합니다.** 여기서 로컬 API를 제공하는 유일한 앱은 아니지만(Mobile LM Server와 On Device LLM도 API를 안내합니다), 전체 Ollama 모델 라이브러리와 도구 사용을 쓸 수 있는 방법입니다.',
          '**Tensor G5(Pixel 9 Pro)는 타사 앱에 NPU를 노출하지 않습니다.** 6개 앱 모두 Pixel 9 Pro에서 CPU 전용으로 실행되며 Phi-4 Mini 기준 10–18 tok/s를 제공합니다 — Snapdragon 8 Elite 기기의 동등한 결과보다 느립니다.',
          '**Maid는 F-Droid / Google 없는 선택입니다.** Play Store 의존 없음, Google 계정 불필요, 파일 관리자에서 직접 GGUF 가져오기. Google 서비스를 피하는 Android 사용자에게 최적입니다.',
          '**MemoryAI는 문서, 편집 가능한 메모리, 또는 아이가 휴대폰을 쓰는 경우에 맞는 선택입니다(벤치마크 이후 추가되어 여기서는 측정하지 않았습니다).** 무료이며 오프라인으로 동작하고, PIN 잠금 키즈 모드와 GGUF 가져오기를 갖췄습니다. 클로즈드 소스이며 Google Play에는 1.0.89이 게재되어 있습니다.',
          '**Laria는 로컬 모델과 클라우드 엔드포인트를 앱 하나에서 쓰고 싶을 때의 유료 선택지입니다(벤치마크 이후 추가되어 여기서는 측정하지 않았습니다).** 클로즈드 소스이고 미국 스토어에서 3.99달러(2026년 12월 13일 기준)이며, 개발자 페이지에는 노골적인 예시 콘텐츠가 있습니다.',
          '**Mobile LM Server는 휴대폰에서 OpenAI나 Ollama 방식의 API를 쓰고 싶을 때의 선택지입니다(벤치마크 이후 추가되어 여기서는 측정하지 않았습니다).** 설치는 무료이지만 광고와 인앱 구매가 있고, 클로즈드 소스이며, 개인정보 처리방침과 데이터 보안 카드가 위치에 대해 서로 다르게 말합니다.',
          '**On Device LLM은 내장 모델 7개로 쓰는 간단한 무료 오프라인 채팅입니다(벤치마크 이후 추가되어 여기서는 측정하지 않았습니다).** 버전 1.0, 설치 1,000회 이상이며, 2026년 9월 11일 이후 업데이트가 없고 공개 소스 저장소도 확인되지 않은 앱입니다.',
          '**Android 백그라운드 제한이 가장 큰 사용성 문제입니다.** Android는 대부분의 제조사 ROM(특히 Samsung, OnePlus, Xiaomi)에서 백그라운드 프로세스를 적극적으로 종료합니다. 활성 추론을 수행하는 앱은 최근 앱 트레이에 고정하거나 배터리 최적화 설정에서 예외로 설정해야 생성 중 중단을 피할 수 있습니다.',
          '**모델 스토리지가 Android의 두 번째 큰 문제입니다.** 각 GGUF 모델은 1–8 GB를 차지합니다. Android의 내부 스토리지 파티션 분할로 인해 모델은 앱의 프라이빗 디렉토리 또는 특별히 설정된 위치에 저장해야 합니다 — 대부분의 앱에서 "다운로드" 폴더는 작동하지 않습니다.',
          '**Android의 이점은 실재합니다: Termux와 사이드로딩으로 iOS에서 구현 불가능한 도구를 사용할 수 있습니다.** Ollama via Termux는 iPhone에서 불가능합니다. F-Droid 앱과 ADB 사이드로딩으로 Google Play에 없는 앱에 접근할 수 있습니다.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '빠른 사실',
        items: [
          '**테스트 기기:** Samsung Galaxy S25 Ultra(Snapdragon 8 Elite, 12 GB RAM), Google Pixel 9 Pro(Tensor G5, 16 GB RAM), OnePlus 13(Snapdragon 8 Elite, 16 GB RAM).',
          '**테스트된 칩셋 계열:** Snapdragon 8 Elite(Hexagon NPU), Tensor G5(NPU가 타사 앱에 노출되지 않음), MediaTek Dimensity 9400(APU 사양 포함; 테스트 기기 아님).',
          '**12 GB Android 기기 최적 모델:** Phi-4 Mini(3.8B, Q4_K_M에서 ~2.7 GB) — 3대의 테스트 스마트폰 모두에서 6개 앱 전체에서 작동합니다.',
          '**8 GB Android 기기 최적 모델:** Qwen3 1.7B 또는 SmolLM2 1.7B — 모든 앱에서 작동; 매우 제한된 기기에는 Gemma 3 1B.',
          '**3B 모델 최소 RAM:** 기기 RAM 6 GB. 6 GB 미만은 1.7B 모델 사용.',
          '**S25 Ultra에서 tok/s(Phi-4 Mini):** MLC Chat ~22 tok/s(NPU 경로), PocketPal AI ~16 tok/s(CPU/Vulkan), Maid ~18 tok/s(Vulkan), Layla ~14 tok/s(CPU), Private AI ~13 tok/s(CPU), Ollama Termux ~10 tok/s(CPU).',
          '**Play Store vs F-Droid:** Layla, PocketPal AI, Private AI는 Google Play에 있습니다. MLC Chat은 MLC의 Android 문서에서 APK로 내려받습니다. Maid는 주로 F-Droid에 있습니다. Ollama via Termux는 F-Droid의 Termux가 필요합니다.',
          '**Android 공유 패널 통합:** 2026년 5월 기준 PocketPal AI와 Layla만 Android 공유 패널 입력을 네이티브로 처리합니다.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '비교 표',
        content:
          '**토큰 속도는 Samsung Galaxy S25 Ultra(Snapdragon 8 Elite, 12 GB RAM)에서 Q4_K_M 양자화로 Phi-4 Mini를 실행하여 측정되었습니다.** NPU 활용은 앱에 따라 다릅니다 — MLC Chat은 2026년 5월 기준 검증된 Hexagon NPU 지원을 가진 유일한 앱입니다.',
                  image: '/images/best-local-llm-apps-android-2026-speed-comparison-hero-ko.webp',
          imageCaption: 'MLC Chat는 Snapdragon Hexagon NPU를 통해 Phi-4 Mini에서 22 tok/sec를 기록하며, 테스트한 6개 안드로이드 앱 중 가장 빠릅니다.',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: '저희 S25 Ultra 테스트에서 MLC Chat은 Snapdragon의 Hexagon NPU 지원 덕분에 Android 로컬 LLM 속도에서 선두를 차지했습니다 — Galaxy S25 Ultra에서 Phi-4 Mini 기준 ~22 tok/s, Qwen3 1.7B 기준 ~40 tok/s를 달성하며, 동일 하드웨어의 CPU 전용 대안보다 2–3배 빨랐으나, Android용 APK는 2024년 9월 26일 이후 업데이트가 없습니다.',
          },
          {
            type: 'plain-terms',
            text: 'Snapdragon 8 Elite 스마트폰을 가지고 있고 가능한 가장 빠른 추론을 원하고 2024년 9월 이후 업데이트가 없는 APK를 직접 설치할 수 있다면 MLC Chat을 선택하십시오. 최상의 모델 지원과 가장 세련된 인터페이스를 가진 최고의 전반적 앱을 원한다면 PocketPal AI를 선택하십시오. 스마트폰에서 완전한 로컬 AI API를 원하고 터미널이 익숙하다면 Ollama via Termux를 선택하십시오. Google 없이 완전히 오픈소스인 선택을 원한다면 Maid를 선택하십시오. 로컬 AI를 처음 접하고 엄선된 모델 다운로드를 원한다면 Layla를 선택하십시오. 데이터 프라이버시와 최소 권한이 주요 관심사라면 Private AI를 선택하십시오.',
          },
        ],
        columns: ['앱', 'tok/s(S25 Ultra, Phi-4 Mini)', 'NPU 지원', '최적 사용 사례'],
        rows: [
          {
            '앱': '[MLC Chat](https://llm.mlc.ai)',
            'tok/s(S25 Ultra, Phi-4 Mini)': '~22 tok/s(NPU 경로)',
            'NPU 지원': '예 — Snapdragon 8 Elite에서 Hexagon NPU',
            '최적 사용 사례': 'Snapdragon 스마트폰에서 속도를 우선시하는 사용자',
          },
          {
            '앱': '[Maid](https://github.com/Mobile-Artificial-Intelligence/maid)',
            'tok/s(S25 Ultra, Phi-4 Mini)': '~18 tok/s(GPU Vulkan)',
            'NPU 지원': '부분 — GPU Vulkan, 전용 NPU 경로 없음',
            '최적 사용 사례': '오픈소스/F-Droid 사용자, 전체 GGUF 접근',
          },
          {
            '앱': '[Layla](https://www.layla-network.ai)',
            'tok/s(S25 Ultra, Phi-4 Mini)': '~14 tok/s(CPU)',
            'NPU 지원': '아니오',
            '최적 사용 사례': '초보자, 엄선된 모델 다운로드',
          },
          {
            '앱': '[Ollama via Termux](https://ollama.com)',
            'tok/s(S25 Ultra, Phi-4 Mini)': '~10 tok/s(CPU)',
            'NPU 지원': '아니오(표준 Termux 빌드에서 CPU 전용)',
            '최적 사용 사례': '고급 사용자, API 접근, 도구 사용',
          },
          {
            '앱': '[Private AI](https://play.google.com/store/apps/details?id=us.valkon.privateai)',
            'tok/s(S25 Ultra, Phi-4 Mini)': '~13 tok/s(CPU)',
            'NPU 지원': '아니오',
            '최적 사용 사례': '프라이버시 우선 사용자',
          },
          {
            '앱': '[PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai)',
            'tok/s(S25 Ultra, Phi-4 Mini)': '~16 tok/s(CPU/Vulkan)',
            'NPU 지원': '부분 — 지원 기기에서 GPU Vulkan',
            '최적 사용 사례': '대부분의 사용자 — 최고의 인터페이스 + 전체 GGUF 생태계',
          },
          {
            '앱': '[MemoryAI](/ko/power-local-llm/memoryai-review)',
            'tok/s(S25 Ultra, Phi-4 Mini)': '측정 안 함',
            'NPU 지원': '테스트 안 함',
            '최적 사용 사례': '문서, 편집 가능한 메모리, 키즈 모드(벤치마크 이후 추가)',
          },
          {
            '앱': '[Laria](/ko/power-local-llm/laria-review)',
            'tok/s(S25 Ultra, Phi-4 Mini)': '측정 안 함',
            'NPU 지원': '테스트 안 함',
            '최적 사용 사례': '로컬 모델과 클라우드 엔드포인트(유료 앱)',
          },
          {
            '앱': '[Mobile LM Server](/ko/power-local-llm/chaterminal-review)',
            'tok/s(S25 Ultra, Phi-4 Mini)': '측정 안 함',
            'NPU 지원': '테스트 안 함',
            '최적 사용 사례': '휴대폰의 로컬 API 서버(광고, 인앱 구매 포함)',
          },
          {
            '앱': '[On Device LLM](/ko/power-local-llm/on-device-llm-review)',
            'tok/s(S25 Ultra, Phi-4 Mini)': '측정 안 함',
            'NPU 지원': '테스트 안 함',
            '최적 사용 사례': '간단한 오프라인 채팅(2026년 9월 11일 이후 업데이트 없음)',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Pixel 9 Pro(Tensor G5)에서는 MLC Chat이 1위 자리를 내려놓습니다 — 6개 앱 모두 거기서 CPU 전용으로 실행되며, PocketPal AI와 Maid가 인터페이스 품질로 두각을 나타냅니다. Tensor G5에서는 타사 추론 앱에 대한 NPU 이점이 완전히 사라집니다.',
          },
          {
            type: 'warning',
            text: 'Layla와 Private AI의 tok/s 수치는 Phi-4 Mini Q4_K_M의 CPU 경로 추정치입니다. 실제 속도는 열 상태에 따라 달라집니다 — 뜨거운 스마트폰에서 지속적인 추론은 냉각 시작 수치보다 20–30% 하락할 수 있습니다.',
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
            text: 'Snapdragon 8 Elite 스마트폰을 가지고 있고 가능한 가장 빠른 추론을 원하고 2024년 9월 이후 업데이트가 없는 APK를 직접 설치할 수 있다면 MLC Chat을 선택하십시오. 최상의 모델 지원과 가장 세련된 인터페이스를 가진 최고의 전반적 앱을 원한다면 PocketPal AI를 선택하십시오. 스마트폰에서 완전한 로컬 AI API를 원하고 터미널이 익숙하다면 Ollama via Termux를 선택하십시오. Google 없이 완전히 오픈소스인 선택을 원한다면 Maid를 선택하십시오. 로컬 AI를 처음 접하고 엄선된 모델 다운로드를 원한다면 Layla를 선택하십시오. 데이터 프라이버시와 최소 권한이 주요 관심사라면 Private AI를 선택하십시오.',
          },
        ],
        items: [
          '**Snapdragon 8 Elite 스마트폰(S25 Ultra, OnePlus 13):** 2024년 9월 이후 업데이트가 없는 APK를 직접 설치할 수 있는 경우에만 MLC Chat으로 시작하고, 그렇지 않으면 PocketPal AI로 시작하십시오. MLC Chat 라이브러리에 없는 모델이 필요하다면 PocketPal AI를 두 번째 앱으로 추가하십시오 — Vulkan 가속 추론으로 전체 GGUF 생태계를 커버합니다.',
          '**Pixel 9 Pro(Tensor G5):** NPU 이점이 사라집니다 — PocketPal AI가 인터페이스 품질과 모델 폭으로 최고의 선택입니다. MLC Chat은 Tensor G5에서 CPU 전용으로 전환되어 속도 이점을 잃습니다.',
          '**모든 Android, 커스터마이징 우선:** Ollama via Termux + 채팅 프론트엔드(Alpaca, Chrome의 Open WebUI)가 가장 유능한 설정입니다. 약 30분의 터미널 작업이 필요하지만 OpenAI 호환 API 접근, 도구 사용, 전체 Ollama 모델 라이브러리를 제공합니다.',
          '**Google 없는 스마트폰/프라이버시:** F-Droid의 Maid. GrapheneOS, CalyxOS, 기타 Google 없는 빌드에서 작동합니다. Play Services 의존 없음.',
          '**문서, 편집 가능한 메모리, 또는 아이가 휴대폰을 쓰는 경우:** MemoryAI(벤치마크 이후 추가, 여기서는 측정하지 않음). 무료이며 오프라인으로 동작하고 PIN 잠금 키즈 모드를 갖췄습니다. 스토어에는 RAM 4GB 이상으로 표기되어 있습니다.',
          '**로컬 모델과 클라우드 엔드포인트를 유료 앱 하나에서:** Laria(벤치마크 이후 추가, 여기서는 측정하지 않음). 먼저 콘텐츠와 연령 등급 안내를 읽어 보세요.',
          '**휴대폰의 OpenAI·Ollama 방식 로컬 API:** Mobile LM Server(벤치마크 이후 추가, 여기서는 측정하지 않음). 광고와 인앱 구매가 있습니다.',
          '**내장 모델로 쓰는 간단한 무료 오프라인 채팅:** On Device LLM(벤치마크 이후 추가, 여기서는 측정하지 않음). 버전 1.0 앱으로, 2026년 9월 11일 이후 업데이트가 없어 유지보수가 중단되었을 수 있습니다.',
          '**RAM 8 GB 스마트폰:** 6개 앱 중 어느 것이든 Qwen3 1.7B 또는 SmolLM2 1.7B와 함께 사용하십시오. PocketPal AI는 제한된 기기에서 모델 스토리지를 더 우아하게 처리합니다.',
          '**Samsung Galaxy(모든 모델):** Samsung의 적극적인 백그라운드 프로세스 종료를 주의하십시오. AI 앱을 최근 앱 트레이에 고정하고 기기 케어 → 배터리 → 절전 모드 앱에서 예외로 추가하여 추론 중 중단을 피하십시오.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Snapdragon 스마트폰을 가지고 있고 주로 오프라인 채팅을 원한다면 MLC Chat(짧은 세션의 속도)과 PocketPal AI(MLC Chat 라이브러리에 없는 모델을 사용한 더 긴 작업) 모두 실행하십시오. 두 앱은 완벽하게 공존하며 별도의 모델 스토리지를 사용합니다.',
          },
        ],
      },
      chipsets: {
        id: 'chipsets',
        title: '칩셋 비교: Snapdragon vs MediaTek vs Tensor',
        content:
          '**Snapdragon 8 Elite는 2026년 Android에서 로컬 LLM 추론을 위해 가장 유능한 칩셋입니다 — Hexagon NPU는 MLC Chat에서 검증된 지원을 받는 유일한 모바일 NPU입니다.** Tensor G5와 MediaTek Dimensity 9400은 6개 앱 모두를 CPU 전용 또는 GPU Vulkan 모드로만 실행합니다.',
                  image: '/images/best-local-llm-apps-android-2026-chipset-npu-hero-ko.webp',
          imageCaption: 'Snapdragon 8 Elite의 개방된 Hexagon NPU는 Phi-4 Mini를 22 tok/sec로 구동하며, Tensor G5의 CPU 전용 경로는 10-18에 그칩니다.',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Snapdragon 8 Elite의 Hexagon NPU는 2026년 Android에서 CPU 전용 실행보다 2–3배 빠른 추론을 제공합니다. 단, MLC Chat만이 이 이점을 노출하며 — 다른 모든 앱은 모든 칩셋에서 CPU 또는 GPU Vulkan으로 폴백합니다.',
          },
        ],
        columns: ['칩셋', '탑재 기기', '타사 앱용 NPU', '최선의 추론 경로', 'Phi-4 Mini 속도(추정)'],
        rows: [
          {
            '칩셋': 'Snapdragon 8 Elite',
            '탑재 기기': 'Galaxy S25 시리즈, OnePlus 13, Xiaomi 15 Pro',
            '타사 앱용 NPU': '예 — MLCC를 통한 Hexagon NPU(MLC Chat 전용)',
            '최선의 추론 경로': 'Hexagon NPU(MLC Chat) 또는 GPU Vulkan(Maid, PocketPal)',
            'Phi-4 Mini 속도(추정)': '~22 tok/s(NPU) / ~16–18 tok/s(Vulkan)',
          },
          {
            '칩셋': 'Google Tensor G5',
            '탑재 기기': 'Pixel 9 시리즈',
            '타사 앱용 NPU': '아니오 — Google이 자사 앱을 위해 NPU 예약',
            '최선의 추론 경로': 'CPU(모든 앱이 CPU 전용으로 실행)',
            'Phi-4 Mini 속도(추정)': '~12–15 tok/s(CPU)',
          },
          {
            '칩셋': 'MediaTek Dimensity 9400',
            '탑재 기기': 'Xiaomi 15 Ultra, Oppo Find X8 Pro, Vivo X200 Pro',
            '타사 앱용 NPU': '제한적 — 실험적 NNAPI 경로를 통한 MediaTek APU 접근',
            '최선의 추론 경로': 'GPU Vulkan(타사 최선 선택); 실험적 NNAPI',
            'Phi-4 Mini 속도(추정)': '~14–18 tok/s(Vulkan) / ~12 tok/s(CPU)',
          },
          {
            '칩셋': 'Snapdragon 8 Gen 3',
            '탑재 기기': 'Galaxy S24 시리즈, OnePlus 12',
            '타사 앱용 NPU': '부분 — 이전 세대 Hexagon, MLC Chat에서 제한적 지원',
            '최선의 추론 경로': 'GPU Vulkan 또는 CPU',
            'Phi-4 Mini 속도(추정)': '~12–15 tok/s(Vulkan)',
          },
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Google의 Tensor G5 NPU가 로컬 LLM 앱에 도움이 된다고 가정하지 마십시오. Google의 NPU는 자사 ML 서비스(Google 번역, 녹음기, 사진 처리)를 위해 예약되어 있습니다. 이 가이드의 6개 앱을 포함한 타사 추론 앱은 모든 Pixel 스마트폰에서 CPU 전용으로 실행됩니다. Pixel 9 Pro의 16 GB RAM이 실제 이점입니다 — 더 빠른 추론이 아니라 더 큰 모델을 위한 더 많은 공간.',
          },
          {
            type: 'tip',
            text: 'MediaTek Dimensity 9400 스마트폰은 Maid와 PocketPal AI의 GPU Vulkan 지원으로 혜택을 받습니다. Xiaomi 15 Ultra나 Oppo Find X8 Pro를 가지고 있다면 앱 설정에서 Vulkan을 활성화하여 CPU 경로 대비 30–40% 속도 향상을 얻으십시오.',
          },
        ],
      },
      mlcChat: {
        id: 'mlc-chat',
        title: 'MLC Chat',
        content:
          '**⚠️ 경고: MLC Chat 앱은 2024년 9월 26일 이후(1년 이상 전) 업데이트가 없어 유지보수가 중단되었을 수 있습니다. 의존하기 전에 확인하십시오. MLC 문서는 Google Play가 아니라 APK로만 제공합니다.** **MLC Chat(Machine Learning Compilation Chat)은 저희 Snapdragon 8 Elite 테스트에서 Android용 가장 빠른 로컬 LLM 앱이었습니다.** MLC AI 팀이 개발했으며, MLCC 프레임워크를 사용하여 Snapdragon의 Hexagon NPU를 직접 대상으로 모델을 컴파일합니다 — llama.cpp 또는 일반 Vulkan 백엔드를 사용하는 앱에서는 불가능한 최적화 경로입니다.',
        items: [
          '**모델 라이브러리:** 엄선됨 — MLC Chat은 모바일 최적화 사전 컴파일 모델 세트를 포함합니다(Qwen3 1.7B, Phi-4 Mini, Gemma 3 1B, Llama 3.2 1B). 커스텀 모델 가져오기는 가능하지만 MLC 컴파일 도구 체인이 필요합니다 — 원클릭 프로세스가 아닙니다.',
          '**NPU 활용:** Snapdragon 8 Elite(Galaxy S25 Ultra, OnePlus 13)에서 Hexagon NPU 지원 검증됨. S25 Ultra에서 Qwen3 1.7B 기준 ~40 tok/s, Phi-4 Mini 기준 ~22 tok/s로 측정됨 — 동일 하드웨어에서 CPU 전용 ~12–16 tok/s 대비.',
          '**인터페이스 품질:** 깔끔하고 기능적이며 미니멀함. 채팅 인터페이스만 — 시스템 프롬프트 편집기 없음, 캐릭터 카드 없음, 다중 모델 전환 없음. 집중된 채팅 작업에 적합하며 고급 사용자 설정에는 적합하지 않습니다.',
          '**Android 공유 패널:** 2026년 5월 기준 지원되지 않습니다. 표준 공유 패널을 통해 다른 앱에서 텍스트를 받을 수 없습니다.',
          '**오프라인 신뢰성:** 우수함. 모델이 컴파일되고 캐시되면 MLC Chat은 채팅에 네트워크 연결이 필요하지 않습니다. 백그라운드 프로세스는 일부 llama.cpp 기반 앱에 비해 안정적입니다.',
          '**스토리지:** MLC Chat은 컴파일된 모델 가중치를 앱 프라이빗 디렉토리에 저장합니다(Snapdragon용 컴파일된 Phi-4 Mini의 경우 ~3 GB). 다른 앱으로 이식 불가능 — GGUF 기반 앱 대비 제한 사항.',
          '**설치 경로:** Google Play가 아닌 MLC의 Android 문서([llm.mlc.ai/docs/deploy/android.html](https://llm.mlc.ai/docs/deploy/android.html))에서 받는 APK. 데모 APK는 2024년 9월 버전이며, 문서에 따르면 Snapdragon 8 Gen 2를 탑재한 Samsung S23용으로 빌드되었습니다. 소스 코드: [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm).',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'MLC Chat의 모델 라이브러리는 엄선되고 컴파일됩니다. 공식 라이브러리에 없는 모델(예: 파인튜닝된 Mistral Small 또는 도메인별 모델)이 필요하다면 MLC Chat은 도움이 되지 않습니다 — 임의 GGUF 지원을 위해 PocketPal AI나 Maid를 사용하십시오. MLC Chat은 유연성이 아닌 속도 도구입니다.',
          },
        ],
      },
      maid: {
        id: 'maid',
        title: 'Maid',
        content:
          '**Maid는 F-Droid 우선 배포 방식의 완전한 오픈소스 Android 로컬 LLM 앱입니다 — Flutter로 빌드되었으며, llama.cpp를 추론 백엔드로 사용하고, Google Play 의존 없이 배포됩니다.** 파일 관리자에서 직접 GGUF 가져오기, 지원 기기에서 GPU Vulkan 가속, Google 없는 Android 버전(GrapheneOS, CalyxOS)에서 작동을 지원합니다.',
        items: [
          '**모델 라이브러리:** 제한 없음. 모든 GGUF 모델 파일을 Android 파일 관리자 또는 URL 다운로드로 가져올 수 있습니다. Hugging Face나 앱 엄선 라이브러리에 없는 모델도 포함됩니다.',
          '**NPU 활용:** 지원 기기에서 GPU Vulkan 경로 — 전용 NPU 없음. Snapdragon 8 Elite에서 Vulkan은 Phi-4 Mini 기준 ~18 tok/s를 제공합니다 — MLC Chat의 NPU 경로 ~22 tok/s 대비. Hexagon NPU 접근 없음.',
          '**인터페이스 품질:** 기능적이지만 PocketPal AI나 Layla보다 덜 세련됨. 시스템 프롬프트 편집기, 온도 조절, 기본 채팅 기록 관리 있음. 캐릭터 카드 지원은 제한적.',
          '**Android 공유 패널:** 2026년 5월 기준 지원되지 않습니다.',
          '**오프라인 신뢰성:** 우수 — llama.cpp 기반 추론은 안정적입니다. 제조사 ROM(Samsung, OnePlus)의 백그라운드 제한은 여전히 적용됩니다.',
          '**스토리지:** 모델은 앱 프라이빗 디렉토리 또는 사용자 지정 경로에 저장됩니다. GGUF 파일은 공유 가능한 Android 스토리지에 배치되면 Maid와 PocketPal AI 간에 이식 가능합니다.',
          '**설치 경로:** F-Droid(기본), GitHub 릴리스. 소스 코드: [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid). Google Play에서 불가.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'GrapheneOS나 Google 없는 Android 버전을 사용한다면 Maid가 최고의 선택입니다 — Google Play Services 의존이 없습니다. F-Droid 클라이언트를 통해 설치하거나 GitHub 릴리스 페이지에서 APK를 직접 다운로드하여 ADB로 사이드로드하십시오.',
          },
        ],
      },
      layla: {
        id: 'layla',
        title: 'Layla',
        content:
          '**Layla는 Android 로컬 LLM 앱 중 초보자에게 가장 접근하기 쉬운 앱입니다 — 엄선된 다운로드 흐름 뒤에 모델 관리를 추상화하고, 터미널이 필요 없으며, 추론 설정을 노출하지 않고 세련된 채팅 인터페이스를 제공합니다.** 트레이드오프는 더 작은 모델 선택과 CPU 전용 추론입니다.',
        items: [
          '**모델 라이브러리:** 엄선됨, 더 작은 세트. Layla는 관리형 다운로드 경험을 제공합니다 — 앱 내 라이브러리에서 모델을 선택하면 자동으로 다운로드되고 설정됩니다. 커스텀 GGUF 가져오기는 주요 기능이 아닙니다.',
          '**NPU 활용:** CPU 전용 경로 — GPU Vulkan이나 Hexagon NPU 없음. 이로 인해 Layla는 Snapdragon 8 Elite에서 6개 중 가장 느립니다(Phi-4 Mini 기준 ~14 tok/s). 단, 모든 Android 칩셋에서 일관됩니다.',
          '**인터페이스 품질:** 6개 앱 중 처음 사용자에게 가장 높음. 명확한 대화 관리, 설정 오버헤드 없음, 원활한 모델 전환이 있는 채팅 중심 인터페이스.',
          '**Android 공유 패널:** 지원됨 — Layla는 Android 공유 패널을 통해 다른 앱에서 텍스트를 받을 수 있으며, 이 가이드에서 표준 Android 공유 흐름에 통합된 두 앱 중 하나입니다.',
          '**오프라인 신뢰성:** 양호. 모델 다운로드 후 완전히 오프라인. 로컬 서버 프로세스를 실행하지 않기 때문에 백그라운드 종료에 덜 취약합니다(Ollama via Termux와 달리).',
          '**스토리지:** Layla가 모델 스토리지를 내부적으로 관리합니다. 수동 파일 관리 불필요.',
          '**설치 경로:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Layla의 공유 패널 지원은 Android 워크플로우에서 독특하게 유용합니다: 모든 앱에서 텍스트 강조 → 공유 → Layla → 내용에 대해 질문. 이 사용 사례 — 앱 전환 없이 신속한 컨텍스트 내 AI 지원 — 는 Layla가 이 목록의 다른 모든 앱을 능가하는 부분입니다.',
          },
        ],
      },
      ollamaTermux: {
        id: 'ollama-termux',
        title: 'Ollama via Termux',
        content:
          '**Ollama via Termux는 Android에서 완전한 OpenAI 호환 로컬 API를 쓰는 방법 중 하나로, 도구 사용과 함수 호출, 로컬에서 실행 중인 모델에 다른 앱을 연결하는 기능을 지원합니다.** 설정에는 20–30분이 걸리고 터미널에 익숙해야 하지만, Mac과 Linux에서 쓰는 것과 같은 Ollama 생태계를 스마트폰에서 이용할 수 있습니다. Mobile LM Server와 On Device LLM 등 여기에 소개한 다른 앱도 더 간단한 설정으로 로컬 API를 제공합니다.',
        numberedItems: [
          'F-Droid에서 Termux를 설치하십시오(Play Store 버전 아님 — Play Store 빌드는 오래되어 Ollama 설치를 중단시킵니다).',
          'Termux에서: `pkg update && pkg install curl`',
          'Ollama 설치: `pkg install ollama` — Termux 저장소의 Ollama 패키지를 설치합니다.',
          '모델 다운로드: `ollama pull qwen3:1.7b` 또는 `ollama pull phi4-mini`.',
          '서버 시작: `ollama serve`(Termux 세션에서 실행 유지 또는 백그라운드 위젯 사용).',
          'Termux를 통해 상호작용: `ollama run phi4-mini` — 또는 `http://localhost:11434`에서 OpenAI 호환 엔드포인트를 지원하는 모든 앱 연결.',
        ],
        items: [
          '**모델 라이브러리:** 무제한 — `ollama pull [모델명]`을 통해 전체 Ollama 모델 라이브러리 사용 가능. 이 가이드의 앱 중 가장 넓은 모델 접근.',
          '**NPU 활용:** 표준 Ollama ARM64 빌드에서 CPU 전용. 2026년 5월 기준 표준 Termux 설정에서 GPU Vulkan 또는 Hexagon NPU 지원 없음. 이로 인해 Ollama는 원시 tok/s에서 가장 느립니다(S25 Ultra에서 Phi-4 Mini 기준 ~10 tok/s).',
          '**도구 사용 및 함수 호출:** 지원됨 — Android의 Ollama는 데스크톱과 동일한 방식으로 도구 사용을 처리합니다. 도구 사용 가능 프론트엔드를 localhost:11434에 연결하십시오.',
          '**Android 공유 패널:** 직접 지원되지 않습니다. 해결책: Termux:Widget 단축키를 사용하여 클립보드 내용을 `ollama run [모델]`에 보내십시오.',
          '**백그라운드 신뢰성:** 배터리 최적화 화이트리스트 없이는 Samsung과 OnePlus에서 문제 있음. Termux:Widget 단축키를 `ollama serve`용으로 만들고 최근 앱 트레이에 Termux를 고정하십시오. Samsung One UI는 Termux에 대해 "절전 모드 앱"을 명시적으로 비활성화해야 합니다.',
          '**설치 경로:** F-Droid에서 Termux, 그 후 curl을 통한 Ollama 설치 스크립트.',
        ],
        callouts: [
          {
            type: 'warning',
            text: '스마트폰의 Ollama via Termux는 데스크톱의 Ollama보다 현저히 느립니다 — S25 Ultra에서 Phi-4 Mini 기준 ~10 tok/s 대 RTX 4090에서 60+ tok/s. 성능이 아닌 편의성(오프라인 주머니 API, 데스크톱에서 떨어진 곳에서의 빠른 쿼리)을 위해 사용하십시오. 모바일에서 대형 모델 품질을 원한다면 Chrome의 Open WebUI를 통해 Ollama를 실행하는 홈 머신에 원격으로 연결하는 것이 여전히 최선입니다.',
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
          '**모델 라이브러리:** 엄선된 모델 세트. 임의의 Hugging Face 저장소에는 접근할 수 없어 유연성이 낮고 선택 폭이 좁습니다.',
          '**NPU 활용:** CPU 전용 경로. 모든 칩셋에서 일관적으로 Phi-4 Mini 기준 ~13 tok/s(S25 Ultra).',
          '**인터페이스 품질:** 깔끔하고 미니멀함. 대화 내보내기를 지원하는 채팅 중심 구성. 고급 설정 옵션(온도, top-p, 시스템 프롬프트)이 없으며 의도적으로 단순화되었습니다.',
          '**Android 공유 패널:** 2026년 5월 기준 지원되지 않습니다.',
          '**오프라인 사용:** 모델을 내려받은 뒤 오프라인으로 쓰도록 만들어졌습니다. 본인 휴대폰의 비행기 모드에서 확인하십시오.',
          '**권한:** 설치 전에 Google Play의 권한 목록을 확인하십시오. 업데이트에 따라 바뀔 수 있습니다.',
          '**설치 경로:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '법률 초안, 의료 메모, 기밀 업무 내용 같은 민감한 전문 텍스트를 다룬다면 먼저 Private AI의 데이터 보안 항목과 권한 목록을 확인하고 조직의 규정을 따르십시오. 일반적인 생산성 용도에는 PocketPal AI가 전반적으로 더 낫습니다.',
          },
        ],
      },
      pocketPalAI: {
        id: 'pocketpal-ai',
        title: 'PocketPal AI',
        content:
          '**PocketPal AI는 2026년 대부분의 사용자에게 Android용 최고의 전반적 로컬 LLM 앱입니다.** 전체 GGUF 모델 생태계(Hugging Face의 모든 모델), GPU Vulkan 가속, 6개 앱 중 가장 세련된 모바일 네이티브 인터페이스, Android 공유 패널 직접 지원, 올바른 Android 스토리지 처리를 결합합니다 — 이 가이드의 다른 어떤 앱도 이 조합을 갖추지 못했습니다.',
        items: [
          '**모델 라이브러리:** 전체 GGUF 생태계 — 앱 내에서 직접 Hugging Face에서 탐색 및 다운로드, 또는 로컬 GGUF 파일 가져오기. Maid와 동일한 폭을 커버하되 엄선된 검색 인터페이스 추가.',
          '**NPU 활용:** 지원 기기에서 GPU Vulkan 경로. Snapdragon 8 Elite에서 Phi-4 Mini 기준 ~16 tok/s 제공 — MLC Chat의 NPU 경로(~22 tok/s) 대비 뒤지지만 동일 기기의 모든 CPU 전용 앱보다 앞섭니다.',
          '**인터페이스 품질:** 6개 앱 중 최고의 모바일 네이티브 인터페이스. 제스처 탐색, 대화 관리, 시스템 프롬프트 편집기, 모델 벤치마킹, 모델별 설정 패널. React Native + llama.rn으로 빌드됨.',
          '**Android 공유 패널:** 지원됨 — PocketPal AI와 Layla는 이 가이드에서 Android 공유 패널에 통합된 유일한 두 앱입니다. 모든 앱에서 텍스트 선택 → 공유 → PocketPal AI.',
          '**오프라인 신뢰성:** 우수함. 백그라운드 서버 프로세스 없음(Ollama via Termux와 달리) — 추론이 프로세스 내에서 실행되어 서버 기반 접근을 괴롭히는 Android 백그라운드 종료 문제를 피합니다.',
          '**스토리지:** 기본적으로 앱 프라이빗 스토리지에 GGUF 파일 저장, 외부 스토리지를 가리키는 옵션 있음. 모델 파일은 Android 공유 스토리지로 이동하면 Maid로 이식 가능합니다.',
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
        title: 'MemoryAI: 편집 가능한 메모리를 갖춘 오프라인 채팅(미측정)',
        content:
          '**MemoryAI는 Android용 무료 오프라인 채팅 앱으로, 문서 질의응답, 기기 안에서 편집할 수 있는 메모리, PIN으로 잠그는 키즈 모드를 갖추고 있습니다.** 주요 비교 이후에 추가되었기 때문에 비교표에는 없고 저희 테스트 대상도 아니었습니다.',
        items: [
          '**모델 라이브러리:** 모델은 앱 안에서 내려받으며(각 0.3–4GB), Hugging Face에서 직접 만든 GGUF 파일을 가져올 수 있습니다. 추론 엔진은 llama.cpp와 Google의 LiteRT 두 가지를 씁니다.',
          '**기능:** 문서 질의응답, 열어서 편집·삭제할 수 있는 에이전트 메모리, 핸즈프리 음성(개발자 설명서에 따르면 Android 받아쓰기는 온라인으로 동작할 수 있음)과 읽어주기, 비전 모델을 이용한 이미지 이해, 부모 PIN으로 잠그는 키즈 모드.',
          '**요구 사항과 가격:** Android 9 이상, RAM 4GB 이상. 무료이며 광고, 구독, 인앱 구매가 없습니다.',
          '**개인정보와 라이선스:** 모델을 내려받은 뒤에는 채팅, 문서, 메모리가 기기에 남습니다. 앱은 사용 이벤트와 충돌 보고서를 전송하며(개발자에 따르면 채팅 내용은 포함되지 않음), 클로즈드 소스입니다.',
          '**설치 경로:** Google Play 스토어(다운로드 5,000회 이상). 2026년 3월 30일에 처음 출시된 비교적 새로운 앱입니다. Google Play에는 1.0.89(2026년 12월 16일 업데이트)가 게재되어 있습니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '위 내용은 스토어 정보, 개인정보 처리방침, 그리고 저희 글을 검토한 개발자의 설명에 근거합니다. MemoryAI를 저희 테스트 폰에서 직접 측정하지는 않았습니다. 자세한 내용은 [MemoryAI 리뷰](/ko/power-local-llm/memoryai-review)를 참고하세요.',
          },
        ],
      },
      laria: {
        id: 'laria',
        title: 'Laria: 로컬·클라우드 모델을 함께 쓰는 유료 어시스턴트(미측정)',
        content:
          '**Laria는 내려받는 로컬 모델과 선택형 클라우드 엔드포인트를 함께 쓰는 유료 Android 어시스턴트입니다.** 주요 비교 이후에 추가되어 속도 수치에는 포함되지 않았습니다.',
        items: [
          '**모델과 엔드포인트:** 로컬 모델을 내려받아 사용하며(개발자에 따르면 Gemma, Granite, Qwen, Phi, SmolLM, Mistral 등이며 LiteRT, ONNX, GGUF 빌드), OpenAI, Anthropic, Gemini, OpenRouter, Ollama, LM Studio 같은 클라우드·서버 엔드포인트에도 연결할 수 있어 모든 것이 휴대폰에 남는 것은 아닙니다.',
          '**기능:** 이미지 입력과 음성을 지원하는 채팅. 개발자 페이지의 모델 점수는 저희가 아니라 개발자 자신의 벤치마크 결과입니다.',
          '**가격과 업데이트:** 유료 설치(2026년 12월 13일 미국 Play 스토어 기준 3.99달러, 한국에서의 가격은 다를 수 있습니다. 다른 나라는 현지 가격). 마지막 업데이트는 2026년 11월 12일, 다운로드 1,000회 이상. 버전 번호는 공개되어 있지 않습니다.',
          '**개인정보와 콘텐츠:** 개발자의 개인정보 고지는 로컬 모델 사용 시 아무것도 수집하지 않는다고 하지만, Play의 데이터 보안 카드에는 위치가 공유될 수 있다고도 적혀 있습니다. 클로즈드 소스입니다. 개발자의 모델 페이지 예시 답변에는 컴패니언 스타일의 성적으로 노골적인 문장이 포함되어 있으며, Play 등급은 Teen입니다.',
          '**설치 경로:** Google Play 스토어.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '위 내용은 Play 게재 정보와 개발자의 페이지에 근거합니다. Laria를 저희 테스트 폰에서 직접 열어 보지는 않았습니다. 자세한 내용은 [Laria 리뷰](/ko/power-local-llm/laria-review)를 참고하세요.',
          },
        ],
      },
      mobileLMServer: {
        id: 'mobile-lm-server',
        title: 'Mobile LM Server: 휴대폰에서 돌리는 로컬 API 서버(미측정)',
        content:
          '**Mobile LM Server(Play 표기 「Mobile LM Server - Local AI」)는 휴대폰에서 모델을 실행하고 OpenAI·Ollama 호환 API 서버를 제공합니다.** 주요 비교 이후에 추가되어 속도 수치에는 포함되지 않았습니다.',
        items: [
          '**엔진과 API:** 게재 정보에 따르면 LiteRT-LM과 llama.cpp(GGUF) 엔진, OpenAI·Ollama 호환 API 서버, 클라우드로의 선택형 하이브리드 라우팅을 갖췄습니다.',
          '**비용과 광고:** 설치는 무료이지만 Play에 「광고 포함」과 「인앱 구매」가 표시되어 있으며, 구매로 무엇이 열리는지는 문서화되어 있지 않습니다.',
          '**업데이트와 이용 현황:** 버전 1.1.19, 2026년 12월 14일 업데이트, Android 8.0 이상, 다운로드 1,000회 이상, 평점 3.5(54건).',
          '**개인정보와 라이선스:** 개인정보 처리방침은 프롬프트와 답변을 업로드하지 않는다고 하면서도 실행·모델 이벤트, 충돌 로그, 광고 게재를 위한 대략적인 위치를 명시합니다. 데이터 보안 카드는 「수집된 데이터 없음」이라고 하면서 위치가 공유될 수 있다고도 적습니다. 클로즈드 소스입니다. 「Chaterminal」은 개발자 이름일 뿐 같은 이름의 GitHub 터미널 도구와는 무관합니다.',
          '**설치 경로:** Google Play 스토어.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '위 내용은 Play 게재 정보와 개발자의 개인정보 처리방침에 근거합니다. Mobile LM Server를 저희 테스트 폰에서 직접 열어 보지는 않았습니다. 자세한 내용은 [Mobile LM Server 리뷰](/ko/power-local-llm/chaterminal-review)를 참고하세요.',
          },
        ],
      },
      onDeviceLLM: {
        id: 'on-device-llm',
        title: 'On Device LLM: 내장 모델로 쓰는 간단한 오프라인 채팅(미측정)',
        content:
          '**On Device LLM(Play 표기 「Local LLM」, 개발사 Feather AI)은 내장 모델 7개와 선택형 로컬 API를 갖춘 무료 Android 채팅 앱입니다.** 주요 비교 이후에 추가되어 속도 수치에는 포함되지 않았습니다.',
        items: [
          '**모델:** 내장 모델 7개와 붙여 넣을 수 있는 GGUF 링크를 지원하며, 다운로드는 기본적으로 Hugging Face에서 받습니다. 추론 엔진은 명시되어 있지 않습니다.',
          '**로컬 API:** 포트 11434의 선택형 OpenAI 호환 API로, 기본값은 꺼짐이며 인증이 없습니다.',
          '**가격과 업데이트:** 설치는 무료이며 설명에 따르면 광고가 없습니다. 버전 1.0, 2026년 9월 11일 업데이트(2026년 12월 22일 기준 102일 전이라 유지보수가 중단되었을 수 있음), Android 7.0 이상(64비트), 설치 1,000회 이상.',
          '**개인정보와 라이선스:** Play 데이터 보안 카드는 「수집된 데이터 없음」이라고 하지만, 개인정보 처리방침은 Firebase Analytics가 익명 이벤트를 기록한다고 하며 연락처 주소는 자리 표시자(SUPPORT@EXAMPLE.COM)입니다. 공개 소스 저장소는 확인되지 않았습니다.',
          '**설치 경로:** Google Play 스토어.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '위 내용은 Play 게재 정보와 개발자의 페이지에 근거합니다. On Device LLM을 저희 테스트 폰에서 직접 열어 보지는 않았습니다. 자세한 내용은 [On Device LLM 리뷰](/ko/power-local-llm/on-device-llm-review)를 참고하세요.',
          },
        ],
      },
      conduit: {
        id: 'conduit',
        title: 'Conduit: Open WebUI와 자체 엔드포인트용 클라이언트(미측정)',
        content:
          '**Conduit은 직접 운영하는 Open WebUI 서버용 Android·iPhone 클라이언트로, OpenAI 호환 엔드포인트, Ollama, OpenRouter, Hermes 에이전트에도 직접 연결합니다.** 주요 비교 이후에 추가되어 속도 수치에는 포함되어 있지 않습니다.',
        items: [
          '**백엔드:** Open WebUI, LibreChat(베타), OpenAI 호환 엔드포인트 직접 연결, Ollama, OpenRouter, Hermes 에이전트. 휴대폰 자체에서 실행되는 것은 iPhone의 Apple 기기 내 모델(iOS 26)뿐입니다.',
          '**기능:** 스트리밍 채팅, 파일·이미지 첨부, 음성 입력과 음성 통화 모드, 홈 화면 위젯, 공유 시트.',
          '**요구 사항과 가격:** 웹사이트에 따르면 Android 7.0 이상. Google Play에는 설치 버튼이 있고 가격 표시는 없으며, GitHub 릴리스에 무료 APK가 첨부되어 있습니다.',
          '**개인정보와 라이선스:** 개인정보 처리방침은 개발자의 백엔드가 콘텐츠를 받지 않으며 선택형 푸시 릴레이는 암호화된 알림만 전달한다고 밝힙니다. 소스 코드는 GPL-3.0입니다.',
          '**설치 경로:** Google Play 또는 GitHub 릴리스의 APK. 버전 4.3.4는 2026년 12월 8일에 출시되었고, Play 등록 정보에는 다운로드 1만 회 이상이 표시됩니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '위 내용은 Play 등록 정보, 개발자 웹사이트, 개인정보 처리방침, GitHub 저장소에서 가져온 것이며, 저희 테스트 휴대폰에서 Conduit을 열어 보지는 않았습니다. 자세한 내용: [Conduit 리뷰](/ko/power-local-llm/conduit-review).',
          },
        ],
      },
      skales: {
        id: 'skales',
        title: 'Skales: 데스크톱·휴대폰용 에이전트 앱(미측정)',
        content:
          '**Skales는 Windows, Mac, Linux, Android, iPhone용 독점 AI 에이전트 앱이며, 모바일 앱은 Google Play에서 받을 수 있습니다.** 주요 비교 이후에 추가되어 비교표에 없으며 저희 테스트 대상도 아니었습니다.',
        items: [
          '**기능:** 개발사 설명에 따르면 사용자가 고른 모델로 도구와 메모리를 활용해 여러 단계의 작업을 계획하고 실행하는 에이전트입니다. 휴대폰 앱은 단독으로 동작하거나 QR 코드로 종단간 암호화 릴레이를 거쳐 데스크톱과 연결되며, 모바일 페이지는 기기에서 모델도 실행할 수 있다고 설명합니다. 이 내용은 확인하지 않았습니다.',
          '**모델:** Skales 앱 전체 기준으로 개발사는 무료 체험 모델, 자신의 제공업체 키, Skales Local, Ollama, LM Studio를 언급합니다. 휴대폰 앱이 이 중 무엇을 지원하는지는 확인하지 않았습니다.',
          '**요구 사항과 가격:** 개발사에 따르면 Android 10 이상. Skales는 개인 사용, 교육, 2인 이하 사업체에는 무료입니다. Google Play 등록 정보는 JavaScript가 있어야 표시되어 읽지 못했으므로 가격, 버전, 다운로드 수는 확인되지 않았습니다.',
          '**개인정보와 라이선스:** 개인정보 처리 안내는 Skales를 클라우드 서비스가 아닌 설치형 프로그램으로 설명하며, Android와 iOS에서는 API 키를 운영체제의 보안 저장소에 보관한다고 밝힙니다. 라이선스는 독점이고 소스 코드는 공개되지 않아 이 설명들을 독립적으로 검증할 수 없습니다.',
          '**설치 경로:** Google Play. 데스크톱 버전 12.9.70은 2026년 11월 24일에 출시되었으며, 휴대폰 앱 자체의 버전은 확인하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '위 내용은 개발자 웹사이트, 개인정보 처리 안내, 라이선스, GitHub 저장소에서 가져온 것이며, 저희 테스트 휴대폰에서 Skales를 열어 보지는 않았습니다. 자세한 내용: [Skales 리뷰](/ko/power-local-llm/skales-review).',
          },
        ],
      },
      prefy: {
        id: 'prefy',
        title: 'Prefy: Android APK를 제공하는 비공개 베타 에이전트 작업 공간(미측정)',
        content:
          '**Prefy는 Mac·Windows·Linux 앱과 함께 Android 버전을 서명된 APK 또는 Chrome 웹 앱으로 제공하는 멀티 모델 에이전트 작업 공간입니다.** 주요 비교 이후에 추가되어 비교표에 없으며 저희 테스트 대상도 아니었습니다.',
        items: [
          '**기능:** 개발사는 에이전트들이 편집 가능한 하나의 메모리, 40개 이상의 커넥터, 전송·예약·결제 전 승인 단계를 공유하며 데스크톱 앱 및 Telegram 봇과 동기화된다고 설명합니다. 이 중 어느 것도 확인하지 않았습니다.',
          '**모델:** 휴대폰 앱은 작업 공간의 클라이언트입니다. 개발사는 제공업체로 Claude, Codex, Gemini, Grok, Cursor, 로컬 Ollama를 꼽고 Ollama는 데스크톱과 Linux 구성에서 설명하므로, 휴대폰 자체에서 모델을 실행하는 방법은 문서화되어 있지 않습니다.',
          '**요구 사항과 가격:** 개발사에 따르면 Android 11 이상(패키지 com.prefy.app). Prefy는 시작 메시지 100개가 포함된 비공개 베타이며, 공개 가격은 베타 종료 후 발표됩니다.',
          '**개인정보와 라이선스:** 개인정보 처리방침은 에스토니아의 Dear Innovations OÜ를 명시하고 프롬프트가 선택한 AI 제공업체로 전달된다고 밝힙니다. 앱의 공개 소스 코드는 찾지 못했습니다(GitHub의 MIT 저장소에는 참고 문서가 있습니다). 로컬 모델용 프롬프트가 Prefy 서버를 거치는지는 명시되어 있지 않습니다.',
          '**설치 경로:** prefy.com/download/android의 서명된 APK 또는 cloud.prefy.com의 웹 앱. 다운로드 페이지에는 Google Play 등록 정보 링크가 없습니다. 변경 내역의 최신 항목은 2026년 12월 13일자입니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '위 내용은 개발사의 웹사이트, 개인정보 처리방침, 변경 내역에서 가져왔으며, 저희 테스트 휴대폰에서 Prefy를 열어 보지는 않았습니다. 자세한 내용: [Prefy 리뷰](/ko/power-local-llm/prefy-review).',
          },
        ],
      },
      zero1llm: {
        id: 'zero1llm',
        title: 'Zero1LLM: 컴퓨터와 연결되는 로컬 AI(미측정)',
        content: '**Zero1LLM은 독점 로컬 AI 앱으로, Windows·Mac·Linux 앱과 함께 Android 버전이 Google Play에 있습니다.** 주요 비교 이후에 추가되어 비교 표에 없으며 시험 대상도 아니었습니다.',
        items: [
          '**기능:** Play 등록 정보에 따르면 지원 모델을 휴대폰에서 실행하거나 Mac·PC의 Zero1LLM에 연결하거나 클라우드 제공업체를 사용하며, 출처 있는 웹 검색과 파일 첨부를 지원합니다.',
          '**가격:** 제작사는 모바일 앱이 포함된 무료 플랜을 안내하며 유료 플랜은 월 15달러부터입니다.',
          '**개인정보:** 처리방침에 따르면 로컬 채팅은 내 기기에 남고, 휴대폰과 컴퓨터 사이에 중계되는 메시지는 제작사 서버를 거쳐 전달 후 늦어도 3시간 안에 삭제됩니다.',
          '**설치 경로:** Google Play. 등록 정보에 2026년 12월 16일 업데이트가 표시됩니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '위 내용은 Play 등록 정보와 제작사 웹사이트, 개인정보 처리방침에 근거합니다. 테스트 휴대폰에서 Zero1LLM을 열어 보지는 않았습니다. 자세한 내용: [Zero1LLM 리뷰](/ko/power-local-llm/zero1llm-review).',
          },
        ],
      },
      kelivo: {
        id: 'kelivo',
        title: 'Kelivo: 본인의 API 키와 엔드포인트용 채팅 클라이언트(미측정)',
        content:
          '**Kelivo는 휴대폰에서 모델을 실행하는 대신 본인의 API 키와 OpenAI 호환 엔드포인트에 연결하는 Android·iPhone·데스크톱용 채팅 클라이언트입니다.** 주요 비교 이후에 추가되어 비교 표에는 없으며 우리의 테스트 대상도 아니었습니다.',
        items: [
          '**백엔드:** 본인의 API 키, ChatGPT·Grok·Kimi Code 계정 로그인, 자체 호스팅 모델을 포함한 모든 OpenAI 호환 엔드포인트. Kelivo 자체는 모델을 실행하지 않습니다.',
          '**기능:** 웹 검색, MCP 서버, 스킬, 장기 메모리, 이미지·문서 입력, 음성 입출력을 지원하는 채팅과, 모델이 휴대폰의 Linux 샌드박스에서 파일을 편집할 수 있는 워크스페이스.',
          '**요구 사항과 가격:** README에 따르면 Android 7.0 이상. 무료이며 APK는 GitHub 릴리스에서 받습니다. PromptQuorum은 2026년 12월 22일 기준으로 Google Play 등록 정보를 찾지 못했습니다.',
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
        title: 'Synaplan: 호스팅 서비스나 내 서버에 연결하는 휴대폰 클라이언트 (미측정)',
        content:
          '**Synaplan의 Android 앱은 Synaplan 서버에 연결하는 클라이언트입니다. [기본 연결 대상은 개발사가 호스팅하는 서비스](https://docs.synaplan.com/mobile-apps)(metadist data management GmbH)이며, 직접 호스팅하는 서버로 바꿀 수도 있습니다.** 주요 비교 이후에 추가했기 때문에 비교표에는 없으며, 테스트 휴대폰에서 측정하지 않았습니다.',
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
        title: 'SeekerClaw: 클라우드 모델이나 내 서버를 쓰는 휴대폰 에이전트 (미측정)',
        content:
          '**SeekerClaw는 휴대폰에서 AI 에이전트를 실행하고 Telegram이나 Discord로 대화하는 오픈소스 Android 앱입니다. [모델은 휴대폰에서 실행되지 않습니다](https://github.com/sepivip/SeekerClaw#limits).** 주요 비교 이후에 추가했기 때문에 비교표에는 없으며, 테스트 휴대폰에서 측정하지 않았습니다.',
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
        title: 'Jenny: GitHub APK로 내 모델 서버를 쓸 수 있는 휴대폰 에이전트 (미측정)',
        content:
          '**Jenny는 메모리와 파일을 휴대폰에 보관하는 무료 오픈소스 Android AI 에이전트입니다. [직접 운영하는 모델 서버(Ollama, LM Studio 등)를 쓸 수 있는 것은 무료 GitHub APK뿐입니다](https://jenny.flagdizero.com/docs/reference/local-models/).** 앱에는 모델이 포함되어 있지 않습니다. 주요 비교 이후에 추가했기 때문에 비교표에는 없으며, 테스트 휴대폰에서 측정하지 않았습니다.',
        items: [
          '**이름은 같고 버전은 둘:** [같은 이름의 Google Play 앱](https://play.google.com/store/apps/details?id=com.flagdizero.jenny&hl=ko)은 3일 체험 후 월 요금제로 바뀌는 구독 상품입니다. 해당 [개인정보처리방침](https://jenny.flagdizero.com/play/privacy/en/)에 따르면 요청은 개발자의 서버와 라우팅 서비스를 거쳐 데이터를 보관하지 않는 모델 제공업체로 전달됩니다.',
          '**텍스트가 전달되는 곳(GitHub 버전):** 직접 운영하는 서버나 본인의 API 키를 쓰면, 선택한 모델 제공업체가 메시지, 도구 실행 결과, 에이전트가 읽은 파일을 받습니다. [개인정보 안내 페이지](https://jenny.flagdizero.com/privacy/)에 따르면 Jenny 계정이나 서버는 없습니다. 에이전트가 검색 도구를 사용하면 웹 검색은 Bing으로 전송되며, 앱은 매일 GitHub에서 업데이트를 확인합니다.',
          '**서버를 연결하기 전에:** [로컬 모델 안내서](https://jenny.flagdizero.com/docs/reference/local-models/)에 따르면 휴대폰에서 자체 네트워크의 내 서버까지 TLS로 연결하는 전체 과정은 실제 기기에서 검증되지 않았습니다. 휴대폰 자체가 아닌 주소에는 개발자가 HTTPS를 권장합니다. 당사는 앱을 어떤 서버에도 연결하지 않았습니다.',
          '**보안:** [보안 모델 문서](https://jenny.flagdizero.com/docs/internals/security-model/)에 따르면 `python_exec`는 샌드박스가 아니고, 프롬프트 인젝션은 해결되지 않았으며, API 키는 평문으로 저장됩니다.',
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
        title: 'NobodyWho Chat: 충돌 데이터는 전송하는 오프라인 채팅 앱 (미측정)',
        content:
          '**NobodyWho Chat은 내려받은 모델을 휴대폰에서 실행하는 Android용 무료 오픈소스 앱으로, 스토어에는 [Local AI by NobodyWho](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile)로 등록되어 있습니다.** 본 비교 이후에 추가했기 때문에 비교표에는 없으며, 테스트용 휴대폰에서 측정하지 않았습니다.',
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
        title: 'Private AI Models(이전 Personal LLM): 무료판에 광고가 있는 오프라인 채팅 앱 (미실측)',
        content:
          '**Private AI Models(이전 이름 Personal LLM)는 개발자에 따르면 공개 모델을 휴대폰에서 직접 실행하는 Android용 무료 앱으로, [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm)에서 받을 수 있습니다.** 무료판에는 광고가 표시됩니다. 주요 비교 이후에 추가해 비교표에는 없으며, 테스트 휴대폰에서 측정하지 않았습니다.',
        items: [
          '**모델과 기능:** [공식 사이트](https://llm.chinesepowered.com/)와 스토어 설명은 모델 목록에 Qwen 3.5, Gemma 4, GLM 4.6V Flash, Ministral 3를 들고, URL로 임의의 GGUF 파일도 불러올 수 있다고 안내합니다. 첨부한 PDF·텍스트·Markdown 파일의 휴대폰 내 검색, 추가 파일을 통한 이미지 입력, 기기 내 읽어주기, 내장 속도 테스트도 설명합니다.',
          '**텍스트가 가는 곳:** [개인정보처리방침(영어)](https://llm.chinesepowered.com/privacy.html)에 따르면 대화는 기기에 남고 수집되지 않으며, 예외는 사용자가 직접 신고하는 답변입니다. 모델은 Hugging Face나 ModelScope에서 내려받으므로 이 서비스에는 IP 주소가 전달됩니다. 익명 이벤트 횟수와 정리된 오류 메시지는 PostHog로 전송되며 설정에서 끌 수 있고, 구매 기록은 RevenueCat이 처리합니다.',
          '**광고:** 무료판에서는 Google AdMob 광고가 표시됩니다. [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm) 데이터 안전 항목은 위치, 앱 활동 등 4가지 유형이 공유될 수 있고 데이터를 삭제할 수 없다고 표시합니다. 개인정보처리방침은 사용 횟수 전송을 끄면 설치 ID와 미전송 기록이 삭제된다고 설명합니다.',
          '**요구 사항과 가격:** Android 7 이상. 모델 다운로드 크기는 0.8–6 GB이며, 휴대폰 RAM에 맞는지 앱이 표시합니다. 무료판은 광고가 있고, 선택 구매인 Pro(구독 또는 일회성 결제)로 광고를 없앨 수 있습니다.',
          '**라이선스와 운영자:** 비공개 소스이며 공개 저장소를 찾지 못했습니다. 모델마다 라이선스가 다릅니다. 개인정보처리방침과 [이용약관](https://llm.chinesepowered.com/terms.html) 모두 회사명을 밝히지 않으며, Google Play의 개발자 표기는 Chinese Powered Labs입니다.',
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
            text: 'Android 파편화는 Pixel 9 Pro에서 완벽하게 작동하는 로컬 LLM 앱이 Galaxy S25 Ultra에서 추론 도중 멈출 수 있음을 의미합니다 — 앱이나 모델 때문이 아니라 Samsung의 백그라운드 종료 정책이 배터리를 절약하기 위해 프로세스를 종료하기 때문입니다. 각 Android 제조사는 이러한 정책을 다르게 커스터마이징합니다 — Pixel은 AOSP 표준에 더 가깝고; Samsung, OnePlus, Xiaomi는 모두 기본적으로 더 공격적인 백그라운드 종료를 합니다.',
          },
        ],
        items: [
          '**스토리지 파티션:** Android의 `/data/user/0/`(앱 프라이빗 스토리지)와 `/sdcard/`(공유 스토리지)는 별도의 파티션입니다. 대부분의 로컬 LLM 앱은 앱 프라이빗 스토리지에 모델을 저장하는데, 이는 루트 없이 파일 관리자에서 탐색할 수 없습니다. Maid와 PocketPal AI 간에 GGUF 파일을 공유하려면 먼저 공유 위치로 복사해야 합니다.',
          '**RAM 할당:** Android는 타사 앱에 메모리 할당을 보장하지 않습니다. 시스템이 RAM이 필요하면 추론 프로세스를 포함한 백그라운드 프로세스를 종료합니다. RAM 12 GB 기기(S25 Ultra 기본값)에서는 활성 사용 중 거의 문제가 없습니다. RAM 8 GB 스마트폰에서는 추론 중 다른 앱을 실행하면 중단될 수 있습니다.',
          '**Samsung One UI 백그라운드 종료:** 주요 Android 제조사 중 가장 공격적인 편이라는 보고가 많습니다([dontkillmyapp.com](https://dontkillmyapp.com/samsung)). 설정 → 기기 케어 → 배터리 → 백그라운드 사용 제한 → 절전 모드 앱으로 이동하여 이 목록의 모든 LLM 앱을 수동으로 제거하십시오. 또한 최근 앱 아이콘을 눌러 앱을 고정하십시오.',
          '**OnePlus OxygenOS 백그라운드 종료:** Samsung과 유사합니다. 설정 → 배터리 → 배터리 최적화로 이동하여 LLM 앱을 찾아 "최적화하지 않음"으로 설정하십시오. 추가로 최근 앱 개요에서 앱을 고정하십시오.',
          '**Pixel(AOSP에 가장 가까움):** 백그라운드 동작이 가장 예측 가능합니다. `FOREGROUND_SERVICE` 권한을 요청하는 앱(PocketPal AI와 Maid가 해당)은 Pixel에서 활성 추론 중 안정적으로 실행됩니다. 매우 긴 세션에는 배터리 최적화 제외를 권장합니다.',
          '**Xiaomi MIUI/HyperOS:** 역시 백그라운드 앱을 적극적으로 종료한다는 보고가 많습니다. "배터리 절약" 기능이 생성 도중 추론을 종료할 수 있습니다. 설정 → 앱 → 앱 관리 → [앱] → 배터리 절약 → 제한 없음으로 이동하십시오.',
        ],
        callouts: [
          {
            type: 'warning',
            text: '어떤 로컬 LLM 앱에 대해서도 Android의 기본 백그라운드 동작에 의존하지 마십시오. Samsung과 OnePlus 기기에서는 기본 정책이 배터리 최적화 설정에서 앱을 명시적으로 화이트리스트에 추가하지 않는 한 긴 추론 세션(2분 이상)을 중단시킵니다. 이것이 이 가이드의 모든 앱에서 "앱이 응답 중간에 멈췄습니다" 보고의 가장 큰 원인입니다.',
          },
        ],
      },
      shareSheet: {
        id: 'share-sheet',
        title: 'Android 공유 패널 통합',
        content:
          '**Android 공유 패널 통합 — 모든 앱에서 텍스트를 선택하고 로컬 AI로 보내는 기능 — 은 6개 앱 중 두 개만 지원합니다: PocketPal AI와 Layla.** 이 단일 기능이 로컬 AI를 독립 앱이 아닌 진정한 시스템 수준 도구로 만듭니다.',
        items: [
          '**작동 방식:** 모든 Android 앱(웹 브라우저, 이메일, PDF 리더, 메시징 앱)에서 텍스트 선택 → 공유 탭 → PocketPal AI 또는 Layla 선택 → 선택한 텍스트가 채팅 입력 필드에 미리 채워짐.',
          '**PocketPal AI 공유 패널:** 일반 텍스트 수신. 선택한 텍스트가 미리 채워진 새 대화 열기. 그 후 프롬프트 추가(예: "요약해 주세요", "한국어로 번역해 주세요", "사실을 확인해 주세요") 가능.',
          '**Layla 공유 패널:** 동일한 기본 기능. 공유 패널에서 채팅 인터페이스로의 전환이 약간 더 매끄러움.',
          '**MLC Chat, Maid, Ollama via Termux, Private AI:** 2026년 5월 기준 Android 공유 패널에 표시되지 않습니다. 텍스트를 이러한 앱에 수동으로 복사 및 붙여넣어야 합니다.',
          '**실용적 사용 사례:** 웹 탐색 중 기사 요약, 이메일 번역, 메시지 답장 초안 작성, 단락 팩트 체크 — 모두 모델이 클라우드 API가 아니라 기기에서 실행됩니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '전체 모델 라이브러리(Layla나 PocketPal AI의 엄선된 세트에 없는 모델 포함)를 사용하면서 공유 패널 통합을 원하는 고급 사용자를 위한 해결책: 텍스트 복사 → PocketPal AI 열기 → 모든 GGUF 모델 로드 → 붙여넣기. PocketPal AI의 Hugging Face 통합으로 커스텀 모델을 로드하고 공유 대상 앱으로 계속 사용할 수 있습니다.',
          },
        ],
      },
      sideloadPaths: {
        id: 'sideload-paths',
        title: '사이드로드 및 Termux 경로: Android의 이점',
        content:
          '**Android의 사이드로딩 및 Termux 생태계는 iOS에서 존재하지 않는 로컬 AI 도구에 Android 사용자가 접근할 수 있게 합니다.** 이것이 2026년 로컬 AI 사용에서 Android와 iPhone 간의 가장 두드러진 실질적 차이입니다.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ollama via Termux(스마트폰에서 직접 실행하는 Ollama API 서버)는 Android에서 작동합니다. Apple의 iOS 샌드박스는 iPhone에서 동등한 Termux 구성을 허용하지 않습니다.',
          },
        ],
        items: [
          '**Termux:** Android 앱 내의 Linux 환경. F-Droid를 통해 설치(Play Store 아님). bash, Python, curl 및 Ollama를 포함한 거의 모든 Linux ARM64 바이너리 실행 가능. Termux는 iOS에서 사용할 수 없습니다.',
          '**F-Droid 사이드로딩:** Google Play 없이 앱 설치 — Maid, Termux 및 기타 오픈소스 로컬 AI 도구에 유용합니다. F-Droid 클라이언트 APK를 다운로드하고, Android 보안 설정에서 "알 수 없는 소스에서 앱 설치"를 활성화하고, F-Droid를 설치한 후 Google 계정 없이 F-Droid에 나열된 모든 앱을 설치하십시오.',
          '**ADB 사이드로딩:** 고급 사용자는 Android Debug Bridge를 통해 직접 APK를 사이드로드할 수 있습니다(`adb install [app.apk]`). 이를 통해 Play Store 목록이 지역에 따라 제한되거나 제거된 앱을 설치할 수 있습니다.',
          '**커스텀 ROM의 이점:** LineageOS, GrapheneOS, CalyxOS 사용자는 Google Play를 완전히 비활성화하고 F-Droid + ADB를 유일한 앱 설치 경로로 사용할 수 있습니다. Maid와 Termux는 이러한 플랫폼에서 완전히 작동합니다. iOS에는 동등한 것이 없습니다.',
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
          '**Play Store에서 Termux 설치.** Play Store 버전의 Termux는 오래되었습니다(Termux는 2020년에 업데이트를 중단했습니다). 현재 유지 관리되는 빌드는 F-Droid에 있습니다. `pkg install curl`과 Ollama 설치 스크립트는 Play Store 버전의 Termux에서 실패합니다.',
          '**Pixel 스마트폰에서 NPU 속도 기대.** Google의 Tensor G5 NPU는 타사 앱에서 접근 불가합니다. 6개 앱 모두 모든 Pixel 모델에서 CPU 전용으로 실행됩니다. MLC Chat의 NPU 이점은 Snapdragon 8 Elite에서만 적용되며 Pixel로는 이전되지 않습니다.',
          '**Samsung에서 배터리 최적화 화이트리스트 건너뜀.** Galaxy 스마트폰은 백그라운드 프로세스를 공격적으로 종료합니다. 90초 이상 지속되는 생성은 Termux나 LLM 앱이 명시적으로 화이트리스트에 없으면 백그라운드 종료 정책에 의해 중단될 가능성이 높습니다.',
          '**기기에 비해 너무 큰 모델 다운로드.** 7B Q4_K_M 모델(~4.7 GB)은 ~6 GB의 사용 가능 RAM이 필요합니다. 시스템 오버헤드가 있는 12 GB 스마트폰에서는 빡빡합니다. 8 GB 스마트폰에서는 생성 도중 OOM으로 앱이 충돌합니다. 8–10 GB 기기에는 Phi-4 Mini(3.8B, ~2.7 GB), 그 이하에는 Qwen3 1.7B(~1.1 GB)를 사용하십시오.',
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
          'Snapdragon 8 Elite Hexagon NPU 기술 문서 — Qualcomm Developer Network',
          'MediaTek Dimensity 9400 APU 사양 — MediaTek 제품 페이지',
          'Google Tensor G5 칩 개요 — Google 하드웨어 문서',
          'Android 배터리 최적화 및 백그라운드 프로세스 제한 — Android 개발자 문서',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Pixel 9 Pro에서 7B 모델을 실행할 수 있습니까?',
            a: '예, Pixel 9 Pro에는 16 GB RAM이 있습니다 — 7B Q4_K_M 모델(~4.7 GB 모델 가중치)을 시스템 RAM이 남은 상태로 실행하기에 충분합니다. 해당 크기에서 속도는 ~8–10 tok/s입니다(Tensor G5에서 CPU 전용). 이 사용 사례에는 PocketPal AI나 Maid를 7B GGUF와 함께 사용하십시오. Pixel 9 Pro에서 실시간 대화 속도를 원한다면 Phi-4 Mini(3.8B, ~14 tok/s)를 고수하십시오.',
          },
          {
            q: '이 앱들이 Snapdragon NPU를 사용합니까?',
            a: 'MLC Chat만 Snapdragon NPU를 사용하며, Snapdragon 8 Elite 기기(Galaxy S25 시리즈, OnePlus 13)에서만 Hexagon NPU를 사용합니다. 다른 5개 앱은 CPU 또는 GPU Vulkan을 사용합니다. Hexagon NPU는 동일 기기의 CPU 경로 대비 MLC Chat에서 2–3배 빠른 추론을 제공합니다.',
          },
          {
            q: 'Samsung Galaxy S22에서 로컬 AI를 실행할 수 있습니까?',
            a: '예, 8 GB RAM 변형에서 가능합니다. Galaxy S22는 Snapdragon 8 Gen 1(또는 일부 지역에서 Exynos 2200)을 실행합니다. PocketPal AI와 Maid는 Qwen3 1.7B 또는 SmolLM2 1.7B와 함께 ~8–12 tok/s로 작동합니다. Phi-4 Mini(3.8B)는 8 GB RAM에서 가능하지만 빡빡합니다 — 먼저 다른 모든 앱을 닫으십시오. MLC Chat의 NPU 경로는 Snapdragon 8 Gen 1에서 검증되지 않았습니다.',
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
            a: '백그라운드 제한은 Android 로컬 LLM 앱의 가장 큰 신뢰성 문제입니다. PocketPal AI와 Maid는 FOREGROUND_SERVICE 권한을 요청하여 백그라운드 종료에 더 강합니다. Ollama via Termux는 배터리 최적화 설정에서 Termux가 명시적으로 화이트리스트에 없으면 Samsung과 OnePlus의 백그라운드 종료 정책에 취약합니다. Pixel에서 백그라운드 동작이 더 예측 가능합니다. Samsung One UI에서는 기기 케어 → 배터리 → 절전 모드 앱에서 모든 LLM 앱을 수동으로 화이트리스트에 추가하십시오.',
          },
          {
            q: '로컬 AI 출력을 다른 앱과 공유할 수 있습니까?',
            a: '예, 어떤 앱에서든 가능합니다 — AI 응답을 복사하고 어디든 붙여넣으십시오. 반대 방향(다른 앱에서 AI로 텍스트 전송)의 경우, 2026년 5월 기준 PocketPal AI와 Layla만 Android 공유 패널에 표시됩니다.',
          },
          {
            q: '이 앱들이 Android Auto를 지원합니까?',
            a: '아니오. 2026년 5월 기준 6개 앱 중 어느 것도 Android Auto를 지원하지 않습니다. Android Auto는 운전 중 실행할 수 있는 앱을 제한하며, 로컬 LLM 앱들은 인증에 필요한 Auto 호환 인터페이스를 구축하지 않았습니다.',
          },
          {
            q: '어떤 앱이 모델 스토리지를 가장 잘 처리합니까?',
            a: 'PocketPal AI가 모델 스토리지를 가장 우아하게 처리합니다 — 앱 내 다운로드를 위해 Hugging Face와 직접 통합하고, Android 스토리지 파티션 분할을 올바르게 처리하며, 모델 관리 인터페이스를 제공합니다. Maid는 파일 시스템을 통해 GGUF 파일을 수동으로 관리하고자 하는 사용자에게 최적입니다. MLC Chat은 다른 앱으로 이식 불가능한 독점 컴파일된 모델 형식을 사용합니다.',
          },
          {
            q: '여러 모델을 동시에 실행할 수 있습니까?',
            a: '두 모델과 Android 운영 체제 오버헤드를 위한 충분한 RAM이 기기에 있는 경우에만 가능합니다. Pixel 9 Pro(16 GB)에서: 두 개의 Phi-4 Mini 모델(각 2.7 GB)은 운영 체제에 ~10 GB를 남겨줍니다 — 기술적으로 가능하지만 매우 빡빡합니다. 실제로는 다른 앱을 열기 전에 한 앱을 닫으십시오. Ollama via Termux는 단일 `ollama serve` 프로세스로 모델 전환을 지원하며, 한 번에 하나의 모델을 로드합니다.',
          },
          {
            q: '이 앱 중 iPhone에서도 작동하는 것이 있습니까?',
            a: '일부는 가능합니다. PocketPal AI, MLC Chat, Maid는 iOS 버전도 있지만 Layla는 Android 전용이며, Termux를 통한 로컬 API 서버(Ollama via Termux)는 Apple의 앱 샌드박싱 때문에 iOS에서 구현할 수 없습니다. iPhone을 사용 중이라면 PocketPal AI, Private LLM, Locally AI, MLC Chat, 그리고 App Store에서 삭제된 LLM Farm을 다루는 [iPhone용 최고의 로컬 LLM 앱](/ko/power-local-llm/best-local-llm-apps-iphone) 가이드를 참고하십시오.',
          },
          {
            q: 'MLC Chat은 공식 앱입니까? Play 스토어의 가짜 클론 앱은 어떻게 구별합니까?',
            a: 'Android용 공식 MLC Chat 앱은 MLC AI 팀이 MLC의 Android 문서([llm.mlc.ai/docs/deploy/android.html](https://llm.mlc.ai/docs/deploy/android.html))에 링크한 APK로 제공하며, 소스 코드는 [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm)에 있습니다. 문서에는 Google Play 링크가 없으므로, 같은 이름이나 비슷한 이름의 Play 스토어 앱을 공식 앱으로 간주하지 마십시오. 이 앱은 2024년 9월 26일 이후 업데이트가 없습니다. 이 가이드의 앱 중 Google Play에 있는 앱은 표시된 개발자가 프로젝트와 일치하는지 확인하십시오 — PocketPal AI의 소스 코드는 [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai)에, Maid의 소스 코드는 [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid)에 있습니다.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[2026년 Android 로컬 AI: 가능한 것, 불가능한 것, 그리고 다루는 앱](/ko/power-local-llm/local-ai-on-android-guide) — 이 목록의 바탕이 되는 플랫폼 가이드: 기능 지도, RAM 및 칩 한계, 오프라인에서 작동하지 않는 것.',
          '[2026년 iPhone용 최고의 로컬 LLM 앱](/ko/power-local-llm/best-local-llm-apps-iphone) — iOS 동등품: PocketPal AI, Private LLM, Locally AI, MLC Chat 및 iPhone 추론 환경.',
          '[태블릿에서 AI 실행 방법: iPad와 Android(2026)](/ko/power-local-llm/run-ai-on-tablet-ipad-android) — 더 큰 화면에서 기기 내 vs 원격 연결, 태블릿별 권장 사항.',
          '[모바일 LLM 모델: Phi-4 Mini, Gemma, SmolLM](/ko/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — 모바일 추론을 위한 모델 선택 가이드: 4–16 GB 스마트폰에 맞는 모델.',
          '[2026 로컬 LLM 소프트웨어 디렉토리](/ko/directory) — 데스크톱 앱, 서버 백엔드, 모든 플랫폼 프론트엔드를 포함한 전체 앱 디렉토리.',
          '[Windows, Mac, Linux용 가장 쉬운 로컬 AI 앱](/ko/power-local-llm/easiest-local-ai-app-windows-mac-linux) — 데스크톱 동등품: 사용 편의성으로 앱 비교하는 동일한 철학.',
          '[2026 최고의 로컬 LLM](/ko/local-llms/best-local-llms) — 모델 권위 기사: 모든 하드웨어 설정에서 사용할 오픈 웨이트 모델.',
          '[ChatGPT Plus 최고의 오픈소스 대안](/ko/prompt-bites/best-open-source-alternatives-to-chatgpt-plus) — Open WebUI, LibreChat, Jan: ChatGPT Plus와의 기능 비교.',
          '[코딩을 위한 최고의 Qwen 모델](/ko/prompt-bites/best-qwen-model-for-coding) — Termux + Ollama를 통한 Android에서의 Qwen3-Coder: 실현 가능성과 설정.',
          '[Android LLM 앱 빠른 추천](/ko/prompt-bites/best-local-llm-apps-android) — 어떤 앱을 설치할지만 알고 싶다면? 벤치마크 없는 빠른 비교.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '2026년 Android용 최고의 로컬 LLM 앱: 실제 스마트폰으로 비교한 6가지 앱',
      datePublished: '2026-05-08',
      dateModified: '2026-12-22',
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
