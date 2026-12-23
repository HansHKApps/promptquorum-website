// Handy Review: free offline speech-to-text dictation app (Windows, macOS, Linux)
// Slug: handy-review
// Companion to: macwhisper-review, transcriptionsuite-review, whisper-cpp-review, local-llm-voice-audio-compared
// Sources: handy.computer (home, /about, /docs, /privacy effective 2026-09-18), github.com/cjpais/Handy (README, MIT licence, Releases v0.10.3 published
// 2026-12-07, release notes 0.10.0, settings.rs default shortcuts, default-branch commits up to 2026-12-09), formulae.brew.sh cask, read 2026-12-12 — no hands-on testing. No price: the app is free.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-04-24',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/handy-review-hero-en.webp',
    title: 'Handy Review: Free Offline Speech-to-Text Dictation App',
    seoTitle: 'Handy Review: Free Offline Speech-to-Text Dictation App',
    intro: 'Handy is a free, open-source desktop app by [CJ Pais](https://github.com/cjpais) and contributors: you hold a shortcut while talking, let go, and Handy inserts the transcript into the text field you are using. The project says speech recognition runs on your own computer and works completely offline once a model is downloaded. This review is based on the website, documentation, privacy policy and GitHub repository; PromptQuorum has not tested the app hands-on.',
    metaDescription: 'Handy review: free, MIT-licensed desktop app that turns speech into text on your own computer and pastes it anywhere. Windows, macOS, Linux; untested.',
    twitterDescription: 'Handy review: free offline push-to-talk dictation for Windows, macOS and Linux. What the sources confirm about models, privacy and installers, and what they do not.',
    audience: 'Writers, developers and accessibility users who want push-to-talk dictation on their own computer and need to know what the sources confirm, what is only claimed and what it costs.',
    readTime: '6 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Handy review',
    targetKeywords: [
      'handy review',
      'handy speech to text',
      'offline dictation app',
      'open source speech to text',
      'push to talk dictation windows mac linux',
      'whisper dictation app',
      'handy.computer',
      'handy dictation app',
      'handy github',
      'handy voice to text',
      'handy post processing',
    ],
    current_models_mentioned: ['Whisper', 'Parakeet', 'Cohere Transcribe'],
    current_hardware_mentioned: ['Apple silicon', 'GPU'],
    leadAnswerBlock: '**Handy (version 0.10.3) is a free, MIT-licensed desktop app that turns your speech into text on your own computer and pastes it into the text field you are typing in.** It runs on Windows, macOS and Linux, needs a one-time model download, and the statements about it come from the maker\'s website, documentation, privacy policy and GitHub repository unless another source is named.',
    quickAnswerTop: {
      en: {
        question: 'Does Handy really work offline?',
        answer: 'Per the project, yes: after the speech model is downloaded, audio is transcribed on your computer without an internet connection. The privacy policy adds that ordinary transcription sends no audio or text to the maintainers; the network is used for update checks, model downloads and optional post-processing.',
        bullets: [
          'Hold a shortcut to record and release to paste, or tap once to start and again to stop.',
          'Silence is filtered out with a Silero voice-activity detector before transcription.',
          'An optional post-processing step can clean up the text with an AI model you configure.',
          'Command-line flags let scripts and Linux desktops trigger recording.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Quick Answer',
        anchor: 'quick-answer',
      },
      {
        label: 'What Is Handy?',
        anchor: 'what-is-handy',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Requirements',
        anchor: 'requirements',
      },
      {
        label: 'How to Get Started',
        anchor: 'getting-started',
      },
      {
        label: 'Features Confirmed by the Sources',
        anchor: 'key-features',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
      },
      {
        label: 'Who Should Use It',
        anchor: 'who-should-use',
      },
      {
        label: 'What We Could Not Verify',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Competitors and Alternatives',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Frequently Asked Questions',
        anchor: 'faq',
      },
      {
        label: 'Verdict',
        anchor: 'verdict',
      },
      {
        label: 'Sources',
        anchor: 'sources',
      },
      {
        label: 'Related Reading',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Handy is an open-source desktop app that records your voice when you press a shortcut, transcribes it with a local speech model and pastes the text into the active app.',
          },
          {
            type: 'plain-terms',
            text: 'You press a key combination, say a sentence, let go, and the words appear where your cursor is; according to the project, no account and no internet connection are needed once the model is on your disk.',
          },
        ],
        items: [
          'Maintenance: the latest release, 0.10.3, was published on 7 December 2026 and the main branch last changed on 9 December 2026, so no stale-project warning applies.',
          'Cost: no paid tier; the project asks for donations and lists sponsors.',
          'Models: Whisper, Parakeet, Cohere Transcribe and others, downloaded once and run locally; version 0.10.0 also added transcription of audio files.',
          'Installers: .dmg, .exe, .msi, .AppImage, .deb and .rpm files on the GitHub Releases page.',
          'Maker: CJ Pais with contributors; the project calls itself forkable rather than the best dictation app.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review is based on [handy.computer](https://handy.computer), its documentation and privacy policy, and the GitHub repository. PromptQuorum has not installed or timed the app, so accuracy and speed are not assessed.',
          },
        ],
      },
      overview: {
        id: 'what-is-handy',
        title: 'What Is Handy?',
        content: [
          '**Handy is a cross-platform desktop speech-to-text app that records while you hold a configurable shortcut, transcribes the audio locally and pastes the result into whatever application has focus.** The project describes itself as free, open source, private and simple: "one tool, one job". The code is MIT-licensed and the repository was created in February 2025.',
          '**The About page says Handy is not trying to be the best speech-to-text app but "the most forkable one",** and invites contributors who know Rust. It is a downloadable program, not a hosted service.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Handy is a desktop download for macOS, Windows and Linux; no iOS, Android or web version is listed.**',
        ],
        columns: ['Option', 'How to get it'],
        rows: [
          {
            Option: 'macOS',
            'How to get it': '.dmg (Apple silicon, Intel): [handy.computer](https://handy.computer)',
          },
          {
            Option: 'Windows',
            'How to get it': '.exe, .msi (x64, ARM64): [handy.computer](https://handy.computer)',
          },
          {
            Option: 'Linux',
            'How to get it': '.AppImage, .deb, .rpm (x86_64, ARM64): [handy.computer](https://handy.computer)',
          },
          {
            Option: 'Website',
            'How to get it': '[handy.computer](https://handy.computer)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[handy.computer/privacy](https://handy.computer/privacy)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/cjpais/Handy](https://github.com/cjpais/Handy), MIT license',
          },
        ],
        note: 'Version covered: 0.10.3, published on 7 December 2026 per the [GitHub Releases page](https://github.com/cjpais/Handy/releases), which also lists every installer. The website\'s main button offers the Apple silicon build for Mac. Homebrew (`brew install --cask handy`) and winget (`winget install cjpais.Handy`) packages exist but are not maintained by the developers; on Debian or Ubuntu, install the .deb with `sudo apt install ./Handy_*.deb`. The app is free.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**The website lists no minimum system versions; hardware needs depend on which speech model you pick.**',
        ],
        columns: ['Item', 'What the sources say'],
        rows: [
          {
            Item: 'Operating system',
            'What the sources say': 'Website silent on minimums; the project\'s build configuration sets macOS 10.15 as the minimum; downloads exist for Windows x64 and ARM64 and Linux x86_64 and ARM64; the community Homebrew cask lists macOS 13 or later',
          },
          {
            Item: 'Speech models',
            'What the sources say': 'Downloaded inside the app, for example Parakeet V3 (about 478 MB), Whisper Small to Turbo (about 487 MB to 1.6 GB) and Cohere Transcribe (about 1.8 GB), per the project\'s docs',
          },
          {
            Item: 'Hardware',
            'What the sources say': 'Whisper models use GPU acceleration when available; Parakeet is described as CPU-optimized; no RAM figure is given',
          },
          {
            Item: 'Permissions',
            'What the sources say': 'Microphone and accessibility access, requested at first launch',
          },
          {
            Item: 'Linux extras',
            'What the sources say': 'xdotool (X11), wtype or dotool (Wayland) for typing text; libgtk-layer-shell at runtime',
          },
          {
            Item: 'Internet',
            'What the sources say': 'Needed to download models and, if enabled, to check for updates; model files can also be copied in by hand',
          },
        ],
        note: 'Model sizes are approximate figures from the project\'s documentation; the in-app list may differ.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'How to Get Started',
        content: [
          '**The steps follow the project\'s README; PromptQuorum has not run them.**',
        ],
        numberedItems: [
          {
            title: 'Install Handy',
            whyItMatters: 'Download the installer for your system from the website or the Releases page and install it.',
          },
          {
            title: 'Grant permissions',
            whyItMatters: 'Launch Handy and allow microphone and accessibility access when the system asks.',
          },
          {
            title: 'Download a model',
            whyItMatters: 'Open Settings, then Models, and download a model such as Parakeet, Whisper or Cohere Transcribe; this is the main step that needs the internet.',
          },
          {
            title: 'Dictate',
            whyItMatters: 'Click into any text field, hold the shortcut, speak and release; Handy pastes the transcript. The default is Option+Space on macOS, Ctrl+Space on Windows and Ctrl+Alt+Space on Linux, and you can change it.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the website, documentation, privacy policy, README or release notes; none has been independently tested.**',
        ],
        items: [
          '**Hold or tap.** The shortcut is configurable; holding it records until you release, tapping it toggles recording, and hold-only and toggle-only modes are also available.',
          '**Local models.** Parakeet V3 (25 European languages, automatic detection), Whisper (99+ languages), Cohere Transcribe (14 languages) and others, per the [models page](https://handy.computer/docs/models); custom Whisper GGML files appear under Custom Models.',
          '**Audio files.** Since version 0.10.0 you can transcribe a file from the History tab or by dragging it onto the window, per the release notes.',
          '**Voice-activity filtering.** Silero VAD removes silence before transcription.',
          '**Custom words and history.** Settings include a custom-word list, custom prompts and a transcription history that keeps recordings.',
          '**Optional post-processing.** An experimental second pass can rewrite the transcript with an AI model you configure, local or cloud; it is off unless you set it up.',
        ],
        note: 'On Linux the recording overlay is off by default because some compositors treat it as the active window, which can block pasting.',
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**The privacy policy, effective 18 September 2026, says Handy needs no account, contains no advertising, behavioral analytics or tracking telemetry, and does not send your microphone audio or transcripts to the maintainers during ordinary transcription.** Recordings, transcripts, history, settings, custom words and logs stay on your device; by default Handy keeps a limited number of recent entries with their audio, and you can change the retention period or set the history limit to zero. Official release builds redact transcript text from logs. The policy also says Handy does not add its own encryption to local history or settings files; your operating-system account protects them.',
          'The app does use the network in three cases: update checks against GitHub Releases (on by default, can be switched off), model downloads from Hugging Face or, as a fallback, [blob.handy.computer](https://blob.handy.computer) via Cloudflare, and optional post-processing. If you configure a cloud provider for post-processing, the transcript, prompt and your credential go directly from your computer to that provider, which the policy says may be OpenAI, Anthropic, OpenRouter, Groq, Cerebras, Z.AI or AWS Bedrock; a local or on-device endpoint avoids that.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maintainers\' declarations, not audit results. The code is public under the MIT license, but PromptQuorum has not read it or inspected the app\'s network traffic.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Writers and developers** who want to dictate into editors, chat boxes and terminals without a cloud service or subscription.',
          '**Accessibility users and tinkerers** who want a small, open codebase they can fork or script.',
          '**Privacy-minded users** who accept a model download and want transcripts kept on their own machine.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Accuracy and speed.** PromptQuorum did not measure word error rates, latency or transcription quality in any language; the language counts above are the project\'s own.',
          '**Hardware performance.** Run times on CPU-only machines, older Macs and different GPUs were not tested, and no RAM requirement is published.',
          '**No live streaming text.** Per the project FAQ, Handy records a segment and then transcribes it, so the text appears after you stop speaking, not while you talk.',
          '**Platform caveats the project lists itself.** A Bluetooth headset microphone on macOS can lower playback quality, fn and Globe shortcuts work only on Apple keyboards, Wayland support is limited, and Windows blocks pasting into apps run as administrator unless Handy is too.',
          '**Installer signing.** The project FAQ says macOS builds are signed under CJ Pais\'s personal Apple developer account and Windows updates by YNYNG LLC; PromptQuorum did not check signatures or notarization.',
          '**Pre-1.0 status.** The version is 0.10.3, and the README says the project is actively developed with known issues.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: ['App', 'Platforms', 'Price / license', 'Key difference'],
        rows: [
          {
            App: '[MacWhisper](/power-local-llm/macwhisper-review)',
            Platforms: 'macOS',
            'Price / license': 'Freemium / Proprietary',
            'Key difference': 'Mac-only app with a one-time purchase for local Whisper and Parakeet transcription; closed source',
          },
          {
            App: '[TranscriptionSuite](/power-local-llm/transcriptionsuite-review)',
            Platforms: 'macOS, Windows, Linux',
            'Price / license': 'Free / GPL-3.0',
            'Key difference': 'Adds live transcription, speaker diarization and a searchable audio notebook; the engine runs in Docker on Windows and Linux',
          },
          {
            App: '[AquaVoice](/power-local-llm/aquavoice-review)',
            Platforms: 'macOS, Windows, iOS, Android',
            'Price / license': 'Freemium / Proprietary',
            'Key difference': 'Cloud dictation service that types into the active app, so it is not an offline option',
          },
        ],
        note: 'These are same-category apps from the PromptQuorum directory; confirm each app\'s current price, license and platforms on its own page.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can Handy run on a computer that is offline?',
            a: 'Yes, once models are in place: the project documents copying model files into the app\'s models folder by hand, and Handy also picks up models already in the shared Hugging Face cache. Custom Whisper GGML .bin files placed there appear under Custom Models.',
          },
          {
            q: 'Which model should I pick?',
            a: 'The project\'s [docs](https://handy.computer/docs/models) recommend Parakeet V3 for most users with English or another supported European language, Cohere Transcribe for the highest-quality English on a capable GPU, and Whisper for broad multilingual coverage; PromptQuorum has not benchmarked them. Per the docs, Parakeet writes numbers as words, while Whisper writes digits.',
          },
          {
            q: 'Does Handy work on Wayland?',
            a: 'Support is limited: the README says typing needs wtype or dotool, global shortcuts must be set in your desktop environment to run `handy --toggle-transcription`, and Ubuntu 26.04 needs ydotool instead of wtype.',
          },
          {
            q: 'Can I control Handy from scripts or Raycast?',
            a: 'Yes: flags such as --toggle-transcription, --toggle-post-process and --cancel control a running instance, and the README links a Raycast extension by a third-party developer that starts and stops recording.',
          },
          {
            q: 'Are Handy\'s releases signed?',
            a: 'Per the project FAQ, macOS builds are signed under the developer\'s personal Apple account and Windows updates by YNYNG LLC. The README adds that release files use Tauri\'s updater signature format, with a .sig file next to installers on the Releases page.',
          },
          {
            q: 'What is the latest version of Handy?',
            a: 'The latest release is 0.10.3, published on 7 December 2026 on the [GitHub Releases page](https://github.com/cjpais/Handy/releases/tag/v0.10.3). PromptQuorum has not tested this version.',
          },
          {
            q: 'How do I install Handy on Windows, macOS or Linux?',
            a: 'Download the installer from [handy.computer](https://handy.computer) or the Releases page. Community packages also exist: `brew install --cask handy` on macOS and `winget install cjpais.Handy` on Windows; the developers do not maintain them.',
          },
          {
            q: 'Which languages can Handy transcribe?',
            a: 'It depends on the model: per the project\'s docs, Whisper covers 99+ languages, Parakeet V3 25 European languages and Cohere Transcribe 14, including Japanese, Chinese, Korean and Arabic. Cohere Transcribe needs the language set by hand. Choose a model that covers your language under Settings, Models, then select the language.',
          },
          {
            q: 'Is Handy a text-to-speech app?',
            a: 'No. Handy is speech-to-text: it turns what you say into written text. The sources describe no function that reads text aloud. Its FAQ also says it does not yet capture system audio or show live captions.',
          },
          {
            q: 'Where does Handy store its data (com.pais.handy)?',
            a: 'Per the README, the app data folder is ~/Library/Application Support/com.pais.handy/ on macOS, AppData\\Roaming\\com.pais.handy\\ on Windows and ~/.config/com.pais.handy/ on Linux; models go in its models subfolder.',
          },
          {
            q: 'How does Handy post-processing work?',
            a: 'Enable it under Advanced, experimental features, then choose a provider and write a prompt; it has its own shortcut. For local AI, point it at an OpenAI-compatible server such as LM Studio. Cloud providers receive your transcript.',
          },
          {
            q: 'What if Handy pastes old clipboard text instead of the transcript?',
            a: 'The [README](https://github.com/cjpais/Handy#readme) suggests Reliable Paste (Beta) on macOS and Windows, found in the Debug panel (Cmd or Ctrl+Shift+D), or a longer Paste Delay (After). Check the History tab first to confirm the transcript itself is correct.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Handy is a small, actively updated, free and open-source way to dictate into any app on Windows, macOS or Linux, with speech recognition that by the project\'s account runs on your own computer. Against that, it is still below version 1.0, the project itself lists macOS Bluetooth and Linux Wayland caveats, and none of its accuracy or speed could be checked here. It suits people who want push-to-talk dictation without an account or a subscription and can try it on their own hardware; anyone who needs proven accuracy, a polished Wayland experience or vendor support should test it first.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Handy website](https://handy.computer) — description and downloads.',
          '[Handy About page](https://handy.computer/about) — project goals and how it works.',
          '[Handy documentation](https://handy.computer/docs) — models, languages, settings and FAQ.',
          '[Handy privacy policy](https://handy.computer/privacy) — data handling, network use and post-processing providers, effective 18 September 2026.',
          '[Handy on GitHub](https://github.com/cjpais/Handy) — README, MIT license, installation notes and known issues.',
          '[Handy releases](https://github.com/cjpais/Handy/releases) — version 0.10.3, release notes and installer files.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[MacWhisper Review](/power-local-llm/macwhisper-review) — a Mac app for local Whisper and Parakeet transcription.',
          '[TranscriptionSuite Review](/power-local-llm/transcriptionsuite-review) — free local speech-to-text with speaker labels and live transcription.',
          '[Whisper.cpp Review](/power-local-llm/whisper-cpp-review) — the C++ port of Whisper that many local dictation tools build on.',
          '[FluidVoice Review](/power-local-llm/fluidvoice-review) — another free local dictation app to compare.',
          '[OpenWhispr Review](/power-local-llm/openwhispr-review) — an open-source dictation app with local and cloud options.',
          '[Voice and Audio Tools Compared](/power-local-llm/local-llm-voice-audio-compared) — the category comparison this review belongs to.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Handy Review: Free Offline Speech-to-Text Dictation App',
      description: 'Handy review: a free, open-source desktop app for offline push-to-talk speech-to-text on Windows, macOS and Linux. Installers, models, privacy and what the sources leave unconfirmed.',
      url: 'https://www.promptquorum.com/power-local-llm/handy-review',
      inLanguage: 'en',
      datePublished: '2026-10-24',
      dateModified: '2026-12-12',
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        sameAs: 'https://www.linkedin.com/in/hanskuepper/',
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      audience: {
        '@type': 'Audience',
        audienceType: 'Writers, developers and accessibility users evaluating an offline dictation app',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Handy',
        },
        {
          '@type': 'Thing',
          name: 'Speech-to-text',
        },
        {
          '@type': 'Thing',
          name: 'Offline dictation',
        },
        {
          '@type': 'Thing',
          name: 'Whisper',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/handy-review',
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
          name: 'Handy Review',
          item: 'https://www.promptquorum.com/power-local-llm/handy-review',
        },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-04-24',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/handy-review-hero-de.webp',
    title: 'Handy-Rezension: Kostenlose Offline-Diktier-App mit lokaler Spracherkennung',
    seoTitle: 'Handy-Rezension: Offline-Diktier-App mit Spracherkennung',
    intro: 'Handy ist eine kostenlose, quelloffene Desktop-App von [CJ Pais](https://github.com/cjpais) und Mitwirkenden: Sie halten ein Tastenkürzel gedrückt, sprechen, lassen los, und der transkribierte Text wird in das Textfeld eingefügt, in dem Sie gerade arbeiten. Laut Projekt läuft die Spracherkennung auf Ihrem eigenen Rechner und funktioniert nach dem Download eines Modells vollständig offline. Diese Rezension stützt sich auf Website, Dokumentation, Datenschutzerklärung und GitHub-Repository; PromptQuorum hat die App nicht selbst getestet.',
    metaDescription: 'Handy-Rezension: kostenlose Desktop-App (MIT), die Sprache auf Ihrem Rechner in Text umwandelt und überall einfügt. Windows, macOS, Linux; ungetestet.',
    twitterDescription: 'Handy-Rezension: kostenloses Offline-Diktat per Push-to-Talk für Windows, macOS und Linux. Was die Quellen zu Modellen, Datenschutz und Installern bestätigen und was nicht.',
    audience: 'Autoren, Entwickler und Nutzer mit Barrierefreiheitsbedarf, die Push-to-Talk-Diktat auf dem eigenen Rechner wollen und wissen müssen, was die Quellen bestätigen, was nur behauptet wird und was es kostet.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Handy Rezension',
    targetKeywords: [
      'handy rezension',
      'handy speech to text',
      'offline diktier app',
      'open source spracherkennung',
      'push to talk diktat windows mac linux',
      'whisper diktier app',
      'handy.computer',
      'handy spracherkennung',
      'handy dictation',
      'handy dictation app',
      'cjpais handy',
    ],
    current_models_mentioned: ['Whisper', 'Parakeet', 'Cohere Transcribe'],
    current_hardware_mentioned: ['Apple silicon', 'GPU'],
    leadAnswerBlock: '**Handy (Version 0.10.3) ist eine kostenlose Desktop-App unter MIT-Lizenz, die Ihre Sprache auf dem eigenen Rechner in Text umwandelt und in das Textfeld einfügt, in das Sie gerade tippen.** Sie läuft unter Windows, macOS und Linux, braucht einen einmaligen Modell-Download, und die Angaben dazu stammen aus Website, Dokumentation, Datenschutzerklärung und GitHub-Repository des Herstellers, sofern keine andere Quelle genannt ist.',
    quickAnswerTop: {
      de: {
        question: 'Funktioniert Handy wirklich offline?',
        answer: 'Laut Projekt ja: Sobald das Sprachmodell heruntergeladen ist, wird das Audio ohne Internetverbindung auf Ihrem Rechner transkribiert. Die Datenschutzerklärung ergänzt, dass bei normaler Transkription weder Audio noch Text an die Maintainer gehen; das Netzwerk dient für Update-Prüfungen, Modell-Downloads und optionale Nachbearbeitung.',
        bullets: [
          'Tastenkürzel gedrückt halten zum Aufnehmen und loslassen zum Einfügen, oder einmal tippen zum Starten und erneut zum Beenden.',
          'Stille wird vor der Transkription mit einem Silero-Sprachaktivitätsdetektor herausgefiltert.',
          'Ein optionaler Nachbearbeitungsschritt kann den Text mit einem von Ihnen konfigurierten KI-Modell bereinigen.',
          'Über Kommandozeilen-Flags lässt sich die Aufnahme aus Skripten und Linux-Desktops auslösen.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Kurzantwort',
        anchor: 'quick-answer',
      },
      {
        label: 'Was ist Handy?',
        anchor: 'what-is-handy',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Anforderungen',
        anchor: 'requirements',
      },
      {
        label: 'So gelingt der Einstieg',
        anchor: 'getting-started',
      },
      {
        label: 'Von den Quellen bestätigte Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Für wen sich die App eignet',
        anchor: 'who-should-use',
      },
      {
        label: 'Was wir nicht überprüfen konnten',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Wettbewerber und Alternativen',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Häufig gestellte Fragen',
        anchor: 'faq',
      },
      {
        label: 'Fazit',
        anchor: 'verdict',
      },
      {
        label: 'Quellen',
        anchor: 'sources',
      },
      {
        label: 'Weiterführende Artikel',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Handy ist eine quelloffene Desktop-App, die Ihre Stimme aufnimmt, wenn Sie ein Tastenkürzel drücken, sie mit einem lokalen Sprachmodell transkribiert und den Text in die aktive App einfügt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie drücken eine Tastenkombination, sprechen einen Satz, lassen los, und die Wörter erscheinen am Cursor; laut Projekt sind weder ein Konto noch eine Internetverbindung nötig, sobald das Modell auf der Festplatte liegt.',
          },
        ],
        items: [
          'Pflege: Die neueste Version 0.10.3 erschien am 7. Dezember 2026, der Hauptzweig wurde zuletzt am 9. Dezember 2026 geändert; eine Warnung vor einem veralteten Projekt entfällt.',
          'Kosten: keine Bezahlstufe; das Projekt bittet um Spenden und nennt Sponsoren.',
          'Modelle: Whisper, Parakeet, Cohere Transcribe und weitere, einmal geladen und lokal ausgeführt; Version 0.10.0 brachte zudem die Transkription von Audiodateien.',
          'Installer: .dmg-, .exe-, .msi-, .AppImage-, .deb- und .rpm-Dateien auf der GitHub-Releases-Seite.',
          'Hersteller: CJ Pais mit Mitwirkenden; das Projekt nennt sich „forkbar“ statt beste Diktier-App.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Rezension stützt sich auf [handy.computer](https://handy.computer), die Dokumentation, die Datenschutzerklärung und das GitHub-Repository. PromptQuorum hat die App weder installiert noch gemessen; Genauigkeit und Geschwindigkeit werden daher nicht bewertet.',
          },
        ],
      },
      overview: {
        id: 'what-is-handy',
        title: 'Was ist Handy?',
        content: [
          '**Handy ist eine plattformübergreifende Desktop-App für Sprache-zu-Text, die aufnimmt, solange Sie ein konfigurierbares Tastenkürzel halten, das Audio lokal transkribiert und das Ergebnis in die Anwendung mit Fokus einfügt.** Das Projekt beschreibt sich als kostenlos, quelloffen, privat und einfach: „ein Werkzeug, eine Aufgabe“. Der Code steht unter MIT-Lizenz, das Repository wurde im Februar 2025 angelegt.',
          '**Auf der About-Seite heißt es, Handy wolle nicht die beste Sprache-zu-Text-App sein, sondern „die am besten forkbare“,** und Rust-Kenner sind als Mitwirkende willkommen. Es ist ein herunterladbares Programm, kein gehosteter Dienst.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Handy gibt es als Desktop-Download für macOS, Windows und Linux; eine Version für iOS, Android oder den Browser ist nicht gelistet.**',
        ],
        columns: ['Option', 'Bezug'],
        rows: [
          {
            Option: 'macOS',
            Bezug: '.dmg (Apple Silicon, Intel): [handy.computer](https://handy.computer)',
          },
          {
            Option: 'Windows',
            Bezug: '.exe, .msi (x64, ARM64): [handy.computer](https://handy.computer)',
          },
          {
            Option: 'Linux',
            Bezug: '.AppImage, .deb, .rpm (x86_64, ARM64): [handy.computer](https://handy.computer)',
          },
          {
            Option: 'Website',
            Bezug: '[handy.computer](https://handy.computer)',
          },
          {
            Option: 'Datenschutzerklärung',
            Bezug: '[handy.computer/privacy](https://handy.computer/privacy)',
          },
          {
            Option: 'Quellcode',
            Bezug: '[github.com/cjpais/Handy](https://github.com/cjpais/Handy), MIT-Lizenz',
          },
        ],
        note: 'Behandelte Version: 0.10.3, laut [GitHub-Releases-Seite](https://github.com/cjpais/Handy/releases) am 7. Dezember 2026 veröffentlicht; dort sind auch alle Installer aufgeführt. Der Hauptknopf der Website bietet für den Mac die Apple-Silicon-Version an. Pakete für Homebrew (`brew install --cask handy`) und winget (`winget install cjpais.Handy`) gibt es, sie werden aber nicht von den Entwicklern gepflegt; unter Debian oder Ubuntu das .deb mit `sudo apt install ./Handy_*.deb` installieren. Die App ist kostenlos.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Anforderungen',
        content: [
          '**Die Website nennt keine Mindestversionen des Betriebssystems; der Hardwarebedarf hängt vom gewählten Sprachmodell ab.**',
        ],
        columns: ['Punkt', 'Angaben der Quellen'],
        rows: [
          {
            Punkt: 'Betriebssystem',
            'Angaben der Quellen': 'Website nennt keine Mindestversionen; die Build-Konfiguration des Projekts setzt macOS 10.15 als Minimum; Downloads gibt es für Windows x64 und ARM64 sowie Linux x86_64 und ARM64; das Community-Homebrew-Cask nennt macOS 13 oder neuer',
          },
          {
            Punkt: 'Sprachmodelle',
            'Angaben der Quellen': 'In der App geladen, zum Beispiel Parakeet V3 (etwa 478 MB), Whisper Small bis Turbo (etwa 487 MB bis 1,6 GB) und Cohere Transcribe (etwa 1,8 GB), laut Projektdokumentation',
          },
          {
            Punkt: 'Hardware',
            'Angaben der Quellen': 'Whisper-Modelle nutzen bei Verfügbarkeit GPU-Beschleunigung; Parakeet gilt als CPU-optimiert; ein RAM-Wert wird nicht genannt',
          },
          {
            Punkt: 'Berechtigungen',
            'Angaben der Quellen': 'Mikrofon- und Bedienungshilfen-Zugriff, beim ersten Start angefragt',
          },
          {
            Punkt: 'Linux-Extras',
            'Angaben der Quellen': 'xdotool (X11), wtype oder dotool (Wayland) zum Eintippen von Text; zur Laufzeit libgtk-layer-shell',
          },
          {
            Punkt: 'Internet',
            'Angaben der Quellen': 'Nötig für den Modell-Download und, falls aktiviert, für die Update-Prüfung; Modelldateien lassen sich auch von Hand einfügen',
          },
        ],
        note: 'Die Modellgrößen sind ungefähre Werte aus der Projektdokumentation; die Liste in der App kann abweichen.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'So gelingt der Einstieg',
        content: [
          '**Die Schritte folgen der README des Projekts; PromptQuorum hat sie nicht ausgeführt.**',
        ],
        numberedItems: [
          {
            title: 'Handy installieren',
            whyItMatters: 'Laden Sie den Installer für Ihr System von der Website oder der Releases-Seite herunter und installieren Sie ihn.',
          },
          {
            title: 'Berechtigungen erteilen',
            whyItMatters: 'Starten Sie Handy und erlauben Sie Mikrofon- und Bedienungshilfen-Zugriff, wenn das System danach fragt.',
          },
          {
            title: 'Modell laden',
            whyItMatters: 'Öffnen Sie Einstellungen und dann Modelle und laden Sie ein Modell wie Parakeet, Whisper oder Cohere Transcribe; dies ist der Hauptschritt, der Internet braucht.',
          },
          {
            title: 'Diktieren',
            whyItMatters: 'Klicken Sie in ein beliebiges Textfeld, halten Sie das Tastenkürzel, sprechen Sie und lassen Sie los; Handy fügt das Transkript ein. Voreingestellt sind Option+Leertaste unter macOS, Strg+Leertaste unter Windows und Strg+Alt+Leertaste unter Linux; das lässt sich ändern.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alle folgenden Punkte stammen aus Website, Dokumentation, Datenschutzerklärung, README oder Release Notes; keiner wurde unabhängig getestet.**',
        ],
        items: [
          '**Halten oder Tippen.** Das Tastenkürzel ist konfigurierbar; Halten nimmt bis zum Loslassen auf, Antippen schaltet die Aufnahme um, und es gibt reine Halte- und Umschaltmodi.',
          '**Lokale Modelle.** Parakeet V3 (25 europäische Sprachen, automatische Erkennung), Whisper (über 99 Sprachen), Cohere Transcribe (14 Sprachen) und weitere, laut [Modellseite](https://handy.computer/docs/models); eigene Whisper-GGML-Dateien erscheinen unter „Custom Models“.',
          '**Audiodateien.** Seit Version 0.10.0 lässt sich laut Release Notes eine Datei im Verlauf-Tab oder per Ziehen auf das Fenster transkribieren.',
          '**Filterung per Sprachaktivität.** Silero VAD entfernt Stille vor der Transkription.',
          '**Eigene Wörter und Verlauf.** Zu den Einstellungen gehören eine Liste eigener Wörter, eigene Prompts und ein Transkriptionsverlauf, der Aufnahmen speichert.',
          '**Optionale Nachbearbeitung.** Ein experimenteller zweiter Durchgang kann das Transkript mit einem von Ihnen konfigurierten lokalen oder Cloud-KI-Modell überarbeiten; ohne Einrichtung bleibt er aus.',
        ],
        note: 'Unter Linux ist das Aufnahme-Overlay standardmäßig aus, weil manche Compositoren es als aktives Fenster behandeln, was das Einfügen blockieren kann.',
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Die Datenschutzerklärung, gültig ab 18. September 2026, besagt: Handy braucht kein Konto, enthält weder Werbung noch Verhaltensanalyse oder Tracking-Telemetrie und sendet bei normaler Transkription weder Mikrofon-Audio noch Transkripte an die Maintainer.** Aufnahmen, Transkripte, Verlauf, Einstellungen, eigene Wörter und Logs bleiben auf Ihrem Gerät; standardmäßig behält Handy eine begrenzte Zahl jüngster Einträge samt Audio, und Sie können die Aufbewahrung ändern oder das Verlaufslimit auf null setzen. Offizielle Release-Builds schwärzen Transkripttext in den Logs. Laut Erklärung verschlüsselt Handy die lokalen Verlaufs- und Einstellungsdateien auch nicht selbst; geschützt sind sie durch Ihr Betriebssystemkonto.',
          'Das Netzwerk nutzt die App in drei Fällen: Update-Prüfungen bei GitHub Releases (standardmäßig an, abschaltbar), Modell-Downloads von Hugging Face oder ersatzweise von [blob.handy.computer](https://blob.handy.computer) über Cloudflare sowie optionale Nachbearbeitung. Richten Sie dafür einen Cloud-Anbieter ein, gehen Transkript, Prompt und Ihre Zugangsdaten direkt von Ihrem Rechner an diesen Anbieter; laut Erklärung kommen OpenAI, Anthropic, OpenRouter, Groq, Cerebras, Z.AI oder AWS Bedrock in Frage. Ein lokaler Endpunkt auf dem Gerät vermeidet das.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Erklärungen der Maintainer, keine Prüfergebnisse. Der Code ist unter MIT-Lizenz öffentlich, doch PromptQuorum hat ihn weder gelesen noch den Netzwerkverkehr der App untersucht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Autoren und Entwickler**, die in Editoren, Chatfenster und Terminals diktieren möchten, ohne Cloud-Dienst oder Abo.',
          '**Nutzer mit Barrierefreiheitsbedarf und Tüftler**, die eine kleine, offene Codebasis forken oder per Skript steuern wollen.',
          '**Datenschutzbewusste Nutzer**, die einen Modell-Download akzeptieren und Transkripte auf dem eigenen Rechner behalten wollen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Genauigkeit und Geschwindigkeit.** PromptQuorum hat weder Wortfehlerraten noch Latenz oder Transkriptionsqualität in irgendeiner Sprache gemessen; die Sprachzahlen oben stammen vom Projekt.',
          '**Hardware-Leistung.** Laufzeiten auf Rechnern nur mit CPU, älteren Macs und verschiedenen GPUs wurden nicht getestet, und ein RAM-Bedarf ist nicht veröffentlicht.',
          '**Kein Live-Text beim Sprechen.** Laut Projekt-FAQ nimmt Handy einen Abschnitt auf und transkribiert ihn danach; der Text erscheint also erst, nachdem Sie fertig sind.',
          '**Einschränkungen, die das Projekt selbst nennt.** Ein Bluetooth-Headset-Mikrofon kann unter macOS die Wiedergabequalität senken, fn- und Globe-Kürzel funktionieren nur auf Apple-Tastaturen, Wayland wird begrenzt unterstützt, und Windows verhindert das Einfügen in als Administrator laufende Apps, sofern Handy nicht ebenso läuft.',
          '**Signierung der Installer.** Laut Projekt-FAQ sind macOS-Builds mit dem persönlichen Apple-Entwicklerkonto von CJ Pais signiert und Windows-Updates von der YNYNG LLC; PromptQuorum hat Signaturen und Notarisierung nicht geprüft.',
          '**Status vor 1.0.** Die Version ist 0.10.3, und laut README wird das Projekt aktiv entwickelt und hat bekannte Probleme.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: ['App', 'Plattformen', 'Preis / Lizenz', 'Wichtigster Unterschied'],
        rows: [
          {
            App: '[MacWhisper](/de/power-local-llm/macwhisper-review)',
            Plattformen: 'macOS',
            'Preis / Lizenz': 'Freemium / Proprietär',
            'Wichtigster Unterschied': 'Reine Mac-App mit Einmalkauf für lokale Whisper- und Parakeet-Transkription; Closed Source',
          },
          {
            App: '[TranscriptionSuite](/de/power-local-llm/transcriptionsuite-review)',
            Plattformen: 'macOS, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / GPL-3.0',
            'Wichtigster Unterschied': 'Bietet Live-Transkription, Sprechererkennung und ein durchsuchbares Audio-Notizbuch; die Engine läuft unter Windows und Linux in Docker',
          },
          {
            App: '[AquaVoice](/de/power-local-llm/aquavoice-review)',
            Plattformen: 'macOS, Windows, iOS, Android',
            'Preis / Lizenz': 'Freemium / Proprietär',
            'Wichtigster Unterschied': 'Cloud-Diktierdienst, der in die aktive App tippt, also keine Offline-Option',
          },
        ],
        note: 'Das sind Apps derselben Kategorie aus dem PromptQuorum-Verzeichnis; prüfen Sie aktuellen Preis, Lizenz und Plattformen auf der jeweiligen Seite.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Läuft Handy auf einem Rechner ohne Internet?',
            a: 'Ja, sobald die Modelle vorhanden sind: Das Projekt dokumentiert, Modelldateien von Hand in den Modellordner der App zu kopieren, und Handy erkennt auch Modelle, die schon im gemeinsamen Hugging-Face-Cache liegen. Eigene Whisper-GGML-.bin-Dateien dort erscheinen unter „Custom Models“.',
          },
          {
            q: 'Welches Modell sollte ich wählen?',
            a: 'Die [Projektdokumentation](https://handy.computer/docs/models) empfiehlt Parakeet V3 für die meisten Nutzer mit Englisch oder einer anderen unterstützten europäischen Sprache, Cohere Transcribe für die höchste Englisch-Qualität auf einer leistungsfähigen GPU und Whisper für breite Mehrsprachigkeit; PromptQuorum hat sie nicht verglichen. Laut Dokumentation schreibt Parakeet Zahlen als Wörter, Whisper dagegen als Ziffern.',
          },
          {
            q: 'Funktioniert Handy unter Wayland?',
            a: 'Die Unterstützung ist begrenzt: Laut README braucht das Eintippen wtype oder dotool, globale Kürzel müssen in Ihrer Desktop-Umgebung so gesetzt werden, dass sie `handy --toggle-transcription` ausführen, und Ubuntu 26.04 benötigt ydotool statt wtype.',
          },
          {
            q: 'Kann ich Handy per Skript oder Raycast steuern?',
            a: 'Ja: Flags wie --toggle-transcription, --toggle-post-process und --cancel steuern eine laufende Instanz, und die README verlinkt eine Raycast-Erweiterung eines Drittentwicklers, die die Aufnahme startet und stoppt.',
          },
          {
            q: 'Sind die Releases von Handy signiert?',
            a: 'Laut Projekt-FAQ sind macOS-Builds mit dem persönlichen Apple-Konto des Entwicklers signiert und Windows-Updates von der YNYNG LLC. Die README ergänzt, dass Release-Dateien das Updater-Signaturformat von Tauri nutzen; auf der Releases-Seite liegt neben Installern eine .sig-Datei.',
          },
          {
            q: 'Was ist die neueste Version von Handy?',
            a: 'Die neueste Version ist 0.10.3, veröffentlicht am 7. Dezember 2026 auf der [GitHub-Releases-Seite](https://github.com/cjpais/Handy/releases/tag/v0.10.3). PromptQuorum hat diese Version nicht getestet.',
          },
          {
            q: 'Wie installiere ich Handy unter Windows, macOS oder Linux?',
            a: 'Laden Sie den Installer von [handy.computer](https://handy.computer) oder der Releases-Seite. Es gibt auch Community-Pakete: `brew install --cask handy` unter macOS und `winget install cjpais.Handy` unter Windows; die Entwickler pflegen sie nicht.',
          },
          {
            q: 'Welche Sprachen kann Handy transkribieren?',
            a: 'Das hängt vom Modell ab: Laut Projektdokumentation deckt Whisper über 99 Sprachen ab, Parakeet V3 25 europäische Sprachen und Cohere Transcribe 14, darunter Japanisch, Chinesisch, Koreanisch und Arabisch. Bei Cohere Transcribe wird die Sprache von Hand gewählt. Wählen Sie unter Einstellungen, Modelle ein Modell, das Ihre Sprache abdeckt, und stellen Sie dann die Sprache ein.',
          },
          {
            q: 'Ist Handy eine Text-to-Speech-App?',
            a: 'Nein. Handy ist Spracherkennung: Aus Gesprochenem wird Text. Eine Vorlesefunktion beschreiben die Quellen nicht. Laut FAQ erfasst die App auch noch kein Systemaudio und zeigt keine Live-Untertitel.',
          },
          {
            q: 'Wo speichert Handy seine Daten (com.pais.handy)?',
            a: 'Laut README liegt der App-Datenordner unter macOS in ~/Library/Application Support/com.pais.handy/, unter Windows in AppData\\Roaming\\com.pais.handy\\ und unter Linux in ~/.config/com.pais.handy/; Modelle kommen in den Unterordner models.',
          },
          {
            q: 'Wie funktioniert die Nachbearbeitung in Handy?',
            a: 'Aktivieren Sie sie unter Advanced bei den experimentellen Funktionen, wählen Sie einen Anbieter und schreiben Sie einen Prompt; sie hat ein eigenes Tastenkürzel. Für lokale KI verbinden Sie einen OpenAI-kompatiblen Server wie LM Studio. Cloud-Anbieter erhalten Ihr Transkript.',
          },
          {
            q: 'Was tun, wenn Handy alten Text aus der Zwischenablage einfügt?',
            a: 'Die [README](https://github.com/cjpais/Handy#readme) empfiehlt Reliable Paste (Beta) unter macOS und Windows im Debug-Bereich (Cmd bzw. Strg+Umschalt+D) oder einen längeren Paste Delay (After). Prüfen Sie zuerst im Verlauf, ob das Transkript selbst stimmt.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Handy ist ein kleiner, aktiv aktualisierter, kostenloser und quelloffener Weg, unter Windows, macOS oder Linux in jede App zu diktieren, mit einer Spracherkennung, die laut Projekt auf Ihrem eigenen Rechner läuft. Dem stehen gegenüber: Die Version liegt noch unter 1.0, das Projekt nennt selbst Einschränkungen bei Bluetooth unter macOS und Wayland unter Linux, und Genauigkeit oder Geschwindigkeit ließen sich hier nicht prüfen. Sie passt zu Menschen, die Push-to-Talk-Diktat ohne Konto und Abo wollen und es auf eigener Hardware ausprobieren können; wer belegte Genauigkeit, ein ausgereiftes Wayland-Erlebnis oder Herstellersupport braucht, sollte zuerst testen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Website von Handy](https://handy.computer) — Beschreibung und Downloads.',
          '[About-Seite von Handy](https://handy.computer/about) — Projektziele und Funktionsweise.',
          '[Handy-Dokumentation](https://handy.computer/docs) — Modelle, Sprachen, Einstellungen und FAQ.',
          '[Datenschutzerklärung von Handy](https://handy.computer/privacy) — Datenverarbeitung, Netzwerknutzung und Anbieter der Nachbearbeitung, gültig ab 18. September 2026.',
          '[Handy auf GitHub](https://github.com/cjpais/Handy) — README, MIT-Lizenz, Installationshinweise und bekannte Probleme.',
          '[Handy-Releases](https://github.com/cjpais/Handy/releases) — Version 0.10.3, Release Notes und Installer-Dateien.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[MacWhisper-Rezension](/de/power-local-llm/macwhisper-review) — eine Mac-App für lokale Whisper- und Parakeet-Transkription.',
          '[TranscriptionSuite-Rezension](/de/power-local-llm/transcriptionsuite-review) — kostenlose lokale Spracherkennung mit Sprecherlabels und Live-Transkription.',
          '[Whisper.cpp-Rezension](/de/power-local-llm/whisper-cpp-review) — die C++-Portierung von Whisper, auf der viele lokale Diktier-Werkzeuge aufbauen.',
          '[FluidVoice-Rezension](/de/power-local-llm/fluidvoice-review) — eine weitere kostenlose lokale Diktier-App zum Vergleich.',
          '[OpenWhispr-Rezension](/de/power-local-llm/openwhispr-review) — eine quelloffene Diktier-App mit lokalen und Cloud-Optionen.',
          '[Sprach- und Audio-Werkzeuge im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared) — der Kategorievergleich, zu dem diese Rezension gehört.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-04-24',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/handy-review-hero-es.webp',
    title: 'Reseña de Handy: app gratuita de dictado sin conexión',
    seoTitle: 'Reseña de Handy: app gratuita de dictado sin conexión',
    intro: 'Handy es una app de escritorio gratuita y de código abierto de [CJ Pais](https://github.com/cjpais) y colaboradores: mantienes pulsado un atajo, hablas, lo sueltas y el texto transcrito se pega en el campo de texto que estés usando. El proyecto afirma que el reconocimiento de voz se ejecuta en tu propio equipo y funciona totalmente sin conexión una vez descargado un modelo. Esta reseña se basa en el sitio web, la documentación, la política de privacidad y el repositorio de GitHub; PromptQuorum no ha probado la app personalmente.',
    metaDescription: 'Reseña de Handy: app de escritorio gratuita (MIT) que convierte voz en texto en tu equipo y lo pega donde quieras. Windows, macOS y Linux; sin probar.',
    twitterDescription: 'Reseña de Handy: dictado sin conexión con pulsar para hablar, gratis, en Windows, macOS y Linux. Qué confirman las fuentes sobre modelos, privacidad e instaladores y qué no.',
    audience: 'Redactores, desarrolladores y usuarios de accesibilidad que quieren dictado con pulsar para hablar en su propio equipo y necesitan saber qué confirman las fuentes, qué solo se afirma y cuánto cuesta.',
    readTime: '6 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Handy',
    targetKeywords: [
      'reseña de handy',
      'handy voz a texto',
      'app de dictado sin conexión',
      'reconocimiento de voz de código abierto',
      'dictado pulsar para hablar windows mac linux',
      'app de dictado whisper',
      'handy.computer',
      'handy dictado por voz',
      'handy voz a texto',
      'handy computer',
      'handy ia',
    ],
    current_models_mentioned: ['Whisper', 'Parakeet', 'Cohere Transcribe'],
    current_hardware_mentioned: ['Apple silicon', 'GPU'],
    leadAnswerBlock: '**Handy (versión 0.10.3) es una app de escritorio gratuita con licencia MIT que convierte tu voz en texto en tu propio equipo y lo pega en el campo de texto en el que escribes.** Funciona en Windows, macOS y Linux, requiere una descarga única de un modelo, y lo que se dice de ella procede del sitio web, la documentación, la política de privacidad y el repositorio de GitHub del autor, salvo que se cite otra fuente.',
    quickAnswerTop: {
      es: {
        question: '¿Handy funciona de verdad sin conexión?',
        answer: 'Según el proyecto, sí: una vez descargado el modelo de voz, el audio se transcribe en tu equipo sin conexión a internet. La política de privacidad añade que la transcripción normal no envía audio ni texto a los responsables; la red se usa para buscar actualizaciones, descargar modelos y el posprocesado opcional.',
        bullets: [
          'Mantén pulsado un atajo para grabar y suéltalo para pegar, o púlsalo una vez para empezar y otra para parar.',
          'El silencio se filtra con un detector de actividad de voz Silero antes de transcribir.',
          'Un paso opcional de posprocesado puede limpiar el texto con un modelo de IA que tú configures.',
          'Las opciones de línea de comandos permiten activar la grabación desde scripts y escritorios Linux.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Respuesta rápida',
        anchor: 'quick-answer',
      },
      {
        label: '¿Qué es Handy?',
        anchor: 'what-is-handy',
      },
      {
        label: 'Dónde conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos',
        anchor: 'requirements',
      },
      {
        label: 'Cómo empezar',
        anchor: 'getting-started',
      },
      {
        label: 'Funciones confirmadas por las fuentes',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Para quién es',
        anchor: 'who-should-use',
      },
      {
        label: 'Lo que no pudimos verificar',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Competidores y alternativas',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Preguntas frecuentes',
        anchor: 'faq',
      },
      {
        label: 'Veredicto',
        anchor: 'verdict',
      },
      {
        label: 'Fuentes',
        anchor: 'sources',
      },
      {
        label: 'Lecturas relacionadas',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Handy es una app de escritorio de código abierto que graba tu voz al pulsar un atajo, la transcribe con un modelo de voz local y pega el texto en la app activa.',
          },
          {
            type: 'plain-terms',
            text: 'Pulsas una combinación de teclas, dices una frase, sueltas, y las palabras aparecen donde está el cursor; según el proyecto, no hacen falta cuenta ni conexión a internet una vez que el modelo está en tu disco.',
          },
        ],
        items: [
          'Mantenimiento: la última versión, 0.10.3, se publicó el 7 de diciembre de 2026 y la rama principal cambió por última vez el 9 de diciembre de 2026, así que no se aplica el aviso de proyecto abandonado.',
          'Coste: sin plan de pago; el proyecto pide donaciones y enumera patrocinadores.',
          'Modelos: Whisper, Parakeet, Cohere Transcribe y otros, descargados una vez y ejecutados en local; la versión 0.10.0 añadió además la transcripción de archivos de audio.',
          'Instaladores: archivos .dmg, .exe, .msi, .AppImage, .deb y .rpm en la página de Releases de GitHub.',
          'Autoría: CJ Pais con colaboradores; el proyecto se define como «bifurcable» más que como la mejor app de dictado.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta reseña se basa en [handy.computer](https://handy.computer), su documentación, su política de privacidad y el repositorio de GitHub. PromptQuorum no ha instalado ni cronometrado la app, así que no se evalúan la precisión ni la velocidad.',
          },
        ],
      },
      overview: {
        id: 'what-is-handy',
        title: '¿Qué es Handy?',
        content: [
          '**Handy es una app de escritorio multiplataforma de voz a texto que graba mientras mantienes pulsado un atajo configurable, transcribe el audio en local y pega el resultado en la aplicación con el foco.** El proyecto se describe como gratuito, de código abierto, privado y sencillo: «una herramienta, una tarea». El código tiene licencia MIT y el repositorio se creó en febrero de 2025.',
          '**La página «About» dice que Handy no intenta ser la mejor app de voz a texto sino «la más bifurcable»,** e invita a colaborar a quienes conozcan Rust. Es un programa descargable, no un servicio alojado.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirlo',
        content: [
          '**Handy es una descarga de escritorio para macOS, Windows y Linux; no se lista ninguna versión para iOS, Android ni web.**',
        ],
        columns: ['Opción', 'Cómo conseguirlo'],
        rows: [
          {
            'Opción': 'macOS',
            'Cómo conseguirlo': '.dmg (Apple silicon, Intel): [handy.computer](https://handy.computer)',
          },
          {
            'Opción': 'Windows',
            'Cómo conseguirlo': '.exe, .msi (x64, ARM64): [handy.computer](https://handy.computer)',
          },
          {
            'Opción': 'Linux',
            'Cómo conseguirlo': '.AppImage, .deb, .rpm (x86_64, ARM64): [handy.computer](https://handy.computer)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[handy.computer](https://handy.computer)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirlo': '[handy.computer/privacy](https://handy.computer/privacy)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[github.com/cjpais/Handy](https://github.com/cjpais/Handy), licencia MIT',
          },
        ],
        note: 'Versión cubierta: 0.10.3, publicada el 7 de diciembre de 2026 según la [página de Releases de GitHub](https://github.com/cjpais/Handy/releases), donde también figuran todos los instaladores. El botón principal del sitio ofrece la versión para Apple silicon en Mac. Existen paquetes de Homebrew (`brew install --cask handy`) y winget (`winget install cjpais.Handy`), pero no los mantienen los desarrolladores; en Debian o Ubuntu, instala el .deb con `sudo apt install ./Handy_*.deb`. La app es gratuita.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**El sitio web no indica versiones mínimas del sistema; las necesidades de hardware dependen del modelo de voz que elijas.**',
        ],
        columns: ['Elemento', 'Qué dicen las fuentes'],
        rows: [
          {
            Elemento: 'Sistema operativo',
            'Qué dicen las fuentes': 'El sitio no indica mínimos; la configuración de compilación del proyecto fija macOS 10.15 como mínimo; hay descargas para Windows x64 y ARM64 y Linux x86_64 y ARM64; el cask comunitario de Homebrew indica macOS 13 o posterior',
          },
          {
            Elemento: 'Modelos de voz',
            'Qué dicen las fuentes': 'Se descargan dentro de la app, por ejemplo Parakeet V3 (unos 478 MB), Whisper Small a Turbo (unos 487 MB a 1,6 GB) y Cohere Transcribe (unos 1,8 GB), según la documentación',
          },
          {
            Elemento: 'Hardware',
            'Qué dicen las fuentes': 'Los modelos Whisper usan aceleración por GPU cuando está disponible; Parakeet se describe como optimizado para CPU; no se da cifra de RAM',
          },
          {
            Elemento: 'Permisos',
            'Qué dicen las fuentes': 'Acceso al micrófono y a accesibilidad, solicitado en el primer inicio',
          },
          {
            Elemento: 'Extras en Linux',
            'Qué dicen las fuentes': 'xdotool (X11), wtype o dotool (Wayland) para escribir texto; libgtk-layer-shell en ejecución',
          },
          {
            Elemento: 'Internet',
            'Qué dicen las fuentes': 'Necesario para descargar modelos y, si se activa, buscar actualizaciones; los archivos de modelo también se pueden copiar a mano',
          },
        ],
        note: 'Los tamaños son cifras aproximadas de la documentación del proyecto; la lista de la app puede variar.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Cómo empezar',
        content: [
          '**Los pasos siguen el README del proyecto; PromptQuorum no los ha ejecutado.**',
        ],
        numberedItems: [
          {
            title: 'Instala Handy',
            whyItMatters: 'Descarga el instalador para tu sistema desde el sitio web o la página de Releases e instálalo.',
          },
          {
            title: 'Concede los permisos',
            whyItMatters: 'Abre Handy y permite el acceso al micrófono y a accesibilidad cuando el sistema lo pida.',
          },
          {
            title: 'Descarga un modelo',
            whyItMatters: 'Abre Ajustes, luego Modelos, y descarga un modelo como Parakeet, Whisper o Cohere Transcribe; es el paso principal que necesita internet.',
          },
          {
            title: 'Dicta',
            whyItMatters: 'Haz clic en cualquier campo de texto, mantén pulsado el atajo, habla y suéltalo; Handy pega la transcripción. Por defecto es Option+Espacio en macOS, Ctrl+Espacio en Windows y Ctrl+Alt+Espacio en Linux, y puedes cambiarlo.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todo lo siguiente procede del sitio web, la documentación, la política de privacidad, el README o las notas de versión; nada se ha probado de forma independiente.**',
        ],
        items: [
          '**Mantener o pulsar.** El atajo es configurable; si lo mantienes pulsado graba hasta que lo sueltes, un toque alterna la grabación, y hay modos solo de mantener y solo de alternar.',
          '**Modelos locales.** Parakeet V3 (25 idiomas europeos, detección automática), Whisper (más de 99 idiomas), Cohere Transcribe (14 idiomas) y otros, según la [página de modelos](https://handy.computer/docs/models); tus archivos Whisper GGML aparecen en «Custom Models».',
          '**Archivos de audio.** Desde la versión 0.10.0 puedes transcribir un archivo desde la pestaña de historial o arrastrándolo a la ventana, según las notas de versión.',
          '**Filtrado por actividad de voz.** Silero VAD elimina el silencio antes de transcribir.',
          '**Palabras personalizadas e historial.** Los ajustes incluyen una lista de palabras personalizadas, prompts propios y un historial de transcripciones que conserva las grabaciones.',
          '**Posprocesado opcional.** Una segunda pasada experimental puede reescribir la transcripción con un modelo de IA que configures, local o en la nube; está desactivada hasta que la configuras.',
        ],
        note: 'En Linux la superposición de grabación está desactivada de forma predeterminada porque algunos compositores la tratan como ventana activa, lo que puede impedir el pegado.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**La política de privacidad, vigente desde el 18 de septiembre de 2026, afirma que Handy no necesita cuenta, no incluye publicidad, analítica de comportamiento ni telemetría de seguimiento, y no envía el audio del micrófono ni las transcripciones a los responsables durante la transcripción normal.** Las grabaciones, transcripciones, historial, ajustes, palabras personalizadas y registros permanecen en tu dispositivo; de forma predeterminada Handy conserva un número limitado de entradas recientes con su audio, y puedes cambiar el periodo de retención o poner el límite del historial a cero. Las versiones oficiales omiten el texto de las transcripciones en los registros. La política añade que Handy no cifra por su cuenta los archivos locales de historial ni de ajustes; los protege tu cuenta del sistema operativo.',
          'La app usa la red en tres casos: comprobación de actualizaciones en GitHub Releases (activada por defecto, se puede desactivar), descarga de modelos desde Hugging Face o, como alternativa, desde [blob.handy.computer](https://blob.handy.computer) a través de Cloudflare, y el posprocesado opcional. Si configuras un proveedor en la nube para el posprocesado, la transcripción, el prompt y tu credencial van directamente de tu equipo a ese proveedor, que según la política puede ser OpenAI, Anthropic, OpenRouter, Groq, Cerebras, Z.AI o AWS Bedrock; un punto de acceso local o en el dispositivo lo evita.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones de los responsables, no resultados de una auditoría. El código es público con licencia MIT, pero PromptQuorum no lo ha leído ni ha inspeccionado el tráfico de red de la app.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Redactores y desarrolladores** que quieren dictar en editores, chats y terminales sin servicio en la nube ni suscripción.',
          '**Usuarios de accesibilidad y aficionados al bricolaje** que quieren una base de código pequeña y abierta que puedan bifurcar o automatizar.',
          '**Usuarios atentos a la privacidad** que aceptan una descarga de modelo y quieren las transcripciones en su propio equipo.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Precisión y velocidad.** PromptQuorum no midió tasas de error de palabras, latencia ni calidad de transcripción en ningún idioma; las cifras de idiomas son del propio proyecto.',
          '**Rendimiento según el hardware.** No se probaron los tiempos en equipos solo con CPU, Macs antiguos ni distintas GPU, y no se publica ningún requisito de RAM.',
          '**Sin texto en directo.** Según las preguntas frecuentes del proyecto, Handy graba un fragmento y luego lo transcribe, así que el texto aparece cuando terminas de hablar, no mientras hablas.',
          '**Limitaciones que el propio proyecto indica.** En macOS, el micrófono de unos auriculares Bluetooth puede reducir la calidad de reproducción; los atajos con fn y Globe solo funcionan en teclados Apple; Wayland tiene soporte limitado, y Windows impide pegar en apps ejecutadas como administrador salvo que Handy también lo esté.',
          '**Firma de los instaladores.** Las preguntas frecuentes del proyecto dicen que las versiones de macOS se firman con la cuenta de desarrollador personal de Apple de CJ Pais y las actualizaciones de Windows con YNYNG LLC; PromptQuorum no comprobó firmas ni notarización.',
          '**Estado previo a la 1.0.** La versión es la 0.10.3 y el README dice que el proyecto se desarrolla activamente y tiene problemas conocidos.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: ['App', 'Plataformas', 'Precio / licencia', 'Diferencia clave'],
        rows: [
          {
            App: '[MacWhisper](/es/power-local-llm/macwhisper-review)',
            Plataformas: 'macOS',
            'Precio / licencia': 'Freemium / Propietaria',
            'Diferencia clave': 'App solo para Mac con compra única para transcripción local con Whisper y Parakeet; código cerrado',
          },
          {
            App: '[TranscriptionSuite](/es/power-local-llm/transcriptionsuite-review)',
            Plataformas: 'macOS, Windows, Linux',
            'Precio / licencia': 'Gratis / GPL-3.0',
            'Diferencia clave': 'Añade transcripción en vivo, diarización de hablantes y un cuaderno de audio con búsqueda; el motor se ejecuta en Docker en Windows y Linux',
          },
          {
            App: '[AquaVoice](/es/power-local-llm/aquavoice-review)',
            Plataformas: 'macOS, Windows, iOS, Android',
            'Precio / licencia': 'Freemium / Propietaria',
            'Diferencia clave': 'Servicio de dictado en la nube que escribe en la app activa, por lo que no es una opción sin conexión',
          },
        ],
        note: 'Son apps de la misma categoría del directorio de PromptQuorum; comprueba el precio, la licencia y las plataformas actuales en la página de cada una.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puede Handy funcionar en un equipo sin conexión?',
            a: 'Sí, una vez que los modelos están en su sitio: el proyecto documenta cómo copiar archivos de modelo a mano en la carpeta de modelos de la app, y Handy también reconoce modelos que ya estén en la caché compartida de Hugging Face. Los archivos .bin Whisper GGML propios colocados ahí aparecen en «Custom Models».',
          },
          {
            q: '¿Qué modelo debería elegir?',
            a: 'La [documentación](https://handy.computer/docs/models) recomienda Parakeet V3 para la mayoría de usuarios con inglés u otro idioma europeo admitido, Cohere Transcribe para la máxima calidad en inglés con una GPU capaz y Whisper para una amplia cobertura de idiomas; PromptQuorum no los ha comparado. Según la documentación, Parakeet escribe los números con palabras y Whisper con cifras.',
          },
          {
            q: '¿Funciona Handy en Wayland?',
            a: 'La compatibilidad es limitada: según el README, escribir texto requiere wtype o dotool, los atajos globales deben configurarse en tu entorno de escritorio para ejecutar `handy --toggle-transcription`, y Ubuntu 26.04 necesita ydotool en lugar de wtype.',
          },
          {
            q: '¿Puedo controlar Handy desde scripts o Raycast?',
            a: 'Sí: opciones como --toggle-transcription, --toggle-post-process y --cancel controlan una instancia en ejecución, y el README enlaza una extensión de Raycast de un desarrollador externo que inicia y detiene la grabación.',
          },
          {
            q: '¿Están firmadas las versiones de Handy?',
            a: 'Según las preguntas frecuentes del proyecto, las versiones de macOS se firman con la cuenta personal de Apple del desarrollador y las actualizaciones de Windows con YNYNG LLC. El README añade que los archivos usan el formato de firma de actualizaciones de Tauri, con un .sig junto a los instaladores.',
          },
          {
            q: '¿Cuál es la última versión de Handy?',
            a: 'La última versión es la 0.10.3, publicada el 7 de diciembre de 2026 en la [página de Releases de GitHub](https://github.com/cjpais/Handy/releases/tag/v0.10.3). PromptQuorum no ha probado esta versión.',
          },
          {
            q: '¿Cómo instalo Handy en Windows, macOS o Linux?',
            a: 'Descarga el instalador desde [handy.computer](https://handy.computer) o la página de Releases. También hay paquetes comunitarios: `brew install --cask handy` en macOS y `winget install cjpais.Handy` en Windows; los desarrolladores no los mantienen.',
          },
          {
            q: '¿Qué idiomas puede transcribir Handy?',
            a: 'Depende del modelo: según la documentación, Whisper cubre más de 99 idiomas, Parakeet V3 25 idiomas europeos y Cohere Transcribe 14, entre ellos japonés, chino, coreano y árabe. En Cohere Transcribe el idioma se elige a mano. Elige en Ajustes, Modelos un modelo que cubra tu idioma y luego selecciona el idioma.',
          },
          {
            q: '¿Handy convierte texto en voz?',
            a: 'No. Handy es de voz a texto: convierte lo que dices en texto escrito. Las fuentes no describen ninguna función de lectura en voz alta. Sus preguntas frecuentes indican además que aún no captura el audio del sistema ni muestra subtítulos en directo.',
          },
          {
            q: '¿Dónde guarda Handy sus datos (com.pais.handy)?',
            a: 'Según el README, la carpeta de datos es ~/Library/Application Support/com.pais.handy/ en macOS, AppData\\Roaming\\com.pais.handy\\ en Windows y ~/.config/com.pais.handy/ en Linux; los modelos van en su subcarpeta models.',
          },
          {
            q: '¿Cómo funciona el posprocesado de Handy?',
            a: 'Actívalo en Advanced, funciones experimentales, elige un proveedor y escribe un prompt; tiene su propio atajo. Para IA local, conéctalo a un servidor compatible con OpenAI como LM Studio. Los proveedores en la nube reciben tu transcripción.',
          },
          {
            q: '¿Qué hago si Handy pega texto antiguo del portapapeles?',
            a: 'El [README](https://github.com/cjpais/Handy#readme) sugiere Reliable Paste (Beta) en macOS y Windows, en el panel Debug (Cmd o Ctrl+Mayús+D), o aumentar Paste Delay (After). Comprueba antes en el historial que la transcripción es correcta.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Handy es una forma pequeña, activamente actualizada, gratuita y de código abierto de dictar en cualquier app en Windows, macOS o Linux, con un reconocimiento de voz que, según el proyecto, se ejecuta en tu propio equipo. En contra, aún está por debajo de la versión 1.0, el propio proyecto indica limitaciones con Bluetooth en macOS y Wayland en Linux, y no se pudo comprobar su precisión ni su velocidad. Encaja con quien quiere dictado con pulsar para hablar sin cuenta ni suscripción y puede probarlo en su propio hardware; quien necesite precisión demostrada, una experiencia pulida en Wayland o soporte del fabricante debería probarlo antes.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web de Handy](https://handy.computer) — descripción y descargas.',
          '[Página About de Handy](https://handy.computer/about) — objetivos del proyecto y funcionamiento.',
          '[Documentación de Handy](https://handy.computer/docs) — modelos, idiomas, ajustes y preguntas frecuentes.',
          '[Política de privacidad de Handy](https://handy.computer/privacy) — tratamiento de datos, uso de la red y proveedores de posprocesado, vigente desde el 18 de septiembre de 2026.',
          '[Handy en GitHub](https://github.com/cjpais/Handy) — README, licencia MIT, notas de instalación y problemas conocidos.',
          '[Versiones de Handy](https://github.com/cjpais/Handy/releases) — versión 0.10.3, notas de versión e instaladores.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de MacWhisper](/es/power-local-llm/macwhisper-review) — una app para Mac de transcripción local con Whisper y Parakeet.',
          '[Reseña de TranscriptionSuite](/es/power-local-llm/transcriptionsuite-review) — voz a texto local gratuita con etiquetas de hablante y transcripción en vivo.',
          '[Reseña de Whisper.cpp](/es/power-local-llm/whisper-cpp-review) — el port en C++ de Whisper en el que se basan muchas herramientas de dictado locales.',
          '[Reseña de FluidVoice](/es/power-local-llm/fluidvoice-review) — otra app gratuita de dictado local para comparar.',
          '[Reseña de OpenWhispr](/es/power-local-llm/openwhispr-review) — una app de dictado de código abierto con opciones locales y en la nube.',
          '[Herramientas de voz y audio comparadas](/es/power-local-llm/local-llm-voice-audio-compared) — la comparativa de categoría a la que pertenece esta reseña.',
          '[Directorio de software de LLM locales](/es/directory) — el catálogo completo de herramientas de IA local.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-04-24',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/handy-review-hero-fr.webp',
    title: 'Test de Handy : application gratuite de dictée hors ligne',
    seoTitle: 'Test de Handy : application gratuite de dictée hors ligne',
    intro: 'Handy est une application de bureau gratuite et open source de [CJ Pais](https://github.com/cjpais) et de contributeurs : vous maintenez un raccourci, vous parlez, vous relâchez, et le texte transcrit est collé dans le champ de texte que vous utilisez. Le projet affirme que la reconnaissance vocale s’exécute sur votre propre ordinateur et fonctionne entièrement hors ligne une fois un modèle téléchargé. Ce test s’appuie sur le site web, la documentation, la politique de confidentialité et le dépôt GitHub ; PromptQuorum n’a pas testé l’application en pratique.',
    metaDescription: 'Test de Handy : appli de bureau gratuite (MIT) qui transforme la voix en texte sur votre ordinateur et la colle. Windows, macOS, Linux ; non testée.',
    twitterDescription: 'Test de Handy : dictée hors ligne gratuite par appui-parole pour Windows, macOS et Linux. Ce que les sources confirment sur les modèles, la confidentialité et les installeurs, et ce qu’elles ne disent pas.',
    audience: 'Rédacteurs, développeurs et utilisateurs d’outils d’accessibilité qui veulent une dictée par appui-parole sur leur propre ordinateur et doivent savoir ce que les sources confirment, ce qui est seulement affirmé et ce que cela coûte.',
    readTime: '6 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'test de Handy',
    targetKeywords: [
      'test handy',
      'handy reconnaissance vocale',
      'application de dictée hors ligne',
      'reconnaissance vocale open source',
      'dictée appui-parole windows mac linux',
      'application de dictée whisper',
      'handy.computer',
      'handy computer',
      'handy application',
      'handy dictée',
      'handy ubuntu',
    ],
    current_models_mentioned: ['Whisper', 'Parakeet', 'Cohere Transcribe'],
    current_hardware_mentioned: ['Apple silicon', 'GPU'],
    leadAnswerBlock: '**Handy (version 0.10.3) est une application de bureau gratuite sous licence MIT qui transforme votre voix en texte sur votre propre ordinateur et le colle dans le champ de texte où vous écrivez.** Elle fonctionne sous Windows, macOS et Linux, exige un téléchargement unique de modèle, et les informations à son sujet proviennent du site, de la documentation, de la politique de confidentialité et du dépôt GitHub de l’éditeur, sauf autre source indiquée.',
    quickAnswerTop: {
      fr: {
        question: 'Handy fonctionne-t-il vraiment hors ligne ?',
        answer: 'Selon le projet, oui : une fois le modèle vocal téléchargé, l’audio est transcrit sur votre ordinateur sans connexion internet. La politique de confidentialité précise que la transcription ordinaire n’envoie ni audio ni texte aux mainteneurs ; le réseau sert aux vérifications de mise à jour, aux téléchargements de modèles et au post-traitement facultatif.',
        bullets: [
          'Maintenez un raccourci pour enregistrer et relâchez-le pour coller, ou appuyez une fois pour démarrer et une seconde fois pour arrêter.',
          'Le silence est filtré par un détecteur d’activité vocale Silero avant la transcription.',
          'Une étape facultative de post-traitement peut nettoyer le texte avec un modèle d’IA que vous configurez.',
          'Des options en ligne de commande permettent de déclencher l’enregistrement depuis des scripts et des bureaux Linux.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Réponse rapide',
        anchor: 'quick-answer',
      },
      {
        label: 'Qu’est-ce que Handy ?',
        anchor: 'what-is-handy',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Prérequis',
        anchor: 'requirements',
      },
      {
        label: 'Premiers pas',
        anchor: 'getting-started',
      },
      {
        label: 'Fonctions confirmées par les sources',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'À qui elle s’adresse',
        anchor: 'who-should-use',
      },
      {
        label: 'Ce que nous n’avons pas pu vérifier',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Concurrents et alternatives',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Questions fréquentes',
        anchor: 'faq',
      },
      {
        label: 'Verdict',
        anchor: 'verdict',
      },
      {
        label: 'Sources',
        anchor: 'sources',
      },
      {
        label: 'Lectures associées',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Handy est une application de bureau open source qui enregistre votre voix quand vous appuyez sur un raccourci, la transcrit avec un modèle vocal local et colle le texte dans l’application active.',
          },
          {
            type: 'plain-terms',
            text: 'Vous appuyez sur une combinaison de touches, dites une phrase, relâchez, et les mots apparaissent là où se trouve le curseur ; selon le projet, ni compte ni connexion internet ne sont nécessaires une fois le modèle sur votre disque.',
          },
        ],
        items: [
          'Maintenance : la dernière version, 0.10.3, est parue le 7 décembre 2026 et la branche principale a changé pour la dernière fois le 9 décembre 2026 ; aucun avertissement de projet abandonné ne s’applique.',
          'Coût : pas d’offre payante ; le projet demande des dons et cite des sponsors.',
          'Modèles : Whisper, Parakeet, Cohere Transcribe et d’autres, téléchargés une fois et exécutés en local ; la version 0.10.0 a aussi ajouté la transcription de fichiers audio.',
          'Installeurs : fichiers .dmg, .exe, .msi, .AppImage, .deb et .rpm sur la page Releases de GitHub.',
          'Éditeur : CJ Pais avec des contributeurs ; le projet se dit « forkable » plutôt que meilleure application de dictée.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce test s’appuie sur [handy.computer](https://handy.computer), sa documentation, sa politique de confidentialité et le dépôt GitHub. PromptQuorum n’a ni installé ni chronométré l’application ; la précision et la vitesse ne sont donc pas évaluées.',
          },
        ],
      },
      overview: {
        id: 'what-is-handy',
        title: 'Qu’est-ce que Handy ?',
        content: [
          '**Handy est une application de bureau multiplateforme de reconnaissance vocale qui enregistre tant que vous maintenez un raccourci configurable, transcrit l’audio en local et colle le résultat dans l’application au premier plan.** Le projet se décrit comme gratuit, open source, privé et simple : « un outil, une tâche ». Le code est sous licence MIT et le dépôt a été créé en février 2025.',
          '**La page « About » indique que Handy ne cherche pas à être la meilleure application de reconnaissance vocale mais « la plus forkable »,** et invite les personnes connaissant Rust à contribuer. C’est un programme à télécharger, pas un service hébergé.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Handy se télécharge sur macOS, Windows et Linux ; aucune version iOS, Android ou web n’est listée.**',
        ],
        columns: ['Option', 'Comment l’obtenir'],
        rows: [
          {
            Option: 'macOS',
            'Comment l’obtenir': '.dmg (Apple silicon, Intel) : [handy.computer](https://handy.computer)',
          },
          {
            Option: 'Windows',
            'Comment l’obtenir': '.exe, .msi (x64, ARM64) : [handy.computer](https://handy.computer)',
          },
          {
            Option: 'Linux',
            'Comment l’obtenir': '.AppImage, .deb, .rpm (x86_64, ARM64) : [handy.computer](https://handy.computer)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[handy.computer](https://handy.computer)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[handy.computer/privacy](https://handy.computer/privacy)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/cjpais/Handy](https://github.com/cjpais/Handy), licence MIT',
          },
        ],
        note: 'Version couverte : 0.10.3, publiée le 7 décembre 2026 selon la [page Releases de GitHub](https://github.com/cjpais/Handy/releases), qui liste aussi tous les installeurs. Le bouton principal du site propose la version Apple silicon pour Mac. Des paquets Homebrew (`brew install --cask handy`) et winget (`winget install cjpais.Handy`) existent mais ne sont pas maintenus par les développeurs ; sous Debian ou Ubuntu, installez le .deb avec `sudo apt install ./Handy_*.deb`. L’application est gratuite.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Prérequis',
        content: [
          '**Le site ne donne aucune version minimale du système ; les besoins matériels dépendent du modèle vocal choisi.**',
        ],
        columns: ['Élément', 'Ce que disent les sources'],
        rows: [
          {
            'Élément': 'Système d’exploitation',
            'Ce que disent les sources': 'Le site ne fixe pas de minimum ; la configuration de compilation du projet fixe macOS 10.15 comme minimum ; des téléchargements existent pour Windows x64 et ARM64 et Linux x86_64 et ARM64; le cask Homebrew communautaire indique macOS 13 ou plus',
          },
          {
            'Élément': 'Modèles vocaux',
            'Ce que disent les sources': 'Téléchargés dans l’application, par exemple Parakeet V3 (env. 478 Mo), Whisper Small à Turbo (env. 487 Mo à 1,6 Go) et Cohere Transcribe (env. 1,8 Go), selon la documentation',
          },
          {
            'Élément': 'Matériel',
            'Ce que disent les sources': 'Les modèles Whisper utilisent l’accélération GPU lorsqu’elle est disponible ; Parakeet est décrit comme optimisé pour le CPU ; aucune valeur de RAM n’est donnée',
          },
          {
            'Élément': 'Autorisations',
            'Ce que disent les sources': 'Accès au micro et à l’accessibilité, demandé au premier lancement',
          },
          {
            'Élément': 'Compléments Linux',
            'Ce que disent les sources': 'xdotool (X11), wtype ou dotool (Wayland) pour saisir le texte ; libgtk-layer-shell à l’exécution',
          },
          {
            'Élément': 'Internet',
            'Ce que disent les sources': 'Nécessaire pour télécharger les modèles et, si activé, vérifier les mises à jour ; les fichiers de modèle peuvent aussi être copiés à la main',
          },
        ],
        note: 'Les tailles sont des valeurs approximatives tirées de la documentation du projet ; la liste dans l’application peut différer.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Premiers pas',
        content: [
          '**Les étapes suivent le README du projet ; PromptQuorum ne les a pas exécutées.**',
        ],
        numberedItems: [
          {
            title: 'Installer Handy',
            whyItMatters: 'Téléchargez l’installeur pour votre système depuis le site ou la page Releases, puis installez-le.',
          },
          {
            title: 'Accorder les autorisations',
            whyItMatters: 'Lancez Handy et autorisez l’accès au micro et à l’accessibilité lorsque le système le demande.',
          },
          {
            title: 'Télécharger un modèle',
            whyItMatters: 'Ouvrez Réglages, puis Modèles, et téléchargez un modèle tel que Parakeet, Whisper ou Cohere Transcribe ; c’est l’étape principale qui exige internet.',
          },
          {
            title: 'Dicter',
            whyItMatters: 'Cliquez dans n’importe quel champ de texte, maintenez le raccourci, parlez puis relâchez ; Handy colle la transcription. Par défaut : Option+Espace sous macOS, Ctrl+Espace sous Windows et Ctrl+Alt+Espace sous Linux, modifiable.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Tout ce qui suit provient du site, de la documentation, de la politique de confidentialité, du README ou des notes de version ; rien n’a été testé de façon indépendante.**',
        ],
        items: [
          '**Maintenir ou appuyer.** Le raccourci est configurable ; le maintenir enregistre jusqu’au relâchement, un appui bascule l’enregistrement, et des modes exclusifs existent.',
          '**Modèles locaux.** Parakeet V3 (25 langues européennes, détection automatique), Whisper (plus de 99 langues), Cohere Transcribe (14 langues) et d’autres, selon la [page des modèles](https://handy.computer/docs/models) ; vos fichiers Whisper GGML apparaissent sous « Custom Models ».',
          '**Fichiers audio.** Depuis la version 0.10.0, les notes de version indiquent qu’on peut transcrire un fichier depuis l’onglet Historique ou en le glissant sur la fenêtre.',
          '**Filtrage par activité vocale.** Silero VAD supprime le silence avant la transcription.',
          '**Mots personnalisés et historique.** Les réglages comprennent une liste de mots personnalisés, des prompts personnalisés et un historique des transcriptions qui conserve les enregistrements.',
          '**Post-traitement facultatif.** Un second passage expérimental peut réécrire la transcription avec un modèle d’IA que vous configurez, local ou cloud ; il reste désactivé sans configuration.',
        ],
        note: 'Sous Linux, la superposition d’enregistrement est désactivée par défaut, car certains compositeurs la traitent comme la fenêtre active, ce qui peut bloquer le collage.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**La politique de confidentialité, en vigueur depuis le 18 septembre 2026, indique que Handy ne requiert aucun compte, ne contient ni publicité, ni analyse comportementale, ni télémétrie de suivi, et n’envoie ni l’audio du micro ni les transcriptions aux mainteneurs lors d’une transcription ordinaire.** Enregistrements, transcriptions, historique, réglages, mots personnalisés et journaux restent sur votre appareil ; par défaut, Handy conserve un nombre limité d’entrées récentes avec leur audio, et vous pouvez modifier la durée de conservation ou fixer la limite de l’historique à zéro. Les versions officielles masquent le texte des transcriptions dans les journaux. La politique précise aussi que Handy ne chiffre pas lui-même les fichiers locaux d’historique et de réglages ; votre compte du système d’exploitation les protège.',
          'L’application utilise le réseau dans trois cas : vérification des mises à jour auprès de GitHub Releases (activée par défaut, désactivable), téléchargement de modèles depuis Hugging Face ou, à défaut, depuis [blob.handy.computer](https://blob.handy.computer) via Cloudflare, et post-traitement facultatif. Si vous configurez un fournisseur cloud pour le post-traitement, la transcription, le prompt et votre identifiant vont directement de votre ordinateur à ce fournisseur, qui peut être OpenAI, Anthropic, OpenRouter, Groq, Cerebras, Z.AI ou AWS Bedrock selon la politique ; un point d’accès local ou sur l’appareil l’évite.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations des mainteneurs, pas des résultats d’audit. Le code est public sous licence MIT, mais PromptQuorum ne l’a pas lu ni inspecté le trafic réseau de l’application.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui elle s’adresse',
        items: [
          '**Rédacteurs et développeurs** qui veulent dicter dans des éditeurs, des fenêtres de chat et des terminaux sans service cloud ni abonnement.',
          '**Utilisateurs d’outils d’accessibilité et bricoleurs** qui veulent une base de code petite et ouverte qu’ils peuvent forker ou scripter.',
          '**Utilisateurs soucieux de leur vie privée** qui acceptent un téléchargement de modèle et veulent garder les transcriptions sur leur machine.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Précision et vitesse.** PromptQuorum n’a mesuré ni taux d’erreur de mots, ni latence, ni qualité de transcription dans aucune langue ; les nombres de langues viennent du projet.',
          '**Performances selon le matériel.** Les temps d’exécution sur des machines sans GPU, de vieux Mac et différents GPU n’ont pas été testés, et aucune exigence de RAM n’est publiée.',
          '**Pas de texte en direct.** Selon la FAQ du projet, Handy enregistre un segment puis le transcrit : le texte apparaît après que vous avez fini de parler, pas pendant.',
          '**Limites indiquées par le projet lui-même.** Sous macOS, un micro de casque Bluetooth peut dégrader la lecture ; les raccourcis fn et Globe ne fonctionnent que sur les claviers Apple ; la prise en charge de Wayland est limitée, et Windows bloque le collage dans les applications lancées en administrateur, sauf si Handy l’est aussi.',
          '**Signature des installeurs.** Selon la FAQ du projet, les versions macOS sont signées avec le compte développeur Apple personnel de CJ Pais et les mises à jour Windows par YNYNG LLC ; PromptQuorum n’a vérifié ni signatures ni notarisation.',
          '**Statut antérieur à la 1.0.** La version est la 0.10.3, et le README indique que le projet est activement développé et comporte des problèmes connus.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: ['Application', 'Plateformes', 'Prix / licence', 'Différence clé'],
        rows: [
          {
            Application: '[MacWhisper](/fr/power-local-llm/macwhisper-review)',
            Plateformes: 'macOS',
            'Prix / licence': 'Freemium / Propriétaire',
            'Différence clé': 'Application réservée au Mac, en achat unique, pour la transcription locale avec Whisper et Parakeet ; code fermé',
          },
          {
            Application: '[TranscriptionSuite](/fr/power-local-llm/transcriptionsuite-review)',
            Plateformes: 'macOS, Windows, Linux',
            'Prix / licence': 'Gratuit / GPL-3.0',
            'Différence clé': 'Ajoute transcription en direct, diarisation des locuteurs et carnet audio consultable ; le moteur tourne dans Docker sous Windows et Linux',
          },
          {
            Application: '[AquaVoice](/fr/power-local-llm/aquavoice-review)',
            Plateformes: 'macOS, Windows, iOS, Android',
            'Prix / licence': 'Freemium / Propriétaire',
            'Différence clé': 'Service de dictée cloud qui saisit dans l’application active, donc pas une option hors ligne',
          },
        ],
        note: 'Ce sont des applications de la même catégorie du répertoire PromptQuorum ; vérifiez le prix, la licence et les plateformes actuels sur la page de chacune.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Handy peut-il fonctionner sur un ordinateur hors ligne ?',
            a: 'Oui, une fois les modèles en place : le projet documente la copie manuelle des fichiers de modèle dans le dossier des modèles de l’application, et Handy repère aussi les modèles déjà présents dans le cache Hugging Face partagé. Les fichiers .bin Whisper GGML personnalisés placés là apparaissent sous « Custom Models ».',
          },
          {
            q: 'Quel modèle choisir ?',
            a: 'La [documentation](https://handy.computer/docs/models) recommande Parakeet V3 à la plupart des utilisateurs en anglais ou dans une autre langue européenne prise en charge, Cohere Transcribe pour la meilleure qualité en anglais sur un GPU capable, et Whisper pour une large couverture linguistique ; PromptQuorum ne les a pas comparés. Selon la documentation, Parakeet écrit les nombres en toutes lettres et Whisper en chiffres.',
          },
          {
            q: 'Handy fonctionne-t-il sous Wayland ?',
            a: 'La prise en charge est limitée : selon le README, la saisie du texte exige wtype ou dotool, les raccourcis globaux doivent être définis dans votre environnement de bureau pour exécuter `handy --toggle-transcription`, et Ubuntu 26.04 nécessite ydotool à la place de wtype.',
          },
          {
            q: 'Puis-je piloter Handy depuis des scripts ou Raycast ?',
            a: 'Oui : des options comme --toggle-transcription, --toggle-post-process et --cancel pilotent une instance en cours, et le README renvoie vers une extension Raycast d’un développeur tiers qui démarre et arrête l’enregistrement.',
          },
          {
            q: 'Les versions de Handy sont-elles signées ?',
            a: 'Selon la FAQ du projet, les versions macOS sont signées avec le compte Apple personnel du développeur et les mises à jour Windows par YNYNG LLC. Le README ajoute que les fichiers utilisent le format de signature de mise à jour de Tauri, avec un .sig à côté des installeurs.',
          },
          {
            q: 'Quelle est la dernière version de Handy ?',
            a: 'La dernière version est la 0.10.3, publiée le 7 décembre 2026 sur la [page Releases de GitHub](https://github.com/cjpais/Handy/releases/tag/v0.10.3). PromptQuorum n’a pas testé cette version.',
          },
          {
            q: 'Comment installer Handy sous Windows, macOS ou Linux ?',
            a: 'Téléchargez l’installeur sur [handy.computer](https://handy.computer) ou la page Releases. Des paquets communautaires existent aussi : `brew install --cask handy` sous macOS et `winget install cjpais.Handy` sous Windows ; les développeurs ne les maintiennent pas.',
          },
          {
            q: 'Quelles langues Handy peut-il transcrire ?',
            a: 'Cela dépend du modèle : selon la documentation, Whisper couvre plus de 99 langues, Parakeet V3 25 langues européennes et Cohere Transcribe 14, dont le japonais, le chinois, le coréen et l’arabe. Avec Cohere Transcribe, la langue se choisit à la main. Choisissez dans Réglages, Modèles un modèle qui couvre votre langue, puis sélectionnez la langue.',
          },
          {
            q: 'Handy fait-il de la synthèse vocale ?',
            a: 'Non. Handy fait de la reconnaissance vocale : ce que vous dites devient du texte. Les sources ne décrivent aucune lecture à voix haute. La FAQ précise aussi qu’il ne capte pas encore le son du système et n’affiche pas de sous-titres en direct.',
          },
          {
            q: 'Où Handy stocke-t-il ses données (com.pais.handy) ?',
            a: 'Selon le README, le dossier de données est ~/Library/Application Support/com.pais.handy/ sous macOS, AppData\\Roaming\\com.pais.handy\\ sous Windows et ~/.config/com.pais.handy/ sous Linux ; les modèles vont dans son sous-dossier models.',
          },
          {
            q: 'Comment fonctionne le post-traitement de Handy ?',
            a: 'Activez-le dans Advanced, fonctions expérimentales, choisissez un fournisseur et rédigez un prompt ; il a son propre raccourci. Pour une IA locale, reliez un serveur compatible OpenAI comme LM Studio. Les fournisseurs cloud reçoivent votre transcription.',
          },
          {
            q: 'Que faire si Handy colle un ancien texte du presse-papiers ?',
            a: 'Le [README](https://github.com/cjpais/Handy#readme) propose Reliable Paste (Beta) sous macOS et Windows, dans le panneau Debug (Cmd ou Ctrl+Maj+D), ou un Paste Delay (After) plus long. Vérifiez d’abord dans l’historique que la transcription est correcte.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Handy est un moyen léger, activement mis à jour, gratuit et open source de dicter dans n’importe quelle application sous Windows, macOS ou Linux, avec une reconnaissance vocale qui, d’après le projet, s’exécute sur votre propre ordinateur. En revanche, il reste en dessous de la version 1.0, le projet signale lui-même des limites avec le Bluetooth sous macOS et Wayland sous Linux, et sa précision comme sa vitesse n’ont pas pu être vérifiées ici. Il convient à ceux qui veulent une dictée par appui-parole sans compte ni abonnement et peuvent l’essayer sur leur matériel ; qui exige une précision démontrée, une expérience Wayland soignée ou un support éditeur devrait d’abord le tester.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site web de Handy](https://handy.computer) — description et téléchargements.',
          '[Page About de Handy](https://handy.computer/about) — objectifs du projet et fonctionnement.',
          '[Documentation de Handy](https://handy.computer/docs) — modèles, langues, réglages et FAQ.',
          '[Politique de confidentialité de Handy](https://handy.computer/privacy) — traitement des données, usage du réseau et fournisseurs de post-traitement, en vigueur depuis le 18 septembre 2026.',
          '[Handy sur GitHub](https://github.com/cjpais/Handy) — README, licence MIT, notes d’installation et problèmes connus.',
          '[Versions de Handy](https://github.com/cjpais/Handy/releases) — version 0.10.3, notes de version et installeurs.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis sur MacWhisper](/fr/power-local-llm/macwhisper-review) — une application Mac de transcription locale avec Whisper et Parakeet.',
          '[Test de TranscriptionSuite](/fr/power-local-llm/transcriptionsuite-review) — reconnaissance vocale locale gratuite avec étiquettes de locuteurs et transcription en direct.',
          '[Test de Whisper.cpp](/fr/power-local-llm/whisper-cpp-review) — le portage C++ de Whisper sur lequel reposent de nombreux outils de dictée locaux.',
          '[Test de FluidVoice](/fr/power-local-llm/fluidvoice-review) — une autre application gratuite de dictée locale à comparer.',
          '[Test d’OpenWhispr](/fr/power-local-llm/openwhispr-review) — une application de dictée open source avec options locales et cloud.',
          '[Outils vocaux et audio comparés](/fr/power-local-llm/local-llm-voice-audio-compared) — la comparaison de catégorie à laquelle appartient ce test.',
          '[Répertoire des logiciels de LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-04-24',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/handy-review-hero-ja.webp',
    title: 'Handyレビュー：無料のオフライン音声入力アプリ',
    seoTitle: 'Handyレビュー：無料のオフライン音声入力デスクトップアプリ',
    intro: 'Handyは、[CJ Pais](https://github.com/cjpais)氏とコントリビューターが開発する無料のオープンソースのデスクトップアプリです。ショートカットを押しながら話して離すと、文字起こしされたテキストが作業中の入力欄に貼り付けられます。プロジェクトによると、音声認識は自分のコンピューター上で動作し、モデルをダウンロードすれば完全にオフラインで使えます。このレビューは公式サイト、ドキュメント、プライバシーポリシー、GitHubリポジトリに基づいており、PromptQuorumは実機での検証を行っていません。',
    metaDescription: 'Handyのレビュー。音声を自分のPC上でテキスト化してどこにでも貼り付けられる、MITライセンスの無料デスクトップアプリ。Windows・macOS・Linux対応。未検証。',
    twitterDescription: 'Handyレビュー：Windows、macOS、Linux対応の無料オフライン音声入力。モデル、プライバシー、インストーラーについて情報源が確認していること、していないこと。',
    audience: '自分のコンピューターでプッシュトゥトーク式の音声入力を使いたい書き手、開発者、アクセシビリティ利用者で、情報源が確認していること、主張にとどまること、費用を知りたい方。',
    readTime: '6分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Handy レビュー',
    targetKeywords: [
      'handy レビュー',
      'handy 音声認識',
      'オフライン 音声入力 アプリ',
      'オープンソース 音声認識',
      'プッシュトゥトーク 音声入力 windows mac linux',
      'whisper 音声入力 アプリ',
      'handy.computer',
      'handy 音声入力',
      '音声入力 handy',
      'handy 音声',
      'handy 文字起こし',
    ],
    current_models_mentioned: ['Whisper', 'Parakeet', 'Cohere Transcribe'],
    current_hardware_mentioned: ['Apple silicon', 'GPU'],
    leadAnswerBlock: '**Handy（バージョン0.10.3）は、音声を自分のコンピューター上でテキストに変換し、入力中のテキスト欄に貼り付ける、MITライセンスの無料デスクトップアプリです。** Windows、macOS、Linuxで動作し、モデルを一度ダウンロードする必要があります。アプリに関する記述は、別の情報源を示した場合を除き、開発元の公式サイト、ドキュメント、プライバシーポリシー、GitHubリポジトリに基づいています。',
    quickAnswerTop: {
      ja: {
        question: 'Handyは本当にオフラインで動作しますか？',
        answer: 'プロジェクトによると、はい。音声モデルをダウンロードした後は、インターネットに接続せずにコンピューター上で文字起こしされます。プライバシーポリシーによれば、通常の文字起こしで音声やテキストがメンテナーに送られることはなく、ネットワークはアップデート確認、モデルのダウンロード、任意の後処理に使われます。',
        bullets: [
          'ショートカットを押している間だけ録音して離すと貼り付け、または一度押して開始し、もう一度押して停止できます。',
          '文字起こしの前に、Silero製の音声区間検出で無音部分を除去します。',
          '任意の後処理で、設定したAIモデルを使ってテキストを整えられます。',
          'コマンドラインのフラグにより、スクリプトやLinuxデスクトップから録音を操作できます。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'クイックアンサー',
        anchor: 'quick-answer',
      },
      {
        label: 'Handyとは',
        anchor: 'what-is-handy',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '動作要件',
        anchor: 'requirements',
      },
      {
        label: '始め方',
        anchor: 'getting-started',
      },
      {
        label: '情報源で確認できた機能',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '向いている人',
        anchor: 'who-should-use',
      },
      {
        label: '確認できなかった点',
        anchor: 'who-should-not-use',
      },
      {
        label: '競合と代替ツール',
        anchor: 'vs-alternatives',
      },
      {
        label: 'よくある質問',
        anchor: 'faq',
      },
      {
        label: '総評',
        anchor: 'verdict',
      },
      {
        label: '情報源',
        anchor: 'sources',
      },
      {
        label: '関連記事',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Handyは、ショートカットを押すと音声を録音し、ローカルの音声モデルで文字起こしして、操作中のアプリにテキストを貼り付けるオープンソースのデスクトップアプリです。',
          },
          {
            type: 'plain-terms',
            text: 'キーの組み合わせを押して一文話し、離すだけで、カーソルの位置に言葉が表示されます。プロジェクトによれば、モデルがディスクにあればアカウントもインターネット接続も不要です。',
          },
        ],
        items: [
          'メンテナンス：最新リリース0.10.3は2026年12月7日公開、メインブランチの最終更新は2026年12月9日で、更新停滞の警告は該当しません。',
          '費用：有料プランはなく、プロジェクトは寄付を募りスポンサーを掲載しています。',
          'モデル：Whisper、Parakeet、Cohere Transcribeなどを一度ダウンロードしてローカルで実行します。バージョン0.10.0で音声ファイルの文字起こしも追加されました。',
          'インストーラー：GitHubのReleasesページに.dmg、.exe、.msi、.AppImage、.deb、.rpmがあります。',
          '開発元：CJ Pais氏とコントリビューター。最高の音声入力アプリではなく「フォークしやすい」ことを掲げています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'このレビューは[handy.computer](https://handy.computer)、ドキュメント、プライバシーポリシー、GitHubリポジトリに基づいています。PromptQuorumはアプリのインストールや計測を行っていないため、精度と速度は評価していません。',
          },
        ],
      },
      overview: {
        id: 'what-is-handy',
        title: 'Handyとは',
        content: [
          '**Handyは、設定可能なショートカットを押している間に録音し、音声をローカルで文字起こしして、フォーカスのあるアプリに結果を貼り付けるクロスプラットフォームの音声入力デスクトップアプリです。** プロジェクト自身は「無料・オープンソース・プライベート・シンプル」で「一つのツールに一つの役割」と説明しています。コードはMITライセンスで、リポジトリは2025年2月に作成されました。',
          '**Aboutページでは、Handyは最高の音声認識アプリを目指すのではなく「最もフォークしやすいもの」を目指すとされており、** Rustに詳しい貢献者を歓迎しています。ホスティング型のサービスではなく、ダウンロードして使うプログラムです。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**HandyはmacOS、Windows、Linux向けのデスクトップ版をダウンロードして使います。iOS、Android、Web版は掲載されていません。**',
        ],
        columns: ['項目', '入手方法'],
        rows: [
          {
            '項目': 'macOS',
            '入手方法': '.dmg（Apple silicon、Intel）：[handy.computer](https://handy.computer)',
          },
          {
            '項目': 'Windows',
            '入手方法': '.exe、.msi（x64、ARM64）：[handy.computer](https://handy.computer)',
          },
          {
            '項目': 'Linux',
            '入手方法': '.AppImage、.deb、.rpm（x86_64、ARM64）：[handy.computer](https://handy.computer)',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[handy.computer](https://handy.computer)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '[handy.computer/privacy](https://handy.computer/privacy)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[github.com/cjpais/Handy](https://github.com/cjpais/Handy)（MITライセンス）',
          },
        ],
        note: '対象バージョン：0.10.3（[GitHubのReleasesページ](https://github.com/cjpais/Handy/releases)によれば2026年12月7日公開で、全インストーラーもここに掲載）。公式サイトのメインボタンはMac向けにApple silicon版を案内しています。Homebrew（`brew install --cask handy`）とwinget（`winget install cjpais.Handy`）のパッケージもありますが、開発者による保守ではありません。DebianやUbuntuでは`sudo apt install ./Handy_*.deb`で.debを導入します。アプリは無料です。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '動作要件',
        content: ['**公式サイトにOSの最低バージョンの記載はなく、必要なハードウェアは選ぶ音声モデルによって変わります。**'],
        columns: ['項目', '情報源の記載'],
        rows: [
          {
            '項目': 'OS',
            '情報源の記載': 'サイトに最低要件の記載なし。プロジェクトのビルド設定ではmacOS 10.15が最低。Windowsはx64とARM64、Linuxはx86_64とARM64向けのダウンロードあり。コミュニティ版Homebrew caskはmacOS 13以降としています',
          },
          {
            '項目': '音声モデル',
            '情報源の記載': 'アプリ内でダウンロード：例としてParakeet V3（約478 MB）、Whisper Small〜Turbo（約487 MB〜1.6 GB）、Cohere Transcribe（約1.8 GB）。ドキュメントによる',
          },
          {
            '項目': 'ハードウェア',
            '情報源の記載': 'WhisperモデルはGPUが使えればGPU高速化を利用。ParakeetはCPU最適化と説明。RAMの数値は示されていません',
          },
          {
            '項目': '権限',
            '情報源の記載': 'マイクとアクセシビリティへのアクセス。初回起動時に要求',
          },
          {
            '項目': 'Linuxの追加要件',
            '情報源の記載': 'テキスト入力にxdotool（X11）、wtypeまたはdotool（Wayland）。実行時にlibgtk-layer-shell',
          },
          {
            '項目': 'インターネット',
            '情報源の記載': 'モデルのダウンロードと、有効時のアップデート確認に必要。モデルファイルは手動で配置することも可能',
          },
        ],
        note: 'モデルサイズはプロジェクトのドキュメントにある概数です。アプリ内の表示とは異なる場合があります。',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '始め方',
        content: ['**手順はプロジェクトのREADMEに沿ったもので、PromptQuorumは実行していません。**'],
        numberedItems: [
          {
            title: 'Handyをインストールする',
            whyItMatters: '公式サイトまたはReleasesページからお使いのOS用インストーラーをダウンロードして導入します。',
          },
          {
            title: '権限を許可する',
            whyItMatters: 'Handyを起動し、システムから求められたらマイクとアクセシビリティへのアクセスを許可します。',
          },
          {
            title: 'モデルをダウンロードする',
            whyItMatters: '設定の「モデル」を開き、Parakeet、Whisper、Cohere Transcribeなどのモデルをダウンロードします。インターネットが主に必要なのはこの手順です。',
          },
          {
            title: '話して入力する',
            whyItMatters: '任意の入力欄をクリックし、ショートカットを押しながら話して離すと、Handyが文字起こしを貼り付けます。初期設定はmacOSがOption+Space、WindowsがCtrl+Space、LinuxがCtrl+Alt+Spaceで、変更できます。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: ['**以下はすべて公式サイト、ドキュメント、プライバシーポリシー、README、リリースノートに基づくもので、独自の検証は行っていません。**'],
        items: [
          '**長押しまたはタップ。** ショートカットは変更可能です。押し続けると離すまで録音し、タップすると録音を切り替えます。長押し専用・切り替え専用のモードもあります。',
          '**ローカルモデル。** [モデルのページ](https://handy.computer/docs/models)によれば、Parakeet V3（欧州25言語、自動検出）、Whisper（99以上の言語）、Cohere Transcribe（14言語）などがあります。独自のWhisper GGMLファイルは「Custom Models」に表示されます。',
          '**音声ファイル。** リリースノートによると、バージョン0.10.0から、履歴タブまたはウィンドウへのドラッグ＆ドロップでファイルを文字起こしできます。',
          '**音声区間によるフィルタリング。** Silero VADが文字起こしの前に無音を取り除きます。',
          '**カスタム単語と履歴。** 設定にはカスタム単語リスト、カスタムプロンプト、録音を保持する文字起こし履歴があります。',
          '**任意の後処理。** 実験的な二次処理で、設定したローカルまたはクラウドのAIモデルが文字起こしを書き直せます。設定しない限りオフです。',
        ],
        note: 'Linuxでは、一部のコンポジターが録音オーバーレイをアクティブウィンドウとして扱い貼り付けを妨げることがあるため、初期状態ではオフです。',
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**2026年9月18日施行のプライバシーポリシーによると、Handyはアカウント不要で、広告、行動分析、追跡用テレメトリーを含まず、通常の文字起こしでマイク音声や文字起こし結果をメンテナーに送りません。** 録音、文字起こし、履歴、設定、カスタム単語、ログは端末内に保存されます。初期設定では直近の一定数の項目を音声付きで保持し、保持期間の変更や履歴の上限をゼロにすることもできます。公式リリース版はログから文字起こしの本文を伏せます。 ポリシーによれば、Handyはローカルの履歴や設定ファイルを独自には暗号化せず、保護はOSのアカウントに依存します。',
          'アプリがネットワークを使うのは3つの場合です。GitHub Releasesでのアップデート確認（初期設定ではオン、オフにできます）、Hugging Faceからの、代替として[blob.handy.computer](https://blob.handy.computer)（Cloudflare経由）からのモデルのダウンロード、そして任意の後処理です。後処理にクラウドのプロバイダーを設定すると、文字起こし、プロンプト、認証情報があなたのコンピューターからそのプロバイダーへ直接送られます。ポリシーによればOpenAI、Anthropic、OpenRouter、Groq、Cerebras、Z.AI、AWS Bedrockなどが該当し得ます。ローカルまたはオンデバイスのエンドポイントなら避けられます。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらはメンテナーの申告であり、監査結果ではありません。コードはMITライセンスで公開されていますが、PromptQuorumはコードを読んでおらず、アプリの通信も調べていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**書き手や開発者**：クラウドサービスやサブスクなしで、エディタ、チャット欄、ターミナルに音声入力したい方。',
          '**アクセシビリティ利用者や自作派**：フォークやスクリプト連携ができる小さなオープンな実装を求める方。',
          '**プライバシー重視の方**：モデルのダウンロードを受け入れ、文字起こしを自分のマシンに留めたい方。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**精度と速度。** PromptQuorumはどの言語でも単語誤り率、遅延、文字起こし品質を測定していません。上記の言語数はプロジェクトの公表値です。',
          '**ハードウェアごとの性能。** CPUのみのマシン、古いMac、各種GPUでの動作時間は検証しておらず、RAM要件も公開されていません。',
          '**話しながらの逐次表示はありません。** プロジェクトのFAQによれば、Handyは区切りごとに録音してから文字起こしするため、テキストは話し終えた後に表示されます。',
          '**プロジェクト自身が挙げる制約。** macOSではBluetoothヘッドセットのマイクで再生品質が下がることがあります。fnやGlobeのショートカットはAppleのキーボードのみ、Waylandへの対応は限定的で、Windowsでは管理者として実行中のアプリへの貼り付けは、Handyも管理者で実行しない限りできません。',
          '**インストーラーの署名。** プロジェクトのFAQによれば、macOS版はCJ Pais氏個人のApple開発者アカウント、Windowsの更新はYNYNG LLCで署名されています。PromptQuorumは署名や公証を確認していません。',
          '**1.0未満であること。** バージョンは0.10.3で、READMEは積極的に開発中で既知の問題があるとしています。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: ['アプリ', '対応プラットフォーム', '価格／ライセンス', '主な違い'],
        rows: [
          {
            'アプリ': '[MacWhisper](/ja/power-local-llm/macwhisper-review)',
            '対応プラットフォーム': 'macOS',
            '価格／ライセンス': 'フリーミアム／プロプライエタリ',
            '主な違い': 'WhisperとParakeetによるローカル文字起こしを買い切りで提供するMac専用アプリ。クローズドソース',
          },
          {
            'アプリ': '[TranscriptionSuite](/ja/power-local-llm/transcriptionsuite-review)',
            '対応プラットフォーム': 'macOS、Windows、Linux',
            '価格／ライセンス': '無料／GPL-3.0',
            '主な違い': 'ライブ文字起こし、話者分離、検索可能なオーディオノートを備え、WindowsとLinuxではエンジンがDockerで動作',
          },
          {
            'アプリ': '[AquaVoice](/ja/power-local-llm/aquavoice-review)',
            '対応プラットフォーム': 'macOS、Windows、iOS、Android',
            '価格／ライセンス': 'フリーミアム／プロプライエタリ',
            '主な違い': 'アクティブなアプリに入力するクラウド型の音声入力サービスで、オフラインの選択肢ではありません',
          },
        ],
        note: 'PromptQuorumのディレクトリにある同カテゴリのアプリです。最新の価格、ライセンス、対応プラットフォームは各アプリのページで確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'インターネットに接続していないコンピューターでもHandyは動きますか？',
            a: 'モデルが配置されていれば動きます。プロジェクトはモデルファイルをアプリのモデルフォルダに手動でコピーする方法を文書化しており、共有のHugging Faceキャッシュにあるモデルも自動で認識します。そこに置いた独自のWhisper GGMLの.binファイルは「Custom Models」に表示されます。',
          },
          {
            q: 'どのモデルを選べばよいですか？',
            a: 'プロジェクトの[ドキュメント](https://handy.computer/docs/models)は、英語や対応する欧州言語の多くの利用者にParakeet V3、十分なGPUで最高品質の英語を求める場合にCohere Transcribe、幅広い多言語にWhisperを勧めています。日本語にはWhisperやCohere Transcribeが対応します。PromptQuorumは比較していません。 ドキュメントによれば、Parakeetは数字を単語で、Whisperは数字（1、2など）で出力します。',
          },
          {
            q: 'HandyはWaylandで動作しますか？',
            a: '対応は限定的です。READMEによれば、テキスト入力にはwtypeまたはdotoolが必要で、グローバルショートカットはデスクトップ環境側で`handy --toggle-transcription`を実行するよう設定する必要があり、Ubuntu 26.04ではwtypeの代わりにydotoolが必要です。',
          },
          {
            q: 'スクリプトやRaycastからHandyを操作できますか？',
            a: 'できます。--toggle-transcription、--toggle-post-process、--cancelなどのフラグで実行中のインスタンスを操作でき、READMEには第三者開発者による、録音を開始・停止するRaycast拡張機能へのリンクがあります。',
          },
          {
            q: 'Handyのリリースは署名されていますか？',
            a: 'プロジェクトのFAQによれば、macOS版は開発者個人のAppleアカウント、Windowsの更新はYNYNG LLCで署名されています。READMEは、リリースファイルがTauriのアップデーター署名形式を使い、インストーラーの横に.sigファイルがあるとしています。',
          },
          {
            q: 'Handyの最新バージョンは何ですか？',
            a: '最新版は0.10.3で、2026年12月7日に[GitHubのReleasesページ](https://github.com/cjpais/Handy/releases/tag/v0.10.3)で公開されました。PromptQuorumはこのバージョンをテストしていません。',
          },
          {
            q: 'HandyをWindows、macOS、Linuxにインストールするには？',
            a: '[handy.computer](https://handy.computer)またはReleasesページからインストーラーを入手します。コミュニティ版パッケージ（macOSは`brew install --cask handy`、Windowsは`winget install cjpais.Handy`）もありますが、開発者は保守していません。',
          },
          {
            q: 'Handyは日本語の文字起こしに対応していますか？',
            a: '対応はモデル次第です。ドキュメントによると、Whisperは99以上の言語、Cohere Transcribeは日本語を含む14言語に対応します。Parakeet V3の対応は欧州25言語です。Cohere Transcribeは言語を手動で選びます。 日本語で使うには、設定の「モデル」で日本語対応モデル（WhisperやCohere Transcribeなど）を選び、言語に日本語を指定します。',
          },
          {
            q: 'Handyは読み上げ（音声合成）アプリですか？',
            a: 'いいえ。Handyは音声認識で、話した内容を文字にします。情報源に読み上げ機能の記載はありません。FAQによれば、システム音声の取り込みやライブ字幕にもまだ対応していません。',
          },
          {
            q: 'Handyのデータはどこに保存されますか（com.pais.handy）？',
            a: 'READMEによれば、アプリのデータフォルダはmacOSが~/Library/Application Support/com.pais.handy/、WindowsがAppData\\Roaming\\com.pais.handy\\、Linuxが~/.config/com.pais.handy/で、モデルはその中のmodelsに置きます。',
          },
          {
            q: 'Handyの後処理はどう使いますか？',
            a: 'Advancedの実験的機能で有効にし、プロバイダーを選んでプロンプトを書きます。専用のショートカットがあります。ローカルAIではLM StudioなどOpenAI互換サーバーに接続します。クラウドのプロバイダーには文字起こしが送られます。',
          },
          {
            q: 'Handyが文字起こしではなく以前のクリップボードの内容を貼り付ける場合は？',
            a: '[README](https://github.com/cjpais/Handy#readme)は、macOSとWindowsではDebugパネル（CmdまたはCtrl+Shift+D）のReliable Paste（Beta）を試すか、Paste Delay (After)を長くすることを勧めています。先に履歴で文字起こし自体が正しいか確認してください。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Handyは、Windows、macOS、Linuxのどのアプリにも音声入力できる、小さく、活発に更新される無料のオープンソースの手段で、プロジェクトによれば音声認識は自分のコンピューター上で動作します。一方で、まだバージョン1.0未満であり、プロジェクト自身がmacOSのBluetoothやLinuxのWaylandに関する制約を挙げており、精度と速度はここでは検証できませんでした。アカウントもサブスクもなしでプッシュトゥトーク式の音声入力を使いたく、自分のハードウェアで試せる方に向いています。実証された精度、洗練されたWayland対応、ベンダーのサポートが必要な方は、まず試してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Handy公式サイト](https://handy.computer) — 説明とダウンロード。',
          '[HandyのAboutページ](https://handy.computer/about) — プロジェクトの目標と仕組み。',
          '[Handyのドキュメント](https://handy.computer/docs) — モデル、言語、設定、FAQ。',
          '[Handyのプライバシーポリシー](https://handy.computer/privacy) — データの扱い、ネットワーク利用、後処理プロバイダー。2026年9月18日施行。',
          '[GitHubのHandy](https://github.com/cjpais/Handy) — README、MITライセンス、インストール手順、既知の問題。',
          '[Handyのリリース](https://github.com/cjpais/Handy/releases) — バージョン0.10.3、リリースノート、インストーラー。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[MacWhisperレビュー](/ja/power-local-llm/macwhisper-review) — WhisperとParakeetでローカル文字起こしを行うMacアプリ。',
          '[TranscriptionSuiteレビュー](/ja/power-local-llm/transcriptionsuite-review) — 話者ラベルとライブ文字起こしを備えた無料のローカル音声認識。',
          '[Whisper.cppレビュー](/ja/power-local-llm/whisper-cpp-review) — 多くのローカル音声入力ツールの基盤となるWhisperのC++移植版。',
          '[FluidVoiceレビュー](/ja/power-local-llm/fluidvoice-review) — 比較できる別の無料ローカル音声入力アプリ。',
          '[OpenWhisprレビュー](/ja/power-local-llm/openwhispr-review) — ローカルとクラウドを選べるオープンソースの音声入力アプリ。',
          '[音声・オーディオツール比較](/ja/power-local-llm/local-llm-voice-audio-compared) — このレビューが属するカテゴリ比較。',
          '[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-04-24',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/handy-review-hero-pt.webp',
    title: 'Análise do Handy: app gratuito de ditado offline',
    seoTitle: 'Análise do Handy: app gratuito de ditado offline',
    intro: 'O Handy é um app de desktop gratuito e de código aberto de [CJ Pais](https://github.com/cjpais) e colaboradores: você mantém um atalho pressionado, fala, solta, e o texto transcrito é colado no campo de texto que você está usando. O projeto afirma que o reconhecimento de voz roda no seu próprio computador e funciona totalmente offline depois que um modelo é baixado. Esta análise se baseia no site, na documentação, na política de privacidade e no repositório do GitHub; a PromptQuorum não testou o app na prática.',
    metaDescription: 'Análise do Handy: app de desktop gratuito (MIT) que converte fala em texto no seu computador e cola onde quiser. Windows, macOS e Linux; não testado.',
    twitterDescription: 'Análise do Handy: ditado offline gratuito com aperte para falar no Windows, macOS e Linux. O que as fontes confirmam sobre modelos, privacidade e instaladores e o que não confirmam.',
    audience: 'Redatores, desenvolvedores e usuários de acessibilidade que querem ditado com aperte para falar no próprio computador e precisam saber o que as fontes confirmam, o que é só afirmação e quanto custa.',
    readTime: '6 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Handy',
    targetKeywords: [
      'análise handy',
      'handy fala para texto',
      'app de ditado offline',
      'reconhecimento de voz de código aberto',
      'ditado aperte para falar windows mac linux',
      'app de ditado whisper',
      'handy.computer',
      'handy download',
      'handy.computer download',
      'handy github',
      'handy ditado por voz',
    ],
    current_models_mentioned: ['Whisper', 'Parakeet', 'Cohere Transcribe'],
    current_hardware_mentioned: ['Apple silicon', 'GPU'],
    leadAnswerBlock: '**O Handy (versão 0.10.3) é um app de desktop gratuito com licença MIT que converte sua fala em texto no seu próprio computador e cola no campo de texto em que você está digitando.** Ele roda no Windows, macOS e Linux, exige um download único de modelo, e as informações sobre ele vêm do site, da documentação, da política de privacidade e do repositório do GitHub do autor, salvo quando outra fonte é citada.',
    quickAnswerTop: {
      pt: {
        question: 'O Handy realmente funciona offline?',
        answer: 'Segundo o projeto, sim: depois que o modelo de voz é baixado, o áudio é transcrito no seu computador sem conexão com a internet. A política de privacidade acrescenta que a transcrição comum não envia áudio nem texto aos mantenedores; a rede é usada para verificar atualizações, baixar modelos e o pós-processamento opcional.',
        bullets: [
          'Mantenha um atalho pressionado para gravar e solte para colar, ou toque uma vez para iniciar e outra para parar.',
          'O silêncio é filtrado por um detector de atividade de voz Silero antes da transcrição.',
          'Uma etapa opcional de pós-processamento pode limpar o texto com um modelo de IA que você configura.',
          'Opções de linha de comando permitem acionar a gravação a partir de scripts e desktops Linux.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Resposta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'O que é o Handy?',
        anchor: 'what-is-handy',
      },
      {
        label: 'Onde obter',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos',
        anchor: 'requirements',
      },
      {
        label: 'Como começar',
        anchor: 'getting-started',
      },
      {
        label: 'Recursos confirmados pelas fontes',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Para quem serve',
        anchor: 'who-should-use',
      },
      {
        label: 'O que não conseguimos verificar',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Concorrentes e alternativas',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Perguntas frequentes',
        anchor: 'faq',
      },
      {
        label: 'Veredicto',
        anchor: 'verdict',
      },
      {
        label: 'Fontes',
        anchor: 'sources',
      },
      {
        label: 'Leituras relacionadas',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O Handy é um app de desktop de código aberto que grava sua voz quando você aperta um atalho, transcreve com um modelo de voz local e cola o texto no app ativo.',
          },
          {
            type: 'plain-terms',
            text: 'Você aperta uma combinação de teclas, diz uma frase, solta, e as palavras aparecem onde está o cursor; segundo o projeto, não são necessários conta nem conexão com a internet depois que o modelo está no seu disco.',
          },
        ],
        items: [
          'Manutenção: a versão mais recente, 0.10.3, foi publicada em 7 de dezembro de 2026 e o ramo principal mudou pela última vez em 9 de dezembro de 2026, então não se aplica o aviso de projeto abandonado.',
          'Custo: sem plano pago; o projeto pede doações e lista patrocinadores.',
          'Modelos: Whisper, Parakeet, Cohere Transcribe e outros, baixados uma vez e executados localmente; a versão 0.10.0 também adicionou a transcrição de arquivos de áudio.',
          'Instaladores: arquivos .dmg, .exe, .msi, .AppImage, .deb e .rpm na página de Releases do GitHub.',
          'Autoria: CJ Pais com colaboradores; o projeto se define como «forkável» em vez de o melhor app de ditado.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise se baseia em [handy.computer](https://handy.computer), na documentação, na política de privacidade e no repositório do GitHub. A PromptQuorum não instalou nem mediu o app, então precisão e velocidade não são avaliadas.',
          },
        ],
      },
      overview: {
        id: 'what-is-handy',
        title: 'O que é o Handy?',
        content: [
          '**O Handy é um app de desktop multiplataforma de fala para texto que grava enquanto você mantém pressionado um atalho configurável, transcreve o áudio localmente e cola o resultado no aplicativo em foco.** O projeto se descreve como gratuito, de código aberto, privado e simples: «uma ferramenta, uma tarefa». O código tem licença MIT e o repositório foi criado em fevereiro de 2025.',
          '**A página «About» diz que o Handy não tenta ser o melhor app de fala para texto, e sim «o mais forkável»,** e convida colaboradores que conheçam Rust. É um programa para baixar, não um serviço hospedado.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O Handy é um download de desktop para macOS, Windows e Linux; nenhuma versão para iOS, Android ou web está listada.**',
        ],
        columns: ['Opção', 'Onde obter'],
        rows: [
          {
            'Opção': 'macOS',
            'Onde obter': '.dmg (Apple silicon, Intel): [handy.computer](https://handy.computer)',
          },
          {
            'Opção': 'Windows',
            'Onde obter': '.exe, .msi (x64, ARM64): [handy.computer](https://handy.computer)',
          },
          {
            'Opção': 'Linux',
            'Onde obter': '.AppImage, .deb, .rpm (x86_64, ARM64): [handy.computer](https://handy.computer)',
          },
          {
            'Opção': 'Site',
            'Onde obter': '[handy.computer](https://handy.computer)',
          },
          {
            'Opção': 'Política de privacidade',
            'Onde obter': '[handy.computer/privacy](https://handy.computer/privacy)',
          },
          {
            'Opção': 'Código-fonte',
            'Onde obter': '[github.com/cjpais/Handy](https://github.com/cjpais/Handy), licença MIT',
          },
        ],
        note: 'Versão abordada: 0.10.3, publicada em 7 de dezembro de 2026 segundo a [página de Releases do GitHub](https://github.com/cjpais/Handy/releases), que também lista todos os instaladores. O botão principal do site oferece a versão Apple silicon para Mac. Existem pacotes do Homebrew (`brew install --cask handy`) e do winget (`winget install cjpais.Handy`), mas não são mantidos pelos desenvolvedores; no Debian ou Ubuntu, instale o .deb com `sudo apt install ./Handy_*.deb`. O app é gratuito.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**O site não informa versões mínimas do sistema; as necessidades de hardware dependem do modelo de voz escolhido.**',
        ],
        columns: ['Item', 'O que dizem as fontes'],
        rows: [
          {
            Item: 'Sistema operacional',
            'O que dizem as fontes': 'O site não indica mínimos; a configuração de build do projeto define macOS 10.15 como mínimo; há downloads para Windows x64 e ARM64 e Linux x86_64 e ARM64; o cask comunitário do Homebrew indica macOS 13 ou mais recente',
          },
          {
            Item: 'Modelos de voz',
            'O que dizem as fontes': 'Baixados dentro do app, por exemplo Parakeet V3 (cerca de 478 MB), Whisper Small a Turbo (cerca de 487 MB a 1,6 GB) e Cohere Transcribe (cerca de 1,8 GB), segundo a documentação',
          },
          {
            Item: 'Hardware',
            'O que dizem as fontes': 'Os modelos Whisper usam aceleração por GPU quando disponível; o Parakeet é descrito como otimizado para CPU; nenhum valor de RAM é informado',
          },
          {
            Item: 'Permissões',
            'O que dizem as fontes': 'Acesso ao microfone e à acessibilidade, solicitado na primeira abertura',
          },
          {
            Item: 'Extras no Linux',
            'O que dizem as fontes': 'xdotool (X11), wtype ou dotool (Wayland) para digitar texto; libgtk-layer-shell em tempo de execução',
          },
          {
            Item: 'Internet',
            'O que dizem as fontes': 'Necessária para baixar modelos e, se ativada, verificar atualizações; os arquivos de modelo também podem ser copiados manualmente',
          },
        ],
        note: 'Os tamanhos são valores aproximados da documentação do projeto; a lista no app pode variar.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Como começar',
        content: [
          '**Os passos seguem o README do projeto; a PromptQuorum não os executou.**',
        ],
        numberedItems: [
          {
            title: 'Instale o Handy',
            whyItMatters: 'Baixe o instalador do seu sistema no site ou na página de Releases e instale.',
          },
          {
            title: 'Conceda as permissões',
            whyItMatters: 'Abra o Handy e permita o acesso ao microfone e à acessibilidade quando o sistema pedir.',
          },
          {
            title: 'Baixe um modelo',
            whyItMatters: 'Abra Configurações, depois Modelos, e baixe um modelo como Parakeet, Whisper ou Cohere Transcribe; é a etapa principal que precisa de internet.',
          },
          {
            title: 'Dite',
            whyItMatters: 'Clique em qualquer campo de texto, mantenha o atalho pressionado, fale e solte; o Handy cola a transcrição. O padrão é Option+Espaço no macOS, Ctrl+Espaço no Windows e Ctrl+Alt+Espaço no Linux, e dá para mudar.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Tudo abaixo vem do site, da documentação, da política de privacidade, do README ou das notas de versão; nada foi testado de forma independente.**',
        ],
        items: [
          '**Segurar ou tocar.** O atalho é configurável; segurar grava até soltar, um toque alterna a gravação, e há modos só de segurar e só de alternar.',
          '**Modelos locais.** Parakeet V3 (25 idiomas europeus, detecção automática), Whisper (mais de 99 idiomas), Cohere Transcribe (14 idiomas) e outros, segundo a [página de modelos](https://handy.computer/docs/models); seus arquivos Whisper GGML aparecem em «Custom Models».',
          '**Arquivos de áudio.** Desde a versão 0.10.0, é possível transcrever um arquivo pela aba de histórico ou arrastando-o para a janela, segundo as notas de versão.',
          '**Filtragem por atividade de voz.** O Silero VAD remove o silêncio antes da transcrição.',
          '**Palavras personalizadas e histórico.** As configurações incluem uma lista de palavras personalizadas, prompts próprios e um histórico de transcrições que guarda as gravações.',
          '**Pós-processamento opcional.** Uma segunda passada experimental pode reescrever a transcrição com um modelo de IA que você configura, local ou na nuvem; fica desligada até você configurá-la.',
        ],
        note: 'No Linux, a sobreposição de gravação vem desativada por padrão porque alguns compositores a tratam como janela ativa, o que pode impedir a colagem.',
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**A política de privacidade, em vigor desde 18 de setembro de 2026, diz que o Handy não exige conta, não contém publicidade, análise comportamental nem telemetria de rastreamento, e não envia o áudio do microfone nem as transcrições aos mantenedores durante a transcrição comum.** Gravações, transcrições, histórico, configurações, palavras personalizadas e logs ficam no seu dispositivo; por padrão o Handy mantém um número limitado de entradas recentes com o áudio, e você pode mudar o período de retenção ou definir o limite do histórico como zero. As versões oficiais omitem o texto das transcrições nos logs. A política diz ainda que o Handy não aplica criptografia própria aos arquivos locais de histórico e configurações; eles são protegidos pela sua conta do sistema.',
          'O app usa a rede em três casos: verificação de atualizações no GitHub Releases (ativada por padrão, pode ser desligada), download de modelos do Hugging Face ou, como alternativa, de [blob.handy.computer](https://blob.handy.computer) via Cloudflare, e o pós-processamento opcional. Se você configurar um provedor em nuvem para o pós-processamento, a transcrição, o prompt e sua credencial vão direto do seu computador para esse provedor, que segundo a política pode ser OpenAI, Anthropic, OpenRouter, Groq, Cerebras, Z.AI ou AWS Bedrock; um endpoint local ou no próprio dispositivo evita isso.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Essas são declarações dos mantenedores, não resultados de auditoria. O código é público sob a licença MIT, mas a PromptQuorum não o leu nem inspecionou o tráfego de rede do app.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Redatores e desenvolvedores** que querem ditar em editores, chats e terminais sem serviço em nuvem nem assinatura.',
          '**Usuários de acessibilidade e entusiastas** que querem uma base de código pequena e aberta para fazer fork ou automatizar.',
          '**Usuários atentos à privacidade** que aceitam um download de modelo e querem as transcrições na própria máquina.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Precisão e velocidade.** A PromptQuorum não mediu taxas de erro de palavras, latência nem qualidade de transcrição em nenhum idioma; os números de idiomas são do próprio projeto.',
          '**Desempenho por hardware.** Não foram testados os tempos em máquinas só com CPU, Macs antigos nem diferentes GPUs, e nenhum requisito de RAM é publicado.',
          '**Sem texto em tempo real.** Segundo o FAQ do projeto, o Handy grava um trecho e depois transcreve; o texto aparece quando você termina de falar, não enquanto fala.',
          '**Limitações que o próprio projeto lista.** No macOS, o microfone de um fone Bluetooth pode reduzir a qualidade de reprodução; atalhos com fn e Globe só funcionam em teclados Apple; o suporte a Wayland é limitado, e o Windows impede colar em apps executados como administrador, a menos que o Handy também esteja.',
          '**Assinatura dos instaladores.** O FAQ do projeto diz que as versões de macOS são assinadas com a conta pessoal de desenvolvedor Apple de CJ Pais e as atualizações do Windows pela YNYNG LLC; a PromptQuorum não verificou assinaturas nem notarização.',
          '**Status anterior à 1.0.** A versão é a 0.10.3, e o README diz que o projeto está em desenvolvimento ativo e tem problemas conhecidos.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: ['App', 'Plataformas', 'Preço / licença', 'Diferença principal'],
        rows: [
          {
            App: '[MacWhisper](/pt/power-local-llm/macwhisper-review)',
            Plataformas: 'macOS',
            'Preço / licença': 'Freemium / Proprietária',
            'Diferença principal': 'App só para Mac com compra única para transcrição local com Whisper e Parakeet; código fechado',
          },
          {
            App: '[TranscriptionSuite](/pt/power-local-llm/transcriptionsuite-review)',
            Plataformas: 'macOS, Windows, Linux',
            'Preço / licença': 'Grátis / GPL-3.0',
            'Diferença principal': 'Acrescenta transcrição ao vivo, diarização de falantes e um caderno de áudio pesquisável; o motor roda em Docker no Windows e no Linux',
          },
          {
            App: '[AquaVoice](/pt/power-local-llm/aquavoice-review)',
            Plataformas: 'macOS, Windows, iOS, Android',
            'Preço / licença': 'Freemium / Proprietária',
            'Diferença principal': 'Serviço de ditado em nuvem que digita no app ativo, portanto não é uma opção offline',
          },
        ],
        note: 'São apps da mesma categoria do diretório da PromptQuorum; confirme preço, licença e plataformas atuais na página de cada um.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Handy roda em um computador sem internet?',
            a: 'Sim, depois que os modelos estão no lugar: o projeto documenta como copiar arquivos de modelo manualmente para a pasta de modelos do app, e o Handy também reconhece modelos que já estejam no cache compartilhado do Hugging Face. Arquivos .bin Whisper GGML próprios colocados ali aparecem em «Custom Models».',
          },
          {
            q: 'Qual modelo devo escolher?',
            a: 'A [documentação](https://handy.computer/docs/models) recomenda o Parakeet V3 para a maioria dos usuários em inglês ou outro idioma europeu suportado, o Cohere Transcribe para a máxima qualidade em inglês com uma GPU capaz e o Whisper para ampla cobertura de idiomas; a PromptQuorum não os comparou. Segundo a documentação, o Parakeet escreve números por extenso e o Whisper em algarismos.',
          },
          {
            q: 'O Handy funciona no Wayland?',
            a: 'O suporte é limitado: segundo o README, digitar texto exige wtype ou dotool, os atalhos globais precisam ser definidos no seu ambiente de desktop para executar `handy --toggle-transcription`, e o Ubuntu 26.04 precisa do ydotool em vez do wtype.',
          },
          {
            q: 'Posso controlar o Handy por scripts ou Raycast?',
            a: 'Sim: opções como --toggle-transcription, --toggle-post-process e --cancel controlam uma instância em execução, e o README indica uma extensão do Raycast feita por um desenvolvedor terceiro que inicia e interrompe a gravação.',
          },
          {
            q: 'As versões do Handy são assinadas?',
            a: 'Segundo o FAQ do projeto, as versões de macOS são assinadas com a conta Apple pessoal do desenvolvedor e as atualizações do Windows pela YNYNG LLC. O README acrescenta que os arquivos usam o formato de assinatura de atualização do Tauri, com um .sig ao lado dos instaladores.',
          },
          {
            q: 'Qual é a versão mais recente do Handy?',
            a: 'A versão mais recente é a 0.10.3, publicada em 7 de dezembro de 2026 na [página de Releases do GitHub](https://github.com/cjpais/Handy/releases/tag/v0.10.3). A PromptQuorum não testou esta versão.',
          },
          {
            q: 'Como instalar o Handy no Windows, macOS ou Linux?',
            a: 'Baixe o instalador em [handy.computer](https://handy.computer) ou na página de Releases. Há também pacotes da comunidade: `brew install --cask handy` no macOS e `winget install cjpais.Handy` no Windows; os desenvolvedores não os mantêm.',
          },
          {
            q: 'Quais idiomas o Handy transcreve?',
            a: 'Depende do modelo: segundo a documentação, o Whisper cobre mais de 99 idiomas, o Parakeet V3 25 idiomas europeus e o Cohere Transcribe 14, incluindo japonês, chinês, coreano e árabe. No Cohere Transcribe o idioma é escolhido manualmente. Escolha em Configurações, Modelos um modelo que cubra o seu idioma e depois selecione o idioma.',
          },
          {
            q: 'O Handy converte texto em voz?',
            a: 'Não. O Handy é de voz para texto: transforma o que você fala em texto escrito. As fontes não descrevem leitura em voz alta. O FAQ também informa que ele ainda não captura o áudio do sistema nem mostra legendas ao vivo.',
          },
          {
            q: 'Onde o Handy guarda os dados (com.pais.handy)?',
            a: 'Segundo o README, a pasta de dados é ~/Library/Application Support/com.pais.handy/ no macOS, AppData\\Roaming\\com.pais.handy\\ no Windows e ~/.config/com.pais.handy/ no Linux; os modelos vão na subpasta models.',
          },
          {
            q: 'Como funciona o pós-processamento do Handy?',
            a: 'Ative em Advanced, recursos experimentais, escolha um provedor e escreva um prompt; ele tem atalho próprio. Para IA local, aponte para um servidor compatível com OpenAI, como o LM Studio. Provedores na nuvem recebem sua transcrição.',
          },
          {
            q: 'O que fazer se o Handy colar um texto antigo da área de transferência?',
            a: 'O [README](https://github.com/cjpais/Handy#readme) sugere o Reliable Paste (Beta) no macOS e no Windows, no painel Debug (Cmd ou Ctrl+Shift+D), ou um Paste Delay (After) maior. Confira antes no histórico se a transcrição está correta.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Handy é um jeito pequeno, ativamente atualizado, gratuito e de código aberto de ditar em qualquer app no Windows, macOS ou Linux, com um reconhecimento de voz que, segundo o projeto, roda no seu próprio computador. Em contrapartida, ainda está abaixo da versão 1.0, o próprio projeto lista limitações com Bluetooth no macOS e Wayland no Linux, e nada sobre precisão ou velocidade pôde ser verificado aqui. Serve para quem quer ditado com aperte para falar sem conta nem assinatura e pode testá-lo no próprio hardware; quem precisa de precisão comprovada, uma experiência polida no Wayland ou suporte do fabricante deve testar antes.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Handy](https://handy.computer) — descrição e downloads.',
          '[Página About do Handy](https://handy.computer/about) — objetivos do projeto e funcionamento.',
          '[Documentação do Handy](https://handy.computer/docs) — modelos, idiomas, configurações e FAQ.',
          '[Política de privacidade do Handy](https://handy.computer/privacy) — tratamento de dados, uso da rede e provedores de pós-processamento, em vigor desde 18 de setembro de 2026.',
          '[Handy no GitHub](https://github.com/cjpais/Handy) — README, licença MIT, notas de instalação e problemas conhecidos.',
          '[Versões do Handy](https://github.com/cjpais/Handy/releases) — versão 0.10.3, notas de versão e instaladores.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do MacWhisper](/pt/power-local-llm/macwhisper-review) — um app para Mac de transcrição local com Whisper e Parakeet.',
          '[Análise do TranscriptionSuite](/pt/power-local-llm/transcriptionsuite-review) — fala para texto local gratuito com rótulos de falante e transcrição ao vivo.',
          '[Análise do Whisper.cpp](/pt/power-local-llm/whisper-cpp-review) — o port em C++ do Whisper em que muitas ferramentas de ditado locais se baseiam.',
          '[Análise do FluidVoice](/pt/power-local-llm/fluidvoice-review) — outro app gratuito de ditado local para comparar.',
          '[Análise do OpenWhispr](/pt/power-local-llm/openwhispr-review) — um app de ditado de código aberto com opções locais e na nuvem.',
          '[Ferramentas de voz e áudio comparadas](/pt/power-local-llm/local-llm-voice-audio-compared) — a comparação de categoria a que esta análise pertence.',
          '[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-04-24',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/handy-review-hero-ar.webp',
    title: 'مراجعة Handy: تطبيق مجاني للإملاء الصوتي دون اتصال',
    seoTitle: 'مراجعة Handy: تطبيق مجاني للإملاء الصوتي دون اتصال',
    intro: 'Handy تطبيق مكتبي مجاني ومفتوح المصدر من [CJ Pais](https://github.com/cjpais) ومساهمين: تضغط على اختصار وتتحدث ثم تترك الضغط، فيُلصق النص المفرّغ في حقل النص الذي تستخدمه. يقول المشروع إن التعرف على الكلام يعمل على جهازك ويعمل دون اتصال تمامًا بعد تنزيل نموذج. تستند هذه المراجعة إلى الموقع والوثائق وسياسة الخصوصية ومستودع GitHub، ولم تختبر PromptQuorum التطبيق عمليًا.',
    metaDescription: 'مراجعة Handy: تطبيق مكتبي مجاني بترخيص MIT يحوّل الكلام إلى نص على جهازك ويلصقه في أي مكان. يعمل على Windows وmacOS وLinux؛ لم يُختبر عمليًا.',
    twitterDescription: 'مراجعة Handy: إملاء مجاني دون اتصال بالضغط للتحدث على Windows وmacOS وLinux. ما تؤكده المصادر عن النماذج والخصوصية وملفات التثبيت وما لا تؤكده.',
    audience: 'الكتّاب والمطورون ومستخدمو أدوات إتاحة الوصول الذين يريدون إملاءً بالضغط للتحدث على حاسوبهم ويحتاجون إلى معرفة ما تؤكده المصادر وما هو مجرد ادعاء وكم يكلف.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Handy',
    targetKeywords: [
      'مراجعة handy',
      'handy تحويل الكلام إلى نص',
      'تطبيق إملاء دون اتصال',
      'تعرف على الكلام مفتوح المصدر',
      'إملاء بالضغط للتحدث windows mac linux',
      'تطبيق إملاء whisper',
      'handy.computer',
      'handy تحويل الصوت إلى نص',
      'handy.computer',
      'handy whisper',
      'تطبيق handy للإملاء',
    ],
    current_models_mentioned: ['Whisper', 'Parakeet', 'Cohere Transcribe'],
    current_hardware_mentioned: ['Apple silicon', 'GPU'],
    leadAnswerBlock: '**Handy (الإصدار 0.10.3) تطبيق مكتبي مجاني بترخيص MIT يحوّل كلامك إلى نص على جهازك ويلصقه في حقل النص الذي تكتب فيه.** يعمل على Windows وmacOS وLinux، ويتطلب تنزيل نموذج مرة واحدة، وما يرد عنه مصدره موقع المطوّر ووثائقه وسياسة الخصوصية ومستودع GitHub ما لم يُذكر مصدر آخر.',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Handy فعلًا دون اتصال بالإنترنت؟',
        answer: 'بحسب المشروع، نعم: بعد تنزيل نموذج الكلام يُفرَّغ الصوت على جهازك دون اتصال بالإنترنت. وتضيف سياسة الخصوصية أن التفريغ العادي لا يرسل صوتًا ولا نصًا إلى القائمين على المشروع؛ وتُستخدم الشبكة للتحقق من التحديثات وتنزيل النماذج والمعالجة اللاحقة الاختيارية.',
        bullets: [
          'اضغط على الاختصار مع الاستمرار للتسجيل واتركه للصق، أو اضغط مرة للبدء ومرة أخرى للإيقاف.',
          'تُحذف فترات الصمت بكاشف نشاط صوتي من Silero قبل التفريغ.',
          'يمكن لخطوة معالجة لاحقة اختيارية تنقيح النص بنموذج ذكاء اصطناعي تضبطه أنت.',
          'تتيح خيارات سطر الأوامر تشغيل التسجيل من السكربتات وسطوح مكتب Linux.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'إجابة سريعة',
        anchor: 'quick-answer',
      },
      {
        label: 'ما هو Handy؟',
        anchor: 'what-is-handy',
      },
      {
        label: 'كيف تحصل عليه',
        anchor: 'get-it',
      },
      {
        label: 'المتطلبات',
        anchor: 'requirements',
      },
      {
        label: 'كيف تبدأ',
        anchor: 'getting-started',
      },
      {
        label: 'الميزات التي أكدتها المصادر',
        anchor: 'key-features',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'لمن يناسب',
        anchor: 'who-should-use',
      },
      {
        label: 'ما لم نتمكن من التحقق منه',
        anchor: 'who-should-not-use',
      },
      {
        label: 'المنافسون والبدائل',
        anchor: 'vs-alternatives',
      },
      {
        label: 'الأسئلة الشائعة',
        anchor: 'faq',
      },
      {
        label: 'الخلاصة',
        anchor: 'verdict',
      },
      {
        label: 'المصادر',
        anchor: 'sources',
      },
      {
        label: 'قراءات ذات صلة',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Handy تطبيق مكتبي مفتوح المصدر يسجّل صوتك عند الضغط على اختصار، ويفرّغه بنموذج كلام محلي، ويلصق النص في التطبيق النشط.',
          },
          {
            type: 'plain-terms',
            text: 'تضغط على مجموعة مفاتيح، وتقول جملة، وتترك الضغط، فتظهر الكلمات عند المؤشر؛ وبحسب المشروع لا حاجة إلى حساب ولا إلى اتصال بالإنترنت متى كان النموذج على قرصك.',
          },
        ],
        items: [
          'الصيانة: نُشر أحدث إصدار 0.10.3 في 7 ديسمبر 2026 وتغيّر الفرع الرئيسي آخر مرة في 9 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف.',
          'التكلفة: لا توجد باقة مدفوعة؛ يطلب المشروع التبرعات ويذكر رعاة.',
          'النماذج: Whisper وParakeet وCohere Transcribe وغيرها، تُنزَّل مرة واحدة وتعمل محليًا؛ وأضاف الإصدار 0.10.0 تفريغ الملفات الصوتية أيضًا.',
          'ملفات التثبيت: ملفات .dmg و.exe و.msi و.AppImage و.deb و.rpm في صفحة Releases على GitHub.',
          'المطوّر: CJ Pais مع مساهمين؛ يصف المشروع نفسه بأنه قابل للتفريع (fork) لا بأنه أفضل تطبيق إملاء.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند هذه المراجعة إلى [handy.computer](https://handy.computer) ووثائقه وسياسة الخصوصية ومستودع GitHub. لم تثبّت PromptQuorum التطبيق ولم تقس أداءه، لذا لا تُقيَّم الدقة والسرعة.',
          },
        ],
      },
      overview: {
        id: 'what-is-handy',
        title: 'ما هو Handy؟',
        content: [
          '**Handy تطبيق مكتبي متعدد المنصات لتحويل الكلام إلى نص: يسجّل ما دمت تضغط على اختصار قابل للضبط، ويفرّغ الصوت محليًا، ويلصق النتيجة في التطبيق الذي يحمل التركيز.** يصف المشروع نفسه بأنه مجاني ومفتوح المصدر وخاص وبسيط: «أداة واحدة لمهمة واحدة». الشيفرة بترخيص MIT وأُنشئ المستودع في فبراير 2025.',
          '**تقول صفحة About إن Handy لا يسعى إلى أن يكون أفضل تطبيق لتحويل الكلام إلى نص بل «الأسهل في التفريع»،** وترحب بمساهمين يعرفون لغة Rust. وهو برنامج يُنزَّل وليس خدمة مستضافة.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يتوفر Handy للتنزيل على macOS وWindows وLinux؛ ولا تُذكر نسخة لـ iOS أو Android أو الويب.**',
        ],
        columns: ['الخيار', 'مصدر الحصول عليه'],
        rows: [
          {
            'الخيار': 'macOS',
            'مصدر الحصول عليه': '.dmg (Apple silicon وIntel): [handy.computer](https://handy.computer)',
          },
          {
            'الخيار': 'Windows',
            'مصدر الحصول عليه': '.exe و.msi (x64 وARM64): [handy.computer](https://handy.computer)',
          },
          {
            'الخيار': 'Linux',
            'مصدر الحصول عليه': '.AppImage و.deb و.rpm (x86_64 وARM64): [handy.computer](https://handy.computer)',
          },
          {
            'الخيار': 'الموقع',
            'مصدر الحصول عليه': '[handy.computer](https://handy.computer)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'مصدر الحصول عليه': '[handy.computer/privacy](https://handy.computer/privacy)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'مصدر الحصول عليه': '[github.com/cjpais/Handy](https://github.com/cjpais/Handy)، ترخيص MIT',
          },
        ],
        note: 'الإصدار المشمول: 0.10.3، نُشر في 7 ديسمبر 2026 بحسب [صفحة Releases على GitHub](https://github.com/cjpais/Handy/releases) التي تسرد أيضًا كل المثبّتات. يعرض الزر الرئيسي في الموقع نسخة Apple silicon لأجهزة Mac. تتوفر حزم Homebrew (`brew install --cask handy`) وwinget (`winget install cjpais.Handy`) لكنها غير مدعومة من المطورين؛ على Debian أو Ubuntu ثبّت ملف .deb بالأمر `sudo apt install ./Handy_*.deb`. التطبيق مجاني.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**لا يذكر الموقع حدًّا أدنى لإصدار النظام؛ وتتوقف احتياجات العتاد على نموذج الكلام الذي تختاره.**',
        ],
        columns: ['البند', 'ما تقوله المصادر'],
        rows: [
          {
            'البند': 'نظام التشغيل',
            'ما تقوله المصادر': 'الموقع لا يذكر حدًّا أدنى؛ وتضبط إعدادات البناء في المشروع macOS 10.15 حدًّا أدنى؛ تتوفر تنزيلات لـ Windows بمعماريتي x64 وARM64 ولـ Linux بمعماريتي x86_64 وARM64؛ وتذكر حزمة Homebrew المجتمعية macOS 13 أو أحدث',
          },
          {
            'البند': 'نماذج الكلام',
            'ما تقوله المصادر': 'تُنزَّل داخل التطبيق، مثل Parakeet V3 (نحو 478 MB) وWhisper من Small إلى Turbo (نحو 487 MB إلى 1.6 GB) وCohere Transcribe (نحو 1.8 GB)، بحسب الوثائق',
          },
          {
            'البند': 'العتاد',
            'ما تقوله المصادر': 'تستخدم نماذج Whisper تسريع GPU عند توفره؛ ويوصف Parakeet بأنه محسَّن لـ CPU؛ ولا تُذكر سعة RAM',
          },
          {
            'البند': 'الأذونات',
            'ما تقوله المصادر': 'الوصول إلى الميكروفون وإلى إمكانية الوصول، يُطلب عند أول تشغيل',
          },
          {
            'البند': 'إضافات Linux',
            'ما تقوله المصادر': 'xdotool (X11) أو wtype أو dotool (Wayland) لكتابة النص؛ وlibgtk-layer-shell وقت التشغيل',
          },
          {
            'البند': 'الإنترنت',
            'ما تقوله المصادر': 'مطلوب لتنزيل النماذج ولفحص التحديثات إن فُعّل؛ ويمكن أيضًا نسخ ملفات النماذج يدويًا',
          },
        ],
        note: 'أحجام النماذج قيم تقريبية من وثائق المشروع، وقد تختلف القائمة داخل التطبيق.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'كيف تبدأ',
        content: ['**تتبع الخطوات ملف README الخاص بالمشروع؛ ولم تنفذها PromptQuorum.**'],
        numberedItems: [
          {
            title: 'ثبّت Handy',
            whyItMatters: 'نزّل مثبّت نظامك من الموقع أو من صفحة Releases ثم ثبّته.',
          },
          {
            title: 'امنح الأذونات',
            whyItMatters: 'شغّل Handy واسمح بالوصول إلى الميكروفون وإمكانية الوصول عندما يطلب النظام ذلك.',
          },
          {
            title: 'نزّل نموذجًا',
            whyItMatters: 'افتح الإعدادات ثم النماذج ونزّل نموذجًا مثل Parakeet أو Whisper أو Cohere Transcribe؛ وهذه هي الخطوة الرئيسية التي تحتاج إلى الإنترنت.',
          },
          {
            title: 'أملِ نصك',
            whyItMatters: 'انقر في أي حقل نص، واضغط على الاختصار مع الاستمرار وتحدث ثم اتركه؛ يلصق Handy النص المفرّغ. الاختصار الافتراضي Option+Space على macOS وCtrl+Space على Windows وCtrl+Alt+Space على Linux، ويمكن تغييره.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل ما يلي مصدره الموقع أو الوثائق أو سياسة الخصوصية أو README أو ملاحظات الإصدار، ولم يُختبر أي منه بصورة مستقلة.**',
        ],
        items: [
          '**الضغط المطوّل أو النقر.** الاختصار قابل للضبط؛ الضغط المطوّل يسجّل حتى تتركه، والنقر يبدّل التسجيل، وتتوفر أوضاع للضغط المطوّل فقط أو للتبديل فقط.',
          '**نماذج محلية.** Parakeet V3 (25 لغة أوروبية مع كشف تلقائي) وWhisper (أكثر من 99 لغة) وCohere Transcribe (14 لغة) وغيرها، بحسب [صفحة النماذج](https://handy.computer/docs/models)؛ وتظهر ملفات Whisper GGML الخاصة بك ضمن «Custom Models».',
          '**الملفات الصوتية.** منذ الإصدار 0.10.0 يمكن تفريغ ملف من تبويب السجل أو بسحبه إلى النافذة، بحسب ملاحظات الإصدار.',
          '**ترشيح بحسب النشاط الصوتي.** يزيل Silero VAD الصمت قبل التفريغ.',
          '**كلمات مخصصة وسجل.** تشمل الإعدادات قائمة كلمات مخصصة وموجّهات مخصصة وسجل تفريغ يحتفظ بالتسجيلات.',
          '**معالجة لاحقة اختيارية.** مرحلة ثانية تجريبية يمكنها إعادة صياغة النص بنموذج ذكاء اصطناعي تضبطه، محليًا أو سحابيًا؛ وتبقى متوقفة ما لم تضبطها.',
        ],
        note: 'على Linux تكون طبقة التسجيل المرئية متوقفة افتراضيًا لأن بعض مديري النوافذ يعاملونها كنافذة نشطة، مما قد يمنع اللصق.',
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**تقول سياسة الخصوصية السارية منذ 18 سبتمبر 2026 إن Handy لا يحتاج إلى حساب، ولا يتضمن إعلانات أو تحليلات سلوكية أو قياسًا عن بُعد للتتبع، ولا يرسل صوت الميكروفون ولا النصوص المفرّغة إلى القائمين على المشروع أثناء التفريغ العادي.** تبقى التسجيلات والنصوص والسجل والإعدادات والكلمات المخصصة والسجلات التقنية على جهازك؛ وافتراضيًا يحتفظ Handy بعدد محدود من الإدخالات الأخيرة مع صوتها، ويمكنك تغيير مدة الاحتفاظ أو ضبط حد السجل على صفر. وتحجب النسخ الرسمية نص التفريغ من السجلات التقنية. وتقول السياسة أيضًا إن Handy لا يضيف تشفيرًا خاصًا به لملفات السجل والإعدادات المحلية؛ ويحميها حسابك في نظام التشغيل.',
          'يستخدم التطبيق الشبكة في ثلاث حالات: التحقق من التحديثات عبر GitHub Releases (مفعّل افتراضيًا ويمكن إيقافه)، وتنزيل النماذج من Hugging Face أو، بديلًا، من [blob.handy.computer](https://blob.handy.computer) عبر Cloudflare، والمعالجة اللاحقة الاختيارية. وإذا ضبطت مزوّدًا سحابيًا للمعالجة اللاحقة فإن النص المفرّغ والموجّه وبيانات اعتمادك تنتقل مباشرة من جهازك إلى ذلك المزوّد، وتقول السياسة إنه قد يكون OpenAI أو Anthropic أو OpenRouter أو Groq أو Cerebras أو Z.AI أو AWS Bedrock؛ ويتجنب ذلك استخدام نقطة نهاية محلية أو على الجهاز.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه إقرارات من القائمين على المشروع وليست نتائج تدقيق. الشيفرة عامة بترخيص MIT، لكن PromptQuorum لم تقرأها ولم تفحص حركة الشبكة للتطبيق.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**الكتّاب والمطورون** الذين يريدون الإملاء في المحررات ونوافذ الدردشة والطرفيات دون خدمة سحابية أو اشتراك.',
          '**مستخدمو أدوات إتاحة الوصول والهواة** الذين يريدون قاعدة شيفرة صغيرة ومفتوحة يمكنهم تفريعها أو التحكم بها بالسكربتات.',
          '**المهتمون بالخصوصية** الذين يقبلون تنزيل نموذج ويريدون إبقاء النصوص المفرّغة على أجهزتهم.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الدقة والسرعة.** لم تقِس PromptQuorum معدلات أخطاء الكلمات ولا زمن الاستجابة ولا جودة التفريغ بأي لغة؛ وأعداد اللغات أعلاه من المشروع نفسه.',
          '**الأداء بحسب العتاد.** لم تُختبر أزمنة التشغيل على أجهزة بمعالج فقط أو أجهزة Mac قديمة أو بطاقات GPU مختلفة، ولم يُنشر أي متطلب للذاكرة.',
          '**لا يظهر النص أثناء الكلام.** بحسب الأسئلة الشائعة للمشروع، يسجّل Handy مقطعًا ثم يفرّغه، فيظهر النص بعد أن تنتهي من الكلام لا أثناءه.',
          '**قيود يذكرها المشروع نفسه.** على macOS قد يخفض ميكروفون سماعة Bluetooth جودة التشغيل؛ واختصارات fn وGlobe تعمل على لوحات مفاتيح Apple فقط؛ ودعم Wayland محدود؛ ويمنع Windows اللصق في التطبيقات المشغّلة بصلاحية المسؤول ما لم يعمل Handy بها أيضًا.',
          '**توقيع ملفات التثبيت.** تقول الأسئلة الشائعة للمشروع إن نسخ macOS موقَّعة بحساب مطوّر Apple الشخصي لـ CJ Pais وتحديثات Windows من YNYNG LLC؛ ولم تتحقق PromptQuorum من التواقيع أو التوثيق.',
          '**الحالة قبل 1.0.** الإصدار هو 0.10.3، ويقول README إن المشروع قيد التطوير النشط وفيه مشكلات معروفة.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: ['التطبيق', 'المنصات', 'السعر / الرخصة', 'الفرق الأبرز'],
        rows: [
          {
            'التطبيق': '[MacWhisper](/ar/power-local-llm/macwhisper-review)',
            'المنصات': 'macOS',
            'السعر / الرخصة': 'مجاني جزئيًا / مملوك',
            'الفرق الأبرز': 'تطبيق لأجهزة Mac فقط بشراء لمرة واحدة للتفريغ المحلي بـ Whisper وParakeet؛ مغلق المصدر',
          },
          {
            'التطبيق': '[TranscriptionSuite](/ar/power-local-llm/transcriptionsuite-review)',
            'المنصات': 'macOS وWindows وLinux',
            'السعر / الرخصة': 'مجاني / GPL-3.0',
            'الفرق الأبرز': 'يضيف تفريغًا مباشرًا وفصل المتحدثين ودفترًا صوتيًا قابلًا للبحث؛ ويعمل المحرك داخل Docker على Windows وLinux',
          },
          {
            'التطبيق': '[AquaVoice](/ar/power-local-llm/aquavoice-review)',
            'المنصات': 'macOS وWindows وiOS وAndroid',
            'السعر / الرخصة': 'مجاني جزئيًا / مملوك',
            'الفرق الأبرز': 'خدمة إملاء سحابية تكتب في التطبيق النشط، فهي ليست خيارًا يعمل دون اتصال',
          },
        ],
        note: 'هذه تطبيقات من الفئة نفسها في دليل PromptQuorum؛ تحقق من السعر والرخصة والمنصات الحالية في صفحة كل تطبيق.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل Handy على حاسوب غير متصل بالإنترنت؟',
            a: 'نعم، متى كانت النماذج في مكانها: يوثّق المشروع نسخ ملفات النماذج يدويًا إلى مجلد النماذج في التطبيق، كما يلتقط Handy النماذج الموجودة أصلًا في ذاكرة Hugging Face المؤقتة المشتركة. وتظهر ملفات .bin الخاصة بـ Whisper GGML التي تضعها هناك ضمن «Custom Models».',
          },
          {
            q: 'أي نموذج أختار؟',
            a: 'توصي [وثائق المشروع](https://handy.computer/docs/models) بـ Parakeet V3 لمعظم مستخدمي الإنجليزية أو لغة أوروبية مدعومة، وبـ Cohere Transcribe لأعلى جودة في الإنجليزية مع GPU قوي، وبـ Whisper لتغطية لغوية واسعة؛ ولم تقارن PromptQuorum بينها. وبحسب الوثائق يكتب Parakeet الأعداد بالكلمات بينما يكتبها Whisper بالأرقام.',
          },
          {
            q: 'هل يعمل Handy على Wayland؟',
            a: 'الدعم محدود: بحسب README تحتاج كتابة النص إلى wtype أو dotool، ويجب ضبط الاختصارات العامة في بيئة سطح المكتب لتشغيل `handy --toggle-transcription`، ويحتاج Ubuntu 26.04 إلى ydotool بدل wtype.',
          },
          {
            q: 'هل يمكنني التحكم في Handy بالسكربتات أو Raycast؟',
            a: 'نعم: تتحكم خيارات مثل --toggle-transcription و--toggle-post-process و--cancel في نسخة قيد التشغيل، ويربط README بإضافة Raycast من مطوّر خارجي تبدأ التسجيل وتوقفه.',
          },
          {
            q: 'هل إصدارات Handy موقَّعة؟',
            a: 'بحسب الأسئلة الشائعة للمشروع، نسخ macOS موقَّعة بحساب Apple الشخصي للمطوّر وتحديثات Windows من YNYNG LLC. ويضيف README أن ملفات الإصدار تستخدم صيغة توقيع المحدِّث في Tauri، مع ملف .sig بجوار المثبّتات.',
          },
          {
            q: 'ما أحدث إصدار من Handy؟',
            a: 'أحدث إصدار هو 0.10.3، نُشر في 7 ديسمبر 2026 على [صفحة الإصدارات في GitHub](https://github.com/cjpais/Handy/releases/tag/v0.10.3). لم تختبر PromptQuorum هذا الإصدار.',
          },
          {
            q: 'كيف أثبّت Handy على Windows أو macOS أو Linux؟',
            a: 'نزّل المثبّت من [handy.computer](https://handy.computer) أو من صفحة Releases. توجد أيضًا حزم مجتمعية: `brew install --cask handy` على macOS و`winget install cjpais.Handy` على Windows، ولا يصونها المطوّرون.',
          },
          {
            q: 'ما اللغات التي يفرّغها Handy؟',
            a: 'يعتمد ذلك على النموذج: بحسب الوثائق يغطي Whisper أكثر من 99 لغة، وParakeet V3 عدد 25 لغة أوروبية، وCohere Transcribe عدد 14 لغة منها العربية واليابانية والصينية والكورية. وفي Cohere Transcribe تُختار اللغة يدويًا. اختر من الإعدادات ثم النماذج نموذجًا يدعم لغتك، ثم حدّد اللغة.',
          },
          {
            q: 'هل Handy تطبيق لتحويل النص إلى كلام؟',
            a: 'لا. Handy يحوّل الكلام إلى نص مكتوب. ولا تذكر المصادر أي وظيفة لقراءة النص بصوت. كما تقول الأسئلة الشائعة إنه لا يلتقط صوت النظام ولا يعرض ترجمة حية بعد.',
          },
          {
            q: 'أين يخزّن Handy بياناته (com.pais.handy)؟',
            a: 'بحسب README، مجلد بيانات التطبيق هو ~/Library/Application Support/com.pais.handy/ على macOS وAppData\\Roaming\\com.pais.handy\\ على Windows و~/.config/com.pais.handy/ على Linux، وتوضع النماذج في المجلد الفرعي models.',
          },
          {
            q: 'كيف تعمل المعالجة اللاحقة في Handy؟',
            a: 'فعّلها من Advanced ضمن الميزات التجريبية، ثم اختر مزوّدًا واكتب موجّهًا؛ ولها اختصار خاص. للذكاء الاصطناعي المحلي وجّهها إلى خادم متوافق مع OpenAI مثل LM Studio. أما المزوّدون السحابيون فيستلمون نصك المفرّغ.',
          },
          {
            q: 'ماذا أفعل إذا لصق Handy نصًا قديمًا من الحافظة؟',
            a: 'يقترح [README](https://github.com/cjpais/Handy#readme) تجربة Reliable Paste (Beta) على macOS وWindows من لوحة Debug (Cmd أو Ctrl+Shift+D)، أو زيادة Paste Delay (After). وتأكد أولًا من السجل أن التفريغ نفسه صحيح.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Handy وسيلة صغيرة ومحدَّثة باستمرار ومجانية ومفتوحة المصدر للإملاء في أي تطبيق على Windows أو macOS أو Linux، مع تعرف على الكلام يعمل بحسب المشروع على جهازك. في المقابل، ما زال دون الإصدار 1.0، ويذكر المشروع نفسه قيودًا تخص Bluetooth على macOS وWayland على Linux، ولم نتمكن هنا من التحقق من دقته ولا سرعته. يناسب من يريد إملاءً بالضغط للتحدث دون حساب أو اشتراك ويستطيع تجربته على عتاده؛ ومن يحتاج إلى دقة مثبتة أو تجربة مصقولة على Wayland أو دعمًا من الشركة المطورة فعليه أن يختبره أولًا.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Handy](https://handy.computer) — الوصف والتنزيلات.',
          '[صفحة About في Handy](https://handy.computer/about) — أهداف المشروع وطريقة عمله.',
          '[وثائق Handy](https://handy.computer/docs) — النماذج واللغات والإعدادات والأسئلة الشائعة.',
          '[سياسة خصوصية Handy](https://handy.computer/privacy) — معالجة البيانات واستخدام الشبكة ومزودو المعالجة اللاحقة، سارية منذ 18 سبتمبر 2026.',
          '[Handy على GitHub](https://github.com/cjpais/Handy) — README وترخيص MIT وملاحظات التثبيت والمشكلات المعروفة.',
          '[إصدارات Handy](https://github.com/cjpais/Handy/releases) — الإصدار 0.10.3 وملاحظاته وملفات التثبيت.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة MacWhisper](/ar/power-local-llm/macwhisper-review) — تطبيق Mac للتفريغ المحلي بـ Whisper وParakeet.',
          '[مراجعة TranscriptionSuite](/ar/power-local-llm/transcriptionsuite-review) — تحويل مجاني ومحلي للكلام إلى نص مع تسمية المتحدثين وتفريغ مباشر.',
          '[مراجعة Whisper.cpp](/ar/power-local-llm/whisper-cpp-review) — نسخة C++ من Whisper تعتمد عليها أدوات إملاء محلية كثيرة.',
          '[مراجعة FluidVoice](/ar/power-local-llm/fluidvoice-review) — تطبيق إملاء محلي مجاني آخر للمقارنة.',
          '[مراجعة OpenWhispr](/ar/power-local-llm/openwhispr-review) — تطبيق إملاء مفتوح المصدر بخيارات محلية وسحابية.',
          '[مقارنة أدوات الصوت والكلام](/ar/power-local-llm/local-llm-voice-audio-compared) — المقارنة بين أدوات الفئة التي تنتمي إليها هذه المراجعة.',
          '[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية.',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-04-24',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/handy-review-hero-zh.webp',
    title: 'Handy 评测：免费的离线语音转文字听写应用',
    seoTitle: 'Handy 评测：免费开源离线语音转文字，支持三大系统',
    intro: 'Handy 是由 [CJ Pais](https://github.com/cjpais) 及贡献者开发的免费开源桌面应用：按住快捷键说话，松开后，转写出的文字会粘贴到你正在使用的文本框中。项目称语音识别在你自己的电脑上运行，下载模型后可完全离线使用。本评测依据官方网站、文档、隐私政策和 GitHub 仓库；PromptQuorum 没有亲自试用过该应用。',
    metaDescription: 'Handy 评测：免费、采用 MIT 许可证的桌面应用，在你自己的电脑上把语音转成文字并粘贴到任意位置。支持 Windows、macOS、Linux；未实测。',
    twitterDescription: 'Handy 评测：适用于 Windows、macOS 和 Linux 的免费离线按键说话听写。来源对模型、隐私和安装包确认了什么、没有确认什么。',
    audience: '希望在自己电脑上使用按键说话式听写的写作者、开发者和无障碍用户，需要了解来源确认了什么、哪些只是声明以及费用。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Handy 评测',
    targetKeywords: [
      'handy 评测',
      'handy 语音转文字',
      '离线听写应用',
      '开源语音识别',
      '按键说话听写 windows mac linux',
      'whisper 听写应用',
      'handy.computer',
      'handy 中文',
      'handy windows',
      'handy mac',
      'handy 语音转文字',
    ],
    current_models_mentioned: ['Whisper', 'Parakeet', 'Cohere Transcribe'],
    current_hardware_mentioned: ['Apple silicon', 'GPU'],
    leadAnswerBlock: '**Handy（版本 0.10.3）是一款免费、采用 MIT 许可证的桌面应用，在你自己的电脑上把语音转成文字，并粘贴到你正在输入的文本框。** 它可在 Windows、macOS 和 Linux 上运行，需要一次性下载模型，除另注明来源外，有关该应用的说法均来自开发者的网站、文档、隐私政策和 GitHub 仓库。',
    quickAnswerTop: {
      zh: {
        question: 'Handy 真的能离线工作吗？',
        answer: '据项目介绍可以：下载语音模型后，音频在你的电脑上转写，无需联网。隐私政策补充说，普通转写不会向维护者发送音频或文字；网络用于检查更新、下载模型和可选的后处理。',
        bullets: [
          '按住快捷键录音、松开即粘贴，或按一次开始、再按一次停止。',
          '转写前先用 Silero 语音活动检测器过滤静音。',
          '可选的后处理步骤可用你配置的 AI 模型润色文字。',
          '命令行参数可让脚本和 Linux 桌面触发录音。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '快速回答',
        anchor: 'quick-answer',
      },
      {
        label: 'Handy 是什么？',
        anchor: 'what-is-handy',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '运行要求',
        anchor: 'requirements',
      },
      {
        label: '上手步骤',
        anchor: 'getting-started',
      },
      {
        label: '来源已证实的功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '适合哪些人',
        anchor: 'who-should-use',
      },
      {
        label: '我们未能核实的内容',
        anchor: 'who-should-not-use',
      },
      {
        label: '竞品与替代方案',
        anchor: 'vs-alternatives',
      },
      {
        label: '常见问题',
        anchor: 'faq',
      },
      {
        label: '结论',
        anchor: 'verdict',
      },
      {
        label: '来源',
        anchor: 'sources',
      },
      {
        label: '相关阅读',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Handy 是一款开源桌面应用，按下快捷键时录音，用本地语音模型转写，并把文字粘贴到当前应用。',
          },
          {
            type: 'plain-terms',
            text: '按下组合键、说一句话、松开，文字就会出现在光标处；据项目介绍，模型存放在硬盘上后无需账号和网络。',
          },
        ],
        items: [
          '维护情况：最新版本 0.10.3 发布于 2026 年 12 月 7 日，主分支最近一次更改在 2026 年 12 月 9 日，不适用停更警告。',
          '费用：没有付费档位；项目接受捐赠并列出赞助商。',
          '模型：Whisper、Parakeet、Cohere Transcribe 等，下载一次后在本地运行；0.10.0 版本还加入了音频文件转写。',
          '安装包：GitHub Releases 页面提供 .dmg、.exe、.msi、.AppImage、.deb 和 .rpm 文件。',
          '开发者：CJ Pais 及贡献者；项目自称重在“便于 fork”，而非最好的听写应用。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本评测依据 [handy.computer](https://handy.computer)、其文档、隐私政策和 GitHub 仓库。PromptQuorum 未安装或计时该应用，因此不评估准确度和速度。',
          },
        ],
      },
      overview: {
        id: 'what-is-handy',
        title: 'Handy 是什么？',
        content: [
          '**Handy 是一款跨平台的语音转文字桌面应用：按住可配置的快捷键时录音，在本地转写音频，并把结果粘贴到获得焦点的应用中。** 项目自称免费、开源、私密、简单：“一个工具，一项任务”。代码采用 MIT 许可证，仓库创建于 2025 年 2 月。',
          '**“About”页面称，Handy 不追求成为最好的语音转文字应用，而是“最便于 fork 的那一个”，** 并欢迎懂 Rust 的贡献者。它是需要下载的程序，而不是托管服务。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: ['**Handy 提供 macOS、Windows 和 Linux 桌面版下载；未列出 iOS、Android 或网页版。**'],
        columns: ['选项', '获取方式'],
        rows: [
          {
            '选项': 'macOS',
            '获取方式': '.dmg（Apple silicon、Intel）：[handy.computer](https://handy.computer)',
          },
          {
            '选项': 'Windows',
            '获取方式': '.exe、.msi（x64、ARM64）：[handy.computer](https://handy.computer)',
          },
          {
            '选项': 'Linux',
            '获取方式': '.AppImage、.deb、.rpm（x86_64、ARM64）：[handy.computer](https://handy.computer)',
          },
          {
            '选项': '官方网站',
            '获取方式': '[handy.computer](https://handy.computer)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '[handy.computer/privacy](https://handy.computer/privacy)',
          },
          {
            '选项': '源代码',
            '获取方式': '[github.com/cjpais/Handy](https://github.com/cjpais/Handy)，MIT 许可证',
          },
        ],
        note: '本文版本：0.10.3，据 [GitHub Releases 页面](https://github.com/cjpais/Handy/releases)发布于 2026 年 12 月 7 日，该页面也列出了全部安装包。官网主按钮为 Mac 提供 Apple silicon 版本。另有 Homebrew（`brew install --cask handy`）和 winget（`winget install cjpais.Handy`）软件包，但并非开发者维护；在 Debian 或 Ubuntu 上用 `sudo apt install ./Handy_*.deb` 安装 .deb。应用免费。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '运行要求',
        content: ['**官网未列出系统最低版本；硬件需求取决于你选择的语音模型。**'],
        columns: ['项目', '来源说明'],
        rows: [
          {
            '项目': '操作系统',
            '来源说明': '官网未写最低版本；项目构建配置将 macOS 10.15 设为最低；提供 Windows x64 与 ARM64、Linux x86_64 与 ARM64 的下载；社区版 Homebrew cask 标注需 macOS 13 或更高版本',
          },
          {
            '项目': '语音模型',
            '来源说明': '在应用内下载，例如 Parakeet V3（约 478 MB）、Whisper Small 至 Turbo（约 487 MB 至 1.6 GB）和 Cohere Transcribe（约 1.8 GB），据项目文档',
          },
          {
            '项目': '硬件',
            '来源说明': 'Whisper 模型在可用时使用 GPU 加速；Parakeet 被描述为针对 CPU 优化；未给出内存数值',
          },
          {
            '项目': '权限',
            '来源说明': '麦克风和辅助功能权限，首次启动时请求',
          },
          {
            '项目': 'Linux 附加项',
            '来源说明': '输入文字需要 xdotool（X11）、wtype 或 dotool（Wayland）；运行时需要 libgtk-layer-shell',
          },
          {
            '项目': '网络',
            '来源说明': '下载模型以及（启用时）检查更新需要联网；模型文件也可手动放入',
          },
        ],
        note: '模型大小为项目文档给出的约值；应用内列表可能不同。',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '上手步骤',
        content: ['**以下步骤依据项目 README；PromptQuorum 未实际执行。**'],
        numberedItems: [
          {
            title: '安装 Handy',
            whyItMatters: '从官网或 Releases 页面下载适合你系统的安装包并安装。',
          },
          {
            title: '授予权限',
            whyItMatters: '启动 Handy，在系统提示时允许麦克风和辅助功能权限。',
          },
          {
            title: '下载模型',
            whyItMatters: '打开“设置”，进入“模型”，下载 Parakeet、Whisper 或 Cohere Transcribe 等模型；这是主要需要联网的步骤。',
          },
          {
            title: '开始听写',
            whyItMatters: '点击任意文本框，按住快捷键说话并松开，Handy 会粘贴转写文字。默认快捷键在 macOS 上是 Option+Space，Windows 上是 Ctrl+Space，Linux 上是 Ctrl+Alt+Space，可以修改。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: ['**以下各项均来自官网、文档、隐私政策、README 或版本说明，未经独立测试。**'],
        items: [
          '**按住或轻按。** 快捷键可配置；按住则录音到松开为止，轻按切换录音，也有仅按住和仅切换模式。',
          '**本地模型。** 据[模型页面](https://handy.computer/docs/models)，有 Parakeet V3（25 种欧洲语言，自动检测）、Whisper（99 种以上语言）、Cohere Transcribe（14 种语言）等；自定义 Whisper GGML 文件会出现在“Custom Models”中。',
          '**音频文件。** 据版本说明，从 0.10.0 起可在历史记录页转写文件，或把文件拖到窗口上。',
          '**语音活动过滤。** Silero VAD 在转写前去除静音。',
          '**自定义词汇与历史记录。** 设置中包含自定义词表、自定义提示词，以及保留录音的转写历史。',
          '**可选后处理。** 实验性的第二遍处理可用你配置的本地或云端 AI 模型改写转写文字；不设置则保持关闭。',
        ],
        note: '在 Linux 上，录音浮层默认关闭，因为部分合成器会把它当作活动窗口，可能导致粘贴失败。',
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**2026 年 9 月 18 日生效的隐私政策称，Handy 无需账号，不含广告、行为分析或追踪遥测，普通转写时不会把麦克风音频或转写文字发送给维护者。** 录音、转写文字、历史记录、设置、自定义词汇和日志都保存在你的设备上；默认情况下 Handy 保留有限数量的近期条目及其音频，你可以更改保留期限或把历史上限设为零。官方发行版会在日志中隐去转写内容。 政策还说明，Handy 不会对本地历史记录和设置文件另行加密，它们由你的操作系统账户保护。',
          '应用会在三种情况下使用网络：向 GitHub Releases 检查更新（默认开启，可关闭）；从 Hugging Face 下载模型，失败时改从经由 Cloudflare 的 [blob.handy.computer](https://blob.handy.computer) 下载；以及可选的后处理。若你为后处理配置了云端提供商，转写文字、提示词和你的凭据会直接从你的电脑发往该提供商，政策称可能是 OpenAI、Anthropic、OpenRouter、Groq、Cerebras、Z.AI 或 AWS Bedrock；使用本地或设备端接口可避免这一点。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是维护者的声明，不是审计结果。代码以 MIT 许可证公开，但 PromptQuorum 未阅读代码，也未检查该应用的网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**写作者和开发者**：想在编辑器、聊天框和终端中听写，又不想用云服务或订阅。',
          '**无障碍用户和爱折腾的人**：想要一个小而开放、可 fork 或用脚本控制的代码库。',
          '**注重隐私的用户**：接受下载模型，希望转写文字留在自己的机器上。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**准确度和速度。** PromptQuorum 未测量任何语言的词错误率、延迟或转写质量；上述语言数量是项目自己的数据。',
          '**不同硬件上的表现。** 未测试仅用 CPU 的机器、旧款 Mac 和不同 GPU 上的运行时间，也没有公布内存要求。',
          '**没有边说边显示。** 据项目 FAQ，Handy 先录下一段再转写，所以文字在你说完后才出现。',
          '**项目自己列出的限制。** 在 macOS 上使用蓝牙耳机麦克风可能降低播放质量；fn 和 Globe 快捷键只在 Apple 键盘上有效；Wayland 支持有限；Windows 上无法向以管理员身份运行的应用粘贴，除非 Handy 也以管理员身份运行。',
          '**安装包签名。** 项目 FAQ 称 macOS 版本以 CJ Pais 的个人 Apple 开发者账号签名，Windows 更新由 YNYNG LLC 签名；PromptQuorum 未核查签名或公证。',
          '**1.0 之前的状态。** 当前版本为 0.10.3，README 称项目正在积极开发且有已知问题。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: ['应用', '平台', '价格 / 许可证', '主要区别'],
        rows: [
          {
            '应用': '[MacWhisper](/zh/power-local-llm/macwhisper-review)',
            '平台': 'macOS',
            '价格 / 许可证': '免费增值 / 专有',
            '主要区别': '仅限 Mac 的一次性购买应用，用 Whisper 和 Parakeet 本地转写；闭源',
          },
          {
            '应用': '[TranscriptionSuite](/zh/power-local-llm/transcriptionsuite-review)',
            '平台': 'macOS、Windows、Linux',
            '价格 / 许可证': '免费 / GPL-3.0',
            '主要区别': '增加实时转写、说话人分离和可搜索的音频笔记本；在 Windows 和 Linux 上引擎运行于 Docker',
          },
          {
            '应用': '[AquaVoice](/zh/power-local-llm/aquavoice-review)',
            '平台': 'macOS、Windows、iOS、Android',
            '价格 / 许可证': '免费增值 / 专有',
            '主要区别': '向当前应用输入文字的云端听写服务，因此不是离线选项',
          },
        ],
        note: '这些是 PromptQuorum 目录中同类别的应用；请在各应用页面核对其当前价格、许可证和平台。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Handy 能在没有网络的电脑上运行吗？',
            a: '可以，只要模型已就位：项目说明了如何把模型文件手动复制到应用的模型文件夹，Handy 也会识别共享 Hugging Face 缓存中已有的模型。放入的自定义 Whisper GGML .bin 文件会出现在“Custom Models”中。',
          },
          {
            q: '我该选哪个模型？',
            a: '项目[文档](https://handy.computer/docs/models)建议使用英语或其他受支持欧洲语言的多数用户选 Parakeet V3，有较强 GPU 且追求最高英语质量时选 Cohere Transcribe，需要广泛多语言时选 Whisper；中文可用 Whisper 或 Cohere Transcribe。PromptQuorum 未做对比。 据文档，Parakeet 把数字写成单词，Whisper 则写成阿拉伯数字。',
          },
          {
            q: 'Handy 能在 Wayland 上使用吗？',
            a: '支持有限：据 README，输入文字需要 wtype 或 dotool，全局快捷键须在你的桌面环境中设置为运行 `handy --toggle-transcription`，Ubuntu 26.04 需要用 ydotool 取代 wtype。',
          },
          {
            q: '能用脚本或 Raycast 控制 Handy 吗？',
            a: '可以：--toggle-transcription、--toggle-post-process 和 --cancel 等参数可控制正在运行的实例，README 还链接了第三方开发者制作的 Raycast 扩展，可开始和停止录音。',
          },
          {
            q: 'Handy 的发行版有签名吗？',
            a: '据项目 FAQ，macOS 版本以开发者个人 Apple 账号签名，Windows 更新由 YNYNG LLC 签名。README 补充说，发行文件采用 Tauri 的更新器签名格式，安装包旁有 .sig 文件。',
          },
          {
            q: 'Handy 的最新版本是什么？',
            a: '最新版本是 0.10.3，2026 年 12 月 7 日发布于 [GitHub Releases 页面](https://github.com/cjpais/Handy/releases/tag/v0.10.3)。PromptQuorum 未测试此版本。',
          },
          {
            q: '如何在 Windows、macOS 或 Linux 上安装 Handy？',
            a: '从 [handy.computer](https://handy.computer) 或 Releases 页面下载安装包。另有社区软件包：macOS 用 `brew install --cask handy`，Windows 用 `winget install cjpais.Handy`，但并非开发者维护。',
          },
          {
            q: 'Handy 支持中文转写吗？',
            a: '取决于模型。据项目文档，Whisper 支持 99 种以上语言，Cohere Transcribe 支持包括中文在内的 14 种语言；Parakeet V3 只覆盖 25 种欧洲语言。Cohere Transcribe 需手动选择语言。 请在“设置”的“模型”中选择支持你所用语言的模型，再指定语言。',
          },
          {
            q: 'Handy 是文字转语音应用吗？',
            a: '不是。Handy 做语音识别，把你说的话变成文字。来源中没有朗读文本的功能。FAQ 还说明它目前不采集系统音频，也不显示实时字幕。',
          },
          {
            q: 'Handy 的数据存在哪里（com.pais.handy）？',
            a: '据 README，应用数据文件夹在 macOS 上是 ~/Library/Application Support/com.pais.handy/，Windows 上是 AppData\\Roaming\\com.pais.handy\\，Linux 上是 ~/.config/com.pais.handy/；模型放在其中的 models 子文件夹。',
          },
          {
            q: 'Handy 的后处理怎么用？',
            a: '在 Advanced 的实验功能中启用，选择提供商并编写提示词；它有单独的快捷键。使用本地 AI 时，可指向 LM Studio 等兼容 OpenAI 的服务器。云端提供商会收到你的转写文字。',
          },
          {
            q: '如果 Handy 粘贴的是剪贴板里的旧内容怎么办？',
            a: '[README](https://github.com/cjpais/Handy#readme) 建议在 macOS 和 Windows 上试用 Debug 面板（Cmd 或 Ctrl+Shift+D）中的 Reliable Paste（Beta），或调大 Paste Delay (After)。请先在历史记录中确认转写本身正确。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Handy 是在 Windows、macOS 或 Linux 上向任意应用听写的一种小巧、更新活跃、免费且开源的方式，据项目介绍，语音识别在你自己的电脑上运行。不过，它仍低于 1.0 版本，项目自己列出了 macOS 蓝牙和 Linux Wayland 方面的限制，其准确度和速度也无法在此核实。它适合想要不需账号和订阅的按键说话式听写、并能在自己硬件上试用的人；需要经过验证的准确度、完善的 Wayland 体验或厂商支持的人，应先自行测试。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Handy 官方网站](https://handy.computer) — 简介和下载。',
          '[Handy About 页面](https://handy.computer/about) — 项目目标和工作方式。',
          '[Handy 文档](https://handy.computer/docs) — 模型、语言、设置和 FAQ。',
          '[Handy 隐私政策](https://handy.computer/privacy) — 数据处理、网络使用和后处理提供商，2026 年 9 月 18 日生效。',
          '[GitHub 上的 Handy](https://github.com/cjpais/Handy) — README、MIT 许可证、安装说明和已知问题。',
          '[Handy 发行版](https://github.com/cjpais/Handy/releases) — 0.10.3 版本、版本说明和安装文件。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[MacWhisper 点评](/zh/power-local-llm/macwhisper-review) — 使用 Whisper 和 Parakeet 本地转写的 Mac 应用。',
          '[TranscriptionSuite 评测](/zh/power-local-llm/transcriptionsuite-review) — 带说话人标签和实时转写的免费本地语音转文字。',
          '[Whisper.cpp 评测](/zh/power-local-llm/whisper-cpp-review) — 许多本地听写工具所基于的 Whisper C++ 移植版。',
          '[FluidVoice 评测](/zh/power-local-llm/fluidvoice-review) — 另一款可对比的免费本地听写应用。',
          '[OpenWhispr 评测](/zh/power-local-llm/openwhispr-review) — 提供本地和云端选项的开源听写应用。',
          '[语音与音频工具对比](/zh/power-local-llm/local-llm-voice-audio-compared) — 本评测所属的类别对比。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-04-24',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/handy-review-hero-ko.webp',
    title: 'Handy 리뷰: 무료 오프라인 음성 받아쓰기 앱',
    seoTitle: 'Handy 리뷰: 무료 오프라인 음성 받아쓰기 데스크톱 앱',
    intro: 'Handy는 [CJ Pais](https://github.com/cjpais)와 기여자들이 만든 무료 오픈소스 데스크톱 앱입니다. 단축키를 누른 채 말하고 손을 떼면, 받아쓴 텍스트가 사용 중인 입력란에 붙여 넣어집니다. 프로젝트에 따르면 음성 인식은 사용자의 컴퓨터에서 실행되며 모델을 내려받은 뒤에는 완전히 오프라인으로 동작합니다. 이 리뷰는 공식 웹사이트, 문서, 개인정보 처리방침, GitHub 저장소를 바탕으로 하며, PromptQuorum은 앱을 직접 테스트하지 않았습니다.',
    metaDescription: 'Handy 리뷰: 내 컴퓨터에서 음성을 텍스트로 바꿔 어디든 붙여 넣는 MIT 라이선스 무료 데스크톱 앱. Windows·macOS·Linux 지원, 직접 테스트하지 않음.',
    twitterDescription: 'Handy 리뷰: Windows, macOS, Linux용 무료 오프라인 푸시투토크 받아쓰기. 모델, 개인정보, 설치 파일에 대해 출처가 확인한 것과 확인하지 않은 것.',
    audience: '자신의 컴퓨터에서 푸시투토크 방식 받아쓰기를 쓰고 싶은 작성자, 개발자, 접근성 사용자로서, 출처가 확인한 내용과 주장에 그치는 내용, 비용을 알고 싶은 분.',
    readTime: '6분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Handy 리뷰',
    targetKeywords: [
      'handy 리뷰',
      'handy 음성 인식',
      '오프라인 받아쓰기 앱',
      '오픈소스 음성 인식',
      '푸시투토크 받아쓰기 windows mac linux',
      'whisper 받아쓰기 앱',
      'handy.computer',
      'handy 사이트',
      'handy 사용법',
      'handy mac',
      'handy computer',
    ],
    current_models_mentioned: ['Whisper', 'Parakeet', 'Cohere Transcribe'],
    current_hardware_mentioned: ['Apple silicon', 'GPU'],
    leadAnswerBlock: '**Handy(버전 0.10.3)는 음성을 사용자의 컴퓨터에서 텍스트로 바꿔 입력 중인 텍스트 필드에 붙여 넣는 MIT 라이선스 무료 데스크톱 앱입니다.** Windows, macOS, Linux에서 실행되며 모델을 한 번 내려받아야 합니다. 앱에 관한 설명은 다른 출처를 밝히지 않는 한 개발자의 웹사이트, 문서, 개인정보 처리방침, GitHub 저장소를 근거로 합니다.',
    quickAnswerTop: {
      ko: {
        question: 'Handy는 정말 오프라인에서 동작합니까?',
        answer: '프로젝트에 따르면 그렇습니다. 음성 모델을 내려받은 뒤에는 인터넷 연결 없이 컴퓨터에서 받아쓰기가 이루어집니다. 개인정보 처리방침은 일반 받아쓰기에서 오디오나 텍스트가 관리자에게 전송되지 않으며, 네트워크는 업데이트 확인, 모델 다운로드, 선택적 후처리에 쓰인다고 덧붙입니다.',
        bullets: [
          '단축키를 누르고 있는 동안 녹음하고 손을 떼면 붙여 넣거나, 한 번 눌러 시작하고 다시 눌러 멈출 수 있습니다.',
          '받아쓰기 전에 Silero 음성 활동 감지기로 무음 구간을 걸러 냅니다.',
          '선택적 후처리 단계에서 직접 설정한 AI 모델로 텍스트를 다듬을 수 있습니다.',
          '명령줄 플래그로 스크립트나 Linux 데스크톱에서 녹음을 제어할 수 있습니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '빠른 답변',
        anchor: 'quick-answer',
      },
      {
        label: 'Handy란?',
        anchor: 'what-is-handy',
      },
      {
        label: '입수 방법',
        anchor: 'get-it',
      },
      {
        label: '요구 사항',
        anchor: 'requirements',
      },
      {
        label: '시작하는 방법',
        anchor: 'getting-started',
      },
      {
        label: '출처로 확인된 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '이런 분께 적합합니다',
        anchor: 'who-should-use',
      },
      {
        label: '확인하지 못한 사항',
        anchor: 'who-should-not-use',
      },
      {
        label: '경쟁 제품과 대안',
        anchor: 'vs-alternatives',
      },
      {
        label: '자주 묻는 질문',
        anchor: 'faq',
      },
      {
        label: '결론',
        anchor: 'verdict',
      },
      {
        label: '출처',
        anchor: 'sources',
      },
      {
        label: '관련 글',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Handy는 단축키를 누르면 음성을 녹음해 로컬 음성 모델로 받아쓰고, 그 텍스트를 사용 중인 앱에 붙여 넣는 오픈소스 데스크톱 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '키 조합을 누르고 한 문장을 말한 뒤 손을 떼면 커서 위치에 글자가 나타납니다. 프로젝트에 따르면 모델이 디스크에 있으면 계정도 인터넷 연결도 필요하지 않습니다.',
          },
        ],
        items: [
          '유지 관리: 최신 릴리스 0.10.3은 2026년 12월 7일에 공개되었고 메인 브랜치는 2026년 12월 9일에 마지막으로 변경되어, 갱신 중단 경고는 해당되지 않습니다.',
          '비용: 유료 요금제는 없으며 프로젝트는 후원금을 받고 스폰서를 소개합니다.',
          '모델: Whisper, Parakeet, Cohere Transcribe 등을 한 번 내려받아 로컬에서 실행합니다. 0.10.0 버전에서는 오디오 파일 받아쓰기도 추가되었습니다.',
          '설치 파일: GitHub Releases 페이지에 .dmg, .exe, .msi, .AppImage, .deb, .rpm 파일이 있습니다.',
          '개발자: CJ Pais와 기여자들. 최고의 받아쓰기 앱이 아니라 “포크하기 쉬운” 앱을 표방합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 리뷰는 [handy.computer](https://handy.computer), 문서, 개인정보 처리방침, GitHub 저장소를 바탕으로 합니다. PromptQuorum은 앱을 설치하거나 시간을 재지 않았으므로 정확도와 속도는 평가하지 않습니다.',
          },
        ],
      },
      overview: {
        id: 'what-is-handy',
        title: 'Handy란?',
        content: [
          '**Handy는 설정 가능한 단축키를 누르는 동안 녹음하고, 오디오를 로컬에서 받아쓴 뒤 포커스가 있는 앱에 결과를 붙여 넣는 크로스 플랫폼 음성 인식 데스크톱 앱입니다.** 프로젝트는 스스로를 무료, 오픈소스, 프라이빗, 단순함으로 설명하며 “하나의 도구, 하나의 일”을 내세웁니다. 코드는 MIT 라이선스이고 저장소는 2025년 2월에 만들어졌습니다.',
          '**About 페이지에는 Handy가 최고의 음성 인식 앱이 아니라 “가장 포크하기 쉬운 앱”을 목표로 한다고 적혀 있으며,** Rust에 능숙한 기여자를 환영합니다. 호스팅 서비스가 아니라 내려받아 쓰는 프로그램입니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**Handy는 macOS, Windows, Linux용 데스크톱 다운로드로 제공되며 iOS, Android, 웹 버전은 안내되어 있지 않습니다.**',
        ],
        columns: ['옵션', '입수 방법'],
        rows: [
          {
            '옵션': 'macOS',
            '입수 방법': '.dmg (Apple silicon, Intel): [handy.computer](https://handy.computer)',
          },
          {
            '옵션': 'Windows',
            '입수 방법': '.exe, .msi (x64, ARM64): [handy.computer](https://handy.computer)',
          },
          {
            '옵션': 'Linux',
            '입수 방법': '.AppImage, .deb, .rpm (x86_64, ARM64): [handy.computer](https://handy.computer)',
          },
          {
            '옵션': '웹사이트',
            '입수 방법': '[handy.computer](https://handy.computer)',
          },
          {
            '옵션': '개인정보 처리방침',
            '입수 방법': '[handy.computer/privacy](https://handy.computer/privacy)',
          },
          {
            '옵션': '소스 코드',
            '입수 방법': '[github.com/cjpais/Handy](https://github.com/cjpais/Handy), MIT 라이선스',
          },
        ],
        note: '다루는 버전: 0.10.3([GitHub Releases 페이지](https://github.com/cjpais/Handy/releases) 기준 2026년 12월 7일 공개, 모든 설치 파일도 이곳에 나열됨). 웹사이트의 메인 버튼은 Mac용으로 Apple silicon 빌드를 안내합니다. Homebrew(`brew install --cask handy`)와 winget(`winget install cjpais.Handy`) 패키지도 있지만 개발자가 관리하지 않습니다. Debian 또는 Ubuntu에서는 `sudo apt install ./Handy_*.deb`로 .deb를 설치합니다. 앱은 무료입니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사항',
        content: ['**웹사이트에는 운영체제 최소 버전이 적혀 있지 않으며, 필요한 하드웨어는 선택한 음성 모델에 따라 달라집니다.**'],
        columns: ['항목', '출처의 설명'],
        rows: [
          {
            '항목': '운영체제',
            '출처의 설명': '웹사이트에 최소 사양 없음. 프로젝트의 빌드 설정은 macOS 10.15를 최소로 지정. Windows x64·ARM64, Linux x86_64·ARM64용 다운로드 제공; 커뮤니티 Homebrew cask는 macOS 13 이상으로 표시합니다',
          },
          {
            '항목': '음성 모델',
            '출처의 설명': '앱 안에서 내려받음. 예: Parakeet V3(약 478 MB), Whisper Small~Turbo(약 487 MB~1.6 GB), Cohere Transcribe(약 1.8 GB). 프로젝트 문서 기준',
          },
          {
            '항목': '하드웨어',
            '출처의 설명': 'Whisper 모델은 가능할 때 GPU 가속을 사용하고, Parakeet은 CPU에 최적화된 것으로 설명됨. RAM 수치는 제시되지 않음',
          },
          {
            '항목': '권한',
            '출처의 설명': '마이크와 손쉬운 사용 접근 권한, 첫 실행 때 요청',
          },
          {
            '항목': 'Linux 추가 요건',
            '출처의 설명': '텍스트 입력에 xdotool(X11), wtype 또는 dotool(Wayland). 실행 시 libgtk-layer-shell 필요',
          },
          {
            '항목': '인터넷',
            '출처의 설명': '모델 다운로드와 (켜 둔 경우) 업데이트 확인에 필요. 모델 파일은 직접 넣을 수도 있음',
          },
        ],
        note: '모델 크기는 프로젝트 문서의 대략적인 값이며 앱 안의 목록과 다를 수 있습니다.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '시작하는 방법',
        content: ['**아래 단계는 프로젝트의 README를 따른 것이며 PromptQuorum이 직접 실행하지는 않았습니다.**'],
        numberedItems: [
          {
            title: 'Handy 설치하기',
            whyItMatters: '웹사이트나 Releases 페이지에서 사용 중인 시스템용 설치 파일을 내려받아 설치합니다.',
          },
          {
            title: '권한 허용하기',
            whyItMatters: 'Handy를 실행하고 시스템이 요청하면 마이크와 손쉬운 사용 접근을 허용합니다.',
          },
          {
            title: '모델 내려받기',
            whyItMatters: '설정에서 모델 메뉴를 열고 Parakeet, Whisper, Cohere Transcribe 같은 모델을 내려받습니다. 인터넷이 주로 필요한 단계입니다.',
          },
          {
            title: '받아쓰기',
            whyItMatters: '아무 텍스트 필드나 클릭하고 단축키를 누른 채 말한 뒤 손을 떼면 Handy가 받아쓴 내용을 붙여 넣습니다. 기본값은 macOS가 Option+Space, Windows가 Ctrl+Space, Linux가 Ctrl+Alt+Space이며 바꿀 수 있습니다.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: ['**아래 항목은 모두 웹사이트, 문서, 개인정보 처리방침, README, 릴리스 노트에서 나온 것이며 독립적으로 테스트하지 않았습니다.**'],
        items: [
          '**길게 누르기 또는 탭.** 단축키는 변경할 수 있습니다. 누르고 있으면 손을 뗄 때까지 녹음하고, 탭하면 녹음이 전환되며, 누르기 전용과 전환 전용 모드도 있습니다.',
          '**로컬 모델.** [모델 페이지](https://handy.computer/docs/models) 기준으로 Parakeet V3(유럽 25개 언어, 자동 감지), Whisper(99개 이상 언어), Cohere Transcribe(14개 언어) 등이 있으며, 사용자 Whisper GGML 파일은 “Custom Models”에 표시됩니다.',
          '**오디오 파일.** 릴리스 노트에 따르면 0.10.0 버전부터 기록 탭에서 파일을 받아쓰거나 창에 끌어다 놓을 수 있습니다.',
          '**음성 활동 필터링.** Silero VAD가 받아쓰기 전에 무음을 제거합니다.',
          '**사용자 단어와 기록.** 설정에는 사용자 단어 목록, 사용자 프롬프트, 녹음을 보관하는 받아쓰기 기록이 있습니다.',
          '**선택적 후처리.** 직접 설정한 로컬 또는 클라우드 AI 모델이 받아쓴 내용을 다시 쓰는 실험적 두 번째 단계이며, 설정하지 않으면 꺼져 있습니다.',
        ],
        note: 'Linux에서는 일부 컴포지터가 녹음 오버레이를 활성 창으로 취급해 붙여 넣기를 막을 수 있어 오버레이가 기본으로 꺼져 있습니다.',
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**2026년 9월 18일부터 적용되는 개인정보 처리방침에 따르면 Handy는 계정이 필요 없고, 광고·행동 분석·추적 텔레메트리가 없으며, 일반 받아쓰기 중에는 마이크 오디오나 받아쓴 내용을 관리자에게 보내지 않습니다.** 녹음, 받아쓴 내용, 기록, 설정, 사용자 단어, 로그는 기기에 저장됩니다. 기본적으로 최근 항목 일부를 오디오와 함께 보관하며, 보관 기간을 바꾸거나 기록 한도를 0으로 설정할 수 있습니다. 공식 릴리스 빌드는 로그에서 받아쓴 본문을 가립니다. 처리방침에 따르면 Handy는 로컬 기록과 설정 파일을 별도로 암호화하지 않으며, 운영체제 계정이 이를 보호합니다.',
          '앱이 네트워크를 사용하는 경우는 세 가지입니다. GitHub Releases를 통한 업데이트 확인(기본으로 켜져 있으며 끌 수 있음), Hugging Face 또는 대체 경로인 [blob.handy.computer](https://blob.handy.computer)(Cloudflare 경유)에서의 모델 다운로드, 그리고 선택적 후처리입니다. 후처리에 클라우드 제공업체를 설정하면 받아쓴 내용, 프롬프트, 인증 정보가 사용자의 컴퓨터에서 해당 제공업체로 직접 전송되며, 방침에 따르면 OpenAI, Anthropic, OpenRouter, Groq, Cerebras, Z.AI, AWS Bedrock 등이 해당될 수 있습니다. 로컬 또는 기기 내 엔드포인트를 쓰면 이를 피할 수 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 관리자의 선언이며 감사 결과가 아닙니다. 코드는 MIT 라이선스로 공개되어 있지만 PromptQuorum은 코드를 읽지 않았고 앱의 네트워크 트래픽도 조사하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**작성자와 개발자**: 클라우드 서비스나 구독 없이 편집기, 채팅창, 터미널에 받아쓰기를 하고 싶은 분.',
          '**접근성 사용자와 직접 만져 보는 분**: 포크하거나 스크립트로 다룰 수 있는 작고 열린 코드베이스를 원하는 분.',
          '**개인정보를 중시하는 분**: 모델 다운로드를 받아들이고 받아쓴 내용을 자신의 기기에 두고 싶은 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**정확도와 속도.** PromptQuorum은 어떤 언어에서도 단어 오류율, 지연 시간, 받아쓰기 품질을 측정하지 않았습니다. 위의 언어 수는 프로젝트가 밝힌 값입니다.',
          '**하드웨어별 성능.** CPU만 있는 기기, 오래된 Mac, 여러 GPU에서의 실행 시간은 테스트하지 않았고 RAM 요구 사항도 공개되어 있지 않습니다.',
          '**말하는 동안에는 표시되지 않습니다.** 프로젝트 FAQ에 따르면 Handy는 구간을 녹음한 뒤 받아쓰므로, 글자는 말을 마친 뒤에 나타납니다.',
          '**프로젝트가 직접 밝힌 제약.** macOS에서 블루투스 헤드셋 마이크를 쓰면 재생 품질이 떨어질 수 있고, fn·Globe 단축키는 Apple 키보드에서만 동작하며, Wayland 지원은 제한적입니다. Windows에서는 Handy도 관리자로 실행하지 않으면 관리자 권한 앱에 붙여 넣을 수 없습니다.',
          '**설치 파일 서명.** 프로젝트 FAQ에 따르면 macOS 빌드는 CJ Pais의 개인 Apple 개발자 계정으로, Windows 업데이트는 YNYNG LLC 명의로 서명됩니다. PromptQuorum은 서명이나 공증을 확인하지 않았습니다.',
          '**1.0 이전 상태.** 버전은 0.10.3이며 README는 프로젝트가 활발히 개발 중이고 알려진 문제가 있다고 밝힙니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: ['앱', '플랫폼', '가격 / 라이선스', '핵심 차이점'],
        rows: [
          {
            '앱': '[MacWhisper](/ko/power-local-llm/macwhisper-review)',
            '플랫폼': 'macOS',
            '가격 / 라이선스': '프리미엄 / 독점',
            '핵심 차이점': 'Whisper와 Parakeet 로컬 받아쓰기를 1회 구매로 제공하는 Mac 전용 앱. 비공개 소스',
          },
          {
            '앱': '[TranscriptionSuite](/ko/power-local-llm/transcriptionsuite-review)',
            '플랫폼': 'macOS, Windows, Linux',
            '가격 / 라이선스': '무료 / GPL-3.0',
            '핵심 차이점': '실시간 받아쓰기, 화자 분리, 검색 가능한 오디오 노트북을 더하며 Windows와 Linux에서는 엔진이 Docker에서 실행됨',
          },
          {
            '앱': '[AquaVoice](/ko/power-local-llm/aquavoice-review)',
            '플랫폼': 'macOS, Windows, iOS, Android',
            '가격 / 라이선스': '프리미엄 / 독점',
            '핵심 차이점': '활성 앱에 입력하는 클라우드 받아쓰기 서비스로 오프라인 옵션이 아님',
          },
        ],
        note: 'PromptQuorum 디렉터리의 같은 카테고리 앱입니다. 현재 가격, 라이선스, 플랫폼은 각 앱의 페이지에서 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '인터넷이 없는 컴퓨터에서도 Handy를 쓸 수 있습니까?',
            a: '모델이 준비되어 있다면 가능합니다. 프로젝트는 모델 파일을 앱의 모델 폴더에 직접 복사하는 방법을 문서화하고 있으며, 공유 Hugging Face 캐시에 이미 있는 모델도 인식합니다. 그곳에 넣은 사용자 Whisper GGML .bin 파일은 “Custom Models”에 표시됩니다.',
          },
          {
            q: '어떤 모델을 골라야 합니까?',
            a: '프로젝트 [문서](https://handy.computer/docs/models)는 영어나 지원되는 유럽 언어를 쓰는 대부분의 사용자에게 Parakeet V3를, 성능 좋은 GPU에서 최고 품질의 영어에는 Cohere Transcribe를, 폭넓은 다국어에는 Whisper를 권장합니다. 한국어는 Whisper나 Cohere Transcribe를 사용합니다. PromptQuorum은 비교하지 않았습니다. 문서에 따르면 Parakeet은 숫자를 단어로, Whisper는 숫자로 출력합니다.',
          },
          {
            q: 'Handy는 Wayland에서 동작합니까?',
            a: '지원은 제한적입니다. README에 따르면 텍스트 입력에는 wtype 또는 dotool이 필요하고, 전역 단축키는 데스크톱 환경에서 `handy --toggle-transcription`을 실행하도록 설정해야 하며, Ubuntu 26.04에서는 wtype 대신 ydotool이 필요합니다.',
          },
          {
            q: '스크립트나 Raycast로 Handy를 제어할 수 있습니까?',
            a: '가능합니다. --toggle-transcription, --toggle-post-process, --cancel 같은 플래그로 실행 중인 인스턴스를 제어할 수 있고, README에는 녹음을 시작하고 멈추는 서드파티 개발자의 Raycast 확장 프로그램 링크가 있습니다.',
          },
          {
            q: 'Handy의 릴리스는 서명되어 있습니까?',
            a: '프로젝트 FAQ에 따르면 macOS 빌드는 개발자의 개인 Apple 계정으로, Windows 업데이트는 YNYNG LLC 명의로 서명됩니다. README는 릴리스 파일이 Tauri의 업데이터 서명 형식을 사용하며 설치 파일 옆에 .sig 파일이 있다고 설명합니다.',
          },
          {
            q: 'Handy의 최신 버전은 무엇입니까?',
            a: '최신 버전은 0.10.3이며 2026년 12월 7일 [GitHub Releases 페이지](https://github.com/cjpais/Handy/releases/tag/v0.10.3)에 공개되었습니다. PromptQuorum은 이 버전을 테스트하지 않았습니다.',
          },
          {
            q: 'Windows, macOS, Linux에 Handy를 어떻게 설치합니까?',
            a: '[handy.computer](https://handy.computer) 또는 Releases 페이지에서 설치 파일을 내려받습니다. 커뮤니티 패키지(macOS `brew install --cask handy`, Windows `winget install cjpais.Handy`)도 있지만 개발자가 관리하지 않습니다.',
          },
          {
            q: 'Handy는 한국어 받아쓰기를 지원합니까?',
            a: '모델에 따라 다릅니다. 문서에 따르면 Whisper는 99개 이상의 언어를, Cohere Transcribe는 한국어를 포함한 14개 언어를 지원합니다. Parakeet V3는 유럽 25개 언어만 지원합니다. Cohere Transcribe는 언어를 직접 선택해야 합니다. 설정의 모델 메뉴에서 사용하는 언어를 지원하는 모델을 고른 뒤 언어를 선택합니다.',
          },
          {
            q: 'Handy는 텍스트를 읽어 주는(TTS) 앱입니까?',
            a: '아닙니다. Handy는 음성 인식 앱으로, 말한 내용을 글자로 바꿉니다. 출처에는 읽어 주는 기능이 없습니다. FAQ에 따르면 시스템 오디오 캡처와 실시간 자막도 아직 지원하지 않습니다.',
          },
          {
            q: 'Handy의 데이터는 어디에 저장됩니까(com.pais.handy)?',
            a: 'README에 따르면 앱 데이터 폴더는 macOS에서 ~/Library/Application Support/com.pais.handy/, Windows에서 AppData\\Roaming\\com.pais.handy\\, Linux에서 ~/.config/com.pais.handy/이며, 모델은 그 안의 models 폴더에 둡니다.',
          },
          {
            q: 'Handy의 후처리는 어떻게 사용합니까?',
            a: 'Advanced의 실험 기능에서 켠 뒤 제공업체를 고르고 프롬프트를 작성합니다. 전용 단축키가 있습니다. 로컬 AI를 쓰려면 LM Studio처럼 OpenAI 호환 서버를 연결합니다. 클라우드 제공업체에는 받아쓴 내용이 전송됩니다.',
          },
          {
            q: 'Handy가 받아쓴 내용 대신 이전 클립보드 내용을 붙여 넣으면 어떻게 합니까?',
            a: '[README](https://github.com/cjpais/Handy#readme)는 macOS와 Windows에서 Debug 패널(Cmd 또는 Ctrl+Shift+D)의 Reliable Paste(Beta)를 써 보거나 Paste Delay (After)를 늘리라고 안내합니다. 먼저 기록에서 받아쓴 내용 자체가 맞는지 확인합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Handy는 Windows, macOS, Linux의 어떤 앱에든 받아쓰기를 할 수 있는 작고 활발히 업데이트되는 무료 오픈소스 방법이며, 프로젝트에 따르면 음성 인식은 사용자의 컴퓨터에서 실행됩니다. 반면 아직 1.0 미만 버전이고, 프로젝트가 직접 macOS 블루투스와 Linux Wayland 관련 제약을 밝히고 있으며, 정확도와 속도는 여기서 확인할 수 없었습니다. 계정과 구독 없이 푸시투토크 받아쓰기를 원하고 자신의 하드웨어에서 시험해 볼 수 있는 분에게 적합합니다. 검증된 정확도, 매끄러운 Wayland 환경, 제조사 지원이 필요한 분은 먼저 시험해 보십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Handy 웹사이트](https://handy.computer) — 설명과 다운로드.',
          '[Handy About 페이지](https://handy.computer/about) — 프로젝트 목표와 동작 방식.',
          '[Handy 문서](https://handy.computer/docs) — 모델, 언어, 설정, FAQ.',
          '[Handy 개인정보 처리방침](https://handy.computer/privacy) — 데이터 처리, 네트워크 사용, 후처리 제공업체. 2026년 9월 18일 적용.',
          '[GitHub의 Handy](https://github.com/cjpais/Handy) — README, MIT 라이선스, 설치 안내, 알려진 문제.',
          '[Handy 릴리스](https://github.com/cjpais/Handy/releases) — 버전 0.10.3, 릴리스 노트, 설치 파일.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[MacWhisper 리뷰](/ko/power-local-llm/macwhisper-review) — Whisper와 Parakeet으로 로컬 받아쓰기를 하는 Mac 앱.',
          '[TranscriptionSuite 리뷰](/ko/power-local-llm/transcriptionsuite-review) — 화자 라벨과 실시간 받아쓰기를 갖춘 무료 로컬 음성 인식.',
          '[Whisper.cpp 리뷰](/ko/power-local-llm/whisper-cpp-review) — 많은 로컬 받아쓰기 도구의 기반이 되는 Whisper의 C++ 포트.',
          '[FluidVoice 리뷰](/ko/power-local-llm/fluidvoice-review) — 비교해 볼 만한 또 다른 무료 로컬 받아쓰기 앱.',
          '[OpenWhispr 리뷰](/ko/power-local-llm/openwhispr-review) — 로컬과 클라우드 옵션을 갖춘 오픈소스 받아쓰기 앱.',
          '[음성·오디오 도구 비교](/ko/power-local-llm/local-llm-voice-audio-compared) — 이 리뷰가 속한 카테고리 비교.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그.',
        ],
      },
    },
  },
}
