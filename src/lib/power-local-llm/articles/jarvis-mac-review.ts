// Power Local LLM — Jarvis (Mac) Review: Offline Voice AI for macOS
// Slug: jarvis-mac-review
// Category: Voice, Speech & Multimodal
// Companion to: loci-ai-review-offline-local-ai, build-local-voice-assistant-2026

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-04',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/jarvis-mac-review-hero-en.webp',
    title: 'Jarvis (Mac) Review: Offline Voice AI for macOS',
    seoTitle: 'Jarvis for Mac Review: Offline Voice AI App',
    intro: 'Jarvis (Mac) is a free, open-source (MIT) voice assistant for macOS, published on [GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant) by the developer Reezxy, with a website at [jarvis-mac.lovable.app](https://jarvis-mac.lovable.app/). It listens with Whisper, answers with a local Llama 3.2 3B model and speaks with Kokoro. This review is based on the project\'s website, README, release file and source code; PromptQuorum has not tested the app. It is unrelated to Marvel\'s J.A.R.V.I.S. and to other products named "Jarvis".',
    metaDescription: 'Jarvis (Mac) review: an indie macOS app running Whisper STT, local Llama 3.2 3B, and Kokoro TTS on Apple Metal. Requirements and who it fits.',
    twitterDescription: 'Jarvis (Mac) review: free, open-source voice assistant for macOS with Whisper, Llama 3.2 3B and Kokoro. Setup, network calls, maintenance status.',
    audience: 'macOS users deciding whether to install a free, open-source local voice assistant, and what its setup and maintenance status mean for them.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Jarvis Mac review',
    targetKeywords: [
      'jarvis mac review',
      'jarvis for mac',
      'offline voice assistant mac',
      'llama 3.2 3b mac metal',
      'whisper kokoro tts mac',
      'private voice ai macos',
      'jarvis ai voice assistant mac',
      'offline ai app macos',
    ],
    current_models_mentioned: ['Llama 3.2 3B', 'Whisper', 'Kokoro'],
    current_hardware_mentioned: ['Apple Silicon Mac', 'macOS 13'],
    leadAnswerBlock: '**Warning: the Jarvis project has had no update since 27 August 2026, so it may be unmaintained. Check that it still installs and works before relying on it.** **Jarvis (Mac) is a free, MIT-licensed voice assistant for macOS 13 or later that runs Whisper speech recognition, a local Llama 3.2 3B model and Kokoro speech output on your own computer.** The last update to the project was on 27 August 2026; the latest release, v1.0.0, is from 7 April 2026. It needs Python 3 and an internet connection for the first setup, and a few functions such as weather still use the network afterwards.',
    quickAnswerTop: {
      en: {
        question: 'Should I use Jarvis (Mac) for offline voice control of my Mac?',
        answer: 'Try it if you want a free, open-source local voice assistant on a Mac and do not mind a setup that installs Python packages. Skip it if you need a maintained product with support, a fully self-contained installer, or Windows or Linux.',
        bullets: [
          'Free and open source under the MIT license.',
          'Whisper, Llama 3.2 3B and Kokoro run on the Mac; the language model uses Apple Metal.',
          'First launch needs Python 3 and internet to install packages and download models.',
          'Weather and the morning briefing contact online services.',
          'Last project update: 27 August 2026.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      {
        label: 'Quick Answer',
        anchor: 'quick-answer',
      },
      {
        label: 'What Jarvis (Mac) Is',
        anchor: 'what-is-jarvis-mac',
      },
      {
        label: 'How Jarvis (Mac) Works',
        anchor: 'how-jarvis-works',
      },
      {
        label: 'How to Install Jarvis on a Mac',
        anchor: 'how-to-install',
      },
      {
        label: 'Project Status and Maintenance',
        anchor: 'indie-project-note',
      },
      {
        label: 'Platform and Requirements',
        anchor: 'platform-requirements',
      },
      {
        label: 'Who Should Use Jarvis (Mac)',
        anchor: 'who-should-use',
      },
      {
        label: 'Who Should Not Use Jarvis (Mac)',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Jarvis (Mac) vs. Alternatives',
        anchor: 'vs-alternatives',
      },
      {
        label: 'FAQ',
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
        id: 'key-takeaways',
        title: 'TL;DR',
        isTldr: true,
        items: [
          'Jarvis (Mac) is an MIT-licensed, no-cost Mac voice assistant from the developer Reezxy.',
          'It combines Whisper, a local Llama 3.2 3B model and Kokoro text-to-speech.',
          'Latest release v1.0.0 (7 April 2026); last project update 27 August 2026.',
          'First launch needs Python 3 and internet; the voice loop then runs on your Mac.',
          'Weather requests and the 8:00 morning briefing go to online services.',
          'PromptQuorum has not tested Jarvis; speed and accuracy are unmeasured here.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'The Jarvis project has had no update since 27 August 2026, so it may be unmaintained. Check that it still installs and works before relying on it.',
          },
        ],
      },
      whatIsJarvisMac: {
        id: 'what-is-jarvis-mac',
        title: 'What Jarvis (Mac) Is',
        content: [
          '**Jarvis (Mac) is an open-source voice assistant made of a Python voice loop and a native macOS app window.** The app shows an animated orb and starts the Python backend for you.',
          'The source code is on [GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant) under the MIT license. The website [jarvis-mac.lovable.app](https://jarvis-mac.lovable.app/) is hosted on Lovable, a website and app builder; that does not mean the assistant itself was built with it.',
          'Many unrelated products share the name "Jarvis", including the open-source assistant [isair/jarvis](https://github.com/isair/jarvis). This page covers only the Reezxy project.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Jarvis (Mac) is an open-source macOS voice assistant that pairs Whisper speech recognition with a local Llama 3.2 3B model and Kokoro speech output.',
          },
          {
            type: 'plain-terms',
            text: 'You talk to your Mac and it answers aloud; the speech recognition and the language model run on the Mac itself, not on a cloud server.',
          },
        ],
      },
      howJarvisWorks: {
        id: 'how-jarvis-works',
        title: 'How Jarvis (Mac) Works',
        content: ['**Jarvis (Mac) chains three local models: it listens, thinks and speaks on your Mac.**'],
        items: [
          '**Speech-to-text:** Whisper through faster-whisper, with the small model and English as the default setting.',
          '**Language model:** Llama 3.2 3B Instruct (Q4_K_M) through llama-cpp-python, using the Apple Metal GPU. The model name is set in `config.json`, so the source version can load another GGUF model.',
          '**Text-to-speech:** Kokoro, with the voice `am_fenrir` by default. The website lists English and German.',
          '**Mac commands:** open and quit apps, volume, screenshots, timers, Maps directions and clipboard rewriting, handled through AppleScript and system tools.',
          '**Extras:** local memory for facts you tell it, calendar reminders, weather and a morning briefing.',
        ],
        note: 'Network use: the source code shows that weather requests contact ip-api.com (for your approximate location, over plain HTTP) and open-meteo.com. A morning briefing at 8:00 does the same while the app is running. Do not treat the app as fully offline.',
      },
      install: {
        id: 'how-to-install',
        title: 'How to Install Jarvis on a Mac',
        content: [
          '**The download is a small app file that sets up Python packages and models on first launch.** The website download button pointed to a file name that returned an error, so take the file from the GitHub release page.',
        ],
        numberedItems: [
          'Download [Jarvis.dmg](https://github.com/Reezxy/Jarvis---Local-Voice-assistant/releases/tag/v1.0.0) from the v1.0.0 release, open it and move Jarvis to Applications.',
          'Make sure Python 3 is installed; the app asks for Python 3.11 or newer if it finds none.',
          'Open Jarvis and allow microphone access when macOS asks.',
          'Stay online while it installs the Python packages (the app states 2–5 minutes) and downloads the Llama, Whisper and Kokoro files.',
          'Speak to it; you can also say "Hey Jarvis" after a period of silence.',
        ],
        note: 'The source code on [GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant) is newer than the v1.0.0 release: interrupting Jarvis while it speaks (barge-in) and the lighter openWakeWord wake-word detector are in the source, not in the release file. To use them, run the project from source as the README describes.',
      },
      indieProjectNote: {
        id: 'indie-project-note',
        title: 'Project Status and Maintenance',
        content: [
          '**Jarvis is a small open-source project, not a commercial product, and it has been quiet since 27 August 2026.**',
        ],
        items: [
          '**Releases:** one release, v1.0.0, published on 7 April 2026.',
          '**Last update:** commits on 27 August 2026 added barge-in, a new wake-word detector and fixes, but no new release followed.',
          '**Support:** there is no published support channel or service commitment; problems go to GitHub.',
        ],
      },
      platformRequirements: {
        id: 'platform-requirements',
        title: 'Platform and Requirements',
        itemHeadings: true,
        columns: ['Requirement', 'What it means for you'],
        rows: [
          {
            Requirement: 'macOS 13 or later',
            'What it means for you': 'Ventura or newer is required.',
          },
          {
            Requirement: 'Apple Silicon recommended',
            'What it means for you': 'The developer recommends an M-series chip for the local model.',
          },
          {
            Requirement: 'Python 3',
            'What it means for you': 'Needed on first launch to create the app environment.',
          },
          {
            Requirement: 'Internet for setup',
            'What it means for you': 'Packages and model files are downloaded once; several gigabytes of free space help.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use Jarvis (Mac)',
        items: [
          '**Mac users who want to try local voice control for free.** No account or API key is needed for the voice loop.',
          '**People comfortable with Python.** Running the newer source version means using the terminal.',
          '**Tinkerers.** The MIT code lets you change the model, voice and commands.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Who Should Not Use Jarvis (Mac)',
        items: [
          '**Windows or Linux users.** Look at [Loci](/power-local-llm/loci-ai-review-offline-local-ai) or build your own pipeline.',
          '**Anyone who needs a maintained, supported product.** The project has had no update since 27 August 2026.',
          '**Anyone who needs strict offline operation.** Check or remove the weather and briefing functions first.',
          '**Users who want strong reasoning.** Llama 3.2 3B is a small model.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Jarvis (Mac) vs. Alternatives',
        itemHeadings: true,
        columns: ['Option', 'Best for', 'Platform', 'Key difference'],
        rows: [
          {
            Option: 'Jarvis (Mac)',
            'Best for': 'Free local voice control on a Mac',
            Platform: 'macOS 13+',
            'Key difference': 'Whisper, Llama 3.2 3B, Kokoro; MIT',
          },
          {
            Option: 'isair/jarvis',
            'Best for': 'A cross-platform open-source assistant',
            Platform: 'macOS, Windows, Linux',
            'Key difference': 'Separate project; uses Ollama or a compatible server',
          },
          {
            Option: '[Loci](/power-local-llm/loci-ai-review-offline-local-ai)',
            'Best for': 'Private on-device chat on phones and computers',
            Platform: 'iPhone, iPad, Android, Mac, Windows',
            'Key difference': 'Chat app, not mainly voice control',
          },
          {
            Option: '[Own voice pipeline](/power-local-llm/build-local-voice-assistant-2026)',
            'Best for': 'Full control of models and code',
            Platform: 'What you build for',
            'Key difference': 'More setup work',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Jarvis (Mac) related to Marvel\'s J.A.R.V.I.S., Apple or Amazon Alexa?',
            a: 'No. It is an independent open-source project by the developer Reezxy. We found no affiliation with Marvel, Apple or Amazon.',
          },
          {
            q: 'What models does Jarvis (Mac) use?',
            a: 'Whisper for speech recognition, Llama 3.2 3B Instruct for answers and Kokoro for speech output. All three run on the Mac.',
          },
          {
            q: 'Does Jarvis (Mac) work offline?',
            a: 'The voice conversation runs offline once packages and models are installed. Weather requests and the morning briefing need the internet.',
          },
          {
            q: 'Do I need an API key?',
            a: 'No. The language model runs locally, so no cloud AI account or key is needed.',
          },
          {
            q: 'Does Jarvis work on a MacBook?',
            a: 'Yes, if it runs macOS 13 or later. The developer recommends Apple Silicon, such as an M-series MacBook Air or Pro. PromptQuorum has not tested it on any MacBook.',
          },
          {
            q: 'Who makes Jarvis (Mac)?',
            a: 'The GitHub account Reezxy publishes the project. No company is named in the repository.',
          },
          {
            q: 'How much does Jarvis (Mac) cost?',
            a: 'It is free and open source under the MIT license.',
          },
          {
            q: 'Can Jarvis (Mac) replace Siri?',
            a: 'Only partly. It handles a set of Mac commands and local chat, but a 3B model is weaker than large cloud assistants and has no built-in web search.',
          },
          {
            q: 'How is it different from Loci or your own build?',
            a: 'Jarvis is a ready-made Mac voice assistant. [Loci](/power-local-llm/loci-ai-review-offline-local-ai) is a chat app for more platforms, and a [custom pipeline](/power-local-llm/build-local-voice-assistant-2026) gives you full control at more effort.',
          },
          {
            q: 'How do I download and install Jarvis on a Mac?',
            a: 'Get Jarvis.dmg from the [GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant) v1.0.0 release, move the app to Applications, have Python 3 installed and stay online for the first launch.',
          },
          {
            q: 'Is Jarvis still maintained?',
            a: 'The last update was on 27 August 2026 and the only release is from 7 April 2026. Treat it as possibly unmaintained.',
          },
          {
            q: 'Is Jarvis for Mac any good?',
            a: 'We cannot rate its speed or accuracy because PromptQuorum has not tested it. On paper it is a free, readable local assistant with a developer-level setup and no recent updates.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Jarvis (Mac) is an option for Mac users who want a free, open-source voice assistant with local speech recognition and a local language model, and who accept a Python-based setup. The main drawbacks are that the project has had no update since 27 August 2026, the release file is older than the source code, and some functions use the internet. Check the [GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant) page before you install.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Jarvis on GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant): README, source code, license, commit history.',
          '[Release v1.0.0](https://github.com/Reezxy/Jarvis---Local-Voice-assistant/releases/tag/v1.0.0): release date and app file.',
          '[Jarvis website](https://jarvis-mac.lovable.app/): features, requirements and price.',
          '[isair/jarvis](https://github.com/isair/jarvis): the separate cross-platform project named in the comparison.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Loci AI Review: Offline AI for iPhone, Android, iPad, Mac and Windows](/power-local-llm/loci-ai-review-offline-local-ai) — a cross-platform on-device AI app comparison.',
          '[Build a Fully Offline Voice Assistant in 2026: Whisper + LLM + Piper](/power-local-llm/build-local-voice-assistant-2026) — a from-scratch guide for readers who want to choose their own STT/LLM/TTS stack.',
          '[Local Whisper STT Comparison 2026](/power-local-llm/local-whisper-stt-comparison) — a closer look at the speech-to-text layer used in pipelines like this one.',
          '[Local TTS and Voice Cloning 2026: Piper vs Coqui vs XTTS v2](/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — comparison of text-to-speech options beyond Kokoro.',
          '[Apple Silicon Local LLM Guide 2026](/local-llms/apple-silicon-local-llm-guide-2026) — background on running local models via Apple\'s Metal GPU framework.',
          '[Ollama on Mac (Apple Silicon) Setup 2026](/local-llms/ollama-on-mac-apple-silicon-setup-2026) — for readers who want to run local models on a Mac outside of a packaged app like Jarvis.',
        ],
      },
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-04',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/jarvis-mac-review-hero-de.webp',
    title: 'Jarvis (Mac) Review: Offline-Sprach-KI für macOS',
    seoTitle: 'Jarvis für Mac Review: Offline-Sprach-KI',
    intro: 'Jarvis (Mac) ist ein kostenloser Open-Source-Sprachassistent (MIT) für macOS, veröffentlicht auf [GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant) vom Entwickler Reezxy, mit Website unter [jarvis-mac.lovable.app](https://jarvis-mac.lovable.app/). Er hört mit Whisper zu, antwortet mit einem lokalen Llama-3.2-3B-Modell und spricht mit Kokoro. Diese Review beruht auf Website, README, Release-Datei und Quellcode des Projekts; PromptQuorum hat die App nicht getestet. Sie hat nichts mit Marvels J.A.R.V.I.S. oder anderen Produkten namens „Jarvis" zu tun.',
    metaDescription: 'Jarvis (Mac) Review: kostenlose Open-Source-macOS-App mit Whisper, lokalem Llama 3.2 3B und Kokoro auf Apple Metal. Anforderungen und Eignung.',
    twitterDescription: 'Jarvis (Mac) Review: kostenloser Open-Source-Sprachassistent für macOS mit Whisper, Llama 3.2 3B und Kokoro. Einrichtung, Netzwerkzugriffe, Pflegestand.',
    audience: 'macOS-Nutzer, die entscheiden möchten, ob sie einen kostenlosen lokalen Open-Source-Sprachassistenten installieren, und was Einrichtung und Pflegestand für sie bedeuten.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Jarvis Mac review',
    targetKeywords: [
      'jarvis mac review',
      'jarvis für mac',
      'offline sprachassistent mac',
      'llama 3.2 3b mac metal',
      'whisper kokoro tts mac',
      'private sprach-ki macos',
      'jarvis ki sprachassistent mac',
      'offline ki app macos',
    ],
    current_models_mentioned: ['Llama 3.2 3B', 'Whisper', 'Kokoro'],
    current_hardware_mentioned: ['Apple Silicon Mac', 'macOS 13'],
    leadAnswerBlock: '**Warnung: Das Jarvis-Projekt wurde seit dem 27. August 2026 nicht aktualisiert und wird möglicherweise nicht mehr gepflegt. Prüfen Sie, ob es sich noch installieren lässt und funktioniert, bevor Sie sich darauf verlassen.** **Jarvis (Mac) ist ein kostenloser Sprachassistent unter MIT-Lizenz für macOS 13 oder neuer, der Whisper-Spracherkennung, ein lokales Llama-3.2-3B-Modell und Kokoro-Sprachausgabe auf Ihrem eigenen Computer ausführt.** Das letzte Update des Projekts war am 27. August 2026; das neueste Release v1.0.0 stammt vom 7. April 2026. Für die Ersteinrichtung braucht er Python 3 und Internet, und einige Funktionen wie das Wetter nutzen auch danach das Netz.',
    quickAnswerTop: {
      de: {
        question: 'Sollte ich Jarvis (Mac) zur Offline-Sprachsteuerung meines Macs nutzen?',
        answer: 'Probieren Sie ihn aus, wenn Sie einen kostenlosen lokalen Open-Source-Sprachassistenten für den Mac wollen und eine Einrichtung mit Python-Paketen Sie nicht stört. Verzichten Sie, wenn Sie ein gepflegtes Produkt mit Support, ein vollständig eigenständiges Installationspaket oder Windows bzw. Linux brauchen.',
        bullets: [
          'Kostenlos und quelloffen unter MIT-Lizenz.',
          'Whisper, Llama 3.2 3B und Kokoro laufen auf dem Mac; das Sprachmodell nutzt Apple Metal.',
          'Der erste Start braucht Python 3 und Internet für Pakete und Modelle.',
          'Wetter und Morgenbriefing kontaktieren Online-Dienste.',
          'Letztes Projekt-Update: 27. August 2026.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      {
        label: 'Schnelle Antwort',
        anchor: 'quick-answer',
      },
      {
        label: 'Was Jarvis (Mac) ist',
        anchor: 'what-is-jarvis-mac',
      },
      {
        label: 'Wie Jarvis (Mac) funktioniert',
        anchor: 'how-jarvis-works',
      },
      {
        label: 'Jarvis auf dem Mac installieren',
        anchor: 'how-to-install',
      },
      {
        label: 'Projektstand und Pflege',
        anchor: 'indie-project-note',
      },
      {
        label: 'Plattform und Voraussetzungen',
        anchor: 'platform-requirements',
      },
      {
        label: 'Für wen sich Jarvis (Mac) eignet',
        anchor: 'who-should-use',
      },
      {
        label: 'Für wen sich Jarvis (Mac) nicht eignet',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Jarvis (Mac) im Vergleich',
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
        label: 'Weiterführende Ressourcen',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Zusammenfassung',
        isTldr: true,
        items: [
          'Jarvis (Mac) ist ein kostenloser Open-Source-Sprachassistent für macOS vom Entwickler Reezxy.',
          'Er kombiniert Whisper, ein lokales Llama-3.2-3B-Modell und Kokoro-Sprachausgabe.',
          'Neuestes Release v1.0.0 (7. April 2026); letztes Projekt-Update am 27. August 2026.',
          'Der erste Start braucht Python 3 und Internet; danach läuft die Sprachschleife auf Ihrem Mac.',
          'Wetterabfragen und das Morgenbriefing um 8:00 Uhr gehen an Online-Dienste.',
          'PromptQuorum hat Jarvis nicht getestet; Tempo und Genauigkeit sind hier nicht gemessen.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Das Jarvis-Projekt wurde seit dem 27. August 2026 nicht aktualisiert und wird möglicherweise nicht mehr gepflegt. Prüfen Sie, ob es sich noch installieren lässt und funktioniert, bevor Sie sich darauf verlassen.',
          },
        ],
      },
      whatIsJarvisMac: {
        id: 'what-is-jarvis-mac',
        title: 'Was Jarvis (Mac) ist',
        content: [
          '**Jarvis (Mac) ist ein Open-Source-Sprachassistent aus einer Python-Sprachschleife und einem nativen macOS-Fenster.** Die App zeigt eine animierte Kugel und startet das Python-Backend für Sie.',
          'Der Quellcode liegt auf [GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant) unter MIT-Lizenz. Die Website [jarvis-mac.lovable.app](https://jarvis-mac.lovable.app/) wird bei Lovable gehostet, einem Baukasten für Websites und Apps; das heißt nicht, dass der Assistent selbst damit gebaut wurde.',
          'Viele unabhängige Produkte heißen „Jarvis", darunter der Open-Source-Assistent [isair/jarvis](https://github.com/isair/jarvis). Diese Seite behandelt nur das Projekt von Reezxy.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Jarvis (Mac) ist ein Open-Source-Sprachassistent für macOS, der Whisper-Spracherkennung mit einem lokalen Llama-3.2-3B-Modell und Kokoro-Sprachausgabe verbindet.',
          },
          {
            type: 'plain-terms',
            text: 'Sie sprechen mit Ihrem Mac und er antwortet laut; Spracherkennung und Sprachmodell laufen auf dem Mac selbst, nicht auf einem Cloud-Server.',
          },
        ],
      },
      howJarvisWorks: {
        id: 'how-jarvis-works',
        title: 'Wie Jarvis (Mac) funktioniert',
        content: [
          '**Jarvis (Mac) verkettet drei lokale Modelle: Zuhören, Denken und Sprechen passieren auf Ihrem Mac.**',
        ],
        items: [
          '**Spracherkennung:** Whisper über faster-whisper, standardmäßig mit dem Modell small und Englisch.',
          '**Sprachmodell:** Llama 3.2 3B Instruct (Q4_K_M) über llama-cpp-python auf der Apple-Metal-GPU. Der Modellname steht in `config.json`, sodass die Quellcode-Version auch ein anderes GGUF-Modell laden kann.',
          '**Sprachausgabe:** Kokoro, standardmäßig mit der Stimme `am_fenrir`. Die Website nennt Englisch und Deutsch.',
          '**Mac-Befehle:** Apps öffnen und beenden, Lautstärke, Screenshots, Timer, Routen in Karten und Umschreiben der Zwischenablage über AppleScript und Systemwerkzeuge.',
          '**Extras:** lokales Gedächtnis für genannte Fakten, Kalendererinnerungen, Wetter und ein Morgenbriefing.',
        ],
        note: 'Netzwerknutzung: Laut Quellcode kontaktieren Wetterabfragen ip-api.com (für Ihren ungefähren Standort, unverschlüsseltes HTTP) und open-meteo.com. Ein Morgenbriefing um 8:00 Uhr tut dasselbe, solange die App läuft. Behandeln Sie die App nicht als vollständig offline.',
      },
      install: {
        id: 'how-to-install',
        title: 'Jarvis auf dem Mac installieren',
        content: [
          '**Der Download ist eine kleine App-Datei, die beim ersten Start Python-Pakete und Modelle einrichtet.** Der Download-Button der Website verwies auf einen Dateinamen, der einen Fehler lieferte; laden Sie die Datei daher von der GitHub-Release-Seite.',
        ],
        numberedItems: [
          'Laden Sie [Jarvis.dmg](https://github.com/Reezxy/Jarvis---Local-Voice-assistant/releases/tag/v1.0.0) aus dem Release v1.0.0, öffnen Sie die Datei und ziehen Sie Jarvis in den Programme-Ordner.',
          'Stellen Sie sicher, dass Python 3 installiert ist; findet die App keines, verlangt sie Python 3.11 oder neuer.',
          'Öffnen Sie Jarvis und erlauben Sie den Mikrofonzugriff, wenn macOS fragt.',
          'Bleiben Sie online, während Python-Pakete installiert (laut App 2–5 Minuten) und Llama-, Whisper- und Kokoro-Dateien geladen werden.',
          'Sprechen Sie mit der App; nach längerer Stille können Sie auch „Hey Jarvis" sagen.',
        ],
        note: 'Der Quellcode auf [GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant) ist neuer als das Release v1.0.0: Das Unterbrechen beim Sprechen (Barge-in) und die sparsamere Weckworterkennung openWakeWord stecken im Quellcode, nicht in der Release-Datei. Dafür starten Sie das Projekt wie im README beschrieben aus dem Quellcode.',
      },
      indieProjectNote: {
        id: 'indie-project-note',
        title: 'Projektstand und Pflege',
        content: [
          '**Jarvis ist ein kleines Open-Source-Projekt, kein kommerzielles Produkt, und seit dem 27. August 2026 ruhig.**',
        ],
        items: [
          '**Releases:** ein Release, v1.0.0, veröffentlicht am 7. April 2026.',
          '**Letztes Update:** Commits vom 27. August 2026 brachten Barge-in, eine neue Weckworterkennung und Korrekturen, aber kein neues Release.',
          '**Support:** Es gibt keinen veröffentlichten Support-Kanal und keine Zusagen; Probleme meldet man auf GitHub.',
        ],
      },
      platformRequirements: {
        id: 'platform-requirements',
        title: 'Plattform und Voraussetzungen',
        itemHeadings: true,
        columns: ['Voraussetzung', 'Was das für Sie bedeutet'],
        rows: [
          {
            Voraussetzung: 'macOS 13 oder neuer',
            'Was das für Sie bedeutet': 'Ventura oder neuer ist erforderlich.',
          },
          {
            Voraussetzung: 'Apple Silicon empfohlen',
            'Was das für Sie bedeutet': 'Der Entwickler empfiehlt einen M-Chip für das lokale Modell.',
          },
          {
            Voraussetzung: 'Python 3',
            'Was das für Sie bedeutet': 'Beim ersten Start für die App-Umgebung nötig.',
          },
          {
            Voraussetzung: 'Internet zur Einrichtung',
            'Was das für Sie bedeutet': 'Pakete und Modelle werden einmal geladen; einige GB freier Platz helfen.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich Jarvis (Mac) eignet',
        items: [
          '**Mac-Nutzer, die lokale Sprachsteuerung kostenlos ausprobieren wollen.** Für die Sprachschleife braucht es weder Konto noch API-Key.',
          '**Wer mit Python zurechtkommt.** Die neuere Quellcode-Version verlangt das Terminal.',
          '**Bastler.** Der MIT-Code erlaubt, Modell, Stimme und Befehle zu ändern.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Für wen sich Jarvis (Mac) nicht eignet',
        items: [
          '**Windows- oder Linux-Nutzer.** Sehen Sie sich [Loci](/de/power-local-llm/loci-ai-review-offline-local-ai) an oder bauen Sie eine eigene Pipeline.',
          '**Wer ein gepflegtes Produkt mit Support braucht.** Das Projekt wurde seit dem 27. August 2026 nicht aktualisiert.',
          '**Wer strikt offline arbeiten muss.** Prüfen oder entfernen Sie zuerst Wetter- und Briefing-Funktionen.',
          '**Wer starkes Reasoning braucht.** Llama 3.2 3B ist ein kleines Modell.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Jarvis (Mac) im Vergleich',
        itemHeadings: true,
        columns: ['Option', 'Am besten für', 'Plattform', 'Wesentlicher Unterschied'],
        rows: [
          {
            Option: 'Jarvis (Mac)',
            'Am besten für': 'Kostenlose lokale Sprachsteuerung am Mac',
            Plattform: 'macOS 13+',
            'Wesentlicher Unterschied': 'Whisper, Llama 3.2 3B, Kokoro; MIT',
          },
          {
            Option: 'isair/jarvis',
            'Am besten für': 'Plattformübergreifender Open-Source-Assistent',
            Plattform: 'macOS, Windows, Linux',
            'Wesentlicher Unterschied': 'Eigenes Projekt; nutzt Ollama oder kompatiblen Server',
          },
          {
            Option: '[Loci](/de/power-local-llm/loci-ai-review-offline-local-ai)',
            'Am besten für': 'Privater lokaler Chat auf Handy und Rechner',
            Plattform: 'iPhone, iPad, Android, Mac, Windows',
            'Wesentlicher Unterschied': 'Chat-App, nicht primär Sprachsteuerung',
          },
          {
            Option: '[Eigene Pipeline](/de/power-local-llm/build-local-voice-assistant-2026)',
            'Am besten für': 'Volle Kontrolle über Modelle und Code',
            Plattform: 'Wofür Sie bauen',
            'Wesentlicher Unterschied': 'Mehr Einrichtungsaufwand',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Hat Jarvis (Mac) etwas mit Marvels J.A.R.V.I.S., Apple oder Alexa zu tun?',
            a: 'Nein. Es ist ein unabhängiges Open-Source-Projekt des Entwicklers Reezxy. Wir haben keine Verbindung zu Marvel, Apple oder Amazon gefunden.',
          },
          {
            q: 'Welche Modelle nutzt Jarvis (Mac)?',
            a: 'Whisper zur Spracherkennung, Llama 3.2 3B Instruct für Antworten und Kokoro zur Sprachausgabe. Alle drei laufen auf dem Mac.',
          },
          {
            q: 'Funktioniert Jarvis (Mac) offline?',
            a: 'Das Sprachgespräch läuft offline, sobald Pakete und Modelle installiert sind. Wetterabfragen und Morgenbriefing brauchen Internet.',
          },
          {
            q: 'Brauche ich einen API-Key?',
            a: 'Nein. Das Sprachmodell läuft lokal, ein Cloud-KI-Konto ist nicht nötig.',
          },
          {
            q: 'Läuft Jarvis auf einem MacBook?',
            a: 'Ja, wenn macOS 13 oder neuer läuft. Der Entwickler empfiehlt Apple Silicon, etwa ein MacBook Air oder Pro mit M-Chip. PromptQuorum hat die App auf keinem MacBook getestet.',
          },
          {
            q: 'Wer entwickelt Jarvis (Mac)?',
            a: 'Das GitHub-Konto Reezxy veröffentlicht das Projekt. Im Repository ist kein Unternehmen genannt.',
          },
          {
            q: 'Was kostet Jarvis (Mac)?',
            a: 'Es ist kostenlos und quelloffen unter MIT-Lizenz.',
          },
          {
            q: 'Kann Jarvis (Mac) Siri ersetzen?',
            a: 'Nur teilweise. Es kann einige Mac-Befehle und lokales Chatten, doch ein 3B-Modell ist schwächer als große Cloud-Assistenten und hat keine eingebaute Websuche.',
          },
          {
            q: 'Worin unterscheidet es sich von Loci oder einem Eigenbau?',
            a: 'Jarvis ist ein fertiger Sprachassistent für den Mac. [Loci](/de/power-local-llm/loci-ai-review-offline-local-ai) ist eine Chat-App für mehr Plattformen, eine [eigene Pipeline](/de/power-local-llm/build-local-voice-assistant-2026) gibt volle Kontrolle bei mehr Aufwand.',
          },
          {
            q: 'Wie lade und installiere ich Jarvis auf dem Mac?',
            a: 'Laden Sie Jarvis.dmg aus dem Release v1.0.0 auf [GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant), ziehen Sie die App in den Programme-Ordner, halten Sie Python 3 bereit und bleiben Sie beim ersten Start online.',
          },
          {
            q: 'Wird Jarvis noch gepflegt?',
            a: 'Das letzte Update war am 27. August 2026, das einzige Release stammt vom 7. April 2026. Gehen Sie davon aus, dass es möglicherweise nicht mehr gepflegt wird.',
          },
          {
            q: 'Gibt es Erfahrungen mit Jarvis für Mac?',
            a: 'PromptQuorum hat die App nicht getestet und kann Tempo oder Genauigkeit nicht bewerten. Auf dem Papier ist sie ein kostenloser, einsehbarer lokaler Assistent mit Einrichtung auf Entwicklerniveau und ohne neue Updates.',
          },
          {
            q: 'Muss ich bei Jarvis (Mac) die DSGVO beachten?',
            a: 'Die Sprachverarbeitung läuft laut Quellcode auf Ihrem Mac, Wetterabfragen gehen jedoch an externe Dienste und übermitteln dabei Ihre IP-Adresse. Wer Daten Dritter verarbeitet, bleibt selbst verantwortlich. Diese Review ist keine Rechtsberatung.',
          },
          {
            q: 'Ist Jarvis (Mac) für den Mittelstand geeignet?',
            a: 'Zum Ausprobieren durch einzelne Mitarbeitende ja, falls die IT zustimmt. Für den unternehmensweiten Einsatz fehlen veröffentlichte Support-Zusagen, und das Projekt ruht seit dem 27. August 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Jarvis (Mac) ist eine Option für Mac-Nutzer, die einen kostenlosen Open-Source-Sprachassistenten mit lokaler Spracherkennung und lokalem Sprachmodell wollen und eine Python-basierte Einrichtung akzeptieren. Die größten Nachteile: Seit dem 27. August 2026 gab es kein Update, die Release-Datei ist älter als der Quellcode, und einige Funktionen nutzen das Internet. Prüfen Sie vor der Installation die [GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant)-Seite.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Jarvis auf GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant): README, Quellcode, Lizenz, Commit-Verlauf.',
          '[Release v1.0.0](https://github.com/Reezxy/Jarvis---Local-Voice-assistant/releases/tag/v1.0.0): Release-Datum und App-Datei.',
          '[Jarvis-Website](https://jarvis-mac.lovable.app/): Funktionen, Voraussetzungen, Preis.',
          '[isair/jarvis](https://github.com/isair/jarvis): das separate plattformübergreifende Projekt aus dem Vergleich.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Ressourcen',
        items: [
          '[Loci AI Review: Offline-KI für iPhone, Android, iPad, Mac und Windows](/de/power-local-llm/loci-ai-review-offline-local-ai) — ein Vergleich plattformübergreifender lokaler KI-Apps.',
          '[Einen vollständig offline Sprachassistenten bauen 2026: Whisper + LLM + Piper](/de/power-local-llm/build-local-voice-assistant-2026) — eine Anleitung von Grund auf für Leser, die ihren eigenen STT-/LLM-/TTS-Stack wählen möchten.',
          '[Lokaler Whisper-STT-Vergleich 2026](/de/power-local-llm/local-whisper-stt-comparison) — ein genauerer Blick auf die Speech-to-Text-Schicht solcher Pipelines.',
          '[Lokales TTS und Voice Cloning 2026: Piper vs. Coqui vs. XTTS v2](/de/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — Vergleich von Text-to-Speech-Optionen jenseits von Kokoro.',
          '[Apple-Silicon-Leitfaden für lokale LLMs 2026](/de/local-llms/apple-silicon-local-llm-guide-2026) — Hintergrund zum Ausführen lokaler Modelle über Apples Metal-GPU-Framework.',
          '[Ollama auf dem Mac (Apple Silicon) einrichten 2026](/de/local-llms/ollama-on-mac-apple-silicon-setup-2026) — für Leser, die lokale Modelle auf einem Mac außerhalb einer fertigen App wie Jarvis ausführen möchten.',
        ],
      },
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-04',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/jarvis-mac-review-hero-es.webp',
    title: 'Jarvis (Mac) Review: IA de voz offline para macOS',
    seoTitle: 'Jarvis para Mac Review: IA de voz offline',
    intro: 'Jarvis (Mac) es un asistente de voz gratuito y de código abierto (MIT) para macOS, publicado en [GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant) por el desarrollador Reezxy, con web en [jarvis-mac.lovable.app](https://jarvis-mac.lovable.app/). Escucha con Whisper, responde con un modelo local Llama 3.2 3B y habla con Kokoro. Esta reseña se basa en la web, el README, el archivo de la versión y el código fuente; PromptQuorum no ha probado la aplicación. No tiene relación con J.A.R.V.I.S. de Marvel ni con otros productos llamados «Jarvis».',
    metaDescription: 'Jarvis (Mac) review: una app de macOS independiente con Whisper STT, Llama 3.2 3B local y Kokoro TTS en Apple Metal. Requisitos y para quién es adecuada.',
    twitterDescription: 'Reseña de Jarvis (Mac): asistente de voz gratuito y abierto para macOS con Whisper, Llama 3.2 3B y Kokoro. Instalación, conexiones y mantenimiento.',
    audience: 'Usuarios de macOS que quieren decidir si instalar un asistente de voz local, gratuito y abierto, y qué implican su instalación y su estado de mantenimiento.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Jarvis Mac review',
    targetKeywords: [
      'jarvis mac review',
      'jarvis para mac',
      'asistente de voz offline mac',
      'llama 3.2 3b mac metal',
      'whisper kokoro tts mac',
      'ia de voz privada macos',
      'jarvis ia asistente de voz mac',
      'app de ia offline macos',
    ],
    current_models_mentioned: ['Llama 3.2 3B', 'Whisper', 'Kokoro'],
    current_hardware_mentioned: ['Apple Silicon Mac', 'macOS 13'],
    leadAnswerBlock: '**Advertencia: el proyecto Jarvis no se actualiza desde el 27 de agosto de 2026, así que puede estar sin mantenimiento. Comprueba que se instala y funciona antes de depender de él.** **Jarvis (Mac) es un asistente de voz gratuito con licencia MIT para macOS 13 o posterior que ejecuta en tu propio ordenador el reconocimiento de voz Whisper, un modelo local Llama 3.2 3B y la síntesis de voz Kokoro.** La última actualización del proyecto fue el 27 de agosto de 2026; la última versión, v1.0.0, es del 7 de abril de 2026. La primera instalación requiere Python 3 e internet, y algunas funciones, como el tiempo, siguen usando la red después.',
    quickAnswerTop: {
      es: {
        question: '¿Conviene usar Jarvis (Mac) para controlar el Mac por voz sin conexión?',
        answer: 'Pruébalo si quieres un asistente de voz local, gratuito y abierto para Mac y no te molesta una instalación con paquetes de Python. Descártalo si necesitas un producto mantenido y con soporte, un instalador totalmente autónomo, o Windows o Linux.',
        bullets: [
          'Gratis y de código abierto con licencia MIT.',
          'Whisper, Llama 3.2 3B y Kokoro se ejecutan en el Mac; el modelo usa Apple Metal.',
          'El primer arranque requiere Python 3 e internet para paquetes y modelos.',
          'El tiempo y el informe matinal contactan con servicios en línea.',
          'Última actualización del proyecto: 27 de agosto de 2026.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      {
        label: 'Respuesta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Qué es Jarvis (Mac)',
        anchor: 'what-is-jarvis-mac',
      },
      {
        label: 'Cómo funciona Jarvis (Mac)',
        anchor: 'how-jarvis-works',
      },
      {
        label: 'Cómo instalar Jarvis en un Mac',
        anchor: 'how-to-install',
      },
      {
        label: 'Estado del proyecto y mantenimiento',
        anchor: 'indie-project-note',
      },
      {
        label: 'Plataforma y requisitos',
        anchor: 'platform-requirements',
      },
      {
        label: 'Para quién es Jarvis (Mac)',
        anchor: 'who-should-use',
      },
      {
        label: 'Para quién no es Jarvis (Mac)',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Jarvis (Mac) frente a alternativas',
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
        label: 'Lectura relacionada',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Resumen',
        isTldr: true,
        items: [
          'Jarvis (Mac) es un asistente de voz para macOS, gratuito y abierto, del desarrollador Reezxy.',
          'Combina Whisper, un modelo local Llama 3.2 3B y la voz de Kokoro.',
          'Última versión v1.0.0 (7 de abril de 2026); última actualización del proyecto el 27 de agosto de 2026.',
          'El primer arranque requiere Python 3 e internet; después la conversación ocurre en tu Mac.',
          'Las consultas del tiempo y el informe de las 8:00 van a servicios en línea.',
          'PromptQuorum no ha probado Jarvis; aquí no hay medidas de velocidad ni precisión.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'El proyecto Jarvis no se actualiza desde el 27 de agosto de 2026, así que puede estar sin mantenimiento. Comprueba que se instala y funciona antes de depender de él.',
          },
        ],
      },
      whatIsJarvisMac: {
        id: 'what-is-jarvis-mac',
        title: 'Qué es Jarvis (Mac)',
        content: [
          '**Jarvis (Mac) es un asistente de voz abierto formado por un bucle de voz en Python y una ventana nativa de macOS.** La app muestra una esfera animada y arranca el backend de Python por ti.',
          'El código está en [GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant) con licencia MIT. La web [jarvis-mac.lovable.app](https://jarvis-mac.lovable.app/) está alojada en Lovable, un creador de webs y apps; eso no significa que el asistente se haya hecho con él.',
          'Muchos productos sin relación se llaman «Jarvis», como el asistente abierto [isair/jarvis](https://github.com/isair/jarvis). Esta página trata solo del proyecto de Reezxy.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Jarvis (Mac) es un asistente de voz abierto para macOS que une el reconocimiento de Whisper con un modelo local Llama 3.2 3B y la voz de Kokoro.',
          },
          {
            type: 'plain-terms',
            text: 'Le hablas a tu Mac y responde en voz alta; el reconocimiento de voz y el modelo de lenguaje funcionan en el propio Mac, no en un servidor en la nube.',
          },
        ],
      },
      howJarvisWorks: {
        id: 'how-jarvis-works',
        title: 'Cómo funciona Jarvis (Mac)',
        content: ['**Jarvis (Mac) encadena tres modelos locales: escucha, piensa y habla en tu Mac.**'],
        items: [
          '**Voz a texto:** Whisper mediante faster-whisper, por defecto con el modelo small y en inglés.',
          '**Modelo de lenguaje:** Llama 3.2 3B Instruct (Q4_K_M) con llama-cpp-python sobre la GPU Apple Metal. El nombre del modelo está en `config.json`, así que la versión de código puede cargar otro modelo GGUF.',
          '**Texto a voz:** Kokoro, con la voz `am_fenrir` por defecto. La web indica inglés y alemán.',
          '**Órdenes del Mac:** abrir y cerrar apps, volumen, capturas, temporizadores, rutas en Mapas y reescritura del portapapeles mediante AppleScript y herramientas del sistema.',
          '**Extras:** memoria local de lo que le cuentes, avisos del calendario, tiempo e informe matinal.',
        ],
        note: 'Uso de la red: según el código, las consultas del tiempo contactan con ip-api.com (para tu ubicación aproximada, por HTTP sin cifrar) y open-meteo.com. El informe de las 8:00 hace lo mismo si la app está abierta. No la consideres totalmente sin conexión.',
      },
      install: {
        id: 'how-to-install',
        title: 'Cómo instalar Jarvis en un Mac',
        content: [
          '**La descarga es un pequeño archivo de app que instala paquetes de Python y modelos en el primer arranque.** El botón de descarga de la web apuntaba a un archivo que devolvía un error, así que usa la página de la versión en GitHub.',
        ],
        numberedItems: [
          'Descarga [Jarvis.dmg](https://github.com/Reezxy/Jarvis---Local-Voice-assistant/releases/tag/v1.0.0) de la versión v1.0.0, ábrelo y mueve Jarvis a Aplicaciones.',
          'Asegúrate de tener Python 3; si no lo encuentra, la app pide Python 3.11 o posterior.',
          'Abre Jarvis y permite el acceso al micrófono cuando macOS lo pida.',
          'Mantén la conexión mientras instala los paquetes de Python (la app indica de 2 a 5 minutos) y descarga los archivos de Llama, Whisper y Kokoro.',
          'Háblale; tras un rato de silencio también puedes decir «Hey Jarvis».',
        ],
        note: 'El código de [GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant) es más nuevo que la versión v1.0.0: interrumpirle mientras habla (barge-in) y el detector de palabra de activación openWakeWord están en el código, no en el archivo publicado. Para usarlos, ejecuta el proyecto desde el código como indica el README.',
      },
      indieProjectNote: {
        id: 'indie-project-note',
        title: 'Estado del proyecto y mantenimiento',
        content: [
          '**Jarvis es un proyecto abierto pequeño, no un producto comercial, y está parado desde el 27 de agosto de 2026.**',
        ],
        items: [
          '**Versiones:** una sola, v1.0.0, publicada el 7 de abril de 2026.',
          '**Última actualización:** los cambios del 27 de agosto de 2026 añadieron barge-in, un nuevo detector de activación y correcciones, sin nueva versión.',
          '**Soporte:** no hay canal de soporte publicado ni compromisos; los problemas se notifican en GitHub.',
        ],
      },
      platformRequirements: {
        id: 'platform-requirements',
        title: 'Plataforma y requisitos',
        itemHeadings: true,
        columns: ['Requisito', 'Qué significa para ti'],
        rows: [
          {
            Requisito: 'macOS 13 o posterior',
            'Qué significa para ti': 'Se necesita Ventura o más reciente.',
          },
          {
            Requisito: 'Apple Silicon recomendado',
            'Qué significa para ti': 'El desarrollador recomienda un chip M para el modelo local.',
          },
          {
            Requisito: 'Python 3',
            'Qué significa para ti': 'Necesario en el primer arranque para el entorno de la app.',
          },
          {
            Requisito: 'Internet para instalar',
            'Qué significa para ti': 'Paquetes y modelos se descargan una vez; conviene tener varios GB libres.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es Jarvis (Mac)',
        items: [
          '**Usuarios de Mac que quieren probar gratis el control por voz local.** La conversación no necesita cuenta ni clave API.',
          '**Quien se maneja con Python.** La versión más nueva del código exige usar la terminal.',
          '**Personas curiosas.** El código MIT permite cambiar modelo, voz y órdenes.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Para quién no es Jarvis (Mac)',
        items: [
          '**Usuarios de Windows o Linux.** Mira [Loci](/es/power-local-llm/loci-ai-review-offline-local-ai) o crea tu propia cadena.',
          '**Quien necesite un producto mantenido y con soporte.** El proyecto no se actualiza desde el 27 de agosto de 2026.',
          '**Quien necesite funcionamiento estrictamente sin conexión.** Revisa o elimina antes el tiempo y el informe.',
          '**Quien necesite razonamiento avanzado.** Llama 3.2 3B es un modelo pequeño.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Jarvis (Mac) frente a alternativas',
        itemHeadings: true,
        columns: ['Opción', 'Ideal para', 'Plataforma', 'Diferencia clave'],
        rows: [
          {
            'Opción': 'Jarvis (Mac)',
            'Ideal para': 'Control por voz local y gratis en Mac',
            Plataforma: 'macOS 13+',
            'Diferencia clave': 'Whisper, Llama 3.2 3B, Kokoro; MIT',
          },
          {
            'Opción': 'isair/jarvis',
            'Ideal para': 'Un asistente abierto multiplataforma',
            Plataforma: 'macOS, Windows, Linux',
            'Diferencia clave': 'Proyecto distinto; usa Ollama o servidor compatible',
          },
          {
            'Opción': '[Loci](/es/power-local-llm/loci-ai-review-offline-local-ai)',
            'Ideal para': 'Chat privado local en móvil y ordenador',
            Plataforma: 'iPhone, iPad, Android, Mac, Windows',
            'Diferencia clave': 'App de chat, no centrada en la voz',
          },
          {
            'Opción': '[Cadena propia](/es/power-local-llm/build-local-voice-assistant-2026)',
            'Ideal para': 'Control total de modelos y código',
            Plataforma: 'Donde la construyas',
            'Diferencia clave': 'Más trabajo de instalación',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Tiene Jarvis (Mac) relación con J.A.R.V.I.S. de Marvel, Apple o Alexa?',
            a: 'No. Es un proyecto abierto independiente del desarrollador Reezxy. No hemos encontrado vínculo con Marvel, Apple ni Amazon.',
          },
          {
            q: '¿Qué modelos usa Jarvis (Mac)?',
            a: 'Whisper para reconocer la voz, Llama 3.2 3B Instruct para responder y Kokoro para hablar. Los tres se ejecutan en el Mac.',
          },
          {
            q: '¿Funciona Jarvis (Mac) sin conexión?',
            a: 'La conversación funciona sin conexión una vez instalados paquetes y modelos. El tiempo y el informe matinal necesitan internet.',
          },
          {
            q: '¿Necesito una clave API?',
            a: 'No. El modelo de lenguaje es local, así que no hace falta cuenta de IA en la nube.',
          },
          {
            q: '¿Funciona Jarvis en un MacBook?',
            a: 'Sí, con macOS 13 o posterior. El desarrollador recomienda Apple Silicon, como un MacBook Air o Pro con chip M. PromptQuorum no la ha probado en ningún MacBook.',
          },
          {
            q: '¿Quién hace Jarvis (Mac)?',
            a: 'La cuenta de GitHub Reezxy publica el proyecto. El repositorio no nombra ninguna empresa.',
          },
          {
            q: '¿Cuánto cuesta Jarvis (Mac)?',
            a: 'Es gratuito y de código abierto con licencia MIT.',
          },
          {
            q: '¿Puede Jarvis (Mac) sustituir a Siri?',
            a: 'Solo en parte. Ejecuta algunas órdenes del Mac y chat local, pero un modelo de 3B es más débil que los grandes asistentes en la nube y no tiene búsqueda web integrada.',
          },
          {
            q: '¿En qué se diferencia de Loci o de crear el tuyo?',
            a: 'Jarvis es un asistente de voz ya hecho para Mac. [Loci](/es/power-local-llm/loci-ai-review-offline-local-ai) es una app de chat para más plataformas y una [cadena propia](/es/power-local-llm/build-local-voice-assistant-2026) da control total con más esfuerzo.',
          },
          {
            q: '¿Cómo descargo e instalo Jarvis para Mac?',
            a: 'Descarga Jarvis.dmg de la versión v1.0.0 en [GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant), muévela a Aplicaciones, ten Python 3 instalado y mantén internet en el primer arranque.',
          },
          {
            q: '¿Se sigue manteniendo Jarvis?',
            a: 'La última actualización fue el 27 de agosto de 2026 y la única versión es del 7 de abril de 2026. Considéralo posiblemente sin mantenimiento.',
          },
          {
            q: '¿Es bueno Jarvis para Mac?',
            a: 'PromptQuorum no lo ha probado y no puede valorar velocidad ni precisión. Sobre el papel es un asistente local gratuito y revisable, con instalación de nivel desarrollador y sin novedades recientes.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Jarvis (Mac) es una opción para usuarios de Mac que quieran un asistente de voz gratuito y abierto, con reconocimiento y modelo locales, y acepten una instalación basada en Python. Sus principales inconvenientes: no se actualiza desde el 27 de agosto de 2026, el archivo publicado es más antiguo que el código y algunas funciones usan internet. Revisa la página de [GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant) antes de instalar.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Jarvis en GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant): README, código, licencia e historial.',
          '[Versión v1.0.0](https://github.com/Reezxy/Jarvis---Local-Voice-assistant/releases/tag/v1.0.0): fecha y archivo de la app.',
          '[Web de Jarvis](https://jarvis-mac.lovable.app/): funciones, requisitos y precio.',
          '[isair/jarvis](https://github.com/isair/jarvis): el proyecto multiplataforma distinto de la comparación.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectura relacionada',
        items: [
          '[Loci AI Review: IA offline para iPhone, Android, iPad, Mac y Windows](/es/power-local-llm/loci-ai-review-offline-local-ai) — una comparación de apps de IA local multiplataforma.',
          '[Construye un asistente de voz totalmente offline en 2026: Whisper + LLM + Piper](/es/power-local-llm/build-local-voice-assistant-2026) — una guía desde cero para quienes quieran elegir su propio stack STT/LLM/TTS.',
          '[Comparativa de Whisper STT local 2026](/es/power-local-llm/local-whisper-stt-comparison) — una mirada más de cerca a la capa de speech-to-text usada en pipelines como este.',
          '[TTS local y clonación de voz 2026: Piper vs Coqui vs XTTS v2](/es/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — comparación de opciones de text-to-speech más allá de Kokoro.',
          '[Guía de LLM local en Apple Silicon 2026](/es/local-llms/apple-silicon-local-llm-guide-2026) — contexto sobre cómo ejecutar modelos locales vía el framework Metal GPU de Apple.',
          '[Configurar Ollama en Mac (Apple Silicon) 2026](/es/local-llms/ollama-on-mac-apple-silicon-setup-2026) — para quienes quieran ejecutar modelos locales en un Mac fuera de una app empaquetada como Jarvis.',
        ],
      },
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-04',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/jarvis-mac-review-hero-fr.webp',
    title: 'Jarvis (Mac): avis sur l\'IA vocale hors ligne pour macOS',
    seoTitle: 'Jarvis pour Mac: avis sur l\'IA vocale offline',
    intro: 'Jarvis (Mac) est un assistant vocal gratuit et open source (MIT) pour macOS, publié sur [GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant) par le développeur Reezxy, avec un site sur [jarvis-mac.lovable.app](https://jarvis-mac.lovable.app/). Il écoute avec Whisper, répond avec un modèle local Llama 3.2 3B et parle avec Kokoro. Cet avis s\'appuie sur le site, le README, le fichier de version et le code source ; PromptQuorum n\'a pas testé l\'application. Elle n\'a aucun lien avec J.A.R.V.I.S. de Marvel ni avec d\'autres produits nommés « Jarvis ».',
    metaDescription: 'Jarvis (Mac), avis : une app macOS indépendante avec Whisper STT, Llama 3.2 3B local et Kokoro TTS sur Apple Metal. Prérequis et public cible.',
    twitterDescription: 'Jarvis pour Mac, notre avis : assistant vocal gratuit et open source avec Whisper, Llama 3.2 3B et Kokoro. Installation, accès réseau, maintenance.',
    audience: 'Utilisateurs de macOS qui veulent décider s\'ils installent un assistant vocal local, gratuit et open source, et ce que son installation et sa maintenance impliquent.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Jarvis Mac review',
    targetKeywords: [
      'jarvis mac avis',
      'jarvis pour mac',
      'assistant vocal offline mac',
      'llama 3.2 3b mac metal',
      'whisper kokoro tts mac',
      'ia vocale privée macos',
      'jarvis ia assistant vocal mac',
      'app ia offline macos',
    ],
    current_models_mentioned: ['Llama 3.2 3B', 'Whisper', 'Kokoro'],
    current_hardware_mentioned: ['Apple Silicon Mac', 'macOS 13'],
    leadAnswerBlock: '**Attention : le projet Jarvis n\'a plus été mis à jour depuis le 27 août 2026 et n\'est peut-être plus maintenu. Vérifiez qu\'il s\'installe et fonctionne avant de vous y fier.** **Jarvis (Mac) est un assistant vocal gratuit sous licence MIT pour macOS 13 ou plus récent, qui exécute sur votre ordinateur la reconnaissance vocale Whisper, un modèle local Llama 3.2 3B et la synthèse vocale Kokoro.** La dernière mise à jour du projet date du 27 août 2026 ; la dernière version, v1.0.0, du 7 avril 2026. La première installation demande Python 3 et internet, et certaines fonctions comme la météo utilisent encore le réseau ensuite.',
    quickAnswerTop: {
      fr: {
        question: 'Faut-il utiliser Jarvis (Mac) pour piloter son Mac à la voix hors ligne ?',
        answer: 'Essayez-le si vous voulez un assistant vocal local, gratuit et open source pour Mac et qu\'une installation avec des paquets Python ne vous gêne pas. Passez votre chemin s\'il vous faut un produit maintenu avec assistance, un installateur entièrement autonome, ou Windows ou Linux.',
        bullets: [
          'Gratuit et open source sous licence MIT.',
          'Whisper, Llama 3.2 3B et Kokoro tournent sur le Mac ; le modèle utilise Apple Metal.',
          'Le premier lancement demande Python 3 et internet pour les paquets et modèles.',
          'La météo et le point du matin contactent des services en ligne.',
          'Dernière mise à jour du projet : 27 août 2026.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      {
        label: 'Réponse rapide',
        anchor: 'quick-answer',
      },
      {
        label: 'Ce qu\'est Jarvis (Mac)',
        anchor: 'what-is-jarvis-mac',
      },
      {
        label: 'Comment fonctionne Jarvis (Mac)',
        anchor: 'how-jarvis-works',
      },
      {
        label: 'Installer Jarvis sur un Mac',
        anchor: 'how-to-install',
      },
      {
        label: 'État du projet et maintenance',
        anchor: 'indie-project-note',
      },
      {
        label: 'Plateforme et prérequis',
        anchor: 'platform-requirements',
      },
      {
        label: 'Pour qui Jarvis (Mac) est adapté',
        anchor: 'who-should-use',
      },
      {
        label: 'Pour qui Jarvis (Mac) n\'est pas adapté',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Jarvis (Mac) face aux alternatives',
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
        label: 'Lecture complémentaire',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Points clés',
        isTldr: true,
        items: [
          'Jarvis (Mac) est un assistant vocal pour macOS, gratuit et open source, du développeur Reezxy.',
          'Il associe Whisper, un modèle local Llama 3.2 3B et la voix Kokoro.',
          'Dernière version v1.0.0 (7 avril 2026) ; dernière mise à jour du projet le 27 août 2026.',
          'Le premier lancement demande Python 3 et internet ; la conversation se déroule ensuite sur votre Mac.',
          'La météo et le point de 8 h passent par des services en ligne.',
          'PromptQuorum n\'a pas testé Jarvis ; ni vitesse ni précision ne sont mesurées ici.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Le projet Jarvis n\'a plus été mis à jour depuis le 27 août 2026 et n\'est peut-être plus maintenu. Vérifiez qu\'il s\'installe et fonctionne avant de vous y fier.',
          },
        ],
      },
      whatIsJarvisMac: {
        id: 'what-is-jarvis-mac',
        title: 'Ce qu\'est Jarvis (Mac)',
        content: [
          '**Jarvis (Mac) est un assistant vocal open source composé d\'une boucle vocale en Python et d\'une fenêtre macOS native.** L\'application affiche une sphère animée et lance le backend Python pour vous.',
          'Le code est sur [GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant) sous licence MIT. Le site [jarvis-mac.lovable.app](https://jarvis-mac.lovable.app/) est hébergé chez Lovable, un créateur de sites et d\'applications ; cela ne signifie pas que l\'assistant a été conçu avec lui.',
          'De nombreux produits sans lien s\'appellent « Jarvis », dont l\'assistant open source [isair/jarvis](https://github.com/isair/jarvis). Cette page traite uniquement du projet de Reezxy.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Jarvis (Mac) est un assistant vocal open source pour macOS qui associe la reconnaissance Whisper à un modèle local Llama 3.2 3B et à la voix Kokoro.',
          },
          {
            type: 'plain-terms',
            text: 'Vous parlez à votre Mac et il répond à voix haute ; la reconnaissance vocale et le modèle de langage tournent sur le Mac, pas sur un serveur cloud.',
          },
        ],
      },
      howJarvisWorks: {
        id: 'how-jarvis-works',
        title: 'Comment fonctionne Jarvis (Mac)',
        content: ['**Jarvis (Mac) enchaîne trois modèles locaux : il écoute, réfléchit et parle sur votre Mac.**'],
        items: [
          '**Voix vers texte :** Whisper via faster-whisper, par défaut avec le modèle small et en anglais.',
          '**Modèle de langage :** Llama 3.2 3B Instruct (Q4_K_M) via llama-cpp-python sur le GPU Apple Metal. Le nom du modèle figure dans `config.json` : la version source peut charger un autre modèle GGUF.',
          '**Texte vers voix :** Kokoro, avec la voix `am_fenrir` par défaut. Le site annonce l\'anglais et l\'allemand.',
          '**Commandes Mac :** ouvrir et quitter des apps, volume, captures, minuteurs, itinéraires dans Plans et réécriture du presse-papiers via AppleScript et les outils système.',
          '**Extras :** mémoire locale des informations confiées, rappels du calendrier, météo et point du matin.',
        ],
        note: 'Accès réseau : selon le code, les demandes météo contactent ip-api.com (position approximative, en HTTP non chiffré) et open-meteo.com. Le point de 8 h fait de même si l\'application est ouverte. Ne la considérez pas comme entièrement hors ligne.',
      },
      install: {
        id: 'how-to-install',
        title: 'Installer Jarvis sur un Mac',
        content: [
          '**Le téléchargement est un petit fichier d\'application qui installe paquets Python et modèles au premier lancement.** Le bouton de téléchargement du site visait un fichier qui renvoyait une erreur ; passez par la page de version GitHub.',
        ],
        numberedItems: [
          'Téléchargez [Jarvis.dmg](https://github.com/Reezxy/Jarvis---Local-Voice-assistant/releases/tag/v1.0.0) depuis la version v1.0.0, ouvrez-le et placez Jarvis dans Applications.',
          'Vérifiez que Python 3 est installé ; sinon l\'application demande Python 3.11 ou plus récent.',
          'Ouvrez Jarvis et autorisez le micro quand macOS le demande.',
          'Restez en ligne pendant l\'installation des paquets Python (2 à 5 minutes selon l\'application) et le téléchargement des fichiers Llama, Whisper et Kokoro.',
          'Parlez-lui ; après un silence, vous pouvez aussi dire « Hey Jarvis ».',
        ],
        note: 'Le code sur [GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant) est plus récent que la version v1.0.0 : l\'interruption pendant qu\'il parle (barge-in) et le détecteur de mot d\'activation openWakeWord sont dans le code, pas dans le fichier publié. Pour en profiter, lancez le projet depuis le code comme l\'explique le README.',
      },
      indieProjectNote: {
        id: 'indie-project-note',
        title: 'État du projet et maintenance',
        content: [
          '**Jarvis est un petit projet open source, pas un produit commercial, et il est à l\'arrêt depuis le 27 août 2026.**',
        ],
        items: [
          '**Versions :** une seule, v1.0.0, publiée le 7 avril 2026.',
          '**Dernière mise à jour :** les commits du 27 août 2026 ont ajouté le barge-in, un nouveau détecteur d\'activation et des correctifs, sans nouvelle version.',
          '**Assistance :** aucun canal publié ni engagement ; les problèmes se signalent sur GitHub.',
        ],
      },
      platformRequirements: {
        id: 'platform-requirements',
        title: 'Plateforme et prérequis',
        itemHeadings: true,
        columns: ['Prérequis', 'Ce que cela implique'],
        rows: [
          {
            'Prérequis': 'macOS 13 ou plus récent',
            'Ce que cela implique': 'Ventura ou ultérieur est requis.',
          },
          {
            'Prérequis': 'Apple Silicon recommandé',
            'Ce que cela implique': 'Le développeur conseille une puce M pour le modèle local.',
          },
          {
            'Prérequis': 'Python 3',
            'Ce que cela implique': 'Nécessaire au premier lancement pour l\'environnement.',
          },
          {
            'Prérequis': 'Internet pour installer',
            'Ce que cela implique': 'Paquets et modèles téléchargés une fois ; prévoyez quelques Go libres.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui Jarvis (Mac) est adapté',
        items: [
          '**Utilisateurs de Mac qui veulent essayer gratuitement la commande vocale locale.** Ni compte ni clé API pour la conversation.',
          '**Personnes à l\'aise avec Python.** La version source plus récente passe par le terminal.',
          '**Bidouilleurs.** Le code MIT permet de changer modèle, voix et commandes.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Pour qui Jarvis (Mac) n\'est pas adapté',
        items: [
          '**Utilisateurs de Windows ou Linux.** Regardez [Loci](/fr/power-local-llm/loci-ai-review-offline-local-ai) ou construisez votre chaîne.',
          '**Qui a besoin d\'un produit maintenu avec assistance.** Aucune mise à jour depuis le 27 août 2026.',
          '**Qui exige un fonctionnement strictement hors ligne.** Vérifiez ou retirez d\'abord la météo et le point du matin.',
          '**Qui attend un raisonnement poussé.** Llama 3.2 3B est un petit modèle.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Jarvis (Mac) face aux alternatives',
        itemHeadings: true,
        columns: ['Option', 'Idéal pour', 'Plateforme', 'Différence clé'],
        rows: [
          {
            Option: 'Jarvis (Mac)',
            'Idéal pour': 'Commande vocale locale gratuite sur Mac',
            Plateforme: 'macOS 13+',
            'Différence clé': 'Whisper, Llama 3.2 3B, Kokoro ; MIT',
          },
          {
            Option: 'isair/jarvis',
            'Idéal pour': 'Un assistant open source multiplateforme',
            Plateforme: 'macOS, Windows, Linux',
            'Différence clé': 'Projet distinct ; Ollama ou serveur compatible',
          },
          {
            Option: '[Loci](/fr/power-local-llm/loci-ai-review-offline-local-ai)',
            'Idéal pour': 'Chat privé local sur mobile et ordinateur',
            Plateforme: 'iPhone, iPad, Android, Mac, Windows',
            'Différence clé': 'App de chat, peu centrée sur la voix',
          },
          {
            Option: '[Chaîne maison](/fr/power-local-llm/build-local-voice-assistant-2026)',
            'Idéal pour': 'Contrôle total des modèles et du code',
            Plateforme: 'Selon votre choix',
            'Différence clé': 'Plus d\'installation',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Jarvis (Mac) a-t-il un lien avec J.A.R.V.I.S. de Marvel, Apple ou Alexa ?',
            a: 'Non. C\'est un projet open source indépendant du développeur Reezxy. Nous n\'avons trouvé aucun lien avec Marvel, Apple ou Amazon.',
          },
          {
            q: 'Quels modèles utilise Jarvis (Mac) ?',
            a: 'Whisper pour la reconnaissance vocale, Llama 3.2 3B Instruct pour les réponses et Kokoro pour la voix. Les trois tournent sur le Mac.',
          },
          {
            q: 'Jarvis (Mac) fonctionne-t-il hors ligne ?',
            a: 'La conversation fonctionne hors ligne une fois paquets et modèles installés. La météo et le point du matin demandent internet.',
          },
          {
            q: 'Faut-il une clé API ?',
            a: 'Non. Le modèle de langage est local, aucun compte d\'IA cloud n\'est nécessaire.',
          },
          {
            q: 'Jarvis fonctionne-t-il sur un MacBook ?',
            a: 'Oui, avec macOS 13 ou plus récent. Le développeur recommande Apple Silicon, par exemple un MacBook Air ou Pro à puce M. PromptQuorum ne l\'a testé sur aucun MacBook.',
          },
          {
            q: 'Qui développe Jarvis (Mac) ?',
            a: 'Le compte GitHub Reezxy publie le projet. Le dépôt ne nomme aucune entreprise.',
          },
          {
            q: 'Combien coûte Jarvis (Mac) ?',
            a: 'Il est gratuit et open source sous licence MIT.',
          },
          {
            q: 'Jarvis (Mac) peut-il remplacer Siri ?',
            a: 'En partie seulement. Il exécute quelques commandes Mac et du chat local, mais un modèle 3B est plus faible que les grands assistants cloud et n\'a pas de recherche web intégrée.',
          },
          {
            q: 'Quelle différence avec Loci ou une solution maison ?',
            a: 'Jarvis est un assistant vocal prêt à l\'emploi pour Mac. [Loci](/fr/power-local-llm/loci-ai-review-offline-local-ai) est une app de chat pour plus de plateformes, et une [chaîne maison](/fr/power-local-llm/build-local-voice-assistant-2026) offre un contrôle total avec plus d\'efforts.',
          },
          {
            q: 'Comment télécharger et installer Jarvis pour Mac ?',
            a: 'Récupérez Jarvis.dmg dans la version v1.0.0 sur [GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant), placez l\'app dans Applications, installez Python 3 et restez en ligne au premier lancement.',
          },
          {
            q: 'Jarvis est-il encore maintenu ?',
            a: 'La dernière mise à jour date du 27 août 2026 et l\'unique version du 7 avril 2026. Considérez-le comme possiblement abandonné.',
          },
          {
            q: 'Logiciel Jarvis : quel avis ?',
            a: 'PromptQuorum ne l\'a pas testé et ne peut juger ni sa vitesse ni sa précision. Sur le papier, c\'est un assistant local gratuit et consultable, avec une installation de niveau développeur et sans nouveauté récente.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Jarvis (Mac) est une option pour les utilisateurs de Mac qui veulent un assistant vocal gratuit et open source, avec reconnaissance et modèle locaux, et qui acceptent une installation basée sur Python. Ses principaux défauts : aucune mise à jour depuis le 27 août 2026, un fichier publié plus ancien que le code, et certaines fonctions qui passent par internet. Consultez la page [GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant) avant d\'installer.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Jarvis sur GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant) : README, code, licence, historique.',
          '[Version v1.0.0](https://github.com/Reezxy/Jarvis---Local-Voice-assistant/releases/tag/v1.0.0) : date et fichier de l\'app.',
          '[Site de Jarvis](https://jarvis-mac.lovable.app/) : fonctions, prérequis, prix.',
          '[isair/jarvis](https://github.com/isair/jarvis) : le projet multiplateforme distinct du comparatif.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecture complémentaire',
        items: [
          '[Avis Loci AI : IA hors ligne pour iPhone, Android, iPad, Mac et Windows](/fr/power-local-llm/loci-ai-review-offline-local-ai) — une comparaison d\'apps d\'IA locale multiplateformes.',
          '[Construire un assistant vocal entièrement hors ligne en 2026 : Whisper + LLM + Piper](/fr/power-local-llm/build-local-voice-assistant-2026) — un guide de A à Z pour choisir sa propre pile STT/LLM/TTS.',
          '[Comparatif Whisper STT local 2026](/fr/power-local-llm/local-whisper-stt-comparison) — un examen approfondi de la couche de transcription utilisée dans des pipelines comme celui-ci.',
          '[TTS local et clonage vocal 2026 : Piper vs Coqui vs XTTS v2](/fr/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — comparaison d\'options de synthèse vocale au-delà de Kokoro.',
          '[Guide des LLM locaux sur Apple Silicon 2026](/fr/local-llms/apple-silicon-local-llm-guide-2026) — contexte sur l\'exécution de modèles locaux via le framework GPU Metal d\'Apple.',
          '[Configurer Ollama sur Mac (Apple Silicon) 2026](/fr/local-llms/ollama-on-mac-apple-silicon-setup-2026) — pour exécuter des modèles locaux sur un Mac en dehors d\'une app packagée comme Jarvis.',
        ],
      },
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-04',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/jarvis-mac-review-hero-ja.webp',
    title: 'Jarvis（Mac）レビュー：macOS向けオフライン音声AI',
    seoTitle: 'Jarvis for Mac レビュー：オフライン音声AI',
    intro: 'Jarvis（Mac）は、開発者Reezxyが[GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant)で公開しているmacOS向けの無料オープンソース（MIT）音声アシスタントで、サイトは[jarvis-mac.lovable.app](https://jarvis-mac.lovable.app/)です。Whisperで聞き取り、ローカルのLlama 3.2 3Bで応答し、Kokoroで読み上げます。本レビューはサイト、README、リリースファイル、ソースコードに基づいており、PromptQuorumはこのアプリをテストしていません。MarvelのJ.A.R.V.I.S.や他の「Jarvis」という名の製品とは無関係です。',
    metaDescription: 'Jarvis（Mac）レビュー：Whisper STT、ローカルLlama 3.2 3B、Kokoro TTSをApple Metal上で動かす独立系macOSアプリ。要件と向いているユーザーを解説。',
    twitterDescription: 'Jarvis（Mac）レビュー：Whisper、Llama 3.2 3B、Kokoroを使うmacOS向け無料オープンソース音声アシスタント。導入手順、通信、保守状況。',
    audience: '無料のオープンソースのローカル音声アシスタントを導入するか判断したいmacOSユーザー。導入の手間と保守状況の影響を知りたい人。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Jarvis Mac review',
    targetKeywords: [
      'jarvis mac レビュー',
      'jarvis for mac',
      'オフライン音声アシスタント mac',
      'llama 3.2 3b mac metal',
      'whisper kokoro tts mac',
      'プライベート音声ai macos',
      'jarvis ai 音声アシスタント mac',
      'オフラインaiアプリ macos',
    ],
    current_models_mentioned: ['Llama 3.2 3B', 'Whisper', 'Kokoro'],
    current_hardware_mentioned: ['Apple Silicon Mac', 'macOS 13'],
    leadAnswerBlock: '**警告：Jarvisのプロジェクトは2026年8月27日以降更新がなく、メンテナンスが止まっている可能性があります。利用する前に、インストールと動作を確認してください。** **Jarvis（Mac）は、macOS 13以降向けのMITライセンスの無料音声アシスタントで、Whisperの音声認識、ローカルのLlama 3.2 3Bモデル、Kokoroの音声合成を手元のコンピューターで実行します。**プロジェクトの最終更新は2026年8月27日、最新リリースv1.0.0は2026年4月7日です。初回導入にはPython 3とインターネット接続が必要で、天気などの一部機能はその後もネットワークを使います。',
    quickAnswerTop: {
      ja: {
        question: 'Macのオフライン音声操作にJarvis（Mac）を使うべきですか。',
        answer: 'Mac向けの無料オープンソースのローカル音声アシスタントが欲しく、Pythonパッケージの導入が苦にならなければ試す価値があります。サポート付きで保守されている製品、完全に自己完結するインストーラー、WindowsやLinux版が必要な場合は向きません。',
        bullets: [
          'MITライセンスで無料・オープンソース。',
          'Whisper、Llama 3.2 3B、KokoroはMac上で動作し、モデルはApple Metalを使用。',
          '初回起動にはPython 3と、パッケージとモデル取得の通信が必要。',
          '天気と朝の要約はオンラインサービスに接続。',
          'プロジェクトの最終更新：2026年8月27日。',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      {
        label: 'クイックアンサー',
        anchor: 'quick-answer',
      },
      {
        label: 'Jarvis（Mac）とは',
        anchor: 'what-is-jarvis-mac',
      },
      {
        label: 'Jarvis（Mac）の仕組み',
        anchor: 'how-jarvis-works',
      },
      {
        label: 'MacへのJarvisのインストール方法',
        anchor: 'how-to-install',
      },
      {
        label: 'プロジェクトの状況と保守',
        anchor: 'indie-project-note',
      },
      {
        label: 'プラットフォームと要件',
        anchor: 'platform-requirements',
      },
      {
        label: 'Jarvis（Mac）が向いている人',
        anchor: 'who-should-use',
      },
      {
        label: 'Jarvis（Mac）が向いていない人',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Jarvis（Mac）と代替案の比較',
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
        label: '出典',
        anchor: 'sources',
      },
      {
        label: '関連記事',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: '重要ポイント',
        isTldr: true,
        items: [
          'Jarvis（Mac）は開発者Reezxyによる、macOS向け無料オープンソース音声アシスタントです。',
          'Whisper、ローカルのLlama 3.2 3B、Kokoroの読み上げを組み合わせています。',
          '最新リリースはv1.0.0（2026年4月7日）、プロジェクトの最終更新は2026年8月27日です。',
          '初回起動にはPython 3と通信が必要で、その後の会話はMac内で処理されます。',
          '天気の問い合わせと8時の朝の要約はオンラインサービスに送られます。',
          'PromptQuorumはJarvisをテストしておらず、速度や精度は測定していません。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Jarvisのプロジェクトは2026年8月27日以降更新がなく、メンテナンスが止まっている可能性があります。利用する前に、インストールと動作を確認してください。',
          },
        ],
      },
      whatIsJarvisMac: {
        id: 'what-is-jarvis-mac',
        title: 'Jarvis（Mac）とは',
        content: [
          '**Jarvis（Mac）は、Pythonの音声ループとネイティブのmacOSウィンドウからなるオープンソース音声アシスタントです。**アプリはアニメーションする球体を表示し、Pythonのバックエンドを起動します。',
          'ソースコードはMITライセンスで[GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant)にあります。サイト[jarvis-mac.lovable.app](https://jarvis-mac.lovable.app/)はWeb・アプリ作成サービスLovableでホストされていますが、アシスタント自体がそれで作られたという意味ではありません。',
          '「Jarvis」という名の無関係な製品は多数あり、オープンソースの[isair/jarvis](https://github.com/isair/jarvis)もその一つです。このページはReezxyのプロジェクトのみを扱います。',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Jarvis（Mac）は、Whisperの音声認識、ローカルのLlama 3.2 3B、Kokoroの読み上げを組み合わせたmacOS向けオープンソース音声アシスタントです。',
          },
          {
            type: 'plain-terms',
            text: 'Macに話しかけると声で返事があり、音声認識と言語モデルはクラウドではなくMac上で動きます。',
          },
        ],
      },
      howJarvisWorks: {
        id: 'how-jarvis-works',
        title: 'Jarvis（Mac）の仕組み',
        content: ['**Jarvis（Mac）は3つのローカルモデルをつなぎ、聞く・考える・話すをMac上で行います。**'],
        items: [
          '**音声認識：**faster-whisper経由のWhisper。既定はsmallモデルと英語です。',
          '**言語モデル：**Llama 3.2 3B Instruct（Q4_K_M）をllama-cpp-pythonでApple MetalのGPU上で実行します。モデル名は`config.json`で指定するため、ソース版では別のGGUFモデルも読み込めます。',
          '**音声合成：**Kokoro。既定の声は`am_fenrir`です。サイトは英語とドイツ語を挙げています。',
          '**Mac操作：**アプリの起動と終了、音量、スクリーンショット、タイマー、マップの経路、クリップボードの書き換えをAppleScriptなどで行います。',
          '**追加機能：**伝えた内容を覚えるローカル記憶、カレンダーの通知、天気、朝の要約。',
        ],
        note: '通信について：ソースコードによると、天気の問い合わせはip-api.com（おおよその位置取得、暗号化されないHTTP）とopen-meteo.comに接続します。8時の朝の要約もアプリ起動中は同様です。完全なオフライン動作とは考えないでください。',
      },
      install: {
        id: 'how-to-install',
        title: 'MacへのJarvisのインストール方法',
        content: [
          '**ダウンロードするのは小さなアプリファイルで、初回起動時にPythonパッケージとモデルを準備します。**サイトのダウンロードボタンはエラーになるファイル名を指していたため、GitHubのリリースページから取得してください。',
        ],
        numberedItems: [
          'v1.0.0リリースから[Jarvis.dmg](https://github.com/Reezxy/Jarvis---Local-Voice-assistant/releases/tag/v1.0.0)をダウンロードして開き、Jarvisをアプリケーションフォルダに移します。',
          'Python 3が入っているか確認します。見つからない場合、アプリはPython 3.11以降を求めます。',
          'Jarvisを開き、macOSの確認でマイクへのアクセスを許可します。',
          'Pythonパッケージの導入（アプリの表示では2〜5分）とLlama、Whisper、Kokoroのファイル取得が終わるまで接続を保ちます。',
          '話しかけます。しばらく無音が続いた後は「Hey Jarvis」でも呼び出せます。',
        ],
        note: '[GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant)のソースコードはv1.0.0より新しく、読み上げ中の割り込み（バージイン）と軽量な起動ワード検出openWakeWordはソースにのみあり、リリースファイルには含まれません。使うにはREADMEに沿ってソースから実行します。',
      },
      indieProjectNote: {
        id: 'indie-project-note',
        title: 'プロジェクトの状況と保守',
        content: ['**Jarvisは商用製品ではない小規模なオープンソースプロジェクトで、2026年8月27日以降動きがありません。**'],
        items: [
          '**リリース：**2026年4月7日公開のv1.0.0のみです。',
          '**最終更新：**2026年8月27日のコミットでバージイン、新しい起動ワード検出、修正が追加されましたが、新リリースはありません。',
          '**サポート：**公開された窓口や保証はなく、問題はGitHubで報告します。',
        ],
      },
      platformRequirements: {
        id: 'platform-requirements',
        title: 'プラットフォームと要件',
        itemHeadings: true,
        columns: ['要件', 'あなたへの影響'],
        rows: [
          {
            '要件': 'macOS 13以降',
            'あなたへの影響': 'Ventura以降が必要です。',
          },
          {
            '要件': 'Apple Silicon推奨',
            'あなたへの影響': '開発者はローカルモデルにMシリーズを推奨しています。',
          },
          {
            '要件': 'Python 3',
            'あなたへの影響': '初回起動時に実行環境の作成で必要です。',
          },
          {
            '要件': '導入時の通信',
            'あなたへの影響': 'パッケージとモデルは一度取得します。数GBの空きがあると安心です。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Jarvis（Mac）が向いている人',
        items: [
          '**無料でローカル音声操作を試したいMacユーザー。**会話にアカウントやAPIキーは不要です。',
          '**Pythonに抵抗がない人。**新しいソース版はターミナルが必要です。',
          '**改造を楽しみたい人。**MITのコードでモデル、声、コマンドを変更できます。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Jarvis（Mac）が向いていない人',
        items: [
          '**WindowsやLinuxのユーザー。**[Loci](/ja/power-local-llm/loci-ai-review-offline-local-ai)を検討するか、独自のパイプラインを組んでください。',
          '**保守とサポートが必要な人。**2026年8月27日以降更新がありません。',
          '**厳密なオフライン動作が必要な人。**先に天気と朝の要約の機能を確認または削除してください。',
          '**高度な推論が必要な人。**Llama 3.2 3Bは小型モデルです。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Jarvis（Mac）と代替案の比較',
        itemHeadings: true,
        columns: ['選択肢', '向いている用途', 'プラットフォーム', '主な違い'],
        rows: [
          {
            '選択肢': 'Jarvis（Mac）',
            '向いている用途': 'Macで無料のローカル音声操作',
            'プラットフォーム': 'macOS 13+',
            '主な違い': 'Whisper、Llama 3.2 3B、Kokoro、MIT',
          },
          {
            '選択肢': 'isair/jarvis',
            '向いている用途': '複数OS対応のオープンソース助手',
            'プラットフォーム': 'macOS、Windows、Linux',
            '主な違い': '別プロジェクト。Ollamaや互換サーバーを利用',
          },
          {
            '選択肢': '[Loci](/ja/power-local-llm/loci-ai-review-offline-local-ai)',
            '向いている用途': 'スマホとPCでの非公開ローカルチャット',
            'プラットフォーム': 'iPhone、iPad、Android、Mac、Windows',
            '主な違い': 'チャット中心で音声操作が主ではない',
          },
          {
            '選択肢': '[自作パイプライン](/ja/power-local-llm/build-local-voice-assistant-2026)',
            '向いている用途': 'モデルとコードを完全に管理',
            'プラットフォーム': '自分で決める',
            '主な違い': '構築の手間が大きい',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Jarvis（Mac）はMarvelのJ.A.R.V.I.S.、Apple、Alexaと関係がありますか。',
            a: 'ありません。開発者Reezxyの独立したオープンソースプロジェクトで、Marvel、Apple、Amazonとの関係は確認できませんでした。',
          },
          {
            q: 'Jarvis（Mac）はどのモデルを使いますか。',
            a: '音声認識にWhisper、応答にLlama 3.2 3B Instruct、読み上げにKokoroを使い、3つともMac上で動きます。',
          },
          {
            q: 'Jarvis（Mac）はオフラインで使えますか。',
            a: 'パッケージとモデルの導入後、音声会話はオフラインで動きます。天気と朝の要約には通信が必要です。',
          },
          {
            q: 'APIキーは必要ですか。',
            a: '不要です。言語モデルはローカルで動くため、クラウドAIのアカウントは要りません。',
          },
          {
            q: 'MacBookでJarvisは動きますか。',
            a: 'macOS 13以降なら動作要件を満たします。開発者はMシリーズのMacBook AirやProなどApple Siliconを推奨しています。PromptQuorumはMacBookでテストしていません。',
          },
          {
            q: 'Jarvis（Mac）の開発者は誰ですか。',
            a: 'GitHubアカウントのReezxyが公開しています。リポジトリに会社名の記載はありません。',
          },
          {
            q: 'Jarvis（Mac）はいくらですか。',
            a: '無料で、MITライセンスのオープンソースです。',
          },
          {
            q: 'Jarvis（Mac）はSiriの代わりになりますか。',
            a: '一部のみです。Macの操作とローカル会話はできますが、3Bモデルは大型のクラウドアシスタントより弱く、Web検索も内蔵していません。',
          },
          {
            q: 'Lociや自作との違いは何ですか。',
            a: 'Jarvisは完成済みのMac向け音声アシスタントです。[Loci](/ja/power-local-llm/loci-ai-review-offline-local-ai)は対応OSが多いチャットアプリで、[自作パイプライン](/ja/power-local-llm/build-local-voice-assistant-2026)は手間の代わりに自由度が高くなります。',
          },
          {
            q: 'MacでJarvisをダウンロードしてインストールするには。',
            a: '[GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant)のv1.0.0リリースからJarvis.dmgを取得し、アプリケーションフォルダに移し、Python 3を用意して初回起動はオンラインで行います。',
          },
          {
            q: 'Jarvisは今もメンテナンスされていますか。',
            a: '最終更新は2026年8月27日、唯一のリリースは2026年4月7日です。保守が止まっている可能性があると考えてください。',
          },
          {
            q: 'Jarvis for Macは使えるアプリですか。',
            a: 'PromptQuorumはテストしておらず、速度や精度は評価できません。仕様上は、コードを確認できる無料のローカルアシスタントですが、導入は開発者向けで最近の更新がありません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Jarvis（Mac）は、ローカル音声認識とローカル言語モデルを持つ無料オープンソース音声アシスタントを求め、Pythonを使う導入を受け入れられるMacユーザー向けの選択肢です。主な弱点は、2026年8月27日以降更新がないこと、リリースファイルがソースより古いこと、一部機能が通信を使うことです。導入前に[GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant)のページを確認してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[GitHubのJarvis](https://github.com/Reezxy/Jarvis---Local-Voice-assistant)：README、ソースコード、ライセンス、履歴。',
          '[リリースv1.0.0](https://github.com/Reezxy/Jarvis---Local-Voice-assistant/releases/tag/v1.0.0)：公開日とアプリファイル。',
          '[Jarvisのサイト](https://jarvis-mac.lovable.app/)：機能、要件、価格。',
          '[isair/jarvis](https://github.com/isair/jarvis)：比較表の別の複数OS対応プロジェクト。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Loci AIレビュー：iPhone、Android、iPad、Mac、Windows向けオフラインAI](/ja/power-local-llm/loci-ai-review-offline-local-ai) — クロスプラットフォームのオンデバイスAIアプリの比較。',
          '[2026年版 完全オフライン音声アシスタントの構築：Whisper + LLM + Piper](/ja/power-local-llm/build-local-voice-assistant-2026) — 自分でSTT/LLM/TTSスタックを選びたい読者向けのゼロからのガイド。',
          '[2026年版 ローカルWhisper STT比較](/ja/power-local-llm/local-whisper-stt-comparison) — このようなパイプラインで使われる音声認識レイヤーを詳しく解説。',
          '[2026年版 ローカルTTSと音声クローニング：Piper vs Coqui vs XTTS v2](/ja/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — Kokoro以外の音声合成の選択肢を比較。',
          '[2026年版 Apple Silicon ローカルLLMガイド](/ja/local-llms/apple-silicon-local-llm-guide-2026) — Apple社のMetal GPUフレームワーク経由でローカルモデルを実行する背景知識。',
          '[2026年版 Mac（Apple Silicon）でのOllamaセットアップ](/ja/local-llms/ollama-on-mac-apple-silicon-setup-2026) — Jarvisのようなパッケージ化されたアプリを使わずにMac上でローカルモデルを実行したい読者向け。',
        ],
      },
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-04',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/jarvis-mac-review-hero-zh.webp',
    title: 'Jarvis（Mac）评测：macOS离线语音AI',
    seoTitle: 'Jarvis for Mac 评测：离线语音AI应用',
    intro: 'Jarvis（Mac）是开发者 Reezxy 在[GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant)发布的一款免费开源（MIT）macOS 语音助手，官网为[jarvis-mac.lovable.app](https://jarvis-mac.lovable.app/)。它用 Whisper 听取语音，用本地 Llama 3.2 3B 模型回答，用 Kokoro 朗读。本评测依据官网、README、发布文件和源代码，PromptQuorum 未测试过该应用。它与漫威的 J.A.R.V.I.S. 及其他名为“Jarvis”的产品无关。',
    metaDescription: 'Jarvis（Mac）评测：一款独立开发的macOS应用，在Apple Metal上运行Whisper STT、本地Llama 3.2 3B和Kokoro TTS。使用要求及适用人群。',
    twitterDescription: 'Jarvis（Mac）评测：基于 Whisper、Llama 3.2 3B 和 Kokoro 的免费开源 macOS 语音助手。安装、联网行为与维护状态。',
    audience: '想决定是否安装一款免费开源本地语音助手，并了解安装步骤和维护状态影响的 macOS 用户。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Jarvis Mac review',
    targetKeywords: [
      'jarvis mac 评测',
      'jarvis for mac',
      '离线语音助手 mac',
      'llama 3.2 3b mac metal',
      'whisper kokoro tts mac',
      '私密语音ai macos',
      'jarvis ai 语音助手 mac',
      '离线ai应用 macos',
    ],
    current_models_mentioned: ['Llama 3.2 3B', 'Whisper', 'Kokoro'],
    current_hardware_mentioned: ['Apple Silicon Mac', 'macOS 13'],
    leadAnswerBlock: '**警告：Jarvis 项目自2026年8月27日起没有任何更新，可能已停止维护。依赖它之前，请确认它仍能安装并正常运行。** **Jarvis（Mac）是一款采用 MIT 许可证的免费语音助手，适用于 macOS 13 或更高版本，在你自己的电脑上运行 Whisper 语音识别、本地 Llama 3.2 3B 模型和 Kokoro 语音合成。**项目最后一次更新是2026年8月27日，最新版本 v1.0.0 发布于2026年4月7日。首次安装需要 Python 3 和网络，天气等部分功能之后仍会联网。',
    quickAnswerTop: {
      zh: {
        question: '想在 Mac 上离线语音控制，应该用 Jarvis（Mac）吗？',
        answer: '如果你想要一款免费开源的 Mac 本地语音助手，且不介意安装 Python 软件包，可以试试。如果你需要有维护和支持的产品、完全自带依赖的安装包，或 Windows、Linux 版本，就不适合。',
        bullets: [
          'MIT 许可证，免费开源。',
          'Whisper、Llama 3.2 3B 和 Kokoro 在 Mac 上运行，模型使用 Apple Metal。',
          '首次启动需要 Python 3 和网络来安装软件包、下载模型。',
          '天气和晨间简报会连接在线服务。',
          '项目最后更新：2026年8月27日。',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      {
        label: '快速回答',
        anchor: 'quick-answer',
      },
      {
        label: 'Jarvis（Mac）是什么',
        anchor: 'what-is-jarvis-mac',
      },
      {
        label: 'Jarvis（Mac）如何运作',
        anchor: 'how-jarvis-works',
      },
      {
        label: '如何在 Mac 上安装 Jarvis',
        anchor: 'how-to-install',
      },
      {
        label: '项目状态与维护',
        anchor: 'indie-project-note',
      },
      {
        label: '平台与系统要求',
        anchor: 'platform-requirements',
      },
      {
        label: '谁适合使用Jarvis（Mac）',
        anchor: 'who-should-use',
      },
      {
        label: '谁不适合使用Jarvis（Mac）',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Jarvis（Mac）与替代方案对比',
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
        id: 'key-takeaways',
        title: '核心要点',
        isTldr: true,
        items: [
          'Jarvis（Mac）是开发者 Reezxy 的免费开源 macOS 语音助手。',
          '它结合了 Whisper、本地 Llama 3.2 3B 模型和 Kokoro 语音。',
          '最新版本 v1.0.0（2026年4月7日）；项目最后更新于2026年8月27日。',
          '首次启动需要 Python 3 和网络，之后的语音对话在你的 Mac 上处理。',
          '天气查询和早上8点的晨间简报会发送到在线服务。',
          'PromptQuorum 未测试 Jarvis，速度和准确度未经测量。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Jarvis 项目自2026年8月27日起没有任何更新，可能已停止维护。依赖它之前，请确认它仍能安装并正常运行。',
          },
        ],
      },
      whatIsJarvisMac: {
        id: 'what-is-jarvis-mac',
        title: 'Jarvis（Mac）是什么',
        content: [
          '**Jarvis（Mac）是一款开源语音助手，由 Python 语音循环和原生 macOS 窗口组成。**应用显示一个动态光球，并替你启动 Python 后端。',
          '源代码以 MIT 许可证发布在[GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant)。官网[jarvis-mac.lovable.app](https://jarvis-mac.lovable.app/)托管在网站与应用搭建平台 Lovable 上，但这并不代表助手本身用它开发。',
          '许多无关产品都叫“Jarvis”，例如开源助手 [isair/jarvis](https://github.com/isair/jarvis)。本页只介绍 Reezxy 的项目。',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Jarvis（Mac）是一款开源 macOS 语音助手，把 Whisper 语音识别、本地 Llama 3.2 3B 模型和 Kokoro 语音结合在一起。',
          },
          {
            type: 'plain-terms',
            text: '你对 Mac 说话，它用声音回答；语音识别和语言模型运行在 Mac 本机，而不是云服务器上。',
          },
        ],
      },
      howJarvisWorks: {
        id: 'how-jarvis-works',
        title: 'Jarvis（Mac）如何运作',
        content: ['**Jarvis（Mac）串联三个本地模型：听、想、说都在你的 Mac 上完成。**'],
        items: [
          '**语音转文字：**通过 faster-whisper 运行 Whisper，默认使用 small 模型和英语。',
          '**语言模型：**Llama 3.2 3B Instruct（Q4_K_M），经 llama-cpp-python 使用 Apple Metal GPU。模型名写在 `config.json` 中，因此源码版可以加载其他 GGUF 模型。',
          '**文字转语音：**Kokoro，默认声音为 `am_fenrir`。官网列出英语和德语。',
          '**Mac 指令：**打开和退出应用、音量、截图、计时器、地图路线、改写剪贴板内容，通过 AppleScript 和系统工具完成。',
          '**附加功能：**记住你告诉它的信息（本地记忆）、日历提醒、天气和晨间简报。',
        ],
        note: '联网情况：源代码显示，天气查询会连接 ip-api.com（获取大致位置，使用未加密的 HTTP）和 open-meteo.com。应用运行时，早上8点的晨间简报也会如此。不要把它当作完全离线的应用。',
      },
      install: {
        id: 'how-to-install',
        title: '如何在 Mac 上安装 Jarvis',
        content: ['**下载的是一个小型应用文件，首次启动时安装 Python 软件包并下载模型。**官网下载按钮指向的文件名会返回错误，请从 GitHub 发布页下载。'],
        numberedItems: [
          '从 v1.0.0 版本下载[Jarvis.dmg](https://github.com/Reezxy/Jarvis---Local-Voice-assistant/releases/tag/v1.0.0)，打开后把 Jarvis 拖到“应用程序”。',
          '确认已安装 Python 3；如果找不到，应用会要求安装 Python 3.11 或更高版本。',
          '打开 Jarvis，在 macOS 询问时允许使用麦克风。',
          '保持联网，等待安装 Python 软件包（应用提示需2至5分钟）并下载 Llama、Whisper 和 Kokoro 文件。',
          '开始说话；静默一段时间后也可以说“Hey Jarvis”唤醒。',
        ],
        note: '[GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant)上的源代码比 v1.0.0 更新：说话中打断（barge-in）和更省资源的 openWakeWord 唤醒词检测只在源码中，不在发布文件里。要使用它们，请按 README 从源码运行。',
      },
      indieProjectNote: {
        id: 'indie-project-note',
        title: '项目状态与维护',
        content: ['**Jarvis 是一个小型开源项目而非商业产品，自2026年8月27日起没有动静。**'],
        items: [
          '**版本：**只有一个版本 v1.0.0，发布于2026年4月7日。',
          '**最后更新：**2026年8月27日的提交加入了打断功能、新的唤醒词检测和若干修复，但没有发布新版本。',
          '**支持：**没有公开的支持渠道或承诺，问题只能在 GitHub 提交。',
        ],
      },
      platformRequirements: {
        id: 'platform-requirements',
        title: '平台与系统要求',
        itemHeadings: true,
        columns: ['要求', '对你意味着什么'],
        rows: [
          {
            '要求': 'macOS 13 或更高',
            '对你意味着什么': '需要 Ventura 或更新版本。',
          },
          {
            '要求': '建议 Apple Silicon',
            '对你意味着什么': '开发者建议用 M 系列芯片运行本地模型。',
          },
          {
            '要求': 'Python 3',
            '对你意味着什么': '首次启动时创建运行环境需要。',
          },
          {
            '要求': '安装时需联网',
            '对你意味着什么': '软件包和模型下载一次，建议预留数 GB 空间。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '谁适合使用Jarvis（Mac）',
        items: [
          '**想免费尝试本地语音控制的 Mac 用户。**对话无需账号或 API 密钥。',
          '**熟悉 Python 的人。**较新的源码版需要使用终端。',
          '**喜欢折腾的人。**MIT 代码允许更换模型、声音和指令。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '谁不适合使用Jarvis（Mac）',
        items: [
          '**Windows 或 Linux 用户。**可看 [Loci](/zh/power-local-llm/loci-ai-review-offline-local-ai)，或自建流程。',
          '**需要有维护和支持产品的人。**项目自2026年8月27日起未更新。',
          '**要求严格离线的人。**请先检查或移除天气和简报功能。',
          '**需要强推理能力的人。**Llama 3.2 3B 是小模型。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Jarvis（Mac）与替代方案对比',
        itemHeadings: true,
        columns: ['选项', '适合场景', '平台', '主要区别'],
        rows: [
          {
            '选项': 'Jarvis（Mac）',
            '适合场景': '在 Mac 上免费本地语音控制',
            '平台': 'macOS 13+',
            '主要区别': 'Whisper、Llama 3.2 3B、Kokoro，MIT',
          },
          {
            '选项': 'isair/jarvis',
            '适合场景': '跨平台开源助手',
            '平台': 'macOS、Windows、Linux',
            '主要区别': '独立项目，使用 Ollama 或兼容服务器',
          },
          {
            '选项': '[Loci](/zh/power-local-llm/loci-ai-review-offline-local-ai)',
            '适合场景': '手机和电脑上的私密本地聊天',
            '平台': 'iPhone、iPad、Android、Mac、Windows',
            '主要区别': '以聊天为主，非语音控制',
          },
          {
            '选项': '[自建语音流程](/zh/power-local-llm/build-local-voice-assistant-2026)',
            '适合场景': '完全掌控模型与代码',
            '平台': '视你的实现而定',
            '主要区别': '搭建工作更多',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Jarvis（Mac）与漫威 J.A.R.V.I.S.、苹果或 Alexa 有关吗？',
            a: '没有。它是开发者 Reezxy 的独立开源项目，我们没有发现与漫威、苹果或亚马逊的任何关联。',
          },
          {
            q: 'Jarvis（Mac）使用哪些模型？',
            a: 'Whisper 做语音识别，Llama 3.2 3B Instruct 生成回答，Kokoro 朗读，三者都在 Mac 上运行。',
          },
          {
            q: 'Jarvis（Mac）能离线使用吗？',
            a: '软件包和模型安装完成后，语音对话可离线进行。天气和晨间简报需要网络。',
          },
          {
            q: '需要 API 密钥吗？',
            a: '不需要。语言模型在本地运行，无需云端 AI 账号。',
          },
          {
            q: 'Jarvis 能在 MacBook 上运行吗？',
            a: 'macOS 13 或更高即可满足要求。开发者建议使用 Apple Silicon，例如 M 系列 MacBook Air 或 Pro。PromptQuorum 未在任何 MacBook 上测试。',
          },
          {
            q: 'Jarvis（Mac）是谁开发的？',
            a: '由 GitHub 账号 Reezxy 发布，代码仓库未注明任何公司。',
          },
          {
            q: 'Jarvis（Mac）多少钱？',
            a: '免费，采用 MIT 许可证开源。',
          },
          {
            q: 'Jarvis（Mac）能取代 Siri 吗？',
            a: '只能部分取代。它能执行一些 Mac 指令和本地对话，但 3B 模型弱于大型云端助手，且没有内置网页搜索。',
          },
          {
            q: '它与 Loci 或自建方案有何不同？',
            a: 'Jarvis 是现成的 Mac 语音助手。[Loci](/zh/power-local-llm/loci-ai-review-offline-local-ai) 是支持更多平台的聊天应用，[自建流程](/zh/power-local-llm/build-local-voice-assistant-2026)掌控度更高但更费力。',
          },
          {
            q: '如何在 Mac 上下载安装 Jarvis？',
            a: '在[GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant)的 v1.0.0 版本下载 Jarvis.dmg，拖到“应用程序”，准备好 Python 3，首次启动时保持联网。',
          },
          {
            q: 'Jarvis 还在维护吗？',
            a: '最后更新是2026年8月27日，唯一的版本发布于2026年4月7日。请视为可能已停止维护。',
          },
          {
            q: 'Jarvis for Mac 好用吗？',
            a: 'PromptQuorum 没有测试过，无法评价速度和准确度。从资料看，它是代码公开的免费本地助手，但安装偏开发者向，且近期没有更新。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '如果你想要一款免费开源、语音识别和语言模型都在本地的语音助手，并能接受基于 Python 的安装，Jarvis（Mac）是一个选项。主要缺点是：自2026年8月27日起没有更新，发布文件旧于源代码，部分功能需要联网。安装前请查看[GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant)页面。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[GitHub 上的 Jarvis](https://github.com/Reezxy/Jarvis---Local-Voice-assistant)：README、源代码、许可证、提交记录。',
          '[版本 v1.0.0](https://github.com/Reezxy/Jarvis---Local-Voice-assistant/releases/tag/v1.0.0)：发布日期与应用文件。',
          '[Jarvis 官网](https://jarvis-mac.lovable.app/)：功能、要求与价格。',
          '[isair/jarvis](https://github.com/isair/jarvis)：对比表中的另一个跨平台项目。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Loci AI评测：面向iPhone、Android、iPad、Mac和Windows的离线AI](/zh/power-local-llm/loci-ai-review-offline-local-ai)——一款跨平台设备端AI应用的对比评测。',
          '[2026年搭建完全离线的语音助手：Whisper + LLM + Piper](/zh/power-local-llm/build-local-voice-assistant-2026)——面向想自行选择STT/LLM/TTS技术栈读者的从零开始指南。',
          '[2026年本地Whisper STT对比](/zh/power-local-llm/local-whisper-stt-comparison)——深入了解此类管线中使用的语音转文本层。',
          '[2026年本地TTS与语音克隆：Piper vs Coqui vs XTTS v2](/zh/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts)——Kokoro之外的文本转语音选项对比。',
          '[2026年Apple Silicon本地LLM指南](/zh/local-llms/apple-silicon-local-llm-guide-2026)——关于通过Apple Metal GPU框架运行本地模型的背景知识。',
          '[2026年在Mac（Apple Silicon）上设置Ollama](/zh/local-llms/ollama-on-mac-apple-silicon-setup-2026)——面向想在Mac上不使用Jarvis这类打包应用而运行本地模型的读者。',
        ],
      },
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-04',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/jarvis-mac-review-hero-pt.webp',
    title: 'Jarvis (Mac) Review: IA de voz offline para macOS',
    seoTitle: 'Jarvis para Mac Review: IA de voz offline',
    intro: 'O Jarvis (Mac) é um assistente de voz gratuito e de código aberto (MIT) para macOS, publicado no [GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant) pelo desenvolvedor Reezxy, com site em [jarvis-mac.lovable.app](https://jarvis-mac.lovable.app/). Ele ouve com o Whisper, responde com um modelo local Llama 3.2 3B e fala com o Kokoro. Esta análise se baseia no site, no README, no arquivo da versão e no código-fonte; a PromptQuorum não testou o app. Ele não tem relação com o J.A.R.V.I.S. da Marvel nem com outros produtos chamados "Jarvis".',
    metaDescription: 'Jarvis (Mac) review: um app de macOS independente com Whisper STT, Llama 3.2 3B local e Kokoro TTS no Apple Metal. Requisitos e para quem é indicado.',
    twitterDescription: 'Análise do Jarvis (Mac): assistente de voz gratuito e aberto para macOS com Whisper, Llama 3.2 3B e Kokoro. Instalação, rede e manutenção.',
    audience: 'Usuários de macOS que querem decidir se instalam um assistente de voz local, gratuito e aberto, e o que a instalação e a manutenção significam.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Jarvis Mac review',
    targetKeywords: [
      'jarvis mac review',
      'jarvis para mac',
      'assistente de voz offline mac',
      'llama 3.2 3b mac metal',
      'whisper kokoro tts mac',
      'ia de voz privada macos',
      'jarvis ia assistente de voz mac',
      'app de ia offline macos',
    ],
    current_models_mentioned: ['Llama 3.2 3B', 'Whisper', 'Kokoro'],
    current_hardware_mentioned: ['Apple Silicon Mac', 'macOS 13'],
    leadAnswerBlock: '**Aviso: o projeto Jarvis não recebe atualizações desde 27 de agosto de 2026 e pode estar sem manutenção. Confirme que ele ainda instala e funciona antes de depender dele.** **O Jarvis (Mac) é um assistente de voz gratuito, com licença MIT, para macOS 13 ou mais recente, que roda no seu computador o reconhecimento de voz Whisper, um modelo local Llama 3.2 3B e a fala do Kokoro.** A última atualização do projeto foi em 27 de agosto de 2026; a versão mais recente, v1.0.0, é de 7 de abril de 2026. A primeira instalação exige Python 3 e internet, e algumas funções, como o clima, continuam usando a rede depois.',
    quickAnswerTop: {
      pt: {
        question: 'Vale a pena usar o Jarvis (Mac) para controlar o Mac por voz offline?',
        answer: 'Experimente se você quer um assistente de voz local, gratuito e aberto para Mac e não se incomoda com uma instalação de pacotes Python. Deixe de lado se precisa de um produto mantido e com suporte, de um instalador totalmente autônomo, ou de Windows ou Linux.',
        bullets: [
          'Gratuito e de código aberto sob licença MIT.',
          'Whisper, Llama 3.2 3B e Kokoro rodam no Mac; o modelo usa Apple Metal.',
          'A primeira execução exige Python 3 e internet para pacotes e modelos.',
          'O clima e o resumo matinal acessam serviços on-line.',
          'Última atualização do projeto: 27 de agosto de 2026.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      {
        label: 'Resposta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'O que é o Jarvis (Mac)',
        anchor: 'what-is-jarvis-mac',
      },
      {
        label: 'Como o Jarvis (Mac) funciona',
        anchor: 'how-jarvis-works',
      },
      {
        label: 'Como instalar o Jarvis no Mac',
        anchor: 'how-to-install',
      },
      {
        label: 'Situação do projeto e manutenção',
        anchor: 'indie-project-note',
      },
      {
        label: 'Plataforma e requisitos',
        anchor: 'platform-requirements',
      },
      {
        label: 'Para quem o Jarvis (Mac) é indicado',
        anchor: 'who-should-use',
      },
      {
        label: 'Para quem o Jarvis (Mac) não é indicado',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Jarvis (Mac) x alternativas',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Perguntas frequentes',
        anchor: 'faq',
      },
      {
        label: 'Veredito',
        anchor: 'verdict',
      },
      {
        label: 'Fontes',
        anchor: 'sources',
      },
      {
        label: 'Leitura relacionada',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Pontos principais',
        isTldr: true,
        items: [
          'O Jarvis (Mac) é um assistente de voz para macOS, gratuito e aberto, do desenvolvedor Reezxy.',
          'Combina Whisper, um modelo local Llama 3.2 3B e a voz do Kokoro.',
          'Versão mais recente v1.0.0 (7 de abril de 2026); última atualização do projeto em 27 de agosto de 2026.',
          'A primeira execução exige Python 3 e internet; depois a conversa acontece no seu Mac.',
          'Consultas de clima e o resumo das 8h vão para serviços on-line.',
          'A PromptQuorum não testou o Jarvis; velocidade e precisão não foram medidas aqui.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'O projeto Jarvis não recebe atualizações desde 27 de agosto de 2026 e pode estar sem manutenção. Confirme que ele ainda instala e funciona antes de depender dele.',
          },
        ],
      },
      whatIsJarvisMac: {
        id: 'what-is-jarvis-mac',
        title: 'O que é o Jarvis (Mac)',
        content: [
          '**O Jarvis (Mac) é um assistente de voz aberto formado por um loop de voz em Python e uma janela nativa do macOS.** O app mostra uma esfera animada e inicia o backend em Python para você.',
          'O código está no [GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant) sob licença MIT. O site [jarvis-mac.lovable.app](https://jarvis-mac.lovable.app/) é hospedado na Lovable, um criador de sites e apps; isso não significa que o assistente foi feito com ela.',
          'Muitos produtos sem relação se chamam "Jarvis", como o assistente aberto [isair/jarvis](https://github.com/isair/jarvis). Esta página trata apenas do projeto do Reezxy.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O Jarvis (Mac) é um assistente de voz aberto para macOS que une o reconhecimento do Whisper a um modelo local Llama 3.2 3B e à voz do Kokoro.',
          },
          {
            type: 'plain-terms',
            text: 'Você fala com o Mac e ele responde em voz alta; o reconhecimento de fala e o modelo de linguagem rodam no próprio Mac, não em um servidor na nuvem.',
          },
        ],
      },
      howJarvisWorks: {
        id: 'how-jarvis-works',
        title: 'Como o Jarvis (Mac) funciona',
        content: ['**O Jarvis (Mac) encadeia três modelos locais: ele ouve, pensa e fala no seu Mac.**'],
        items: [
          '**Voz para texto:** Whisper via faster-whisper, por padrão com o modelo small e em inglês.',
          '**Modelo de linguagem:** Llama 3.2 3B Instruct (Q4_K_M) com llama-cpp-python na GPU Apple Metal. O nome do modelo fica no `config.json`, então a versão do código pode carregar outro modelo GGUF.',
          '**Texto para voz:** Kokoro, com a voz `am_fenrir` por padrão. O site cita inglês e alemão.',
          '**Comandos do Mac:** abrir e fechar apps, volume, capturas de tela, timers, rotas no Mapas e reescrita da área de transferência via AppleScript e ferramentas do sistema.',
          '**Extras:** memória local do que você conta, lembretes do calendário, clima e resumo matinal.',
        ],
        note: 'Uso de rede: segundo o código, pedidos de clima acessam ip-api.com (para sua localização aproximada, por HTTP sem criptografia) e open-meteo.com. O resumo das 8h faz o mesmo com o app aberto. Não o considere totalmente offline.',
      },
      install: {
        id: 'how-to-install',
        title: 'Como instalar o Jarvis no Mac',
        content: [
          '**O download é um pequeno arquivo de app que instala pacotes Python e modelos na primeira execução.** O botão de download do site apontava para um arquivo que retornava erro, então use a página de versões no GitHub.',
        ],
        numberedItems: [
          'Baixe [Jarvis.dmg](https://github.com/Reezxy/Jarvis---Local-Voice-assistant/releases/tag/v1.0.0) da versão v1.0.0, abra e mova o Jarvis para Aplicativos.',
          'Confirme que o Python 3 está instalado; se não encontrar, o app pede o Python 3.11 ou mais recente.',
          'Abra o Jarvis e permita o acesso ao microfone quando o macOS pedir.',
          'Fique on-line enquanto ele instala os pacotes Python (o app indica de 2 a 5 minutos) e baixa os arquivos do Llama, Whisper e Kokoro.',
          'Fale com ele; após um período de silêncio, você também pode dizer "Hey Jarvis".',
        ],
        note: 'O código no [GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant) é mais novo que a versão v1.0.0: interromper enquanto ele fala (barge-in) e o detector de palavra de ativação openWakeWord estão no código, não no arquivo publicado. Para usá-los, rode o projeto pelo código como explica o README.',
      },
      indieProjectNote: {
        id: 'indie-project-note',
        title: 'Situação do projeto e manutenção',
        content: [
          '**O Jarvis é um pequeno projeto aberto, não um produto comercial, e está parado desde 27 de agosto de 2026.**',
        ],
        items: [
          '**Versões:** apenas uma, a v1.0.0, publicada em 7 de abril de 2026.',
          '**Última atualização:** commits de 27 de agosto de 2026 trouxeram barge-in, um novo detector de ativação e correções, sem nova versão.',
          '**Suporte:** não há canal de suporte publicado nem compromissos; problemas são relatados no GitHub.',
        ],
      },
      platformRequirements: {
        id: 'platform-requirements',
        title: 'Plataforma e requisitos',
        itemHeadings: true,
        columns: ['Requisito', 'O que significa para você'],
        rows: [
          {
            Requisito: 'macOS 13 ou mais recente',
            'O que significa para você': 'É preciso Ventura ou posterior.',
          },
          {
            Requisito: 'Apple Silicon recomendado',
            'O que significa para você': 'O desenvolvedor recomenda um chip M para o modelo local.',
          },
          {
            Requisito: 'Python 3',
            'O que significa para você': 'Necessário na primeira execução para o ambiente do app.',
          },
          {
            Requisito: 'Internet para instalar',
            'O que significa para você': 'Pacotes e modelos são baixados uma vez; reserve alguns GB.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem o Jarvis (Mac) é indicado',
        items: [
          '**Usuários de Mac que querem testar de graça o controle por voz local.** A conversa não exige conta nem chave de API.',
          '**Quem se vira com Python.** A versão mais nova do código exige o terminal.',
          '**Curiosos.** O código MIT permite trocar modelo, voz e comandos.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Para quem o Jarvis (Mac) não é indicado',
        items: [
          '**Usuários de Windows ou Linux.** Veja o [Loci](/pt/power-local-llm/loci-ai-review-offline-local-ai) ou monte seu próprio pipeline.',
          '**Quem precisa de um produto mantido e com suporte.** Sem atualizações desde 27 de agosto de 2026.',
          '**Quem exige operação estritamente offline.** Verifique ou remova antes as funções de clima e resumo.',
          '**Quem precisa de raciocínio avançado.** O Llama 3.2 3B é um modelo pequeno.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Jarvis (Mac) x alternativas',
        itemHeadings: true,
        columns: ['Opção', 'Ideal para', 'Plataforma', 'Diferença principal'],
        rows: [
          {
            'Opção': 'Jarvis (Mac)',
            'Ideal para': 'Controle por voz local e grátis no Mac',
            Plataforma: 'macOS 13+',
            'Diferença principal': 'Whisper, Llama 3.2 3B, Kokoro; MIT',
          },
          {
            'Opção': 'isair/jarvis',
            'Ideal para': 'Um assistente aberto multiplataforma',
            Plataforma: 'macOS, Windows, Linux',
            'Diferença principal': 'Projeto separado; usa Ollama ou servidor compatível',
          },
          {
            'Opção': '[Loci](/pt/power-local-llm/loci-ai-review-offline-local-ai)',
            'Ideal para': 'Chat local privado no celular e no computador',
            Plataforma: 'iPhone, iPad, Android, Mac, Windows',
            'Diferença principal': 'App de chat, sem foco em voz',
          },
          {
            'Opção': '[Pipeline próprio](/pt/power-local-llm/build-local-voice-assistant-2026)',
            'Ideal para': 'Controle total de modelos e código',
            Plataforma: 'Onde você construir',
            'Diferença principal': 'Mais trabalho de montagem',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Jarvis (Mac) tem relação com o J.A.R.V.I.S. da Marvel, a Apple ou a Alexa?',
            a: 'Não. É um projeto aberto independente do desenvolvedor Reezxy. Não encontramos vínculo com Marvel, Apple ou Amazon.',
          },
          {
            q: 'Quais modelos o Jarvis (Mac) usa?',
            a: 'Whisper para reconhecer a fala, Llama 3.2 3B Instruct para responder e Kokoro para falar. Os três rodam no Mac.',
          },
          {
            q: 'O Jarvis (Mac) funciona offline?',
            a: 'A conversa funciona offline depois de instalados pacotes e modelos. O clima e o resumo matinal precisam de internet.',
          },
          {
            q: 'Preciso de chave de API?',
            a: 'Não. O modelo de linguagem é local, sem conta de IA na nuvem.',
          },
          {
            q: 'O Jarvis funciona no MacBook?',
            a: 'Sim, com macOS 13 ou mais recente. O desenvolvedor recomenda Apple Silicon, como um MacBook Air ou Pro com chip M. A PromptQuorum não o testou em nenhum MacBook.',
          },
          {
            q: 'Quem faz o Jarvis (Mac)?',
            a: 'A conta Reezxy no GitHub publica o projeto. O repositório não cita nenhuma empresa.',
          },
          {
            q: 'Quanto custa o Jarvis (Mac)?',
            a: 'É gratuito e de código aberto sob licença MIT.',
          },
          {
            q: 'O Jarvis (Mac) substitui a Siri?',
            a: 'Só em parte. Ele executa alguns comandos do Mac e bate-papo local, mas um modelo de 3B é mais fraco que os grandes assistentes na nuvem e não tem busca na web integrada.',
          },
          {
            q: 'Qual a diferença para o Loci ou um projeto próprio?',
            a: 'O Jarvis é um assistente de voz pronto para Mac. O [Loci](/pt/power-local-llm/loci-ai-review-offline-local-ai) é um app de chat para mais plataformas, e um [pipeline próprio](/pt/power-local-llm/build-local-voice-assistant-2026) dá controle total com mais esforço.',
          },
          {
            q: 'Como baixar e instalar o Jarvis para Mac?',
            a: 'Baixe o Jarvis.dmg da versão v1.0.0 no [GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant), mova o app para Aplicativos, tenha o Python 3 instalado e fique on-line na primeira execução.',
          },
          {
            q: 'O Jarvis ainda é mantido?',
            a: 'A última atualização foi em 27 de agosto de 2026 e a única versão é de 7 de abril de 2026. Considere que pode estar sem manutenção.',
          },
          {
            q: 'O Jarvis para Mac é bom?',
            a: 'A PromptQuorum não o testou e não pode avaliar velocidade nem precisão. No papel, é um assistente local gratuito e auditável, com instalação de nível desenvolvedor e sem novidades recentes.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Jarvis (Mac) é uma opção para usuários de Mac que querem um assistente de voz gratuito e aberto, com reconhecimento e modelo locais, e aceitam uma instalação baseada em Python. Os principais problemas: sem atualizações desde 27 de agosto de 2026, arquivo publicado mais antigo que o código e algumas funções que usam a internet. Confira a página no [GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant) antes de instalar.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Jarvis no GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant): README, código, licença e histórico.',
          '[Versão v1.0.0](https://github.com/Reezxy/Jarvis---Local-Voice-assistant/releases/tag/v1.0.0): data e arquivo do app.',
          '[Site do Jarvis](https://jarvis-mac.lovable.app/): funções, requisitos e preço.',
          '[isair/jarvis](https://github.com/isair/jarvis): o projeto multiplataforma separado da comparação.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Review do Loci AI: IA offline para iPhone, Android, iPad, Mac e Windows](/pt/power-local-llm/loci-ai-review-offline-local-ai) — uma comparação de apps de IA local multiplataforma.',
          '[Construa um assistente de voz totalmente offline em 2026: Whisper + LLM + Piper](/pt/power-local-llm/build-local-voice-assistant-2026) — um guia do zero para quem quiser escolher seu próprio stack de STT/LLM/TTS.',
          '[Comparativo de Whisper STT local 2026](/pt/power-local-llm/local-whisper-stt-comparison) — um olhar mais de perto sobre a camada de speech-to-text usada em pipelines como este.',
          '[TTS local e clonagem de voz 2026: Piper vs Coqui vs XTTS v2](/pt/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — comparação de opções de text-to-speech além do Kokoro.',
          '[Guia de LLM local em Apple Silicon 2026](/pt/local-llms/apple-silicon-local-llm-guide-2026) — contexto sobre como rodar modelos locais via o framework de GPU Metal da Apple.',
          '[Configurar o Ollama no Mac (Apple Silicon) 2026](/pt/local-llms/ollama-on-mac-apple-silicon-setup-2026) — para quem quiser rodar modelos locais em um Mac fora de um app empacotado como o Jarvis.',
        ],
      },
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-04',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/jarvis-mac-review-hero-ar.webp',
    title: 'مراجعة Jarvis (Mac): مساعد صوتي يعمل بدون إنترنت لنظام macOS',
    seoTitle: 'مراجعة Jarvis for Mac: ذكاء صوتي أوفلاين',
    intro: 'Jarvis (Mac) مساعد صوتي مجاني ومفتوح المصدر (MIT) لنظام macOS، ينشره المطوّر Reezxy على [GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant)، وله موقع على [jarvis-mac.lovable.app](https://jarvis-mac.lovable.app/). يستمع عبر Whisper، ويجيب بنموذج Llama 3.2 3B محلي، وينطق عبر Kokoro. تستند هذه المراجعة إلى الموقع وملف README وملف الإصدار والشيفرة المصدرية؛ ولم تختبر PromptQuorum التطبيق. ولا علاقة له بشخصية J.A.R.V.I.S. من Marvel ولا بمنتجات أخرى تحمل اسم "Jarvis".',
    metaDescription: 'مراجعة Jarvis (Mac): تطبيق macOS مستقل يشغّل Whisper STT وLlama 3.2 3B محليًا وKokoro TTS عبر Apple Metal. المتطلبات ومن يناسبه هذا التطبيق.',
    twitterDescription: 'مراجعة Jarvis (Mac): مساعد صوتي مجاني ومفتوح المصدر لنظام macOS يستخدم Whisper وLlama 3.2 3B وKokoro. الإعداد والاتصال بالشبكة والصيانة.',
    audience: 'مستخدمو macOS الذين يريدون تقرير ما إذا كانوا سيثبّتون مساعدًا صوتيًا محليًا مجانيًا ومفتوح المصدر، وما يعنيه إعداده وحالة صيانته.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Jarvis Mac review',
    targetKeywords: [
      'مراجعة jarvis mac',
      'jarvis for mac',
      'مساعد صوتي أوفلاين mac',
      'llama 3.2 3b mac metal',
      'whisper kokoro tts mac',
      'ذكاء صوتي خاص macos',
      'jarvis ai مساعد صوتي mac',
      'تطبيق ذكاء اصطناعي أوفلاين macos',
    ],
    current_models_mentioned: ['Llama 3.2 3B', 'Whisper', 'Kokoro'],
    current_hardware_mentioned: ['Apple Silicon Mac', 'macOS 13'],
    leadAnswerBlock: '**تحذير: لم يُحدَّث مشروع Jarvis منذ 27 أغسطس 2026، وقد يكون بلا صيانة. تأكد من أنه ما زال يُثبَّت ويعمل قبل الاعتماد عليه.** **Jarvis (Mac) مساعد صوتي مجاني برخصة MIT لنظام macOS 13 أو أحدث، يشغّل على حاسوبك التعرّف الصوتي Whisper ونموذج Llama 3.2 3B المحلي والنطق عبر Kokoro.** كان آخر تحديث للمشروع في 27 أغسطس 2026، أما أحدث إصدار v1.0.0 فيعود إلى 7 أبريل 2026. يحتاج الإعداد الأول إلى Python 3 واتصال بالإنترنت، وبعض الوظائف مثل الطقس تستمر باستخدام الشبكة بعده.',
    quickAnswerTop: {
      ar: {
        question: 'هل أستخدم Jarvis (Mac) للتحكم الصوتي بجهاز Mac دون إنترنت؟',
        answer: 'جرّبه إن أردت مساعدًا صوتيًا محليًا مجانيًا ومفتوح المصدر على Mac ولا يزعجك تثبيت حزم Python. تجنّبه إن احتجت إلى منتج مُصان مع دعم، أو مثبّت مكتفٍ بذاته تمامًا، أو إلى Windows أو Linux.',
        bullets: [
          'مجاني ومفتوح المصدر برخصة MIT.',
          'تعمل Whisper وLlama 3.2 3B وKokoro على الجهاز، ويستخدم النموذج Apple Metal.',
          'يتطلب التشغيل الأول Python 3 وإنترنت لتثبيت الحزم وتنزيل النماذج.',
          'الطقس وملخص الصباح يتصلان بخدمات على الإنترنت.',
          'آخر تحديث للمشروع: 27 أغسطس 2026.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      {
        label: 'إجابة سريعة',
        anchor: 'quick-answer',
      },
      {
        label: 'ما هو Jarvis (Mac)',
        anchor: 'what-is-jarvis-mac',
      },
      {
        label: 'كيف يعمل Jarvis (Mac)',
        anchor: 'how-jarvis-works',
      },
      {
        label: 'طريقة تثبيت Jarvis على Mac',
        anchor: 'how-to-install',
      },
      {
        label: 'حالة المشروع والصيانة',
        anchor: 'indie-project-note',
      },
      {
        label: 'المنصة والمتطلبات',
        anchor: 'platform-requirements',
      },
      {
        label: 'لمن يناسب Jarvis (Mac)',
        anchor: 'who-should-use',
      },
      {
        label: 'لمن لا يناسب Jarvis (Mac)',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Jarvis (Mac) مقابل البدائل',
        anchor: 'vs-alternatives',
      },
      {
        label: 'الأسئلة الشائعة',
        anchor: 'faq',
      },
      {
        label: 'الحكم النهائي',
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
        id: 'key-takeaways',
        title: 'النقاط الرئيسية',
        isTldr: true,
        items: [
          'Jarvis (Mac) مساعد صوتي مجاني ومفتوح المصدر لنظام macOS من المطوّر Reezxy.',
          'يجمع بين Whisper ونموذج Llama 3.2 3B المحلي وصوت Kokoro.',
          'أحدث إصدار v1.0.0 (7 أبريل 2026)؛ وآخر تحديث للمشروع 27 أغسطس 2026.',
          'يتطلب التشغيل الأول Python 3 والإنترنت، ثم تجري المحادثة على جهازك.',
          'طلبات الطقس وملخص الساعة 8 صباحًا تُرسل إلى خدمات على الإنترنت.',
          'لم تختبر PromptQuorum تطبيق Jarvis، ولم تُقَس سرعته أو دقته هنا.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'لم يُحدَّث مشروع Jarvis منذ 27 أغسطس 2026، وقد يكون بلا صيانة. تأكد من أنه ما زال يُثبَّت ويعمل قبل الاعتماد عليه.',
          },
        ],
      },
      whatIsJarvisMac: {
        id: 'what-is-jarvis-mac',
        title: 'ما هو Jarvis (Mac)',
        content: [
          '**Jarvis (Mac) مساعد صوتي مفتوح المصدر يتكون من حلقة صوتية بلغة Python ونافذة أصلية لنظام macOS.** يعرض التطبيق كرة متحركة ويشغّل خلفية Python نيابة عنك.',
          'الشيفرة منشورة على [GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant) برخصة MIT. والموقع [jarvis-mac.lovable.app](https://jarvis-mac.lovable.app/) مستضاف على Lovable، وهي أداة لبناء المواقع والتطبيقات؛ وهذا لا يعني أن المساعد نفسه بُني بها.',
          'تحمل منتجات كثيرة غير مرتبطة اسم "Jarvis"، منها المساعد المفتوح [isair/jarvis](https://github.com/isair/jarvis). تتناول هذه الصفحة مشروع Reezxy فقط.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Jarvis (Mac) مساعد صوتي مفتوح المصدر لنظام macOS يجمع تعرّف Whisper الصوتي مع نموذج Llama 3.2 3B المحلي وصوت Kokoro.',
          },
          {
            type: 'plain-terms',
            text: 'تتحدث إلى جهاز Mac فيجيبك بصوت مسموع؛ ويعمل التعرّف على الكلام ونموذج اللغة على الجهاز نفسه لا على خادم سحابي.',
          },
        ],
      },
      howJarvisWorks: {
        id: 'how-jarvis-works',
        title: 'كيف يعمل Jarvis (Mac)',
        content: ['**يربط Jarvis (Mac) بين ثلاثة نماذج محلية: يستمع ويفكر ويتكلم على جهازك.**'],
        items: [
          '**تحويل الكلام إلى نص:** Whisper عبر faster-whisper، والإعداد الافتراضي النموذج small واللغة الإنجليزية.',
          '**نموذج اللغة:** Llama 3.2 3B Instruct (Q4_K_M) عبر llama-cpp-python على معالج Apple Metal الرسومي. اسم النموذج محدد في `config.json`، لذا يمكن لنسخة الشيفرة تحميل نموذج GGUF آخر.',
          '**تحويل النص إلى كلام:** Kokoro بالصوت `am_fenrir` افتراضيًا. ويذكر الموقع الإنجليزية والألمانية.',
          '**أوامر Mac:** فتح التطبيقات وإغلاقها، ومستوى الصوت، ولقطات الشاشة، والمؤقتات، واتجاهات الخرائط، وإعادة صياغة الحافظة عبر AppleScript وأدوات النظام.',
          '**إضافات:** ذاكرة محلية لما تخبره به، وتذكيرات التقويم، والطقس، وملخص صباحي.',
        ],
        note: 'استخدام الشبكة: تُظهر الشيفرة أن طلبات الطقس تتصل بـ ip-api.com (لتحديد موقعك التقريبي عبر HTTP غير مشفّر) وopen-meteo.com. ويفعل ملخص الساعة 8 صباحًا الشيء نفسه ما دام التطبيق يعمل. فلا تعتبره غير متصل بالكامل.',
      },
      install: {
        id: 'how-to-install',
        title: 'طريقة تثبيت Jarvis على Mac',
        content: [
          '**التنزيل ملف تطبيق صغير يثبّت حزم Python والنماذج عند التشغيل الأول.** كان زر التنزيل في الموقع يشير إلى ملف يعيد خطأ، فاستخدم صفحة الإصدار على GitHub.',
        ],
        numberedItems: [
          'نزّل [Jarvis.dmg](https://github.com/Reezxy/Jarvis---Local-Voice-assistant/releases/tag/v1.0.0) من الإصدار v1.0.0 وافتحه وانقل Jarvis إلى مجلد التطبيقات.',
          'تأكد من تثبيت Python 3؛ وإن لم يجده التطبيق فسيطلب Python 3.11 أو أحدث.',
          'افتح Jarvis واسمح باستخدام الميكروفون عندما يطلب macOS ذلك.',
          'ابقَ متصلًا أثناء تثبيت حزم Python (يذكر التطبيق من دقيقتين إلى 5) وتنزيل ملفات Llama وWhisper وKokoro.',
          'تحدث إليه؛ وبعد فترة صمت يمكنك أيضًا قول "Hey Jarvis".',
        ],
        note: 'الشيفرة على [GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant) أحدث من الإصدار v1.0.0: مقاطعته أثناء كلامه (barge-in) وكاشف كلمة التنبيه openWakeWord موجودان في الشيفرة لا في ملف الإصدار. لاستخدامهما شغّل المشروع من الشيفرة كما يوضح README.',
      },
      indieProjectNote: {
        id: 'indie-project-note',
        title: 'حالة المشروع والصيانة',
        content: ['**Jarvis مشروع صغير مفتوح المصدر لا منتج تجاري، وهو متوقف منذ 27 أغسطس 2026.**'],
        items: [
          '**الإصدارات:** إصدار واحد v1.0.0 نُشر في 7 أبريل 2026.',
          '**آخر تحديث:** أضافت تعديلات 27 أغسطس 2026 المقاطعة وكاشفًا جديدًا لكلمة التنبيه وإصلاحات، دون إصدار جديد.',
          '**الدعم:** لا توجد قناة دعم أو التزامات منشورة؛ تُبلَّغ المشكلات على GitHub.',
        ],
      },
      platformRequirements: {
        id: 'platform-requirements',
        title: 'المنصة والمتطلبات',
        itemHeadings: true,
        columns: ['المتطلب', 'ما يعنيه لك'],
        rows: [
          {
            'المتطلب': 'macOS 13 أو أحدث',
            'ما يعنيه لك': 'يلزم Ventura أو إصدار أحدث.',
          },
          {
            'المتطلب': 'يُنصح بـ Apple Silicon',
            'ما يعنيه لك': 'يوصي المطوّر بشريحة M لتشغيل النموذج المحلي.',
          },
          {
            'المتطلب': 'Python 3',
            'ما يعنيه لك': 'مطلوب عند التشغيل الأول لإنشاء بيئة التطبيق.',
          },
          {
            'المتطلب': 'إنترنت للإعداد',
            'ما يعنيه لك': 'تُنزَّل الحزم والنماذج مرة واحدة؛ خصّص عدة GB.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب Jarvis (Mac)',
        items: [
          '**مستخدمو Mac الراغبون بتجربة التحكم الصوتي المحلي مجانًا.** لا حاجة إلى حساب أو مفتاح API للمحادثة.',
          '**من يجيد التعامل مع Python.** النسخة الأحدث من الشيفرة تتطلب الطرفية.',
          '**محبو التعديل.** تتيح رخصة MIT تغيير النموذج والصوت والأوامر.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'لمن لا يناسب Jarvis (Mac)',
        items: [
          '**مستخدمو Windows أو Linux.** اطّلع على [Loci](/ar/power-local-llm/loci-ai-review-offline-local-ai) أو ابنِ مسارك الخاص.',
          '**من يحتاج إلى منتج مُصان مع دعم.** لا تحديثات منذ 27 أغسطس 2026.',
          '**من يحتاج إلى عمل دون اتصال تمامًا.** افحص وظيفتي الطقس والملخص أو أزلهما أولًا.',
          '**من يحتاج إلى استدلال قوي.** Llama 3.2 3B نموذج صغير.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Jarvis (Mac) مقابل البدائل',
        itemHeadings: true,
        columns: ['الخيار', 'الأنسب لـ', 'المنصة', 'الفرق الأساسي'],
        rows: [
          {
            'الخيار': 'Jarvis (Mac)',
            'الأنسب لـ': 'تحكم صوتي محلي مجاني على Mac',
            'المنصة': 'macOS 13+',
            'الفرق الأساسي': 'Whisper وLlama 3.2 3B وKokoro، MIT',
          },
          {
            'الخيار': 'isair/jarvis',
            'الأنسب لـ': 'مساعد مفتوح متعدد المنصات',
            'المنصة': 'macOS وWindows وLinux',
            'الفرق الأساسي': 'مشروع مستقل يستخدم Ollama أو خادمًا متوافقًا',
          },
          {
            'الخيار': '[Loci](/ar/power-local-llm/loci-ai-review-offline-local-ai)',
            'الأنسب لـ': 'دردشة محلية خاصة على الهاتف والحاسوب',
            'المنصة': 'iPhone وiPad وAndroid وMac وWindows',
            'الفرق الأساسي': 'تطبيق دردشة لا يركز على الصوت',
          },
          {
            'الخيار': '[مسار خاص](/ar/power-local-llm/build-local-voice-assistant-2026)',
            'الأنسب لـ': 'تحكم كامل بالنماذج والشيفرة',
            'المنصة': 'حسب بنائك',
            'الفرق الأساسي': 'جهد إعداد أكبر',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل لـ Jarvis (Mac) علاقة بشخصية J.A.R.V.I.S. أو Apple أو Alexa؟',
            a: 'لا. إنه مشروع مفتوح مستقل للمطوّر Reezxy، ولم نجد أي ارتباط بـ Marvel أو Apple أو Amazon.',
          },
          {
            q: 'ما النماذج التي يستخدمها Jarvis (Mac)؟',
            a: 'Whisper للتعرّف على الكلام، وLlama 3.2 3B Instruct للإجابة، وKokoro للنطق، وتعمل الثلاثة على الجهاز.',
          },
          {
            q: 'هل يعمل Jarvis (Mac) دون إنترنت؟',
            a: 'تعمل المحادثة الصوتية دون اتصال بعد تثبيت الحزم والنماذج. أما الطقس وملخص الصباح فيحتاجان إلى الإنترنت.',
          },
          {
            q: 'هل أحتاج إلى مفتاح API؟',
            a: 'لا. نموذج اللغة محلي، فلا حاجة إلى حساب ذكاء اصطناعي سحابي.',
          },
          {
            q: 'هل يعمل Jarvis على MacBook؟',
            a: 'نعم مع macOS 13 أو أحدث. يوصي المطوّر بـ Apple Silicon مثل MacBook Air أو Pro بشريحة M. لم تختبره PromptQuorum على أي MacBook.',
          },
          {
            q: 'من يطوّر Jarvis (Mac)؟',
            a: 'ينشر المشروع حساب Reezxy على GitHub، ولا يذكر المستودع أي شركة.',
          },
          {
            q: 'كم سعر Jarvis (Mac)؟',
            a: 'مجاني ومفتوح المصدر برخصة MIT.',
          },
          {
            q: 'هل يحل Jarvis (Mac) محل Siri؟',
            a: 'جزئيًا فقط. ينفّذ بعض أوامر Mac ودردشة محلية، لكن نموذج 3B أضعف من المساعدات السحابية الكبيرة ولا يتضمن بحثًا في الويب.',
          },
          {
            q: 'ما الفرق بينه وبين Loci أو بنائك الخاص؟',
            a: 'Jarvis مساعد صوتي جاهز لجهاز Mac. أما [Loci](/ar/power-local-llm/loci-ai-review-offline-local-ai) فتطبيق دردشة لمنصات أكثر، ويمنحك [المسار الخاص](/ar/power-local-llm/build-local-voice-assistant-2026) تحكمًا كاملًا بجهد أكبر.',
          },
          {
            q: 'كيف أنزّل Jarvis وأثبّته على Mac؟',
            a: 'نزّل Jarvis.dmg من الإصدار v1.0.0 على [GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant)، وانقل التطبيق إلى مجلد التطبيقات، وثبّت Python 3، وابقَ متصلًا عند التشغيل الأول.',
          },
          {
            q: 'هل ما زال Jarvis يُصان؟',
            a: 'آخر تحديث كان في 27 أغسطس 2026، والإصدار الوحيد في 7 أبريل 2026. اعتبره ربما بلا صيانة.',
          },
          {
            q: 'هل Jarvis لجهاز Mac جيد؟',
            a: 'لم تختبره PromptQuorum ولا يمكنها تقييم سرعته أو دقته. نظريًا هو مساعد محلي مجاني يمكن فحص شيفرته، لكن إعداده بمستوى المطوّرين ولا تحديثات حديثة له.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الحكم النهائي',
        content: 'Jarvis (Mac) خيار لمستخدمي Mac الذين يريدون مساعدًا صوتيًا مجانيًا ومفتوح المصدر بتعرّف ونموذج محليين ويقبلون إعدادًا يعتمد على Python. أبرز عيوبه: لا تحديثات منذ 27 أغسطس 2026، وملف الإصدار أقدم من الشيفرة، وبعض الوظائف تستخدم الإنترنت. راجع صفحة [GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant) قبل التثبيت.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Jarvis على GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant): ملف README والشيفرة والرخصة والسجل.',
          '[الإصدار v1.0.0](https://github.com/Reezxy/Jarvis---Local-Voice-assistant/releases/tag/v1.0.0): تاريخ الإصدار وملف التطبيق.',
          '[موقع Jarvis](https://jarvis-mac.lovable.app/): الوظائف والمتطلبات والسعر.',
          '[isair/jarvis](https://github.com/isair/jarvis): المشروع المستقل متعدد المنصات في المقارنة.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Loci AI: ذكاء اصطناعي يعمل دون إنترنت لأجهزة iPhone وAndroid وiPad وMac وWindows](/ar/power-local-llm/loci-ai-review-offline-local-ai) — مقارنة تطبيقات ذكاء اصطناعي محلية تعمل على منصات متعددة.',
          '[بناء مساعد صوتي يعمل بالكامل دون إنترنت في 2026: Whisper + LLM + Piper](/ar/power-local-llm/build-local-voice-assistant-2026) — دليل من الصفر للقراء الراغبين في اختيار حزمة STT/LLM/TTS الخاصة بهم.',
          '[مقارنة Whisper STT المحلي 2026](/ar/power-local-llm/local-whisper-stt-comparison) — نظرة أقرب على طبقة تحويل الكلام إلى نص المستخدمة في خطوط معالجة كهذه.',
          '[تحويل النص إلى كلام المحلي واستنساخ الصوت 2026: Piper مقابل Coqui مقابل XTTS v2](/ar/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — مقارنة خيارات تحويل النص إلى كلام إلى جانب Kokoro.',
          '[دليل النماذج اللغوية المحلية على Apple Silicon 2026](/ar/local-llms/apple-silicon-local-llm-guide-2026) — خلفية عن تشغيل النماذج المحلية عبر إطار عمل معالج Metal الرسومي من Apple.',
          '[إعداد Ollama على جهاز Mac (Apple Silicon) 2026](/ar/local-llms/ollama-on-mac-apple-silicon-setup-2026) — للقراء الراغبين في تشغيل نماذج محلية على جهاز Mac خارج تطبيق جاهز مثل Jarvis.',
        ],
      },
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-04',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/jarvis-mac-review-hero-ko.webp',
    title: 'Jarvis (Mac) 리뷰: macOS용 오프라인 음성 AI',
    seoTitle: 'Jarvis for Mac 리뷰: 오프라인 음성 AI',
    intro: 'Jarvis(Mac)는 개발자 Reezxy가 [GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant)에 공개한 macOS용 무료 오픈 소스(MIT) 음성 어시스턴트이며, 웹사이트는 [jarvis-mac.lovable.app](https://jarvis-mac.lovable.app/)입니다. Whisper로 듣고, 로컬 Llama 3.2 3B 모델로 답하고, Kokoro로 말합니다. 이 리뷰는 웹사이트, README, 릴리스 파일, 소스 코드를 바탕으로 하며 PromptQuorum은 이 앱을 테스트하지 않았습니다. Marvel의 J.A.R.V.I.S.나 다른 "Jarvis" 제품과는 관계가 없습니다.',
    metaDescription: 'Jarvis(Mac) 리뷰: Whisper STT, 로컬 Llama 3.2 3B, Kokoro TTS를 Apple Metal에서 실행하는 무료 macOS 앱. 요구 사항과 적합한 사용자.',
    twitterDescription: 'Jarvis(Mac) 리뷰: Whisper, Llama 3.2 3B, Kokoro를 쓰는 macOS용 무료 오픈 소스 음성 어시스턴트. 설치, 네트워크, 유지 관리 상태.',
    audience: '무료 오픈 소스 로컬 음성 어시스턴트를 설치할지 판단하려는 macOS 사용자. 설치 과정과 유지 관리 상태의 의미를 알고 싶은 사람.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Jarvis Mac review',
    targetKeywords: [
      'jarvis mac 리뷰',
      'jarvis for mac',
      '오프라인 음성 어시스턴트 mac',
      'llama 3.2 3b mac metal',
      'whisper kokoro tts mac',
      '프라이빗 음성 ai macos',
      'jarvis ai 음성 어시스턴트 mac',
      '오프라인 ai 앱 macos',
    ],
    current_models_mentioned: ['Llama 3.2 3B', 'Whisper', 'Kokoro'],
    current_hardware_mentioned: ['Apple Silicon Mac', 'macOS 13'],
    leadAnswerBlock: '**경고: Jarvis 프로젝트는 2026년 8월 27일 이후 업데이트가 없어 유지 관리가 중단되었을 수 있습니다. 의존하기 전에 설치와 작동을 확인하세요.** **Jarvis(Mac)는 macOS 13 이상용 MIT 라이선스 무료 음성 어시스턴트로, Whisper 음성 인식, 로컬 Llama 3.2 3B 모델, Kokoro 음성 합성을 사용자의 컴퓨터에서 실행합니다.** 프로젝트의 마지막 업데이트는 2026년 8월 27일이고, 최신 릴리스 v1.0.0은 2026년 4월 7일에 나왔습니다. 첫 설치에는 Python 3과 인터넷이 필요하며, 날씨 같은 일부 기능은 이후에도 네트워크를 사용합니다.',
    quickAnswerTop: {
      ko: {
        question: 'Mac의 오프라인 음성 제어에 Jarvis(Mac)를 사용해야 할까요?',
        answer: 'Mac용 무료 오픈 소스 로컬 음성 어시스턴트를 원하고 Python 패키지 설치가 괜찮다면 사용해 볼 만합니다. 유지 관리와 지원이 있는 제품, 완전히 자체 포함된 설치 파일, Windows나 Linux가 필요하면 맞지 않습니다.',
        bullets: [
          'MIT 라이선스의 무료 오픈 소스.',
          'Whisper, Llama 3.2 3B, Kokoro는 Mac에서 실행되며 모델은 Apple Metal을 사용.',
          '첫 실행에는 Python 3과 패키지·모델 다운로드용 인터넷 필요.',
          '날씨와 아침 브리핑은 온라인 서비스에 접속.',
          '프로젝트 마지막 업데이트: 2026년 8월 27일.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      {
        label: '빠른 답변',
        anchor: 'quick-answer',
      },
      {
        label: 'Jarvis (Mac)란 무엇인가',
        anchor: 'what-is-jarvis-mac',
      },
      {
        label: 'Jarvis (Mac)의 작동 방식',
        anchor: 'how-jarvis-works',
      },
      {
        label: 'Mac에 Jarvis 설치하는 방법',
        anchor: 'how-to-install',
      },
      {
        label: '프로젝트 상태와 유지 관리',
        anchor: 'indie-project-note',
      },
      {
        label: '플랫폼 및 요구 사항',
        anchor: 'platform-requirements',
      },
      {
        label: 'Jarvis (Mac)에 적합한 사용자',
        anchor: 'who-should-use',
      },
      {
        label: 'Jarvis (Mac)에 적합하지 않은 사용자',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Jarvis (Mac) 대안 비교',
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
        label: '관련 읽을거리',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: '핵심 내용',
        isTldr: true,
        items: [
          'Jarvis(Mac)는 개발자 Reezxy의 macOS용 무료 오픈 소스 음성 어시스턴트입니다.',
          'Whisper, 로컬 Llama 3.2 3B 모델, Kokoro 음성을 결합합니다.',
          '최신 릴리스는 v1.0.0(2026년 4월 7일), 프로젝트 마지막 업데이트는 2026년 8월 27일입니다.',
          '첫 실행에는 Python 3과 인터넷이 필요하고, 이후 대화는 Mac에서 처리됩니다.',
          '날씨 요청과 오전 8시 브리핑은 온라인 서비스로 전송됩니다.',
          'PromptQuorum은 Jarvis를 테스트하지 않았으며 속도와 정확도는 측정하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Jarvis 프로젝트는 2026년 8월 27일 이후 업데이트가 없어 유지 관리가 중단되었을 수 있습니다. 의존하기 전에 설치와 작동을 확인하세요.',
          },
        ],
      },
      whatIsJarvisMac: {
        id: 'what-is-jarvis-mac',
        title: 'Jarvis (Mac)란 무엇인가',
        content: [
          '**Jarvis(Mac)는 Python 음성 루프와 네이티브 macOS 창으로 구성된 오픈 소스 음성 어시스턴트입니다.** 앱은 움직이는 구체를 보여주고 Python 백엔드를 대신 실행합니다.',
          '소스 코드는 MIT 라이선스로 [GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant)에 있습니다. 웹사이트 [jarvis-mac.lovable.app](https://jarvis-mac.lovable.app/)는 웹·앱 제작 도구 Lovable에서 호스팅되지만, 어시스턴트 자체가 이를 사용해 만들어졌다는 뜻은 아닙니다.',
          '"Jarvis"라는 이름의 무관한 제품이 많으며 오픈 소스 [isair/jarvis](https://github.com/isair/jarvis)도 그중 하나입니다. 이 페이지는 Reezxy의 프로젝트만 다룹니다.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Jarvis(Mac)는 Whisper 음성 인식, 로컬 Llama 3.2 3B 모델, Kokoro 음성을 결합한 macOS용 오픈 소스 음성 어시스턴트입니다.',
          },
          {
            type: 'plain-terms',
            text: 'Mac에 말하면 소리로 답하며, 음성 인식과 언어 모델은 클라우드 서버가 아닌 Mac에서 실행됩니다.',
          },
        ],
      },
      howJarvisWorks: {
        id: 'how-jarvis-works',
        title: 'Jarvis (Mac)의 작동 방식',
        content: ['**Jarvis(Mac)는 세 개의 로컬 모델을 연결해 Mac에서 듣고, 생각하고, 말합니다.**'],
        items: [
          '**음성 인식:** faster-whisper를 통한 Whisper. 기본값은 small 모델과 영어입니다.',
          '**언어 모델:** Llama 3.2 3B Instruct(Q4_K_M)를 llama-cpp-python으로 Apple Metal GPU에서 실행합니다. 모델 이름은 `config.json`에 지정되어 있어 소스 버전에서는 다른 GGUF 모델도 불러올 수 있습니다.',
          '**음성 합성:** Kokoro, 기본 음성은 `am_fenrir`입니다. 웹사이트는 영어와 독일어를 안내합니다.',
          '**Mac 명령:** 앱 열기와 종료, 음량, 스크린샷, 타이머, 지도 길 안내, 클립보드 다시 쓰기를 AppleScript와 시스템 도구로 처리합니다.',
          '**부가 기능:** 알려 준 내용을 기억하는 로컬 메모리, 캘린더 알림, 날씨, 아침 브리핑.',
        ],
        note: '네트워크 사용: 소스 코드에 따르면 날씨 요청은 ip-api.com(대략적인 위치 확인, 암호화되지 않은 HTTP)과 open-meteo.com에 접속합니다. 앱이 실행 중이면 오전 8시 브리핑도 같습니다. 완전한 오프라인 앱으로 보지 마세요.',
      },
      install: {
        id: 'how-to-install',
        title: 'Mac에 Jarvis 설치하는 방법',
        content: [
          '**내려받는 것은 작은 앱 파일이며 첫 실행 때 Python 패키지와 모델을 준비합니다.** 웹사이트의 다운로드 버튼은 오류가 나는 파일 이름을 가리켰으므로 GitHub 릴리스 페이지에서 받으세요.',
        ],
        numberedItems: [
          'v1.0.0 릴리스에서 [Jarvis.dmg](https://github.com/Reezxy/Jarvis---Local-Voice-assistant/releases/tag/v1.0.0)를 내려받아 열고 Jarvis를 응용 프로그램 폴더로 옮깁니다.',
          'Python 3이 설치되어 있는지 확인합니다. 찾지 못하면 앱이 Python 3.11 이상을 요구합니다.',
          'Jarvis를 열고 macOS가 물으면 마이크 사용을 허용합니다.',
          'Python 패키지 설치(앱 안내 2~5분)와 Llama, Whisper, Kokoro 파일 다운로드가 끝날 때까지 인터넷 연결을 유지합니다.',
          '말을 걸어 보세요. 한동안 조용한 뒤에는 "Hey Jarvis"로 부를 수도 있습니다.',
        ],
        note: '[GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant)의 소스 코드는 v1.0.0보다 새롭습니다. 말하는 중 끼어들기(barge-in)와 가벼운 openWakeWord 호출어 감지는 소스에만 있고 릴리스 파일에는 없습니다. 사용하려면 README에 따라 소스에서 실행하세요.',
      },
      indieProjectNote: {
        id: 'indie-project-note',
        title: '프로젝트 상태와 유지 관리',
        content: ['**Jarvis는 상용 제품이 아닌 작은 오픈 소스 프로젝트이며 2026년 8월 27일 이후 조용합니다.**'],
        items: [
          '**릴리스:** 2026년 4월 7일에 공개된 v1.0.0 하나뿐입니다.',
          '**마지막 업데이트:** 2026년 8월 27일 커밋에서 끼어들기, 새 호출어 감지, 수정 사항이 추가됐지만 새 릴리스는 없습니다.',
          '**지원:** 공개된 지원 창구나 약속이 없으며 문제는 GitHub에 올립니다.',
        ],
      },
      platformRequirements: {
        id: 'platform-requirements',
        title: '플랫폼 및 요구 사항',
        itemHeadings: true,
        columns: ['요구 사항', '사용자에게 의미하는 것'],
        rows: [
          {
            '요구 사항': 'macOS 13 이상',
            '사용자에게 의미하는 것': 'Ventura 이상이 필요합니다.',
          },
          {
            '요구 사항': 'Apple Silicon 권장',
            '사용자에게 의미하는 것': '개발자는 로컬 모델에 M 시리즈를 권장합니다.',
          },
          {
            '요구 사항': 'Python 3',
            '사용자에게 의미하는 것': '첫 실행 때 앱 환경을 만드는 데 필요합니다.',
          },
          {
            '요구 사항': '설치 시 인터넷',
            '사용자에게 의미하는 것': '패키지와 모델은 한 번 받습니다. 몇 GB 여유 공간을 두세요.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Jarvis (Mac)에 적합한 사용자',
        items: [
          '**로컬 음성 제어를 무료로 써 보려는 Mac 사용자.** 대화에는 계정이나 API 키가 필요 없습니다.',
          '**Python에 익숙한 사람.** 최신 소스 버전은 터미널이 필요합니다.',
          '**직접 고쳐 쓰는 사람.** MIT 코드라 모델, 음성, 명령을 바꿀 수 있습니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Jarvis (Mac)에 적합하지 않은 사용자',
        items: [
          '**Windows나 Linux 사용자.** [Loci](/ko/power-local-llm/loci-ai-review-offline-local-ai)를 살펴보거나 직접 파이프라인을 만드세요.',
          '**유지 관리와 지원이 필요한 사람.** 2026년 8월 27일 이후 업데이트가 없습니다.',
          '**완전한 오프라인 동작이 필요한 사람.** 먼저 날씨와 브리핑 기능을 확인하거나 제거하세요.',
          '**높은 추론 능력이 필요한 사람.** Llama 3.2 3B는 작은 모델입니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Jarvis (Mac) 대안 비교',
        itemHeadings: true,
        columns: ['선택지', '적합한 용도', '플랫폼', '주요 차이'],
        rows: [
          {
            '선택지': 'Jarvis (Mac)',
            '적합한 용도': 'Mac에서 무료 로컬 음성 제어',
            '플랫폼': 'macOS 13+',
            '주요 차이': 'Whisper, Llama 3.2 3B, Kokoro; MIT',
          },
          {
            '선택지': 'isair/jarvis',
            '적합한 용도': '여러 OS용 오픈 소스 어시스턴트',
            '플랫폼': 'macOS, Windows, Linux',
            '주요 차이': '별개 프로젝트, Ollama나 호환 서버 사용',
          },
          {
            '선택지': '[Loci](/ko/power-local-llm/loci-ai-review-offline-local-ai)',
            '적합한 용도': '휴대폰과 PC의 비공개 로컬 채팅',
            '플랫폼': 'iPhone, iPad, Android, Mac, Windows',
            '주요 차이': '채팅 앱으로 음성 중심이 아님',
          },
          {
            '선택지': '[직접 만든 파이프라인](/ko/power-local-llm/build-local-voice-assistant-2026)',
            '적합한 용도': '모델과 코드의 완전한 통제',
            '플랫폼': '구축 방식에 따름',
            '주요 차이': '설정 작업이 더 많음',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Jarvis (Mac)는 Marvel의 J.A.R.V.I.S., Apple, Alexa와 관련이 있나요?',
            a: '아니요. 개발자 Reezxy의 독립 오픈 소스 프로젝트이며 Marvel, Apple, Amazon과의 관계는 확인되지 않았습니다.',
          },
          {
            q: 'Jarvis (Mac)는 어떤 모델을 사용하나요?',
            a: '음성 인식에 Whisper, 답변에 Llama 3.2 3B Instruct, 음성 출력에 Kokoro를 쓰며 셋 다 Mac에서 실행됩니다.',
          },
          {
            q: 'Jarvis (Mac)는 오프라인에서 작동하나요?',
            a: '패키지와 모델 설치 후 음성 대화는 오프라인에서 됩니다. 날씨와 아침 브리핑은 인터넷이 필요합니다.',
          },
          {
            q: 'API 키가 필요한가요?',
            a: '아니요. 언어 모델이 로컬에서 실행되어 클라우드 AI 계정이 필요 없습니다.',
          },
          {
            q: 'MacBook에서 Jarvis가 작동하나요?',
            a: 'macOS 13 이상이면 요구 사항을 충족합니다. 개발자는 M 시리즈 MacBook Air나 Pro 같은 Apple Silicon을 권장합니다. PromptQuorum은 어떤 MacBook에서도 테스트하지 않았습니다.',
          },
          {
            q: 'Jarvis (Mac)는 누가 만드나요?',
            a: 'GitHub 계정 Reezxy가 공개합니다. 저장소에는 회사 이름이 없습니다.',
          },
          {
            q: 'Jarvis (Mac)의 가격은 얼마인가요?',
            a: '무료이며 MIT 라이선스 오픈 소스입니다.',
          },
          {
            q: 'Jarvis (Mac)가 Siri를 대체할 수 있나요?',
            a: '일부만 가능합니다. Mac 명령과 로컬 대화를 처리하지만 3B 모델은 대형 클라우드 어시스턴트보다 약하고 웹 검색이 내장되어 있지 않습니다.',
          },
          {
            q: 'Loci나 직접 만든 것과 어떻게 다른가요?',
            a: 'Jarvis는 완성된 Mac용 음성 어시스턴트입니다. [Loci](/ko/power-local-llm/loci-ai-review-offline-local-ai)는 더 많은 플랫폼의 채팅 앱이고, [직접 만든 파이프라인](/ko/power-local-llm/build-local-voice-assistant-2026)은 노력이 더 들지만 통제권이 큽니다.',
          },
          {
            q: 'Mac에서 Jarvis를 내려받아 설치하려면?',
            a: '[GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant)의 v1.0.0 릴리스에서 Jarvis.dmg를 받아 응용 프로그램 폴더로 옮기고, Python 3을 준비한 뒤 첫 실행은 온라인에서 하세요.',
          },
          {
            q: 'Jarvis는 아직 유지 관리되나요?',
            a: '마지막 업데이트는 2026년 8월 27일이고 유일한 릴리스는 2026년 4월 7일입니다. 중단되었을 수 있다고 보세요.',
          },
          {
            q: 'Jarvis for Mac은 쓸 만한가요?',
            a: 'PromptQuorum은 테스트하지 않아 속도와 정확도를 평가할 수 없습니다. 문서상으로는 코드를 확인할 수 있는 무료 로컬 어시스턴트지만 설치가 개발자 수준이고 최근 업데이트가 없습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Jarvis(Mac)는 로컬 음성 인식과 로컬 언어 모델을 갖춘 무료 오픈 소스 음성 어시스턴트를 원하고 Python 기반 설치를 받아들일 수 있는 Mac 사용자를 위한 선택지입니다. 주요 단점은 2026년 8월 27일 이후 업데이트가 없고, 릴리스 파일이 소스보다 오래됐으며, 일부 기능이 인터넷을 사용한다는 점입니다. 설치 전에 [GitHub](https://github.com/Reezxy/Jarvis---Local-Voice-assistant) 페이지를 확인하세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[GitHub의 Jarvis](https://github.com/Reezxy/Jarvis---Local-Voice-assistant): README, 소스 코드, 라이선스, 커밋 기록.',
          '[릴리스 v1.0.0](https://github.com/Reezxy/Jarvis---Local-Voice-assistant/releases/tag/v1.0.0): 공개일과 앱 파일.',
          '[Jarvis 웹사이트](https://jarvis-mac.lovable.app/): 기능, 요구 사항, 가격.',
          '[isair/jarvis](https://github.com/isair/jarvis): 비교표의 별개 다중 플랫폼 프로젝트.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[Loci AI 리뷰: iPhone, Android, iPad, Mac, Windows용 오프라인 AI](/ko/power-local-llm/loci-ai-review-offline-local-ai) — 크로스플랫폼 온디바이스 AI 앱 비교.',
          '[2026년 완전 오프라인 음성 어시스턴트 만들기: Whisper + LLM + Piper](/ko/power-local-llm/build-local-voice-assistant-2026) — 직접 STT/LLM/TTS 스택을 선택하고 싶은 독자를 위한 처음부터 만드는 가이드.',
          '[2026년 로컬 Whisper STT 비교](/ko/power-local-llm/local-whisper-stt-comparison) — 이런 파이프라인에서 사용되는 Speech-to-Text 레이어를 자세히 살펴봅니다.',
          '[2026년 로컬 TTS 및 음성 복제: Piper vs Coqui vs XTTS v2](/ko/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — Kokoro 이외의 Text-to-Speech 옵션 비교.',
          '[2026년 Apple Silicon 로컬 LLM 가이드](/ko/local-llms/apple-silicon-local-llm-guide-2026) — Apple의 Metal GPU 프레임워크를 통해 로컬 모델을 실행하는 배경 지식.',
          '[2026년 Mac(Apple Silicon)에서 Ollama 설정](/ko/local-llms/ollama-on-mac-apple-silicon-setup-2026) — Jarvis 같은 패키지 앱 없이 Mac에서 로컬 모델을 실행하고 싶은 독자를 위한 가이드.',
        ],
      },
    },
  },
}
