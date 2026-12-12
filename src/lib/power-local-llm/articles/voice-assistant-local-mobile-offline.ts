// Power Local LLM — Build a Local Voice Assistant on Your Phone: Whisper + Local LLM (No Cloud)
// Slug: voice-assistant-local-mobile-offline
// 9 locales.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'


export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-06-12',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/voice-assistant-local-mobile-offline-overview-hero-en.webp',
    title: 'Build a Local Voice Assistant on Your Phone: Whisper + Local LLM (No Cloud) — 2026',
    seoTitle: 'Local Voice Assistant Whisper + LLM Phone 2026',
    intro:
      'A fully offline voice assistant on iPhone or Android stacks three components: Whisper (or on-device dictation) for speech-to-text, a local LLM for the response, and Piper or the system TTS for the voice. PromptQuorum estimates 0.8–1.5 seconds from end of speech to first audio on flagship phones. This guide covers the iPhone (Private LLM + Shortcuts), Android (Layla or Termux + whisper.cpp) and hybrid (phone STT + home Ollama) paths, with estimated latency and battery figures.',
    metaDescription:
      'Fully offline voice AI on iPhone and Android in 2026. Whisper local STT + on-device LLM + Piper TTS. iPhone, Android, and hybrid setup; latency, battery, privacy.',
    twitterDescription:
      'Build a voice assistant that runs offline: on-device speech-to-text + a local LLM + Piper or system TTS. iPhone and Android setup, with estimated latency and battery.',
    current_models_mentioned: [
      'Whisper Small',
      'Whisper Medium',
      'WhisperKit',
      'Phi-4 Mini',
      'Gemma 3 4B',
      'Piper TTS',
    ],
    current_hardware_mentioned: [
      'iPhone 17 Pro (A19 Pro)',
      'iPhone 16 Pro (A18 Pro, 8 GB RAM)',
      'Pixel 9 Pro (Tensor G4)',
      'Galaxy S25 Ultra (Snapdragon 8 Elite)',
      'OnePlus 13 (Snapdragon 8 Elite)',
    ],
    audience:
      'Privacy-conscious phone users who want a Siri / Google Assistant replacement that runs entirely on-device, including travellers, journalists, healthcare workers, and developers building offline voice workflows.',
    readTime: '13 min read',
    educationalLevel: 'Intermediate',
    primaryTerm: 'local voice assistant',
    targetKeywords: [
      'local voice assistant phone',
      'offline whisper iphone',
      'whisper local llm android',
      'siri replacement offline',
      'piper tts mobile',
      'whisperkit ios',
      'layla android voice',
    ],
    leadAnswerBlock:
      '**A fully offline voice assistant needs three components: Whisper Small or Medium (or on-device dictation) for speech-to-text, a 3B–4B local LLM (Phi-4 Mini or Gemma 3 4B) for the response, and Piper TTS or the system voice for the audio output.** On iPhone, a practical stack is a Shortcut that dictates your question, sends it to Private LLM and speaks the reply. On Android, Layla bundles local chat with voice input and read-aloud, or you assemble the stack with Termux + whisper.cpp + Ollama. For a larger model, use the hybrid path: the phone transcribes, then sends the text to a home Mac or PC running Ollama. All on-device steps work without internet once the models are downloaded.',
    quickAnswerTop: {
      en: {
        question: 'Can you build a fully offline voice assistant on a phone in 2026?',
        answer:
          'Yes. The stack is speech-to-text (Whisper), a 3B–4B local LLM (Phi-4 Mini or Gemma 3 4B) and Piper TTS or the iOS / Android system voice. On iPhone, a Shortcut can chain dictation, Private LLM and speech output. On Android, Layla bundles local chat with voice, or you build the stack in Termux with whisper.cpp and Ollama. PromptQuorum estimates about 0.9–1.6 seconds to first audio on flagship phones. The hybrid path keeps speech-to-text on the phone and sends only text to a home computer running a larger model.',
        bullets: [
          'Stack: Whisper (STT) + 3B–4B local LLM + Piper or system TTS — all on-device.',
          'iPhone: Shortcuts (dictation) + Private LLM + iOS system voice. Estimated latency ~0.9–1.4 sec on 16 Pro.',
          'Android: Layla (bundled app) or Termux + whisper.cpp + Ollama. Estimated latency ~1.0–1.6 sec on recent flagships.',
          'Hybrid: the phone does STT, then sends the transcript to Ollama at home, for example running Llama 3.3 70B.',
          'Battery (1 hour of active conversation, estimate): ~25–35% on iPhone 16 Pro; ~25–40% on flagship Android.',
          'Whisper Small (466 MB) is a practical mobile size: 3.4% word error rate on clean LibriSpeech audio (OpenAI model card).',
          'As a rule of thumb, under 2 seconds to first audio feels usable; under 1 second feels native.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: 'Key Takeaways', anchor: '#key-takeaways' },
      { label: 'Quick Facts', anchor: '#quick-facts' },
      { label: 'Which Phones Have Offline Voice Built In?', anchor: '#built-in-voice' },
      { label: 'Which Voice Assistant Stack Should You Build?', anchor: '#which-stack' },
      { label: 'Voice Assistant Stack Comparison', anchor: '#stack-comparison' },
      { label: 'The Three-Component Stack: STT + LLM + TTS', anchor: '#the-stack' },
      { label: 'iPhone Setup: Shortcuts + Private LLM', anchor: '#iphone-setup' },
      { label: 'Android Setup: Layla or Termux Stack (5–15 min)', anchor: '#android-setup' },
      { label: 'Hybrid Setup: Phone STT + Remote Ollama', anchor: '#hybrid-setup' },
      { label: 'Latency Budget: Where the Seconds Go', anchor: '#latency-budget' },
      { label: 'Accuracy and Battery Drain Over 1 Hour', anchor: '#accuracy-battery' },
      { label: 'Hands-Free: Shortcuts, Tasker, CarPlay, Android Auto', anchor: '#hands-free' },
      { label: 'Privacy: Truly Offline vs Cloud-Assisted', anchor: '#privacy' },
      { label: 'Common Mistakes', anchor: '#common-mistakes' },
      { label: 'Sources', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Related Reading', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**The fully offline stack is Whisper (STT) + 3B–4B local LLM + Piper or system TTS.** All three components run on-device once installed; no cloud calls during operation.',
          '**iPhone: Shortcuts + Private LLM + iOS system voice is a short path.** The Shortcut records your question as text, Private LLM writes the answer and iOS reads it out. Estimated speech-to-first-audio: ~0.9–1.4 seconds on iPhone 16 Pro.',
          '**Android: use Layla, or build the stack with Termux + whisper.cpp + Ollama.** Layla is the easier path; the Termux build is more flexible. Estimated speech-to-first-audio: ~1.0–1.6 seconds on recent flagships.',
          '**Hybrid (phone STT + remote Ollama) allows a larger model.** The phone transcribes locally, then sends only the text to a home Mac or PC running, for example, Llama 3.3 70B. It needs your home network.',
          '**Whisper Small (466 MB) is a practical mobile size.** On clean LibriSpeech audio, OpenAI\'s model cards report a word error rate of 3.4% for Small, 2.9% for Medium (1.5 GB) and 7.5% for Tiny (75 MB). Noisy audio raises error rates.',
          '**Battery drain is significant: an estimated 25–35% per hour of active conversation on flagship phones.** In hybrid mode only speech-to-text and audio run on the phone, an estimated ~10–15% per hour.',
          '**This replaces parts of Siri or Google Assistant for people who prefer local processing.** You give up web search, cloud smart-home links and most system actions. You gain an assistant that answers without a connection or an account.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Quick Facts',
        items: [
          '**STT engine:** Whisper.cpp (cross-platform), WhisperKit (iOS, Apple Neural Engine optimised), Sherpa-ONNX (Android, ONNX runtime).',
          '**LLM:** Phi-4 Mini (3.8B) on flagship phones; Qwen3 1.7B or SmolLM 2 1.7B on older devices.',
          '**TTS:** Piper TTS (open source, GPL-3.0; a medium voice file is about 60 MB), iOS system voice (AVSpeechSynthesizer), Android system TTS.',
          '**iPhone apps:** Private LLM (paid, Shortcuts support), PocketPal AI (free), Whisper Transcription (file transcription).',
          '**Android apps:** Layla (bundled app), Termux + whisper.cpp + Ollama, Sherpa-ONNX demo apps.',
          '**Speech-to-first-audio target:** under 2 seconds = "feels usable"; under 1 second = "feels native".',
          '**Battery (1 hour active, PromptQuorum estimate):** iPhone 16 Pro ~25–35%; Pixel 9 Pro / Galaxy S25 Ultra ~25–40%.',
        ],
      },
      builtInVoice: {
        id: 'built-in-voice',
        title: 'Which Phones Have Offline Voice Built In?',
        content:
          '**iPhones and Android phones have some on-device voice functions, but the built-in assistant is not a full offline conversation partner.** For open questions without a connection, install a local stack and test it in airplane mode.',
        items: [
          '**iPhone, classic Siri:** since iOS 15, timers, alarms, opening apps, music playback and some settings work without a connection; messages, weather and web answers need one ([MacRumors](https://www.macrumors.com/how-to/use-on-device-siri-iphone-ipad)).',
          '**Siri AI:** launched on 14 September 2026 as a beta. Apple says it runs on device and on Private Cloud Compute, and that it is not initially available on iPhone in the EU or in China ([Apple](https://www.apple.com/uk/newsroom/2026/09/siri-ai-a-profoundly-more-capable-and-personal-assistant-is-here/)). Do not count on it for strict offline use.',
          '**Android:** apps can use the system\'s on-device speech recognizer where the phone provides one ([Android reference](https://developer.android.com/reference/android/speech/SpeechRecognizer)). Google AI Edge Gallery now includes offline voice input and spoken output ([Google](https://developers.googleblog.com/en/on-device-speech-recognition-and-text-to-speech-in-google-ai-edge-gallery/)).',
          '**Samsung Galaxy:** Samsung says on-device AI functions work on the phone, while cloud-based ones need a connection ([Samsung](https://www.samsung.com/ae/support/mobile-devices/how-to-distinguish-between-on-device-functions-and-cloud-based-functions-among-new-ai-features/)).',
        ],
      },
      whichStack: {
        id: 'which-stack',
        title: 'Which Voice Assistant Stack Should You Build?',
        image: '/images/voice-assistant-local-mobile-offline-decision-tree-en.svg',
        imageCaption:
          'Decision tree for choosing a voice assistant path: fully on-device (iPhone Shortcuts + Private LLM, or Android Layla / Termux) for privacy, versus hybrid (phone STT + home Ollama 70B) or a cloud assistant for larger models and live data. Latency and battery figures are estimates.',
        content:
          '**For most users on flagship phones, start with the on-device path.** It works offline and keeps audio and text on the phone; we estimate under 1.5 seconds to first audio. Use the hybrid path if you need a 70B-class model and accept the home-network dependency.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Build a fully offline voice assistant by stacking speech-to-text (Whisper), a 3B–4B local LLM (Phi-4 Mini or Gemma 3 4B) and Piper or the system voice; estimated speech-to-first-audio is 0.9–1.6 seconds on flagship phones.',
          },
          {
            type: 'plain-terms',
            text: 'A voice assistant has three jobs: turn your speech into text, generate a reply and speak it. All three can run on the phone with no internet. We estimate the loop takes around 1 second on a recent flagship.',
          },
        ],
        decisionBlock: {
          title: 'Decision: Which Voice Assistant Stack?',
          localIf: [
            'You want full privacy and offline operation → fully on-device (iPhone or Android path)',
            'You travel often and want voice on planes / no-signal areas → fully on-device',
            'You\'re a journalist, healthcare worker, or lawyer → fully on-device for source / patient / client confidentiality',
            'You\'re a developer prototyping an offline voice workflow → fully on-device',
          ],
          cloudIf: [
            'You need 70B+ model quality (complex reasoning) → hybrid path (phone STT + remote Ollama at home)',
            'You need real-time web search or live data → cloud assistant (no local equivalent in 2026)',
            'You need deep integration with proprietary clouds (Google Calendar, iCloud, etc.) → keep using Siri / Google Assistant for those tasks',
          ],
          quick: [
            'iPhone short path: Shortcuts + Private LLM + iOS voice',
            'Android simplest path: Layla (bundled stack)',
            'Best quality: hybrid (phone STT + home Ollama 70B)',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: 'Start with the fully on-device path even if you eventually want hybrid. The on-device setup teaches you the moving parts (STT, LLM, TTS) and works without any home-server dependency. Once it\'s running, swapping the LLM call from local to a remote Ollama URL is a 1-line change.',
          },
        ],
      },
      stackComparison: {
        id: 'stack-comparison',
        title: 'Voice Assistant Stack Comparison',
        content:
          '**Three stacks, each with a different priority: a single app (Layla), Apple-native tools (Shortcuts + Private LLM) or model size (hybrid).** All three keep speech-to-text and voice output on the phone; the hybrid moves only the LLM step to a home computer.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Pick iPhone (Shortcuts + Private LLM + iOS voice) on iOS, Layla for a single app on Android, or hybrid (phone STT + home Ollama) for a larger model.',
          },
          {
            type: 'plain-terms',
            text: 'The latency numbers below are speech-to-first-audio — the time from when you stop talking to when the assistant starts answering. Under 2 seconds feels usable; under 1 second feels native. Battery is the percentage drained over 1 hour of active back-and-forth conversation.',
          },
        ],
        columns: ['Stack', 'Latency (speech → first audio)', 'Battery (1 hr active)', 'Best for'],
        rows: [
          { 'Stack': 'iPhone (Shortcuts + Private LLM)', 'Latency (speech → first audio)': '~0.9–1.4 sec (estimate, 16 Pro)', 'Battery (1 hr active)': '~25–35% (estimate)', 'Best for': 'iOS users who want built-in tools' },
          { 'Stack': 'Android (Layla, bundled)', 'Latency (speech → first audio)': '~1.0–1.6 sec (estimate, flagship)', 'Battery (1 hr active)': '~25–40% (estimate)', 'Best for': 'Android users who want one app' },
          { 'Stack': 'Android (Termux + whisper.cpp + Ollama)', 'Latency (speech → first audio)': '~1.2–2.0 sec (estimate)', 'Battery (1 hr active)': '~30–40% (estimate)', 'Best for': 'Users who want full control' },
          { 'Stack': 'Hybrid (phone STT + home Ollama 70B)', 'Latency (speech → first audio)': '~1.5–2.5 sec (estimate, Wi-Fi)', 'Battery (1 hr active)': '~10–15% (estimate)', 'Best for': 'Larger models on a home network' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'The LLM "first token" step usually dominates latency, not Whisper or TTS. A smaller model (Qwen3 1.7B instead of Phi-4 Mini) cuts it, by our estimate from ~600 ms to ~250 ms. The trade-off is shorter, less detailed answers.',
          },
        ],
      },
      theStack: {
        id: 'the-stack',
        title: 'The Three-Component Stack: STT + LLM + TTS',
        content:
          '**Speech-to-text, the LLM, and text-to-speech are three independent components that you can swap individually.** Optimising any one of them (smaller Whisper, faster LLM, lower-latency TTS) reduces total latency.',
        items: [
          '**STT: Whisper.cpp / WhisperKit / Sherpa-ONNX.** Whisper Small (466 MB) is a practical mobile size; OpenAI\'s model card reports 3.4% word error rate (WER) on clean LibriSpeech audio. Medium (1.5 GB) reaches 2.9% but is slower. Tiny (75 MB, 7.5%) is fast but weaker in noise. WhisperKit runs Whisper on Apple hardware.',
          '**LLM: Phi-4 Mini, Gemma 3 4B, Llama 3.2 3B.** Phi-4 Mini (3.8B, about 2.5 GB at Q4_K_M) is a common default on flagship phones. We estimate ~400–800 ms to first token for a short prompt on iPhone 16 Pro. On older devices, Qwen3 1.7B is faster, with shorter and simpler answers.',
          '**TTS: Piper or system TTS.** [Piper](https://github.com/OHF-Voice/piper1-gpl) is open source and offers voices in 30+ languages; official packages cover Linux, macOS and Windows, and Sherpa-ONNX can run Piper voices on phones. System TTS (AVSpeechSynthesizer on iOS, TextToSpeech on Android) needs no extra install.',
          '**Voice activity detection (VAD).** Most apps use Silero VAD or webrtcvad to detect when you stop talking. A 200–500 ms silence window is the typical end-of-utterance threshold. Too short → cuts you off mid-sentence; too long → adds latency. 300 ms is a reasonable default.',
          '**The full pipeline:** mic capture → VAD detects end of speech → Whisper transcribes → LLM generates reply → TTS speaks. Streaming the LLM tokens to TTS as they arrive lets the first audio start before the reply is finished; waiting for the full reply adds noticeable delay.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'If your stack feels sluggish, profile each step: log the duration of (mic → STT done), (STT done → LLM first token), (LLM first token → TTS first audio). One step usually dominates. In the estimate on this page the largest step is the LLM time-to-first-token (~400–800 ms). Switch to a smaller LLM for faster perceived latency.',
          },
        ],
      },
      iphoneSetup: {
        id: 'iphone-setup',
        title: 'iPhone Setup: Shortcuts + Private LLM',
        content:
          '**A short offline path on iPhone is one Shortcut: dictate the question, send it to Private LLM, speak the reply.** Private LLM lists Siri and Shortcuts support in its App Store description and costs US$4.99 once (price on 12 December 2026). PromptQuorum has not tested this exact Shortcut chain.',
        numberedItems: [
          'Install [Private LLM](https://apps.apple.com/app/id6448106860) from the App Store (US$4.99, one-time) and download a model that fits your iPhone, for example a Phi-4 based or Qwen 3 based model.',
          'For speech-to-text, use the "Dictate Text" action in Shortcuts, or a Whisper app. Developers can build on [WhisperKit, now part of Argmax\'s open-source SDK](https://github.com/argmaxinc/argmax-oss-swift).',
          'Create a Shortcut with three actions: (1) Dictate Text, (2) the Private LLM action with the dictated text as the prompt, (3) Speak Text with the reply.',
          'Assign the Shortcut to the Action Button (iPhone 15 Pro and newer), a Lock Screen widget, or start it by name with Siri.',
          'Switch on airplane mode and run it once. If dictation fails offline, your language or device may lack on-device dictation; use a Whisper app for that step.',
          'Note: [LLM Farm](https://github.com/guinmoon/LLMFarm), an open-source alternative, states on GitHub that it is temporarily unavailable in the App Store and TestFlight.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Not every chat app exposes a Shortcuts action. PocketPal AI is a free option for typed offline chat; check the current feature list of any app before building the Shortcut around it.',
          },
        ],
      },
      androidSetup: {
        id: 'android-setup',
        title: 'Android Setup: Layla or Termux Stack (5–15 min)',
        content:
          '**Two Android paths: Layla (one app) or Termux + whisper.cpp + Ollama (manual, more control).** Both run offline once the models are downloaded.',
        items: [
          '**Path A: Layla.** Install [Layla](https://play.google.com/store/apps/details?id=com.layla), download a model and use push-to-talk with spoken replies; the developer says both [run on the device](https://blog.layla-network.ai/post/layla-chat-screen-explained). The developer does not name the speech-to-text engine. The Play listing asks for a flagship phone with 8 GB RAM or more.',
          '**Path B — Termux stack (15 min):**',
          'Install Termux from F-Droid or GitHub (the Termux project treats the Google Play build as experimental).',
          'In Termux: `pkg update && pkg install git cmake clang ffmpeg termux-api` (also install the Termux:API app for microphone access).',
          'Build whisper.cpp: `git clone https://github.com/ggml-org/whisper.cpp && cd whisper.cpp && cmake -B build && cmake --build build -j --config Release`, then `sh ./models/download-ggml-model.sh small`. The binary is `build/bin/whisper-cli`.',
          'Install Ollama from the Termux repository: `pkg install ollama`. Run `ollama serve`, then in a second session `ollama pull phi4-mini`.',
          'Voice output: `termux-tts-speak` uses the Android system voice. Piper\'s `pip install piper-tts` ships no prebuilt Android package, so it may fail to build in Termux.',
          'Wire the steps with a short script: record with `termux-microphone-record`, convert to 16 kHz WAV with ffmpeg, run `whisper-cli`, send the text to Ollama at localhost:11434 and speak the reply. Tasker or Termux:Widget can trigger the script.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'For Path B, use Termux:Widget to create a home-screen shortcut that runs the voice-assistant script. You can also trigger it from a Bluetooth button or a Tasker quick-tile.',
          },
        ],
      },
      hybridSetup: {
        id: 'hybrid-setup',
        title: 'Hybrid Setup: Phone STT + Remote Ollama',
        content:
          '**The hybrid stack moves only the LLM call to a home machine, keeping STT and TTS on-device.** This gives access to 70B-class models (Llama 3.3 70B, Qwen2.5-Coder 32B) while preserving privacy for the audio (which never leaves the phone — only the text transcript is sent over your home Wi-Fi).',
        numberedItems: [
          'On the home computer, install Ollama and run `ollama pull llama3.3:70b`. The download is 43 GB, so it does not fit on one 24 GB GPU: plan about 48 GB of GPU memory or a Mac with 64 GB unified memory. With 24 GB, pick a smaller model such as `qwen3:32b`.',
          'Bind Ollama to your local network with `OLLAMA_HOST=0.0.0.0:11434 ollama serve` and note the computer\'s local IP (for example 192.168.1.20). Ollama has no password, so do this only on a trusted network and never forward the port to the internet.',
          'On the phone, configure your voice assistant pipeline (iOS Shortcut or Android Tasker) to send the Whisper transcript via HTTP POST to `[192.168.1.20:11434/api/generate](http://192.168.1.20:11434/api/generate)` instead of the local LLM call.',
          'TTS still runs on the phone (Piper or system voice) using the response text from the home machine.',
          'Result: speech-to-text runs on the phone, the home computer writes the answer and the phone speaks it. We estimate ~1.5–2.5 seconds in total; hardware and network change this.',
        ],
        promptExamples: [
          {
            label: 'iOS Shortcut: hybrid voice assistant (Action Button trigger)',
            text: '1. Dictate Text → output: transcript.\n2. Get Contents of URL → URL: [192.168.1.20:11434/api/generate](http://192.168.1.20:11434/api/generate), Method: POST, JSON body: {"model":"llama3.3:70b","prompt":"[transcript]","stream":false} → output: response.\n3. Get the "response" field.\n4. Speak Text → iOS system voice.\nAssign to the Action Button.',
          },
          {
            label: 'Tasker: Android hybrid voice assistant',
            text: '1. Variable: %TRANSCRIPT = (output of whisper-cli on the recorded audio file).\n2. HTTP Request: URL [192.168.1.20:11434/api/generate](http://192.168.1.20:11434/api/generate), Method POST, Body {"model":"llama3.3:70b","prompt":"%TRANSCRIPT","stream":false}.\n3. Variable: %REPLY = (parsed "response" field from JSON).\n4. Say: %REPLY (Android system TTS).\nTrigger via quick-tile or Bluetooth button.',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'For lower hybrid latency, set Ollama to streaming mode (`"stream":true`) and pass tokens to TTS as they arrive instead of waiting for the full response. iOS Shortcuts cannot stream natively, but a small Tasker plugin or a custom iOS app can. With streaming, the first audio can start earlier even though total response time is the same.',
          },
        ],
      },
      latencyBudget: {
        id: 'latency-budget',
        title: 'Latency Budget: Where the Seconds Go',
        image: '/images/voice-assistant-local-mobile-offline-latency-budget-en.svg',
        imageCaption:
          'Estimated speech-to-first-audio budget on iPhone 16 Pro: VAD 250 ms, speech-to-text 200 ms, LLM time-to-first-token 700 ms (the largest share), first audio 150 ms; total about 1.3 seconds.',
        content:
          '**On flagship phones the LLM time-to-first-token is the largest part of the delay, roughly half in our estimate.** The figures below are PromptQuorum estimates, not measurements.',
        columns: ['Step', 'Typical Time (iPhone 16 Pro, on-device)', 'Notes'],
        rows: [
          { 'Step': 'VAD end-of-utterance detection', 'Typical Time (iPhone 16 Pro, on-device)': '~200–500 ms', 'Notes': 'Tunable; 300 ms default. Counts toward perceived latency.' },
          { 'Step': 'Whisper Small STT (5-sec utterance)', 'Typical Time (iPhone 16 Pro, on-device)': '~150–300 ms', 'Notes': 'WhisperKit uses the Apple Neural Engine; speed depends on model and phone.' },
          { 'Step': 'LLM time-to-first-token (Phi-4 Mini)', 'Typical Time (iPhone 16 Pro, on-device)': '~400–800 ms', 'Notes': 'Largest contributor. Smaller model = faster.' },
          { 'Step': 'TTS first audio (Piper or system)', 'Typical Time (iPhone 16 Pro, on-device)': '~100–200 ms', 'Notes': 'Depends on the voice; test both.' },
          { 'Step': 'Total speech-to-first-audio', 'Typical Time (iPhone 16 Pro, on-device)': '~0.9–1.4 sec', 'Notes': 'Under 2 sec = "feels usable"; under 1 sec = "feels native".' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'To get under 1 second, combine Whisper Tiny, Qwen3 1.7B and the system voice; we estimate ~600–800 ms on iPhone 16 Pro. The trade-off is weaker answers and more transcription errors in noise.',
          },
        ],
      },
      accuracyBattery: {
        id: 'accuracy-battery',
        title: 'Accuracy and Battery Drain Over 1 Hour',
        content:
          '**OpenAI\'s model cards report a 3.4% word error rate for Whisper Small and 2.9% for Medium on clean LibriSpeech audio.** Battery drain over 1 hour of active conversation is an estimated ~25–35% on iPhone 16 Pro and ~25–40% on flagship Android.',
        items: [
          '**Whisper word error rate on clean LibriSpeech (lower is better):** Tiny 7.5%, Small 3.4%, Medium 2.9% ([Tiny](https://huggingface.co/openai/whisper-tiny), [Small](https://huggingface.co/openai/whisper-small), [Medium](https://huggingface.co/openai/whisper-medium) model cards). PromptQuorum has not measured noisy audio; expect more errors there.',
          '**Cloud vs local transcription:** hosted services can run larger models than a phone, and their benchmark conditions differ. Compare both on your own recordings before relying on either.',
          '**Battery drain (1 hour active conversation, screen on, PromptQuorum estimate):** iPhone 16 Pro ~25–35%; iPhone 17 Pro ~22–30%; Pixel 9 Pro ~30–40%; Galaxy S25 Ultra ~28–38%. Hybrid mode ~10–15%.',
          '**Heat:** long on-device LLM sessions warm the phone, and thermal throttling then slows replies. When it starts depends on the phone, case and room temperature.',
          '**Mitigation for long sessions:** charge the phone, keep it on a hard surface, or switch to hybrid mode.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Plan for charging during long sessions: our estimate for one hour of all-local voice use is up to 40% of the battery. The hybrid path lowers the load on the phone.',
          },
        ],
      },
      handsFree: {
        id: 'hands-free',
        title: 'Hands-Free: Shortcuts, Tasker, CarPlay, Android Auto',
        content:
          '**Hands-free invocation depends on the trigger mechanism, not the voice stack.** iOS uses Shortcuts with the Action Button or "Hey Siri, run [shortcut]"; Android uses Tasker with the Side Key, quick-tile, or Bluetooth buttons.',
        items: [
          '**iPhone Action Button (iPhone 15 Pro and newer):** assign the voice Shortcut to it, then press and hold the button to run it. This skips the step of waking Siri.',
          '**iPhone "Hey Siri, run [shortcut name]":** Siri starts first and then runs the Shortcut, which adds a step compared with the Action Button. Whether it works on a locked phone depends on your Siri settings.',
          '**Android Side button and settings:** on Galaxy phones you can set the Side button to open an app, for example a Tasker shortcut. The options differ by model and software version.',
          '**Android Tasker quick-tile:** add a quick-tile to the notification shade that runs the voice script. Two-swipe trigger from the lock screen.',
          '**Bluetooth buttons (e.g., Flic, generic media buttons):** pair with iOS or Android, configure to trigger the voice Shortcut / Tasker task. True hands-free (button on a desk, on a steering wheel, in a pocket).',
          '**CarPlay / Android Auto:** iOS 26.4 added a CarPlay category for [voice-based conversational apps](https://9to5mac.com/2026/02/18/ios-26-4-adds-support-for-voice-based-ai-apps-to-carplay/); developers need Apple\'s entitlement. The Shortcut and Termux setups on this page are not CarPlay or Android Auto apps.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'For in-car use, a small Bluetooth button can trigger the Shortcut or Tasker task, audio only. Set it up while parked and follow local rules on phone use while driving.',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy: Truly Offline vs Cloud-Assisted',
        content:
          '**A voice assistant is "truly offline" only if mic audio, transcripts, and TTS audio all stay on the device with no network calls.** An app marketed as "private" may still send transcripts or telemetry to a cloud — verify with airplane mode or a network monitor before trusting.',
        items: [
          '**How to verify "truly offline":** put the phone in airplane mode and use the assistant. If it works at full quality, it is truly offline. If it degrades or fails, some step depends on a cloud service.',
          '**Audio capture:** Whisper, WhisperKit and Sherpa-ONNX transcribe on the device. Whether recordings are kept or deleted depends on the app or script around them.',
          '**LLM inference:** a local model on the phone answers without sending the prompt to a server. Cloud-assisted features such as Siri AI, which also uses Apple\'s Private Cloud Compute, are a different case; keep them out of a strict offline setup.',
          '**TTS:** Piper and system TTS are fully on-device. Some "premium" cloud voices (ElevenLabs, OpenAI TTS) require sending the response text to a server — avoid these for true offline.',
          '**Hybrid path privacy posture:** in hybrid mode, audio stays on the phone (Whisper local), but the text transcript is sent to your home Ollama server over your home Wi-Fi. This is local-network-only, not cloud — the data stays inside your network. Acceptable for most privacy-conscious users; not equivalent to fully on-device for the strictest threat models.',
          '**App notes:** whisper.cpp and Argmax\'s WhisperKit are open source. Layla says local chat and voice run on the device, and offers a separate cloud mode. Private LLM and PocketPal AI run models on the device. Verify each in airplane mode.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'If offline operation is critical (source protection, healthcare, legal work), prefer open-source parts you can inspect, such as whisper.cpp and Ollama in Termux, and check network traffic. Closed-source apps can add cloud features in updates. Running locally does not by itself meet professional confidentiality or data-protection duties; this is not legal advice.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Common Mistakes',
        items: [
          '**Using Whisper Tiny for everything.** Tiny is fast but makes more errors (7.5% vs 3.4% WER for Small on clean audio), and noise adds to that. Use Small for general use.',
          '**Waiting for the full LLM response before TTS starts.** This adds noticeable delay. Stream LLM tokens to TTS as they arrive and let the first audio play after the first sentence, not after the full response.',
          '**Running an on-device LLM in a hot environment.** Heat from direct sun or a hot car can trigger thermal throttling, which slows token generation and adds latency. Use the hybrid path or keep the phone cool.',
          '**Trusting "private" without verification.** "Private" and "local" on a product page are claims, not proof: an app that processes locally may still send analytics, fetch updates or fall back to cloud transcription. Verify in airplane mode before sensitive use.',
          '**Building the Termux stack on a low-RAM phone.** Speech recognition and a 2.5 GB model need several GB of free memory at once; Android may close the process. On 6 GB phones, use a smaller model.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          'whisper.cpp: [github.com/ggml-org/whisper.cpp](https://github.com/ggml-org/whisper.cpp) (build steps and model sizes).',
          'Argmax open-source SDK with WhisperKit: [github.com/argmaxinc/argmax-oss-swift](https://github.com/argmaxinc/argmax-oss-swift).',
          'Piper TTS: [github.com/OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl) (current repository; the older rhasspy/piper is archived).',
          'Whisper model cards: [huggingface.co/openai/whisper-small](https://huggingface.co/openai/whisper-small).',
          'Private LLM: [App Store listing](https://apps.apple.com/app/id6448106860). LLM Farm: [github.com/guinmoon/LLMFarm](https://github.com/guinmoon/LLMFarm).',
          'Layla: [layla-network.ai](https://www.layla-network.ai/) and [Google Play](https://play.google.com/store/apps/details?id=com.layla).',
          'Llama 3.3 model sizes: [ollama.com/library/llama3.3](https://ollama.com/library/llama3.3).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Whisper or Piper better for a local voice assistant?',
            a: "They're not competitors — they do opposite jobs. Whisper converts your speech into text (speech-to-text); Piper converts the assistant's text response into speech (text-to-speech). A local voice assistant needs both, not one instead of the other: Whisper handles the input side, Piper (or the system TTS) handles the output side. If you're comparing TTS options specifically, Piper is lightweight and runs fully offline with 30+ language voices — the system TTS built into iOS/Android is the other local option.",
          },
          {
            q: 'How accurate is local Whisper vs cloud Whisper?',
            a: 'OpenAI\'s model cards report 3.4% word error rate for Whisper Small and 2.9% for Medium on clean LibriSpeech audio. Hosted services can run larger models, and noisy real-world audio gives higher error rates locally and in the cloud. Test with your own recordings before using either for long dictation.',
          },
          {
            q: 'Can a local voice assistant replace Siri completely?',
            a: 'No. It can handle private questions, drafting and summaries within the limits of a small model. System actions, HomeKit control through Siri, web search and live data are not covered without extra work. Many people keep both.',
          },
          {
            q: 'Does this work with CarPlay or Android Auto?',
            a: 'Not with the setups on this page. iOS 26.4 added a CarPlay category for voice-based conversational apps, but a Shortcut or Termux script is not such an app. A Bluetooth button can trigger your setup as audio only.',
          },
          {
            q: 'How do I trigger it hands-free?',
            a: 'iPhone: the Action Button (iPhone 15 Pro and newer) or "Hey Siri, [shortcut name]". Android: a Tasker quick-tile, a Bluetooth button or, on some Galaxy phones, a Side button app shortcut. The setups here have no always-listening wake word.',
          },
          {
            q: 'Can it handle multi-language conversations?',
            a: 'Yes, but with caveats. Whisper auto-detects the input language and supports 99 languages. Local LLMs vary: Phi-4 Mini handles English well and the major European languages reasonably; Qwen3 has strong multilingual support including Chinese; Gemma 3 supports 100+ languages. For TTS, Piper has voices in 30+ languages; system TTS depends on the OS language packs you have installed. Mid-conversation language switching works in Whisper but may confuse the LLM.',
          },
          {
            q: 'Does background noise break local STT?',
            a: 'Noise raises Whisper\'s error rate, most with the smallest models. Try Small first and Medium if your phone has enough memory, hold the microphone close and use voice activity detection.',
          },
          {
            q: 'How do I integrate with smart home devices locally?',
            a: 'Pipe the LLM\'s response through a parser that detects intents (e.g., "turn off the kitchen lights") and call your local smart home hub\'s API directly — Home Assistant has a REST API at your local IP, and Apple HomeKit integration works via the Shortcuts "Control Home" actions. Avoid cloud smart-home integrations (Alexa, Google Home) if you want a fully offline pipeline.',
          },
          {
            q: 'Can I customise the voice (TTS)?',
            a: 'Yes. Piper offers many downloadable voices in 30+ languages; a medium voice is about 60 MB. iOS lets you download higher-quality system voices under Accessibility settings, and Android supports other TTS engines. Voice cloning needs a separate tool chain.',
          },
          {
            q: 'Does battery life take a major hit?',
            a: 'Yes. We estimate 25–40% per hour of active conversation on flagship phones and ~10–15% in hybrid mode. Occasional questions cost little.',
          },
          {
            q: 'Will an iOS or Android update break this setup?',
            a: 'The core parts are ordinary apps, but Shortcuts actions can change and Android can tighten background limits for Termux. After a major update such as iOS 27 or Android 17, run your airplane-mode test again.',
          },
          { q: "Is there a newer Gemma than Gemma 3 for phones?", a: "Yes. According to [Google's announcement](https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/), Google released Gemma 4, which includes the small E2B and E4B models built for phones and other edge devices. This page compares Gemma 3, and PromptQuorum has not tested Gemma 4 E2B or E4B." },
          {
            q: 'What smartphone includes offline voice assistant functions for privacy?',
            a: 'Recent iPhones handle basic Siri commands such as timers and app launches offline, and Android phones can offer on-device speech recognition. Neither is a full offline conversation. For that, add a local app such as Layla, or build the stack above, on a phone with enough memory, and test it in airplane mode.',
          },
          {
            q: 'Is Whisper an LLM?',
            a: 'No. Whisper is a speech recognition model: it turns audio into text and does not answer questions. In a local voice assistant it feeds its transcript to a separate LLM, for example Phi-4 Mini running in Ollama or a phone app.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Best Local LLM Apps for iPhone in 2026](/power-local-llm/best-local-llm-apps-iphone-2026): apps such as PocketPal AI and Private LLM for the iPhone path.',
          '[Best Local LLM Apps for Android in 2026](/power-local-llm/best-local-llm-apps-android-2026) — base layer apps (Layla, Maid, MLC Chat, Termux + Ollama) for the Android path.',
          '[Best Mobile LLM Models in 2026: Phi-4 Mini vs Gemma 3 vs SmolLM](/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — model layer of the voice stack; benchmarks and quality vs latency trade-offs.',
          '[How to Run AI on a Tablet: iPad and Android (2026)](/power-local-llm/run-ai-on-tablet-ipad-android) — tablet equivalent for users wanting a larger-screen voice setup.',
          '[Best Local LLMs in 2026](/local-llms/best-local-llms-2026) — broader model authority covering all hardware tiers, useful for picking the LLM in the hybrid setup.',
          '[Local LLM Software Directory 2026](/directory) — directory entries for Whisper.cpp, WhisperKit, Piper TTS, and other voice-stack components.',
        ],
      },
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-06-12',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/voice-assistant-local-mobile-offline-overview-hero-de.webp',
    title: 'Einen lokalen Sprachassistenten auf Ihrem Telefon erstellen: Whisper + lokales LLM (keine Cloud) — 2026',
    seoTitle: 'Lokaler Sprachassistent Whisper LLM Telefon 2026',
    intro:
      'Ein vollständig offline arbeitender Sprachassistent auf iPhone oder Android besteht aus drei Komponenten: Whisper (oder On-Device-Diktat) für die Spracherkennung, ein lokales LLM für die Antwort und Piper oder die Systemstimme für die Ausgabe. PromptQuorum schätzt 0,8–1,5 Sekunden vom Sprechende bis zum ersten Ton auf Flaggschiff-Telefonen. Dieser Leitfaden zeigt den Weg für iPhone (Private LLM + Kurzbefehle), Android (Layla oder Termux + whisper.cpp) und Hybrid (Spracherkennung am Telefon + Ollama zu Hause), mit geschätzten Latenz- und Akkuwerten.',
    metaDescription:
      'Lokaler Sprachassistent für Mobilgeräte 2026: Offline-KI auf dem Smartphone. Whisper, lokale LLMs und TTS für private Sprachsteuerung ohne Cloud einrichten.',
    twitterDescription:
      'Bauen Sie einen Sprachassistenten, der offline läuft: On-Device-Spracherkennung + lokales LLM + Piper oder Systemstimme. Einrichtung für iPhone und Android mit geschätzter Latenz und Akkulast.',
    current_models_mentioned: [
      'Whisper Small',
      'Whisper Medium',
      'WhisperKit',
      'Phi-4 Mini',
      'Gemma 3 4B',
      'Piper TTS',
    ],
    current_hardware_mentioned: [
      'iPhone 17 Pro (A19 Pro)',
      'iPhone 16 Pro (A18 Pro, 8 GB RAM)',
      'Pixel 9 Pro (Tensor G4)',
      'Galaxy S25 Ultra (Snapdragon 8 Elite)',
      'OnePlus 13 (Snapdragon 8 Elite)',
    ],
    audience:
      'Datenschutzbewusste Telefonnutzer, die einen Siri / Google Assistant-Ersatz möchten, der vollständig auf dem Gerät läuft, einschließlich Reisender, Journalisten, Gesundheitsfachkräfte und Entwickler, die offline Sprach-Workflows erstellen.',
    readTime: '13 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    primaryTerm: 'local voice assistant',
    targetKeywords: [
      'lokaler Sprachassistent Telefon',
      'offline Whisper iPhone',
      'Whisper lokales LLM Android',
      'Siri Ersatz offline',
      'Piper TTS mobil',
      'WhisperKit iOS',
      'Layla Android Stimme',
    ],
    leadAnswerBlock:
      '**Ein vollständig offline arbeitender Sprachassistent braucht drei Komponenten: Whisper Small oder Medium (oder On-Device-Diktat) für die Spracherkennung, ein lokales LLM mit 3B–4B (Phi-4 Mini oder Gemma 3 4B) für die Antwort und Piper TTS oder die Systemstimme für die Ausgabe.** Auf dem iPhone ist ein Kurzbefehl praktikabel, der Ihre Frage diktiert, an Private LLM sendet und die Antwort vorliest. Unter Android bündelt Layla lokalen Chat mit Spracheingabe und Vorlesen, oder Sie bauen die Kette mit Termux + whisper.cpp + Ollama. Für ein größeres Modell nutzen Sie den Hybrid-Weg: Das Telefon transkribiert und schickt den Text an einen Mac oder PC mit Ollama. Alle Schritte auf dem Gerät funktionieren ohne Internet, sobald die Modelle geladen sind.',
    quickAnswerTop: {
      de: {
        question: 'Können Sie einen vollständig offline funktionierendes Sprachassistent auf einem Telefon 2026 erstellen?',
        answer:
          'Ja. Die Kette besteht aus Spracherkennung (Whisper), einem lokalen LLM mit 3B–4B (Phi-4 Mini oder Gemma 3 4B) und Piper TTS oder der Systemstimme von iOS bzw. Android. Auf dem iPhone verbindet ein Kurzbefehl Diktat, Private LLM und Sprachausgabe. Unter Android bündelt Layla lokalen Chat mit Stimme, oder Sie bauen die Kette in Termux mit whisper.cpp und Ollama. PromptQuorum schätzt etwa 0,9–1,6 Sekunden bis zum ersten Ton auf Flaggschiff-Telefonen. Beim Hybrid-Weg bleibt die Spracherkennung auf dem Telefon, nur Text geht an einen Rechner zu Hause mit größerem Modell.',
        bullets: [
          'Stack: Whisper (STT) + 3B–4B lokales LLM + Piper oder System-TTS — alles auf dem Gerät.',
          'iPhone: Kurzbefehle (Diktat) + Private LLM + iOS-Systemstimme. Geschätzte Latenz ~0,9–1,4 s auf dem 16 Pro.',
          'Android: Layla (Komplett-App) oder Termux + whisper.cpp + Ollama. Geschätzte Latenz ~1,0–1,6 s auf aktuellen Flaggschiffen.',
          'Hybrid: Das Telefon erkennt die Sprache und sendet das Transkript an Ollama zu Hause, zum Beispiel mit Llama 3.3 70B.',
          'Akku (1 Stunde aktives Gespräch, Schätzung): ~25–35 % beim iPhone 16 Pro; ~25–40 % bei Android-Flaggschiffen.',
          'Whisper Small (466 MB) ist eine praktikable Mobilgröße: 3,4 % Wortfehlerrate bei sauberem LibriSpeech-Audio (OpenAI-Modellkarte).',
          'Faustregel: Unter 2 Sekunden bis zum ersten Ton wirkt nutzbar, unter 1 Sekunde wirkt nativ.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: 'Wichtigste Erkenntnisse', anchor: '#key-takeaways' },
      { label: 'Schnelle Fakten', anchor: '#quick-facts' },
      { label: 'Welche Smartphones haben Offline-Sprachfunktionen?', anchor: '#built-in-voice' },
      { label: 'Welcher Sprachassistenten-Stack soll erstellt werden?', anchor: '#which-stack' },
      { label: 'Vergleich des Sprachassistenten-Stacks', anchor: '#stack-comparison' },
      { label: 'Der dreikomponentige Stack: STT + LLM + TTS', anchor: '#the-stack' },
      { label: 'iPhone-Einrichtung: Kurzbefehle + Private LLM', anchor: '#iphone-setup' },
      { label: 'Android-Setup: Layla oder Termux-Stack (5–15 Min.)', anchor: '#android-setup' },
      { label: 'Hybrid-Setup: Telefon-STT + Remote Ollama', anchor: '#hybrid-setup' },
      { label: 'Latenz-Budget: Wohin gehen die Sekunden', anchor: '#latency-budget' },
      { label: 'Genauigkeit und Akkulaufzeit über 1 Stunde', anchor: '#accuracy-battery' },
      { label: 'Freisprecheinrichtung: Shortcuts, Tasker, CarPlay, Android Auto', anchor: '#hands-free' },
      { label: 'Datenschutz: Wirklich offline vs. Cloud-gestützt', anchor: '#privacy' },
      { label: 'Häufige Fehler', anchor: '#common-mistakes' },
      { label: 'Quellen', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Weiterführende Lektüre', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Der vollständig offline-Stack ist Whisper (STT) + 3B–4B lokales LLM + Piper oder System-TTS.** Alle drei Komponenten laufen lokal auf dem Gerät, sobald sie installiert sind; keine Cloud-Aufrufe während des Betriebs.',
          '**iPhone: Kurzbefehle + Private LLM + iOS-Systemstimme ist ein kurzer Weg.** Der Kurzbefehl nimmt Ihre Frage als Text auf, Private LLM schreibt die Antwort und iOS liest sie vor. Geschätzt ~0,9–1,4 Sekunden bis zum ersten Ton auf dem iPhone 16 Pro.',
          '**Android: Layla nutzen oder die Kette mit Termux + whisper.cpp + Ollama bauen.** Layla ist der einfachere Weg, der Termux-Aufbau flexibler. Geschätzt ~1,0–1,6 Sekunden auf aktuellen Flaggschiffen.',
          '**Hybrid (Spracherkennung am Telefon + Ollama zu Hause) erlaubt ein größeres Modell.** Das Telefon transkribiert lokal und sendet nur den Text an einen Mac oder PC, der zum Beispiel Llama 3.3 70B ausführt. Dafür braucht es Ihr Heimnetz.',
          '**Whisper Small (466 MB) ist eine praktikable Mobilgröße.** Bei sauberem LibriSpeech-Audio nennen die OpenAI-Modellkarten 3,4 % Wortfehlerrate für Small, 2,9 % für Medium (1,5 GB) und 7,5 % für Tiny (75 MB). Störgeräusche erhöhen die Fehlerrate.',
          '**Die Akkulast ist hoch: geschätzt 25–35 % pro Stunde aktives Gespräch auf Flaggschiffen.** Im Hybrid-Modus laufen nur Spracherkennung und Audio auf dem Telefon, geschätzt ~10–15 % pro Stunde.',
          '**Das ersetzt Teile von Siri oder Google Assistant für Menschen, die lokale Verarbeitung bevorzugen.** Sie verzichten auf Websuche, Cloud-Smart-Home und die meisten Systemaktionen. Sie bekommen einen Assistenten, der ohne Verbindung und ohne Konto antwortet.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Schnelle Fakten',
        items: [
          '**STT-Engine:** Whisper.cpp (plattformübergreifend), WhisperKit (iOS, Apple Neural Engine optimiert), Sherpa-ONNX (Android, ONNX-Runtime).',
          '**LLM:** Phi-4 Mini (3,8B) auf Flaggschiff-Telefonen; Qwen3 1,7B oder SmolLM 2 1,7B auf älteren Geräten.',
          '**TTS:** Piper TTS (Open Source, GPL-3.0; eine Stimme mittlerer Qualität ist etwa 60 MB groß), iOS-Systemstimme (AVSpeechSynthesizer), Android-Systemstimme.',
          '**iPhone-Apps:** Private LLM (kostenpflichtig, mit Kurzbefehle-Unterstützung), PocketPal AI (kostenlos), Whisper Transcription (Dateitranskription).',
          '**Android-Apps:** Layla (Komplett-App), Termux + whisper.cpp + Ollama, Demo-Apps von Sherpa-ONNX.',
          '**Sprache-zu-erstem-Audio-Ziel:** unter 2 Sekunden = „nutzbar anfühlend"; unter 1 Sekunde = „wirkt nativ".',
          '**Akku (1 Stunde aktiv, Schätzung von PromptQuorum):** iPhone 16 Pro ~25–35 %; Pixel 9 Pro / Galaxy S25 Ultra ~25–40 %.',
        ],
      },
      builtInVoice: {
        id: 'built-in-voice',
        title: 'Welche Smartphones haben Offline-Sprachfunktionen eingebaut?',
        content:
          '**iPhones und Android-Telefone bringen einige On-Device-Sprachfunktionen mit, der eingebaute Assistent ist aber kein vollwertiger Offline-Gesprächspartner.** Für offene Fragen ohne Verbindung installieren Sie eine lokale Kette und testen Sie sie im Flugmodus.',
        items: [
          '**iPhone, klassisches Siri:** Seit iOS 15 funktionieren Timer, Wecker, App-Start, Musikwiedergabe und einige Einstellungen ohne Verbindung; Nachrichten, Wetter und Web-Antworten brauchen eine ([MacRumors](https://www.macrumors.com/how-to/use-on-device-siri-iphone-ipad)).',
          '**Siri AI:** am 14. September 2026 als Beta gestartet. Laut Apple läuft es auf dem Gerät und über Private Cloud Compute und ist auf dem iPhone in der EU und in China zunächst nicht verfügbar ([Apple](https://www.apple.com/uk/newsroom/2026/09/siri-ai-a-profoundly-more-capable-and-personal-assistant-is-here/)). Für strikte Offline-Nutzung nicht darauf setzen.',
          '**Android:** Apps können die On-Device-Spracherkennung des Systems nutzen, wo das Telefon sie anbietet ([Android-Referenz](https://developer.android.com/reference/android/speech/SpeechRecognizer)). Google AI Edge Gallery hat Spracherkennung und Sprachausgabe auf dem Gerät ergänzt ([Google](https://developers.googleblog.com/en/on-device-speech-recognition-and-text-to-speech-in-google-ai-edge-gallery/)).',
          '**Samsung Galaxy:** Laut Samsung arbeiten On-Device-KI-Funktionen auf dem Telefon, cloudbasierte brauchen eine Verbindung ([Samsung](https://www.samsung.com/ae/support/mobile-devices/how-to-distinguish-between-on-device-functions-and-cloud-based-functions-among-new-ai-features/)).',
        ],
      },
      whichStack: {
        id: 'which-stack',
        title: 'Welcher Sprachassistenten-Stack soll erstellt werden?',
        image: '/images/voice-assistant-local-mobile-offline-decision-tree-en.svg',
        imageCaption:
          'Entscheidungsbaum für den Sprachassistenten: vollständig auf dem Gerät (iPhone Kurzbefehle + Private LLM oder Android Layla / Termux) für Datenschutz, Hybrid (Spracherkennung am Telefon + Ollama 70B zu Hause) oder Cloud-Assistent für größere Modelle und Live-Daten. Latenz- und Akkuwerte sind Schätzungen.',
        content:
          '**Auf Flaggschiffen beginnen die meisten am besten mit dem Weg auf dem Gerät.** Er funktioniert offline und hält Audio und Text auf dem Telefon; wir schätzen unter 1,5 Sekunden bis zum ersten Ton. Den Hybrid-Weg wählen Sie, wenn Sie ein Modell der 70B-Klasse brauchen und auf Ihr Heimnetz angewiesen sein dürfen.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ein vollständig offline arbeitender Sprachassistent entsteht aus Spracherkennung (Whisper), einem lokalen LLM mit 3B–4B (Phi-4 Mini oder Gemma 3 4B) und Piper oder der Systemstimme; geschätzt 0,9–1,6 Sekunden bis zum ersten Ton auf Flaggschiffen.',
          },
          {
            type: 'plain-terms',
            text: 'Ein Sprachassistent hat drei Aufgaben: Sprache in Text wandeln, eine Antwort erzeugen und sie vorlesen. Alle drei können ohne Internet auf dem Telefon laufen. Wir schätzen die Schleife auf rund 1 Sekunde auf einem aktuellen Flaggschiff.',
          },
        ],
        decisionBlock: {
          title: 'Entscheidung: Welcher Sprachassistenten-Stack?',
          localIf: [
            'Sie möchten vollständige Datenschutz- und Offline-Betrieb → vollständig auf dem Gerät (iPhone oder Android-Weg)',
            'Sie reisen oft und möchten Sprachfunktionen auf Flugzeugen / in Bereichen ohne Signal → vollständig auf dem Gerät',
            'Sie sind Journalist, Gesundheitsfachkraft oder Rechtsanwalt → vollständig auf dem Gerät für Quelle / Patient / Klient-Vertraulichkeit',
            'Sie sind Entwickler, der einen offline-Sprach-Workflow prototypiert → vollständig auf dem Gerät',
          ],
          cloudIf: [
            'Sie benötigen 70B+ Modellqualität (komplexes Reasoning) → Hybrid-Weg (Telefon-STT + Remote Ollama zu Hause)',
            'Sie benötigen Echtzeit-Web-Suche oder Live-Daten → Cloud-Assistent (kein lokales Äquivalent 2026)',
            'Sie benötigen tiefe Integration mit proprietären Clouds (Google Calendar, iCloud, etc.) → Verwenden Sie Siri / Google Assistant weiterhin für diese Aufgaben',
          ],
          quick: [
            'Kurzer iPhone-Weg: Kurzbefehle + Private LLM + iOS-Stimme',
            'Android einfachster Weg: Layla (gebündelter Stack)',
            'Beste Qualität: Hybrid (Telefon-STT + Home Ollama 70B)',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: 'Beginnen Sie mit dem vollständig auf dem Gerät laufenden Weg, auch wenn Sie später einen Hybrid-Ansatz möchten. Das Setup auf dem Gerät lehrt Sie die beweglichen Teile (STT, LLM, TTS) und funktioniert ohne Home-Server-Abhängigkeit. Sobald es läuft, ist das Austauschen des LLM-Aufrufs von lokal zu einer Remote-Ollama-URL eine 1-Zeilen-Änderung.',
          },
        ],
      },
      stackComparison: {
        id: 'stack-comparison',
        title: 'Vergleich des Sprachassistenten-Stacks',
        content:
          '**Drei Varianten mit je eigenem Schwerpunkt: eine einzige App (Layla), Apple-eigene Werkzeuge (Kurzbefehle + Private LLM) oder Modellgröße (Hybrid).** Alle drei behalten Spracherkennung und Sprachausgabe auf dem Telefon; Hybrid verlagert nur das LLM auf einen Rechner zu Hause.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Auf dem iPhone Kurzbefehle + Private LLM + iOS-Stimme, unter Android Layla als Einzel-App, für ein größeres Modell Hybrid (Spracherkennung am Telefon + Ollama zu Hause).',
          },
          {
            type: 'plain-terms',
            text: 'Die Latenzzahlen unten sind Sprache-zu-erstem-Audio — die Zeit von Ihrer Sprechpause bis der Assistent anfängt zu antworten. Unter 2 Sekunden wirkt nutzbar; unter 1 Sekunde wirkt nativ. Akku ist der Prozentsatz, der über 1 Stunde aktives Hin- und Hergespräch entleert wird.',
          },
        ],
        columns: ['Stack', 'Latenz (Sprache → erstes Audio)', 'Akku (1 Stunde aktiv)', 'Am besten für'],
        rows: [
          { 'Stack': 'iPhone (Kurzbefehle + Private LLM)', 'Latenz (Sprache → erstes Audio)': '~0,9–1,4 s (Schätzung, 16 Pro)', 'Akku (1 Stunde aktiv)': '~25–35 % (Schätzung)', 'Am besten für': 'iOS-Nutzer mit Bordmitteln' },
          { 'Stack': 'Android (Layla, Komplett-App)', 'Latenz (Sprache → erstes Audio)': '~1,0–1,6 s (Schätzung, Flaggschiff)', 'Akku (1 Stunde aktiv)': '~25–40 % (Schätzung)', 'Am besten für': 'Android-Nutzer mit einer App' },
          { 'Stack': 'Android (Termux + whisper.cpp + Ollama)', 'Latenz (Sprache → erstes Audio)': '~1,2–2,0 s (Schätzung)', 'Akku (1 Stunde aktiv)': '~30–40 % (Schätzung)', 'Am besten für': 'Wer volle Kontrolle will' },
          { 'Stack': 'Hybrid (Telefon-STT + Ollama 70B)', 'Latenz (Sprache → erstes Audio)': '~1,5–2,5 s (Schätzung, WLAN)', 'Akku (1 Stunde aktiv)': '~10–15 % (Schätzung)', 'Am besten für': 'Größere Modelle im Heimnetz' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Meist bestimmt der erste Token des LLM die Latenz, nicht Whisper oder TTS. Ein kleineres Modell (Qwen3 1.7B statt Phi-4 Mini) senkt ihn nach unserer Schätzung von ~600 ms auf ~250 ms. Der Preis: kürzere, weniger detaillierte Antworten.',
          },
        ],
      },
      theStack: {
        id: 'the-stack',
        title: 'Der dreikomponentige Stack: STT + LLM + TTS',
        content:
          '**Sprache-zu-Text, das LLM und Text-zu-Sprache sind drei unabhängige Komponenten, die Sie einzeln austauschen können.** Die Optimierung einer von ihnen (kleinerer Whisper, schnellerer LLM, niedrigere TTS-Latenz) reduziert die Gesamtlatenz.',
        items: [
          '**STT: Whisper.cpp / WhisperKit / Sherpa-ONNX.** Whisper Small (466 MB) ist eine praktikable Mobilgröße; OpenAIs Modellkarte nennt 3,4 % Wortfehlerrate (WER) bei sauberem LibriSpeech-Audio. Medium (1,5 GB) erreicht 2,9 %, ist aber langsamer. Tiny (75 MB, 7,5 %) ist schnell, aber bei Lärm schwächer. WhisperKit führt Whisper auf Apple-Hardware aus.',
          '**LLM: Phi-4 Mini, Gemma 3 4B, Llama 3.2 3B.** Phi-4 Mini (3.8B, etwa 2,5 GB bei Q4_K_M) ist ein gängiger Standard auf Flaggschiffen. Wir schätzen ~400–800 ms bis zum ersten Token bei kurzem Prompt auf dem iPhone 16 Pro. Auf älteren Geräten ist Qwen3 1.7B schneller, mit kürzeren und einfacheren Antworten.',
          '**TTS: Piper oder Systemstimme.** [Piper](https://github.com/OHF-Voice/piper1-gpl) ist Open Source und bietet Stimmen in über 30 Sprachen; offizielle Pakete gibt es für Linux, macOS und Windows, und Sherpa-ONNX kann Piper-Stimmen auf Telefonen ausführen. Die Systemstimme (AVSpeechSynthesizer unter iOS, TextToSpeech unter Android) braucht keine Installation.',
          '**Sprachaktivitätserkennung (VAD).** Die meisten Apps verwenden Silero VAD oder webrtcvad, um zu erkennen, wenn Sie aufhören zu sprechen. Ein 200–500 ms Stille-Fenster ist die typische Schwelle für Äußerungsende. Zu kurz → schneidet Sie mitten im Satz ab; zu lang → addiert Latenz. 300 ms ist ein vernünftiger Standard.',
          '**Die vollständige Pipeline:** Mikrofon-Erfassung → VAD erkennt Sprachende → Whisper transkribiert → LLM generiert Antwort → TTS spricht. Werden die LLM-Token beim Eintreffen an TTS gestreamt, beginnt die Sprachausgabe, bevor die Antwort fertig ist; das Warten auf die ganze Antwort verzögert spürbar.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Wenn sich Ihre Kette träge anfühlt, messen Sie jeden Schritt: (Mikrofon → STT fertig), (STT fertig → erstes LLM-Token), (erstes LLM-Token → erster TTS-Ton). Meist dominiert ein Schritt. In der Schätzung auf dieser Seite ist das die Zeit bis zum ersten LLM-Token (~400–800 ms). Ein kleineres LLM verkürzt die gefühlte Latenz.',
          },
        ],
      },
      iphoneSetup: {
        id: 'iphone-setup',
        title: 'iPhone-Einrichtung: Kurzbefehle + Private LLM',
        content:
          '**Ein kurzer Offline-Weg auf dem iPhone ist ein Kurzbefehl: Frage diktieren, an Private LLM senden, Antwort vorlesen.** Private LLM nennt in der App-Store-Beschreibung Siri- und Kurzbefehle-Unterstützung und kostet einmalig 5,99 € (Preis am 12. Dezember 2026). PromptQuorum hat genau diese Kurzbefehl-Kette nicht getestet.',
        numberedItems: [
          'Installieren Sie [Private LLM](https://apps.apple.com/de/app/id6448106860) aus dem App Store (5,99 €, einmalig) und laden Sie ein Modell, das zu Ihrem iPhone passt, etwa auf Basis von Phi-4 oder Qwen 3.',
          'Für die Spracherkennung nutzen Sie die Aktion „Text diktieren“ in Kurzbefehle oder eine Whisper-App. Entwickler können auf [WhisperKit, jetzt Teil des Open-Source-SDK von Argmax](https://github.com/argmaxinc/argmax-oss-swift), aufbauen.',
          'Erstellen Sie einen Kurzbefehl mit drei Aktionen: (1) Text diktieren, (2) die Private-LLM-Aktion mit dem diktierten Text als Prompt, (3) Text vorlesen mit der Antwort.',
          'Legen Sie den Kurzbefehl auf die Aktionstaste (iPhone 15 Pro und neuer), ein Sperrbildschirm-Widget oder starten Sie ihn per Name mit Siri.',
          'Schalten Sie den Flugmodus ein und führen Sie ihn einmal aus. Scheitert das Diktat offline, fehlt Ihrer Sprache oder Ihrem Gerät eventuell das On-Device-Diktat; nutzen Sie dafür eine Whisper-App.',
          'Hinweis: [LLM Farm](https://github.com/guinmoon/LLMFarm), eine Open-Source-Alternative, gibt auf GitHub an, vorübergehend nicht in App Store und TestFlight verfügbar zu sein.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Nicht jede Chat-App bietet eine Kurzbefehle-Aktion. PocketPal AI ist eine kostenlose Option für getippten Offline-Chat; prüfen Sie den aktuellen Funktionsumfang, bevor Sie den Kurzbefehl darauf aufbauen.',
          },
        ],
      },
      androidSetup: {
        id: 'android-setup',
        title: 'Android-Setup: Layla oder Termux-Stack (5–15 Min.)',
        content:
          '**Zwei Android-Wege: Layla (eine App) oder Termux + whisper.cpp + Ollama (manuell, mehr Kontrolle).** Beide laufen offline, sobald die Modelle geladen sind.',
        items: [
          '**Weg A: Layla.** Installieren Sie [Layla](https://play.google.com/store/apps/details?id=com.layla&hl=de), laden Sie ein Modell und nutzen Sie Push-to-talk mit gesprochenen Antworten; laut Entwickler [läuft beides auf dem Gerät](https://blog.layla-network.ai/post/layla-chat-screen-explained). Die Engine der Spracherkennung nennt er nicht. Laut Play-Eintrag ist ein Flaggschiff mit mindestens 8 GB RAM nötig.',
          '**Weg B — Termux-Stack (15 Min.):**',
          'Installieren Sie Termux von F-Droid oder GitHub (das Termux-Projekt stuft die Google-Play-Version als experimentell ein).',
          'In Termux: `pkg update && pkg install git cmake clang ffmpeg termux-api` (für den Mikrofonzugriff zusätzlich die App Termux:API installieren).',
          'whisper.cpp bauen: `git clone https://github.com/ggml-org/whisper.cpp && cd whisper.cpp && cmake -B build && cmake --build build -j --config Release`, dann `sh ./models/download-ggml-model.sh small`. Das Programm liegt unter `build/bin/whisper-cli`.',
          'Ollama aus dem Termux-Repository installieren: `pkg install ollama`. `ollama serve` starten, dann in einer zweiten Sitzung `ollama pull phi4-mini`.',
          'Sprachausgabe: `termux-tts-speak` nutzt die Android-Systemstimme. Pipers `pip install piper-tts` liefert kein fertiges Android-Paket und kann in Termux beim Bauen scheitern.',
          'Verbinden Sie die Schritte mit einem kleinen Skript: mit `termux-microphone-record` aufnehmen, per ffmpeg in 16-kHz-WAV wandeln, `whisper-cli` ausführen, den Text an Ollama auf localhost:11434 senden und die Antwort vorlesen. Tasker oder Termux:Widget können das Skript starten.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Für Weg B legen Sie mit Termux:Widget eine Verknüpfung auf den Startbildschirm, die das Skript startet. Auch ein Bluetooth-Knopf oder eine Tasker-Schnelleinstellung funktionieren.',
          },
        ],
      },
      hybridSetup: {
        id: 'hybrid-setup',
        title: 'Hybrid-Setup: Telefon-STT + Remote Ollama',
        content:
          '**Der Hybrid-Stack verschiebt nur den LLM-Anruf auf einen Home-Computer, hält STT und TTS auf dem Gerät.** Dies gibt Zugriff auf 70B-Klassenmodelle (Llama 3.3 70B, Qwen2.5-Coder 32B), während der Datenschutz für das Audio erhalten bleibt (das nie das Telefon verlässt — nur die Textabschrift wird über Ihr Home-Wi-Fi gesendet).',
        numberedItems: [
          'Installieren Sie auf dem Heimrechner Ollama und führen Sie `ollama pull llama3.3:70b` aus. Der Download ist 43 GB groß und passt nicht auf eine einzelne 24-GB-Grafikkarte: Planen Sie etwa 48 GB GPU-Speicher oder einen Mac mit 64 GB Unified Memory ein. Mit 24 GB wählen Sie ein kleineres Modell wie `qwen3:32b`.',
          'Binden Sie Ollama mit `OLLAMA_HOST=0.0.0.0:11434 ollama serve` an Ihr Heimnetz und notieren Sie die lokale IP (zum Beispiel 192.168.1.20). Ollama hat kein Passwort: nur in einem vertrauenswürdigen Netz nutzen und den Port nie ins Internet weiterleiten.',
          'Auf dem Telefon konfigurieren Sie Ihre Voice-Assistant-Pipeline (iOS Shortcut oder Android Tasker), um die Whisper-Abschrift per HTTP POST an `[192.168.1.20:11434/api/generate](http://192.168.1.20:11434/api/generate)` zu senden, anstatt den lokalen LLM-Aufruf zu machen.',
          'TTS läuft immer noch auf dem Telefon (Piper oder Systemstimme) unter Verwendung des Antworttextes vom Home-Computer.',
          'Ergebnis: Die Spracherkennung läuft auf dem Telefon, der Heimrechner schreibt die Antwort, das Telefon liest sie vor. Wir schätzen ~1,5–2,5 Sekunden insgesamt; Hardware und Netz ändern das.',
        ],
        promptExamples: [
          {
            label: 'iOS Shortcut: Hybrid Voice Assistant (Action Button Trigger)',
            text: '1. Text diktieren → Ausgabe: Transkript.\n2. Inhalte von URL abrufen → URL: [192.168.1.20:11434/api/generate](http://192.168.1.20:11434/api/generate), Methode: POST, JSON-Body: {"model":"llama3.3:70b","prompt":"[Transkript]","stream":false} → Ausgabe: Antwort.\n3. Feld "response" auslesen.\n4. Text vorlesen → iOS-Systemstimme.\nAuf die Aktionstaste legen.',
          },
          {
            label: 'Tasker: Android Hybrid Voice Assistant',
            text: '1. Variable: %TRANSCRIPT = (Ausgabe von whisper-cli zur aufgenommenen Audiodatei).\n2. HTTP Request: URL [192.168.1.20:11434/api/generate](http://192.168.1.20:11434/api/generate), Methode POST, Body {"model":"llama3.3:70b","prompt":"%TRANSCRIPT","stream":false}.\n3. Variable: %REPLY = (Feld "response" aus dem JSON).\n4. Say: %REPLY (Android-Systemstimme).\nStart per Schnelleinstellung oder Bluetooth-Knopf.',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Für weniger Latenz im Hybrid-Betrieb stellen Sie Ollama auf Streaming (`"stream":true`) und geben die Token beim Eintreffen an TTS weiter, statt auf die ganze Antwort zu warten. iOS-Kurzbefehle können nicht nativ streamen, ein kleines Tasker-Plugin oder eine eigene iOS-App schon. Mit Streaming kann der erste Ton früher beginnen, auch wenn die Gesamtzeit gleich bleibt.',
          },
        ],
      },
      latencyBudget: {
        id: 'latency-budget',
        title: 'Latenz-Budget: Wohin gehen die Sekunden',
        image: '/images/voice-assistant-local-mobile-offline-latency-budget-en.svg',
        imageCaption:
          'Geschätztes Zeitbudget vom Sprechende bis zum ersten Ton auf dem iPhone 16 Pro: Sprechpausenerkennung 250 ms, Spracherkennung 200 ms, erster Token des LLM 700 ms (größter Anteil), erster Ton 150 ms; zusammen etwa 1,3 Sekunden.',
        content:
          '**Auf Flaggschiffen ist die Zeit bis zum ersten Token des LLM der größte Teil der Verzögerung, nach unserer Schätzung etwa die Hälfte.** Die folgenden Werte sind Schätzungen von PromptQuorum, keine Messungen.',
        columns: ['Schritt', 'Zeit (iPhone 16 Pro)', 'Notizen'],
        rows: [
          { 'Schritt': 'VAD Äußerungsende-Erkennung', 'Zeit (iPhone 16 Pro)': '~200–500 ms', 'Notizen': 'Optimierbar; 300 ms Standard. Zählt zur wahrgenommenen Latenz.' },
          { 'Schritt': 'Whisper Small STT (5-Sekunden-Äußerung)', 'Zeit (iPhone 16 Pro)': '~150–300 ms', 'Notizen': 'WhisperKit nutzt die Apple Neural Engine; das Tempo hängt von Modell und Telefon ab.' },
          { 'Schritt': 'LLM Zeit-zum-ersten-Token (Phi-4 Mini)', 'Zeit (iPhone 16 Pro)': '~400–800 ms', 'Notizen': 'Größter Beitrag. Kleineres Modell = schneller.' },
          { 'Schritt': 'TTS erstes Audio (Piper oder System)', 'Zeit (iPhone 16 Pro)': '~100–200 ms', 'Notizen': 'Hängt von der Stimme ab; beide testen.' },
          { 'Schritt': 'Gesamt Sprache-zu-erstem-Audio', 'Zeit (iPhone 16 Pro)': '~0,9–1,4 Sekunden', 'Notizen': 'Unter 2 Sekunden = „nutzbar anfühlend"; unter 1 Sekunde = „wirkt nativ".' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Für unter 1 Sekunde kombinieren Sie Whisper Tiny, Qwen3 1.7B und die Systemstimme; wir schätzen ~600–800 ms auf dem iPhone 16 Pro. Der Preis: schwächere Antworten und mehr Erkennungsfehler bei Lärm.',
          },
        ],
      },
      accuracyBattery: {
        id: 'accuracy-battery',
        title: 'Genauigkeit und Akkulaufzeit über 1 Stunde',
        content:
          '**Die OpenAI-Modellkarten nennen bei sauberem LibriSpeech-Audio 3,4 % Wortfehlerrate für Whisper Small und 2,9 % für Medium.** Der Akkuverbrauch bei 1 Stunde aktivem Gespräch liegt geschätzt bei ~25–35 % (iPhone 16 Pro) und ~25–40 % (Android-Flaggschiffe).',
        items: [
          '**Whisper-Wortfehlerrate bei sauberem LibriSpeech (niedriger ist besser):** Tiny 7,5 %, Small 3,4 %, Medium 2,9 % (Modellkarten [Tiny](https://huggingface.co/openai/whisper-tiny), [Small](https://huggingface.co/openai/whisper-small), [Medium](https://huggingface.co/openai/whisper-medium)). PromptQuorum hat kein verrauschtes Audio gemessen; dort ist mit mehr Fehlern zu rechnen.',
          '**Cloud und lokal:** Gehostete Dienste können größere Modelle als ein Telefon betreiben, und ihre Messbedingungen weichen ab. Vergleichen Sie beide mit eigenen Aufnahmen.',
          '**Akkuverbrauch (1 Stunde aktives Gespräch, Bildschirm an, Schätzung von PromptQuorum):** iPhone 16 Pro ~25–35 %; iPhone 17 Pro ~22–30 %; Pixel 9 Pro ~30–40 %; Galaxy S25 Ultra ~28–38 %. Hybrid ~10–15 %.',
          '**Wärme:** Lange LLM-Sitzungen erwärmen das Telefon, die Drosselung verlangsamt dann die Antworten. Wann das einsetzt, hängt von Gerät, Hülle und Raumtemperatur ab.',
          '**Abhilfe bei langen Sitzungen:** Telefon laden, auf eine feste Unterlage legen oder in den Hybrid-Modus wechseln.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Planen Sie bei langen Sitzungen das Laden ein: Unsere Schätzung für eine Stunde rein lokaler Sprachnutzung liegt bei bis zu 40 % Akku. Der Hybrid-Weg entlastet das Telefon.',
          },
        ],
      },
      handsFree: {
        id: 'hands-free',
        title: 'Freisprecheinrichtung: Shortcuts, Tasker, CarPlay, Android Auto',
        content:
          '**Freisprechauslösung hängt vom Auslösemechanismus ab, nicht vom Voice-Stack.** iOS verwendet Shortcuts mit dem Action Button oder „Hey Siri, run [Shortcut]"; Android verwendet Tasker mit der Seitentaste, Schnellkachel oder Bluetooth-Buttons.',
        items: [
          '**iPhone Action Button (iPhone 15 Pro und neuer):** Legen Sie den Sprach-Kurzbefehl darauf und halten Sie die Taste gedrückt, um ihn zu starten. Das Aufwecken von Siri entfällt.',
          '**iPhone „Hey Siri, run [Shortcut-Name]":** Zuerst startet Siri, dann der Kurzbefehl; das ist ein Schritt mehr als beim Action Button. Ob es bei gesperrtem Telefon klappt, hängt von den Siri-Einstellungen ab.',
          '**Android-Seitentaste und Einstellungen:** Auf Galaxy-Telefonen lässt sich die Seitentaste so einstellen, dass sie eine App öffnet, etwa eine Tasker-Verknüpfung. Die Optionen hängen von Modell und Softwarestand ab.',
          '**Android Tasker Schnellkachel:** Fügen Sie eine Schnellkachel zur Benachrichtigungsleiste hinzu, die das Voice-Skript ausführt. Zwei-Wischen Auslösen von dem Sperrbildschirm.',
          '**Bluetooth-Buttons (z. B. Flic, generische Media-Buttons):** Koppeln Sie mit iOS oder Android, konfigurieren Sie zum Auslösen der Voice Shortcut / Tasker Task. Echter Freisprechbetrieb (Button auf einem Schreibtisch, auf einem Lenkrad, in einer Tasche).',
          '**CarPlay / Android Auto:** iOS 26.4 hat eine CarPlay-Kategorie für [sprachbasierte Dialog-Apps](https://9to5mac.com/2026/02/18/ios-26-4-adds-support-for-voice-based-ai-apps-to-carplay/) ergänzt; Entwickler brauchen dafür Apples Berechtigung. Die Kurzbefehl- und Termux-Aufbauten hier sind keine CarPlay- oder Android-Auto-Apps.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Im Auto kann ein kleiner Bluetooth-Knopf den Kurzbefehl oder die Tasker-Aufgabe starten, nur mit Audio. Richten Sie das im Stand ein und beachten Sie die Regeln zur Handynutzung am Steuer.',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz: Wirklich offline vs. Cloud-gestützt',
        content:
          '**Ein Sprachassistent ist „wirklich offline" nur, wenn Mikrofon-Audio, Abschriften und TTS-Audio alle auf dem Gerät bleiben und keine Netzwerkanrufe erfolgen.** Eine als „privat" beworbene App kann trotzdem Abschriften oder Telemetrie an eine Cloud senden — prüfen Sie mit Flugmodus oder Netzwerk-Monitor, bevor Sie ihr vertrauen.',
        items: [
          '**So überprüfen Sie „wirklich offline":** Setzen Sie das Telefon in den Flugzeugmodus und verwenden Sie den Assistenten. Wenn es mit voller Qualität funktioniert, ist es wirklich offline. Wenn es sich verschlechtert oder fehlschlägt, ist ein Schritt von einem Cloud-Dienst abhängig.',
          '**Audioaufnahme:** Whisper, WhisperKit und Sherpa-ONNX transkribieren auf dem Gerät. Ob Aufnahmen gespeichert oder gelöscht werden, hängt von der App oder dem Skript darum herum ab.',
          '**LLM-Inferenz:** Ein lokales Modell auf dem Telefon antwortet, ohne den Prompt an einen Server zu senden. Cloud-gestützte Funktionen wie Siri AI, das auch Apples Private Cloud Compute nutzt, sind ein anderer Fall; lassen Sie sie aus einem strikten Offline-Aufbau heraus.',
          '**TTS:** Piper und System-TTS sind vollständig auf dem Gerät. Einige „Premium" Cloud-Stimmen (ElevenLabs, OpenAI TTS) erfordern das Senden des Antworttexts an einen Server — vermeiden Sie diese für echte Offline.',
          '**Hybrid-Pfad-Datenschutzhaltung:** Im Hybrid-Modus bleibt Audio auf dem Telefon (Whisper lokal), aber die Textabschrift wird an Ihren Home Ollama-Server über Ihr Home-Wi-Fi gesendet. Dies ist lokales-Netzwerk-nur, nicht Cloud — die Daten bleiben in Ihrem Netzwerk. Akzeptabel für die meisten datenschutzbewussten Nutzer; nicht äquivalent zu vollständig auf dem Gerät für die strengsten Bedrohungsmodelle.',
          '**Zu den Apps:** whisper.cpp und WhisperKit von Argmax sind Open Source. Layla gibt an, lokalen Chat und Sprache auf dem Gerät auszuführen, und bietet einen separaten Cloud-Modus. Private LLM und PocketPal AI führen Modelle auf dem Gerät aus. Prüfen Sie jede im Flugmodus.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Ist Offline-Betrieb entscheidend (Quellenschutz, Gesundheit, Recht), bevorzugen Sie einsehbare Open-Source-Bausteine wie whisper.cpp und Ollama in Termux und kontrollieren Sie den Netzwerkverkehr. Closed-Source-Apps können mit Updates Cloud-Funktionen ergänzen. Lokaler Betrieb allein erfüllt noch keine berufliche Schweigepflicht und keine Datenschutzpflichten; dies ist keine Rechtsberatung.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Häufige Fehler',
        items: [
          '**Whisper Tiny für alles nutzen.** Tiny ist schnell, macht aber mehr Fehler (7,5 % gegenüber 3,4 % WER bei Small auf sauberem Audio), Lärm kommt hinzu. Für den Alltag Small verwenden.',
          '**Auf die vollständige LLM-Antwort warten, bevor TTS startet.** Das verzögert spürbar. Streamen Sie die Token an TTS und lassen Sie den ersten Ton nach dem ersten Satz starten, nicht erst nach der ganzen Antwort.',
          '**Ein LLM auf dem Gerät in heißer Umgebung ausführen.** Hitze durch direkte Sonne oder ein heißes Auto kann thermische Drosselung auslösen; die Token kommen dann langsamer und die Latenz steigt. Nutzen Sie den Hybrid-Weg oder halten Sie das Telefon kühl.',
          '**„Privat" ungeprüft vertrauen.** „Privat" und „lokal" auf einer Produktseite sind Angaben, kein Beweis: Auch eine lokal arbeitende App kann Analysedaten senden, Updates laden oder auf Cloud-Transkription ausweichen. Prüfen Sie vor sensibler Nutzung im Flugmodus.',
          '**Die Termux-Kette auf einem Telefon mit wenig RAM bauen.** Spracherkennung und ein 2,5-GB-Modell brauchen zugleich mehrere GB freien Speicher; Android kann den Prozess beenden. Bei 6 GB ein kleineres Modell wählen.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          'whisper.cpp: [github.com/ggml-org/whisper.cpp](https://github.com/ggml-org/whisper.cpp) (Bauanleitung und Modellgrößen).',
          'Open-Source-SDK von Argmax mit WhisperKit: [github.com/argmaxinc/argmax-oss-swift](https://github.com/argmaxinc/argmax-oss-swift).',
          'Piper TTS: [github.com/OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl) (aktuelles Repository; das ältere rhasspy/piper ist archiviert).',
          'Whisper-Modellkarten: [huggingface.co/openai/whisper-small](https://huggingface.co/openai/whisper-small).',
          'Private LLM: [App-Store-Eintrag](https://apps.apple.com/de/app/id6448106860). LLM Farm: [github.com/guinmoon/LLMFarm](https://github.com/guinmoon/LLMFarm).',
          'Layla: [layla-network.ai](https://www.layla-network.ai/) und [Google Play](https://play.google.com/store/apps/details?id=com.layla&hl=de).',
          'Modellgrößen von Llama 3.3: [ollama.com/library/llama3.3](https://ollama.com/library/llama3.3).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist Whisper oder Piper besser für einen lokalen Sprachassistenten?',
            a: 'Sie sind keine Konkurrenten — sie erledigen gegensätzliche Aufgaben. Whisper wandelt Ihre Sprache in Text um (Speech-to-Text); Piper wandelt die Textantwort des Assistenten in Sprache um (Text-to-Speech). Ein lokaler Sprachassistent braucht beide, nicht eines statt des anderen: Whisper übernimmt die Eingabeseite, Piper (oder die System-TTS) die Ausgabeseite. Wenn Sie speziell TTS-Optionen vergleichen: Piper ist leichtgewichtig, läuft vollständig offline und bietet Stimmen in über 30 Sprachen — die in iOS/Android integrierte System-TTS ist die andere lokale Option.',
          },
          {
            q: 'Wie genau ist lokales Whisper gegenüber Cloud-Whisper?',
            a: 'Die OpenAI-Modellkarten nennen bei sauberem LibriSpeech-Audio 3,4 % Wortfehlerrate für Whisper Small und 2,9 % für Medium. Gehostete Dienste können größere Modelle nutzen, und verrauschtes Alltagsaudio erhöht die Fehlerrate lokal wie in der Cloud. Testen Sie vor langen Diktaten mit eigenen Aufnahmen.',
          },
          {
            q: 'Kann ein lokaler Sprachassistent Siri vollständig ersetzen?',
            a: 'Nein. Er kann private Fragen, Entwürfe und Zusammenfassungen im Rahmen eines kleinen Modells erledigen. Systemaktionen, HomeKit-Steuerung über Siri, Websuche und Live-Daten sind ohne Zusatzarbeit nicht abgedeckt. Viele behalten beides.',
          },
          {
            q: 'Funktioniert das mit CarPlay oder Android Auto?',
            a: 'Nicht mit den Aufbauten dieser Seite. iOS 26.4 hat eine CarPlay-Kategorie für sprachbasierte Dialog-Apps ergänzt, ein Kurzbefehl oder Termux-Skript ist aber keine solche App. Ein Bluetooth-Knopf kann Ihren Aufbau nur mit Audio auslösen.',
          },
          {
            q: 'Wie löse ich ihn freihändig aus?',
            a: 'iPhone: Aktionstaste (iPhone 15 Pro und neuer) oder „Hey Siri, [Name des Kurzbefehls]“. Android: Tasker-Schnelleinstellung, Bluetooth-Knopf oder bei manchen Galaxy-Modellen eine App-Verknüpfung auf der Seitentaste. Ein dauerhaft lauschendes Aktivierungswort gibt es in diesen Aufbauten nicht.',
          },
          {
            q: 'Kann es mehrsprachige Gespräche handhaben?',
            a: 'Ja, aber mit Vorbehalten. Whisper erkennt die Eingabesprache automatisch und unterstützt 99 Sprachen. Lokale LLMs variieren: Phi-4 Mini verarbeitet Englisch gut und die großen europäischen Sprachen angemessen; Qwen3 hat starke mehrsprachige Unterstützung einschließlich Chinesisch; Gemma 3 unterstützt 100+ Sprachen. Für TTS, Piper hat Stimmen in 30+ Sprachen; System-TTS hängt von den OS-Sprachpaketen ab, die Sie installiert haben. Sprache-Wechsel in den Gesprächen funktioniert in Whisper, aber kann das LLM verwirren.',
          },
          {
            q: 'Macht Hintergrundlärm die lokale Spracherkennung kaputt?',
            a: 'Lärm erhöht die Fehlerrate von Whisper, am stärksten bei den kleinsten Modellen. Versuchen Sie zuerst Small und bei genügend Speicher Medium, halten Sie das Mikrofon nah und nutzen Sie Sprechpausenerkennung.',
          },
          {
            q: 'Wie integriere ich mit Smart-Home-Geräten lokal?',
            a: 'Leiten Sie die LLM-Antwort durch einen Parser, der Intents erkennt (z. B. „Küchenlicht ausschalten") und rufen Sie direkt die API Ihres lokalen Smart-Home-Hub auf — Home Assistant hat eine REST-API auf Ihrer lokalen IP, und Apple HomeKit-Integration funktioniert über Shortcuts „Control Home"-Aktionen. Vermeiden Sie Cloud Smart-Home-Integrationen (Alexa, Google Home), wenn Sie einen vollständig offline-Pipeline möchten.',
          },
          {
            q: 'Kann ich die Stimme (TTS) anpassen?',
            a: 'Ja. Piper bietet viele herunterladbare Stimmen in über 30 Sprachen; eine Stimme mittlerer Qualität ist etwa 60 MB groß. iOS erlaubt das Laden hochwertigerer Systemstimmen in den Bedienungshilfen, Android unterstützt andere TTS-Engines. Stimmenklonen braucht eine eigene Werkzeugkette.',
          },
          {
            q: 'Leidet der Akku stark?',
            a: 'Ja. Wir schätzen 25–40 % pro Stunde aktives Gespräch auf Flaggschiffen und ~10–15 % im Hybrid-Modus. Gelegentliche Fragen kosten wenig.',
          },
          {
            q: 'Macht ein iOS- oder Android-Update den Aufbau kaputt?',
            a: 'Die Kernbausteine sind normale Apps, aber Kurzbefehle-Aktionen können sich ändern und Android kann Hintergrundlimits für Termux verschärfen. Nach großen Updates wie iOS 27 oder Android 17 den Flugmodus-Test wiederholen.',
          },
          { q: "Gibt es für Smartphones ein neueres Gemma als Gemma 3?", a: "Ja. Laut [Googles Ankündigung](https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/) hat Google Gemma 4 veröffentlicht, das die kleinen Modelle E2B und E4B für Smartphones und andere Edge-Geräte enthält. Diese Seite vergleicht Gemma 3, und PromptQuorum hat Gemma 4 E2B und E4B nicht getestet." },
          {
            q: 'Welches Smartphone hat Offline-Sprachassistentenfunktionen für den Datenschutz?',
            a: 'Aktuelle iPhones erledigen einfache Siri-Befehle wie Timer und App-Start offline, und Android-Telefone können On-Device-Spracherkennung anbieten. Beides ist kein vollwertiges Offline-Gespräch. Dafür installieren Sie eine lokale App wie Layla oder bauen die obige Kette auf einem Telefon mit genug Speicher und testen sie im Flugmodus.',
          },
          {
            q: 'Ist Whisper ein LLM?',
            a: 'Nein. Whisper ist ein Spracherkennungsmodell: Es wandelt Audio in Text und beantwortet keine Fragen. In einem lokalen Sprachassistenten gibt es das Transkript an ein separates LLM weiter, etwa Phi-4 Mini in Ollama oder in einer Telefon-App.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Lektüre',
        items: [
          '[Best Local LLM Apps für iPhone 2026](/de/power-local-llm/best-local-llm-apps-iphone-2026): Apps wie PocketPal AI und Private LLM für den iPhone-Weg.',
          '[Best Local LLM Apps für Android 2026](/de/power-local-llm/best-local-llm-apps-android-2026) — Basis-Layer-Apps (Layla, Maid, MLC Chat, Termux + Ollama) für den Android-Weg.',
          '[Best Mobile LLM Models 2026: Phi-4 Mini vs Gemma 3 vs SmolLM](/de/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — Modell-Layer des Voice-Stacks; Benchmarks und Qualität vs. Latentz-Kompromisse.',
          '[So führen Sie KI auf einem Tablet aus: iPad und Android (2026)](/de/power-local-llm/run-ai-on-tablet-ipad-android) — Tablet-Äquivalent für Nutzer, die einen großeren-Bildschirm Voice-Setup mögen.',
          '[Best Local LLMs 2026](/de/local-llms/best-local-llms-2026) — breitere Modell-Autorität, die alle Hardware-Ebenen abdeckt, nützlich zum Auswählen des LLM im Hybrid-Setup.',
          '[Local LLM Software Directory 2026](/de/directory) — Verzeichniseinträge für Whisper.cpp, WhisperKit, Piper TTS und andere Voice-Stack-Komponenten.',
        ],
      },
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-06-12',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/voice-assistant-local-mobile-offline-overview-hero-fr.webp',
    title: 'Construire un assistant vocal local sur votre téléphone : Whisper + LLM local (sans cloud) — 2026',
    seoTitle: 'Assistant vocal local Whisper LLM téléphone 2026',
    intro:
      'Un assistant vocal entièrement hors ligne sur iPhone ou Android empile trois composants : Whisper (ou la dictée sur l\'appareil) pour la reconnaissance vocale, un LLM local pour la réponse et Piper ou la voix système pour la sortie. PromptQuorum estime 0,8 à 1,5 seconde entre la fin de la phrase et le premier son sur les téléphones haut de gamme. Ce guide couvre les parcours iPhone (Private LLM + Raccourcis), Android (Layla ou Termux + whisper.cpp) et hybride (reconnaissance sur le téléphone + Ollama à la maison), avec des valeurs estimées de latence et de batterie.',
    metaDescription:
      'Assistant vocal local pour mobile 2026 : IA hors ligne sur smartphone. Whisper, LLMs locaux et TTS pour un contrôle vocal privé sans connexion cloud.',
    twitterDescription:
      'Créez un assistant vocal qui fonctionne hors ligne : reconnaissance vocale sur l\'appareil + LLM local + Piper ou voix système. Configuration iPhone et Android, latence et batterie estimées.',
    current_models_mentioned: [
      'Whisper Small',
      'Whisper Medium',
      'WhisperKit',
      'Phi-4 Mini',
      'Gemma 3 4B',
      'Piper TTS',
    ],
    current_hardware_mentioned: [
      'iPhone 17 Pro (A19 Pro)',
      'iPhone 16 Pro (A18 Pro, 8 GB RAM)',
      'Pixel 9 Pro (Tensor G4)',
      'Galaxy S25 Ultra (Snapdragon 8 Elite)',
      'OnePlus 13 (Snapdragon 8 Elite)',
    ],
    audience:
      'Utilisateurs conscients de la vie privée qui souhaitent un remplaçant Siri / Google Assistant s\'exécutant entièrement sur l\'appareil, y compris les voyageurs, journalistes, professionnels de santé et développeurs créant des flux de travail vocaux hors ligne.',
    readTime: '13 min de lecture',
    educationalLevel: 'Intermediate',
    primaryTerm: 'local voice assistant',
    targetKeywords: [
      'assistant vocal local téléphone',
      'Whisper hors ligne iPhone',
      'Whisper LLM local Android',
      'remplacement Siri hors ligne',
      'Piper TTS mobile',
      'WhisperKit iOS',
      'Layla Android vocal',
    ],
    leadAnswerBlock:
      '**Un assistant vocal entièrement hors ligne demande trois composants : Whisper Small ou Medium (ou la dictée sur l\'appareil) pour la reconnaissance vocale, un LLM local de 3B à 4B (Phi-4 Mini ou Gemma 3 4B) pour la réponse, et Piper TTS ou la voix système pour le son.** Sur iPhone, un parcours pratique est un raccourci qui dicte votre question, l\'envoie à Private LLM et lit la réponse. Sur Android, Layla réunit chat local, saisie vocale et lecture à voix haute, ou vous assemblez la chaîne avec Termux + whisper.cpp + Ollama. Pour un modèle plus grand, choisissez le mode hybride : le téléphone transcrit puis envoie le texte à un Mac ou PC avec Ollama. Les étapes sur l\'appareil fonctionnent sans Internet une fois les modèles téléchargés.',
    quickAnswerTop: {
      fr: {
        question: 'Pouvez-vous construire un assistant vocal entièrement hors ligne sur un téléphone en 2026 ?',
        answer:
          'Oui. La chaîne associe reconnaissance vocale (Whisper), LLM local de 3B à 4B (Phi-4 Mini ou Gemma 3 4B) et Piper TTS ou la voix système d\'iOS ou d\'Android. Sur iPhone, un raccourci enchaîne dictée, Private LLM et lecture vocale. Sur Android, Layla réunit chat local et voix, ou vous montez la chaîne dans Termux avec whisper.cpp et Ollama. PromptQuorum estime environ 0,9 à 1,6 seconde jusqu\'au premier son sur les téléphones haut de gamme. En mode hybride, la reconnaissance reste sur le téléphone et seul le texte part vers un ordinateur à la maison avec un modèle plus grand.',
        bullets: [
          'Pile : Whisper (STT) + LLM local 3B–4B + Piper ou TTS système — tout sur l\'appareil.',
          'iPhone : Raccourcis (dictée) + Private LLM + voix système iOS. Latence estimée ~0,9 à 1,4 s sur 16 Pro.',
          'Android : Layla (tout-en-un) ou Termux + whisper.cpp + Ollama. Latence estimée ~1,0 à 1,6 s sur les modèles haut de gamme récents.',
          'Hybride : le téléphone transcrit et envoie le texte à Ollama à la maison, par exemple avec Llama 3.3 70B.',
          'Batterie (1 heure de conversation active, estimation) : ~25 à 35 % sur iPhone 16 Pro ; ~25 à 40 % sur Android haut de gamme.',
          'Whisper Small (466 Mo) est une taille mobile pratique : 3,4 % de taux d\'erreur sur l\'audio propre LibriSpeech (fiche modèle OpenAI).',
          'Règle pratique : moins de 2 secondes avant le premier son paraît utilisable ; moins d\'une seconde paraît natif.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: 'Principaux enseignements', anchor: '#key-takeaways' },
      { label: 'Faits rapides', anchor: '#quick-facts' },
      { label: 'Quels téléphones ont la voix hors ligne ?', anchor: '#built-in-voice' },
      { label: 'Quelle pile d\'assistant vocal construire ?', anchor: '#which-stack' },
      { label: 'Comparaison de la pile d\'assistant vocal', anchor: '#stack-comparison' },
      { label: 'La pile à trois composants : STT + LLM + TTS', anchor: '#the-stack' },
      { label: 'Configuration iPhone : Raccourcis + Private LLM', anchor: '#iphone-setup' },
      { label: 'Configuration Android : Layla ou pile Termux (5–15 min)', anchor: '#android-setup' },
      { label: 'Configuration hybride : STT téléphone + Ollama distant', anchor: '#hybrid-setup' },
      { label: 'Budget de latence : où vont les secondes', anchor: '#latency-budget' },
      { label: 'Précision et autonomie batterie sur 1 heure', anchor: '#accuracy-battery' },
      { label: 'Mains libres : Raccourcis, Tasker, CarPlay, Android Auto', anchor: '#hands-free' },
      { label: 'Confidentialité : vraiment hors ligne vs cloud-assisté', anchor: '#privacy' },
      { label: 'Erreurs courantes', anchor: '#common-mistakes' },
      { label: 'Sources', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lectures connexes', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**La pile entièrement hors ligne est Whisper (STT) + LLM local 3B–4B + Piper ou TTS système.** Les trois composants s\'exécutent localement sur l\'appareil une fois installés ; aucun appel cloud pendant le fonctionnement.',
          '**iPhone : Raccourcis + Private LLM + voix système iOS est un parcours court.** Le raccourci transforme votre question en texte, Private LLM rédige la réponse et iOS la lit. Premier son estimé à ~0,9 à 1,4 seconde sur iPhone 16 Pro.',
          '**Android : utilisez Layla, ou montez la chaîne avec Termux + whisper.cpp + Ollama.** Layla est le chemin le plus simple, Termux le plus flexible. Premier son estimé à ~1,0 à 1,6 seconde sur les modèles haut de gamme récents.',
          '**L\'hybride (reconnaissance sur le téléphone + Ollama à distance) permet un modèle plus grand.** Le téléphone transcrit localement et n\'envoie que le texte à un Mac ou PC qui exécute par exemple Llama 3.3 70B. Il faut votre réseau domestique.',
          '**Whisper Small (466 Mo) est une taille mobile pratique.** Sur l\'audio propre LibriSpeech, les fiches d\'OpenAI indiquent un taux d\'erreur de 3,4 % pour Small, 2,9 % pour Medium (1,5 Go) et 7,5 % pour Tiny (75 Mo). Le bruit augmente les erreurs.',
          '**La batterie baisse vite : environ 25 à 35 % par heure de conversation active sur les modèles haut de gamme, selon notre estimation.** En hybride, seuls la reconnaissance et l\'audio tournent sur le téléphone, soit ~10 à 15 % par heure.',
          '**Cela remplace une partie de Siri ou de Google Assistant pour qui préfère le traitement local.** Vous perdez la recherche web, la domotique cloud et la plupart des actions système. Vous gagnez un assistant qui répond sans connexion ni compte.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Faits rapides',
        items: [
          '**Moteur STT :** Whisper.cpp (multiplateforme), WhisperKit (iOS, Neural Engine Apple optimisé), Sherpa-ONNX (Android, runtime ONNX).',
          '**LLM :** Phi-4 Mini (3.8B) sur téléphones phares ; Qwen3 1.7B ou SmolLM 2 1.7B sur appareils plus anciens.',
          '**TTS :** Piper TTS (open source, GPL-3.0 ; une voix de qualité moyenne pèse environ 60 Mo), voix système iOS (AVSpeechSynthesizer), voix système Android.',
          '**Apps iPhone :** Private LLM (payante, compatible Raccourcis), PocketPal AI (gratuite), Whisper Transcription (transcription de fichiers).',
          '**Apps Android :** Layla (tout-en-un), Termux + whisper.cpp + Ollama, apps de démonstration Sherpa-ONNX.',
          '**Cible parole vers premier audio :** moins de 2 secondes = « se sentir utilisable » ; moins de 1 seconde = « se sentir natif ».',
          '**Batterie (1 heure active, estimation PromptQuorum) :** iPhone 16 Pro ~25 à 35 % ; Pixel 9 Pro / Galaxy S25 Ultra ~25 à 40 %.',
        ],
      },
      builtInVoice: {
        id: 'built-in-voice',
        title: 'Quels téléphones intègrent des fonctions vocales hors ligne ?',
        content:
          '**Les iPhone et les téléphones Android ont des fonctions vocales sur l\'appareil, mais l\'assistant intégré n\'est pas un véritable interlocuteur hors ligne.** Pour des questions ouvertes sans connexion, installez une chaîne locale et testez-la en mode avion.',
        items: [
          '**iPhone, Siri classique :** depuis iOS 15, minuteurs, alarmes, ouverture d\'apps, lecture de musique et certains réglages fonctionnent sans connexion ; messages, météo et réponses du web en exigent une ([MacRumors](https://www.macrumors.com/how-to/use-on-device-siri-iphone-ipad)).',
          '**Siri AI :** lancé le 14 septembre 2026 en version bêta. Apple indique qu\'il s\'exécute sur l\'appareil et sur Private Cloud Compute, et qu\'il n\'est pas disponible au départ sur iPhone dans l\'UE ni en Chine ([Apple](https://www.apple.com/uk/newsroom/2026/09/siri-ai-a-profoundly-more-capable-and-personal-assistant-is-here/)). Ne comptez pas dessus pour un usage strictement hors ligne.',
          '**Android :** les apps peuvent utiliser la reconnaissance vocale sur l\'appareil du système quand le téléphone la propose ([référence Android](https://developer.android.com/reference/android/speech/SpeechRecognizer)). Google AI Edge Gallery a ajouté la reconnaissance et la synthèse vocales sur l\'appareil ([Google](https://developers.googleblog.com/en/on-device-speech-recognition-and-text-to-speech-in-google-ai-edge-gallery/)).',
          '**Samsung Galaxy :** Samsung indique que les fonctions d\'IA sur l\'appareil marchent sur le téléphone, alors que les fonctions cloud exigent une connexion ([Samsung](https://www.samsung.com/ae/support/mobile-devices/how-to-distinguish-between-on-device-functions-and-cloud-based-functions-among-new-ai-features/)).',
        ],
      },
      whichStack: {
        id: 'which-stack',
        title: 'Quelle pile d\'assistant vocal construire ?',
        image: '/images/voice-assistant-local-mobile-offline-decision-tree-en.svg',
        imageCaption:
          'Arbre de décision : tout sur l\'appareil (iPhone Raccourcis + Private LLM, ou Android Layla / Termux) pour la confidentialité, hybride (reconnaissance sur le téléphone + Ollama 70B à la maison) ou assistant cloud pour des modèles plus grands et des données en direct. Latence et batterie sont des estimations.',
        content:
          '**Sur un téléphone haut de gamme, commencez en général par le parcours sur l\'appareil.** Il fonctionne hors ligne et garde audio et texte sur le téléphone ; nous estimons moins de 1,5 seconde avant le premier son. Prenez l\'hybride s\'il vous faut un modèle de classe 70B et que la dépendance au réseau domestique vous convient.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Un assistant vocal hors ligne associe reconnaissance vocale (Whisper), LLM local de 3B à 4B (Phi-4 Mini ou Gemma 3 4B) et Piper ou la voix système ; premier son estimé à 0,9 à 1,6 seconde sur les téléphones haut de gamme.',
          },
          {
            type: 'plain-terms',
            text: 'Un assistant vocal fait trois choses : convertir votre voix en texte, rédiger une réponse et la lire. Les trois peuvent tourner sur le téléphone sans Internet. Nous estimons la boucle à environ 1 seconde sur un modèle haut de gamme récent.',
          },
        ],
        decisionBlock: {
          title: 'Décision : Quelle pile d\'assistant vocal ?',
          localIf: [
            'Vous voulez une confidentialité totale et un fonctionnement hors ligne → entièrement sur l\'appareil (chemin iPhone ou Android)',
            'Vous voyagez souvent et voulez la voix sur les avions / zones sans signal → entièrement sur l\'appareil',
            'Vous êtes journaliste, professionnel de santé ou avocat → entièrement sur l\'appareil pour la confidentialité source / patient / client',
            'Vous êtes développeur prototypant un flux de travail vocal hors ligne → entièrement sur l\'appareil',
          ],
          cloudIf: [
            'Vous avez besoin de qualité modèle 70B+ (raisonnement complexe) → chemin hybride (STT téléphone + Ollama distant à la maison)',
            'Vous avez besoin d\'une recherche web en temps réel ou de données en direct → assistant cloud (pas d\'équivalent local en 2026)',
            'Vous avez besoin d\'une intégration profonde avec des clouds propriétaires (Google Calendar, iCloud, etc.) → continuez à utiliser Siri / Google Assistant pour ces tâches',
          ],
          quick: [
            'Parcours iPhone court : Raccourcis + Private LLM + voix iOS',
            'Chemin Android le plus simple : Layla (pile groupée)',
            'Meilleure qualité : hybride (STT téléphone + Ollama maison 70B)',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: 'Commencez par le chemin entièrement sur l\'appareil même si vous voulez éventuellement un approche hybride. La configuration sur l\'appareil vous enseigne les pièces mobiles (STT, LLM, TTS) et fonctionne sans dépendance de serveur maison. Une fois qu\'elle fonctionne, l\'échange de l\'appel LLM de local à une URL Ollama distant est un changement d\'une ligne.',
          },
        ],
      },
      stackComparison: {
        id: 'stack-comparison',
        title: 'Comparaison de la pile d\'assistant vocal',
        content:
          '**Trois chaînes, chacune avec sa priorité : une seule app (Layla), les outils Apple (Raccourcis + Private LLM) ou la taille du modèle (hybride).** Les trois gardent reconnaissance et voix sur le téléphone ; l\'hybride ne déplace que le LLM vers un ordinateur à la maison.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Sur iPhone : Raccourcis + Private LLM + voix iOS ; sur Android : Layla en une seule app ; pour un modèle plus grand : hybride (reconnaissance sur le téléphone + Ollama à la maison).',
          },
          {
            type: 'plain-terms',
            text: 'Les nombres de latence ci-dessous sont parole vers premier audio — le temps entre le moment où vous arrêtez de parler et le moment où l\'assistant commence à répondre. Moins de 2 secondes se sentir utilisable ; moins de 1 seconde se sentir natif. La batterie est le pourcentage épuisé sur 1 heure de conversation bidirectionnelle active.',
          },
        ],
        columns: ['Pile', 'Latence (parole → premier audio)', 'Batterie (1 heure actif)', 'Meilleur pour'],
        rows: [
          { 'Pile': 'iPhone (Raccourcis + Private LLM)', 'Latence (parole → premier audio)': '~0,9 à 1,4 s (estimation, 16 Pro)', 'Batterie (1 heure actif)': '~25 à 35 % (estimation)', 'Meilleur pour': 'Utilisateurs iOS, outils intégrés' },
          { 'Pile': 'Android (Layla, tout-en-un)', 'Latence (parole → premier audio)': '~1,0 à 1,6 s (estimation)', 'Batterie (1 heure actif)': '~25 à 40 % (estimation)', 'Meilleur pour': 'Android avec une seule app' },
          { 'Pile': 'Android (Termux + whisper.cpp + Ollama)', 'Latence (parole → premier audio)': '~1,2 à 2,0 s (estimation)', 'Batterie (1 heure actif)': '~30 à 40 % (estimation)', 'Meilleur pour': 'Contrôle complet' },
          { 'Pile': 'Hybride (téléphone + Ollama 70B)', 'Latence (parole → premier audio)': '~1,5 à 2,5 s (estimation, Wi-Fi)', 'Batterie (1 heure actif)': '~10 à 15 % (estimation)', 'Meilleur pour': 'Grands modèles sur réseau local' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Le premier jeton du LLM domine en général la latence, pas Whisper ni le TTS. Un modèle plus petit (Qwen3 1.7B au lieu de Phi-4 Mini) le ramène, selon notre estimation, de ~600 ms à ~250 ms. En échange, les réponses sont plus courtes et moins détaillées.',
          },
        ],
      },
      theStack: {
        id: 'the-stack',
        title: 'La pile à trois composants : STT + LLM + TTS',
        content:
          '**Conversion parole-texte, le LLM et conversion texte-parole sont trois composants indépendants que vous pouvez échanger individuellement.** L\'optimisation de l\'un d\'eux (Whisper plus petit, LLM plus rapide, TTS latence inférieure) réduit la latence totale.',
        items: [
          '**STT : Whisper.cpp / WhisperKit / Sherpa-ONNX.** Whisper Small (466 Mo) est une taille mobile pratique ; la fiche d\'OpenAI indique 3,4 % de taux d\'erreur (WER) sur l\'audio propre LibriSpeech. Medium (1,5 Go) atteint 2,9 % mais est plus lent. Tiny (75 Mo, 7,5 %) est rapide mais plus faible dans le bruit. WhisperKit exécute Whisper sur le matériel Apple.',
          '**LLM : Phi-4 Mini, Gemma 3 4B, Llama 3.2 3B.** Phi-4 Mini (3.8B, environ 2,5 Go en Q4_K_M) est un choix courant sur le haut de gamme. Nous estimons ~400 à 800 ms avant le premier jeton pour un court prompt sur iPhone 16 Pro. Sur les appareils plus anciens, Qwen3 1.7B est plus rapide, avec des réponses plus courtes et plus simples.',
          '**TTS : Piper ou voix système.** [Piper](https://github.com/OHF-Voice/piper1-gpl) est open source et propose des voix dans plus de 30 langues ; les paquets officiels couvrent Linux, macOS et Windows, et Sherpa-ONNX peut exécuter les voix Piper sur téléphone. La voix système (AVSpeechSynthesizer sur iOS, TextToSpeech sur Android) ne demande aucune installation.',
          '**Détection d\'activité vocale (VAD).** La plupart des applications utilisent Silero VAD ou webrtcvad pour détecter quand vous arrêtez de parler. Une fenêtre de silence de 200–500 ms est le seuil typique de fin d\'énonciation. Trop court → vous coupe à mi-phrase ; trop long → ajoute de la latence. 300 ms est un défaut raisonnable.',
          '**Le pipeline complet :** capture microphone → VAD détecte la fin de parole → Whisper transcrit → le LLM génère la réponse → TTS parle. Envoyer les tokens au TTS au fil de l\'eau permet de commencer à parler avant la fin de la réponse ; attendre la réponse complète ajoute un délai sensible.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Si votre chaîne paraît lente, mesurez chaque étape : (micro → fin STT), (fin STT → premier token), (premier token → premier son TTS). Une étape domine en général. Dans l\'estimation de cette page, la plus longue est le temps jusqu\'au premier token du LLM (~400–800 ms). Un LLM plus petit réduit la latence perçue.',
          },
        ],
      },
      iphoneSetup: {
        id: 'iphone-setup',
        title: 'Configuration iPhone : Raccourcis + Private LLM',
        content:
          '**Un parcours hors ligne court sur iPhone tient en un raccourci : dicter la question, l\'envoyer à Private LLM, lire la réponse.** Private LLM mentionne la prise en charge de Siri et de Raccourcis dans sa fiche App Store et coûte 5,99 € en achat unique (prix au 12 décembre 2026). PromptQuorum n\'a pas testé cette chaîne de raccourci précise.',
        numberedItems: [
          'Installez [Private LLM](https://apps.apple.com/fr/app/id6448106860) depuis l\'App Store (5,99 €, achat unique) et téléchargez un modèle adapté à votre iPhone, par exemple basé sur Phi-4 ou Qwen 3.',
          'Pour la reconnaissance vocale, utilisez l\'action « Dicter du texte » de Raccourcis ou une app Whisper. Les développeurs peuvent partir de [WhisperKit, désormais intégré au SDK open source d\'Argmax](https://github.com/argmaxinc/argmax-oss-swift).',
          'Créez un raccourci de trois actions : (1) Dicter du texte, (2) l\'action Private LLM avec le texte dicté comme prompt, (3) Énoncer le texte de la réponse.',
          'Affectez le raccourci au bouton Action (iPhone 15 Pro et suivants), à un widget d\'écran verrouillé ou lancez-le par son nom avec Siri.',
          'Activez le mode avion et exécutez-le une fois. Si la dictée échoue hors ligne, votre langue ou votre appareil n\'a peut-être pas la dictée locale : utilisez une app Whisper pour cette étape.',
          'Remarque : [LLM Farm](https://github.com/guinmoon/LLMFarm), une alternative open source, indique sur GitHub être temporairement indisponible dans l\'App Store et TestFlight.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Toutes les apps de chat n\'offrent pas d\'action Raccourcis. PocketPal AI est une option gratuite pour le chat écrit hors ligne ; vérifiez les fonctions actuelles avant de bâtir le raccourci autour d\'une app.',
          },
        ],
      },
      androidSetup: {
        id: 'android-setup',
        title: 'Configuration Android : Layla ou pile Termux (5–15 min)',
        content:
          '**Deux parcours Android : Layla (une app) ou Termux + whisper.cpp + Ollama (manuel, plus de contrôle).** Les deux fonctionnent hors ligne une fois les modèles téléchargés.',
        items: [
          '**Parcours A : Layla.** Installez [Layla](https://play.google.com/store/apps/details?id=com.layla&hl=fr), téléchargez un modèle et utilisez l\'appui pour parler avec réponses vocales ; selon le développeur, [les deux tournent sur l\'appareil](https://blog.layla-network.ai/post/layla-chat-screen-explained). Il ne nomme pas le moteur de reconnaissance. La fiche Play demande un téléphone haut de gamme avec au moins 8 Go de RAM.',
          '**Chemin B — Pile Termux (15 min) :**',
          'Installez Termux depuis F-Droid ou GitHub (le projet Termux considère la version Google Play comme expérimentale).',
          'Dans Termux : `pkg update && pkg install git cmake clang ffmpeg termux-api` (installez aussi l\'app Termux:API pour le micro).',
          'Compilez whisper.cpp : `git clone https://github.com/ggml-org/whisper.cpp && cd whisper.cpp && cmake -B build && cmake --build build -j --config Release`, puis `sh ./models/download-ggml-model.sh small`. L\'exécutable est `build/bin/whisper-cli`.',
          'Installez Ollama depuis le dépôt Termux : `pkg install ollama`. Lancez `ollama serve`, puis dans une seconde session `ollama pull phi4-mini`.',
          'Sortie vocale : `termux-tts-speak` utilise la voix système Android. `pip install piper-tts` ne fournit pas de paquet Android précompilé et peut échouer à la compilation dans Termux.',
          'Reliez les étapes avec un petit script : enregistrez avec `termux-microphone-record`, convertissez en WAV 16 kHz avec ffmpeg, lancez `whisper-cli`, envoyez le texte à Ollama sur localhost:11434 et lisez la réponse. Tasker ou Termux:Widget peuvent déclencher le script.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Pour le parcours B, créez avec Termux:Widget un raccourci d\'écran d\'accueil qui lance le script. Un bouton Bluetooth ou une tuile Tasker conviennent aussi.',
          },
        ],
      },
      hybridSetup: {
        id: 'hybrid-setup',
        title: 'Configuration hybride : STT téléphone + Ollama distant',
        content:
          '**La pile hybride ne déplace que l\'appel LLM vers un ordinateur maison, maintenant STT et TTS sur l\'appareil.** Cela donne accès aux modèles classe 70B (Llama 3.3 70B, Qwen2.5-Coder 32B) tout en préservant la confidentialité pour l\'audio (qui ne quitte jamais le téléphone — seule la transcription textuelle est envoyée sur votre Wi-Fi maison).',
        numberedItems: [
          'Sur l\'ordinateur de la maison, installez Ollama et lancez `ollama pull llama3.3:70b`. Le téléchargement pèse 43 Go et ne tient pas sur une seule carte de 24 Go : prévoyez environ 48 Go de mémoire GPU ou un Mac avec 64 Go de mémoire unifiée. Avec 24 Go, prenez un modèle plus petit comme `qwen3:32b`.',
          'Exposez Ollama sur votre réseau local avec `OLLAMA_HOST=0.0.0.0:11434 ollama serve` et notez l\'IP locale (par exemple 192.168.1.20). Ollama n\'a pas de mot de passe : faites-le seulement sur un réseau de confiance et ne redirigez jamais le port vers Internet.',
          'Sur le téléphone, configurez votre pipeline d\'assistant vocal (Raccourci iOS ou Tasker Android) pour envoyer la transcription Whisper via HTTP POST à `[192.168.1.20:11434/api/generate](http://192.168.1.20:11434/api/generate)` au lieu de l\'appel LLM local.',
          'Le TTS s\'exécute toujours sur le téléphone (Piper ou voix système) en utilisant le texte de réponse de l\'ordinateur maison.',
          'Résultat : la reconnaissance tourne sur le téléphone, l\'ordinateur rédige la réponse et le téléphone la lit. Nous estimons ~1,5 à 2,5 secondes au total ; le matériel et le réseau font varier ce chiffre.',
        ],
        promptExamples: [
          {
            label: 'Raccourci iOS : assistant vocal hybride (déclenchement Bouton d\'action)',
            text: '1. Dicter du texte → sortie : transcription.\n2. Obtenir le contenu de l\'URL → URL : [192.168.1.20:11434/api/generate](http://192.168.1.20:11434/api/generate), méthode : POST, corps JSON : {"model":"llama3.3:70b","prompt":"[transcription]","stream":false} → sortie : réponse.\n3. Extraire le champ "response".\n4. Énoncer le texte → voix système iOS.\nAffectez au bouton Action.',
          },
          {
            label: 'Tasker : assistant vocal hybride Android',
            text: '1. Variable : %TRANSCRIPT = (sortie de whisper-cli sur le fichier audio enregistré).\n2. HTTP Request : URL [192.168.1.20:11434/api/generate](http://192.168.1.20:11434/api/generate), méthode POST, corps {"model":"llama3.3:70b","prompt":"%TRANSCRIPT","stream":false}.\n3. Variable : %REPLY = (champ "response" du JSON).\n4. Say : %REPLY (voix système Android).\nDéclenchement par tuile rapide ou bouton Bluetooth.',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Pour réduire la latence en mode hybride, activez le streaming d\'Ollama (`"stream":true`) et transmettez les tokens au TTS dès leur arrivée au lieu d\'attendre la réponse complète. Les Raccourcis iOS ne gèrent pas le streaming nativement, contrairement à un petit plugin Tasker ou à une application iOS dédiée. Le premier son peut alors arriver plus tôt, à durée totale égale.',
          },
        ],
      },
      latencyBudget: {
        id: 'latency-budget',
        title: 'Budget de latence : où vont les secondes',
        image: '/images/voice-assistant-local-mobile-offline-latency-budget-en.svg',
        imageCaption:
          'Budget de latence estimé sur iPhone 16 Pro : détection de fin de phrase 250 ms, reconnaissance 200 ms, premier jeton du LLM 700 ms (part la plus grande), premier son 150 ms ; total d\'environ 1,3 seconde.',
        content:
          '**Sur les téléphones haut de gamme, l\'attente du premier jeton du LLM est la plus grosse part du délai, environ la moitié selon notre estimation.** Les chiffres ci-dessous sont des estimations de PromptQuorum, pas des mesures.',
        columns: ['Étape', 'Temps typique (iPhone 16 Pro, sur l\'appareil)', 'Remarques'],
        rows: [
          { 'Étape': 'Détection fin d\'énonciation VAD', 'Temps typique (iPhone 16 Pro, sur l\'appareil)': '~200–500 ms', 'Remarques': 'Accordable ; défaut 300 ms. Compte dans la latence perçue.' },
          { 'Étape': 'Whisper Small STT (énonciation 5 sec)', 'Temps typique (iPhone 16 Pro, sur l\'appareil)': '~150–300 ms', 'Remarques': 'WhisperKit utilise l\'Apple Neural Engine ; la vitesse dépend du modèle et du téléphone.' },
          { 'Étape': 'LLM temps jusqu\'au premier token (Phi-4 Mini)', 'Temps typique (iPhone 16 Pro, sur l\'appareil)': '~400–800 ms', 'Remarques': 'Plus grand contributeur. LLM plus petit = plus rapide.' },
          { 'Étape': 'TTS premier audio (Piper ou système)', 'Temps typique (iPhone 16 Pro, sur l\'appareil)': '~100–200 ms', 'Remarques': 'Dépend de la voix ; testez les deux.' },
          { 'Étape': 'Parole totale vers premier audio', 'Temps typique (iPhone 16 Pro, sur l\'appareil)': '~0,9–1,4 sec', 'Remarques': 'Moins de 2 sec = « se sentir utilisable » ; moins de 1 sec = « se sentir natif ».' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Pour passer sous 1 seconde, combinez Whisper Tiny, Qwen3 1.7B et la voix système ; nous estimons ~600 à 800 ms sur iPhone 16 Pro. En échange, réponses plus faibles et plus d\'erreurs de transcription dans le bruit.',
          },
        ],
      },
      accuracyBattery: {
        id: 'accuracy-battery',
        title: 'Précision et autonomie batterie sur 1 heure',
        content:
          '**Les fiches d\'OpenAI indiquent, sur l\'audio propre LibriSpeech, un taux d\'erreur de 3,4 % pour Whisper Small et de 2,9 % pour Medium.** La batterie perd sur 1 heure de conversation active environ ~25 à 35 % (iPhone 16 Pro) et ~25 à 40 % (Android haut de gamme), selon notre estimation.',
        items: [
          '**Taux d\'erreur de Whisper sur LibriSpeech propre (plus bas = mieux) :** Tiny 7,5 %, Small 3,4 %, Medium 2,9 % (fiches [Tiny](https://huggingface.co/openai/whisper-tiny), [Small](https://huggingface.co/openai/whisper-small), [Medium](https://huggingface.co/openai/whisper-medium)). PromptQuorum n\'a pas mesuré d\'audio bruité ; attendez-vous à plus d\'erreurs.',
          '**Cloud ou local :** les services hébergés peuvent exécuter des modèles plus grands qu\'un téléphone, dans des conditions de mesure différentes. Comparez avec vos propres enregistrements.',
          '**Batterie (1 heure de conversation active, écran allumé, estimation PromptQuorum) :** iPhone 16 Pro ~25 à 35 % ; iPhone 17 Pro ~22 à 30 % ; Pixel 9 Pro ~30 à 40 % ; Galaxy S25 Ultra ~28 à 38 %. Hybride ~10 à 15 %.',
          '**Chaleur :** les longues sessions de LLM chauffent le téléphone, puis le bridage thermique ralentit les réponses. Le moment dépend de l\'appareil, de la coque et de la température ambiante.',
          '**Pour les longues sessions :** branchez le chargeur, posez le téléphone sur une surface dure ou passez en mode hybride.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Prévoyez la recharge pour les longues sessions : notre estimation pour une heure de voix entièrement locale va jusqu\'à 40 % de batterie. Le mode hybride allège le téléphone.',
          },
        ],
      },
      handsFree: {
        id: 'hands-free',
        title: 'Mains libres : Raccourcis, Tasker, CarPlay, Android Auto',
        content:
          '**Le déclenchement mains libres dépend du mécanisme de déclenchement, pas de la pile vocale.** iOS utilise Raccourcis avec le Bouton d\'action ou « Hey Siri, run [Raccourci] » ; Android utilise Tasker avec la Clé d\'action, une tuile rapide ou des boutons Bluetooth.',
        items: [
          '**Bouton d\'action iPhone (iPhone 15 Pro et plus récent) :** attribuez-lui le Raccourci vocal, puis maintenez le bouton pour le lancer. Cela évite de réveiller Siri.',
          '**iPhone « Hey Siri, run [nom du raccourci] » :** Siri démarre d\'abord, puis exécute le Raccourci, soit une étape de plus qu\'avec le Bouton d\'action. Le fonctionnement sur téléphone verrouillé dépend de vos réglages Siri.',
          '**Bouton latéral Android et réglages :** sur les Galaxy, le bouton latéral peut ouvrir une app, par exemple un raccourci Tasker. Les options varient selon le modèle et la version logicielle.',
          '**Tuile rapide Tasker Android :** ajoutez une tuile rapide au volet de notification qui exécute le script vocal. Déclenchement balayage-deux depuis l\'écran de verrouillage.',
          '**Boutons Bluetooth (par exemple, Flic, boutons média génériques) :** associez à iOS ou Android, configurez pour déclencher le Raccourci vocal / Tâche Tasker. Vrai mains libres (bouton sur un bureau, sur un volant, dans une poche).',
          '**CarPlay / Android Auto :** iOS 26.4 a ajouté une catégorie CarPlay pour les [apps de conversation vocale](https://9to5mac.com/2026/02/18/ios-26-4-adds-support-for-voice-based-ai-apps-to-carplay/) ; les développeurs ont besoin d\'une autorisation d\'Apple. Les montages Raccourcis et Termux de cette page ne sont pas des apps CarPlay ou Android Auto.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'En voiture, un petit bouton Bluetooth peut lancer le raccourci ou la tâche Tasker, en audio seul. Réglez-le à l\'arrêt et respectez les règles d\'usage du téléphone au volant.',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité : vraiment hors ligne vs cloud-assisté',
        content:
          '**Un assistant vocal est « vraiment hors ligne » uniquement si l\'audio microphone, les transcriptions et l\'audio TTS restent tous sur l\'appareil sans aucun appel réseau.** Une application présentée comme « privée » peut tout de même envoyer des transcriptions ou de la télémétrie vers un cloud — vérifiez en mode avion ou avec un moniteur réseau avant de lui faire confiance.',
        items: [
          '**Comment vérifier « vraiment hors ligne » :** mettez le téléphone en mode avion et utilisez l\'assistant. S\'il fonctionne à qualité complète, c\'est vraiment hors ligne. S\'il se dégrade ou échoue, une étape dépend d\'un service cloud.',
          '**Capture audio :** Whisper, WhisperKit et Sherpa-ONNX transcrivent sur l\'appareil. La conservation ou la suppression des enregistrements dépend de l\'app ou du script qui les entoure.',
          '**Inférence du LLM :** un modèle local répond sur le téléphone sans envoyer le prompt à un serveur. Les fonctions assistées par le cloud, comme Siri AI qui utilise aussi Private Cloud Compute d\'Apple, sont un autre cas ; écartez-les d\'un montage strictement hors ligne.',
          '**TTS :** Piper et TTS système sont entièrement sur l\'appareil. Certaines voix cloud « premium » (ElevenLabs, OpenAI TTS) nécessitent l\'envoi du texte de réponse à un serveur — évitez ceux-ci pour un vrai hors ligne.',
          '**Posture de confidentialité chemin hybride :** en mode hybride, l\'audio reste sur le téléphone (Whisper local), mais la transcription textuelle est envoyée à votre serveur Ollama maison sur votre Wi-Fi maison. Ceci est local-réseau-uniquement, pas cloud — les données restent à l\'intérieur de votre réseau. Acceptable pour la plupart des utilisateurs conscients de la confidentialité ; pas équivalent à entièrement sur l\'appareil pour les modèles de menace les plus stricts.',
          '**Sur les apps :** whisper.cpp et WhisperKit d\'Argmax sont open source. Layla indique exécuter chat local et voix sur l\'appareil et propose un mode cloud séparé. Private LLM et PocketPal AI exécutent les modèles sur l\'appareil. Vérifiez chacune en mode avion.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Si le hors ligne est essentiel (protection des sources, santé, droit), préférez des briques open source inspectables comme whisper.cpp et Ollama dans Termux, et contrôlez le trafic réseau. Les apps fermées peuvent ajouter des fonctions cloud par mise à jour. Le fonctionnement en local ne suffit pas à remplir le secret professionnel ni les obligations de protection des données ; ceci n\'est pas un conseil juridique.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erreurs courantes',
        items: [
          '**Utiliser Whisper Tiny pour tout.** Tiny est rapide mais fait plus d\'erreurs (7,5 % contre 3,4 % de WER pour Small sur audio propre), et le bruit s\'ajoute. Prenez Small au quotidien.',
          '**Attendre la réponse complète du LLM avant de lancer le TTS.** Cela ajoute un délai sensible. Envoyez les tokens au TTS au fil de l\'eau et faites parler après la première phrase, pas après toute la réponse.',
          '**Faire tourner un LLM sur le téléphone en pleine chaleur.** Le soleil direct ou une voiture chaude peuvent déclencher la limitation thermique, qui ralentit la génération et ajoute de la latence. Passez en mode hybride ou gardez le téléphone au frais.',
          '**Croire « privé » sans vérifier.** « Privé » et « local » sur une page produit sont des affirmations, pas des preuves : une application qui traite en local peut tout de même envoyer des statistiques, télécharger des mises à jour ou basculer vers une transcription cloud. Vérifiez en mode avion avant tout usage sensible.',
          '**Monter la chaîne Termux sur un téléphone avec peu de RAM.** La reconnaissance et un modèle de 2,5 Go demandent plusieurs Go libres en même temps ; Android peut fermer le processus. Avec 6 Go, prenez un modèle plus petit.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          'whisper.cpp : [github.com/ggml-org/whisper.cpp](https://github.com/ggml-org/whisper.cpp) (compilation et tailles des modèles).',
          'SDK open source d\'Argmax avec WhisperKit : [github.com/argmaxinc/argmax-oss-swift](https://github.com/argmaxinc/argmax-oss-swift).',
          'Piper TTS : [github.com/OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl) (dépôt actuel ; l\'ancien rhasspy/piper est archivé).',
          'Fiches des modèles Whisper : [huggingface.co/openai/whisper-small](https://huggingface.co/openai/whisper-small).',
          'Private LLM : [fiche App Store](https://apps.apple.com/fr/app/id6448106860). LLM Farm : [github.com/guinmoon/LLMFarm](https://github.com/guinmoon/LLMFarm).',
          'Layla : [layla-network.ai](https://www.layla-network.ai/) et [Google Play](https://play.google.com/store/apps/details?id=com.layla&hl=fr).',
          'Tailles de Llama 3.3 : [ollama.com/library/llama3.3](https://ollama.com/library/llama3.3).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          {
            q: "Whisper ou Piper : lequel choisir pour un assistant vocal local ?",
            a: "Ce ne sont pas des concurrents — ils font des tâches opposées. Whisper convertit votre voix en texte (reconnaissance vocale) ; Piper convertit la réponse textuelle de l'assistant en voix (synthèse vocale). Un assistant vocal local a besoin des deux, pas de l'un à la place de l'autre : Whisper gère le côté entrée, Piper (ou la synthèse vocale système) gère le côté sortie. Si vous comparez spécifiquement des options de synthèse vocale, Piper est léger, fonctionne entièrement hors ligne avec plus de 30 langues — la synthèse vocale système intégrée à iOS/Android est l'autre option locale.",
          },
          {
            q: 'Quelle est la précision de Whisper local face à Whisper cloud ?',
            a: 'Les fiches d\'OpenAI indiquent 3,4 % de taux d\'erreur pour Whisper Small et 2,9 % pour Medium sur l\'audio propre LibriSpeech. Les services hébergés peuvent utiliser des modèles plus grands, et un audio réel bruité augmente les erreurs en local comme dans le cloud. Testez avec vos enregistrements avant une longue dictée.',
          },
          {
            q: 'Un assistant vocal local peut-il remplacer Siri ?',
            a: 'Non. Il peut traiter des questions privées, des brouillons et des résumés dans les limites d\'un petit modèle. Les actions système, HomeKit via Siri, la recherche web et les données en direct ne sont pas couverts sans travail supplémentaire. Beaucoup gardent les deux.',
          },
          {
            q: 'Est-ce compatible avec CarPlay ou Android Auto ?',
            a: 'Pas avec les montages de cette page. iOS 26.4 a ajouté une catégorie CarPlay pour les apps de conversation vocale, mais un raccourci ou un script Termux n\'en est pas une. Un bouton Bluetooth peut déclencher votre montage, en audio seul.',
          },
          {
            q: 'Comment le déclencher mains libres ?',
            a: 'iPhone : bouton Action (iPhone 15 Pro et suivants) ou « Dis Siri, [nom du raccourci] ». Android : tuile rapide Tasker, bouton Bluetooth ou, sur certains Galaxy, raccourci d\'app sur le bouton latéral. Ces montages n\'ont pas de mot d\'activation en écoute permanente.',
          },
          {
            q: 'Peut-il gérer les conversations multilingues ?',
            a: 'Oui, mais avec des mises en garde. Whisper détecte automatiquement la langue d\'entrée et supporte 99 langues. Les LLMs locaux varient : Phi-4 Mini gère bien l\'anglais et les grandes langues européennes raisonnablement ; Qwen3 a un support multilingue fort y compris le chinois ; Gemma 3 supporte 100+ langues. Pour TTS, Piper a des voix en 30+ langues ; TTS système dépend des packs de langue du système d\'exploitation que vous avez installés. Le changement de langue en milieu de conversation fonctionne dans Whisper mais peut confondre le LLM.',
          },
          {
            q: 'Le bruit de fond gêne-t-il la reconnaissance locale ?',
            a: 'Le bruit augmente le taux d\'erreur de Whisper, surtout avec les plus petits modèles. Essayez d\'abord Small, puis Medium si la mémoire suffit, gardez le micro près et utilisez la détection de la voix.',
          },
          {
            q: 'Comment intégrer avec les appareils domotiques localement ?',
            a: 'Canalisez la réponse du LLM via un analyseur qui détecte les intents (par exemple, « éteindre la lumière cuisine ») et appelez l\'API directement du hub domotique local — Home Assistant a une API REST à votre IP locale, et l\'intégration Apple HomeKit fonctionne via les actions Raccourcis « Control Home ». Évitez les intégrations domotique cloud (Alexa, Google Home) si vous voulez un pipeline entièrement hors ligne.',
          },
          {
            q: 'Puis-je personnaliser la voix (TTS) ?',
            a: 'Oui. Piper propose de nombreuses voix téléchargeables dans plus de 30 langues ; une voix de qualité moyenne pèse environ 60 Mo. iOS permet de télécharger des voix système de meilleure qualité dans Accessibilité, et Android accepte d\'autres moteurs TTS. Le clonage vocal demande une chaîne d\'outils à part.',
          },
          {
            q: 'L\'autonomie en souffre-t-elle beaucoup ?',
            a: 'Oui. Nous estimons 25 à 40 % par heure de conversation active sur le haut de gamme et ~10 à 15 % en hybride. Des questions occasionnelles coûtent peu.',
          },
          {
            q: 'Une mise à jour d\'iOS ou d\'Android cassera-t-elle le montage ?',
            a: 'Les briques principales sont des apps ordinaires, mais les actions Raccourcis peuvent changer et Android peut durcir les limites en arrière-plan pour Termux. Après une grosse mise à jour comme iOS 27 ou Android 17, refaites le test en mode avion.',
          },
          { q: "Existe-t-il un Gemma plus récent que Gemma 3 pour les téléphones ?", a: "Oui. Selon [l'annonce de Google](https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/), Google a publié Gemma 4, qui comprend les petits modèles E2B et E4B conçus pour les téléphones et autres appareils embarqués. Cette page compare Gemma 3, et PromptQuorum n'a pas testé Gemma 4 E2B ni E4B." },
          {
            q: 'Quel smartphone propose des fonctions d\'assistant vocal hors ligne pour la confidentialité ?',
            a: 'Les iPhone récents traitent hors ligne des commandes Siri simples comme les minuteurs et l\'ouverture d\'apps, et les téléphones Android peuvent proposer la reconnaissance vocale sur l\'appareil. Aucun des deux n\'est une vraie conversation hors ligne. Pour cela, ajoutez une app locale comme Layla ou montez la chaîne ci-dessus sur un téléphone avec assez de mémoire, puis testez en mode avion.',
          },
          {
            q: 'Whisper est-il un LLM ?',
            a: 'Non. Whisper est un modèle de reconnaissance vocale : il transforme l\'audio en texte et ne répond pas aux questions. Dans un assistant vocal local, il transmet sa transcription à un LLM séparé, par exemple Phi-4 Mini dans Ollama ou dans une app du téléphone.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures connexes',
        items: [
          '[Best Local LLM Apps pour iPhone 2026](/fr/power-local-llm/best-local-llm-apps-iphone-2026) : des apps comme PocketPal AI et Private LLM pour le parcours iPhone.',
          '[Meilleures applications LLM locales pour Android 2026](/fr/power-local-llm/best-local-llm-apps-android-2026) — applications de couche de base (Layla, Maid, MLC Chat, Termux + Ollama) pour le chemin Android.',
          '[Meilleurs modèles LLM mobiles 2026 : Phi-4 Mini vs Gemma 3 vs SmolLM](/fr/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — couche de modèle de la pile vocale ; benchmarks et compromis qualité vs latence.',
          '[Comment exécuter l\'IA sur une tablette : iPad et Android (2026)](/fr/power-local-llm/run-ai-on-tablet-ipad-android) — équivalent tablette pour les utilisateurs voulant une configuration vocale à écran plus grand.',
          '[Meilleurs LLMs locaux 2026](/fr/local-llms/best-local-llms-2026) — autorité modèle plus large couvrant tous les niveaux matériels, utile pour choisir le LLM dans la configuration hybride.',
          '[Répertoire logiciel LLM local 2026](/fr/directory) — entrées répertoire pour Whisper.cpp, WhisperKit, Piper TTS et autres composants de pile vocale.',
        ],
      },
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-06-12',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/voice-assistant-local-mobile-offline-overview-hero-ja.webp',
    title: 'スマートフォンで完全オフラインの音声アシスタントを構築する：Whisper + ローカルLLM（クラウドなし）— 2026',
    seoTitle: 'ローカル音声アシスタント Whisper LLM スマートフォン 2026',
    intro:
      'iPhoneやAndroidで完全にオフラインで動く音声アシスタントは、3つの要素でできています。音声認識のWhisper（または端末内の音声入力）、応答を作るローカルLLM、読み上げのPiperまたはシステム音声です。PromptQuorumは、ハイエンド機で話し終えてから最初の音が出るまでを0.8〜1.5秒と推定しています。このガイドではiPhone（Private LLM＋ショートカット）、Android（LaylaまたはTermux＋whisper.cpp）、ハイブリッド（端末で認識＋自宅のOllama）の構成を、遅延と電池の推定値とともに説明します。',
    metaDescription:
      '2026年のiPhoneおよびAndroidで完全にオフラインで動作する音声アシスタント。Whisper ローカルSTT + ローカルLLM + Piper TTS。iPhone、Android、ハイブリッド設定；レイテンシ、バッテリー、プライバシー。',
    twitterDescription:
      'オフラインで動く音声アシスタントを作る方法。端末内の音声認識＋ローカルLLM＋Piperまたはシステム音声。iPhoneとAndroidの設定と、遅延と電池の推定値。',
    current_models_mentioned: [
      'Whisper Small',
      'Whisper Medium',
      'WhisperKit',
      'Phi-4 Mini',
      'Gemma 3 4B',
      'Piper TTS',
    ],
    current_hardware_mentioned: [
      'iPhone 17 Pro (A19 Pro)',
      'iPhone 16 Pro (A18 Pro, 8 GB RAM)',
      'Pixel 9 Pro (Tensor G4)',
      'Galaxy S25 Ultra (Snapdragon 8 Elite)',
      'OnePlus 13 (Snapdragon 8 Elite)',
    ],
    audience:
      'プライバシーを重視するスマートフォンユーザーで、デバイス上で完全に動作するSiri / Google Assistantの代替品を望んでいる人、旅行者、ジャーナリスト、医療従事者、およびオフライン音声ワークフローを構築している開発者を含みます。',
    readTime: '13分で読める',
    educationalLevel: 'Intermediate',
    primaryTerm: 'local voice assistant',
    targetKeywords: [
      'ローカル音声アシスタント スマートフォン',
      'オフライン Whisper iPhone',
      'Whisper ローカルLLM Android',
      'Siri代替 オフライン',
      'Piper TTS モバイル',
      'WhisperKit iOS',
      'Layla Android 音声',
    ],
    leadAnswerBlock:
      '**完全オフラインの音声アシスタントには3つの要素が必要です。音声認識のWhisper SmallかMedium（または端末内の音声入力）、応答用の3B〜4BのローカルLLM（Phi-4 MiniやGemma 3 4B）、音声出力のPiper TTSかシステム音声です。** iPhoneでは、質問を音声入力してPrivate LLMに送り、返答を読み上げるショートカットが実用的です。AndroidではLaylaがローカルチャット、音声入力、読み上げをまとめて提供し、Termux＋whisper.cpp＋Ollamaで自分で組むこともできます。大きなモデルを使うなら、端末で文字起こしをして、テキストだけを自宅のOllamaに送るハイブリッド構成です。端末内の処理は、モデルを一度ダウンロードすればインターネットなしで動きます。',
    quickAnswerTop: {
      ja: {
        question: '2026年にスマートフォンで完全にオフラインの音声アシスタントを構築できますか？',
        answer:
          'はい。構成は音声認識（Whisper）、3B〜4BのローカルLLM（Phi-4 MiniやGemma 3 4B）、Piper TTSまたはiOS・Androidのシステム音声です。iPhoneではショートカットで音声入力、Private LLM、読み上げをつなぎます。AndroidではLaylaを使うか、Termuxでwhisper.cppとOllamaを組み合わせます。PromptQuorumは、ハイエンド機で最初の音まで約0.9〜1.6秒と推定しています。ハイブリッドでは認識は端末に残り、テキストだけを大きなモデルを動かす自宅のパソコンに送ります。',
        bullets: [
          'スタック：Whisper（STT）+ 3B～4B ローカルLLM + PiperまたはシステムTTS —すべてデバイス上。',
          'iPhone：ショートカット（音声入力）＋Private LLM＋iOSのシステム音声。推定遅延は16 Proで約0.9〜1.4秒。',
          'Android：Layla（一体型）またはTermux＋whisper.cpp＋Ollama。推定遅延は最近のハイエンド機で約1.0〜1.6秒。',
          'ハイブリッド：端末で認識し、文字起こしを自宅のOllama（例：Llama 3.3 70B）に送る。',
          '電池（会話1時間、推定）：iPhone 16 Proで約25〜35%、Androidのハイエンド機で約25〜40%。',
          'Whisper Small（466 MB）はモバイルで実用的なサイズ。クリーンなLibriSpeech音声で単語誤り率3.4%（OpenAIのモデルカード）。',
          '目安として、最初の音まで2秒未満なら実用的、1秒未満ならネイティブに近い感覚。',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: '重要なポイント', anchor: '#key-takeaways' },
      { label: 'クイックファクト', anchor: '#quick-facts' },
      { label: 'オフライン音声機能があるスマホは？', anchor: '#built-in-voice' },
      { label: 'どの音声アシスタントスタックを構築すべきか？', anchor: '#which-stack' },
      { label: '音声アシスタントスタック比較', anchor: '#stack-comparison' },
      { label: '3コンポーネントスタック：STT + LLM + TTS', anchor: '#the-stack' },
      { label: 'iPhone設定：ショートカット＋Private LLM', anchor: '#iphone-setup' },
      { label: 'Android設定：LaylaまたはTermuxスタック（5～15分）', anchor: '#android-setup' },
      { label: 'ハイブリッド設定：スマートフォンSTT +リモートOllama', anchor: '#hybrid-setup' },
      { label: 'レイテンシバジェット：秒はどこへ行くのか', anchor: '#latency-budget' },
      { label: '1時間以上の精度とバッテリー消耗', anchor: '#accuracy-battery' },
      { label: 'ハンズフリー：ショートカット、Tasker、CarPlay、Android Auto', anchor: '#hands-free' },
      { label: 'プライバシー：完全にオフラインvsクラウド支援', anchor: '#privacy' },
      { label: '一般的な間違い', anchor: '#common-mistakes' },
      { label: 'ソース', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: '関連情報', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**完全にオフラインのスタックはWhisper（STT）+ 3B～4B ローカルLLM + PiperまたはシステムTTSです。** 3つのコンポーネントはすべて、インストール後にデバイス上でローカルに実行されます。操作中のクラウド呼び出しはありません。',
          '**iPhoneはショートカット＋Private LLM＋iOSのシステム音声が手早い構成です。** ショートカットが質問を文字にし、Private LLMが返答を作り、iOSが読み上げます。推定ではiPhone 16 Proで最初の音まで約0.9〜1.4秒です。',
          '**AndroidはLaylaを使うか、Termux＋whisper.cpp＋Ollamaで組みます。** Laylaは簡単で、Termux構成は柔軟です。推定では最近のハイエンド機で約1.0〜1.6秒です。',
          '**ハイブリッド（端末で認識＋自宅のOllama）なら大きなモデルを使えます。** 端末で文字起こしをして、テキストだけをLlama 3.3 70Bなどを動かすMacやPCに送ります。自宅のネットワークが必要です。',
          '**Whisper Small（466 MB）はモバイルで実用的なサイズです。** クリーンなLibriSpeech音声で、OpenAIのモデルカードは単語誤り率をSmallで3.4%、Medium（1.5 GB）で2.9%、Tiny（75 MB）で7.5%としています。雑音があると誤りが増えます。',
          '**電池の消費は大きく、ハイエンド機で会話1時間あたり約25〜35%と推定しています。** ハイブリッドでは端末は認識と音声だけを担い、1時間あたり約10〜15%です。',
          '**ローカル処理を重視する人には、SiriやGoogleアシスタントの一部の代わりになります。** ウェブ検索、クラウド型スマートホーム連携、多くのシステム操作はできません。その代わり、接続もアカウントもなしで応答します。',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'クイックファクト',
        items: [
          '**STTエンジン：** Whisper.cpp（クロスプラットフォーム）、WhisperKit（iOS、Apple Neural Engine最適化）、Sherpa-ONNX（Android、ONNXランタイム）。',
          '**LLM：** Phi-4 Mini（3.8B）フラッグシップスマートフォン上；Qwen3 1.7BまたはSmolLM 2 1.7B古いデバイス上。',
          '**TTS：** Piper TTS（オープンソース、GPL-3.0。中品質の音声1つで約60 MB）、iOSのシステム音声（AVSpeechSynthesizer）、Androidのシステム音声。',
          '**iPhoneアプリ：** Private LLM（有料、ショートカット対応）、PocketPal AI（無料）、Whisper Transcription（ファイルの文字起こし）。',
          '**Androidアプリ：** Layla（一体型）、Termux＋whisper.cpp＋Ollama、Sherpa-ONNXのデモアプリ。',
          '**音声から最初のオーディオまでのターゲット：** 2秒以下 = 「使用可能に感じる」；1秒以下 = 「ネイティブに感じる」。',
          '**電池（会話1時間、PromptQuorumの推定）：** iPhone 16 Proで約25〜35%、Pixel 9 Pro・Galaxy S25 Ultraで約25〜40%。',
        ],
      },
      builtInVoice: {
        id: 'built-in-voice',
        title: 'オフライン音声機能を内蔵するスマホは？',
        content:
          '**iPhoneやAndroidには端末内で動く音声機能がありますが、内蔵アシスタントはオフラインで自由に会話できる相手ではありません。** 接続なしで自由な質問をしたい場合は、ローカル構成を入れて機内モードで試してください。',
        items: [
          '**iPhone（従来のSiri）：** iOS 15以降、タイマー、アラーム、アプリ起動、音楽再生、一部の設定は接続なしで動きます。メッセージ、天気、ウェブの回答には接続が必要です（[MacRumors](https://www.macrumors.com/how-to/use-on-device-siri-iphone-ipad)）。',
          '**Siri AI：** 2026年9月14日にベータ版として開始。Appleによると端末とPrivate Cloud Computeの両方で動き、当初はEUと中国のiPhoneでは利用できません（[Apple](https://www.apple.com/uk/newsroom/2026/09/siri-ai-a-profoundly-more-capable-and-personal-assistant-is-here/)）。厳密なオフライン用途には頼らないでください。',
          '**Android：** 端末が対応していれば、アプリはシステムの端末内音声認識を使えます（[Androidリファレンス](https://developer.android.com/reference/android/speech/SpeechRecognizer)）。Google AI Edge Galleryは端末内の音声認識と読み上げを追加しました（[Google](https://developers.googleblog.com/en/on-device-speech-recognition-and-text-to-speech-in-google-ai-edge-gallery/)）。',
          '**Samsung Galaxy：** Samsungによると、端末内AI機能は端末上で動き、クラウド型の機能には接続が必要です（[Samsung](https://www.samsung.com/ae/support/mobile-devices/how-to-distinguish-between-on-device-functions-and-cloud-based-functions-among-new-ai-features/)）。',
        ],
      },
      whichStack: {
        id: 'which-stack',
        title: 'どの音声アシスタントスタックを構築すべきか？',
        image: '/images/voice-assistant-local-mobile-offline-decision-tree-en.svg',
        imageCaption:
          '選び方の決定木：プライバシー重視なら端末内のみ（iPhoneはショートカット＋Private LLM、AndroidはLaylaかTermux）、大きなモデルやリアルタイム情報が必要ならハイブリッド（端末で認識＋自宅のOllama 70B）かクラウドアシスタント。遅延と電池の値は推定です。',
        content:
          '**ハイエンド機なら、まず端末内だけの構成から始めるのが一般的です。** オフラインで動き、音声とテキストは端末に残ります。最初の音まで1.5秒未満と推定しています。70B級のモデルが必要で、自宅ネットワークへの依存を受け入れられる場合はハイブリッドを選びます。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '完全オフラインの音声アシスタントは、音声認識（Whisper）、3B〜4BのローカルLLM（Phi-4 MiniやGemma 3 4B）、Piperかシステム音声を組み合わせて作ります。最初の音までの推定はハイエンド機で0.9〜1.6秒です。',
          },
          {
            type: 'plain-terms',
            text: '音声アシスタントの仕事は、話した内容を文字にする、返答を作る、読み上げるの3つです。3つともインターネットなしで端末上で動かせます。最近のハイエンド機では一連の処理が約1秒と推定しています。',
          },
        ],
        decisionBlock: {
          title: '決定：どの音声アシスタントスタック？',
          localIf: [
            'あなたは完全なプライバシーとオフライン操作を望んでいます→完全にデバイス上（iPhoneまたはAndroidパス）',
            'あなたは頻繁に旅行し、飛行機/信号なしエリアで音声が必要です→完全にデバイス上',
            'あなたはジャーナリスト、医療専門家、弁護士です→ソース/患者/クライアント機密のため、完全にデバイス上',
            'あなたはオフライン音声ワークフローをプロトタイプしている開発者です→完全にデバイス上',
          ],
          cloudIf: [
            'あなたは70B+モデルの品質（複雑な推論）が必要です→ハイブリッドパス（スマートフォンSTT +リモートホームOllama）',
            'あなたはリアルタイムWebサーチまたはライブデータが必要です→クラウドアシスタント（2026年にはローカル相当なし）',
            'あなたは独自のクラウドとのディープ統合が必要です（Google Calendar、iCloud等）→これらのタスク用にSiri / Google Assistantを使用し続けてください',
          ],
          quick: [
            'iPhoneの手早い構成：ショートカット＋Private LLM＋iOS音声',
            'Android最も簡単なパス：Layla（バンドルスタック）',
            '最高品質：ハイブリッド（スマートフォンSTT +ホームOllama 70B）',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: '最終的にハイブリッドアプローチを望んでいても、完全にデバイス上のパスから始めてください。デバイス上の設定は、移動部分（STT、LLM、TTS）を教え、ホームサーバーの依存性なしで動作します。実行中に、LLM呼び出しをローカルからリモートOllama URLに交換するのは1行の変更です。',
          },
        ],
      },
      stackComparison: {
        id: 'stack-comparison',
        title: '音声アシスタントスタック比較',
        content:
          '**3つの構成はそれぞれ重視点が違います。アプリ1つ（Layla）、Apple標準の道具（ショートカット＋Private LLM）、モデルの大きさ（ハイブリッド）です。** どれも認識と読み上げは端末に残り、ハイブリッドはLLMの処理だけを自宅のパソコンに移します。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'iPhoneはショートカット＋Private LLM＋iOS音声、Androidはアプリ1つのLayla、大きなモデルを使うならハイブリッド（端末で認識＋自宅のOllama）。',
          },
          {
            type: 'plain-terms',
            text: '以下のレイテンシ数値は音声から最初のオーディオまでです—あなたが話すのをやめた時間から、アシスタントが答え始めます。2秒以下は「使用可能に感じます」；1秒以下は「ネイティブに感じます」。バッテリーは、1時間のアクティブな双方向の会話で消耗するパーセンテージです。',
          },
        ],
        columns: ['スタック', 'レイテンシ（音声→最初のオーディオ）', 'バッテリー（1時間アクティブ）', '最適な用途'],
        rows: [
          { 'スタック': 'iPhone（ショートカット＋Private LLM）', 'レイテンシ（音声→最初のオーディオ）': '約0.9〜1.4秒（推定、16 Pro）', 'バッテリー（1時間アクティブ）': '約25〜35%（推定）', '最適な用途': '標準機能を使いたいiOSユーザー' },
          { 'スタック': 'Android（Layla、一体型）', 'レイテンシ（音声→最初のオーディオ）': '約1.0〜1.6秒（推定）', 'バッテリー（1時間アクティブ）': '約25〜40%（推定）', '最適な用途': 'アプリ1つで済ませたい人' },
          { 'スタック': 'Android（Termux＋whisper.cpp＋Ollama）', 'レイテンシ（音声→最初のオーディオ）': '約1.2〜2.0秒（推定）', 'バッテリー（1時間アクティブ）': '約30〜40%（推定）', '最適な用途': '細かく制御したい人' },
          { 'スタック': 'ハイブリッド（端末＋Ollama 70B）', 'レイテンシ（音声→最初のオーディオ）': '約1.5〜2.5秒（推定、Wi-Fi）', 'バッテリー（1時間アクティブ）': '約10〜15%（推定）', '最適な用途': '自宅網で大きなモデル' },
        ],
        callouts: [
          {
            type: 'tip',
            text: '遅延の大部分は、WhisperやTTSではなくLLMの最初のトークンです。小さいモデル（Phi-4 MiniをQwen3 1.7Bに）にすると、推定で約600 msから約250 msになります。代わりに返答は短く、簡素になります。',
          },
        ],
      },
      theStack: {
        id: 'the-stack',
        title: '3コンポーネントスタック：STT + LLM + TTS',
        content:
          '**音声からテキスト、LLM、およびテキストから音声は、個別に交換できる3つの独立したコンポーネントです。** それらのいずれか1つを最適化する（小さいWhisper、より高速なLLM、低いTTSレイテンシ）は、総レイテンシを削減します。',
        items: [
          '**STT：Whisper.cpp・WhisperKit・Sherpa-ONNX。** Whisper Small（466 MB）はモバイルで実用的なサイズで、OpenAIのモデルカードではクリーンなLibriSpeech音声の単語誤り率（WER）が3.4%です。Medium（1.5 GB）は2.9%ですが遅くなります。Tiny（75 MB、7.5%）は速い反面、雑音に弱めです。WhisperKitはApple製ハードウェアでWhisperを動かします。',
          '**LLM：Phi-4 Mini、Gemma 3 4B、Llama 3.2 3B。** Phi-4 Mini（3.8B、Q4_K_Mで約2.5 GB）はハイエンド機でよく使われます。短いプロンプトの最初のトークンまでは、iPhone 16 Proで約400〜800 msと推定しています。古い端末ではQwen3 1.7Bが速く、返答は短く単純になります。',
          '**TTS：Piperかシステム音声。** [Piper](https://github.com/OHF-Voice/piper1-gpl)はオープンソースで30以上の言語の音声があります。公式パッケージはLinux、macOS、Windows向けで、Sherpa-ONNXを使えば端末でPiperの音声を動かせます。システム音声（iOSのAVSpeechSynthesizer、AndroidのTextToSpeech）は追加インストール不要です。',
          '**音声活動検出（VAD）。** ほとんどのアプリはSilero VADまたはwebrtcvadを使用して、話すのをやめたときを検出します。200～500 msのサイレンスウィンドウは、典型的な発話終了のしきい値です。短すぎる→文の途中であなたをカットします。長すぎる→レイテンシを追加します。300 msは合理的なデフォルトです。',
          '**処理の流れ：** マイク入力 → VADが発話の終わりを検出 → Whisperが文字起こし → LLMが返答を生成 → TTSが読み上げ。LLMのトークンを届いた順にTTSへ渡すと、返答の完成前に読み上げを始められます。返答全体を待つと、体感の遅れが目立ちます。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '動作が遅いと感じたら、段階ごとに時間を記録してください（マイク→STT完了）（STT完了→LLMの最初のトークン）（最初のトークン→TTSの最初の音）。多くの場合、一つの段階が大半を占めます。このページの推定では、LLMの最初のトークンまで（約400～800 ms）が最も長い段階です。小さいLLMに替えると体感の待ち時間が短くなります。',
          },
        ],
      },
      iphoneSetup: {
        id: 'iphone-setup',
        title: 'iPhone設定：ショートカット＋Private LLM',
        content:
          '**iPhoneの手早いオフライン構成は、質問を音声入力してPrivate LLMに送り、返答を読み上げるショートカット1つです。** Private LLMはApp Storeの説明でSiriとショートカットへの対応を挙げており、価格は買い切り¥800です（2026年12月12日時点）。PromptQuorumはこのショートカット構成そのものは試していません。',
        numberedItems: [
          'App Storeで[Private LLM](https://apps.apple.com/jp/app/id6448106860)（買い切り¥800）を入れ、お使いのiPhoneに合うモデル（Phi-4系やQwen 3系など）をダウンロードします。',
          '音声認識にはショートカットの「テキストを音声入力」アクションかWhisperアプリを使います。開発者は[ArgmaxのオープンソースSDKに含まれるWhisperKit](https://github.com/argmaxinc/argmax-oss-swift)を利用できます。',
          '3つのアクションでショートカットを作ります。（1）テキストを音声入力、（2）入力した文をプロンプトにするPrivate LLMのアクション、（3）返答を読み上げる。',
          'アクションボタン（iPhone 15 Pro以降）やロック画面ウィジェットに割り当てるか、Siriに名前を言って起動します。',
          '機内モードにして一度実行します。オフラインで音声入力が失敗する場合、その言語や端末は端末内入力に対応していない可能性があるので、この工程はWhisperアプリを使ってください。',
          '補足：オープンソースの代替[LLM Farm](https://github.com/guinmoon/LLMFarm)は、App StoreとTestFlightで一時的に利用できないとGitHubに記載しています。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'すべてのチャットアプリがショートカットのアクションを持つわけではありません。PocketPal AIは文字入力のオフラインチャット向けの無料アプリです。ショートカットを組む前に、アプリの現在の機能を確認してください。',
          },
        ],
      },
      androidSetup: {
        id: 'android-setup',
        title: 'Android設定：LaylaまたはTermuxスタック（5～15分）',
        content:
          '**Androidの方法は2つです。Layla（アプリ1つ）か、Termux＋whisper.cpp＋Ollama（手動、制御しやすい）です。** どちらもモデルをダウンロードすればオフラインで動きます。',
        items: [
          '**方法A：Layla。** [Layla](https://play.google.com/store/apps/details?id=com.layla&hl=ja)を入れてモデルをダウンロードし、押して話す入力と読み上げを使います。開発元によると[どちらも端末上で動きます](https://blog.layla-network.ai/post/layla-chat-screen-explained)。音声認識エンジンの名前は公表されていません。Playの説明では8 GB以上のRAMを持つハイエンド機が必要です。',
          '**パスB—Termuxスタック（15分）：**',
          'TermuxはF-DroidかGitHubからインストールします（TermuxプロジェクトはGoogle Play版を実験的なものとしています）。',
          'Termuxで `pkg update && pkg install git cmake clang ffmpeg termux-api` を実行します（マイク用にTermux:APIアプリも入れます）。',
          'whisper.cppをビルドします：`git clone https://github.com/ggml-org/whisper.cpp && cd whisper.cpp && cmake -B build && cmake --build build -j --config Release`、続いて `sh ./models/download-ggml-model.sh small`。実行ファイルは `build/bin/whisper-cli` です。',
          'TermuxのリポジトリからOllamaを入れます：`pkg install ollama`。`ollama serve` を起動し、別のセッションで `ollama pull phi4-mini` を実行します。',
          '読み上げ：`termux-tts-speak` はAndroidのシステム音声を使います。`pip install piper-tts` にはAndroid向けのビルド済みパッケージがなく、Termuxではビルドに失敗することがあります。',
          '短いスクリプトでつなぎます。`termux-microphone-record` で録音し、ffmpegで16 kHzのWAVに変換し、`whisper-cli` を実行し、テキストをlocalhost:11434のOllamaに送り、返答を読み上げます。TaskerやTermux:Widgetから起動できます。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '方法Bでは、Termux:Widgetでスクリプトを起動するホーム画面ショートカットを作れます。BluetoothボタンやTaskerのクイック設定タイルでも起動できます。',
          },
        ],
      },
      hybridSetup: {
        id: 'hybrid-setup',
        title: 'ハイブリッド設定：スマートフォンSTT +リモートOllama',
        content:
          '**ハイブリッドスタックはLLM呼び出しをホームマシンに移動し、デバイスでSTTとTTSを保持します。** これは、70Bクラスのモデル（Llama 3.3 70B、Qwen2.5-Coder 32B）へのアクセスを与えながら、オーディオの機密性を保持します（スマートフォンを離れることはありません—テキストトランスクリプトのみがホームWi-Fi経由で送信されます）。',
        numberedItems: [
          '自宅のパソコンにOllamaを入れ、`ollama pull llama3.3:70b` を実行します。ダウンロードは43 GBあり、24 GBのGPU 1枚には収まりません。GPUメモリ約48 GBか、64 GBのユニファイドメモリを持つMacを想定してください。24 GBの場合は `qwen3:32b` のような小さいモデルを選びます。',
          '`OLLAMA_HOST=0.0.0.0:11434 ollama serve` で自宅ネットワークに公開し、ローカルIP（例：192.168.1.20）を控えます。Ollamaにはパスワードがないため、信頼できるネットワークだけで使い、ポートをインターネットに公開しないでください。',
          'スマートフォンでは、音声アシスタントパイプライン（iOSショートカットまたはAndroid Tasker）をWhisperトランスクリプトをHTTP POSTで`[192.168.1.20:11434/api/generate](http://192.168.1.20:11434/api/generate)`に送信するように構成します。',
          'TTSはスマートフォン上で動作し続けます（Piperまたはシステムボイスはホームマシンからの応答テキストを使用）。',
          '結果：認識は端末、返答の生成は自宅のパソコン、読み上げは端末です。全体で約1.5〜2.5秒と推定しますが、機器とネットワークで変わります。',
        ],
        promptExamples: [
          {
            label: 'iOSショートカット：ハイブリッド音声アシスタント（アクションボタントリガー）',
            text: '1. テキストを音声入力 → 出力：文字起こし。\n2. URLの内容を取得 → URL：[192.168.1.20:11434/api/generate](http://192.168.1.20:11434/api/generate)、方法：POST、JSON本文：{"model":"llama3.3:70b","prompt":"[文字起こし]","stream":false} → 出力：返答。\n3. "response" の値を取り出す。\n4. テキストを読み上げる → iOSのシステム音声。\nアクションボタンに割り当てます。',
          },
          {
            label: 'Tasker：Androidハイブリッド音声アシスタント',
            text: '1. 変数：%TRANSCRIPT =（録音ファイルに対するwhisper-cliの出力）。\n2. HTTP Request：URL [192.168.1.20:11434/api/generate](http://192.168.1.20:11434/api/generate)、POST、本文 {"model":"llama3.3:70b","prompt":"%TRANSCRIPT","stream":false}。\n3. 変数：%REPLY =（JSONの"response"）。\n4. Say：%REPLY（Androidのシステム音声）。\nクイック設定タイルかBluetoothボタンで起動します。',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'ハイブリッドの遅延を減らすには、Ollamaをストリーミング（`"stream":true`）にして、返答全体を待たず届いた順にTTSへ渡します。iOSのショートカットは標準ではストリーミングできませんが、小さなTaskerプラグインや自作のiOSアプリなら可能です。合計時間は同じでも、最初の音を早く出せます。',
          },
        ],
      },
      latencyBudget: {
        id: 'latency-budget',
        title: 'レイテンシバジェット：秒はどこへ行くのか',
        image: '/images/voice-assistant-local-mobile-offline-latency-budget-en.svg',
        imageCaption:
          'iPhone 16 Proでの推定遅延配分：話し終わりの検出250 ms、音声認識200 ms、LLMの最初のトークン700 ms（最大の割合）、最初の音声150 ms、合計約1.3秒。',
        content:
          '**ハイエンド機では、LLMの最初のトークンまでの時間が遅延の最大部分で、推定では約半分です。** 以下の数値はPromptQuorumの推定で、測定値ではありません。',
        columns: ['ステップ', '典型的な時間（iPhone 16 Pro、デバイス上）', '備考'],
        rows: [
          { 'ステップ': 'VAD発話終了検出', '典型的な時間（iPhone 16 Pro、デバイス上）': '~200～500 ms', '備考': '調整可能；300 msデフォルト。認識レイテンシに数えます。' },
          { 'ステップ': 'Whisper Small STT（5秒発話）', '典型的な時間（iPhone 16 Pro、デバイス上）': '~150～300 ms', '備考': 'WhisperKitはApple Neural Engineを使います。速度はモデルと端末によります。' },
          { 'ステップ': 'LLM最初のトークンまでの時間（Phi-4 Mini）', '典型的な時間（iPhone 16 Pro、デバイス上）': '~400～800 ms', '備考': '最大のコントリビューター。より小さいモデル=高速。' },
          { 'ステップ': 'TTS最初のオーディオ（PiperまたはシステムTTS）', '典型的な時間（iPhone 16 Pro、デバイス上）': '~100～200 ms', '備考': '声の種類によるため、両方試してください。' },
          { 'ステップ': '総音声から最初のオーディオまで', '典型的な時間（iPhone 16 Pro、デバイス上）': '~0.9～1.4秒', '備考': '2秒以下 = 「使用可能に感じます」；1秒以下 = 「ネイティブに感じます」。' },
        ],
        callouts: [
          {
            type: 'tip',
            text: '1秒未満にするには、Whisper Tiny、Qwen3 1.7B、システム音声を組み合わせます。iPhone 16 Proで約600〜800 msと推定します。代わりに返答の質は下がり、雑音下の認識ミスが増えます。',
          },
        ],
      },
      accuracyBattery: {
        id: 'accuracy-battery',
        title: '1時間以上の精度とバッテリー消耗',
        content:
          '**OpenAIのモデルカードでは、クリーンなLibriSpeech音声の単語誤り率はWhisper Smallが3.4%、Mediumが2.9%です。** 会話1時間の電池消費は、iPhone 16 Proで約25〜35%、Androidのハイエンド機で約25〜40%と推定しています。',
        items: [
          '**クリーンなLibriSpeechでのWhisperの単語誤り率（低いほど良い）：** Tiny 7.5%、Small 3.4%、Medium 2.9%（[Tiny](https://huggingface.co/openai/whisper-tiny)、[Small](https://huggingface.co/openai/whisper-small)、[Medium](https://huggingface.co/openai/whisper-medium)のモデルカード）。PromptQuorumは雑音のある音声は測定していません。誤りは増えると考えてください。',
          '**クラウドとローカル：** ホスト型サービスは端末より大きなモデルを動かせ、測定条件も異なります。ご自身の録音で比べてください。',
          '**電池（会話1時間、画面オン、PromptQuorumの推定）：** iPhone 16 Pro約25〜35%、iPhone 17 Pro約22〜30%、Pixel 9 Pro約30〜40%、Galaxy S25 Ultra約28〜38%。ハイブリッドは約10〜15%。',
          '**発熱：** LLMを長く使うと端末が熱くなり、サーマルスロットリングで返答が遅くなります。始まる時点は機種、ケース、室温で変わります。',
          '**長時間の場合：** 充電しながら使う、硬い面に置く、ハイブリッドに切り替える。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '長時間使うなら充電を前提にしてください。すべて端末内で1時間話すと、電池の消費は最大40%と推定しています。ハイブリッドは端末の負荷を下げます。',
          },
        ],
      },
      handsFree: {
        id: 'hands-free',
        title: 'ハンズフリー：ショートカット、Tasker、CarPlay、Android Auto',
        content:
          '**ハンズフリートリガーは、音声スタックではなく、トリガーメカニズムに依存します。** iOSはアクションボタンまたは「Hey Siri、run [ショートカット]」を持つショートカットを使用します；Androidはサイドキー、クイックタイル、またはBluetoothボタン付きのtaskerを使用します。',
        items: [
          '**iPhoneのアクションボタン（iPhone 15 Pro以降）：** 音声用ショートカットを割り当て、長押しで実行します。Siriを起動する手順が省けます。',
          '**iPhone「Hey Siri、[ショートカット名]を実行」：** 先にSiriが起動してからショートカットが動くため、アクションボタンより一手順多くなります。ロック中に使えるかはSiriの設定次第です。',
          '**Androidのサイドボタンと設定：** Galaxyではサイドボタンでアプリ（Taskerのショートカットなど）を開くよう設定できます。選択肢は機種とソフトウェアで異なります。',
          '**Android Taskerクイックタイル：** 通知シェードに追加されたクイックタイルが、音声スクリプトを実行します。ロック画面からトリガーをスワイプします。',
          '**Bluetoothボタン（例：Flic、ジェネリックメディアボタン）：** iOS / Androidとペアリング、音声ショートカット / Taskerタスクをトリガーするように構成します。本当のハンズフリー（机の上のボタン、ステアリングホイール上、ポケット内）。',
          '**CarPlay・Android Auto：** iOS 26.4は[音声会話型アプリ](https://9to5mac.com/2026/02/18/ios-26-4-adds-support-for-voice-based-ai-apps-to-carplay/)向けのCarPlayカテゴリを追加しました。開発者にはAppleの許可が必要です。このページのショートカットやTermuxの構成はCarPlayやAndroid Autoのアプリではありません。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '車内では、小型のBluetoothボタンでショートカットやTaskerのタスクを音声のみで起動できます。設定は停車中に行い、運転中のスマホ利用の法令を守ってください。',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシー：完全にオフラインvsクラウド支援',
        content:
          '**音声アシスタントは「完全にオフライン」の場合にのみ、マイクオーディオ、トランスクリプト、およびTTSオーディオがすべてデバイス上に留まり、ネットワーク呼び出しなし。** 「プライベート」をうたうアプリでも、文字起こしや利用データをクラウドに送る場合があります。信頼する前に、機内モードやネットワークモニターで確認してください。',
        items: [
          '**「完全にオフライン」を確認する方法：** スマートフォンを飛行機モードにして、アシスタントを使用します。フルサービスで機能する場合、それは完全にオフラインです。劣化またはフェールする場合、ステップはクラウドサービスに依存します。',
          '**音声の取り込み：** Whisper、WhisperKit、Sherpa-ONNXは端末上で文字起こしします。録音を保存するか削除するかは、組み込むアプリやスクリプト次第です。',
          '**LLMの推論：** 端末上のローカルモデルは、プロンプトをサーバーに送らずに応答します。AppleのPrivate Cloud Computeも使うSiri AIのようなクラウド併用機能は別扱いとし、厳密なオフライン構成には含めないでください。',
          '**TTS：** PiperおよびシステムTTSは完全にデバイス上。いくつかの「プレミアム」クラウドボイス（ElevenLabs、OpenAI TTS）はレスポンステキストをサーバーに送信する必要があります—真のオフラインでこれらを避けます。',
          '**ハイブリッドパスプライバシースタンス：** ハイブリッドモードでは、オーディオはスマートフォン上に留まります（Whisper Local）、ただしテキストトランスクリプトはホームOllama serverがホームWi-Fi経由。これはローカルネットワークのみであり、クラウドではありません—データはネットワーク内に留まります。ほとんどのプライバシー意識のあるユーザーにとって受け入れ可能です。最も厳しい脅威モデルの場合、完全にデバイス上と同等ではありません。',
          '**アプリについて：** whisper.cppとArgmaxのWhisperKitはオープンソースです。Laylaはローカルチャットと音声は端末上で動くとしており、別にクラウドモードがあります。Private LLMとPocketPal AIは端末上でモデルを動かします。それぞれ機内モードで確認してください。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'オフライン動作が重要な場合（情報源の保護、医療、法務）は、whisper.cppやTermux上のOllamaなど中身を確認できるオープンソースを選び、通信も確認してください。非公開ソースのアプリは更新でクラウド機能が追加される可能性があります。端末内で動かすだけでは、職業上の守秘義務やデータ保護の義務を満たしたことにはなりません。本記事は法的助言ではありません。',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '一般的な間違い',
        items: [
          '**何にでもWhisper Tinyを使う。** Tinyは速いものの誤りが多く（クリーンな音声でWER 7.5%、Smallは3.4%）、雑音でさらに増えます。普段はSmallを使いましょう。',
          '**LLMの返答全体を待ってからTTSを始める。** 体感の遅れが目立ちます。トークンを届いた順にTTSへ渡し、最初の一文ができた時点で読み上げを始めましょう。',
          '**暑い場所で端末上のLLMを動かす。** 直射日光や高温の車内では熱による性能制限がかかり、生成が遅くなって待ち時間が増えることがあります。ハイブリッド構成にするか、端末を冷やしてください。',
          '**確かめずに「プライベート」を信じる。** 製品ページの「プライベート」や「ローカル」は主張であって証明ではありません。端末内で処理するアプリでも、解析データの送信、更新の取得、クラウド文字起こしへの切り替えを行う場合があります。機密性の高い用途では、先に機内モードで確認してください。',
          '**RAMの少ない端末でTermux構成を組む。** 音声認識と2.5 GBのモデルは同時に数GBの空きメモリを必要とし、Androidがプロセスを終了させることがあります。6 GBの端末では小さいモデルを使ってください。',
        ],
      },
      sources: {
        id: 'sources',
        title: 'ソース',
        items: [
          'whisper.cpp：[github.com/ggml-org/whisper.cpp](https://github.com/ggml-org/whisper.cpp)（ビルド手順とモデルサイズ）。',
          'WhisperKitを含むArgmaxのオープンソースSDK：[github.com/argmaxinc/argmax-oss-swift](https://github.com/argmaxinc/argmax-oss-swift)。',
          'Piper TTS：[github.com/OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl)（現行リポジトリ。旧rhasspy/piperはアーカイブ済み）。',
          'Whisperのモデルカード：[huggingface.co/openai/whisper-small](https://huggingface.co/openai/whisper-small)。',
          'Private LLM：[App Storeのページ](https://apps.apple.com/jp/app/id6448106860)。LLM Farm：[github.com/guinmoon/LLMFarm](https://github.com/guinmoon/LLMFarm)。',
          'Layla：[layla-network.ai](https://www.layla-network.ai/)、[Google Play](https://play.google.com/store/apps/details?id=com.layla&hl=ja)。',
          'Llama 3.3のサイズ：[ollama.com/library/llama3.3](https://ollama.com/library/llama3.3)。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'ローカル音声アシスタントにはWhisperとPiper、どちらが優れていますか？',
            a: 'この2つは競合関係にはなく、正反対の役割を担っています。Whisperは音声をテキストに変換します（音声認識）。Piperはアシスタントのテキスト応答を音声に変換します（音声合成）。ローカル音声アシスタントには、どちらか一方ではなく両方が必要です。Whisperが入力側を、Piper（またはシステムTTS）が出力側を担当します。TTSの選択肢を比較したい場合、Piperは軽量で完全オフラインで動作し、30以上の言語の音声に対応しています。もう一つのローカルな選択肢は、iOS/Androidに組み込まれているシステムTTSです。' ,
          },
          {
            q: 'ローカルのWhisperとクラウドのWhisperの精度は？',
            a: 'OpenAIのモデルカードでは、クリーンなLibriSpeech音声の単語誤り率はWhisper Smallが3.4%、Mediumが2.9%です。ホスト型サービスはより大きなモデルを使えます。実際の雑音のある音声では、ローカルでもクラウドでも誤りが増えます。長い口述の前に自分の録音で試してください。',
          },
          {
            q: 'ローカル音声アシスタントはSiriの代わりになりますか？',
            a: 'いいえ。小さいモデルの範囲で、個人的な質問、下書き、要約はこなせます。システム操作、Siri経由のHomeKit、ウェブ検索、リアルタイム情報は、追加の作業なしでは扱えません。両方を使う人が多いです。',
          },
          {
            q: 'CarPlayやAndroid Autoで使えますか？',
            a: 'このページの構成では使えません。iOS 26.4は音声会話型アプリ向けのCarPlayカテゴリを追加しましたが、ショートカットやTermuxのスクリプトはそのアプリではありません。Bluetoothボタンで音声のみの起動はできます。',
          },
          {
            q: 'ハンズフリーで起動するには？',
            a: 'iPhoneはアクションボタン（iPhone 15 Pro以降）か「Hey Siri、（ショートカット名）」。AndroidはTaskerのクイック設定タイル、Bluetoothボタン、一部のGalaxyではサイドボタンへのアプリ割り当てです。これらの構成に常時待ち受けのウェイクワードはありません。',
          },
          {
            q: '多言語会話を処理できますか？',
            a: 'はい、ただし注意事項付き。Whisperは入力言語を自動検出し、99言語をサポート。ローカルLLMsは異なります：Phi-4 Mini言語は良い、主要なヨーロッパ言語合理的；Qwen3は中国語を含む強い多言語サポート；Gemma 3 100+言語をサポート。TTS用、Piperは30+言語を持つ；システムTTSはインストールしているOSの言語パックに依存。途中の言語の切り替えはWhisperで機能しますが、LLMを混同する可能性があります。',
          },
          {
            q: '周囲の雑音でローカル認識は使えなくなりますか？',
            a: '雑音はWhisperの誤り率を上げ、小さいモデルほど影響が大きくなります。まずSmall、メモリに余裕があればMediumを試し、マイクを口に近づけ、音声区間検出を使ってください。',
          },
          {
            q: 'スマートホームデバイスをローカルと統合する方法は？',
            a: 'LLM応答をインテント（例：「キッチンライトをオフにする」）を検出するパーサーを使用し、ローカルスマートホームハブのAPIを直接呼び出す—Home AssistantはローカルIP、Apple HomeKit統合でRESTAPIを備えており、Shortcutsの「制御ホーム」アクションを経由。完全にオフラインパイプラインが必要な場合、クラウドスマートホーム統合（Alexa、Google Home）を避けます。',
          },
          {
            q: '声（TTS）はカスタマイズできますか？',
            a: 'はい。Piperには30以上の言語のダウンロード可能な音声が多数あり、中品質の音声は約60 MBです。iOSはアクセシビリティ設定で高品質のシステム音声を追加でき、Androidは他のTTSエンジンに対応します。声の複製には別のツールが必要です。',
          },
          {
            q: '電池への影響は大きいですか？',
            a: 'はい。ハイエンド機で会話1時間あたり25〜40%、ハイブリッドで約10〜15%と推定しています。たまの質問なら消費はわずかです。',
          },
          {
            q: 'iOSやAndroidの更新で動かなくなりませんか？',
            a: '中心となる部品は普通のアプリですが、ショートカットのアクションは変わることがあり、AndroidはTermuxのバックグラウンド制限を強める可能性があります。iOS 27やAndroid 17のような大型更新後は、機内モードでの確認をやり直してください。',
          },
          { q: "スマートフォン向けにGemma 3より新しいGemmaはありますか？", a: "はい。[Googleの発表](https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/)によれば、GoogleはGemma 4を公開しており、スマートフォンなどのエッジデバイス向けの小型モデルE2BとE4Bが含まれています。このページはGemma 3を比較したもので、PromptQuorumはGemma 4のE2BとE4Bをテストしていません。" },
          {
            q: 'プライバシーのためのオフライン音声アシスタント機能があるスマホは？',
            a: '最近のiPhoneはタイマーやアプリ起動などの基本的なSiriの指示をオフラインで処理し、Androidは端末内の音声認識を提供できます。どちらも完全なオフライン会話ではありません。そのためには、Laylaのようなローカルアプリを入れるか、十分なメモリのある端末で上記の構成を組み、機内モードで確認してください。',
          },
          {
            q: 'WhisperはLLMですか？',
            a: 'いいえ。Whisperは音声を文字にする音声認識モデルで、質問には答えません。ローカル音声アシスタントでは、文字起こしを別のLLM（Ollamaやスマホアプリ上のPhi-4 Miniなど）に渡します。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連情報',
        items: [
          '[iPhone向けローカルLLMアプリ（2026年版）](/ja/power-local-llm/best-local-llm-apps-iphone-2026)：iPhone構成で使うPocketPal AIやPrivate LLMなどのアプリ。',
          '[Android 2026年のベストローカルLLMアプリ](/ja/power-local-llm/best-local-llm-apps-android-2026) —Androidパスのベースレイヤーアプリ（Layla、Maid、MLC Chat、Termux + Ollama）。',
          '[最高のモバイルLLMモデル2026：Phi-4 Mini vs Gemma 3 vs SmolLM](/ja/power-local-llm/mobile-llm-models-phi4-gemma-smollm) —音声スタックのモデルレイヤー；ベンチマーク品質対レイテンシのトレードオフ。',
          '[タブレットでAIを実行する方法：iPad and Android（2026）](/ja/power-local-llm/run-ai-on-tablet-ipad-android) —より大きな画面の音声セットアップが必要なユーザー向けのタブレット等価物。',
          '[最高のローカルLLMs 2026](/ja/local-llms/best-local-llms-2026) —すべてのハードウェアティアをカバーするより広いモデル権限、ハイブリッド設定でLLMを選択するのに役立つ。',
          '[ローカルLLMソフトウェアディレクトリ2026](/ja/directory) —Whisper.cpp、WhisperKit、Piper TTS、およびその他の音声スタックコンポーネントのディレクトリエントリ。',
        ],
      },
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-06-12',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/voice-assistant-local-mobile-offline-overview-hero-zh.webp',
    title: '在您的手机上构建完全离线语音助手：Whisper + 本地LLM（无云）— 2026',
    seoTitle: '本地语音助手 Whisper LLM 手机 2026',
    intro:
      '在iPhone或Android上完全离线运行的语音助手由三部分组成：用Whisper（或设备端听写）做语音识别，用本地LLM生成回答，用Piper或系统语音朗读。PromptQuorum估计，在旗舰手机上从说完话到听到第一个声音约0.8–1.5秒。本指南介绍iPhone（Private LLM＋快捷指令）、Android（Layla或Termux＋whisper.cpp）和混合方案（手机识别＋家中的Ollama），延迟和耗电数字均为估计值。',
    metaDescription:
      '2026年在iPhone和Android上完全离线的语音助手。Whisper本地STT +本地LLM + Piper TTS。iPhone、Android和混合设置；延迟、电池、隐私。',
    twitterDescription:
      '搭建可离线运行的语音助手：设备端语音识别＋本地LLM＋Piper或系统语音。包含iPhone和Android设置，以及估计的延迟和耗电。',
    current_models_mentioned: [
      'Whisper Small',
      'Whisper Medium',
      'WhisperKit',
      'Phi-4 Mini',
      'Gemma 3 4B',
      'Piper TTS',
    ],
    current_hardware_mentioned: [
      'iPhone 17 Pro (A19 Pro)',
      'iPhone 16 Pro (A18 Pro, 8 GB RAM)',
      'Pixel 9 Pro (Tensor G4)',
      'Galaxy S25 Ultra (Snapdragon 8 Elite)',
      'OnePlus 13 (Snapdragon 8 Elite)',
    ],
    audience:
      '重视隐私的手机用户，希望使用完全在设备上运行的Siri / Google助手替代品，包括旅行者、记者、医疗专业人士和构建离线语音工作流的开发者。',
    readTime: '13分钟',
    educationalLevel: 'Intermediate',
    primaryTerm: 'local voice assistant',
    targetKeywords: [
      '本地语音助手 手机',
      '离线 Whisper iPhone',
      'Whisper 本地 LLM Android',
      'Siri替代 离线',
      'Piper TTS 移动',
      'WhisperKit iOS',
      'Layla Android 语音',
    ],
    leadAnswerBlock:
      '**完全离线的语音助手需要三个组件：用Whisper Small或Medium（或设备端听写）识别语音，用3B–4B的本地LLM（Phi-4 Mini或Gemma 3 4B）生成回答，用Piper TTS或系统语音输出声音。** 在iPhone上，实用的做法是一个快捷指令：听写问题、发送给Private LLM、朗读回答。在Android上，Layla集成了本地聊天、语音输入和朗读，也可以用Termux＋whisper.cpp＋Ollama自行搭建。想用更大的模型可以走混合方案：手机转写，再把文字发给运行Ollama的Mac或PC。模型下载完成后，设备端步骤无需联网。',
    quickAnswerTop: {
      zh: {
        question: '2026年可以在手机上构建完全离线语音助手吗？',
        answer:
          '可以。组合是语音识别（Whisper）、3B–4B本地LLM（Phi-4 Mini或Gemma 3 4B），加上Piper TTS或iOS/Android系统语音。iPhone上用快捷指令串联听写、Private LLM和朗读。Android上可用Layla，或在Termux中用whisper.cpp和Ollama搭建。PromptQuorum估计旗舰手机上约0.9–1.6秒出声。混合方案中识别留在手机上，只有文字发到家中运行更大模型的电脑。',
        bullets: [
          '堆栈：Whisper（STT）+ 3B-4B本地LLM + Piper或系统TTS—全部在设备上。',
          'iPhone：快捷指令（听写）＋Private LLM＋iOS系统语音。16 Pro上估计延迟约0.9–1.4秒。',
          'Android：Layla（一体化）或Termux＋whisper.cpp＋Ollama。近期旗舰上估计延迟约1.0–1.6秒。',
          '混合：手机识别，再把文字发给家中的Ollama，例如运行Llama 3.3 70B。',
          '耗电（连续对话1小时，估计）：iPhone 16 Pro约25–35%；Android旗舰约25–40%。',
          'Whisper Small（466 MB）是实用的手机尺寸：在干净的LibriSpeech音频上词错误率3.4%（OpenAI模型卡）。',
          '经验法则：2秒内出声算可用，1秒内接近原生体验。',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: '关键要点', anchor: '#key-takeaways' },
      { label: '快速事实', anchor: '#quick-facts' },
      { label: '哪些手机内置离线语音功能？', anchor: '#built-in-voice' },
      { label: '应该构建哪种语音助手堆栈？', anchor: '#which-stack' },
      { label: '语音助手堆栈比较', anchor: '#stack-comparison' },
      { label: '三组件堆栈：STT + LLM + TTS', anchor: '#the-stack' },
      { label: 'iPhone设置：快捷指令＋Private LLM', anchor: '#iphone-setup' },
      { label: 'Android设置：Layla或Termux堆栈（5-15分钟）', anchor: '#android-setup' },
      { label: '混合设置：手机STT +远程Ollama', anchor: '#hybrid-setup' },
      { label: '延迟预算：秒去哪里了', anchor: '#latency-budget' },
      { label: '1小时以上的精度和电池消耗', anchor: '#accuracy-battery' },
      { label: '免提：快捷方式、Tasker、CarPlay、Android Auto', anchor: '#hands-free' },
      { label: '隐私：完全离线vs云辅助', anchor: '#privacy' },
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
          '**完全离线堆栈是Whisper（STT）+ 3B-4B本地LLM + Piper或系统TTS。** 三个组件在安装后全部在设备上本地运行；运营期间无云调用。',
          '**iPhone：快捷指令＋Private LLM＋iOS系统语音是一条简短路径。** 快捷指令把问题转成文字，Private LLM生成回答，iOS朗读。估计在iPhone 16 Pro上约0.9–1.4秒出声。',
          '**Android：用Layla，或用Termux＋whisper.cpp＋Ollama自行搭建。** Layla更简单，Termux方案更灵活。估计近期旗舰上约1.0–1.6秒。',
          '**混合方案（手机识别＋远程Ollama）可以用更大的模型。** 手机本地转写，只把文字发给运行Llama 3.3 70B等模型的Mac或PC。需要家庭网络。',
          '**Whisper Small（466 MB）是实用的手机尺寸。** 在干净的LibriSpeech音频上，OpenAI模型卡给出的词错误率为Small 3.4%、Medium（1.5 GB）2.9%、Tiny（75 MB）7.5%。噪声会增加错误。',
          '**耗电明显：估计旗舰手机连续对话每小时约25–35%。** 混合模式下手机只负责识别和音频，每小时约10–15%。',
          '**对偏好本地处理的人，它能替代Siri或Google Assistant的一部分功能。** 你会失去网页搜索、云端智能家居联动和大部分系统操作；换来无需联网和账号也能回答的助手。',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '快速事实',
        items: [
          '**STT引擎：** Whisper.cpp（跨平台）、WhisperKit（iOS、Apple Neural Engine优化）、Sherpa-ONNX（Android、ONNX运行时）。',
          '**LLM：** Phi-4 Mini（3.8B）在旗舰手机上；Qwen3 1.7B或SmolLM 2 1.7B在较旧的设备上。',
          '**TTS：** Piper TTS（开源，GPL-3.0；一个中等质量语音约60 MB）、iOS系统语音（AVSpeechSynthesizer）、Android系统语音。',
          '**iPhone应用：** Private LLM（付费，支持快捷指令）、PocketPal AI（免费）、Whisper Transcription（文件转写）。',
          '**Android应用：** Layla（一体化）、Termux＋whisper.cpp＋Ollama、Sherpa-ONNX演示应用。',
          '**语音到首个音频目标：** 2秒以内 = "感觉可用"；1秒以内 = "感觉本地"。',
          '**耗电（连续1小时，PromptQuorum估计）：** iPhone 16 Pro约25–35%；Pixel 9 Pro／Galaxy S25 Ultra约25–40%。',
        ],
      },
      builtInVoice: {
        id: 'built-in-voice',
        title: '哪些手机内置离线语音功能？',
        content:
          '**iPhone和Android手机带有一些设备端语音功能，但内置助手并不是能离线畅聊的对话对象。** 如果要在没有网络时提开放性问题，请安装本地方案并在飞行模式下测试。',
        items: [
          '**iPhone传统Siri：** 自iOS 15起，计时器、闹钟、打开应用、播放音乐和部分设置无需联网；信息、天气和网页答案需要联网（[MacRumors](https://www.macrumors.com/how-to/use-on-device-siri-iphone-ipad)）。',
          '**Siri AI：** 2026年9月14日以测试版推出。苹果称它在设备端和Private Cloud Compute上运行，初期在欧盟和中国的iPhone上不可用（[Apple](https://www.apple.com/uk/newsroom/2026/09/siri-ai-a-profoundly-more-capable-and-personal-assistant-is-here/)）。严格离线场景不要依赖它。',
          '**Android：** 手机支持时，应用可以使用系统的设备端语音识别（[Android参考文档](https://developer.android.com/reference/android/speech/SpeechRecognizer)）。Google AI Edge Gallery加入了设备端语音识别和语音合成（[Google](https://developers.googleblog.com/en/on-device-speech-recognition-and-text-to-speech-in-google-ai-edge-gallery/)）。',
          '**三星Galaxy：** 三星表示设备端AI功能在手机上运行，云端功能需要联网（[Samsung](https://www.samsung.com/ae/support/mobile-devices/how-to-distinguish-between-on-device-functions-and-cloud-based-functions-among-new-ai-features/)）。',
        ],
      },
      whichStack: {
        id: 'which-stack',
        title: '应该构建哪种语音助手堆栈？',
        image: '/images/voice-assistant-local-mobile-offline-decision-tree-en.svg',
        imageCaption:
          '选择语音助手方案的决策图：重视隐私选全设备端（iPhone快捷指令＋Private LLM，或Android Layla／Termux）；需要更大模型和实时数据选混合（手机识别＋家中Ollama 70B）或云端助手。延迟和耗电为估计值。',
        content:
          '**旗舰手机用户一般先从全设备端方案开始。** 它离线可用，音频和文字都留在手机上；我们估计1.5秒内出声。如果需要70B级模型并接受依赖家庭网络，再选混合方案。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '完全离线的语音助手由语音识别（Whisper）、3B–4B本地LLM（Phi-4 Mini或Gemma 3 4B）和Piper或系统语音组成；估计旗舰手机上0.9–1.6秒出声。',
          },
          {
            type: 'plain-terms',
            text: '语音助手要做三件事：把语音转成文字、生成回答、读出来。三件事都能在手机上离线完成。我们估计近期旗舰上整个流程约1秒。',
          },
        ],
        decisionBlock: {
          title: '决定：哪种语音助手堆栈？',
          localIf: [
            '您想要完全隐私和离线操作→完全在设备上（iPhone或Android路径）',
            '您经常旅行并想要飞行/无信号区域的语音→完全在设备上',
            '您是记者、医疗专业人士或律师→完全在设备上以保证来源/患者/客户保密',
            '您是原型设计离线语音工作流的开发者→完全在设备上',
          ],
          cloudIf: [
            '您需要70B+型号质量（复杂推理）→混合路径（手机STT +远程家庭Ollama）',
            '您需要实时网络搜索或实时数据→云助手（2026年没有本地等价物）',
            '您需要与专有云的深度集成（Google Calendar、iCloud等）→继续为这些任务使用Siri / Google助手',
          ],
          quick: [
            'iPhone简短路径：快捷指令＋Private LLM＋iOS语音',
            'Android最简单的路径：Layla（捆绑堆栈）',
            '最高质量：混合（手机STT +家庭Ollama 70B）',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: '即使您最终想要混合方法，也要从完全在设备上的路径开始。设备上的设置教您移动部件（STT、LLM、TTS）并在没有家庭服务器依赖的情况下工作。运行后，将LLM调用从本地交换到远程Ollama URL是一行变化。',
          },
        ],
      },
      stackComparison: {
        id: 'stack-comparison',
        title: '语音助手堆栈比较',
        content:
          '**三种组合侧重点不同：单一应用（Layla）、苹果自带工具（快捷指令＋Private LLM）或模型规模（混合）。** 三者都把识别和朗读留在手机上；混合方案只把LLM搬到家中电脑。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'iPhone用快捷指令＋Private LLM＋iOS语音；Android想用单一应用选Layla；想用更大模型选混合（手机识别＋家中Ollama）。',
          },
          {
            type: 'plain-terms',
            text: '下面的延迟数字是从语音到首个音频—您停止说话到助手开始回答的时间。2秒以内感觉可用；1秒以内感觉本地。电池是超过1小时活跃双向对话消耗的百分比。',
          },
        ],
        columns: ['堆栈', '延迟（语音→首个音频）', '电池（1小时活跃）', '最适合'],
        rows: [
          { '堆栈': 'iPhone（快捷指令＋Private LLM）', '延迟（语音→首个音频）': '约0.9–1.4秒（估计，16 Pro）', '电池（1小时活跃）': '约25–35%（估计）', '最适合': '想用系统工具的iOS用户' },
          { '堆栈': 'Android（Layla一体化）', '延迟（语音→首个音频）': '约1.0–1.6秒（估计）', '电池（1小时活跃）': '约25–40%（估计）', '最适合': '只想装一个应用' },
          { '堆栈': 'Android（Termux＋whisper.cpp＋Ollama）', '延迟（语音→首个音频）': '约1.2–2.0秒（估计）', '电池（1小时活跃）': '约30–40%（估计）', '最适合': '想完全掌控' },
          { '堆栈': '混合（手机＋Ollama 70B）', '延迟（语音→首个音频）': '约1.5–2.5秒（估计，Wi-Fi）', '电池（1小时活跃）': '约10–15%（估计）', '最适合': '家庭网络中用大模型' },
        ],
        callouts: [
          {
            type: 'tip',
            text: '延迟通常主要来自LLM的首个token，而不是Whisper或TTS。换更小的模型（用Qwen3 1.7B代替Phi-4 Mini），我们估计可从约600毫秒降到约250毫秒，代价是回答更短、更简略。',
          },
        ],
      },
      theStack: {
        id: 'the-stack',
        title: '三组件堆栈：STT + LLM + TTS',
        content:
          '**语音到文本、LLM和文本到语音是三个独立的组件，您可以单独交换。** 优化其中任何一个（较小的Whisper、更快的LLM、较低的TTS延迟）会降低总延迟。',
        items: [
          '**STT：Whisper.cpp／WhisperKit／Sherpa-ONNX。** Whisper Small（466 MB）是实用的手机尺寸；OpenAI模型卡给出在干净LibriSpeech音频上的词错误率（WER）为3.4%。Medium（1.5 GB）为2.9%但更慢。Tiny（75 MB，7.5%）快，但在噪声中较弱。WhisperKit在苹果硬件上运行Whisper。',
          '**LLM：Phi-4 Mini、Gemma 3 4B、Llama 3.2 3B。** Phi-4 Mini（3.8B，Q4_K_M约2.5 GB）是旗舰手机常见选择。我们估计iPhone 16 Pro上短提示词的首token时间约400–800毫秒。旧设备上Qwen3 1.7B更快，但回答更短更简单。',
          '**TTS：Piper或系统语音。** [Piper](https://github.com/OHF-Voice/piper1-gpl)开源，提供30多种语言的语音；官方包支持Linux、macOS和Windows，Sherpa-ONNX可以在手机上运行Piper语音。系统语音（iOS的AVSpeechSynthesizer、Android的TextToSpeech）无需安装。',
          '**语音活动检测（VAD）。** 大多数应用使用Silero VAD或webrtcvad来检测您何时停止说话。200-500 ms静默窗口是典型的话语结束阈值。太短→在句子中途切断您；太长→增加延迟。300 ms是合理的默认值。',
          '**完整流程：** 麦克风采集 → VAD检测说话结束 → Whisper转写 → LLM生成回复 → TTS朗读。把LLM令牌边生成边送给TTS，可以在回复完成前就开始朗读；等完整回复生成后再朗读，会明显增加等待。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '如果感觉卡顿，请分步记录耗时：（麦克风→STT完成）、（STT完成→LLM首个令牌）、（首个令牌→TTS首个声音）。通常某一步占大头。按本页估算，最长的一步是LLM首个令牌时间（约400–800 ms）。换用更小的LLM可缩短体感延迟。',
          },
        ],
      },
      iphoneSetup: {
        id: 'iphone-setup',
        title: 'iPhone设置：快捷指令＋Private LLM',
        content:
          '**iPhone上简短的离线方案是一个快捷指令：听写问题、发给Private LLM、朗读回答。** Private LLM在App Store描述中列出支持Siri和快捷指令，一次性购买价格为4.99美元（中国区¥38，2026年12月12日价格）。PromptQuorum没有测试过这一具体快捷指令组合。',
        numberedItems: [
          '从App Store安装[Private LLM](https://apps.apple.com/app/id6448106860)（一次性4.99美元），下载适合你iPhone的模型，例如基于Phi-4或Qwen 3的模型。',
          '语音识别使用快捷指令的“听写文本”操作或Whisper应用。开发者可以基于[现已纳入Argmax开源SDK的WhisperKit](https://github.com/argmaxinc/argmax-oss-swift)开发。',
          '创建含三个操作的快捷指令：（1）听写文本；（2）以听写文字为提示词的Private LLM操作；（3）朗读回答。',
          '把快捷指令指定给操作按钮（iPhone 15 Pro及更新机型）、锁屏小组件，或用Siri说出名称启动。',
          '打开飞行模式运行一次。如果离线听写失败，可能你的语言或设备没有设备端听写；这一步改用Whisper应用。',
          '说明：开源替代品[LLM Farm](https://github.com/guinmoon/LLMFarm)在GitHub上写明，它暂时无法在App Store和TestFlight获取。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '并非每个聊天应用都提供快捷指令操作。PocketPal AI是一个免费的离线文字聊天选项；围绕某个应用搭建快捷指令前，请先确认它当前的功能。',
          },
        ],
      },
      androidSetup: {
        id: 'android-setup',
        title: 'Android设置：Layla或Termux堆栈（5-15分钟）',
        content:
          '**Android有两条路径：Layla（一个应用）或Termux＋whisper.cpp＋Ollama（手动，控制更细）。** 模型下载后两者都能离线运行。',
        items: [
          '**路径A：Layla。** 安装[Layla](https://play.google.com/store/apps/details?id=com.layla)，下载模型，使用按住说话和语音回复；开发者称[两者都在设备上运行](https://blog.layla-network.ai/post/layla-chat-screen-explained)。开发者未公布语音识别引擎。Play页面要求8 GB以上内存的旗舰手机。',
          '**路径B—Termux堆栈（15分钟）：**',
          '从F-Droid或GitHub安装Termux（Termux项目将Google Play版本视为实验性版本）。',
          '在Termux中执行 `pkg update && pkg install git cmake clang ffmpeg termux-api`（使用麦克风还需安装Termux:API应用）。',
          '编译whisper.cpp：`git clone https://github.com/ggml-org/whisper.cpp && cd whisper.cpp && cmake -B build && cmake --build build -j --config Release`，然后 `sh ./models/download-ggml-model.sh small`。可执行文件是 `build/bin/whisper-cli`。',
          '从Termux软件源安装Ollama：`pkg install ollama`。运行 `ollama serve`，再在另一个会话执行 `ollama pull phi4-mini`。',
          '语音输出：`termux-tts-speak` 使用Android系统语音。`pip install piper-tts` 没有预编译的Android包，在Termux中可能编译失败。',
          '用一个小脚本串联：用 `termux-microphone-record` 录音，用ffmpeg转成16 kHz WAV，运行 `whisper-cli`，把文字发给localhost:11434的Ollama，再朗读回答。可用Tasker或Termux:Widget触发。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '路径B可用Termux:Widget在主屏幕创建运行脚本的快捷方式。也可以用蓝牙按钮或Tasker快捷磁贴触发。',
          },
        ],
      },
      hybridSetup: {
        id: 'hybrid-setup',
        title: '混合设置：手机STT +远程Ollama',
        content:
          '**混合堆栈仅将LLM调用移动到家庭机器，在设备上保持STT和TTS。** 这提供了对70B级模型（Llama 3.3 70B、Qwen2.5-Coder 32B）的访问，同时保持了音频隐私（从不离开手机—仅文本转录通过您的家庭Wi-Fi发送）。',
        numberedItems: [
          '在家中电脑安装Ollama并执行 `ollama pull llama3.3:70b`。下载大小为43 GB，单张24 GB显卡装不下：需约48 GB显存或64 GB统一内存的Mac。只有24 GB时，请选更小的模型，如 `qwen3:32b`。',
          '用 `OLLAMA_HOST=0.0.0.0:11434 ollama serve` 让Ollama在局域网可访问，并记下本机IP（例如192.168.1.20）。Ollama没有密码：只在可信网络中这样做，切勿把端口暴露到互联网。',
          '在手机上，配置您的语音助手管道（iOS快捷方式或Android Tasker）以通过HTTP POST将Whisper转录发送到`[192.168.1.20:11434/api/generate](http://192.168.1.20:11434/api/generate)`，而不是本地LLM调用。',
          'TTS仍在手机上运行（Piper或系统语音），使用来自家庭机器的响应文本。',
          '结果：识别在手机上完成，电脑生成回答，手机朗读。我们估计总计约1.5–2.5秒，硬件和网络会影响结果。',
        ],
        promptExamples: [
          {
            label: 'iOS快捷方式：混合语音助手（操作按钮触发器）',
            text: '1. 听写文本 → 输出：转写文字。\n2. 获取URL内容 → URL：[192.168.1.20:11434/api/generate](http://192.168.1.20:11434/api/generate)，方法：POST，JSON正文：{"model":"llama3.3:70b","prompt":"[转写文字]","stream":false} → 输出：回答。\n3. 取出"response"字段。\n4. 朗读文本 → iOS系统语音。\n指定给操作按钮。',
          },
          {
            label: 'Tasker：Android混合语音助手',
            text: '1. 变量：%TRANSCRIPT =（对录音文件运行whisper-cli的输出）。\n2. HTTP Request：URL [192.168.1.20:11434/api/generate](http://192.168.1.20:11434/api/generate)，POST，正文 {"model":"llama3.3:70b","prompt":"%TRANSCRIPT","stream":false}。\n3. 变量：%REPLY =（JSON中的"response"字段）。\n4. Say：%REPLY（Android系统语音）。\n用快捷磁贴或蓝牙按钮触发。',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: '要降低混合方案的延迟，请开启Ollama流式模式（`"stream":true`），令牌到达即送给TTS，不必等完整回复。iOS快捷指令本身不支持流式处理，但小型Tasker插件或自制iOS应用可以。总时间不变，但首个声音可以更早出现。',
          },
        ],
      },
      latencyBudget: {
        id: 'latency-budget',
        title: '延迟预算：秒去哪里了',
        image: '/images/voice-assistant-local-mobile-offline-latency-budget-en.svg',
        imageCaption:
          'iPhone 16 Pro上的估计延迟分配：话音结束检测250毫秒、语音识别200毫秒、LLM首token 700毫秒（占比最大）、首段音频150毫秒，合计约1.3秒。',
        content:
          '**在旗舰手机上，LLM首token时间是延迟中最大的部分，按我们估计约占一半。** 下列数字是PromptQuorum的估计值，不是实测值。',
        columns: ['步骤', '典型时间（iPhone 16 Pro、设备上）', '笔记'],
        rows: [
          { '步骤': 'VAD话语结束检测', '典型时间（iPhone 16 Pro、设备上）': '~200-500 ms', '笔记': '可调；300 ms默认。计入感觉延迟。' },
          { '步骤': 'Whisper Small STT（5秒话语）', '典型时间（iPhone 16 Pro、设备上）': '~150-300 ms', '笔记': 'WhisperKit使用Apple神经网络引擎；速度取决于模型和手机。' },
          { '步骤': 'LLM首令牌时间（Phi-4 Mini）', '典型时间（iPhone 16 Pro、设备上）': '~400-800 ms', '笔记': '最大贡献者。较小的模型=更快。' },
          { '步骤': 'TTS首音频（Piper或系统）', '典型时间（iPhone 16 Pro、设备上）': '~100-200 ms', '笔记': '取决于所选语音，建议两种都试。' },
          { '步骤': '总语音到首个音频', '典型时间（iPhone 16 Pro、设备上）': '~0.9-1.4秒', '笔记': '2秒以内 = "感觉可用"；1秒以内 = "感觉本地"。' },
        ],
        callouts: [
          {
            type: 'tip',
            text: '想压到1秒以内，可组合Whisper Tiny、Qwen3 1.7B和系统语音；估计iPhone 16 Pro上约600–800毫秒。代价是回答变弱，噪声中识别错误更多。',
          },
        ],
      },
      accuracyBattery: {
        id: 'accuracy-battery',
        title: '1小时以上的精度和电池消耗',
        content:
          '**OpenAI模型卡显示，在干净的LibriSpeech音频上，Whisper Small的词错误率为3.4%，Medium为2.9%。** 连续对话1小时的耗电估计为iPhone 16 Pro约25–35%、Android旗舰约25–40%。',
        items: [
          '**干净LibriSpeech上的Whisper词错误率（越低越好）：** Tiny 7.5%、Small 3.4%、Medium 2.9%（[Tiny](https://huggingface.co/openai/whisper-tiny)、[Small](https://huggingface.co/openai/whisper-small)、[Medium](https://huggingface.co/openai/whisper-medium)模型卡）。PromptQuorum没有测量过噪声音频，请预期错误更多。',
          '**云端与本地：** 托管服务可运行比手机更大的模型，测试条件也不同。请用自己的录音比较。',
          '**耗电（连续对话1小时，亮屏，PromptQuorum估计）：** iPhone 16 Pro约25–35%；iPhone 17 Pro约22–30%；Pixel 9 Pro约30–40%；Galaxy S25 Ultra约28–38%。混合约10–15%。',
          '**发热：** 长时间运行LLM会让手机发热，随后降频使回答变慢。何时开始取决于机型、手机壳和环境温度。',
          '**长时间使用：** 接上充电器、放在硬质表面上，或切换到混合模式。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '长时间使用请备好充电：我们估计全本地语音对话一小时最多耗电40%。混合方案能减轻手机负担。',
          },
        ],
      },
      handsFree: {
        id: 'hands-free',
        title: '免提：快捷方式、Tasker、CarPlay、Android Auto',
        content:
          '**免提触发取决于触发机制，而不是语音堆栈。** iOS使用带有操作按钮或"Hey Siri、run [快捷方式]"的快捷方式；Android使用带有Side Key、快速拼贴或蓝牙按钮的Tasker。',
        items: [
          '**iPhone操作按钮（iPhone 15 Pro及更新机型）：** 把语音快捷指令分配给它，长按即可运行，省去唤醒Siri这一步。',
          '**iPhone“Hey Siri, run [快捷指令名称]”：** 先启动Siri，再运行快捷指令，比操作按钮多一步。锁屏时能否使用取决于Siri设置。',
          '**Android侧键与设置：** Galaxy手机可把侧键设为打开应用，例如Tasker快捷方式。选项因机型和系统版本而异。',
          '**Android Tasker快速拼贴：** 将快速拼贴添加到通知阴影以运行语音脚本。从锁屏快速拼贴。',
          '**蓝牙按钮（例如Flic、通用媒体按钮）：** 与iOS或Android配对、配置以触发语音快捷方式/ Tasker任务。真正的免提（办公桌上的按钮、方向盘上、口袋里）。',
          '**CarPlay／Android Auto：** iOS 26.4为[语音对话类应用](https://9to5mac.com/2026/02/18/ios-26-4-adds-support-for-voice-based-ai-apps-to-carplay/)新增了CarPlay类别，开发者需要苹果授权。本页的快捷指令和Termux方案不是CarPlay或Android Auto应用。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '车内可用蓝牙小按钮触发快捷指令或Tasker任务，仅有声音。请停车时设置，并遵守驾驶中使用手机的法规。',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: '隐私：完全离线vs云辅助',
        content:
          '**语音助手"完全离线"仅当麦克风音频、转录和TTS音频都留在设备上且无网络调用。** 标榜“隐私”的应用仍可能把转写内容或遥测数据发送到云端——信任之前，请用飞行模式或网络监控工具验证。',
        items: [
          '**如何验证"完全离线"：** 将手机置于飞行模式并使用助手。如果它以完整质量运行，它完全离线。如果它降级或失败，某个步骤取决于云服务。',
          '**音频采集：** Whisper、WhisperKit和Sherpa-ONNX在设备上转写。录音是否保留或删除取决于外层的应用或脚本。',
          '**LLM推理：** 手机上的本地模型回答时不会把提示词发给服务器。像Siri AI这样同时使用苹果Private Cloud Compute的云辅助功能是另一回事，严格离线方案中不要包含。',
          '**TTS：** Piper和系统TTS完全在设备上。一些"高级"云语音（ElevenLabs、OpenAI TTS）需要将响应文本发送到服务器—避免真正离线。',
          '**混合路径隐私态势：** 在混合模式中，音频保留在手机上（Whisper本地），但文本转录通过您的家庭Wi-Fi发送到您的家庭Ollama服务器。这仅限本地网络，不是云—数据保留在您的网络内。对大多数隐私意识的用户可接受；对最严格的威胁模型不等同于完全设备上。',
          '**应用说明：** whisper.cpp和Argmax的WhisperKit是开源的。Layla称本地聊天和语音在设备上运行，另有单独的云端模式。Private LLM和PocketPal AI在设备上运行模型。请逐一在飞行模式下验证。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '如果离线至关重要（保护信源、医疗、法律），优先使用可检查的开源组件，如Termux中的whisper.cpp和Ollama，并检查网络流量。闭源应用可能在更新中加入云功能。仅在本地运行并不等于履行了职业保密或数据保护义务；本文不构成法律建议。',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '常见错误',
        items: [
          '**什么都用Whisper Tiny。** Tiny快但错误更多（干净音频上WER 7.5%，Small为3.4%），噪声还会加重。日常请用Small。',
          '**等LLM完整回复后才开始TTS。** 这会明显增加等待。应把令牌边生成边送给TTS，第一句完成就开始朗读。',
          '**在高温环境下运行端侧LLM。** 阳光直射或车内高温可能触发降频，使生成变慢、延迟增加。可改用混合方案，或让手机保持凉爽。',
          '**未经验证就相信“隐私”。** 产品页面上的“隐私”和“本地”只是说法，不是证明：本地处理的应用仍可能发送统计数据、下载更新或回退到云端转写。敏感使用前请先在飞行模式下验证。',
          '**在小内存手机上搭建Termux方案。** 语音识别加2.5 GB模型需要同时有数GB空闲内存，Android可能结束进程。6 GB机型请用更小的模型。',
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          'whisper.cpp：[github.com/ggml-org/whisper.cpp](https://github.com/ggml-org/whisper.cpp)（编译步骤与模型大小）。',
          '含WhisperKit的Argmax开源SDK：[github.com/argmaxinc/argmax-oss-swift](https://github.com/argmaxinc/argmax-oss-swift)。',
          'Piper TTS：[github.com/OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl)（当前仓库；旧的rhasspy/piper已归档）。',
          'Whisper模型卡：[huggingface.co/openai/whisper-small](https://huggingface.co/openai/whisper-small)。',
          'Private LLM：[App Store页面](https://apps.apple.com/app/id6448106860)。LLM Farm：[github.com/guinmoon/LLMFarm](https://github.com/guinmoon/LLMFarm)。',
          'Layla：[layla-network.ai](https://www.layla-network.ai/)和[Google Play](https://play.google.com/store/apps/details?id=com.layla)。',
          'Llama 3.3模型大小：[ollama.com/library/llama3.3](https://ollama.com/library/llama3.3)。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '本地语音助手用Whisper好还是Piper好？',
            a: '两者并非竞争关系——它们承担的是相反的任务。Whisper把你的语音转换成文本（语音转文本）；Piper把助手的文本回复转换成语音（文本转语音）。本地语音助手两者都需要，而不是二选一：Whisper负责输入端，Piper（或系统TTS）负责输出端。如果你是在专门比较TTS方案，Piper轻量、完全离线运行，支持30多种语言的语音；iOS/Android内置的系统TTS是另一个本地选项。',
          },
          {
            q: '本地Whisper与云端Whisper的准确度如何？',
            a: 'OpenAI模型卡显示，在干净的LibriSpeech音频上，Whisper Small的词错误率为3.4%，Medium为2.9%。托管服务可以使用更大的模型；现实中的噪声音频会让本地和云端的错误都增加。长篇听写前请用自己的录音测试。',
          },
          {
            q: '本地语音助手能完全取代Siri吗？',
            a: '不能。它可以在小模型能力范围内处理私人问题、草稿和摘要。系统操作、通过Siri控制HomeKit、网页搜索和实时数据需要额外工作。很多人两者并用。',
          },
          {
            q: '支持CarPlay或Android Auto吗？',
            a: '本页的方案不支持。iOS 26.4为语音对话类应用新增了CarPlay类别，但快捷指令或Termux脚本不是这类应用。蓝牙按钮可以以纯语音方式触发你的方案。',
          },
          {
            q: '如何免手动触发？',
            a: 'iPhone：操作按钮（iPhone 15 Pro及更新）或“嘿 Siri，〔快捷指令名称〕”。Android：Tasker快捷磁贴、蓝牙按钮，部分Galaxy可在侧键上放应用快捷方式。这些方案没有常驻唤醒词。',
          },
          {
            q: '它可以处理多语言对话吗？',
            a: '是的，但要注意。Whisper自动检测输入语言并支持99种语言。本地LLM因素：Phi-4 Mini良好的英语和主要欧洲语言合理；Qwen3具有强大的多语言支持，包括中文；Gemma 3支持100+语言。对于TTS，Piper在30多种语言中有语音；系统TTS取决于您安装的OS语言包。对话中期的语言切换在Whisper中起作用，但可能会使LLM混淆。',
          },
          {
            q: '背景噪声会影响本地识别吗？',
            a: '噪声会提高Whisper的错误率，小模型受影响更大。先试Small，内存够再试Medium，麦克风靠近嘴边并使用语音活动检测。',
          },
          {
            q: '我如何与智能家居设备本地集成？',
            a: '通过解析意图的解析器（例如"关闭厨房灯"）管道LLM响应，并直接调用本地智能家居集线器的API—Home Assistant有本地IP的REST API，Apple HomeKit集成通过Shortcuts"控制家庭"操作工作。避免云智能家居集成（Alexa、Google Home），如果您想要完全离线管道。',
          },
          {
            q: '能自定义声音（TTS）吗？',
            a: '能。Piper提供30多种语言的许多可下载语音，中等质量语音约60 MB。iOS可在辅助功能中下载更好的系统语音，Android支持其他TTS引擎。声音克隆需要另外的工具链。',
          },
          {
            q: '续航影响大吗？',
            a: '大。我们估计旗舰手机连续对话每小时25–40%，混合模式约10–15%。偶尔提问耗电很少。',
          },
          {
            q: 'iOS或Android更新会让方案失效吗？',
            a: '核心部分是普通应用，但快捷指令操作可能变化，Android也可能收紧Termux的后台限制。iOS 27或Android 17这类大版本更新后，请重新做一次飞行模式测试。',
          },
          { q: "手机上有比Gemma 3更新的Gemma吗？", a: "有。根据[Google的发布公告](https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/)，Google发布了Gemma 4，其中包含面向手机和其他边缘设备的小型模型E2B和E4B。本页对比的是Gemma 3，PromptQuorum未测试Gemma 4的E2B和E4B。" },
          {
            q: '哪款手机内置保护隐私的离线语音助手功能？',
            a: '近期iPhone可以离线处理计时器、打开应用等基本Siri指令，Android手机可提供设备端语音识别，但两者都不是完整的离线对话。要实现对话，请安装Layla这类本地应用，或在内存足够的手机上搭建上述方案，并在飞行模式下测试。',
          },
          {
            q: 'Whisper是LLM吗？',
            a: '不是。Whisper是语音识别模型：把音频转成文字，不回答问题。在本地语音助手中，它把转写结果交给另一个LLM，例如Ollama或手机应用中的Phi-4 Mini。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[2026年iPhone本地LLM应用推荐](/zh/power-local-llm/best-local-llm-apps-iphone-2026)：适用于iPhone方案的PocketPal AI、Private LLM等应用。',
          '[Android 2026年最佳本地LLM应用](/zh/power-local-llm/best-local-llm-apps-android-2026) —Android路径的基础层应用（Layla、Maid、MLC Chat、Termux + Ollama）。',
          '[最佳移动LLM模型2026年：Phi-4 Mini对Gemma 3对SmolLM](/zh/power-local-llm/mobile-llm-models-phi4-gemma-smollm) —语音堆栈的模型层；基准和质量对延迟权衡。',
          '[如何在平板电脑上运行AI：iPad和Android（2026）](/zh/power-local-llm/run-ai-on-tablet-ipad-android) —想要较大屏幕语音设置的用户的平板电脑等价物。',
          '[2026年最佳本地LLM](/zh/local-llms/best-local-llms-2026) —更广泛的模型权限涵盖所有硬件层，对于在混合设置中选择LLM很有用。',
          '[本地LLM软件目录2026年](/zh/directory) —Whisper.cpp、WhisperKit、Piper TTS和其他语音堆栈组件的目录条目。',
        ],
      },
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-06-12',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/voice-assistant-local-mobile-offline-overview-hero-es.webp',
    title: 'Crea un asistente de voz local en tu teléfono: Whisper + LLM local (sin nube) — 2026',
    seoTitle: 'Asistente de voz local Whisper LLM teléfono 2026',
    intro:
      'Un asistente de voz totalmente sin conexión en iPhone o Android combina tres componentes: Whisper (o el dictado en el dispositivo) para reconocer la voz, un LLM local para la respuesta y Piper o la voz del sistema para hablar. PromptQuorum estima entre 0,8 y 1,5 segundos desde que terminas de hablar hasta el primer sonido en teléfonos de gama alta. Esta guía cubre las vías iPhone (Private LLM + Atajos), Android (Layla o Termux + whisper.cpp) e híbrida (reconocimiento en el teléfono + Ollama en casa), con cifras estimadas de latencia y batería.',
    metaDescription:
      'IA de voz totalmente offline en iPhone y Android en 2026: Whisper STT + LLM local + Piper TTS. Configuración iPhone, Android e híbrida. Latencia y batería.',
    twitterDescription:
      'Crea un asistente de voz que funciona sin conexión: reconocimiento en el dispositivo + LLM local + Piper o voz del sistema. Configuración para iPhone y Android, con latencia y batería estimadas.',
    current_models_mentioned: [
      'Whisper Small',
      'Whisper Medium',
      'WhisperKit',
      'Phi-4 Mini',
      'Gemma 3 4B',
      'Piper TTS',
    ],
    current_hardware_mentioned: [
      'iPhone 17 Pro (A19 Pro)',
      'iPhone 16 Pro (A18 Pro, 8 GB RAM)',
      'Pixel 9 Pro (Tensor G4)',
      'Galaxy S25 Ultra (Snapdragon 8 Elite)',
      'OnePlus 13 (Snapdragon 8 Elite)',
    ],
    audience:
      'Usuarios de teléfonos que valoran la privacidad y quieren un reemplazo de Siri / Google Assistant que funcione completamente en el dispositivo, incluyendo viajeros, periodistas, profesionales de salud y desarrolladores que construyen flujos de trabajo de voz offline.',
    readTime: '13 min de lectura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'local voice assistant',
    targetKeywords: [
      'asistente de voz local teléfono',
      'Whisper offline iPhone',
      'Whisper LLM local Android',
      'reemplazo Siri offline',
      'Piper TTS móvil',
      'WhisperKit iOS',
      'Layla Android voz',
    ],
    leadAnswerBlock:
      '**Un asistente de voz totalmente sin conexión necesita tres componentes: Whisper Small o Medium (o el dictado en el dispositivo) para reconocer la voz, un LLM local de 3B a 4B (Phi-4 Mini o Gemma 3 4B) para la respuesta y Piper TTS o la voz del sistema para el audio.** En iPhone, una vía práctica es un atajo que dicta tu pregunta, la envía a Private LLM y lee la respuesta. En Android, Layla reúne chat local con entrada de voz y lectura en voz alta, o montas la cadena con Termux + whisper.cpp + Ollama. Para un modelo más grande, usa la vía híbrida: el teléfono transcribe y envía el texto a un Mac o PC con Ollama. Los pasos en el dispositivo funcionan sin internet una vez descargados los modelos.',
    quickAnswerTop: {
      es: {
        question: '¿Puedes crear un asistente de voz completamente offline en tu teléfono en 2026?',
        answer:
          'Sí. La cadena es reconocimiento de voz (Whisper), un LLM local de 3B a 4B (Phi-4 Mini o Gemma 3 4B) y Piper TTS o la voz del sistema de iOS o Android. En iPhone, un atajo encadena dictado, Private LLM y lectura en voz alta. En Android, Layla reúne chat local y voz, o montas la cadena en Termux con whisper.cpp y Ollama. PromptQuorum estima entre 0,9 y 1,6 segundos hasta el primer sonido en teléfonos de gama alta. En la vía híbrida, el reconocimiento se queda en el teléfono y solo el texto viaja a un ordenador de casa con un modelo más grande.',
        bullets: [
          'Stack: Whisper (STT) + LLM local de 3B–4B + Piper o TTS del sistema — todo en el dispositivo.',
          'iPhone: Atajos (dictado) + Private LLM + voz del sistema iOS. Latencia estimada ~0,9–1,4 s en 16 Pro.',
          'Android: Layla (todo en uno) o Termux + whisper.cpp + Ollama. Latencia estimada ~1,0–1,6 s en gama alta reciente.',
          'Híbrido: el teléfono transcribe y envía el texto a Ollama en casa, por ejemplo con Llama 3.3 70B.',
          'Batería (1 hora de conversación activa, estimación): ~25–35% en iPhone 16 Pro; ~25–40% en Android de gama alta.',
          'Whisper Small (466 MB) es un tamaño móvil práctico: 3,4% de tasa de error en audio limpio LibriSpeech (ficha del modelo de OpenAI).',
          'Como regla práctica, menos de 2 segundos hasta el primer sonido resulta usable; menos de 1 segundo se siente nativo.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: 'Puntos clave', anchor: '#key-takeaways' },
      { label: 'Datos rápidos', anchor: '#quick-facts' },
      { label: '¿Qué móviles tienen voz sin conexión?', anchor: '#built-in-voice' },
      { label: '¿Qué stack de asistente de voz deberías crear?', anchor: '#which-stack' },
      { label: 'Comparación de stacks de asistente de voz', anchor: '#stack-comparison' },
      { label: 'El stack de tres componentes: STT + LLM + TTS', anchor: '#the-stack' },
      { label: 'Configuración iPhone: Atajos + Private LLM', anchor: '#iphone-setup' },
      { label: 'Configuración en Android: Layla o stack Termux (5–15 min)', anchor: '#android-setup' },
      { label: 'Configuración híbrida: STT en el teléfono + Ollama remoto', anchor: '#hybrid-setup' },
      { label: 'Presupuesto de latencia: dónde van los segundos', anchor: '#latency-budget' },
      { label: 'Precisión y consumo de batería durante 1 hora', anchor: '#accuracy-battery' },
      { label: 'Manos libres: Shortcuts, Tasker, CarPlay, Android Auto', anchor: '#hands-free' },
      { label: 'Privacidad: realmente offline vs asistido por nube', anchor: '#privacy' },
      { label: 'Errores comunes', anchor: '#common-mistakes' },
      { label: 'Fuentes', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lecturas relacionadas', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**El stack completamente offline es Whisper (STT) + LLM local de 3B–4B + Piper o TTS del sistema.** Los tres componentes se ejecutan localmente en el dispositivo una vez instalados; sin llamadas a la nube durante el uso.',
          '**iPhone: Atajos + Private LLM + voz del sistema iOS es una vía corta.** El atajo convierte tu pregunta en texto, Private LLM escribe la respuesta e iOS la lee. Primer sonido estimado en ~0,9–1,4 segundos en iPhone 16 Pro.',
          '**Android: usa Layla o monta la cadena con Termux + whisper.cpp + Ollama.** Layla es más fácil; el montaje en Termux, más flexible. Primer sonido estimado en ~1,0–1,6 segundos en gama alta reciente.',
          '**El modo híbrido (reconocimiento en el teléfono + Ollama remoto) permite un modelo más grande.** El teléfono transcribe localmente y envía solo el texto a un Mac o PC que ejecuta, por ejemplo, Llama 3.3 70B. Necesita tu red doméstica.',
          '**Whisper Small (466 MB) es un tamaño móvil práctico.** En audio limpio LibriSpeech, las fichas de OpenAI indican una tasa de error del 3,4% para Small, 2,9% para Medium (1,5 GB) y 7,5% para Tiny (75 MB). El ruido aumenta los errores.',
          '**El consumo de batería es alto: estimamos 25–35% por hora de conversación activa en gama alta.** En modo híbrido solo el reconocimiento y el audio corren en el teléfono, ~10–15% por hora.',
          '**Sustituye parte de Siri o Google Assistant para quien prefiere el procesamiento local.** Renuncias a la búsqueda web, la domótica en la nube y la mayoría de las acciones del sistema. Ganas un asistente que responde sin conexión ni cuenta.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Datos rápidos',
        items: [
          '**Motor STT:** Whisper.cpp (multiplataforma), WhisperKit (iOS, optimizado para Apple Neural Engine), Sherpa-ONNX (Android, runtime ONNX).',
          '**LLM:** Phi-4 Mini (3,8B) en teléfonos de gama alta; Qwen3 1,7B o SmolLM 2 1,7B en dispositivos más antiguos.',
          '**TTS:** Piper TTS (código abierto, GPL-3.0; una voz de calidad media ocupa unos 60 MB), voz del sistema iOS (AVSpeechSynthesizer), voz del sistema Android.',
          '**Apps para iPhone:** Private LLM (de pago, compatible con Atajos), PocketPal AI (gratis), Whisper Transcription (transcripción de archivos).',
          '**Apps para Android:** Layla (todo en uno), Termux + whisper.cpp + Ollama, apps de demostración de Sherpa-ONNX.',
          '**Objetivo de voz al primer audio:** menos de 2 segundos = "se siente usable"; menos de 1 segundo = "se siente nativo".',
          '**Batería (1 hora activa, estimación de PromptQuorum):** iPhone 16 Pro ~25–35%; Pixel 9 Pro / Galaxy S25 Ultra ~25–40%.',
        ],
      },
      builtInVoice: {
        id: 'built-in-voice',
        title: '¿Qué móviles incluyen funciones de voz sin conexión?',
        content:
          '**Los iPhone y los móviles Android tienen algunas funciones de voz en el dispositivo, pero el asistente integrado no es un interlocutor completo sin conexión.** Para preguntas abiertas sin red, instala una cadena local y pruébala en modo avión.',
        items: [
          '**iPhone, Siri clásico:** desde iOS 15, temporizadores, alarmas, abrir apps, reproducir música y algunos ajustes funcionan sin conexión; mensajes, tiempo y respuestas de la web la necesitan ([MacRumors](https://www.macrumors.com/how-to/use-on-device-siri-iphone-ipad)).',
          '**Siri AI:** se lanzó el 14 de septiembre de 2026 como beta. Apple indica que se ejecuta en el dispositivo y en Private Cloud Compute, y que al principio no está disponible en iPhone en la UE ni en China ([Apple](https://www.apple.com/uk/newsroom/2026/09/siri-ai-a-profoundly-more-capable-and-personal-assistant-is-here/)). No cuentes con él para un uso estrictamente sin conexión.',
          '**Android:** las apps pueden usar el reconocimiento de voz en el dispositivo del sistema cuando el teléfono lo ofrece ([referencia de Android](https://developer.android.com/reference/android/speech/SpeechRecognizer)). Google AI Edge Gallery añadió reconocimiento y síntesis de voz en el dispositivo ([Google](https://developers.googleblog.com/en/on-device-speech-recognition-and-text-to-speech-in-google-ai-edge-gallery/)).',
          '**Samsung Galaxy:** Samsung indica que las funciones de IA en el dispositivo funcionan en el teléfono y las de la nube necesitan conexión ([Samsung](https://www.samsung.com/ae/support/mobile-devices/how-to-distinguish-between-on-device-functions-and-cloud-based-functions-among-new-ai-features/)).',
        ],
      },
      whichStack: {
        id: 'which-stack',
        title: '¿Qué stack de asistente de voz deberías crear?',
        image: '/images/voice-assistant-local-mobile-offline-decision-tree-en.svg',
        imageCaption:
          'Árbol de decisión: todo en el dispositivo (iPhone Atajos + Private LLM, o Android Layla / Termux) para la privacidad, híbrido (reconocimiento en el teléfono + Ollama 70B en casa) o asistente en la nube para modelos mayores y datos en directo. Latencia y batería son estimaciones.',
        content:
          '**En un teléfono de gama alta, lo habitual es empezar por la vía en el dispositivo.** Funciona sin conexión y mantiene audio y texto en el teléfono; estimamos menos de 1,5 segundos hasta el primer sonido. Elige el híbrido si necesitas un modelo de clase 70B y aceptas depender de tu red doméstica.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Un asistente de voz sin conexión combina reconocimiento de voz (Whisper), un LLM local de 3B a 4B (Phi-4 Mini o Gemma 3 4B) y Piper o la voz del sistema; primer sonido estimado en 0,9–1,6 segundos en gama alta.',
          },
          {
            type: 'plain-terms',
            text: 'Un asistente de voz hace tres cosas: convertir tu voz en texto, generar una respuesta y decirla. Las tres pueden ejecutarse en el teléfono sin internet. Estimamos el ciclo en torno a 1 segundo en un teléfono de gama alta reciente.',
          },
        ],
        decisionBlock: {
          title: 'Decisión: ¿qué stack de asistente de voz?',
          localIf: [
            'Quieres privacidad total y funcionamiento offline → completamente en el dispositivo (camino iPhone o Android)',
            'Viajas con frecuencia y quieres voz en aviones / zonas sin cobertura → completamente en el dispositivo',
            'Eres periodista, profesional de salud o abogado → completamente en el dispositivo para confidencialidad de fuentes / pacientes / clientes',
            'Eres desarrollador creando un prototipo de flujo de trabajo de voz offline → completamente en el dispositivo',
          ],
          cloudIf: [
            'Necesitas calidad de modelo 70B+ (razonamiento complejo) → camino híbrido (STT en el teléfono + Ollama remoto en casa)',
            'Necesitas búsqueda web en tiempo real o datos en vivo → asistente en la nube (no hay equivalente local en 2026)',
            'Necesitas integración profunda con nubes propietarias (Google Calendar, iCloud, etc.) → sigue usando Siri / Google Assistant para esas tareas',
          ],
          quick: [
            'Vía corta en iPhone: Atajos + Private LLM + voz iOS',
            'Camino más sencillo en Android: Layla (stack integrado)',
            'Mejor calidad: híbrido (STT en el teléfono + Ollama en casa 70B)',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: 'Empieza con el camino completamente en el dispositivo aunque eventualmente quieras el enfoque híbrido. La configuración en el dispositivo te enseña las partes móviles (STT, LLM, TTS) y funciona sin dependencia de un servidor en casa. Una vez que esté funcionando, cambiar la llamada al LLM de local a una URL remota de Ollama es un cambio de una línea.',
          },
        ],
      },
      stackComparison: {
        id: 'stack-comparison',
        title: 'Comparación de stacks de asistente de voz',
        content:
          '**Tres cadenas con prioridades distintas: una sola app (Layla), herramientas de Apple (Atajos + Private LLM) o tamaño del modelo (híbrido).** Las tres mantienen el reconocimiento y la voz en el teléfono; el híbrido solo traslada el LLM a un ordenador de casa.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'En iPhone, Atajos + Private LLM + voz iOS; en Android, Layla en una sola app; para un modelo más grande, híbrido (reconocimiento en el teléfono + Ollama en casa).',
          },
          {
            type: 'plain-terms',
            text: 'Los números de latencia a continuación son voz al primer audio — el tiempo desde que dejas de hablar hasta que el asistente comienza a responder. Menos de 2 segundos se siente usable; menos de 1 segundo se siente nativo. La batería es el porcentaje consumido en 1 hora de conversación activa bidireccional.',
          },
        ],
        columns: ['Stack', 'Latencia (voz → primer audio)', 'Batería (1 h activa)', 'Ideal para'],
        rows: [
          { 'Stack': 'iPhone (Atajos + Private LLM)', 'Latencia (voz → primer audio)': '~0,9–1,4 s (estimado, 16 Pro)', 'Batería (1 h activa)': '~25–35% (estimado)', 'Ideal para': 'Usuarios de iOS, herramientas nativas' },
          { 'Stack': 'Android (Layla, todo en uno)', 'Latencia (voz → primer audio)': '~1,0–1,6 s (estimado)', 'Batería (1 h activa)': '~25–40% (estimado)', 'Ideal para': 'Android con una sola app' },
          { 'Stack': 'Android (Termux + whisper.cpp + Ollama)', 'Latencia (voz → primer audio)': '~1,2–2,0 s (estimado)', 'Batería (1 h activa)': '~30–40% (estimado)', 'Ideal para': 'Control total' },
          { 'Stack': 'Híbrido (teléfono + Ollama 70B)', 'Latencia (voz → primer audio)': '~1,5–2,5 s (estimado, Wi-Fi)', 'Batería (1 h activa)': '~10–15% (estimado)', 'Ideal para': 'Modelos grandes en red local' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'El primer token del LLM suele dominar la latencia, no Whisper ni el TTS. Un modelo más pequeño (Qwen3 1.7B en vez de Phi-4 Mini) lo baja, según nuestra estimación, de ~600 ms a ~250 ms. A cambio, las respuestas son más cortas y menos detalladas.',
          },
        ],
      },
      theStack: {
        id: 'the-stack',
        title: 'El stack de tres componentes: STT + LLM + TTS',
        content:
          '**Voz a texto, el LLM y texto a voz son tres componentes independientes que puedes cambiar individualmente.** Optimizar cualquiera de ellos (Whisper más pequeño, LLM más rápido, TTS con menor latencia) reduce la latencia total.',
        items: [
          '**STT: Whisper.cpp / WhisperKit / Sherpa-ONNX.** Whisper Small (466 MB) es un tamaño móvil práctico; la ficha de OpenAI indica un 3,4% de tasa de error (WER) en audio limpio LibriSpeech. Medium (1,5 GB) llega al 2,9% pero es más lento. Tiny (75 MB, 7,5%) es rápido pero rinde peor con ruido. WhisperKit ejecuta Whisper en hardware de Apple.',
          '**LLM: Phi-4 Mini, Gemma 3 4B, Llama 3.2 3B.** Phi-4 Mini (3.8B, unos 2,5 GB en Q4_K_M) es una elección habitual en gama alta. Estimamos ~400–800 ms hasta el primer token con un prompt corto en iPhone 16 Pro. En equipos antiguos, Qwen3 1.7B es más rápido, con respuestas más cortas y simples.',
          '**TTS: Piper o voz del sistema.** [Piper](https://github.com/OHF-Voice/piper1-gpl) es de código abierto y ofrece voces en más de 30 idiomas; los paquetes oficiales cubren Linux, macOS y Windows, y Sherpa-ONNX puede ejecutar voces de Piper en teléfonos. La voz del sistema (AVSpeechSynthesizer en iOS, TextToSpeech en Android) no requiere instalar nada.',
          '**Detección de actividad de voz (VAD).** La mayoría de las apps usan Silero VAD o webrtcvad para detectar cuándo dejas de hablar. Una ventana de silencio de 200–500 ms es el umbral típico de fin de emisión. Demasiado corto → te corta a mitad de frase; demasiado largo → añade latencia. 300 ms es un valor predeterminado razonable.',
          '**El pipeline completo:** captura del micrófono → VAD detecta el fin del habla → Whisper transcribe → el LLM genera la respuesta → el TTS habla. Pasar los tokens al TTS a medida que llegan permite empezar a hablar antes de que termine la respuesta; esperar la respuesta completa añade una demora notable.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Si tu cadena va lenta, mide cada paso: (micrófono → fin de STT), (fin de STT → primer token), (primer token → primer audio TTS). Suele dominar un paso. En la estimación de esta página, el más largo es el tiempo hasta el primer token del LLM (~400–800 ms). Un LLM más pequeño reduce la latencia percibida.',
          },
        ],
      },
      iphoneSetup: {
        id: 'iphone-setup',
        title: 'Configuración iPhone: Atajos + Private LLM',
        content:
          '**Una vía corta sin conexión en iPhone es un solo atajo: dictar la pregunta, enviarla a Private LLM y leer la respuesta.** Private LLM menciona compatibilidad con Siri y Atajos en su ficha de App Store y cuesta 5,99 € en pago único (precio a 12 de diciembre de 2026). PromptQuorum no ha probado esta cadena de atajo exacta.',
        numberedItems: [
          'Instala [Private LLM](https://apps.apple.com/es/app/id6448106860) desde App Store (5,99 €, pago único) y descarga un modelo adecuado para tu iPhone, por ejemplo basado en Phi-4 o Qwen 3.',
          'Para reconocer la voz, usa la acción "Dictar texto" de Atajos o una app Whisper. Los desarrolladores pueden partir de [WhisperKit, ahora parte del SDK de código abierto de Argmax](https://github.com/argmaxinc/argmax-oss-swift).',
          'Crea un atajo con tres acciones: (1) Dictar texto, (2) la acción de Private LLM con el texto dictado como prompt, (3) Leer texto con la respuesta.',
          'Asigna el atajo al botón de acción (iPhone 15 Pro y posteriores), a un widget de pantalla bloqueada o lánzalo por su nombre con Siri.',
          'Activa el modo avión y ejecútalo una vez. Si el dictado falla sin conexión, quizá tu idioma o dispositivo no tenga dictado local; usa una app Whisper para ese paso.',
          'Nota: [LLM Farm](https://github.com/guinmoon/LLMFarm), una alternativa de código abierto, indica en GitHub que no está disponible temporalmente en App Store ni TestFlight.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'No todas las apps de chat ofrecen una acción de Atajos. PocketPal AI es una opción gratuita para chat escrito sin conexión; comprueba las funciones actuales antes de construir el atajo sobre una app.',
          },
        ],
      },
      androidSetup: {
        id: 'android-setup',
        title: 'Configuración en Android: Layla o stack Termux (5–15 min)',
        content:
          '**Dos vías en Android: Layla (una app) o Termux + whisper.cpp + Ollama (manual, más control).** Ambas funcionan sin conexión una vez descargados los modelos.',
        items: [
          '**Vía A: Layla.** Instala [Layla](https://play.google.com/store/apps/details?id=com.layla&hl=es), descarga un modelo y usa pulsar para hablar con respuestas habladas; según el desarrollador, [ambas funciones se ejecutan en el dispositivo](https://blog.layla-network.ai/post/layla-chat-screen-explained). No indica qué motor de reconocimiento usa. La ficha de Play pide un teléfono de gama alta con 8 GB de RAM o más.',
          '**Camino B — Stack Termux (15 min):**',
          'Instala Termux desde F-Droid o GitHub (el proyecto Termux considera experimental la versión de Google Play).',
          'En Termux: `pkg update && pkg install git cmake clang ffmpeg termux-api` (instala también la app Termux:API para el micrófono).',
          'Compila whisper.cpp: `git clone https://github.com/ggml-org/whisper.cpp && cd whisper.cpp && cmake -B build && cmake --build build -j --config Release`, luego `sh ./models/download-ggml-model.sh small`. El ejecutable es `build/bin/whisper-cli`.',
          'Instala Ollama desde el repositorio de Termux: `pkg install ollama`. Ejecuta `ollama serve` y, en una segunda sesión, `ollama pull phi4-mini`.',
          'Salida de voz: `termux-tts-speak` usa la voz del sistema Android. `pip install piper-tts` no trae paquete precompilado para Android y puede fallar al compilar en Termux.',
          'Une los pasos con un pequeño script: graba con `termux-microphone-record`, convierte a WAV de 16 kHz con ffmpeg, ejecuta `whisper-cli`, envía el texto a Ollama en localhost:11434 y lee la respuesta. Tasker o Termux:Widget pueden lanzar el script.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Para la vía B, crea con Termux:Widget un acceso en la pantalla de inicio que ejecute el script. También sirven un botón Bluetooth o un ajuste rápido de Tasker.',
          },
        ],
      },
      hybridSetup: {
        id: 'hybrid-setup',
        title: 'Configuración híbrida: STT en el teléfono + Ollama remoto',
        content:
          '**El stack híbrido solo mueve la llamada al LLM a un ordenador en casa, manteniendo STT y TTS en el dispositivo.** Esto da acceso a modelos de clase 70B (Llama 3.3 70B, Qwen2.5-Coder 32B) mientras se preserva la privacidad del audio (que nunca sale del teléfono — solo la transcripción de texto se envía por tu Wi-Fi doméstico).',
        numberedItems: [
          'En el ordenador de casa, instala Ollama y ejecuta `ollama pull llama3.3:70b`. La descarga ocupa 43 GB y no cabe en una sola GPU de 24 GB: calcula unos 48 GB de memoria GPU o un Mac con 64 GB de memoria unificada. Con 24 GB, elige un modelo menor como `qwen3:32b`.',
          'Abre Ollama a tu red local con `OLLAMA_HOST=0.0.0.0:11434 ollama serve` y anota la IP local (por ejemplo 192.168.1.20). Ollama no tiene contraseña: hazlo solo en una red de confianza y nunca abras el puerto a internet.',
          'En el teléfono, configura tu pipeline de asistente de voz (Atajo de iOS o Tasker de Android) para enviar la transcripción de Whisper mediante HTTP POST a `[192.168.1.20:11434/api/generate](http://192.168.1.20:11434/api/generate)` en lugar de la llamada al LLM local.',
          'El TTS sigue ejecutándose en el teléfono (Piper o voz del sistema) usando el texto de respuesta del ordenador de casa.',
          'Resultado: el reconocimiento corre en el teléfono, el ordenador escribe la respuesta y el teléfono la lee. Estimamos ~1,5–2,5 segundos en total; el hardware y la red lo cambian.',
        ],
        promptExamples: [
          {
            label: 'Atajo de iOS: asistente de voz híbrido (activación con el Botón de acción)',
            text: '1. Dictar texto → salida: transcripción.\n2. Obtener contenido de URL → URL: [192.168.1.20:11434/api/generate](http://192.168.1.20:11434/api/generate), método: POST, cuerpo JSON: {"model":"llama3.3:70b","prompt":"[transcripción]","stream":false} → salida: respuesta.\n3. Extraer el campo "response".\n4. Leer texto → voz del sistema iOS.\nAsigna al botón de acción.',
          },
          {
            label: 'Tasker: asistente de voz híbrido en Android',
            text: '1. Variable: %TRANSCRIPT = (salida de whisper-cli sobre el audio grabado).\n2. HTTP Request: URL [192.168.1.20:11434/api/generate](http://192.168.1.20:11434/api/generate), método POST, cuerpo {"model":"llama3.3:70b","prompt":"%TRANSCRIPT","stream":false}.\n3. Variable: %REPLY = (campo "response" del JSON).\n4. Say: %REPLY (voz del sistema Android).\nSe activa con ajuste rápido o botón Bluetooth.',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Para reducir la latencia en modo híbrido, activa el streaming de Ollama (`"stream":true`) y pasa los tokens al TTS según llegan, sin esperar la respuesta completa. Atajos de iOS no hace streaming de forma nativa, pero sí un pequeño plugin de Tasker o una app propia. El primer sonido puede llegar antes, aunque el tiempo total sea el mismo.',
          },
        ],
      },
      latencyBudget: {
        id: 'latency-budget',
        title: 'Presupuesto de latencia: dónde van los segundos',
        image: '/images/voice-assistant-local-mobile-offline-latency-budget-en.svg',
        imageCaption:
          'Presupuesto de latencia estimado en iPhone 16 Pro: detección de fin de frase 250 ms, reconocimiento 200 ms, primer token del LLM 700 ms (la parte mayor), primer audio 150 ms; total de unos 1,3 segundos.',
        content:
          '**En teléfonos de gama alta, la espera del primer token del LLM es la mayor parte del retraso, cerca de la mitad según nuestra estimación.** Las cifras siguientes son estimaciones de PromptQuorum, no mediciones.',
        columns: ['Paso', 'Tiempo (iPhone 16 Pro)', 'Notas'],
        rows: [
          { 'Paso': 'Detección de fin de emisión VAD', 'Tiempo (iPhone 16 Pro)': '~200–500 ms', 'Notas': 'Ajustable; 300 ms por defecto. Cuenta en la latencia percibida.' },
          { 'Paso': 'Whisper Small STT (emisión de 5 seg)', 'Tiempo (iPhone 16 Pro)': '~150–300 ms', 'Notas': 'WhisperKit usa el Apple Neural Engine; la velocidad depende del modelo y del teléfono.' },
          { 'Paso': 'Tiempo hasta primer token del LLM (Phi-4 Mini)', 'Tiempo (iPhone 16 Pro)': '~400–800 ms', 'Notas': 'Mayor contribuyente. Modelo más pequeño = más rápido.' },
          { 'Paso': 'Primer audio del TTS (Piper o sistema)', 'Tiempo (iPhone 16 Pro)': '~100–200 ms', 'Notas': 'Depende de la voz; prueba ambas.' },
          { 'Paso': 'Total voz al primer audio', 'Tiempo (iPhone 16 Pro)': '~0,9–1,4 seg', 'Notas': 'Menos de 2 seg = "se siente usable"; menos de 1 seg = "se siente nativo".' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Para bajar de 1 segundo, combina Whisper Tiny, Qwen3 1.7B y la voz del sistema; estimamos ~600–800 ms en iPhone 16 Pro. A cambio, respuestas más flojas y más errores de transcripción con ruido.',
          },
        ],
      },
      accuracyBattery: {
        id: 'accuracy-battery',
        title: 'Precisión y consumo de batería durante 1 hora',
        content:
          '**Las fichas de OpenAI indican, en audio limpio LibriSpeech, una tasa de error del 3,4% para Whisper Small y del 2,9% para Medium.** El consumo en 1 hora de conversación activa se estima en ~25–35% (iPhone 16 Pro) y ~25–40% (Android de gama alta).',
        items: [
          '**Tasa de error de Whisper en LibriSpeech limpio (menos es mejor):** Tiny 7,5%, Small 3,4%, Medium 2,9% (fichas [Tiny](https://huggingface.co/openai/whisper-tiny), [Small](https://huggingface.co/openai/whisper-small), [Medium](https://huggingface.co/openai/whisper-medium)). PromptQuorum no ha medido audio con ruido; cuenta con más errores.',
          '**Nube o local:** los servicios alojados pueden ejecutar modelos mayores que un teléfono y sus condiciones de medida difieren. Compara con tus propias grabaciones.',
          '**Batería (1 hora de conversación activa, pantalla encendida, estimación de PromptQuorum):** iPhone 16 Pro ~25–35%; iPhone 17 Pro ~22–30%; Pixel 9 Pro ~30–40%; Galaxy S25 Ultra ~28–38%. Híbrido ~10–15%.',
          '**Calor:** las sesiones largas con el LLM calientan el teléfono y la limitación térmica ralentiza las respuestas. Cuándo empieza depende del equipo, la funda y la temperatura.',
          '**Para sesiones largas:** carga el teléfono, apóyalo en una superficie dura o pasa al modo híbrido.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Cuenta con recargar en sesiones largas: estimamos hasta un 40% de batería por una hora de voz totalmente local. El modo híbrido descarga al teléfono.',
          },
        ],
      },
      handsFree: {
        id: 'hands-free',
        title: 'Manos libres: Shortcuts, Tasker, CarPlay, Android Auto',
        content:
          '**La activación manos libres depende del mecanismo de activación, no del stack de voz.** iOS usa Atajos con el Botón de acción o "Oye Siri, ejecuta [atajo]"; Android usa Tasker con la tecla lateral, un mosaico rápido o botones Bluetooth.',
        items: [
          '**Botón de acción del iPhone (iPhone 15 Pro y posteriores):** asígnale el Atajo de voz y mantenlo pulsado para ejecutarlo. Así no tienes que despertar a Siri.',
          '**iPhone "Oye Siri, ejecuta [nombre del atajo]":** primero arranca Siri y luego el Atajo, un paso más que con el Botón de acción. Que funcione con el teléfono bloqueado depende de tus ajustes de Siri.',
          '**Botón lateral de Android y ajustes:** en los Galaxy puedes configurar el botón lateral para abrir una app, por ejemplo un acceso de Tasker. Las opciones varían según modelo y versión.',
          '**Mosaico rápido de Tasker en Android:** añade un mosaico rápido al panel de notificaciones que ejecute el script de voz. Activación con dos deslizamientos desde la pantalla de bloqueo.',
          '**Botones Bluetooth (por ejemplo, Flic, botones multimedia genéricos):** empareja con iOS o Android, configura para activar el Atajo de voz / tarea de Tasker. Verdaderamente manos libres (botón en un escritorio, en el volante, en un bolsillo).',
          '**CarPlay / Android Auto:** iOS 26.4 añadió una categoría de CarPlay para [apps de conversación por voz](https://9to5mac.com/2026/02/18/ios-26-4-adds-support-for-voice-based-ai-apps-to-carplay/); los desarrolladores necesitan la autorización de Apple. Los montajes con Atajos y Termux de esta página no son apps de CarPlay ni de Android Auto.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'En el coche, un botón Bluetooth puede lanzar el atajo o la tarea de Tasker, solo con audio. Configúralo parado y cumple las normas sobre el uso del móvil al volante.',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad: realmente offline vs asistido por nube',
        content:
          '**Un asistente de voz es "realmente offline" solo si el audio del micrófono, las transcripciones y el audio del TTS permanecen en el dispositivo sin ninguna llamada de red.** Una app anunciada como "privada" puede seguir enviando transcripciones o telemetría a la nube: compruébalo con el modo avión o un monitor de red antes de confiar.',
        items: [
          '**Cómo verificar "realmente offline":** pon el teléfono en modo avión y usa el asistente. Si funciona con plena calidad, es realmente offline. Si degrada o falla, algún paso depende de un servicio en la nube.',
          '**Captura de audio:** Whisper, WhisperKit y Sherpa-ONNX transcriben en el dispositivo. Que las grabaciones se guarden o borren depende de la app o el script que las rodea.',
          '**Inferencia del LLM:** un modelo local responde en el teléfono sin enviar el prompt a un servidor. Las funciones apoyadas en la nube, como Siri AI, que también usa Private Cloud Compute de Apple, son otro caso; déjalas fuera de un montaje estrictamente sin conexión.',
          '**TTS:** Piper y el TTS del sistema son completamente en el dispositivo. Algunas voces "premium" en la nube (ElevenLabs, OpenAI TTS) requieren enviar el texto de respuesta a un servidor — evítalas para uso verdaderamente offline.',
          '**Postura de privacidad del camino híbrido:** en modo híbrido, el audio permanece en el teléfono (Whisper local), pero la transcripción de texto se envía a tu servidor Ollama en casa por tu Wi-Fi doméstico. Esto es solo red local, no nube — los datos permanecen dentro de tu red. Aceptable para la mayoría de usuarios conscientes de la privacidad; no equivalente a completamente en el dispositivo para los modelos de amenaza más estrictos.',
          '**Sobre las apps:** whisper.cpp y WhisperKit de Argmax son de código abierto. Layla indica que el chat local y la voz se ejecutan en el dispositivo y ofrece un modo en la nube aparte. Private LLM y PocketPal AI ejecutan los modelos en el dispositivo. Verifica cada una en modo avión.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Si funcionar sin conexión es crítico (protección de fuentes, salud, derecho), prefiere piezas de código abierto que puedas inspeccionar, como whisper.cpp y Ollama en Termux, y revisa el tráfico de red. Las apps cerradas pueden añadir funciones en la nube con actualizaciones. Ejecutarlo en local no basta por sí solo para cumplir el secreto profesional ni las obligaciones de protección de datos; esto no es asesoramiento legal.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Errores comunes',
        items: [
          '**Usar Whisper Tiny para todo.** Tiny es rápido pero comete más errores (7,5% frente a 3,4% de WER de Small en audio limpio), y el ruido suma. Usa Small a diario.',
          '**Esperar la respuesta completa del LLM antes de empezar el TTS.** Añade una demora notable. Pasa los tokens al TTS según llegan y reproduce tras la primera frase, no tras toda la respuesta.',
          '**Ejecutar un LLM en el teléfono con mucho calor.** El sol directo o un coche caliente pueden activar la limitación térmica, que ralentiza la generación y añade latencia. Usa el modo híbrido o mantén el teléfono fresco.',
          '**Fiarse de "privado" sin comprobarlo.** "Privado" y "local" en la página de un producto son afirmaciones, no pruebas: una app que procesa en local puede enviar analíticas, descargar actualizaciones o recurrir a transcripción en la nube. Compruébalo en modo avión antes de un uso sensible.',
          '**Montar la cadena de Termux en un teléfono con poca RAM.** El reconocimiento y un modelo de 2,5 GB necesitan varios GB libres a la vez; Android puede cerrar el proceso. Con 6 GB, usa un modelo menor.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          'whisper.cpp: [github.com/ggml-org/whisper.cpp](https://github.com/ggml-org/whisper.cpp) (compilación y tamaños de modelos).',
          'SDK de código abierto de Argmax con WhisperKit: [github.com/argmaxinc/argmax-oss-swift](https://github.com/argmaxinc/argmax-oss-swift).',
          'Piper TTS: [github.com/OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl) (repositorio actual; el antiguo rhasspy/piper está archivado).',
          'Fichas de modelos Whisper: [huggingface.co/openai/whisper-small](https://huggingface.co/openai/whisper-small).',
          'Private LLM: [ficha de App Store](https://apps.apple.com/es/app/id6448106860). LLM Farm: [github.com/guinmoon/LLMFarm](https://github.com/guinmoon/LLMFarm).',
          'Layla: [layla-network.ai](https://www.layla-network.ai/) y [Google Play](https://play.google.com/store/apps/details?id=com.layla&hl=es).',
          'Tamaños de Llama 3.3: [ollama.com/library/llama3.3](https://ollama.com/library/llama3.3).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Qué es mejor para un asistente de voz local, Whisper o Piper?',
            a: 'No son competidores: hacen tareas opuestas. Whisper convierte tu voz en texto (reconocimiento de voz); Piper convierte la respuesta en texto del asistente en voz (síntesis de voz). Un asistente de voz local necesita ambos, no uno en lugar del otro: Whisper se encarga de la entrada, Piper (o el TTS del sistema) se encarga de la salida. Si estás comparando opciones de TTS específicamente, Piper es ligero, funciona completamente sin conexión y tiene voces en más de 30 idiomas; el TTS del sistema integrado en iOS/Android es la otra opción local.',
          },
          {
            q: '¿Qué precisión tiene Whisper local frente a Whisper en la nube?',
            a: 'Las fichas de OpenAI indican una tasa de error del 3,4% para Whisper Small y del 2,9% para Medium en audio limpio LibriSpeech. Los servicios alojados pueden usar modelos mayores, y el audio real con ruido sube los errores tanto en local como en la nube. Prueba con tus grabaciones antes de dictar textos largos.',
          },
          {
            q: '¿Puede un asistente de voz local reemplazar a Siri?',
            a: 'No. Puede resolver preguntas privadas, borradores y resúmenes dentro de los límites de un modelo pequeño. Las acciones del sistema, HomeKit a través de Siri, la búsqueda web y los datos en directo no quedan cubiertos sin trabajo extra. Mucha gente mantiene ambos.',
          },
          {
            q: '¿Funciona con CarPlay o Android Auto?',
            a: 'No con los montajes de esta página. iOS 26.4 añadió una categoría de CarPlay para apps de conversación por voz, pero un atajo o un script de Termux no es una de ellas. Un botón Bluetooth puede activar tu montaje solo con audio.',
          },
          {
            q: '¿Cómo lo activo con manos libres?',
            a: 'iPhone: botón de acción (iPhone 15 Pro y posteriores) o "Oye Siri, [nombre del atajo]". Android: ajuste rápido de Tasker, botón Bluetooth o, en algunos Galaxy, un acceso en el botón lateral. Estos montajes no tienen palabra de activación siempre a la escucha.',
          },
          {
            q: '¿Puede manejar conversaciones en varios idiomas?',
            a: 'Sí, pero con matices. Whisper detecta automáticamente el idioma de entrada y soporta 99 idiomas. Los LLM locales varían: Phi-4 Mini maneja bien el inglés y razonablemente los principales idiomas europeos; Qwen3 tiene fuerte soporte multilingüe incluyendo el chino; Gemma 3 soporta más de 100 idiomas. Para TTS, Piper tiene voces en más de 30 idiomas; el TTS del sistema depende de los paquetes de idioma del sistema operativo que tengas instalados. El cambio de idioma en mitad de la conversación funciona en Whisper pero puede confundir al LLM.',
          },
          {
            q: '¿El ruido de fondo estropea el reconocimiento local?',
            a: 'El ruido sube la tasa de error de Whisper, sobre todo con los modelos más pequeños. Prueba primero Small y luego Medium si tienes memoria, acerca el micrófono y usa detección de voz.',
          },
          {
            q: '¿Cómo integro con dispositivos del hogar inteligente de forma local?',
            a: 'Pasa la respuesta del LLM por un analizador que detecte intenciones (por ejemplo, "apagar las luces de la cocina") y llama directamente a la API de tu hub de hogar inteligente local — Home Assistant tiene una API REST en tu IP local, y la integración con Apple HomeKit funciona mediante las acciones "Controlar el hogar" de los Atajos. Evita las integraciones de hogar inteligente en la nube (Alexa, Google Home) si quieres un pipeline completamente offline.',
          },
          {
            q: '¿Puedo personalizar la voz (TTS)?',
            a: 'Sí. Piper ofrece muchas voces descargables en más de 30 idiomas; una voz de calidad media ocupa unos 60 MB. iOS permite descargar voces del sistema de más calidad en Accesibilidad y Android admite otros motores TTS. Clonar voces requiere otra cadena de herramientas.',
          },
          {
            q: '¿Se resiente mucho la batería?',
            a: 'Sí. Estimamos 25–40% por hora de conversación activa en gama alta y ~10–15% en modo híbrido. Las preguntas ocasionales cuestan poco.',
          },
          {
            q: '¿Una actualización de iOS o Android romperá el montaje?',
            a: 'Las piezas principales son apps normales, pero las acciones de Atajos pueden cambiar y Android puede endurecer los límites en segundo plano para Termux. Tras una actualización grande como iOS 27 o Android 17, repite la prueba en modo avión.',
          },
          { q: "¿Hay un Gemma más reciente que Gemma 3 para teléfonos?", a: "Sí. Según [el anuncio de Google](https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/), Google lanzó Gemma 4, que incluye los modelos pequeños E2B y E4B diseñados para teléfonos y otros dispositivos de borde. Esta página compara Gemma 3, y PromptQuorum no ha probado Gemma 4 E2B ni E4B." },
          {
            q: '¿Qué smartphone incluye funciones de asistente de voz sin conexión para la privacidad?',
            a: 'Los iPhone recientes resuelven sin conexión órdenes básicas de Siri, como temporizadores y abrir apps, y los móviles Android pueden ofrecer reconocimiento de voz en el dispositivo. Ninguno es una conversación completa sin conexión. Para eso, añade una app local como Layla o monta la cadena anterior en un móvil con memoria suficiente y pruébala en modo avión.',
          },
          {
            q: '¿Es Whisper un LLM?',
            a: 'No. Whisper es un modelo de reconocimiento de voz: convierte audio en texto y no responde preguntas. En un asistente de voz local entrega la transcripción a un LLM aparte, por ejemplo Phi-4 Mini en Ollama o en una app del móvil.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Best Local LLM Apps para iPhone 2026](/es/power-local-llm/best-local-llm-apps-iphone-2026): apps como PocketPal AI y Private LLM para la vía iPhone.',
          '[Mejores apps de LLM local para Android en 2026](/es/power-local-llm/best-local-llm-apps-android-2026) — apps de la capa base (Layla, Maid, MLC Chat, Termux + Ollama) para el camino en Android.',
          '[Mejores modelos LLM para móvil en 2026: Phi-4 Mini vs Gemma 3 vs SmolLM](/es/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — capa de modelo del stack de voz; benchmarks y compromisos de calidad vs latencia.',
          '[Cómo ejecutar IA en una tablet: iPad y Android (2026)](/es/power-local-llm/run-ai-on-tablet-ipad-android) — equivalente en tablet para usuarios que quieren una configuración de voz con pantalla más grande.',
          '[Mejores LLM locales en 2026](/es/local-llms/best-local-llms-2026) — autoridad de modelos más amplia que cubre todos los niveles de hardware, útil para elegir el LLM en la configuración híbrida.',
          '[Directorio de software LLM local 2026](/es/directory) — entradas del directorio para Whisper.cpp, WhisperKit, Piper TTS y otros componentes del stack de voz.',
        ],
      },
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-06-12',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/voice-assistant-local-mobile-offline-overview-hero-ko.webp',
    title: '전화기에서 로컬 음성 비서 만들기: Whisper + 로컬 LLM (클라우드 없음) — 2026',
    seoTitle: '로컬 음성 비서 Whisper LLM 전화기 2026',
    intro:
      'iPhone이나 Android에서 완전히 오프라인으로 동작하는 음성 비서는 세 가지로 구성됩니다. 음성 인식용 Whisper(또는 기기 내 받아쓰기), 답변을 만드는 로컬 LLM, 그리고 읽어 주는 Piper 또는 시스템 음성입니다. PromptQuorum은 플래그십 휴대폰에서 말이 끝난 뒤 첫 소리까지 0.8–1.5초로 추정합니다. 이 가이드는 iPhone(Private LLM + 단축어), Android(Layla 또는 Termux + whisper.cpp), 하이브리드(휴대폰 인식 + 집의 Ollama) 구성을 지연과 배터리 추정치와 함께 설명합니다.',
    metaDescription:
      '2026년 iPhone 및 Android에서 완전히 오프라인 AI 음성: Whisper STT + 로컬 LLM + Piper TTS. iPhone, Android, 하이브리드 설정. 지연 및 배터리.',
    twitterDescription:
      '오프라인에서 동작하는 음성 비서 만들기: 기기 내 음성 인식 + 로컬 LLM + Piper 또는 시스템 음성. iPhone과 Android 설정, 지연과 배터리 추정치를 담았습니다.',
    current_models_mentioned: [
      'Whisper Small',
      'Whisper Medium',
      'WhisperKit',
      'Phi-4 Mini',
      'Gemma 3 4B',
      'Piper TTS',
    ],
    current_hardware_mentioned: [
      'iPhone 17 Pro (A19 Pro)',
      'iPhone 16 Pro (A18 Pro, 8 GB RAM)',
      'Pixel 9 Pro (Tensor G4)',
      'Galaxy S25 Ultra (Snapdragon 8 Elite)',
      'OnePlus 13 (Snapdragon 8 Elite)',
    ],
    audience:
      '완전히 기기 내에서 작동하는 Siri / Google Assistant 대체품을 원하는 개인 정보 보호를 중시하는 전화기 사용자로, 오프라인 음성 워크플로우를 구축하는 여행자, 기자, 의료 전문가, 개발자 포함.',
    readTime: '13분 분량',
    educationalLevel: 'Intermediate',
    primaryTerm: '로컬 음성 비서',
    targetKeywords: [
      '로컬 음성 비서 전화기',
      'Whisper 오프라인 iPhone',
      'Whisper LLM 로컬 Android',
      'Siri 오프라인 대체',
      'Piper TTS 모바일',
      'WhisperKit iOS',
      'Layla Android 음성',
    ],
    leadAnswerBlock:
      '**완전한 오프라인 음성 비서에는 세 가지가 필요합니다. 음성 인식용 Whisper Small 또는 Medium(또는 기기 내 받아쓰기), 답변용 3B–4B 로컬 LLM(Phi-4 Mini 또는 Gemma 3 4B), 음성 출력용 Piper TTS 또는 시스템 음성입니다.** iPhone에서는 질문을 받아써 Private LLM에 보내고 답을 읽어 주는 단축어가 실용적입니다. Android에서는 Layla가 로컬 채팅, 음성 입력, 읽어 주기를 함께 제공하며, Termux + whisper.cpp + Ollama로 직접 구성할 수도 있습니다. 더 큰 모델을 쓰려면 휴대폰에서 받아쓴 텍스트만 Ollama가 있는 Mac이나 PC로 보내는 하이브리드 방식을 사용합니다. 모델을 내려받은 뒤 기기 내 단계는 인터넷 없이 동작합니다.',
    quickAnswerTop: {
      ko: {
        question: '2026년 전화기에서 완전히 오프라인 음성 비서를 만들 수 있습니까?',
        answer:
          '가능합니다. 구성은 음성 인식(Whisper), 3B–4B 로컬 LLM(Phi-4 Mini 또는 Gemma 3 4B), Piper TTS 또는 iOS/Android 시스템 음성입니다. iPhone에서는 단축어로 받아쓰기, Private LLM, 읽어 주기를 연결합니다. Android에서는 Layla를 쓰거나 Termux에서 whisper.cpp와 Ollama로 구성합니다. PromptQuorum은 플래그십에서 첫 소리까지 약 0.9–1.6초로 추정합니다. 하이브리드에서는 인식이 휴대폰에 남고 텍스트만 더 큰 모델을 돌리는 집 컴퓨터로 전송됩니다.',
        bullets: [
          '스택: Whisper(STT) + 3B–4B 로컬 LLM + Piper 또는 시스템 TTS — 모두 기기에서.',
          'iPhone: 단축어(받아쓰기) + Private LLM + iOS 시스템 음성. 16 Pro 추정 지연 ~0.9–1.4초.',
          'Android: Layla(일체형) 또는 Termux + whisper.cpp + Ollama. 최신 플래그십 추정 지연 ~1.0–1.6초.',
          '하이브리드: 휴대폰에서 인식하고 텍스트를 집의 Ollama(예: Llama 3.3 70B)로 전송.',
          '배터리(1시간 대화, 추정): iPhone 16 Pro ~25–35%, Android 플래그십 ~25–40%.',
          'Whisper Small(466 MB)은 모바일에 실용적인 크기입니다. 깨끗한 LibriSpeech 음성에서 단어 오류율 3.4%(OpenAI 모델 카드).',
          '경험칙상 첫 소리까지 2초 미만이면 쓸 만하고, 1초 미만이면 기본 기능처럼 느껴집니다.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: '핵심 요약', anchor: '#key-takeaways' },
      { label: '빠른 사실', anchor: '#quick-facts' },
      { label: '오프라인 음성 기능이 있는 휴대폰은?', anchor: '#built-in-voice' },
      { label: '어떤 음성 비서 스택을 구축해야 합니까?', anchor: '#which-stack' },
      { label: '음성 비서 스택 비교', anchor: '#stack-comparison' },
      { label: '세 가지 구성 요소 스택: STT + LLM + TTS', anchor: '#the-stack' },
      { label: 'iPhone 설정: 단축어 + Private LLM', anchor: '#iphone-setup' },
      { label: 'Android 설정: Layla 또는 Termux 스택 (5–15분)', anchor: '#android-setup' },
      { label: '하이브리드 설정: 전화기 STT + 원격 Ollama', anchor: '#hybrid-setup' },
      { label: '지연 예산: 초가 어디로 가는가', anchor: '#latency-budget' },
      { label: '1시간 동안의 정확도와 배터리 소모', anchor: '#accuracy-battery' },
      { label: '핸즈프리: Shortcuts, Tasker, CarPlay, Android Auto', anchor: '#hands-free' },
      { label: '개인 정보: 진정한 오프라인 vs 클라우드 지원', anchor: '#privacy' },
      { label: '흔한 실수', anchor: '#common-mistakes' },
      { label: '출처', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: '관련 읽을거리', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**완전히 오프라인 스택은 Whisper(STT) + 3B–4B 로컬 LLM + Piper 또는 시스템 TTS입니다.** 세 가지 구성 요소는 설치 후 기기에서 로컬로 실행됩니다; 사용 중 클라우드 호출 없음.',
          '**iPhone은 단축어 + Private LLM + iOS 시스템 음성이 짧은 경로입니다.** 단축어가 질문을 텍스트로 바꾸고 Private LLM이 답을 쓰면 iOS가 읽어 줍니다. iPhone 16 Pro에서 첫 소리까지 ~0.9–1.4초로 추정합니다.',
          '**Android는 Layla를 쓰거나 Termux + whisper.cpp + Ollama로 구성합니다.** Layla가 쉽고 Termux 구성이 유연합니다. 최신 플래그십에서 ~1.0–1.6초로 추정합니다.',
          '**하이브리드(휴대폰 인식 + 원격 Ollama)는 더 큰 모델을 쓸 수 있습니다.** 휴대폰에서 받아쓰고 텍스트만 Llama 3.3 70B 등을 실행하는 Mac이나 PC로 보냅니다. 집 네트워크가 필요합니다.',
          '**Whisper Small(466 MB)은 모바일에 실용적인 크기입니다.** 깨끗한 LibriSpeech 음성에서 OpenAI 모델 카드의 단어 오류율은 Small 3.4%, Medium(1.5 GB) 2.9%, Tiny(75 MB) 7.5%입니다. 소음이 있으면 오류가 늘어납니다.',
          '**배터리 소모가 큽니다. 플래그십에서 대화 1시간당 약 25–35%로 추정합니다.** 하이브리드에서는 휴대폰이 인식과 음성만 처리해 시간당 ~10–15%입니다.',
          '**로컬 처리를 선호하는 사용자에게 Siri나 Google Assistant의 일부를 대신합니다.** 웹 검색, 클라우드 스마트홈 연동, 대부분의 시스템 동작은 포기합니다. 대신 연결과 계정 없이 답하는 비서를 얻습니다.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '빠른 사실',
        items: [
          '**STT 엔진:** Whisper.cpp(크로스플랫폼), WhisperKit(iOS, Apple Neural Engine에 최적화), Sherpa-ONNX(Android, ONNX 런타임).',
          '**LLM:** 고급 전화기에서 Phi-4 Mini(3.8B); 오래된 기기에서 Qwen3 1.7B 또는 SmolLM 2 1.7B.',
          '**TTS:** Piper TTS(오픈 소스, GPL-3.0, 중간 품질 음성 하나가 약 60 MB), iOS 시스템 음성(AVSpeechSynthesizer), Android 시스템 음성.',
          '**iPhone 앱:** Private LLM(유료, 단축어 지원), PocketPal AI(무료), Whisper Transcription(파일 받아쓰기).',
          '**Android 앱:** Layla(일체형), Termux + whisper.cpp + Ollama, Sherpa-ONNX 데모 앱.',
          '**음성에서 첫 오디오 목표:** 2초 미만 = "사용 가능하게 느껴짐"; 1초 미만 = "네이티브하게 느껴짐".',
          '**배터리(1시간 사용, PromptQuorum 추정):** iPhone 16 Pro ~25–35%, Pixel 9 Pro / Galaxy S25 Ultra ~25–40%.',
        ],
      },
      builtInVoice: {
        id: 'built-in-voice',
        title: '오프라인 음성 기능이 내장된 휴대폰은?',
        content:
          '**iPhone과 Android 휴대폰에는 일부 기기 내 음성 기능이 있지만, 내장 비서는 오프라인에서 자유롭게 대화할 상대는 아닙니다.** 연결 없이 자유로운 질문을 하려면 로컬 구성을 설치하고 비행기 모드에서 시험하십시오.',
        items: [
          '**iPhone 기존 Siri:** iOS 15부터 타이머, 알람, 앱 실행, 음악 재생, 일부 설정은 연결 없이 동작합니다. 메시지, 날씨, 웹 답변에는 연결이 필요합니다([MacRumors](https://www.macrumors.com/how-to/use-on-device-siri-iphone-ipad)).',
          '**Siri AI:** 2026년 9월 14일 베타로 출시되었습니다. Apple에 따르면 기기와 Private Cloud Compute에서 실행되며, 초기에는 EU와 중국의 iPhone에서 사용할 수 없습니다([Apple](https://www.apple.com/uk/newsroom/2026/09/siri-ai-a-profoundly-more-capable-and-personal-assistant-is-here/)). 엄격한 오프라인 용도로는 의존하지 마십시오.',
          '**Android:** 휴대폰이 지원하면 앱은 시스템의 기기 내 음성 인식을 사용할 수 있습니다([Android 레퍼런스](https://developer.android.com/reference/android/speech/SpeechRecognizer)). Google AI Edge Gallery에는 기기 내 음성 인식과 음성 합성이 추가되었습니다([Google](https://developers.googleblog.com/en/on-device-speech-recognition-and-text-to-speech-in-google-ai-edge-gallery/)).',
          '**삼성 Galaxy:** 삼성은 기기 내 AI 기능은 휴대폰에서 동작하고 클라우드 기반 기능은 연결이 필요하다고 안내합니다([Samsung](https://www.samsung.com/ae/support/mobile-devices/how-to-distinguish-between-on-device-functions-and-cloud-based-functions-among-new-ai-features/)).',
        ],
      },
      whichStack: {
        id: 'which-stack',
        title: '어떤 음성 비서 스택을 구축해야 합니까?',
        image: '/images/voice-assistant-local-mobile-offline-decision-tree-en.svg',
        imageCaption:
          '음성 비서 선택 흐름도: 개인정보 보호가 우선이면 완전 기기 내(iPhone 단축어 + Private LLM 또는 Android Layla / Termux), 더 큰 모델과 실시간 데이터가 필요하면 하이브리드(휴대폰 인식 + 집의 Ollama 70B)나 클라우드 비서. 지연과 배터리 수치는 추정치입니다.',
        content:
          '**플래그십 휴대폰이라면 기기 내 구성부터 시작하는 것이 일반적입니다.** 오프라인으로 동작하고 음성과 텍스트가 휴대폰에 남으며, 첫 소리까지 1.5초 미만으로 추정합니다. 70B급 모델이 필요하고 집 네트워크 의존을 감수할 수 있으면 하이브리드를 선택하십시오.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '완전 오프라인 음성 비서는 음성 인식(Whisper), 3B–4B 로컬 LLM(Phi-4 Mini 또는 Gemma 3 4B), Piper 또는 시스템 음성을 조합합니다. 플래그십에서 첫 소리까지 0.9–1.6초로 추정합니다.',
          },
          {
            type: 'plain-terms',
            text: '음성 비서는 말을 텍스트로 바꾸고, 답을 만들고, 읽어 주는 세 가지 일을 합니다. 세 가지 모두 인터넷 없이 휴대폰에서 실행할 수 있습니다. 최신 플래그십에서 전체 과정은 약 1초로 추정합니다.',
          },
        ],
        decisionBlock: {
          title: '결정: 어떤 음성 비서 스택?',
          localIf: [
            '완전한 개인 정보 보호와 오프라인 작동을 원한다 → 완전히 기기 내(iPhone 또는 Android 경로)',
            '자주 여행하고 비행기/음영 지역에서 음성을 원한다 → 완전히 기기 내',
            '기자, 의료 전문가, 또는 변호사이다 → 소스/환자/클라이언트 기밀을 위해 완전히 기기 내',
            '오프라인 음성 워크플로우 프로토타입을 만드는 개발자이다 → 완전히 기기 내',
          ],
          cloudIf: [
            '70B+ 모델 품질이 필요하다(복잡한 추론) → 하이브리드 경로(전화기에서 STT + 집의 원격 Ollama)',
            '실시간 웹 검색 또는 라이브 데이터가 필요하다 → 클라우드 비서(2026년에는 로컬 동등물 없음)',
            '독점 클라우드와의 깊은 통합이 필요하다(Google Calendar, iCloud 등) → 해당 작업을 위해 계속 Siri / Google Assistant 사용',
          ],
          quick: [
            'iPhone 짧은 경로: 단축어 + Private LLM + iOS 음성',
            'Android에서 가장 간단한 경로: Layla(통합 스택)',
            '최고 품질: 하이브리드(전화기에서 STT + 집에서 Ollama 70B)',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: '결국 하이브리드 접근 방식을 원하더라도 완전히 기기 내 경로로 시작하십시오. 기기 내 설정은 모바일 구성 요소(STT, LLM, TTS)를 가르쳐 주고 홈 서버 의존 없이 작동합니다. 일단 작동하면, LLM 호출을 로컬에서 원격 Ollama URL로 변경하는 것은 한 줄 변경입니다.',
          },
        ],
      },
      stackComparison: {
        id: 'stack-comparison',
        title: '음성 비서 스택 비교',
        content:
          '**세 가지 구성은 우선순위가 다릅니다. 앱 하나(Layla), Apple 기본 도구(단축어 + Private LLM), 모델 크기(하이브리드)입니다.** 세 구성 모두 인식과 음성 출력은 휴대폰에 두며, 하이브리드는 LLM 단계만 집 컴퓨터로 옮깁니다.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'iPhone은 단축어 + Private LLM + iOS 음성, Android는 앱 하나인 Layla, 더 큰 모델은 하이브리드(휴대폰 인식 + 집의 Ollama).',
          },
          {
            type: 'plain-terms',
            text: '아래 지연 수치는 음성에서 첫 오디오까지입니다 — 말을 멈추고 나서 비서가 응답을 시작할 때까지의 시간. 2초 미만은 사용 가능하게 느껴집니다; 1초 미만은 네이티브하게 느껴집니다. 배터리는 양방향 활성 대화 1시간 동안 소모된 비율입니다.',
          },
        ],
        columns: ['스택', '지연 (음성 → 첫 오디오)', '배터리 (1시간 활성)', '최적'],
        rows: [
          { '스택': 'iPhone(단축어 + Private LLM)', '지연 (음성 → 첫 오디오)': '~0.9–1.4초(추정, 16 Pro)', '배터리 (1시간 활성)': '~25–35%(추정)', '최적': '기본 도구를 쓰려는 iOS 사용자' },
          { '스택': 'Android(Layla 일체형)', '지연 (음성 → 첫 오디오)': '~1.0–1.6초(추정)', '배터리 (1시간 활성)': '~25–40%(추정)', '최적': '앱 하나로 끝내려는 사용자' },
          { '스택': 'Android(Termux + whisper.cpp + Ollama)', '지연 (음성 → 첫 오디오)': '~1.2–2.0초(추정)', '배터리 (1시간 활성)': '~30–40%(추정)', '최적': '세밀한 제어가 필요한 사용자' },
          { '스택': '하이브리드(휴대폰 + Ollama 70B)', '지연 (음성 → 첫 오디오)': '~1.5–2.5초(추정, Wi-Fi)', '배터리 (1시간 활성)': '~10–15%(추정)', '최적': '집 네트워크에서 큰 모델' },
        ],
        callouts: [
          {
            type: 'tip',
            text: '지연은 대개 Whisper나 TTS가 아니라 LLM의 첫 토큰이 좌우합니다. 더 작은 모델(Phi-4 Mini 대신 Qwen3 1.7B)을 쓰면 추정으로 ~600 ms가 ~250 ms로 줄어듭니다. 대신 답변이 짧고 덜 자세해집니다.',
          },
        ],
      },
      theStack: {
        id: 'the-stack',
        title: '세 가지 구성 요소 스택: STT + LLM + TTS',
        content:
          '**음성 텍스트 변환, LLM, 텍스트 음성 변환은 개별적으로 교환할 수 있는 세 가지 독립 구성 요소입니다.** 어느 것이든 최적화하면(더 작은 Whisper, 더 빠른 LLM, 더 낮은 지연 TTS) 전체 지연이 줄어듭니다.',
        items: [
          '**STT: Whisper.cpp / WhisperKit / Sherpa-ONNX.** Whisper Small(466 MB)은 모바일에 실용적인 크기이며, OpenAI 모델 카드의 깨끗한 LibriSpeech 음성 단어 오류율(WER)은 3.4%입니다. Medium(1.5 GB)은 2.9%이지만 더 느립니다. Tiny(75 MB, 7.5%)는 빠르지만 소음에 약합니다. WhisperKit은 Apple 하드웨어에서 Whisper를 실행합니다.',
          '**LLM: Phi-4 Mini, Gemma 3 4B, Llama 3.2 3B.** Phi-4 Mini(3.8B, Q4_K_M 약 2.5 GB)는 플래그십에서 흔히 쓰는 선택입니다. iPhone 16 Pro에서 짧은 프롬프트의 첫 토큰까지 ~400–800 ms로 추정합니다. 구형 기기에서는 Qwen3 1.7B가 더 빠르지만 답이 짧고 단순합니다.',
          '**TTS: Piper 또는 시스템 음성.** [Piper](https://github.com/OHF-Voice/piper1-gpl)는 오픈 소스이며 30개 이상의 언어 음성을 제공합니다. 공식 패키지는 Linux, macOS, Windows용이고, Sherpa-ONNX로 휴대폰에서 Piper 음성을 실행할 수 있습니다. 시스템 음성(iOS의 AVSpeechSynthesizer, Android의 TextToSpeech)은 설치가 필요 없습니다.',
          '**음성 활동 감지(VAD).** 대부분의 앱은 말하기를 멈출 때를 감지하기 위해 Silero VAD 또는 webrtcvad를 사용합니다. 200–500ms 침묵 창이 일반적인 발화 종료 임계값입니다. 너무 짧으면 → 문장 중간에 끊기고; 너무 길면 → 지연이 추가됩니다. 300ms가 합리적인 기본값입니다.',
          '**전체 파이프라인:** 마이크 입력 → VAD가 말 끝 감지 → Whisper 전사 → LLM 응답 생성 → TTS 읽기. LLM 토큰을 도착하는 대로 TTS에 넘기면 응답이 끝나기 전에 읽기를 시작할 수 있고, 전체 응답을 기다리면 지연이 눈에 띄게 늘어납니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '느리게 느껴지면 단계별 시간을 기록하세요: (마이크 → STT 완료), (STT 완료 → LLM 첫 토큰), (첫 토큰 → TTS 첫 소리). 보통 한 단계가 대부분을 차지합니다. 이 페이지의 추정치에서는 LLM 첫 토큰까지의 시간(~400–800 ms)이 가장 깁니다. 더 작은 LLM으로 바꾸면 체감 지연이 줄어듭니다.',
          },
        ],
      },
      iphoneSetup: {
        id: 'iphone-setup',
        title: 'iPhone 설정: 단축어 + Private LLM',
        content:
          '**iPhone의 짧은 오프라인 경로는 단축어 하나입니다. 질문을 받아쓰고, Private LLM에 보내고, 답을 읽어 줍니다.** Private LLM은 App Store 설명에 Siri와 단축어 지원을 명시하며, 가격은 ₩7,700 일회 구매입니다(2026년 12월 12일 기준). PromptQuorum은 이 단축어 구성 자체는 시험하지 않았습니다.',
        numberedItems: [
          'App Store에서 [Private LLM](https://apps.apple.com/kr/app/id6448106860)(₩7,700, 일회 구매)을 설치하고 iPhone에 맞는 모델(예: Phi-4 또는 Qwen 3 기반)을 내려받습니다.',
          '음성 인식에는 단축어의 "텍스트 받아쓰기" 동작이나 Whisper 앱을 사용합니다. 개발자는 [Argmax 오픈 소스 SDK에 포함된 WhisperKit](https://github.com/argmaxinc/argmax-oss-swift)을 활용할 수 있습니다.',
          '세 가지 동작으로 단축어를 만듭니다. (1) 텍스트 받아쓰기, (2) 받아쓴 텍스트를 프롬프트로 하는 Private LLM 동작, (3) 답변을 말하는 텍스트 읽기.',
          '동작 버튼(iPhone 15 Pro 이상)이나 잠금 화면 위젯에 지정하거나 Siri에게 이름을 말해 실행합니다.',
          '비행기 모드를 켜고 한 번 실행합니다. 오프라인에서 받아쓰기가 실패하면 해당 언어나 기기에 기기 내 받아쓰기가 없을 수 있으니 이 단계는 Whisper 앱을 사용합니다.',
          '참고: 오픈 소스 대안인 [LLM Farm](https://github.com/guinmoon/LLMFarm)은 App Store와 TestFlight에서 일시적으로 이용할 수 없다고 GitHub에 밝혔습니다.',
        ],
        callouts: [
          {
            type: 'warning',
            text: '모든 채팅 앱이 단축어 동작을 제공하는 것은 아닙니다. PocketPal AI는 타이핑 방식 오프라인 채팅용 무료 앱입니다. 단축어를 구성하기 전에 앱의 현재 기능을 확인하십시오.',
          },
        ],
      },
      androidSetup: {
        id: 'android-setup',
        title: 'Android 설정: Layla 또는 Termux 스택 (5–15분)',
        content:
          '**Android에는 두 가지 방법이 있습니다. Layla(앱 하나) 또는 Termux + whisper.cpp + Ollama(수동, 더 많은 제어)입니다.** 모델을 내려받으면 둘 다 오프라인으로 동작합니다.',
        items: [
          '**방법 A: Layla.** [Layla](https://play.google.com/store/apps/details?id=com.layla&hl=ko)를 설치하고 모델을 내려받은 뒤 눌러서 말하기와 음성 답변을 사용합니다. 개발사는 [둘 다 기기에서 실행된다](https://blog.layla-network.ai/post/layla-chat-screen-explained)고 밝힙니다. 음성 인식 엔진은 공개하지 않습니다. Play 설명은 RAM 8 GB 이상의 플래그십을 요구합니다.',
          '**경로 B — Termux 스택(15분):**',
          'F-Droid 또는 GitHub에서 Termux를 설치하세요(Termux 프로젝트는 Google Play 버전을 실험적인 버전으로 봅니다).',
          'Termux에서 `pkg update && pkg install git cmake clang ffmpeg termux-api` 실행(마이크 사용에는 Termux:API 앱도 설치).',
          'whisper.cpp 빌드: `git clone https://github.com/ggml-org/whisper.cpp && cd whisper.cpp && cmake -B build && cmake --build build -j --config Release` 후 `sh ./models/download-ggml-model.sh small`. 실행 파일은 `build/bin/whisper-cli`입니다.',
          'Termux 저장소에서 Ollama 설치: `pkg install ollama`. `ollama serve`를 실행한 뒤 다른 세션에서 `ollama pull phi4-mini`.',
          '음성 출력: `termux-tts-speak`는 Android 시스템 음성을 사용합니다. `pip install piper-tts`는 Android용 빌드 패키지가 없어 Termux에서 빌드에 실패할 수 있습니다.',
          '짧은 스크립트로 연결합니다. `termux-microphone-record`로 녹음하고, ffmpeg로 16 kHz WAV로 변환해, `whisper-cli`를 실행하고, 텍스트를 localhost:11434의 Ollama에 보낸 뒤 답을 읽어 줍니다. Tasker나 Termux:Widget으로 실행할 수 있습니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '방법 B에서는 Termux:Widget으로 스크립트를 실행하는 홈 화면 바로가기를 만듭니다. 블루투스 버튼이나 Tasker 빠른 설정 타일로도 실행할 수 있습니다.',
          },
        ],
      },
      hybridSetup: {
        id: 'hybrid-setup',
        title: '하이브리드 설정: 전화기 STT + 원격 Ollama',
        content:
          '**하이브리드 스택은 기기에서 STT와 TTS를 유지하면서 LLM 호출만 집의 컴퓨터로 이동합니다.** 이를 통해 오디오 개인 정보 보호를 유지하면서(전화기를 떠나지 않음 — 텍스트 전사만 홈 Wi-Fi를 통해 전송) 70B급 모델(Llama 3.3 70B, Qwen2.5-Coder 32B)에 접근할 수 있습니다.',
        numberedItems: [
          '집 컴퓨터에 Ollama를 설치하고 `ollama pull llama3.3:70b`를 실행합니다. 다운로드가 43 GB라 24 GB GPU 한 장에는 들어가지 않습니다. GPU 메모리 약 48 GB 또는 통합 메모리 64 GB Mac을 준비하십시오. 24 GB라면 `qwen3:32b`처럼 더 작은 모델을 고르십시오.',
          '`OLLAMA_HOST=0.0.0.0:11434 ollama serve`로 로컬 네트워크에 연결하고 로컬 IP(예: 192.168.1.20)를 확인합니다. Ollama에는 비밀번호가 없으므로 신뢰할 수 있는 네트워크에서만 사용하고 포트를 인터넷에 열지 마십시오.',
          '전화기에서 음성 비서 파이프라인(iOS Shortcut 또는 Android Tasker)을 설정하여 Whisper 전사를 로컬 LLM 호출 대신 `[192.168.1.20:11434/api/generate](http://192.168.1.20:11434/api/generate)`로 HTTP POST로 전송하십시오.',
          'TTS는 집 컴퓨터의 응답 텍스트를 사용하여 전화기에서 계속 실행됩니다(Piper 또는 시스템 음성).',
          '결과: 인식은 휴대폰, 답변 생성은 집 컴퓨터, 읽어 주기는 휴대폰에서 이뤄집니다. 총 ~1.5–2.5초로 추정하며 하드웨어와 네트워크에 따라 달라집니다.',
        ],
        promptExamples: [
          {
            label: 'iOS Shortcut: 하이브리드 음성 비서 (동작 버튼으로 활성화)',
            text: '1. 텍스트 받아쓰기 → 출력: 받아쓴 글.\n2. URL 콘텐츠 가져오기 → URL: [192.168.1.20:11434/api/generate](http://192.168.1.20:11434/api/generate), 방식: POST, JSON 본문: {"model":"llama3.3:70b","prompt":"[받아쓴 글]","stream":false} → 출력: 답변.\n3. "response" 필드 추출.\n4. 텍스트 말하기 → iOS 시스템 음성.\n동작 버튼에 지정합니다.',
          },
          {
            label: 'Tasker: Android에서 하이브리드 음성 비서',
            text: '1. 변수: %TRANSCRIPT = (녹음 파일에 대한 whisper-cli 출력).\n2. HTTP Request: URL [192.168.1.20:11434/api/generate](http://192.168.1.20:11434/api/generate), POST, 본문 {"model":"llama3.3:70b","prompt":"%TRANSCRIPT","stream":false}.\n3. 변수: %REPLY = (JSON의 "response" 필드).\n4. Say: %REPLY (Android 시스템 음성).\n빠른 설정 타일이나 블루투스 버튼으로 실행합니다.',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: '하이브리드 지연을 줄이려면 Ollama를 스트리밍 모드(`"stream":true`)로 설정하고 전체 응답을 기다리지 말고 토큰이 도착하는 대로 TTS에 넘기세요. iOS 단축어는 기본적으로 스트리밍을 지원하지 않지만 작은 Tasker 플러그인이나 직접 만든 iOS 앱으로는 가능합니다. 전체 시간은 같아도 첫 소리는 더 빨리 나올 수 있습니다.',
          },
        ],
      },
      latencyBudget: {
        id: 'latency-budget',
        title: '지연 예산: 초가 어디로 가는가',
        image: '/images/voice-assistant-local-mobile-offline-latency-budget-en.svg',
        imageCaption:
          'iPhone 16 Pro 추정 지연 배분: 발화 종료 감지 250 ms, 음성 인식 200 ms, LLM 첫 토큰 700 ms(가장 큰 비중), 첫 음성 150 ms, 합계 약 1.3초.',
        content:
          '**플래그십에서는 LLM의 첫 토큰 시간이 지연의 가장 큰 부분이며, 추정상 약 절반입니다.** 아래 수치는 PromptQuorum의 추정치이며 측정값이 아닙니다.',
        columns: ['단계', '일반적인 시간 (iPhone 16 Pro, 기기 내)', '참고'],
        rows: [
          { '단계': 'VAD 발화 종료 감지', '일반적인 시간 (iPhone 16 Pro, 기기 내)': '~200–500ms', '참고': '조정 가능; 기본 300ms. 지각 지연에 포함됨.' },
          { '단계': 'Whisper Small STT (5초 발화)', '일반적인 시간 (iPhone 16 Pro, 기기 내)': '~150–300ms', '참고': 'WhisperKit은 Apple Neural Engine을 사용하며 속도는 모델과 기기에 따라 다릅니다.' },
          { '단계': 'LLM 첫 번째 토큰 시간 (Phi-4 Mini)', '일반적인 시간 (iPhone 16 Pro, 기기 내)': '~400–800ms', '참고': '가장 큰 기여자. 더 작은 모델 = 더 빠름.' },
          { '단계': 'TTS 첫 오디오 (Piper 또는 시스템)', '일반적인 시간 (iPhone 16 Pro, 기기 내)': '~100–200ms', '참고': '음성에 따라 다르니 둘 다 시험해 보세요.' },
          { '단계': '총 음성에서 첫 오디오', '일반적인 시간 (iPhone 16 Pro, 기기 내)': '~0.9–1.4초', '참고': '2초 미만 = "사용 가능하게 느껴짐"; 1초 미만 = "네이티브하게 느껴짐".' },
        ],
        callouts: [
          {
            type: 'tip',
            text: '1초 미만을 원하면 Whisper Tiny, Qwen3 1.7B, 시스템 음성을 조합하십시오. iPhone 16 Pro에서 ~600–800 ms로 추정합니다. 대신 답변이 약해지고 소음에서 인식 오류가 늘어납니다.',
          },
        ],
      },
      accuracyBattery: {
        id: 'accuracy-battery',
        title: '1시간 동안의 정확도와 배터리 소모',
        content:
          '**OpenAI 모델 카드에 따르면 깨끗한 LibriSpeech 음성의 단어 오류율은 Whisper Small 3.4%, Medium 2.9%입니다.** 대화 1시간의 배터리 소모는 iPhone 16 Pro ~25–35%, Android 플래그십 ~25–40%로 추정합니다.',
        items: [
          '**깨끗한 LibriSpeech에서 Whisper 단어 오류율(낮을수록 좋음):** Tiny 7.5%, Small 3.4%, Medium 2.9%([Tiny](https://huggingface.co/openai/whisper-tiny), [Small](https://huggingface.co/openai/whisper-small), [Medium](https://huggingface.co/openai/whisper-medium) 모델 카드). PromptQuorum은 소음 음성을 측정하지 않았으며, 오류가 더 많다고 예상해야 합니다.',
          '**클라우드와 로컬:** 호스팅 서비스는 휴대폰보다 큰 모델을 실행할 수 있고 측정 조건도 다릅니다. 직접 녹음한 음성으로 비교하십시오.',
          '**배터리(1시간 대화, 화면 켬, PromptQuorum 추정):** iPhone 16 Pro ~25–35%, iPhone 17 Pro ~22–30%, Pixel 9 Pro ~30–40%, Galaxy S25 Ultra ~28–38%. 하이브리드 ~10–15%.',
          '**발열:** LLM을 오래 실행하면 휴대폰이 뜨거워지고 스로틀링으로 답변이 느려집니다. 시작 시점은 기기, 케이스, 실내 온도에 따라 다릅니다.',
          '**장시간 사용 시:** 충전하며 쓰거나, 단단한 곳에 두거나, 하이브리드로 전환하십시오.',
        ],
        callouts: [
          {
            type: 'warning',
            text: '장시간 사용에는 충전을 준비하십시오. 완전 로컬 음성 대화 1시간은 최대 배터리 40%를 쓸 것으로 추정합니다. 하이브리드는 휴대폰 부담을 줄입니다.',
          },
        ],
      },
      handsFree: {
        id: 'hands-free',
        title: '핸즈프리: Shortcuts, Tasker, CarPlay, Android Auto',
        content:
          '**핸즈프리 활성화는 음성 스택이 아닌 활성화 메커니즘에 달려 있습니다.** iOS는 동작 버튼 또는 "Siri야, [단축어 이름] 실행"으로 Shortcuts를 사용하고; Android는 사이드 키, 빠른 타일 또는 Bluetooth 버튼으로 Tasker를 사용합니다.',
        items: [
          '**iPhone 동작 버튼(iPhone 15 Pro 이상):** 음성 단축어를 할당하고 버튼을 길게 눌러 실행합니다. Siri를 부르는 단계가 필요 없습니다.',
          '**iPhone "Siri야, [단축어 이름] 실행":** Siri가 먼저 켜진 뒤 단축어를 실행하므로 동작 버튼보다 한 단계가 더 있습니다. 잠금 상태에서 작동하는지는 Siri 설정에 따라 다릅니다.',
          '**Android 측면 버튼과 설정:** Galaxy에서는 측면 버튼으로 앱(예: Tasker 바로가기)을 열도록 설정할 수 있습니다. 옵션은 기종과 소프트웨어 버전에 따라 다릅니다.',
          '**Android의 Tasker 빠른 타일:** 음성 스크립트를 실행하는 알림 패널에 빠른 타일을 추가하십시오. 잠금 화면에서 두 번 스와이프로 활성화.',
          '**Bluetooth 버튼(예: Flic, 일반 미디어 버튼):** iOS 또는 Android와 페어링하고 음성 단축어/Tasker 작업을 트리거하도록 구성하십시오. 진정한 핸즈프리(책상, 핸들, 주머니의 버튼).',
          '**CarPlay / Android Auto:** iOS 26.4는 [음성 대화형 앱](https://9to5mac.com/2026/02/18/ios-26-4-adds-support-for-voice-based-ai-apps-to-carplay/)용 CarPlay 범주를 추가했으며, 개발자는 Apple의 권한이 필요합니다. 이 페이지의 단축어와 Termux 구성은 CarPlay나 Android Auto 앱이 아닙니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '차 안에서는 작은 블루투스 버튼으로 단축어나 Tasker 작업을 음성만으로 실행할 수 있습니다. 정차 중에 설정하고 운전 중 휴대폰 사용 법규를 지키십시오.',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: '개인 정보: 진정한 오프라인 vs 클라우드 지원',
        content:
          '**음성 비서는 마이크 오디오, 전사, TTS 오디오가 네트워크 호출 없이 기기에 남아 있는 경우에만 "진정으로 오프라인"입니다.** "프라이빗"을 내세우는 앱도 전사문이나 텔레메트리를 클라우드로 보낼 수 있습니다. 신뢰하기 전에 비행기 모드나 네트워크 모니터로 확인하세요.',
        items: [
          '**"진정으로 오프라인" 확인 방법:** 전화기를 비행기 모드로 설정하고 비서를 사용하십시오. 완전한 품질로 작동하면 진정으로 오프라인입니다. 저하되거나 실패하면 일부 단계가 클라우드 서비스에 의존합니다.',
          '**음성 수집:** Whisper, WhisperKit, Sherpa-ONNX는 기기에서 받아씁니다. 녹음을 보관할지 삭제할지는 이를 감싸는 앱이나 스크립트에 달려 있습니다.',
          '**LLM 추론:** 휴대폰의 로컬 모델은 프롬프트를 서버로 보내지 않고 답합니다. Apple의 Private Cloud Compute도 쓰는 Siri AI 같은 클라우드 보조 기능은 다른 경우이므로 엄격한 오프라인 구성에서 제외하십시오.',
          '**TTS:** Piper와 시스템 TTS는 완전히 기기 내. 일부 "프리미엄" 클라우드 음성(ElevenLabs, OpenAI TTS)은 응답 텍스트를 서버로 전송해야 합니다 — 진정한 오프라인 사용을 위해 피하십시오.',
          '**하이브리드 경로의 개인 정보 보호 입장:** 하이브리드 모드에서 오디오는 전화기에 남아 있지만(로컬 Whisper) 텍스트 전사가 홈 Wi-Fi를 통해 집의 Ollama 서버로 전송됩니다. 이것은 로컬 네트워크 전용으로 클라우드가 아닙니다 — 데이터는 네트워크 내에 남아 있습니다. 대부분의 개인 정보 보호 의식이 있는 사용자에게 허용 가능합니다; 가장 엄격한 위협 모델에는 완전히 기기 내와 동등하지 않습니다.',
          '**앱 참고:** whisper.cpp와 Argmax의 WhisperKit은 오픈 소스입니다. Layla는 로컬 채팅과 음성이 기기에서 실행된다고 밝히며 별도의 클라우드 모드를 제공합니다. Private LLM과 PocketPal AI는 기기에서 모델을 실행합니다. 각각 비행기 모드에서 확인하십시오.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '오프라인 동작이 중요하다면(취재원 보호, 의료, 법률) Termux의 whisper.cpp와 Ollama처럼 직접 살펴볼 수 있는 오픈 소스를 우선하고 네트워크 트래픽을 확인하십시오. 비공개 소스 앱은 업데이트로 클라우드 기능이 추가될 수 있습니다. 로컬에서 실행하는 것만으로 직무상 비밀유지 의무나 개인정보 보호 의무가 충족되지는 않으며, 이 글은 법률 자문이 아닙니다.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '흔한 실수',
        items: [
          '**모든 용도에 Whisper Tiny 사용.** Tiny는 빠르지만 오류가 많고(깨끗한 음성 WER 7.5%, Small 3.4%) 소음이 더해집니다. 일상에는 Small을 쓰십시오.',
          '**LLM 전체 응답을 기다린 뒤 TTS를 시작하기.** 지연이 눈에 띄게 늘어납니다. 토큰을 도착하는 대로 TTS에 넘기고 첫 문장이 나오면 바로 읽게 하세요.',
          '**더운 환경에서 온디바이스 LLM 실행하기.** 직사광선이나 뜨거운 차 안의 열은 발열 제한을 일으켜 생성 속도를 늦추고 지연을 늘릴 수 있습니다. 하이브리드 방식을 쓰거나 휴대폰을 식혀 주세요.',
          '**확인 없이 "프라이빗"을 믿기.** 제품 페이지의 "프라이빗"과 "로컬"은 주장일 뿐 증거가 아닙니다. 로컬에서 처리하는 앱도 분석 데이터를 보내거나 업데이트를 받거나 클라우드 전사로 전환할 수 있습니다. 민감한 용도라면 먼저 비행기 모드에서 확인하세요.',
          '**RAM이 적은 휴대폰에 Termux 구성 만들기.** 음성 인식과 2.5 GB 모델은 동시에 수 GB의 여유 메모리가 필요하며 Android가 프로세스를 종료할 수 있습니다. 6 GB 기기에서는 더 작은 모델을 쓰십시오.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          'whisper.cpp: [github.com/ggml-org/whisper.cpp](https://github.com/ggml-org/whisper.cpp) (빌드 방법과 모델 크기).',
          'WhisperKit이 포함된 Argmax 오픈 소스 SDK: [github.com/argmaxinc/argmax-oss-swift](https://github.com/argmaxinc/argmax-oss-swift).',
          'Piper TTS: [github.com/OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl) (현재 저장소, 이전 rhasspy/piper는 보관 처리됨).',
          'Whisper 모델 카드: [huggingface.co/openai/whisper-small](https://huggingface.co/openai/whisper-small).',
          'Private LLM: [App Store 페이지](https://apps.apple.com/kr/app/id6448106860). LLM Farm: [github.com/guinmoon/LLMFarm](https://github.com/guinmoon/LLMFarm).',
          'Layla: [layla-network.ai](https://www.layla-network.ai/) 및 [Google Play](https://play.google.com/store/apps/details?id=com.layla&hl=ko).',
          'Llama 3.3 모델 크기: [ollama.com/library/llama3.3](https://ollama.com/library/llama3.3).',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '로컬 음성 비서에는 Whisper와 Piper 중 무엇이 더 낫습니까?',
            a: '둘은 경쟁 관계가 아니라 정반대의 역할을 합니다. Whisper는 음성을 텍스트로 변환하고(음성 인식), Piper는 비서의 텍스트 응답을 음성으로 변환합니다(음성 합성). 로컬 음성 비서에는 둘 다 필요하며 어느 한쪽만으로는 부족합니다 — Whisper가 입력 측을, Piper(또는 시스템 TTS)가 출력 측을 담당합니다. TTS 옵션만 비교하고 있다면, Piper는 가볍고 완전히 오프라인으로 작동하며 30개 이상 언어의 음성을 지원합니다. iOS/Android에 내장된 시스템 TTS가 또 다른 로컬 선택지입니다.',
          },
          {
            q: '로컬 Whisper는 클라우드 Whisper와 비교해 얼마나 정확합니까?',
            a: 'OpenAI 모델 카드에 따르면 깨끗한 LibriSpeech 음성에서 Whisper Small의 단어 오류율은 3.4%, Medium은 2.9%입니다. 호스팅 서비스는 더 큰 모델을 쓸 수 있으며, 실제 소음 음성은 로컬과 클라우드 모두에서 오류를 늘립니다. 긴 받아쓰기 전에 직접 녹음으로 시험하십시오.',
          },
          {
            q: '로컬 음성 비서가 Siri를 완전히 대체할 수 있습니까?',
            a: '아닙니다. 작은 모델의 범위 안에서 개인 질문, 초안, 요약은 처리합니다. 시스템 동작, Siri를 통한 HomeKit 제어, 웹 검색, 실시간 데이터는 추가 작업 없이는 지원되지 않습니다. 많은 사람이 둘 다 사용합니다.',
          },
          {
            q: 'CarPlay나 Android Auto에서 동작합니까?',
            a: '이 페이지의 구성으로는 되지 않습니다. iOS 26.4가 음성 대화형 앱용 CarPlay 범주를 추가했지만 단축어나 Termux 스크립트는 그런 앱이 아닙니다. 블루투스 버튼으로 음성만 실행할 수는 있습니다.',
          },
          {
            q: '손을 쓰지 않고 실행하려면?',
            a: 'iPhone은 동작 버튼(iPhone 15 Pro 이상)이나 "시리야, [단축어 이름]"을 사용합니다. Android는 Tasker 빠른 설정 타일, 블루투스 버튼, 일부 Galaxy의 측면 버튼 앱 바로가기를 사용합니다. 이 구성에는 상시 대기 호출어가 없습니다.',
          },
          {
            q: '여러 언어로 대화를 처리할 수 있습니까?',
            a: '네, 하지만 뉘앙스가 있습니다. Whisper는 입력 언어를 자동으로 감지하고 99개 언어를 지원합니다. 로컬 LLM은 다양합니다: Phi-4 Mini는 영어를 잘 처리하고 주요 유럽 언어를 합리적으로 처리합니다; Qwen3는 중국어를 포함한 강력한 다국어 지원을 가지고 있습니다; Gemma 3는 100개 이상의 언어를 지원합니다. TTS의 경우 Piper는 30개 이상의 언어에 음성이 있습니다; 시스템 TTS는 설치된 OS 언어 패키지에 따라 다릅니다. 대화 중간 언어 전환은 Whisper에서는 작동하지만 LLM을 혼란스럽게 할 수 있습니다.',
          },
          {
            q: '배경 소음이 로컬 음성 인식을 망칩니까?',
            a: '소음은 Whisper의 오류율을 높이며 작은 모델일수록 영향이 큽니다. 먼저 Small, 메모리가 충분하면 Medium을 써 보고, 마이크를 가까이 하며 음성 구간 감지를 사용하십시오.',
          },
          {
            q: '스마트 홈 기기와 로컬로 통합하려면 어떻게 합니까?',
            a: 'LLM 응답을 인텐트를 감지하는 파서를 통해 전달하고(예: "주방 불 끄기") 스마트 홈 허브의 API를 직접 호출하십시오 — Home Assistant는 로컬 IP에 REST API가 있으며, Apple HomeKit 통합은 단축어의 "홈 제어" 액션을 통해 작동합니다. 진정한 오프라인 파이프라인을 원한다면 클라우드 스마트 홈 통합(Alexa, Google Home)을 피하십시오.',
          },
          {
            q: '음성(TTS)을 바꿀 수 있습니까?',
            a: '네. Piper는 30개 이상의 언어로 내려받을 수 있는 음성이 많고 중간 품질 음성은 약 60 MB입니다. iOS는 손쉬운 사용에서 고품질 시스템 음성을 받을 수 있고 Android는 다른 TTS 엔진을 지원합니다. 음성 복제에는 별도 도구가 필요합니다.',
          },
          {
            q: '배터리 소모가 큽니까?',
            a: '네. 플래그십에서 대화 1시간당 25–40%, 하이브리드는 ~10–15%로 추정합니다. 가끔 하는 질문은 소모가 적습니다.',
          },
          {
            q: 'iOS나 Android 업데이트로 구성이 깨집니까?',
            a: '핵심 요소는 일반 앱이지만 단축어 동작은 바뀔 수 있고 Android는 Termux의 백그라운드 제한을 강화할 수 있습니다. iOS 27이나 Android 17 같은 큰 업데이트 뒤에는 비행기 모드 시험을 다시 하십시오.',
          },
          { q: "스마트폰용으로 Gemma 3보다 새로운 Gemma가 있나요?", a: "네. [Google의 발표](https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/)에 따르면 Google은 스마트폰과 기타 엣지 기기를 위한 소형 모델 E2B와 E4B가 포함된 Gemma 4를 출시했습니다. 이 페이지는 Gemma 3를 비교한 것이며, PromptQuorum은 Gemma 4 E2B와 E4B를 테스트하지 않았습니다." },
          {
            q: '개인정보 보호를 위한 오프라인 음성 비서 기능이 있는 스마트폰은?',
            a: '최신 iPhone은 타이머, 앱 실행 같은 기본 Siri 명령을 오프라인으로 처리하고, Android 휴대폰은 기기 내 음성 인식을 제공할 수 있습니다. 둘 다 완전한 오프라인 대화는 아닙니다. 대화를 원하면 Layla 같은 로컬 앱을 설치하거나 메모리가 충분한 휴대폰에 위 구성을 만들고 비행기 모드에서 시험하십시오.',
          },
          {
            q: 'Whisper는 LLM입니까?',
            a: '아닙니다. Whisper는 음성을 텍스트로 바꾸는 음성 인식 모델이며 질문에 답하지 않습니다. 로컬 음성 비서에서는 받아쓴 글을 Ollama나 휴대폰 앱의 Phi-4 Mini 같은 별도 LLM에 전달합니다.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[2026년 iPhone용 로컬 LLM 앱](/ko/power-local-llm/best-local-llm-apps-iphone-2026): iPhone 구성에 쓰는 PocketPal AI, Private LLM 등의 앱.',
          '[2026년 Android를 위한 최고의 로컬 LLM 앱](/ko/power-local-llm/best-local-llm-apps-android-2026) — Android 경로를 위한 기본 레이어 앱(Layla, Maid, MLC Chat, Termux + Ollama).',
          '[2026년 최고의 모바일 LLM 모델: Phi-4 Mini vs Gemma 3 vs SmolLM](/ko/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — 음성 스택의 모델 레이어; 품질 대 지연 절충점 벤치마크.',
          '[태블릿에서 AI 실행하는 방법: iPad 및 Android (2026)](/ko/power-local-llm/run-ai-on-tablet-ipad-android) — 더 큰 화면으로 음성 설정을 원하는 사용자를 위한 태블릿 동등물.',
          '[2026년 최고의 로컬 LLM](/ko/local-llms/best-local-llms-2026) — 하이브리드 설정에서 LLM을 선택하는 데 유용한 모든 하드웨어 계층을 다루는 광범위한 모델 권위.',
          '[2026년 로컬 LLM 소프트웨어 디렉토리](/ko/directory) — Whisper.cpp, WhisperKit, Piper TTS 및 기타 음성 스택 구성 요소의 디렉토리 항목.',
        ],
      },
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-06-12',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/voice-assistant-local-mobile-offline-overview-hero-pt.webp',
    title: 'Crie um assistente de voz local no seu telefone: Whisper + LLM local (sem nuvem) — 2026',
    seoTitle: 'Assistente de voz local Whisper LLM telefone 2026',
    intro:
      'Um assistente de voz totalmente offline no iPhone ou no Android combina três componentes: Whisper (ou o ditado no aparelho) para reconhecer a fala, um LLM local para a resposta e Piper ou a voz do sistema para falar. A PromptQuorum estima de 0,8 a 1,5 segundo do fim da fala até o primeiro som em celulares topo de linha. Este guia cobre os caminhos iPhone (Private LLM + Atalhos), Android (Layla ou Termux + whisper.cpp) e híbrido (reconhecimento no celular + Ollama em casa), com valores estimados de latência e bateria.',
    metaDescription:
      'IA de voz totalmente offline no iPhone e Android em 2026: Whisper STT + LLM local + Piper TTS. Configuração iPhone, Android e híbrida. Latência e bateria.',
    twitterDescription:
      'Monte um assistente de voz que funciona offline: reconhecimento no aparelho + LLM local + Piper ou voz do sistema. Configuração para iPhone e Android, com latência e bateria estimadas.',
    current_models_mentioned: [
      'Whisper Small',
      'Whisper Medium',
      'WhisperKit',
      'Phi-4 Mini',
      'Gemma 3 4B',
      'Piper TTS',
    ],
    current_hardware_mentioned: [
      'iPhone 17 Pro (A19 Pro)',
      'iPhone 16 Pro (A18 Pro, 8 GB RAM)',
      'Pixel 9 Pro (Tensor G4)',
      'Galaxy S25 Ultra (Snapdragon 8 Elite)',
      'OnePlus 13 (Snapdragon 8 Elite)',
    ],
    audience:
      'Usuários de telefone preocupados com privacidade que querem um substituto da Siri / Google Assistant que funcione inteiramente no dispositivo, incluindo viajantes, jornalistas, profissionais de saúde e desenvolvedores que estão criando fluxos de trabalho de voz offline.',
    readTime: '13 min de leitura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'local voice assistant',
    targetKeywords: [
      'assistente de voz local telefone',
      'Whisper offline iPhone',
      'Whisper LLM local Android',
      'substituto Siri offline',
      'Piper TTS móvel',
      'WhisperKit iOS',
      'Layla Android voz',
    ],
    leadAnswerBlock:
      '**Um assistente de voz totalmente offline precisa de três componentes: Whisper Small ou Medium (ou o ditado no aparelho) para reconhecer a fala, um LLM local de 3B a 4B (Phi-4 Mini ou Gemma 3 4B) para a resposta e Piper TTS ou a voz do sistema para o áudio.** No iPhone, um caminho prático é um atalho que dita sua pergunta, envia para o Private LLM e lê a resposta. No Android, o Layla reúne chat local com entrada de voz e leitura em voz alta, ou você monta a cadeia com Termux + whisper.cpp + Ollama. Para um modelo maior, use o caminho híbrido: o celular transcreve e envia o texto para um Mac ou PC com Ollama. As etapas no aparelho funcionam sem internet depois de baixar os modelos.',
    quickAnswerTop: {
      pt: {
        question: 'Você consegue criar um assistente de voz totalmente offline no seu telefone em 2026?',
        answer:
          'Sim. A cadeia é reconhecimento de fala (Whisper), um LLM local de 3B a 4B (Phi-4 Mini ou Gemma 3 4B) e Piper TTS ou a voz do sistema do iOS ou Android. No iPhone, um atalho encadeia ditado, Private LLM e leitura em voz alta. No Android, o Layla reúne chat local e voz, ou você monta a cadeia no Termux com whisper.cpp e Ollama. A PromptQuorum estima cerca de 0,9 a 1,6 segundo até o primeiro som em celulares topo de linha. No caminho híbrido, o reconhecimento fica no celular e só o texto vai para um computador em casa com um modelo maior.',
        bullets: [
          'Stack: Whisper (STT) + LLM local de 3B–4B + Piper ou TTS do sistema — tudo no dispositivo.',
          'iPhone: Atalhos (ditado) + Private LLM + voz do sistema iOS. Latência estimada ~0,9–1,4 s no 16 Pro.',
          'Android: Layla (tudo em um) ou Termux + whisper.cpp + Ollama. Latência estimada ~1,0–1,6 s em topo de linha recentes.',
          'Híbrido: o celular transcreve e envia o texto para o Ollama em casa, por exemplo com Llama 3.3 70B.',
          'Bateria (1 hora de conversa ativa, estimativa): ~25–35% no iPhone 16 Pro; ~25–40% em Android topo de linha.',
          'Whisper Small (466 MB) é um tamanho móvel prático: 3,4% de taxa de erro em áudio limpo LibriSpeech (ficha do modelo da OpenAI).',
          'Como regra prática, menos de 2 segundos até o primeiro som é utilizável; menos de 1 segundo parece nativo.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: 'Pontos-chave', anchor: '#key-takeaways' },
      { label: 'Fatos rápidos', anchor: '#quick-facts' },
      { label: 'Quais celulares têm voz offline?', anchor: '#built-in-voice' },
      { label: 'Qual stack de assistente de voz você deve criar?', anchor: '#which-stack' },
      { label: 'Comparação de stacks de assistente de voz', anchor: '#stack-comparison' },
      { label: 'O stack de três componentes: STT + LLM + TTS', anchor: '#the-stack' },
      { label: 'Configuração no iPhone: Atalhos + Private LLM', anchor: '#iphone-setup' },
      { label: 'Configuração no Android: Layla ou stack Termux (5–15 min)', anchor: '#android-setup' },
      { label: 'Configuração híbrida: STT no telefone + Ollama remoto', anchor: '#hybrid-setup' },
      { label: 'Orçamento de latência: para onde vão os segundos', anchor: '#latency-budget' },
      { label: 'Precisão e consumo de bateria durante 1 hora', anchor: '#accuracy-battery' },
      { label: 'Mãos livres: Shortcuts, Tasker, CarPlay, Android Auto', anchor: '#hands-free' },
      { label: 'Privacidade: realmente offline vs assistido pela nuvem', anchor: '#privacy' },
      { label: 'Erros comuns', anchor: '#common-mistakes' },
      { label: 'Fontes', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Leituras relacionadas', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**O stack totalmente offline é Whisper (STT) + LLM local de 3B–4B + Piper ou TTS do sistema.** Os três componentes são executados localmente no dispositivo uma vez instalados; sem chamadas à nuvem durante o uso.',
          '**iPhone: Atalhos + Private LLM + voz do sistema iOS é um caminho curto.** O atalho transforma sua pergunta em texto, o Private LLM escreve a resposta e o iOS a lê. Primeiro som estimado em ~0,9–1,4 segundo no iPhone 16 Pro.',
          '**Android: use o Layla ou monte a cadeia com Termux + whisper.cpp + Ollama.** O Layla é mais fácil; a montagem no Termux, mais flexível. Primeiro som estimado em ~1,0–1,6 segundo em topo de linha recentes.',
          '**O híbrido (reconhecimento no celular + Ollama remoto) permite um modelo maior.** O celular transcreve localmente e envia só o texto para um Mac ou PC rodando, por exemplo, Llama 3.3 70B. Precisa da sua rede doméstica.',
          '**Whisper Small (466 MB) é um tamanho móvel prático.** Em áudio limpo LibriSpeech, as fichas da OpenAI indicam taxa de erro de 3,4% para Small, 2,9% para Medium (1,5 GB) e 7,5% para Tiny (75 MB). Ruído aumenta os erros.',
          '**O gasto de bateria é alto: estimamos 25–35% por hora de conversa ativa em topo de linha.** No modo híbrido, só o reconhecimento e o áudio rodam no celular, ~10–15% por hora.',
          '**Isso substitui partes da Siri ou do Google Assistant para quem prefere processamento local.** Você abre mão de busca na web, casa inteligente na nuvem e da maioria das ações do sistema. Ganha um assistente que responde sem conexão e sem conta.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Fatos rápidos',
        items: [
          '**Motor STT:** Whisper.cpp (multiplataforma), WhisperKit (iOS, otimizado para Apple Neural Engine), Sherpa-ONNX (Android, runtime ONNX).',
          '**LLM:** Phi-4 Mini (3,8B) em telefones de ponta; Qwen3 1,7B ou SmolLM 2 1,7B em dispositivos mais antigos.',
          '**TTS:** Piper TTS (código aberto, GPL-3.0; uma voz de qualidade média tem cerca de 60 MB), voz do sistema iOS (AVSpeechSynthesizer), voz do sistema Android.',
          '**Apps para iPhone:** Private LLM (pago, compatível com Atalhos), PocketPal AI (grátis), Whisper Transcription (transcrição de arquivos).',
          '**Apps para Android:** Layla (tudo em um), Termux + whisper.cpp + Ollama, apps de demonstração do Sherpa-ONNX.',
          '**Meta de voz ao primeiro áudio:** menos de 2 segundos = "parece utilizável"; menos de 1 segundo = "parece nativo".',
          '**Bateria (1 hora ativa, estimativa da PromptQuorum):** iPhone 16 Pro ~25–35%; Pixel 9 Pro / Galaxy S25 Ultra ~25–40%.',
        ],
      },
      builtInVoice: {
        id: 'built-in-voice',
        title: 'Quais celulares trazem funções de voz offline?',
        content:
          '**iPhones e celulares Android têm algumas funções de voz no aparelho, mas o assistente integrado não é um parceiro de conversa completo offline.** Para perguntas abertas sem conexão, instale uma cadeia local e teste no modo avião.',
        items: [
          '**iPhone, Siri clássica:** desde o iOS 15, timers, alarmes, abrir apps, tocar música e alguns ajustes funcionam sem conexão; mensagens, clima e respostas da web precisam dela ([MacRumors](https://www.macrumors.com/how-to/use-on-device-siri-iphone-ipad)).',
          '**Siri AI:** lançada em 14 de setembro de 2026 como beta. A Apple informa que ela roda no aparelho e no Private Cloud Compute e que, no início, não está disponível no iPhone na UE nem na China ([Apple](https://www.apple.com/uk/newsroom/2026/09/siri-ai-a-profoundly-more-capable-and-personal-assistant-is-here/)). Não conte com ela para uso estritamente offline.',
          '**Android:** apps podem usar o reconhecimento de fala no aparelho do sistema quando o celular oferece ([referência do Android](https://developer.android.com/reference/android/speech/SpeechRecognizer)). O Google AI Edge Gallery ganhou reconhecimento e síntese de voz no aparelho ([Google](https://developers.googleblog.com/en/on-device-speech-recognition-and-text-to-speech-in-google-ai-edge-gallery/)).',
          '**Samsung Galaxy:** a Samsung informa que as funções de IA no aparelho funcionam no celular e as baseadas em nuvem precisam de conexão ([Samsung](https://www.samsung.com/ae/support/mobile-devices/how-to-distinguish-between-on-device-functions-and-cloud-based-functions-among-new-ai-features/)).',
        ],
      },
      whichStack: {
        id: 'which-stack',
        title: 'Qual stack de assistente de voz você deve criar?',
        image: '/images/voice-assistant-local-mobile-offline-decision-tree-en.svg',
        imageCaption:
          'Árvore de decisão: tudo no aparelho (iPhone Atalhos + Private LLM, ou Android Layla / Termux) para privacidade, híbrido (reconhecimento no celular + Ollama 70B em casa) ou assistente na nuvem para modelos maiores e dados ao vivo. Latência e bateria são estimativas.',
        content:
          '**Em um celular topo de linha, o normal é começar pelo caminho no aparelho.** Ele funciona offline e mantém áudio e texto no celular; estimamos menos de 1,5 segundo até o primeiro som. Escolha o híbrido se precisar de um modelo da classe 70B e aceitar depender da rede de casa.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Um assistente de voz offline combina reconhecimento de fala (Whisper), um LLM local de 3B a 4B (Phi-4 Mini ou Gemma 3 4B) e Piper ou a voz do sistema; primeiro som estimado em 0,9–1,6 segundo em topo de linha.',
          },
          {
            type: 'plain-terms',
            text: 'Um assistente de voz faz três coisas: transformar sua fala em texto, gerar uma resposta e falar. As três podem rodar no celular sem internet. Estimamos o ciclo em cerca de 1 segundo em um topo de linha recente.',
          },
        ],
        decisionBlock: {
          title: 'Decisão: qual stack de assistente de voz?',
          localIf: [
            'Você quer privacidade total e funcionamento offline → totalmente no dispositivo (caminho iPhone ou Android)',
            'Você viaja com frequência e quer voz em aviões / áreas sem sinal → totalmente no dispositivo',
            'Você é jornalista, profissional de saúde ou advogado → totalmente no dispositivo para confidencialidade de fontes / pacientes / clientes',
            'Você é desenvolvedor criando um protótipo de fluxo de trabalho de voz offline → totalmente no dispositivo',
          ],
          cloudIf: [
            'Você precisa de qualidade de modelo 70B+ (raciocínio complexo) → caminho híbrido (STT no telefone + Ollama remoto em casa)',
            'Você precisa de busca na web em tempo real ou dados ao vivo → assistente na nuvem (não há equivalente local em 2026)',
            'Você precisa de integração profunda com nuvens proprietárias (Google Calendar, iCloud, etc.) → continue usando Siri / Google Assistant para essas tarefas',
          ],
          quick: [
            'Caminho curto no iPhone: Atalhos + Private LLM + voz do iOS',
            'Caminho mais simples no Android: Layla (stack integrado)',
            'Melhor qualidade: híbrido (STT no telefone + Ollama em casa 70B)',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: 'Comece pelo caminho totalmente no dispositivo mesmo que eventualmente queira a abordagem híbrida. A configuração no dispositivo ensina as partes móveis (STT, LLM, TTS) e funciona sem dependência de um servidor em casa. Uma vez que estiver funcionando, trocar a chamada ao LLM de local para uma URL remota do Ollama é uma mudança de uma linha.',
          },
        ],
      },
      stackComparison: {
        id: 'stack-comparison',
        title: 'Comparação de stacks de assistente de voz',
        content:
          '**Três cadeias com prioridades diferentes: um único app (Layla), ferramentas da Apple (Atalhos + Private LLM) ou tamanho do modelo (híbrido).** As três mantêm o reconhecimento e a voz no celular; o híbrido só leva o LLM para um computador em casa.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'No iPhone, Atalhos + Private LLM + voz do iOS; no Android, Layla em um único app; para um modelo maior, híbrido (reconhecimento no celular + Ollama em casa).',
          },
          {
            type: 'plain-terms',
            text: 'Os números de latência abaixo são voz ao primeiro áudio — o tempo desde quando você para de falar até o assistente começar a responder. Menos de 2 segundos parece utilizável; menos de 1 segundo parece nativo. A bateria é a porcentagem consumida em 1 hora de conversa ativa de mão dupla.',
          },
        ],
        columns: ['Stack', 'Latência (voz → primeiro áudio)', 'Bateria (1 h ativa)', 'Ideal para'],
        rows: [
          { 'Stack': 'iPhone (Atalhos + Private LLM)', 'Latência (voz → primeiro áudio)': '~0,9–1,4 s (estimado, 16 Pro)', 'Bateria (1 h ativa)': '~25–35% (estimado)', 'Ideal para': 'Usuários de iOS, ferramentas nativas' },
          { 'Stack': 'Android (Layla, tudo em um)', 'Latência (voz → primeiro áudio)': '~1,0–1,6 s (estimado)', 'Bateria (1 h ativa)': '~25–40% (estimado)', 'Ideal para': 'Android com um só app' },
          { 'Stack': 'Android (Termux + whisper.cpp + Ollama)', 'Latência (voz → primeiro áudio)': '~1,2–2,0 s (estimado)', 'Bateria (1 h ativa)': '~30–40% (estimado)', 'Ideal para': 'Controle total' },
          { 'Stack': 'Híbrido (celular + Ollama 70B)', 'Latência (voz → primeiro áudio)': '~1,5–2,5 s (estimado, Wi-Fi)', 'Bateria (1 h ativa)': '~10–15% (estimado)', 'Ideal para': 'Modelos grandes na rede local' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'O primeiro token do LLM costuma dominar a latência, não o Whisper nem o TTS. Um modelo menor (Qwen3 1.7B no lugar do Phi-4 Mini) reduz, pela nossa estimativa, de ~600 ms para ~250 ms. Em troca, as respostas são mais curtas e menos detalhadas.',
          },
        ],
      },
      theStack: {
        id: 'the-stack',
        title: 'O stack de três componentes: STT + LLM + TTS',
        content:
          '**Voz em texto, o LLM e texto em voz são três componentes independentes que você pode trocar individualmente.** Otimizar qualquer um deles (Whisper menor, LLM mais rápido, TTS com menor latência) reduz a latência total.',
        items: [
          '**STT: Whisper.cpp / WhisperKit / Sherpa-ONNX.** Whisper Small (466 MB) é um tamanho móvel prático; a ficha da OpenAI indica 3,4% de taxa de erro (WER) em áudio limpo LibriSpeech. O Medium (1,5 GB) chega a 2,9%, mas é mais lento. O Tiny (75 MB, 7,5%) é rápido, mas pior com ruído. O WhisperKit roda Whisper em hardware da Apple.',
          '**LLM: Phi-4 Mini, Gemma 3 4B, Llama 3.2 3B.** O Phi-4 Mini (3.8B, cerca de 2,5 GB em Q4_K_M) é uma escolha comum em topo de linha. Estimamos ~400–800 ms até o primeiro token em um prompt curto no iPhone 16 Pro. Em aparelhos antigos, o Qwen3 1.7B é mais rápido, com respostas mais curtas e simples.',
          '**TTS: Piper ou voz do sistema.** O [Piper](https://github.com/OHF-Voice/piper1-gpl) é de código aberto e tem vozes em mais de 30 idiomas; os pacotes oficiais cobrem Linux, macOS e Windows, e o Sherpa-ONNX roda vozes do Piper em celulares. A voz do sistema (AVSpeechSynthesizer no iOS, TextToSpeech no Android) não exige instalação.',
          '**Detecção de atividade de voz (VAD).** A maioria dos apps usa Silero VAD ou webrtcvad para detectar quando você para de falar. Uma janela de silêncio de 200–500 ms é o limite típico de fim de fala. Curta demais → corta você no meio da frase; longa demais → adiciona latência. 300 ms é um valor padrão razoável.',
          '**O pipeline completo:** captura do microfone → VAD detecta o fim da fala → Whisper transcreve → o LLM gera a resposta → o TTS fala. Enviar os tokens ao TTS à medida que chegam permite começar a falar antes de a resposta terminar; esperar a resposta completa acrescenta um atraso perceptível.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Se a cadeia parecer lenta, meça cada etapa: (microfone → fim do STT), (fim do STT → primeiro token), (primeiro token → primeiro áudio TTS). Em geral uma etapa domina. Na estimativa desta página, a mais longa é o tempo até o primeiro token do LLM (~400–800 ms). Um LLM menor reduz a latência percebida.',
          },
        ],
      },
      iphoneSetup: {
        id: 'iphone-setup',
        title: 'Configuração no iPhone: Atalhos + Private LLM',
        content:
          '**Um caminho offline curto no iPhone é um único atalho: ditar a pergunta, enviar ao Private LLM e ouvir a resposta.** O Private LLM cita suporte a Siri e Atalhos na descrição da App Store e custa R$ 29,90 em pagamento único (preço em 12 de dezembro de 2026). A PromptQuorum não testou esta cadeia de atalho específica.',
        numberedItems: [
          'Instale o [Private LLM](https://apps.apple.com/br/app/id6448106860) pela App Store (R$ 29,90, pagamento único) e baixe um modelo adequado ao seu iPhone, por exemplo baseado em Phi-4 ou Qwen 3.',
          'Para reconhecer a fala, use a ação "Ditar Texto" do Atalhos ou um app Whisper. Desenvolvedores podem partir do [WhisperKit, agora parte do SDK de código aberto da Argmax](https://github.com/argmaxinc/argmax-oss-swift).',
          'Crie um atalho com três ações: (1) Ditar Texto, (2) a ação do Private LLM com o texto ditado como prompt, (3) Falar Texto com a resposta.',
          'Atribua o atalho ao botão de ação (iPhone 15 Pro ou mais novo), a um widget da tela bloqueada ou chame-o pelo nome com a Siri.',
          'Ative o modo avião e execute uma vez. Se o ditado falhar offline, talvez seu idioma ou aparelho não tenha ditado local; use um app Whisper nessa etapa.',
          'Observação: o [LLM Farm](https://github.com/guinmoon/LLMFarm), alternativa de código aberto, informa no GitHub que está temporariamente indisponível na App Store e no TestFlight.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Nem todo app de chat oferece ação no Atalhos. O PocketPal AI é uma opção gratuita para chat digitado offline; confira as funções atuais antes de montar o atalho em torno de um app.',
          },
        ],
      },
      androidSetup: {
        id: 'android-setup',
        title: 'Configuração no Android: Layla ou stack Termux (5–15 min)',
        content:
          '**Dois caminhos no Android: Layla (um app) ou Termux + whisper.cpp + Ollama (manual, mais controle).** Ambos rodam offline depois de baixar os modelos.',
        items: [
          '**Caminho A: Layla.** Instale o [Layla](https://play.google.com/store/apps/details?id=com.layla&hl=pt-BR), baixe um modelo e use o aperte para falar com respostas faladas; segundo o desenvolvedor, [os dois rodam no aparelho](https://blog.layla-network.ai/post/layla-chat-screen-explained). O motor de reconhecimento não é informado. A página na Play pede um celular topo de linha com 8 GB de RAM ou mais.',
          '**Caminho B — Stack Termux (15 min):**',
          'Instale o Termux pelo F-Droid ou GitHub (o projeto Termux trata a versão da Google Play como experimental).',
          'No Termux: `pkg update && pkg install git cmake clang ffmpeg termux-api` (instale também o app Termux:API para o microfone).',
          'Compile o whisper.cpp: `git clone https://github.com/ggml-org/whisper.cpp && cd whisper.cpp && cmake -B build && cmake --build build -j --config Release`, depois `sh ./models/download-ggml-model.sh small`. O executável é `build/bin/whisper-cli`.',
          'Instale o Ollama pelo repositório do Termux: `pkg install ollama`. Rode `ollama serve` e, em uma segunda sessão, `ollama pull phi4-mini`.',
          'Saída de voz: `termux-tts-speak` usa a voz do sistema Android. O `pip install piper-tts` não traz pacote pronto para Android e pode falhar ao compilar no Termux.',
          'Ligue as etapas com um script curto: grave com `termux-microphone-record`, converta para WAV de 16 kHz com ffmpeg, rode `whisper-cli`, envie o texto ao Ollama em localhost:11434 e leia a resposta. O Tasker ou o Termux:Widget podem disparar o script.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'No caminho B, crie com o Termux:Widget um atalho na tela inicial que rode o script. Um botão Bluetooth ou um bloco rápido do Tasker também servem.',
          },
        ],
      },
      hybridSetup: {
        id: 'hybrid-setup',
        title: 'Configuração híbrida: STT no telefone + Ollama remoto',
        content:
          '**O stack híbrido move apenas a chamada ao LLM para um computador em casa, mantendo o STT e o TTS no dispositivo.** Isso dá acesso a modelos de classe 70B (Llama 3.3 70B, Qwen2.5-Coder 32B) enquanto preserva a privacidade do áudio (que nunca sai do telefone — apenas a transcrição de texto é enviada pelo seu Wi-Fi doméstico).',
        numberedItems: [
          'No computador de casa, instale o Ollama e rode `ollama pull llama3.3:70b`. O download tem 43 GB e não cabe em uma única GPU de 24 GB: planeje cerca de 48 GB de memória de GPU ou um Mac com 64 GB de memória unificada. Com 24 GB, escolha um modelo menor como `qwen3:32b`.',
          'Libere o Ollama na sua rede local com `OLLAMA_HOST=0.0.0.0:11434 ollama serve` e anote o IP local (por exemplo 192.168.1.20). O Ollama não tem senha: faça isso apenas em rede confiável e nunca abra a porta para a internet.',
          'No telefone, configure o seu pipeline de assistente de voz (Atalho do iOS ou Tasker do Android) para enviar a transcrição do Whisper via HTTP POST para `[192.168.1.20:11434/api/generate](http://192.168.1.20:11434/api/generate)` em vez da chamada ao LLM local.',
          'O TTS continua sendo executado no telefone (Piper ou voz do sistema) usando o texto de resposta do computador de casa.',
          'Resultado: o reconhecimento roda no celular, o computador escreve a resposta e o celular a fala. Estimamos ~1,5–2,5 segundos no total; hardware e rede mudam isso.',
        ],
        promptExamples: [
          {
            label: 'Atalho do iOS: assistente de voz híbrido (acionamento com o Botão de Ação)',
            text: '1. Ditar Texto → saída: transcrição.\n2. Obter Conteúdo da URL → URL: [192.168.1.20:11434/api/generate](http://192.168.1.20:11434/api/generate), método: POST, corpo JSON: {"model":"llama3.3:70b","prompt":"[transcrição]","stream":false} → saída: resposta.\n3. Extrair o campo "response".\n4. Falar Texto → voz do sistema iOS.\nAtribua ao botão de ação.',
          },
          {
            label: 'Tasker: assistente de voz híbrido no Android',
            text: '1. Variável: %TRANSCRIPT = (saída do whisper-cli no áudio gravado).\n2. HTTP Request: URL [192.168.1.20:11434/api/generate](http://192.168.1.20:11434/api/generate), método POST, corpo {"model":"llama3.3:70b","prompt":"%TRANSCRIPT","stream":false}.\n3. Variável: %REPLY = (campo "response" do JSON).\n4. Say: %REPLY (voz do sistema Android).\nDispare por bloco rápido ou botão Bluetooth.',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Para reduzir a latência no modo híbrido, ative o streaming do Ollama (`"stream":true`) e envie os tokens ao TTS à medida que chegam, sem esperar a resposta completa. O app Atalhos do iOS não faz streaming nativamente, mas um pequeno plugin do Tasker ou um app próprio faz. O primeiro som pode chegar antes, mesmo com o mesmo tempo total.',
          },
        ],
      },
      latencyBudget: {
        id: 'latency-budget',
        title: 'Orçamento de latência: para onde vão os segundos',
        image: '/images/voice-assistant-local-mobile-offline-latency-budget-en.svg',
        imageCaption:
          'Orçamento de latência estimado no iPhone 16 Pro: detecção do fim da fala 250 ms, reconhecimento 200 ms, primeiro token do LLM 700 ms (maior parcela), primeiro áudio 150 ms; total de cerca de 1,3 segundo.',
        content:
          '**Em topo de linha, a espera pelo primeiro token do LLM é a maior parte do atraso, cerca de metade pela nossa estimativa.** Os números abaixo são estimativas da PromptQuorum, não medições.',
        columns: ['Passo', 'Tempo (iPhone 16 Pro)', 'Notas'],
        rows: [
          { 'Passo': 'Detecção de fim de fala VAD', 'Tempo (iPhone 16 Pro)': '~200–500 ms', 'Notas': 'Ajustável; 300 ms por padrão. Conta na latência percebida.' },
          { 'Passo': 'Whisper Small STT (fala de 5 seg)', 'Tempo (iPhone 16 Pro)': '~150–300 ms', 'Notas': 'O WhisperKit usa o Apple Neural Engine; a velocidade depende do modelo e do telefone.' },
          { 'Passo': 'Tempo até o primeiro token do LLM (Phi-4 Mini)', 'Tempo (iPhone 16 Pro)': '~400–800 ms', 'Notas': 'Maior contribuinte. Modelo menor = mais rápido.' },
          { 'Passo': 'Primeiro áudio do TTS (Piper ou sistema)', 'Tempo (iPhone 16 Pro)': '~100–200 ms', 'Notas': 'Depende da voz; teste as duas.' },
          { 'Passo': 'Total voz ao primeiro áudio', 'Tempo (iPhone 16 Pro)': '~0,9–1,4 seg', 'Notas': 'Menos de 2 seg = "parece utilizável"; menos de 1 seg = "parece nativo".' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Para ficar abaixo de 1 segundo, combine Whisper Tiny, Qwen3 1.7B e a voz do sistema; estimamos ~600–800 ms no iPhone 16 Pro. Em troca, respostas mais fracas e mais erros de transcrição com ruído.',
          },
        ],
      },
      accuracyBattery: {
        id: 'accuracy-battery',
        title: 'Precisão e consumo de bateria durante 1 hora',
        content:
          '**As fichas da OpenAI indicam, em áudio limpo LibriSpeech, taxa de erro de 3,4% para o Whisper Small e 2,9% para o Medium.** O consumo em 1 hora de conversa ativa é estimado em ~25–35% (iPhone 16 Pro) e ~25–40% (Android topo de linha).',
        items: [
          '**Taxa de erro do Whisper em LibriSpeech limpo (menor é melhor):** Tiny 7,5%, Small 3,4%, Medium 2,9% (fichas [Tiny](https://huggingface.co/openai/whisper-tiny), [Small](https://huggingface.co/openai/whisper-small), [Medium](https://huggingface.co/openai/whisper-medium)). A PromptQuorum não mediu áudio com ruído; espere mais erros.',
          '**Nuvem ou local:** serviços hospedados podem rodar modelos maiores que os de um celular, em condições de medição diferentes. Compare com suas próprias gravações.',
          '**Bateria (1 hora de conversa ativa, tela ligada, estimativa da PromptQuorum):** iPhone 16 Pro ~25–35%; iPhone 17 Pro ~22–30%; Pixel 9 Pro ~30–40%; Galaxy S25 Ultra ~28–38%. Híbrido ~10–15%.',
          '**Calor:** sessões longas com o LLM esquentam o celular, e o controle térmico deixa as respostas mais lentas. Quando começa depende do aparelho, da capa e da temperatura.',
          '**Em sessões longas:** carregue o celular, deixe-o sobre uma superfície firme ou passe para o modo híbrido.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Planeje recarregar em sessões longas: estimamos até 40% de bateria por hora de voz totalmente local. O modo híbrido alivia o celular.',
          },
        ],
      },
      handsFree: {
        id: 'hands-free',
        title: 'Mãos livres: Shortcuts, Tasker, CarPlay, Android Auto',
        content:
          '**A ativação mãos livres depende do mecanismo de acionamento, não do stack de voz.** O iOS usa Atalhos com o Botão de Ação ou "E aí Siri, executar [atalho]"; o Android usa Tasker com a tecla lateral, um bloco rápido ou botões Bluetooth.',
        items: [
          '**Botão de Ação do iPhone (iPhone 15 Pro e mais recentes):** atribua a ele o Atalho de voz e mantenha-o pressionado para executar. Assim não é preciso acordar a Siri.',
          '**iPhone "E aí Siri, executar [nome do atalho]":** primeiro a Siri inicia e depois roda o Atalho, um passo a mais do que com o Botão de Ação. Funcionar com o telefone bloqueado depende dos ajustes da Siri.',
          '**Botão lateral do Android e ajustes:** em celulares Galaxy, o botão lateral pode abrir um app, por exemplo um atalho do Tasker. As opções variam por modelo e versão.',
          '**Bloco rápido do Tasker no Android:** adicione um bloco rápido ao painel de notificações que execute o script de voz. Acionamento com dois deslizamentos a partir da tela de bloqueio.',
          '**Botões Bluetooth (por exemplo, Flic, botões de mídia genéricos):** pareie com o iOS ou Android, configure para acionar o Atalho de voz / tarefa do Tasker. Verdadeiramente mãos livres (botão em uma mesa, no volante, em um bolso).',
          '**CarPlay / Android Auto:** o iOS 26.4 adicionou uma categoria do CarPlay para [apps de conversa por voz](https://9to5mac.com/2026/02/18/ios-26-4-adds-support-for-voice-based-ai-apps-to-carplay/); desenvolvedores precisam de autorização da Apple. As montagens com Atalhos e Termux desta página não são apps de CarPlay nem de Android Auto.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'No carro, um botão Bluetooth pode disparar o atalho ou a tarefa do Tasker, só com áudio. Configure com o carro parado e siga as regras de uso do celular ao volante.',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade: realmente offline vs assistido pela nuvem',
        content:
          '**Um assistente de voz é "realmente offline" somente se o áudio do microfone, as transcrições e o áudio do TTS permanecerem no dispositivo sem nenhuma chamada de rede.** Um app anunciado como "privado" ainda pode enviar transcrições ou telemetria para a nuvem — verifique com o modo avião ou um monitor de rede antes de confiar.',
        items: [
          '**Como verificar "realmente offline":** coloque o telefone no modo avião e use o assistente. Se ele funcionar com qualidade plena, é realmente offline. Se degradar ou falhar, algum passo depende de um serviço na nuvem.',
          '**Captura de áudio:** Whisper, WhisperKit e Sherpa-ONNX transcrevem no aparelho. Se as gravações são guardadas ou apagadas depende do app ou script em volta.',
          '**Inferência do LLM:** um modelo local responde no celular sem enviar o prompt a um servidor. Recursos apoiados em nuvem, como a Siri AI, que também usa o Private Cloud Compute da Apple, são outro caso; deixe-os fora de uma montagem estritamente offline.',
          '**TTS:** o Piper e o TTS do sistema são totalmente no dispositivo. Algumas vozes "premium" na nuvem (ElevenLabs, OpenAI TTS) exigem enviar o texto de resposta para um servidor — evite-as para uso verdadeiramente offline.',
          '**Postura de privacidade do caminho híbrido:** no modo híbrido, o áudio permanece no telefone (Whisper local), mas a transcrição de texto é enviada ao seu servidor Ollama em casa pelo seu Wi-Fi doméstico. Isso é apenas rede local, não nuvem — os dados permanecem dentro da sua rede. Aceitável para a maioria dos usuários preocupados com privacidade; não equivalente a totalmente no dispositivo para os modelos de ameaça mais rigorosos.',
          '**Sobre os apps:** whisper.cpp e o WhisperKit da Argmax são de código aberto. O Layla informa que chat local e voz rodam no aparelho e oferece um modo de nuvem separado. Private LLM e PocketPal AI rodam modelos no aparelho. Confira cada um no modo avião.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Se funcionar offline for crítico (proteção de fontes, saúde, direito), prefira peças de código aberto que você possa inspecionar, como whisper.cpp e Ollama no Termux, e verifique o tráfego de rede. Apps fechados podem ganhar recursos de nuvem em atualizações. Rodar localmente não basta, por si só, para cumprir o sigilo profissional ou as obrigações de proteção de dados; isto não é aconselhamento jurídico.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erros comuns',
        items: [
          '**Usar o Whisper Tiny para tudo.** O Tiny é rápido, mas erra mais (7,5% contra 3,4% de WER do Small em áudio limpo), e o ruído soma. Use o Small no dia a dia.',
          '**Esperar a resposta completa do LLM antes de iniciar o TTS.** Isso acrescenta um atraso perceptível. Envie os tokens ao TTS à medida que chegam e toque o áudio após a primeira frase, não após a resposta toda.',
          '**Rodar um LLM no telefone em ambiente quente.** Sol direto ou um carro quente podem acionar a limitação térmica, que desacelera a geração e aumenta a latência. Use o modo híbrido ou mantenha o telefone fresco.',
          '**Confiar em "privado" sem verificar.** "Privado" e "local" na página de um produto são alegações, não provas: um app que processa localmente ainda pode enviar análises, baixar atualizações ou recorrer à transcrição na nuvem. Verifique no modo avião antes de um uso sensível.',
          '**Montar a cadeia no Termux em um celular com pouca RAM.** O reconhecimento e um modelo de 2,5 GB precisam de vários GB livres ao mesmo tempo; o Android pode encerrar o processo. Com 6 GB, use um modelo menor.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          'whisper.cpp: [github.com/ggml-org/whisper.cpp](https://github.com/ggml-org/whisper.cpp) (compilação e tamanhos de modelos).',
          'SDK de código aberto da Argmax com WhisperKit: [github.com/argmaxinc/argmax-oss-swift](https://github.com/argmaxinc/argmax-oss-swift).',
          'Piper TTS: [github.com/OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl) (repositório atual; o antigo rhasspy/piper está arquivado).',
          'Fichas dos modelos Whisper: [huggingface.co/openai/whisper-small](https://huggingface.co/openai/whisper-small).',
          'Private LLM: [página na App Store](https://apps.apple.com/br/app/id6448106860). LLM Farm: [github.com/guinmoon/LLMFarm](https://github.com/guinmoon/LLMFarm).',
          'Layla: [layla-network.ai](https://www.layla-network.ai/) e [Google Play](https://play.google.com/store/apps/details?id=com.layla&hl=pt-BR).',
          'Tamanhos do Llama 3.3: [ollama.com/library/llama3.3](https://ollama.com/library/llama3.3).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O que é melhor para um assistente de voz local: Whisper ou Piper?',
            a: 'Eles não são concorrentes — fazem tarefas opostas. O Whisper converte sua voz em texto (reconhecimento de voz); o Piper converte a resposta em texto do assistente em voz (síntese de voz). Um assistente de voz local precisa dos dois, não de um no lugar do outro: o Whisper cuida da entrada, o Piper (ou o TTS do sistema) cuida da saída. Se você está comparando opções de TTS especificamente, o Piper é leve, funciona totalmente offline e tem vozes em mais de 30 idiomas — o TTS do sistema embutido no iOS/Android é a outra opção local.',
          },
          {
            q: 'Qual a precisão do Whisper local em relação ao Whisper na nuvem?',
            a: 'As fichas da OpenAI indicam taxa de erro de 3,4% para o Whisper Small e 2,9% para o Medium em áudio limpo LibriSpeech. Serviços hospedados podem usar modelos maiores, e áudio real com ruído aumenta os erros no local e na nuvem. Teste com suas gravações antes de ditar textos longos.',
          },
          {
            q: 'Um assistente de voz local substitui a Siri?',
            a: 'Não. Ele atende perguntas privadas, rascunhos e resumos dentro dos limites de um modelo pequeno. Ações do sistema, HomeKit pela Siri, busca na web e dados ao vivo não são cobertos sem trabalho extra. Muita gente mantém os dois.',
          },
          {
            q: 'Funciona com CarPlay ou Android Auto?',
            a: 'Não com as montagens desta página. O iOS 26.4 adicionou uma categoria do CarPlay para apps de conversa por voz, mas um atalho ou script do Termux não é um deles. Um botão Bluetooth pode disparar sua montagem só com áudio.',
          },
          {
            q: 'Como acionar sem as mãos?',
            a: 'iPhone: botão de ação (iPhone 15 Pro ou mais novo) ou "E aí Siri, [nome do atalho]". Android: bloco rápido do Tasker, botão Bluetooth ou, em alguns Galaxy, um atalho no botão lateral. Essas montagens não têm palavra de ativação em escuta permanente.',
          },
          {
            q: 'Ele consegue lidar com conversas em vários idiomas?',
            a: 'Sim, mas com ressalvas. O Whisper detecta automaticamente o idioma de entrada e suporta 99 idiomas. Os LLMs locais variam: o Phi-4 Mini lida bem com o inglês e razoavelmente com os principais idiomas europeus; o Qwen3 tem forte suporte multilíngue incluindo o chinês; o Gemma 3 suporta mais de 100 idiomas. Para TTS, o Piper tem vozes em mais de 30 idiomas; o TTS do sistema depende dos pacotes de idioma do sistema operacional que você tem instalados. A troca de idioma no meio da conversa funciona no Whisper mas pode confundir o LLM.',
          },
          {
            q: 'O ruído de fundo atrapalha o reconhecimento local?',
            a: 'O ruído aumenta a taxa de erro do Whisper, principalmente nos modelos menores. Tente primeiro o Small e o Medium se houver memória, aproxime o microfone e use detecção de voz.',
          },
          {
            q: 'Como integro com dispositivos de casa inteligente de forma local?',
            a: 'Passe a resposta do LLM por um analisador que detecte intenções (por exemplo, "apagar as luzes da cozinha") e chame diretamente a API do seu hub de casa inteligente local — o Home Assistant tem uma API REST no seu IP local, e a integração com o Apple HomeKit funciona pelas ações "Controlar a casa" dos Atalhos. Evite as integrações de casa inteligente na nuvem (Alexa, Google Home) se você quiser um pipeline totalmente offline.',
          },
          {
            q: 'Posso personalizar a voz (TTS)?',
            a: 'Sim. O Piper tem muitas vozes para baixar em mais de 30 idiomas; uma voz de qualidade média tem cerca de 60 MB. O iOS permite baixar vozes do sistema melhores em Acessibilidade, e o Android aceita outros motores TTS. Clonar voz exige outra cadeia de ferramentas.',
          },
          {
            q: 'A bateria sofre muito?',
            a: 'Sim. Estimamos 25–40% por hora de conversa ativa em topo de linha e ~10–15% no híbrido. Perguntas ocasionais gastam pouco.',
          },
          {
            q: 'Uma atualização do iOS ou Android quebra a montagem?',
            a: 'As peças principais são apps comuns, mas ações do Atalhos podem mudar e o Android pode endurecer limites em segundo plano para o Termux. Depois de uma atualização grande como iOS 27 ou Android 17, repita o teste no modo avião.',
          },
          { q: "Existe um Gemma mais recente que o Gemma 3 para celulares?", a: "Sim. Segundo [o anúncio do Google](https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/), o Google lançou o Gemma 4, que inclui os modelos pequenos E2B e E4B criados para celulares e outros dispositivos de borda. Esta página compara o Gemma 3, e a PromptQuorum não testou o Gemma 4 E2B nem o E4B." },
          {
            q: 'Qual smartphone tem funções de assistente de voz offline para privacidade?',
            a: 'iPhones recentes atendem offline comandos básicos da Siri, como timers e abrir apps, e celulares Android podem oferecer reconhecimento de fala no aparelho. Nenhum é uma conversa completa offline. Para isso, adicione um app local como o Layla ou monte a cadeia acima em um celular com memória suficiente e teste no modo avião.',
          },
          {
            q: 'O Whisper é um LLM?',
            a: 'Não. O Whisper é um modelo de reconhecimento de fala: transforma áudio em texto e não responde perguntas. Em um assistente de voz local, ele entrega a transcrição a um LLM separado, por exemplo o Phi-4 Mini no Ollama ou em um app do celular.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Best Local LLM Apps para iPhone 2026](/pt/power-local-llm/best-local-llm-apps-iphone-2026): apps como PocketPal AI e Private LLM para o caminho do iPhone.',
          '[Melhores apps de LLM local para Android em 2026](/pt/power-local-llm/best-local-llm-apps-android-2026) — apps da camada base (Layla, Maid, MLC Chat, Termux + Ollama) para o caminho no Android.',
          '[Melhores modelos LLM para celular em 2026: Phi-4 Mini vs Gemma 3 vs SmolLM](/pt/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — camada de modelo do stack de voz; benchmarks e compromissos de qualidade vs latência.',
          '[Como executar IA em um tablet: iPad e Android (2026)](/pt/power-local-llm/run-ai-on-tablet-ipad-android) — equivalente em tablet para usuários que querem uma configuração de voz com tela maior.',
          '[Melhores LLMs locais em 2026](/pt/local-llms/best-local-llms-2026) — autoridade de modelos mais ampla cobrindo todos os níveis de hardware, útil para escolher o LLM na configuração híbrida.',
          '[Diretório de software LLM local 2026](/pt/directory) — entradas do diretório para Whisper.cpp, WhisperKit, Piper TTS e outros componentes do stack de voz.',
        ],
      },
    },
  },

  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-06-12',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/voice-assistant-local-mobile-offline-overview-hero-ar.webp',
    title: 'أنشئ مساعدًا صوتيًا محليًا على هاتفك: ⁨Whisper + LLM⁩ محلي (بدون سحابة) — ⁨2026⁩',
    seoTitle: 'مساعد صوتي محلي ⁨Whisper + LLM⁩ للهاتف ⁨2026⁩',
    intro:
      'يتكون المساعد الصوتي الذي يعمل دون اتصال على iPhone أو Android من ثلاثة أجزاء: Whisper (أو الإملاء على الجهاز) للتعرّف على الكلام، ونموذج LLM محلي للإجابة، وPiper أو صوت النظام للنطق. تقدّر PromptQuorum أن أول صوت يصل بعد 0.8–1.5 ثانية من انتهاء كلامك على الهواتف الرائدة. يغطي هذا الدليل مسار iPhone (Private LLM مع الاختصارات) ومسار Android (Layla أو Termux مع whisper.cpp) والمسار الهجين (التعرّف على الهاتف وOllama في المنزل)، مع أرقام تقديرية للتأخير والبطارية.',
    metaDescription:
      'Whisper STT محلي + LLM على الجهاز + Piper TTS أو صوت النظام على iPhone وAndroid، مع مسار هجين عبر Ollama. زمن الاستجابة والبطارية والخصوصية.',
    twitterDescription:
      'أنشئ مساعدًا صوتيًا يعمل دون اتصال: تعرّف على الكلام على الجهاز مع LLM محلي وPiper أو صوت النظام. إعداد iPhone وAndroid مع تقديرات للتأخير والبطارية.',
    current_models_mentioned: [
      'Whisper Small',
      'Whisper Medium',
      'WhisperKit',
      'Phi-4 Mini',
      'Gemma 3 4B',
      'Piper TTS',
    ],
    current_hardware_mentioned: [
      'iPhone 17 Pro (A19 Pro)',
      'iPhone 16 Pro (A18 Pro, 8 GB RAM)',
      'Pixel 9 Pro (Tensor G4)',
      'Galaxy S25 Ultra (Snapdragon 8 Elite)',
      'OnePlus 13 (Snapdragon 8 Elite)',
    ],
    audience:
      'مستخدمو الهواتف المهتمون بالخصوصية الذين يريدون بديلاً لـ Siri / Google Assistant يعمل بالكامل على الجهاز، بمن فيهم المسافرون والصحفيون والمهنيون الصحيون والمطورون الذين يبنون سير عمل صوتية دون اتصال.',
    readTime: '13 دقيقة قراءة',
    educationalLevel: 'Intermediate',
    primaryTerm: 'مساعد صوتي محلي',
    targetKeywords: [
      'مساعد صوتي محلي هاتف',
      'whisper offline iphone',
      'whisper llm محلي android',
      'بديل siri دون اتصال',
      'piper tts جوال',
      'whisperkit ios',
      'layla android صوت',
    ],
    leadAnswerBlock:
      '**يحتاج المساعد الصوتي العامل دون اتصال إلى ثلاثة مكونات: Whisper Small أو Medium (أو الإملاء على الجهاز) للتعرّف على الكلام، ونموذج LLM محلي بحجم 3B–4B (مثل Phi-4 Mini أو Gemma 3 4B) للإجابة، وPiper TTS أو صوت النظام للإخراج.** على iPhone، الطريقة العملية هي اختصار يُملي سؤالك ويرسله إلى Private LLM ثم يقرأ الرد. على Android يجمع Layla بين المحادثة المحلية والإدخال الصوتي والقراءة، أو يمكنك تركيب السلسلة عبر Termux مع whisper.cpp وOllama. لنموذج أكبر استخدم المسار الهجين: يحوّل الهاتف الكلام إلى نص ثم يرسل النص إلى Mac أو PC يشغّل Ollama. تعمل الخطوات على الجهاز دون إنترنت بعد تنزيل النماذج.',
    quickAnswerTop: {
      ar: {
        question: 'هل يمكنك إنشاء مساعد صوتي محلي بالكامل على هاتفك في 2026؟',
        answer:
          'نعم. السلسلة هي التعرّف على الكلام (Whisper)، ونموذج LLM محلي بحجم 3B–4B (Phi-4 Mini أو Gemma 3 4B)، وPiper TTS أو صوت نظام iOS أو Android. على iPhone يربط اختصار بين الإملاء وPrivate LLM والنطق. على Android استخدم Layla أو ركّب السلسلة في Termux مع whisper.cpp وOllama. تقدّر PromptQuorum نحو 0.9–1.6 ثانية حتى أول صوت على الهواتف الرائدة. في المسار الهجين يبقى التعرّف على الهاتف ولا يُرسل إلا النص إلى حاسوب منزلي يشغّل نموذجًا أكبر.',
        bullets: [
          'الحزمة: Whisper ‏(STT)‏ + LLM محلي 3B–4B + Piper أو TTS النظام — كل شيء على الجهاز.',
          'iPhone: الاختصارات (الإملاء) مع Private LLM وصوت نظام iOS. التأخير المقدّر ~0.9–1.4 ثانية على 16 Pro.',
          'Android: ‏Layla (تطبيق متكامل) أو Termux مع whisper.cpp وOllama. التأخير المقدّر ~1.0–1.6 ثانية على الهواتف الرائدة الحديثة.',
          'الهجين: يتعرّف الهاتف على الكلام ويرسل النص إلى Ollama في المنزل، مثلًا بنموذج Llama 3.3 70B.',
          'البطارية (ساعة محادثة نشطة، تقدير): ~25–35% على iPhone 16 Pro و~25–40% على هواتف Android الرائدة.',
          'Whisper Small (‏466 MB) حجم عملي للهاتف: معدل خطأ الكلمات 3.4% على صوت LibriSpeech النقي (بطاقة نموذج OpenAI).',
          'قاعدة عملية: أقل من ثانيتين حتى أول صوت مقبول، وأقل من ثانية يبدو كميزة أصلية.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: 'النقاط الرئيسية', anchor: '#key-takeaways' },
      { label: 'حقائق سريعة', anchor: '#quick-facts' },
      { label: 'أي الهواتف تدعم الصوت دون اتصال؟', anchor: '#built-in-voice' },
      { label: 'أي حزمة مساعد صوتي يجب أن تبنيها؟', anchor: '#which-stack' },
      { label: 'مقارنة حزم المساعد الصوتي', anchor: '#stack-comparison' },
      { label: 'الحزمة الثلاثية: STT + LLM + TTS', anchor: '#the-stack' },
      { label: 'إعداد iPhone: الاختصارات مع Private LLM', anchor: '#iphone-setup' },
      { label: 'الإعداد على Android: Layla أو حزمة Termux ‏(5–15 دقيقة)‏', anchor: '#android-setup' },
      { label: 'الإعداد الهجين: STT على الهاتف + Ollama عن بُعد', anchor: '#hybrid-setup' },
      { label: 'ميزانية الكمون: أين تذهب الثواني', anchor: '#latency-budget' },
      { label: 'الدقة واستهلاك البطارية لمدة ساعة', anchor: '#accuracy-battery' },
      { label: 'الاستخدام حرّ اليدين: Shortcuts وTasker وCarPlay وAndroid Auto', anchor: '#hands-free' },
      { label: 'الخصوصية: محلي فعلًا مقابل مدعوم بالسحابة', anchor: '#privacy' },
      { label: 'الأخطاء الشائعة', anchor: '#common-mistakes' },
      { label: 'المصادر', anchor: '#sources' },
      { label: 'الأسئلة الشائعة', anchor: '#faq' },
      { label: 'قراءة ذات صلة', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**الحزمة المحلية بالكامل هي Whisper ‏(STT)‏ + LLM محلي 3B–4B + Piper أو TTS النظام.** المكونات الثلاثة تعمل محليًا على الجهاز بعد التثبيت؛ بدون مكالمات سحابية أثناء الاستخدام.',
          '**iPhone: الاختصارات مع Private LLM وصوت نظام iOS مسار قصير.** يحوّل الاختصار سؤالك إلى نص، ويكتب Private LLM الرد، ويقرؤه iOS. التقدير ~0.9–1.4 ثانية حتى أول صوت على iPhone 16 Pro.',
          '**Android: استخدم Layla أو ركّب السلسلة عبر Termux مع whisper.cpp وOllama.** ‏Layla أسهل، وتركيب Termux أكثر مرونة. التقدير ~1.0–1.6 ثانية على الهواتف الرائدة الحديثة.',
          '**المسار الهجين (التعرّف على الهاتف مع Ollama عن بُعد) يسمح بنموذج أكبر.** يحوّل الهاتف الكلام إلى نص محليًا ولا يرسل إلا النص إلى Mac أو PC يشغّل مثلًا Llama 3.3 70B. يتطلب شبكتك المنزلية.',
          '**Whisper Small (‏466 MB) حجم عملي للهاتف.** على صوت LibriSpeech النقي تذكر بطاقات OpenAI معدل خطأ 3.4% لـ Small و2.9% لـ Medium (‏1.5 GB) و7.5% لـ Tiny (‏75 MB). الضوضاء تزيد الأخطاء.',
          '**استهلاك البطارية كبير: نقدّر 25–35% لكل ساعة محادثة نشطة على الهواتف الرائدة.** في الوضع الهجين يعمل على الهاتف التعرّف والصوت فقط، ~10–15% في الساعة.',
          '**يعوّض هذا أجزاءً من Siri أو Google Assistant لمن يفضّل المعالجة المحلية.** تخسر البحث في الويب وربط المنزل الذكي السحابي ومعظم إجراءات النظام، وتكسب مساعدًا يجيب دون اتصال أو حساب.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'حقائق سريعة',
        items: [
          '**محرك STT:** Whisper.cpp ‏(متعدد المنصات)‏، WhisperKit ‏(iOS، محسَّن لـ Apple Neural Engine)‏، Sherpa-ONNX ‏(Android، نظام تشغيل ONNX)‏.',
          '**نموذج LLM:** Phi-4 Mini ‏(3.8B)‏ على الهواتف المتميزة؛ Qwen3 1.7B أو SmolLM 2 1.7B على الأجهزة الأقدم.',
          '**TTS:** ‏Piper TTS (مفتوح المصدر، GPL-3.0؛ الصوت متوسط الجودة نحو 60 MB)، وصوت نظام iOS ‏(AVSpeechSynthesizer)، وصوت نظام Android.',
          '**تطبيقات iPhone:** ‏Private LLM (مدفوع، يدعم الاختصارات)، وPocketPal AI (مجاني)، وWhisper Transcription (تفريغ الملفات).',
          '**تطبيقات Android:** ‏Layla (متكامل)، وTermux مع whisper.cpp وOllama، وتطبيقات Sherpa-ONNX التجريبية.',
          '**هدف صوت إلى أول صوت:** أقل من ثانيتين = "يبدو قابلًا للاستخدام"؛ أقل من ثانية = "يبدو طبيعيًا".',
          '**البطارية (ساعة نشطة، تقدير PromptQuorum):** ‏iPhone 16 Pro ~25–35%، وPixel 9 Pro / Galaxy S25 Ultra ~25–40%.',
        ],
      },
      builtInVoice: {
        id: 'built-in-voice',
        title: 'أي الهواتف تتضمن وظائف صوتية دون اتصال؟',
        content:
          '**في iPhone وهواتف Android بعض الوظائف الصوتية على الجهاز، لكن المساعد المدمج ليس شريك محادثة كاملًا دون اتصال.** للأسئلة المفتوحة دون شبكة، ثبّت سلسلة محلية واختبرها في وضع الطيران.',
        items: [
          '**iPhone وSiri التقليدي:** منذ iOS 15 تعمل المؤقتات والمنبهات وفتح التطبيقات وتشغيل الموسيقى وبعض الإعدادات دون اتصال، أما الرسائل والطقس وإجابات الويب فتحتاج إليه ([MacRumors](https://www.macrumors.com/how-to/use-on-device-siri-iphone-ipad)).',
          '**Siri AI:** أُطلق في 14 سبتمبر 2026 كنسخة تجريبية. تقول Apple إنه يعمل على الجهاز وعلى Private Cloud Compute، وإنه غير متاح في البداية على iPhone في الاتحاد الأوروبي ولا في الصين ([Apple](https://www.apple.com/uk/newsroom/2026/09/siri-ai-a-profoundly-more-capable-and-personal-assistant-is-here/)). لا تعتمد عليه للاستخدام دون اتصال تمامًا.',
          '**Android:** يمكن للتطبيقات استخدام التعرّف على الكلام على الجهاز في النظام إذا وفّره الهاتف ([مرجع Android](https://developer.android.com/reference/android/speech/SpeechRecognizer)). وأضاف Google AI Edge Gallery التعرّف على الكلام وتحويل النص إلى كلام على الجهاز ([Google](https://developers.googleblog.com/en/on-device-speech-recognition-and-text-to-speech-in-google-ai-edge-gallery/)).',
          '**Samsung Galaxy:** تقول Samsung إن وظائف الذكاء الاصطناعي على الجهاز تعمل على الهاتف، بينما تحتاج الوظائف السحابية إلى اتصال ([Samsung](https://www.samsung.com/ae/support/mobile-devices/how-to-distinguish-between-on-device-functions-and-cloud-based-functions-among-new-ai-features/)).',
        ],
      },
      whichStack: {
        id: 'which-stack',
        title: 'أي حزمة مساعد صوتي يجب أن تبنيها؟',
        image: '/images/voice-assistant-local-mobile-offline-decision-tree-en.svg',
        imageCaption:
          'شجرة قرار لاختيار المسار: كل شيء على الجهاز (iPhone بالاختصارات وPrivate LLM، أو Android بـ Layla أو Termux) للخصوصية، أو الهجين (التعرّف على الهاتف مع Ollama 70B في المنزل) أو مساعد سحابي لنماذج أكبر وبيانات مباشرة. أرقام التأخير والبطارية تقديرية.',
        content:
          '**على الهاتف الرائد، ابدأ عادةً بالمسار الذي يعمل على الجهاز.** يعمل دون اتصال ويبقي الصوت والنص على الهاتف، ونقدّر أقل من 1.5 ثانية حتى أول صوت. اختر الهجين إذا احتجت نموذجًا من فئة 70B وقبلت الاعتماد على شبكة المنزل.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'يجمع المساعد الصوتي دون اتصال بين التعرّف على الكلام (Whisper) ونموذج LLM محلي 3B–4B (Phi-4 Mini أو Gemma 3 4B) وPiper أو صوت النظام، مع تقدير 0.9–1.6 ثانية حتى أول صوت على الهواتف الرائدة.',
          },
          {
            type: 'plain-terms',
            text: 'للمساعد الصوتي ثلاث مهام: تحويل كلامك إلى نص، وتوليد رد، ونطقه. يمكن تنفيذ الثلاث على الهاتف دون إنترنت. نقدّر الدورة بنحو ثانية واحدة على هاتف رائد حديث.',
          },
        ],
        decisionBlock: {
          title: 'القرار: أي حزمة مساعد صوتي؟',
          localIf: [
            'تريد خصوصية كاملة وعمل دون اتصال ← محلي بالكامل على الجهاز ‏(مسار iPhone أو Android)‏',
            'تسافر كثيرًا وتريد صوتًا في الطائرات / المناطق بدون تغطية ← محلي بالكامل على الجهاز',
            'صحفي أو مهني صحي أو محامٍ ← محلي بالكامل للحفاظ على سرية المصادر / المرضى / العملاء',
            'مطور يبني نموذجًا أوليًا لسير عمل صوتي دون اتصال ← محلي بالكامل على الجهاز',
          ],
          cloudIf: [
            'تحتاج جودة نموذج 70B+ ‏(استدلال معقد)‏ ← المسار الهجين ‏(STT على الهاتف + Ollama عن بُعد في المنزل)‏',
            'تحتاج بحثًا على الويب في الوقت الفعلي أو بيانات حية ← مساعد سحابي ‏(لا مكافئ محلي في 2026)‏',
            'تحتاج تكاملًا عميقًا مع السحابات الاحتكارية ‏(Google Calendar وiCloud وما إلى ذلك)‏ ← استمر في استخدام Siri / Google Assistant لتلك المهام',
          ],
          quick: [
            'مسار iPhone القصير: الاختصارات مع Private LLM وصوت iOS',
            'أبسط مسار على Android: Layla ‏(حزمة متكاملة)‏',
            'أفضل جودة: هجين ‏(STT على الهاتف + Ollama في المنزل 70B)‏',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: 'ابدأ بالمسار المحلي على الجهاز حتى لو أردت في نهاية المطاف النهج الهجين. إعداد الجهاز يعلّمك المكونات المتحركة ‏(STT وLLM وTTS)‏ ويعمل بدون الاعتماد على خادم في المنزل. بمجرد تشغيله، تغيير مكالمة LLM من محلية إلى عنوان URL بعيد لـ Ollama هو تغيير سطر واحد.',
          },
        ],
      },
      stackComparison: {
        id: 'stack-comparison',
        title: 'مقارنة حزم المساعد الصوتي',
        content:
          '**ثلاث سلاسل لكل منها أولوية: تطبيق واحد (Layla)، أو أدوات Apple (الاختصارات مع Private LLM)، أو حجم النموذج (الهجين).** تبقي الثلاث التعرّف والنطق على الهاتف، وينقل الهجين خطوة LLM فقط إلى حاسوب منزلي.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'على iPhone: الاختصارات مع Private LLM وصوت iOS؛ على Android: ‏Layla في تطبيق واحد؛ ولنموذج أكبر: الهجين (التعرّف على الهاتف مع Ollama في المنزل).',
          },
          {
            type: 'plain-terms',
            text: 'أرقام الكمون أدناه هي الوقت من الصوت إلى أول صوت — الوقت من توقفك عن الكلام حتى يبدأ المساعد بالرد. أقل من ثانيتين يبدو قابلًا للاستخدام؛ أقل من ثانية يبدو طبيعيًا. البطارية هي النسبة المئوية المستهلكة في ساعة من المحادثة النشطة ثنائية الاتجاه.',
          },
        ],
        columns: ['الحزمة', 'الكمون ‏(صوت ← أول صوت)‏', 'البطارية ‏(ساعة نشطة)‏', 'الأفضل لـ'],
        rows: [
          { 'الحزمة': 'iPhone (الاختصارات + Private LLM)', 'الكمون ‏(صوت ← أول صوت)‏': '~0.9–1.4 ثانية (تقدير، 16 Pro)', 'البطارية ‏(ساعة نشطة)‏': '~25–35% (تقدير)', 'الأفضل لـ': 'مستخدمو iOS بأدوات مدمجة' },
          { 'الحزمة': 'Android (‏Layla المتكامل)', 'الكمون ‏(صوت ← أول صوت)‏': '~1.0–1.6 ثانية (تقدير)', 'البطارية ‏(ساعة نشطة)‏': '~25–40% (تقدير)', 'الأفضل لـ': 'من يريد تطبيقًا واحدًا' },
          { 'الحزمة': 'Android (‏Termux + whisper.cpp + Ollama)', 'الكمون ‏(صوت ← أول صوت)‏': '~1.2–2.0 ثانية (تقدير)', 'البطارية ‏(ساعة نشطة)‏': '~30–40% (تقدير)', 'الأفضل لـ': 'من يريد تحكمًا كاملًا' },
          { 'الحزمة': 'هجين (الهاتف + Ollama 70B)', 'الكمون ‏(صوت ← أول صوت)‏': '~1.5–2.5 ثانية (تقدير، Wi-Fi)', 'البطارية ‏(ساعة نشطة)‏': '~10–15% (تقدير)', 'الأفضل لـ': 'نماذج كبيرة على شبكة المنزل' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'غالبًا ما يحدد أول رمز من LLM مدة التأخير، لا Whisper ولا TTS. النموذج الأصغر (Qwen3 1.7B بدل Phi-4 Mini) يخفضه بتقديرنا من ~600 ms إلى ~250 ms، مقابل ردود أقصر وأقل تفصيلًا.',
          },
        ],
      },
      theStack: {
        id: 'the-stack',
        title: 'الحزمة الثلاثية: STT + LLM + TTS',
        content:
          '**الكلام إلى نص ونموذج LLM والنص إلى كلام هي ثلاثة مكونات مستقلة يمكن تبديل كل منها بشكل مستقل.** تحسين أي منها ‏(Whisper أصغر، LLM أسرع، TTS بكمون أقل)‏ يخفض الكمون الإجمالي.',
        items: [
          '**STT: ‏Whisper.cpp / WhisperKit / Sherpa-ONNX.** ‏Whisper Small (‏466 MB) حجم عملي للهاتف، وتذكر بطاقة OpenAI معدل خطأ كلمات (WER) قدره 3.4% على صوت LibriSpeech النقي. ‏Medium (‏1.5 GB) يبلغ 2.9% لكنه أبطأ. ‏Tiny (‏75 MB، ‏7.5%) سريع لكنه أضعف مع الضوضاء. يشغّل WhisperKit نموذج Whisper على عتاد Apple.',
          '**LLM: ‏Phi-4 Mini وGemma 3 4B وLlama 3.2 3B.** ‏Phi-4 Mini (‏3.8B، نحو 2.5 GB بصيغة Q4_K_M) خيار شائع على الهواتف الرائدة. نقدّر ~400–800 ms حتى أول رمز لموجّه قصير على iPhone 16 Pro. على الأجهزة الأقدم يكون Qwen3 1.7B أسرع بردود أقصر وأبسط.',
          '**TTS: ‏Piper أو صوت النظام.** ‏[Piper](https://github.com/OHF-Voice/piper1-gpl) مفتوح المصدر ويوفر أصواتًا بأكثر من 30 لغة؛ الحزم الرسمية لأنظمة Linux وmacOS وWindows، ويستطيع Sherpa-ONNX تشغيل أصوات Piper على الهواتف. صوت النظام (AVSpeechSynthesizer في iOS وTextToSpeech في Android) لا يحتاج إلى تثبيت.',
          '**كشف نشاط الصوت ‏(VAD)‏.** معظم التطبيقات تستخدم Silero VAD أو webrtcvad لاكتشاف توقفك عن الكلام. نافذة صمت 200–500 مللي ثانية هي عتبة نهاية العبارة النموذجية. قصير جدًا ← يقاطعك في منتصف الجملة؛ طويل جدًا ← يضيف كمونًا. 300 مللي ثانية هي قيمة افتراضية معقولة.',
          '**خط المعالجة الكامل:** التقاط الميكروفون ← VAD يكشف نهاية الكلام ← Whisper يحوّل الكلام إلى نص ← LLM يولّد الرد ← TTS ينطقه. تمرير رموز LLM إلى TTS فور وصولها يتيح بدء النطق قبل اكتمال الرد، أما انتظار الرد كاملًا فيضيف تأخيرًا ملحوظًا.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'إذا بدت السلسلة بطيئة فقِس زمن كل خطوة: (الميكروفون ← انتهاء STT)، (انتهاء STT ← أول رمز)، (أول رمز ← أول صوت TTS). غالبًا تهيمن خطوة واحدة. في التقدير الوارد في هذه الصفحة أطول خطوة هي الزمن حتى أول رمز من LLM (~400–800 مللي ثانية). استخدام نموذج أصغر يقلل التأخير المحسوس.',
          },
        ],
      },
      iphoneSetup: {
        id: 'iphone-setup',
        title: 'إعداد iPhone: الاختصارات مع Private LLM',
        content:
          '**المسار القصير دون اتصال على iPhone اختصار واحد: أملِ السؤال، وأرسله إلى Private LLM، واسمع الرد.** يذكر Private LLM في وصفه على App Store دعم Siri والاختصارات، وسعره 19.99 ريالًا سعوديًا (4.99 دولارًا في المتجر الأمريكي) دفعة واحدة (السعر في 12 ديسمبر 2026). لم تختبر PromptQuorum سلسلة الاختصار هذه تحديدًا.',
        numberedItems: [
          'ثبّت [Private LLM](https://apps.apple.com/sa/app/id6448106860) من App Store (‏19.99 ريالًا سعوديًا، دفعة واحدة) ونزّل نموذجًا يناسب هاتفك، مثل نموذج مبني على Phi-4 أو Qwen 3.',
          'للتعرّف على الكلام استخدم إجراء "إملاء النص" في الاختصارات أو تطبيق Whisper. ويمكن للمطورين البناء على [WhisperKit، وهو الآن جزء من حزمة Argmax مفتوحة المصدر](https://github.com/argmaxinc/argmax-oss-swift).',
          'أنشئ اختصارًا من ثلاثة إجراءات: (1) إملاء النص، (2) إجراء Private LLM مع النص المُملى كموجّه، (3) نطق نص الرد.',
          'عيّن الاختصار لزر الإجراء (iPhone 15 Pro وما بعده) أو لأداة شاشة القفل، أو شغّله باسمه عبر Siri.',
          'فعّل وضع الطيران وشغّله مرة. إذا فشل الإملاء دون اتصال فقد لا تدعم لغتك أو جهازك الإملاء المحلي؛ استخدم تطبيق Whisper لهذه الخطوة.',
          'ملاحظة: يذكر [LLM Farm](https://github.com/guinmoon/LLMFarm)، وهو بديل مفتوح المصدر، على GitHub أنه غير متاح مؤقتًا في App Store وTestFlight.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'لا توفر كل تطبيقات المحادثة إجراءً في الاختصارات. PocketPal AI خيار مجاني للمحادثة المكتوبة دون اتصال؛ تحقق من الميزات الحالية لأي تطبيق قبل بناء الاختصار عليه.',
          },
        ],
      },
      androidSetup: {
        id: 'android-setup',
        title: 'الإعداد على Android: Layla أو حزمة Termux ‏(5–15 دقيقة)‏',
        content:
          '**مساران على Android: ‏Layla (تطبيق واحد) أو Termux مع whisper.cpp وOllama (يدوي وبتحكم أكبر).** يعمل كلاهما دون اتصال بعد تنزيل النماذج.',
        items: [
          '**المسار أ: Layla.** ثبّت [Layla](https://play.google.com/store/apps/details?id=com.layla&hl=ar) ونزّل نموذجًا واستخدم الضغط للتحدث مع الردود المنطوقة؛ يقول المطور إن [كليهما يعمل على الجهاز](https://blog.layla-network.ai/post/layla-chat-screen-explained). لا يذكر المطور محرك التعرّف على الكلام. وتطلب صفحة Play هاتفًا رائدًا بذاكرة 8 GB أو أكثر.',
          '**المسار B — حزمة Termux ‏(15 دقيقة)‏:**',
          'ثبّت Termux من F-Droid أو GitHub (يعتبر مشروع Termux نسخة Google Play تجريبية).',
          'في Termux: ‏`pkg update && pkg install git cmake clang ffmpeg termux-api` (وثبّت تطبيق Termux:API أيضًا للوصول إلى الميكروفون).',
          'ابنِ whisper.cpp: ‏`git clone https://github.com/ggml-org/whisper.cpp && cd whisper.cpp && cmake -B build && cmake --build build -j --config Release` ثم `sh ./models/download-ggml-model.sh small`. الملف التنفيذي هو `build/bin/whisper-cli`.',
          'ثبّت Ollama من مستودع Termux: ‏`pkg install ollama`. شغّل `ollama serve` ثم في جلسة ثانية `ollama pull phi4-mini`.',
          'الإخراج الصوتي: يستخدم `termux-tts-speak` صوت نظام Android. أما `pip install piper-tts` فلا يوفر حزمة جاهزة لـ Android وقد يفشل بناؤه في Termux.',
          'اربط الخطوات بسكربت صغير: سجّل بـ `termux-microphone-record`، وحوّل إلى WAV بتردد 16 kHz عبر ffmpeg، وشغّل `whisper-cli`، وأرسل النص إلى Ollama على localhost:11434، وانطق الرد. يمكن لـ Tasker أو Termux:Widget تشغيل السكربت.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'في المسار ب أنشئ بـ Termux:Widget اختصارًا على الشاشة الرئيسية يشغّل السكربت. يمكن أيضًا استخدام زر Bluetooth أو مربع سريع في Tasker.',
          },
        ],
      },
      hybridSetup: {
        id: 'hybrid-setup',
        title: 'الإعداد الهجين: STT على الهاتف + Ollama عن بُعد',
        content:
          '**الحزمة الهجينة تنقل فقط مكالمة LLM إلى جهاز كمبيوتر في المنزل، مبقيةً STT وTTS على الجهاز.** هذا يتيح الوصول إلى نماذج 70B ‏(Llama 3.3 70B، Qwen2.5-Coder 32B)‏ مع الحفاظ على خصوصية الصوت ‏(لا يغادر الهاتف أبدًا — فقط النسخة النصية تُرسَل عبر Wi-Fi المنزلي)‏.',
        numberedItems: [
          'على حاسوب المنزل ثبّت Ollama ونفّذ `ollama pull llama3.3:70b`. حجم التنزيل 43 GB ولا يتسع في بطاقة رسومية واحدة بذاكرة 24 GB: خطط لنحو 48 GB من ذاكرة الرسوميات أو Mac بذاكرة موحدة 64 GB. مع 24 GB اختر نموذجًا أصغر مثل `qwen3:32b`.',
          'أتِح Ollama على شبكتك المحلية بـ `OLLAMA_HOST=0.0.0.0:11434 ollama serve` ودوّن عنوان IP المحلي (مثل 192.168.1.20). ليس لـ Ollama كلمة مرور، فافعل ذلك على شبكة موثوقة فقط ولا تفتح المنفذ للإنترنت.',
          'على الهاتف، هيّئ خط أنابيب المساعد الصوتي ‏(iOS Shortcut أو Tasker على Android)‏ لإرسال نسخ Whisper عبر HTTP POST إلى `[192.168.1.20:11434/api/generate](http://192.168.1.20:11434/api/generate)` بدلًا من مكالمة LLM المحلية.',
          'يستمر TTS في العمل على الهاتف ‏(Piper أو صوت النظام)‏ باستخدام نص الرد من الجهاز المنزلي.',
          'النتيجة: يعمل التعرّف على الهاتف، ويكتب الحاسوب الرد، وينطقه الهاتف. نقدّر ~1.5–2.5 ثانية إجمالًا، ويغيّر العتاد والشبكة ذلك.',
        ],
        promptExamples: [
          {
            label: 'iOS Shortcut: مساعد صوتي هجين ‏(تفعيل بزر الإجراء)‏',
            text: '1. إملاء النص ← الناتج: النص المفرّغ.\n2. الحصول على محتويات URL ← العنوان: [192.168.1.20:11434/api/generate](http://192.168.1.20:11434/api/generate)، الطريقة: POST، ‏JSON: {"model":"llama3.3:70b","prompt":"[النص]","stream":false} ← الناتج: الرد.\n3. استخرج الحقل "response".\n4. نطق النص ← صوت نظام iOS.\nعيّنه لزر الإجراء.',
          },
          {
            label: 'Tasker: مساعد صوتي هجين على Android',
            text: '1. المتغير: %TRANSCRIPT = (ناتج whisper-cli للملف الصوتي المسجل).\n2. HTTP Request: العنوان [192.168.1.20:11434/api/generate](http://192.168.1.20:11434/api/generate)، ‏POST، النص {"model":"llama3.3:70b","prompt":"%TRANSCRIPT","stream":false}.\n3. المتغير: %REPLY = (الحقل "response" من JSON).\n4. Say: ‏%REPLY (صوت نظام Android).\nالتشغيل بمربع سريع أو زر Bluetooth.',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'لتقليل التأخير في المسار الهجين فعّل البث في Ollama (`"stream":true`) ومرّر الرموز إلى TTS فور وصولها دون انتظار الرد كاملًا. لا تدعم اختصارات iOS البث أصلًا، لكن إضافة صغيرة في Tasker أو تطبيق iOS خاص يمكنهما ذلك. قد يبدأ أول صوت أبكر مع بقاء الزمن الكلي كما هو.',
          },
        ],
      },
      latencyBudget: {
        id: 'latency-budget',
        title: 'ميزانية الكمون: أين تذهب الثواني',
        image: '/images/voice-assistant-local-mobile-offline-latency-budget-en.svg',
        imageCaption:
          'توزيع تقديري للتأخير على iPhone 16 Pro: كشف نهاية الكلام 250 ms، والتعرّف 200 ms، وأول رمز من LLM ‏700 ms (الحصة الأكبر)، وأول صوت 150 ms؛ المجموع نحو 1.3 ثانية.',
        content:
          '**على الهواتف الرائدة يشكل انتظار أول رمز من LLM الجزء الأكبر من التأخير، نحو النصف بتقديرنا.** الأرقام التالية تقديرات من PromptQuorum وليست قياسات.',
        columns: ['الخطوة', 'الوقت ‏(iPhone 16 Pro)‏', 'ملاحظات'],
        rows: [
          { 'الخطوة': 'كشف نهاية العبارة VAD', 'الوقت ‏(iPhone 16 Pro)‏': '~200–500 مللي ث', 'ملاحظات': 'قابل للضبط؛ 300 مللي ث افتراضيًا. يُحتسب في الكمون المُدرَك.' },
          { 'الخطوة': 'Whisper Small STT ‏(عبارة 5 ثوانٍ)‏', 'الوقت ‏(iPhone 16 Pro)‏': '~150–300 مللي ث', 'ملاحظات': 'يستخدم WhisperKit محرك Apple العصبي، وتعتمد السرعة على النموذج والهاتف.' },
          { 'الخطوة': 'وقت أول رمز LLM ‏(Phi-4 Mini)‏', 'الوقت ‏(iPhone 16 Pro)‏': '~400–800 مللي ث', 'ملاحظات': 'أكبر مساهم. نموذج أصغر = أسرع.' },
          { 'الخطوة': 'أول صوت TTS ‏(Piper أو نظام)‏', 'الوقت ‏(iPhone 16 Pro)‏': '~100–200 مللي ث', 'ملاحظات': 'يعتمد على الصوت المختار؛ جرّب الاثنين.' },
          { 'الخطوة': 'إجمالي صوت إلى أول صوت', 'الوقت ‏(iPhone 16 Pro)‏': '~0.9–1.4 ث', 'ملاحظات': 'أقل من ثانيتين = "يبدو قابلًا للاستخدام"؛ أقل من ثانية = "يبدو طبيعيًا".' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'للنزول تحت ثانية واحدة اجمع بين Whisper Tiny وQwen3 1.7B وصوت النظام؛ نقدّر ~600–800 ms على iPhone 16 Pro. المقابل ردود أضعف وأخطاء تفريغ أكثر مع الضوضاء.',
          },
        ],
      },
      accuracyBattery: {
        id: 'accuracy-battery',
        title: 'الدقة واستهلاك البطارية لمدة ساعة',
        content:
          '**تذكر بطاقات OpenAI على صوت LibriSpeech النقي معدل خطأ 3.4% لـ Whisper Small و2.9% لـ Medium.** ونقدّر استهلاك البطارية في ساعة محادثة نشطة بـ ~25–35% على iPhone 16 Pro و~25–40% على هواتف Android الرائدة.',
        items: [
          '**معدل خطأ Whisper على LibriSpeech النقي (الأقل أفضل):** ‏Tiny ‏7.5%، ‏Small ‏3.4%، ‏Medium ‏2.9% (بطاقات [Tiny](https://huggingface.co/openai/whisper-tiny) و[Small](https://huggingface.co/openai/whisper-small) و[Medium](https://huggingface.co/openai/whisper-medium)). لم تقس PromptQuorum صوتًا مع ضوضاء؛ توقّع أخطاء أكثر.',
          '**السحابة مقابل المحلي:** يمكن للخدمات المستضافة تشغيل نماذج أكبر من نماذج الهاتف بظروف قياس مختلفة. قارن بتسجيلاتك.',
          '**البطارية (ساعة محادثة نشطة والشاشة مضاءة، تقدير PromptQuorum):** ‏iPhone 16 Pro ~25–35%، ‏iPhone 17 Pro ~22–30%، ‏Pixel 9 Pro ~30–40%، ‏Galaxy S25 Ultra ~28–38%. الهجين ~10–15%.',
          '**الحرارة:** الجلسات الطويلة مع LLM تسخّن الهاتف، ثم يبطئ الخنق الحراري الردود. يعتمد توقيت ذلك على الجهاز والغطاء وحرارة المكان.',
          '**للجلسات الطويلة:** اشحن الهاتف، وضعه على سطح صلب، أو انتقل إلى الوضع الهجين.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'خطط للشحن في الجلسات الطويلة: نقدّر أن ساعة محادثة صوتية محلية بالكامل تستهلك حتى 40% من البطارية. الوضع الهجين يخفف العبء عن الهاتف.',
          },
        ],
      },
      handsFree: {
        id: 'hands-free',
        title: 'الاستخدام حرّ اليدين: Shortcuts وTasker وCarPlay وAndroid Auto',
        content:
          '**التفعيل حرّ اليدين يعتمد على آلية التفعيل لا على حزمة الصوت.** iOS يستخدم Shortcuts مع زر الإجراء أو "Siri قولي نفّذ [اختصار]"؛ Android يستخدم Tasker مع الزر الجانبي أو اختصار سريع أو أزرار Bluetooth.',
        items: [
          '**زر الإجراء في iPhone (iPhone 15 Pro وما بعده):** عيّن له اختصار الصوت ثم اضغط عليه مطولًا لتشغيله، فلا تحتاج إلى إيقاظ Siri.',
          '**iPhone "Hey Siri, run [اسم الاختصار]":** يبدأ Siri أولًا ثم يشغّل الاختصار، وهي خطوة إضافية مقارنة بزر الإجراء. عمله على هاتف مقفل يعتمد على إعدادات Siri.',
          '**الزر الجانبي في Android والإعدادات:** في هواتف Galaxy يمكن ضبط الزر الجانبي لفتح تطبيق، مثل اختصار Tasker. تختلف الخيارات حسب الطراز وإصدار النظام.',
          '**اختصار سريع من Tasker على Android:** أضف اختصارًا سريعًا في لوحة الإشعارات يشغّل سكريبت الصوت. تفعيل بانزلاقتين من شاشة القفل.',
          '**أزرار Bluetooth ‏(مثلًا Flic، أزرار وسائط عامة)‏:** اقرنها مع iOS أو Android، هيّئها لتشغيل مهمة الصوت Shortcut / Tasker. تفعيل حقيقي حرّ اليدين ‏(زر على مكتب، على عجلة القيادة، في جيب)‏.',
          '**CarPlay وAndroid Auto:** أضاف iOS 26.4 فئة في CarPlay [لتطبيقات المحادثة الصوتية](https://9to5mac.com/2026/02/18/ios-26-4-adds-support-for-voice-based-ai-apps-to-carplay/)، ويحتاج المطورون إلى إذن من Apple. إعدادات الاختصارات وTermux في هذه الصفحة ليست تطبيقات CarPlay أو Android Auto.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'في السيارة يمكن لزر Bluetooth صغير تشغيل الاختصار أو مهمة Tasker بالصوت فقط. اضبطه والسيارة متوقفة والتزم بقواعد استخدام الهاتف أثناء القيادة.',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية: محلي فعلًا مقابل مدعوم بالسحابة',
        content:
          '**المساعد الصوتي "محلي فعلًا" فقط إذا بقيت صوت الميكروفون والنسخ وصوت TTS على الجهاز بدون أي مكالمة شبكية.** قد يرسل تطبيق يُسوَّق على أنه "خاص" النصوص أو بيانات القياس إلى السحابة — تحقق بوضع الطيران أو بمراقب شبكة قبل الوثوق به.',
        items: [
          '**كيف تتحقق من "محلي فعلًا":** ضع الهاتف في وضع الطائرة واستخدم المساعد. إذا عمل بكامل الجودة، فهو محلي فعلًا. إذا تدهور أو فشل، فإحدى الخطوات تعتمد على خدمة سحابية.',
          '**التقاط الصوت:** يفرّغ Whisper وWhisperKit وSherpa-ONNX الكلام على الجهاز. أما حفظ التسجيلات أو حذفها فيعتمد على التطبيق أو السكربت المحيط.',
          '**استدلال LLM:** يجيب النموذج المحلي على الهاتف دون إرسال الموجّه إلى خادم. الميزات المدعومة بالسحابة مثل Siri AI، الذي يستخدم أيضًا Private Cloud Compute من Apple، حالة مختلفة؛ أبقها خارج أي إعداد يشترط عدم الاتصال.',
          '**TTS:** Piper وTTS النظام محليان بالكامل. بعض الأصوات "المتميزة" السحابية ‏(ElevenLabs، OpenAI TTS)‏ تتطلب إرسال نص الرد إلى خادم — تجنّبها للاستخدام المحلي الحقيقي.',
          '**موقف الخصوصية في المسار الهجين:** في الوضع الهجين، يبقى الصوت على الهاتف ‏(Whisper محلي)‏، لكن النسخة النصية تُرسَل إلى خادم Ollama المنزلي عبر Wi-Fi المحلي. هذا شبكة محلية فقط، لا سحابة — تبقى البيانات داخل شبكتك. مقبول لمعظم المستخدمين المهتمين بالخصوصية؛ لا يعادل الجهاز بالكامل لنماذج التهديد الأكثر صرامة.',
          '**عن التطبيقات:** ‏whisper.cpp وWhisperKit من Argmax مفتوحا المصدر. تقول Layla إن المحادثة المحلية والصوت يعملان على الجهاز ولديها وضع سحابي منفصل. ويشغّل Private LLM وPocketPal AI النماذج على الجهاز. تحقق من كل منها في وضع الطيران.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'إذا كان العمل دون اتصال حاسمًا (حماية المصادر أو الصحة أو القانون) ففضّل مكونات مفتوحة المصدر يمكنك فحصها، مثل whisper.cpp وOllama في Termux، وراقب حركة الشبكة. قد تضيف التطبيقات المغلقة ميزات سحابية مع التحديثات. التشغيل المحلي وحده لا يفي بواجبات السرية المهنية أو حماية البيانات، وهذا لا يُعد استشارة قانونية.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'الأخطاء الشائعة',
        items: [
          '**استخدام Whisper Tiny لكل شيء.** ‏Tiny سريع لكنه أكثر أخطاءً (WER ‏7.5% مقابل 3.4% لـ Small على صوت نقي)، والضوضاء تزيد ذلك. استخدم Small يوميًا.',
          '**انتظار رد LLM كاملًا قبل بدء TTS.** هذا يضيف تأخيرًا ملحوظًا. مرّر الرموز إلى TTS فور وصولها وابدأ النطق بعد أول جملة لا بعد الرد كله.',
          '**تشغيل LLM على الهاتف في بيئة حارة.** قد تؤدي حرارة الشمس المباشرة أو السيارة الساخنة إلى خفض الأداء حراريًا، فيبطؤ التوليد ويزداد التأخير. استخدم المسار الهجين أو أبقِ الهاتف باردًا.',
          '**الثقة بكلمة "خاص" دون تحقق.** كلمتا "خاص" و"محلي" في صفحة المنتج ادعاء لا دليل: فالتطبيق الذي يعالج محليًا قد يرسل بيانات تحليلية أو يجلب تحديثات أو يلجأ إلى التحويل السحابي. تحقق بوضع الطيران قبل أي استخدام حساس.',
          '**تركيب سلسلة Termux على هاتف قليل الذاكرة.** التعرّف على الكلام ونموذج بحجم 2.5 GB يحتاجان معًا إلى عدة جيجابايت خالية، وقد ينهي Android العملية. على هاتف 6 GB استخدم نموذجًا أصغر.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          'whisper.cpp: ‏[github.com/ggml-org/whisper.cpp](https://github.com/ggml-org/whisper.cpp) (خطوات البناء وأحجام النماذج).',
          'حزمة Argmax مفتوحة المصدر مع WhisperKit: ‏[github.com/argmaxinc/argmax-oss-swift](https://github.com/argmaxinc/argmax-oss-swift).',
          'Piper TTS: ‏[github.com/OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl) (المستودع الحالي؛ rhasspy/piper القديم مؤرشف).',
          'بطاقات نماذج Whisper: ‏[huggingface.co/openai/whisper-small](https://huggingface.co/openai/whisper-small).',
          'Private LLM: ‏[صفحة App Store](https://apps.apple.com/sa/app/id6448106860). ‏LLM Farm: ‏[github.com/guinmoon/LLMFarm](https://github.com/guinmoon/LLMFarm).',
          'Layla: ‏[layla-network.ai](https://www.layla-network.ai/) و[Google Play](https://play.google.com/store/apps/details?id=com.layla&hl=ar).',
          'أحجام Llama 3.3: ‏[ollama.com/library/llama3.3](https://ollama.com/library/llama3.3).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'ما الأفضل لمساعد صوتي محلي: Whisper أم Piper؟',
            a: 'ليسا متنافسين — بل يؤديان مهمتين متعاكستين. يحوّل Whisper كلامك إلى نص (تحويل الكلام إلى نص)؛ ويحوّل Piper رد المساعد النصي إلى كلام (تحويل النص إلى كلام). يحتاج المساعد الصوتي المحلي إلى كليهما، وليس أحدهما بدلاً من الآخر: يتولى Whisper جانب الإدخال، ويتولى Piper (أو محول النص إلى كلام في النظام) جانب الإخراج. إذا كنت تقارن خيارات تحويل النص إلى كلام تحديدًا، فإن Piper خفيف الوزن ويعمل بالكامل دون اتصال بالإنترنت مع أصوات بأكثر من 30 لغة — ومحول النص إلى كلام المدمج في iOS/Android هو الخيار المحلي الآخر.',
          },
          {
            q: 'ما دقة Whisper المحلي مقارنة بـ Whisper السحابي؟',
            a: 'تذكر بطاقات OpenAI معدل خطأ 3.4% لـ Whisper Small و2.9% لـ Medium على صوت LibriSpeech النقي. يمكن للخدمات المستضافة استخدام نماذج أكبر، والصوت الواقعي المليء بالضوضاء يزيد الأخطاء محليًا وفي السحابة. اختبر بتسجيلاتك قبل الإملاء الطويل.',
          },
          {
            q: 'هل يحل المساعد الصوتي المحلي محل Siri تمامًا؟',
            a: 'لا. يمكنه معالجة الأسئلة الخاصة والمسودات والملخصات ضمن حدود نموذج صغير. أما إجراءات النظام والتحكم في HomeKit عبر Siri والبحث في الويب والبيانات المباشرة فلا تتوفر دون عمل إضافي. يحتفظ كثيرون بالاثنين.',
          },
          {
            q: 'هل يعمل مع CarPlay أو Android Auto؟',
            a: 'ليس بإعدادات هذه الصفحة. أضاف iOS 26.4 فئة في CarPlay لتطبيقات المحادثة الصوتية، لكن الاختصار أو سكربت Termux ليس منها. يمكن لزر Bluetooth تشغيل إعدادك بالصوت فقط.',
          },
          {
            q: 'كيف أشغله دون استخدام اليدين؟',
            a: 'على iPhone: زر الإجراء (iPhone 15 Pro وما بعده) أو "يا Siri، [اسم الاختصار]". على Android: مربع سريع في Tasker أو زر Bluetooth أو اختصار تطبيق على الزر الجانبي في بعض هواتف Galaxy. لا تتضمن هذه الإعدادات كلمة تنبيه دائمة الإصغاء.',
          },
          {
            q: 'هل يمكنه التعامل مع محادثات متعددة اللغات؟',
            a: 'نعم، لكن مع تحفظات. Whisper يكشف لغة الإدخال تلقائيًا ويدعم 99 لغة. نماذج LLM المحلية تتباين: Phi-4 Mini يتعامل جيدًا مع الإنجليزية ومعقولًا مع اللغات الأوروبية الرئيسية؛ Qwen3 لديه دعم متعدد اللغات قوي بما فيها الصينية؛ Gemma 3 يدعم أكثر من 100 لغة. للـ TTS، Piper لديه أصوات في أكثر من 30 لغة؛ TTS النظام يعتمد على حزم اللغات المثبتة. التبديل بين اللغات في منتصف المحادثة يعمل في Whisper لكن قد يربك نموذج LLM.',
          },
          {
            q: 'هل تعطل الضوضاء التعرّف المحلي على الكلام؟',
            a: 'ترفع الضوضاء معدل خطأ Whisper، خصوصًا مع أصغر النماذج. جرّب Small أولًا ثم Medium إذا كانت الذاكرة تكفي، وقرّب الميكروفون واستخدم كشف النشاط الصوتي.',
          },
          {
            q: 'كيف أتكامل مع أجهزة المنزل الذكي محليًا؟',
            a: 'مرّر رد LLM عبر محلل يكشف النوايا ‏(مثلًا "أطفئ أضواء المطبخ")‏ واستدعِ API hub المنزل الذكي المحلي مباشرةً — Home Assistant لديه REST API على IP المحلي، وتكامل Apple HomeKit يعمل عبر إجراءات "التحكم في المنزل" في Shortcuts. تجنّب تكاملات المنزل الذكي السحابية ‏(Alexa، Google Home)‏ إذا أردت خط أنابيب محليًا بالكامل.',
          },
          {
            q: 'هل يمكن تخصيص الصوت (TTS)؟',
            a: 'نعم. يوفر Piper أصواتًا كثيرة قابلة للتنزيل بأكثر من 30 لغة، والصوت متوسط الجودة نحو 60 MB. يتيح iOS تنزيل أصوات نظام أعلى جودة من إعدادات تسهيلات الاستخدام، ويدعم Android محركات TTS أخرى. استنساخ الصوت يحتاج إلى أدوات منفصلة.',
          },
          {
            q: 'هل تتأثر البطارية كثيرًا؟',
            a: 'نعم. نقدّر 25–40% لكل ساعة محادثة نشطة على الهواتف الرائدة و~10–15% في الوضع الهجين. الأسئلة المتفرقة تستهلك القليل.',
          },
          {
            q: 'هل يعطل تحديث iOS أو Android هذا الإعداد؟',
            a: 'المكونات الأساسية تطبيقات عادية، لكن إجراءات الاختصارات قد تتغير وقد يشدد Android قيود الخلفية على Termux. بعد تحديث كبير مثل iOS 27 أو Android 17 أعد اختبار وضع الطيران.',
          },
          { q: "هل يوجد Gemma أحدث من Gemma 3 للهواتف؟", a: "نعم. وفقًا لـ[إعلان Google](https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/)، أصدرت Google نموذج Gemma 4 الذي يتضمن النموذجين الصغيرين E2B وE4B المصمَّمين للهواتف والأجهزة الطرفية الأخرى. تقارن هذه الصفحة Gemma 3، ولم تختبر PromptQuorum النموذجين Gemma 4 E2B وE4B." },
          {
            q: 'أي هاتف ذكي يتضمن وظائف مساعد صوتي دون اتصال لحماية الخصوصية؟',
            a: 'تنفّذ هواتف iPhone الحديثة أوامر Siri الأساسية مثل المؤقتات وفتح التطبيقات دون اتصال، ويمكن لهواتف Android توفير التعرّف على الكلام على الجهاز. ولا يمثل أي منهما محادثة كاملة دون اتصال. لذلك أضف تطبيقًا محليًا مثل Layla أو ركّب السلسلة أعلاه على هاتف بذاكرة كافية واختبرها في وضع الطيران.',
          },
          {
            q: 'هل Whisper نموذج LLM؟',
            a: 'لا. Whisper نموذج للتعرّف على الكلام: يحوّل الصوت إلى نص ولا يجيب عن الأسئلة. في المساعد الصوتي المحلي يسلّم النص إلى نموذج LLM منفصل، مثل Phi-4 Mini داخل Ollama أو تطبيق على الهاتف.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءة ذات صلة',
        items: [
          '[أفضل تطبيقات LLM المحلية لـ iPhone في 2026](/ar/power-local-llm/best-local-llm-apps-iphone-2026): تطبيقات مثل PocketPal AI وPrivate LLM لمسار iPhone.',
          '[أفضل تطبيقات LLM المحلية لـ Android في 2026](/ar/power-local-llm/best-local-llm-apps-android-2026) — تطبيقات الطبقة الأساسية ‏(Layla، Maid، MLC Chat، Termux + Ollama)‏ لمسار Android.',
          '[أفضل نماذج LLM للجوال في 2026: Phi-4 Mini مقابل Gemma 3 مقابل SmolLM](/ar/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — طبقة النموذج في حزمة الصوت؛ المعايير والمفاضلات بين الجودة والكمون.',
          '[كيفية تشغيل الذكاء الاصطناعي على تابلت: iPad وAndroid ‏(2026)‏](/ar/power-local-llm/run-ai-on-tablet-ipad-android) — مكافئ التابلت للمستخدمين الذين يريدون إعداد صوتيًا بشاشة أكبر.',
          '[أفضل نماذج LLM المحلية في 2026](/ar/local-llms/best-local-llms-2026) — مرجع نماذج أوسع يغطي جميع مستويات الأجهزة، مفيد لاختيار نموذج LLM في الإعداد الهجين.',
          '[دليل برامج LLM المحلية 2026](/ar/directory) — إدخالات الدليل لـ Whisper.cpp وWhisperKit وPiper TTS ومكونات حزمة الصوت الأخرى.',
        ],
      },
    },
  },
}
