// Voz Review: on-device speech-recognition SDK (Swift, Kotlin, JavaScript) with compressed NVIDIA Parakeet TDT 0.6B v3 weights, 25 European languages, word timestamps; CLI route via the separate Desert Ant CLI
// Slug: voz-review
// Facts read 2026-12-22 from huggingface.co/desert-ant-labs/voz, github.com/Desert-Ant-Labs/desert-ant-core (README, docs/models/voz.md, docs/setup.md, GitHub API), github.com/Desert-Ant-Labs/desert-ant-cli (README), desertant.com, license.desertant.com/terms and desertant.com/privacy. Not hands-on tested, no network capture.
// Stale-project warning is OFF (SDK release 7.0.3 and last push on 2026-12-20). HQ flag NL from the privacy policy (registered seat Amsterdam, the Netherlands).
// Speed and accuracy figures are the project's own and are attributed as such; no star counts typed in the text. Voz is free (development use and up to 100,000 monthly licences), so no local-currency prices apply (currency n/a in all locales).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/voz-review-hero-en.webp",
    title: "Voz Review: On-Device Speech Recognition SDK for 25 European Languages",
    seoTitle: "Voz Review: On-Device Speech-to-Text SDK in 25 Languages",
    intro: "Voz is an on-device speech recognition SDK with word-level timestamps from Desert Ant Labs, for Apple devices, Android, Windows, Linux and the browser. It is a tool for app developers, with a command-line route through the separate Desert Ant CLI. Below you find setup, hardware requirements, usage examples, licence, privacy and limits from the project’s own documentation.",
    metaDescription: "Voz: on-device speech-to-text with word timestamps in 25 European languages, plus a command line that writes captions. Setup, licence and limits.",
    twitterDescription: "Voz: on-device speech-to-text with word timestamps in 25 European languages, plus a command line that writes captions. Setup, licence and limits.",
    audience: "Developers who want speech-to-text inside an iOS, Android, desktop or web app where, according to the project, audio is not sent to a cloud service, and readers who want the languages, licence and limits first.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "voz review",
    targetKeywords: [
      "voz review",
      "voz speech recognition",
      "desert ant labs voz",
      "on-device speech recognition sdk",
      "voz parakeet"
    ],
    current_models_mentioned: [
      "Parakeet TDT 0.6B v3"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Voz transcribes speech on the device with a timestamp for every word, and the companion [Desert Ant CLI](https://github.com/Desert-Ant-Labs/desert-ant-cli) turns a recording into SRT or VTT captions with one command, according to the project.** It covers 25 European languages. It is a developer SDK, source-available and free for development and up to 100,000 monthly licences.",
    quickAnswerTop: {
      en: {
        question: "Does Voz transcribe speech on my device without the cloud?",
        answer: "According to the project, yes: the model downloads on first use and transcription runs on the device, so audio does not leave it. Voz is an SDK for developers; people without code can try it through the separate Desert Ant CLI. It covers 25 European languages and no Japanese, Chinese, Korean or Arabic.",
        bullets: [
          "Source-available licence; free for development and up to 100,000 monthly licences, production use needs an API key.",
          "Swift, Kotlin and JavaScript SDKs for iOS, macOS, Android, Windows, Linux and browsers.",
          "Latest release: SDK 7.1.1 on 23 December 2026; model weights v0.7.0."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Get Voz",
        anchor: "get-it"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What Voz Does",
        anchor: "what-is-voz"
      },
      {
        label: "Speed, Accuracy and Limits",
        anchor: "speed-and-limits"
      },
      {
        label: "Privacy, Licence and Network",
        anchor: "privacy"
      },
      {
        label: "How to Set Up Voz",
        anchor: "setup"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware-requirements"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "Related Reading",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Voz is a developer SDK with compressed model weights for on-device speech recognition with word timestamps."
          },
          {
            type: "plain-terms",
            text: "A programmer adds Voz to an app, and the app turns recorded speech into text on the phone or computer. There is no Voz app to download; the command-line route is the separate Desert Ant CLI."
          }
        ],
        items: [
          "Cost: free for development; the free tier covers 100,000 monthly licences, above that you pay per licence; production use needs an API key (free keys, according to the project).",
          "Licence: Desert Ant Labs Source-Available License, not an open-source licence.",
          "Languages: 25 European languages; no automatic language detection.",
          "Platforms: iOS, iPadOS, macOS, tvOS, visionOS, Android, Linux, Windows and browsers; not Node.",
          "Latest release: SDK 7.1.1 on 23 December 2026; last repository update the same day."
        ],
        callouts: [
          {
            type: "note",
            text: "This review is based on the project’s documentation, read on 22 December 2026 and 1 January 2027. Voz was not hands-on tested."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get Voz",
        content: [
          "**Voz is added to an app as a dependency; there is no installer for Voz alone.** The project documents a Swift package, a Gradle dependency and an npm package, and a command-line route through the separate Desert Ant CLI.",
          "Install lines from the project: `npm i @desert-ant-labs/voz` for JavaScript, `implementation(\"ai.desertant:voz\")` for Kotlin (with the `ai.desertant:bom` platform), the Swift package `desert-ant-core` with the `Voz` product, and `da voz talk.mp4 -t` after installing the CLI."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[desertant.com](https://desertant.com)"
          },
          {
            Item: "Model card",
            Link: "[Voz on Hugging Face](https://huggingface.co/desert-ant-labs/voz)"
          },
          {
            Item: "Source code",
            Link: "[desert-ant-core on GitHub](https://github.com/Desert-Ant-Labs/desert-ant-core)"
          },
          {
            Item: "Voz documentation",
            Link: "[Voz documentation](https://github.com/Desert-Ant-Labs/desert-ant-core/blob/main/docs/models/voz.md)"
          },
          {
            Item: "Command line",
            Link: "[Desert Ant CLI](https://github.com/Desert-Ant-Labs/desert-ant-cli)"
          },
          {
            Item: "Release",
            Link: "[SDK 7.1.1](https://github.com/Desert-Ant-Labs/desert-ant-core/releases/tag/v7.1.1)"
          },
          {
            Item: "Terms",
            Link: "[Terms of Service](https://license.desertant.com/terms)"
          }
        ],
        note: "Voz has no consumer app of its own. According to the README, Apple platforms need iOS 18 or macOS 15 or later with Swift 6.2, and Android needs API level 24 and Kotlin 2.3."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "Voz"
        ],
        rows: [
          {
            Attribute: "Version",
            Voz: "SDK 7.1.1, model weights v0.7.0"
          },
          {
            Attribute: "Released",
            Voz: "23 December 2026"
          },
          {
            Attribute: "Licence",
            Voz: "Source-available, not open source"
          },
          {
            Attribute: "Platforms",
            Voz: "Apple, Android, Windows, Linux, browser"
          },
          {
            Attribute: "Price",
            Voz: "Free tier, 100,000 monthly licences"
          },
          {
            Attribute: "Languages",
            Voz: "25 European languages"
          },
          {
            Attribute: "Model",
            Voz: "NVIDIA Parakeet TDT 0.6B v3, compressed"
          },
          {
            Attribute: "Maker",
            Voz: "Desert Ant Labs B.V., Netherlands"
          }
        ]
      },
      whatIs: {
        id: "what-is-voz",
        title: "What Voz Does",
        content: [
          "**Voz turns recorded speech into text with a timestamp for every word, on the device.** According to the project it is NVIDIA’s Parakeet TDT 0.6B v3 model, converted and compressed to run on phones, laptops and in the browser. It works through a recording window by window, so a long file needs no more memory than a short one.",
          "**Developers call it from Swift, Kotlin or JavaScript.** The SDK downloads the model on first use and keeps it on the device. The documentation also describes vocabulary hints for names and jargon in Swift and Kotlin, and live sessions on Apple platforms.",
          "**Voz is one of many models in Desert Ant Core,** next to models for speech enhancement, filler-word detection, speaker labelling and language identification. The documentation recommends the language-identification model for checking the language first. The CLI command `da voz talk.mp4 -t` prints a transcript with a time on each line."
        ]
      },
      details: {
        id: "speed-and-limits",
        title: "Speed, Accuracy and Limits",
        content: [
          "**The speed and accuracy figures below are the project’s own.**"
        ],
        columns: [
          "Item",
          "What the project says",
          "Limit"
        ],
        rows: [
          {
            Item: "Speed on iPhone",
            "What the project says": "10 min of audio in 1.35 s (iPhone 17 Pro)",
            Limit: "Apple chip; not valid for other devices"
          },
          {
            Item: "Speed on Android",
            "What the project says": "5 min in 6.96 s (Snapdragon 7 Gen 4)",
            Limit: "CPU only; far slower than Apple"
          },
          {
            Item: "Raspberry Pi 5",
            "What the project says": "5 min in 13.6 s",
            Limit: "About 22 times real time"
          },
          {
            Item: "Accuracy",
            "What the project says": "6.43% word error rate, six benchmark sets",
            Limit: "Whisper large-v3-turbo: 7.00%"
          },
          {
            Item: "Real recordings",
            "What the project says": "Meetings and podcasts about 8–11%",
            Limit: "Expect to check about one word in ten"
          },
          {
            Item: "Languages",
            "What the project says": "25; no automatic detection",
            Limit: "Other languages give fluent, wrong text"
          },
          {
            Item: "Browser",
            "What the project says": "399 MB download, 1.1 GB memory in Chrome",
            Limit: "Needs 1.2 GB; no Node"
          }
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacy, Licence and Network",
        content: [
          "**According to the project, audio is transcribed on the device and does not leave it, but the SDK contacts Desert Ant Labs for model downloads and licence checks.**"
        ],
        items: [
          "The model is downloaded on first use from Hugging Face or from Desert Ant Labs’ own servers, which see the downloader’s IP address, according to the [privacy policy](https://desertant.com/privacy).",
          "A licence check sends an install ID, the app identifier, model and SDK versions, the platform and the API key if set; the [terms](https://license.desertant.com/terms) say it never sends inputs, outputs or users’ content.",
          "Development use needs no API key. Production use without a valid key breaches the terms, and the README says keys are free.",
          "The licence is source-available: the code can be read, but use is governed by the Desert Ant Labs licence, and removing or interfering with the licence check is not allowed. An app that ships the models credits Desert Ant Labs.",
          "The maker is Desert Ant Labs B.V.; the privacy policy gives its registered seat as Amsterdam, the Netherlands, and the terms apply Dutch law with the courts of Amsterdam."
        ]
      },
      setup: {
        id: "setup",
        title: "How to Set Up Voz",
        numberedItems: [
          "To try it without writing code, install the CLI on an Apple silicon Mac or on Linux with `curl -fsSL https://desertant.com/install.sh | sh`, or on Windows with `irm https://desertant.com/install.ps1 | iex` in PowerShell.",
          "Transcribe a file with `da voz talk.mp4 -t` to get a time on each line. The model is downloaded on first use.",
          "For your own app, add the Swift package, the Gradle dependency or `npm i @desert-ant-labs/voz`.",
          "Download the model during onboarding with `Voz.download()` so the first transcription does not wait.",
          "Before going to production, get a free API key from platform.desertant.com and set it before the first model loads."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware Requirements",
        items: [
          "**Apple:** iOS 18, macOS 15, tvOS 18 or visionOS 2 and later, with Swift 6.2.",
          "**Android:** API level 24 or higher, Kotlin 2.3 or later, arm64-v8a or x86_64.",
          "**Windows:** 64-bit; the GPU is used on an Intel Arc 140V or AMD Radeon 820M, otherwise the CPU.",
          "**Browser:** Chrome or Edge 91+, Firefox 114+ or Safari 16.4+, with about 1.2 GB of memory available."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Captions:** `da voz talk.mp4 --srt` writes talk.srt; `--vtt --txt` writes both other formats.",
          "**Speaker names:** `da voz talk.mp4 --speakers --names \"Anna,Ben\"` labels each line, naming speakers in the order they first speak.",
          "**Names and jargon:** in Swift and Kotlin, pass a short `vocabulary` list to steer spellings."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Feeding an unsupported language.** The result is fluent but wrong text, with no error; check the language first with the Ear model.",
          "**Mixed-language recordings.** An open [bug report](https://github.com/Desert-Ant-Labs/desert-ant-core/issues/245) says Voz can follow a language switch mid-recording, so a French caption can come out in English (user report).",
          "**Calling it from Node.js.** For JavaScript, Voz runs only in the browser; on a server, use the Swift SDK.",
          "**A long vocabulary list.** The documentation says a long generic list makes transcripts worse."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Voz vs. Alternatives",
        content: [
          "These speech-to-text tools are also in the directory."
        ],
        columns: [
          "Tool",
          "Pick it when",
          "Price"
        ],
        rows: [
          {
            Tool: "Voz",
            "Pick it when": "You build an app and want small on-device models with word timestamps",
            Price: "Free tier"
          },
          {
            Tool: "[faster-whisper](/power-local-llm/faster-whisper-review)",
            "Pick it when": "You want a Python library for Whisper models",
            Price: "Free"
          },
          {
            Tool: "[whisper.cpp](/power-local-llm/whisper-cpp-review)",
            "Pick it when": "You want local Whisper transcription tuned for CPU and GPU",
            Price: "Free"
          },
          {
            Tool: "[SpeechBrain](/power-local-llm/speechbrain-review)",
            "Pick it when": "You want a PyTorch toolkit for several speech tasks",
            Price: "Free"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Voz free?",
            a: "Voz is free for development, and the terms include 100,000 monthly licences each month at no charge; above that you pay per licence. Production use needs an API key, and the licence is source-available, not open source."
          },
          {
            q: "Which languages does Voz support?",
            a: "25 European languages: Bulgarian, Croatian, Czech, Danish, Dutch, English, Estonian, Finnish, French, German, Greek, Hungarian, Italian, Latvian, Lithuanian, Maltese, Polish, Portuguese, Romanian, Russian, Slovak, Slovenian, Spanish, Swedish and Ukrainian. Japanese, Chinese, Korean and Arabic are not on the list, and Voz does not detect the language, so audio in an unsupported language comes back as fluent but wrong text, according to the documentation."
          },
          {
            q: "Is there a Voz app I can download?",
            a: "Not for Voz alone. Voz is an SDK for developers. The separate Desert Ant CLI offers `da voz` for transcribing a file in the terminal, and PromptQuorum found no desktop or mobile app for Voz."
          },
          {
            q: "Does Voz work offline?",
            a: "According to the project, transcription runs on the device. The model has to be downloaded first and licence checks contact Desert Ant Labs, so a first run needs a connection."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Voz suits developers who need speech-to-text inside their own app on Apple devices, Android, Windows, Linux or the web, in one of 25 European languages, with word timestamps and, according to the project, without sending audio to a cloud service.",
          "The reservations: it is an SDK, not an app; the licence is source-available, with a free tier of 100,000 monthly licences and an API key for production; there is no Japanese, Chinese, Korean or Arabic and no language detection; and the speed and accuracy figures are the project’s own."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Voz model card](https://huggingface.co/desert-ant-labs/voz) — languages, platforms and licence.",
          "[desert-ant-core on GitHub](https://github.com/Desert-Ant-Labs/desert-ant-core) — README and requirements.",
          "[Voz documentation](https://github.com/Desert-Ant-Labs/desert-ant-core/blob/main/docs/models/voz.md) — speed, accuracy and limitations.",
          "[SDK release 7.1.1](https://github.com/Desert-Ant-Labs/desert-ant-core/releases/tag/v7.1.1) — version and release date.",
          "[Desert Ant CLI](https://github.com/Desert-Ant-Labs/desert-ant-cli) — command-line route.",
          "[Terms of Service](https://license.desertant.com/terms) — free tier, licence check and governing law.",
          "[Privacy policy](https://desertant.com/privacy) — controller, downloads and data.",
          "[Desert Ant Labs website](https://desertant.com) — maker."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Local Voice and Speech Tools Compared](/power-local-llm/local-llm-voice-audio-compared) — speech tools side by side.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    originalSource: "https://desertant.com",
    nugget: {
      angle: "captions from a recording with one command",
      fact: "Per the project, the Desert Ant CLI command da voz writes SRT or VTT captions from a recording, with word timestamps and on-device transcription.",
      sourceUrl: "https://github.com/Desert-Ant-Labs/desert-ant-cli",
      readDate: "2027-01-01"
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/voz-review-hero-de.webp",
    title: "Voz Rezension: SDK für Spracherkennung auf dem Gerät in 25 europäischen Sprachen",
    seoTitle: "Voz Rezension: Spracherkennung auf dem Gerät, 25 Sprachen",
    intro: "Voz ist ein SDK von Desert Ant Labs für Spracherkennung auf dem Gerät mit Zeitstempeln je Wort, für Apple-Geräte, Android, Windows, Linux und den Browser. Es richtet sich an App-Entwickler; über die separate Desert Ant CLI gibt es einen Weg über die Kommandozeile. Hier finden Sie Einrichtung, Hardware-Anforderungen, Beispiele, Lizenz, Datenschutz und Grenzen aus der Projektdokumentation.",
    metaDescription: "Voz: Spracherkennung auf dem Gerät mit Wort-Zeitstempeln in 25 Sprachen, plus Kommandozeile für Untertitel. Einrichtung, Lizenz, Grenzen.",
    twitterDescription: "Voz: Spracherkennung auf dem Gerät mit Wort-Zeitstempeln in 25 Sprachen, plus Kommandozeile für Untertitel. Einrichtung, Lizenz, Grenzen.",
    audience: "Entwickler, die Sprache-zu-Text in einer iOS-, Android-, Desktop- oder Web-App nutzen wollen, wobei laut Projekt kein Audio an einen Cloud-Dienst gesendet wird, und Leser, die zuerst Sprachen, Lizenz und Grenzen kennen möchten.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "voz review",
    targetKeywords: [
      "voz test",
      "voz spracherkennung",
      "desert ant labs voz",
      "spracherkennung sdk auf dem gerät",
      "voz parakeet"
    ],
    current_models_mentioned: [
      "Parakeet TDT 0.6B v3"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Voz transkribiert Sprache auf dem Gerät mit einem Zeitstempel für jedes Wort, und die begleitende [Desert Ant CLI](https://github.com/Desert-Ant-Labs/desert-ant-cli) macht laut Projekt mit einem Befehl aus einer Aufnahme SRT- oder VTT-Untertitel.** Abgedeckt sind 25 europäische Sprachen. Es ist ein SDK für Entwickler mit einsehbarem Quellcode, kostenlos für die Entwicklung und bis 100.000 Lizenzen im Monat.",
    quickAnswerTop: {
      de: {
        question: "Transkribiert Voz Sprache auf meinem Gerät ohne Cloud?",
        answer: "Laut Projekt ja: Das Modell wird beim ersten Einsatz heruntergeladen, die Transkription läuft auf dem Gerät, das Audio verlässt es also nicht. Voz ist ein SDK für Entwickler; ohne Programmierung lässt es sich über die separate Desert Ant CLI ausprobieren. Es deckt 25 europäische Sprachen ab, aber weder Japanisch, Chinesisch, Koreanisch noch Arabisch.",
        bullets: [
          "Source-available-Lizenz; kostenlos für die Entwicklung und bis zu 100.000 Lizenzen pro Monat, für den Produktivbetrieb ist ein API-Schlüssel nötig.",
          "SDKs für Swift, Kotlin und JavaScript für iOS, macOS, Android, Windows, Linux und Browser.",
          "Aktuelle Version: SDK 7.1.1 vom 23. Dezember 2026; Modellgewichte v0.7.0."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Voz beziehen",
        anchor: "get-it"
      },
      {
        label: "Überblick",
        anchor: "at-a-glance"
      },
      {
        label: "Was Voz macht",
        anchor: "what-is-voz"
      },
      {
        label: "Tempo, Genauigkeit und Grenzen",
        anchor: "speed-and-limits"
      },
      {
        label: "Datenschutz, Lizenz und Netzwerk",
        anchor: "privacy"
      },
      {
        label: "Voz einrichten",
        anchor: "setup"
      },
      {
        label: "Hardware-Anforderungen",
        anchor: "hardware-requirements"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
        anchor: "faq"
      },
      {
        label: "Fazit",
        anchor: "verdict"
      },
      {
        label: "Quellen",
        anchor: "sources"
      },
      {
        label: "Weiterlesen",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Voz ist ein Entwickler-SDK mit komprimierten Modellgewichten für Spracherkennung auf dem Gerät mit Wortzeitstempeln."
          },
          {
            type: "plain-terms",
            text: "Ein Entwickler baut Voz in eine App ein, und die App wandelt aufgenommene Sprache auf dem Smartphone oder Computer in Text um. Eine Voz-App zum Herunterladen gibt es nicht; der Weg per Kommandozeile ist die separate Desert Ant CLI."
          }
        ],
        items: [
          "Kosten: kostenlos für die Entwicklung; die Gratisstufe umfasst 100.000 Lizenzen pro Monat, darüber zahlt man pro Lizenz; der Produktivbetrieb braucht einen API-Schlüssel (laut Projekt kostenlos).",
          "Lizenz: Desert Ant Labs Source-Available License, keine Open-Source-Lizenz.",
          "Sprachen: 25 europäische Sprachen; keine automatische Sprachidentifikation.",
          "Plattformen: iOS, iPadOS, macOS, tvOS, visionOS, Android, Linux, Windows und Browser; nicht Node.",
          "Aktuelle Version: SDK 7.1.1 vom 23. Dezember 2026; letzte Repository-Aktualisierung am selben Tag."
        ],
        callouts: [
          {
            type: "note",
            text: "Diese Rezension beruht auf der Projektdokumentation, gelesen am 22. Dezember 2026 und 1. Januar 2027. Voz wurde nicht selbst ausprobiert."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Voz beziehen",
        content: [
          "**Voz wird als Abhängigkeit in eine App eingebunden; für Voz allein gibt es keinen Installer.** Das Projekt dokumentiert ein Swift-Paket, eine Gradle-Abhängigkeit und ein npm-Paket sowie einen Weg per Kommandozeile über die separate Desert Ant CLI.",
          "Installationszeilen laut Projekt: `npm i @desert-ant-labs/voz` für JavaScript, `implementation(\"ai.desertant:voz\")` für Kotlin (mit der Plattform `ai.desertant:bom`), das Swift-Paket `desert-ant-core` mit dem Produkt `Voz` und `da voz talk.mp4 -t` nach der Installation der CLI."
        ],
        columns: [
          "Eintrag",
          "Link"
        ],
        rows: [
          {
            Eintrag: "Website",
            Link: "[desertant.com](https://desertant.com)"
          },
          {
            Eintrag: "Modellseite",
            Link: "[Voz auf Hugging Face](https://huggingface.co/desert-ant-labs/voz)"
          },
          {
            Eintrag: "Quellcode",
            Link: "[desert-ant-core auf GitHub](https://github.com/Desert-Ant-Labs/desert-ant-core)"
          },
          {
            Eintrag: "Voz-Dokumentation",
            Link: "[Voz-Dokumentation](https://github.com/Desert-Ant-Labs/desert-ant-core/blob/main/docs/models/voz.md)"
          },
          {
            Eintrag: "Kommandozeile",
            Link: "[Desert Ant CLI](https://github.com/Desert-Ant-Labs/desert-ant-cli)"
          },
          {
            Eintrag: "Version",
            Link: "[SDK 7.1.1](https://github.com/Desert-Ant-Labs/desert-ant-core/releases/tag/v7.1.1)"
          },
          {
            Eintrag: "Bedingungen",
            Link: "[Nutzungsbedingungen](https://license.desertant.com/terms)"
          }
        ],
        note: "Voz hat keine eigene Verbraucher-App. Laut README brauchen Apple-Plattformen iOS 18 oder macOS 15 oder neuer mit Swift 6.2, Android braucht API-Level 24 und Kotlin 2.3."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Überblick",
        columns: [
          "Merkmal",
          "Voz"
        ],
        rows: [
          {
            Merkmal: "Version",
            Voz: "SDK 7.1.1, Modellgewichte v0.7.0"
          },
          {
            Merkmal: "Veröffentlicht",
            Voz: "23. Dezember 2026"
          },
          {
            Merkmal: "Lizenz",
            Voz: "Source-available, nicht Open Source"
          },
          {
            Merkmal: "Plattformen",
            Voz: "Apple, Android, Windows, Linux, Browser"
          },
          {
            Merkmal: "Preis",
            Voz: "Gratisstufe, 100.000 Lizenzen pro Monat"
          },
          {
            Merkmal: "Sprachen",
            Voz: "25 europäische Sprachen"
          },
          {
            Merkmal: "Modell",
            Voz: "NVIDIA Parakeet TDT 0.6B v3, komprimiert"
          },
          {
            Merkmal: "Hersteller",
            Voz: "Desert Ant Labs B.V., Niederlande"
          }
        ]
      },
      whatIs: {
        id: "what-is-voz",
        title: "Was Voz macht",
        content: [
          "**Voz wandelt aufgenommene Sprache auf dem Gerät in Text mit einem Zeitstempel pro Wort um.** Laut Projekt handelt es sich um NVIDIAs Modell Parakeet TDT 0.6B v3, umgewandelt und komprimiert für Smartphones, Laptops und den Browser. Voz arbeitet eine Aufnahme Fenster für Fenster ab, sodass eine lange Datei nicht mehr Speicher braucht als eine kurze.",
          "**Entwickler rufen es aus Swift, Kotlin oder JavaScript auf.** Das SDK lädt das Modell beim ersten Einsatz herunter und behält es auf dem Gerät. Die Dokumentation beschreibt außerdem Vokabelhinweise für Namen und Fachbegriffe in Swift und Kotlin sowie Live-Sitzungen auf Apple-Plattformen.",
          "**Voz ist eines von vielen Modellen in Desert Ant Core,** neben Modellen für Sprachverbesserung, Füllwort-Erkennung, Sprecherzuordnung und Sprachidentifikation. Die Dokumentation empfiehlt, die Sprache zuerst mit dem Modell zur Sprachidentifikation zu prüfen. Der CLI-Befehl `da voz talk.mp4 -t` gibt ein Transkript mit einer Zeit pro Zeile aus."
        ]
      },
      details: {
        id: "speed-and-limits",
        title: "Tempo, Genauigkeit und Grenzen",
        content: [
          "**Die Angaben zu Tempo und Genauigkeit unten stammen vom Projekt.**"
        ],
        columns: [
          "Punkt",
          "Angabe des Projekts",
          "Grenze"
        ],
        rows: [
          {
            Punkt: "Tempo auf dem iPhone",
            "Angabe des Projekts": "10 Min. Audio in 1,35 s (iPhone 17 Pro)",
            Grenze: "Apple-Chip; nicht auf andere Geräte übertragbar"
          },
          {
            Punkt: "Tempo auf Android",
            "Angabe des Projekts": "5 Min. in 6,96 s (Snapdragon 7 Gen 4)",
            Grenze: "Nur CPU; deutlich langsamer als Apple"
          },
          {
            Punkt: "Raspberry Pi 5",
            "Angabe des Projekts": "5 Min. in 13,6 s",
            Grenze: "Etwa 22-fache Echtzeit"
          },
          {
            Punkt: "Genauigkeit",
            "Angabe des Projekts": "6,43 % Wortfehlerrate, sechs Benchmarks",
            Grenze: "Whisper large-v3-turbo: 7,00 %"
          },
          {
            Punkt: "Echte Aufnahmen",
            "Angabe des Projekts": "Meetings und Podcasts etwa 8–11 %",
            Grenze: "Etwa jedes zehnte Wort prüfen"
          },
          {
            Punkt: "Sprachen",
            "Angabe des Projekts": "25; keine automatische Erkennung",
            Grenze: "Andere Sprachen liefern flüssigen, falschen Text"
          },
          {
            Punkt: "Browser",
            "Angabe des Projekts": "399 MB Download, 1,1 GB Speicher in Chrome",
            Grenze: "Braucht 1,2 GB; kein Node"
          }
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenschutz, Lizenz und Netzwerk",
        content: [
          "**Laut Projekt wird das Audio auf dem Gerät transkribiert und verlässt es nicht, doch das SDK kontaktiert Desert Ant Labs für Modell-Downloads und Lizenzprüfungen.**"
        ],
        items: [
          "Das Modell wird beim ersten Einsatz von Hugging Face oder von Desert Ant Labs’ eigenen Servern geladen; diese sehen laut [Datenschutzerklärung](https://desertant.com/privacy) die IP-Adresse des Herunterladenden.",
          "Eine Lizenzprüfung sendet eine Installations-ID, die App-Kennung, Modell- und SDK-Versionen, die Plattform und gegebenenfalls den API-Schlüssel; laut den [Bedingungen](https://license.desertant.com/terms) sendet sie nie Eingaben, Ausgaben oder Inhalte der Nutzer.",
          "Für die Entwicklung ist kein API-Schlüssel nötig. Produktivbetrieb ohne gültigen Schlüssel verstößt gegen die Bedingungen; laut README sind Schlüssel kostenlos.",
          "Die Lizenz ist source-available: Der Code ist lesbar, die Nutzung richtet sich aber nach der Lizenz von Desert Ant Labs, und das Entfernen oder Umgehen der Lizenzprüfung ist nicht erlaubt. Eine App, die die Modelle mitliefert, nennt Desert Ant Labs als Urheber.",
          "Hersteller ist Desert Ant Labs B.V.; die Datenschutzerklärung nennt als Sitz Amsterdam, Niederlande, und die Bedingungen unterstehen niederländischem Recht mit Gerichtsstand Amsterdam."
        ]
      },
      setup: {
        id: "setup",
        title: "Voz einrichten",
        numberedItems: [
          "Zum Ausprobieren ohne eigenen Code die CLI installieren: auf einem Mac mit Apple-Chip oder unter Linux mit `curl -fsSL https://desertant.com/install.sh | sh`, unter Windows in PowerShell mit `irm https://desertant.com/install.ps1 | iex`.",
          "Eine Datei mit `da voz talk.mp4 -t` transkribieren; jede Zeile erhält eine Zeitangabe. Das Modell wird beim ersten Mal geladen.",
          "Für die eigene App das Swift-Paket, die Gradle-Abhängigkeit oder `npm i @desert-ant-labs/voz` einbinden.",
          "Das Modell beim Onboarding mit `Voz.download()` laden, damit die erste Transkription nicht wartet.",
          "Vor dem Produktivbetrieb einen kostenlosen API-Schlüssel von platform.desertant.com holen und vor dem ersten Modellstart setzen."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware-Anforderungen",
        items: [
          "**Apple:** ab iOS 18, macOS 15, tvOS 18 oder visionOS 2, mit Swift 6.2.",
          "**Android:** API-Level 24 oder höher, Kotlin ab 2.3, arm64-v8a oder x86_64.",
          "**Windows:** 64 Bit; die GPU wird auf Intel Arc 140V oder AMD Radeon 820M genutzt, sonst die CPU.",
          "**Browser:** Chrome oder Edge ab 91, Firefox ab 114 oder Safari ab 16.4, mit rund 1,2 GB freiem Arbeitsspeicher."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Untertitel:** `da voz talk.mp4 --srt` schreibt talk.srt; `--vtt --txt` erzeugt die beiden anderen Formate.",
          "**Sprechernamen:** `da voz talk.mp4 --speakers --names \"Anna,Ben\"` kennzeichnet jede Zeile; die Namen gelten in der Reihenfolge des ersten Auftretens.",
          "**Namen und Fachbegriffe:** In Swift und Kotlin steuert eine kurze `vocabulary`-Liste die Schreibweise."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Nicht unterstützte Sprache einspeisen.** Heraus kommt flüssiger, aber falscher Text ohne Fehlermeldung; prüfen Sie die Sprache vorher mit dem Modell Ear.",
          "**Aufnahmen mit mehreren Sprachen.** Ein offener [Fehlerbericht](https://github.com/Desert-Ant-Labs/desert-ant-core/issues/245) meldet, dass Voz einem Sprachwechsel folgen kann, sodass eine französische Untertitelzeile auf Englisch erscheint (Nutzerbericht).",
          "**Aufruf aus Node.js.** Für JavaScript läuft Voz nur im Browser; auf einem Server nehmen Sie das Swift-SDK.",
          "**Lange Wortliste.** Laut Dokumentation verschlechtert eine lange allgemeine Liste die Transkripte."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Voz im Vergleich",
        content: [
          "Diese Spracherkennungs-Werkzeuge stehen ebenfalls im Verzeichnis."
        ],
        columns: [
          "Werkzeug",
          "Wählen, wenn",
          "Preis"
        ],
        rows: [
          {
            Werkzeug: "Voz",
            "Wählen, wenn": "Sie eine App bauen und kleine Modelle auf dem Gerät mit Wortzeitstempeln wollen",
            Preis: "Gratisstufe"
          },
          {
            Werkzeug: "[faster-whisper](/de/power-local-llm/faster-whisper-review)",
            "Wählen, wenn": "Sie eine Python-Bibliothek für Whisper-Modelle wollen",
            Preis: "Kostenlos"
          },
          {
            Werkzeug: "[whisper.cpp](/de/power-local-llm/whisper-cpp-review)",
            "Wählen, wenn": "Sie lokale Whisper-Transkription für CPU und GPU wollen",
            Preis: "Kostenlos"
          },
          {
            Werkzeug: "[SpeechBrain](/de/power-local-llm/speechbrain-review)",
            "Wählen, wenn": "Sie ein PyTorch-Toolkit für mehrere Sprachaufgaben wollen",
            Preis: "Kostenlos"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Ist Voz kostenlos?",
            a: "Voz ist für die Entwicklung kostenlos, und laut Bedingungen sind jeden Monat 100.000 Lizenzen ohne Gebühr enthalten; darüber zahlt man pro Lizenz. Der Produktivbetrieb braucht einen API-Schlüssel, und die Lizenz ist source-available, nicht Open Source."
          },
          {
            q: "Welche Sprachen unterstützt Voz?",
            a: "25 europäische Sprachen: Bulgarisch, Kroatisch, Tschechisch, Dänisch, Niederländisch, Englisch, Estnisch, Finnisch, Französisch, Deutsch, Griechisch, Ungarisch, Italienisch, Lettisch, Litauisch, Maltesisch, Polnisch, Portugiesisch, Rumänisch, Russisch, Slowakisch, Slowenisch, Spanisch, Schwedisch und Ukrainisch. Japanisch, Chinesisch, Koreanisch und Arabisch stehen nicht auf der Liste, und Voz erkennt die Sprache nicht selbst; Audio in einer nicht unterstützten Sprache kommt laut Dokumentation als flüssiger, aber falscher Text zurück."
          },
          {
            q: "Gibt es eine Voz-App zum Herunterladen?",
            a: "Nicht für Voz allein. Voz ist ein SDK für Entwickler. Die separate Desert Ant CLI bietet `da voz`, um eine Datei im Terminal zu transkribieren, und PromptQuorum hat keine Desktop- oder Mobil-App für Voz gefunden."
          },
          {
            q: "Funktioniert Voz offline?",
            a: "Laut Projekt läuft die Transkription auf dem Gerät. Das Modell muss zuerst heruntergeladen werden, und Lizenzprüfungen kontaktieren Desert Ant Labs, der erste Start braucht also eine Verbindung."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "Voz eignet sich für Entwickler, die Sprache-zu-Text in der eigenen App auf Apple-Geräten, Android, Windows, Linux oder im Web brauchen, in einer von 25 europäischen Sprachen, mit Wortzeitstempeln und laut Projekt ohne Audio an einen Cloud-Dienst zu senden.",
          "Die Vorbehalte: Es ist ein SDK und keine App; die Lizenz erlaubt Einblick in den Code, ist aber nicht Open Source, mit kostenloser Stufe bis 100.000 Lizenzen im Monat und API-Schlüssel für den Produktivbetrieb; Japanisch, Chinesisch, Koreanisch und Arabisch fehlen, eine automatische Erkennung der Sprache gibt es nicht; Tempo- und Genauigkeitswerte stammen vom Projekt."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Voz-Modellseite](https://huggingface.co/desert-ant-labs/voz) — Sprachen, Plattformen und Lizenz.",
          "[desert-ant-core auf GitHub](https://github.com/Desert-Ant-Labs/desert-ant-core) — README und Voraussetzungen.",
          "[Voz-Dokumentation](https://github.com/Desert-Ant-Labs/desert-ant-core/blob/main/docs/models/voz.md) — Tempo, Genauigkeit und Einschränkungen.",
          "[SDK-Version 7.1.1](https://github.com/Desert-Ant-Labs/desert-ant-core/releases/tag/v7.1.1) — Version und Veröffentlichungsdatum.",
          "[Desert Ant CLI](https://github.com/Desert-Ant-Labs/desert-ant-cli) — Weg per Kommandozeile.",
          "[Nutzungsbedingungen](https://license.desertant.com/terms) — Gratisstufe, Lizenzprüfung und anwendbares Recht.",
          "[Datenschutzerklärung](https://desertant.com/privacy) — Verantwortlicher, Downloads und Daten.",
          "[Website von Desert Ant Labs](https://desertant.com) — Hersteller."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Lokale Sprach- und Audiowerkzeuge im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared) — Sprachwerkzeuge nebeneinander.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/voz-review-hero-es.webp",
    title: "Reseña de Voz: SDK de reconocimiento de voz en el dispositivo para 25 idiomas europeos",
    seoTitle: "Reseña de Voz: SDK de voz a texto en el dispositivo",
    intro: "Voz es un SDK de reconocimiento de voz en el dispositivo con marcas de tiempo por palabra, de Desert Ant Labs, para equipos Apple, Android, Windows, Linux y el navegador. Está pensado para desarrolladores de apps y tiene una vía por terminal mediante la Desert Ant CLI, aparte. Abajo tienes la instalación, los requisitos, ejemplos, licencia, privacidad y límites según la documentación del proyecto.",
    metaDescription: "Voz: voz a texto en el dispositivo con marcas por palabra en 25 idiomas y subtítulos desde la terminal. Instalación, licencia y límites.",
    twitterDescription: "Voz: voz a texto en el dispositivo con marcas por palabra en 25 idiomas y subtítulos desde la terminal. Instalación, licencia y límites.",
    audience: "Desarrolladores que quieren voz a texto dentro de una app para iOS, Android, escritorio o web donde, según el proyecto, el audio no se envía a un servicio en la nube, y lectores que quieren conocer primero los idiomas, la licencia y los límites.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "voz review",
    targetKeywords: [
      "reseña voz",
      "voz reconocimiento de voz",
      "desert ant labs voz",
      "sdk reconocimiento de voz en el dispositivo",
      "voz parakeet"
    ],
    current_models_mentioned: [
      "Parakeet TDT 0.6B v3"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Voz transcribe el habla en el dispositivo con una marca de tiempo por palabra, y la [Desert Ant CLI](https://github.com/Desert-Ant-Labs/desert-ant-cli) que la acompaña convierte una grabación en subtítulos SRT o VTT con un solo comando, según el proyecto.** Cubre 25 idiomas europeos. Es un SDK para desarrolladores, de código visible, gratis para desarrollar y hasta 100.000 licencias al mes.",
    quickAnswerTop: {
      es: {
        question: "¿Voz transcribe voz en mi dispositivo sin la nube?",
        answer: "Según el proyecto, sí: el modelo se descarga en el primer uso y la transcripción se ejecuta en el dispositivo, por lo que el audio no sale de él. Voz es un SDK para desarrolladores; quien no programe puede probarlo con la Desert Ant CLI, que es un proyecto aparte. Cubre 25 idiomas europeos y no incluye japonés, chino, coreano ni árabe.",
        bullets: [
          "Licencia de código disponible; gratis para desarrollo y hasta 100.000 licencias mensuales, el uso en producción requiere una clave de API.",
          "SDK para Swift, Kotlin y JavaScript en iOS, macOS, Android, Windows, Linux y navegadores.",
          "Última versión revisada: SDK 7.1.1 del 23 de diciembre de 2026; pesos del modelo v0.7.0."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obtener Voz",
        anchor: "get-it"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace Voz",
        anchor: "what-is-voz"
      },
      {
        label: "Velocidad, precisión y límites",
        anchor: "speed-and-limits"
      },
      {
        label: "Privacidad, licencia y red",
        anchor: "privacy"
      },
      {
        label: "Cómo configurar Voz",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Errores comunes",
        anchor: "common-mistakes"
      },
      {
        label: "Alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Preguntas frecuentes",
        anchor: "faq"
      },
      {
        label: "Veredicto",
        anchor: "verdict"
      },
      {
        label: "Fuentes",
        anchor: "sources"
      },
      {
        label: "Lecturas relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Voz es un SDK para desarrolladores con pesos de modelo comprimidos para reconocimiento de voz en el dispositivo con marcas de tiempo por palabra."
          },
          {
            type: "plain-terms",
            text: "Un programador añade Voz a una app y la app convierte voz grabada en texto en el teléfono o el ordenador. No hay una app de Voz que descargar; la vía por línea de comandos es la Desert Ant CLI, un proyecto aparte."
          }
        ],
        items: [
          "Coste: gratis para desarrollo; el nivel gratuito cubre 100.000 licencias mensuales y por encima se paga por licencia; el uso en producción requiere una clave de API (gratuita, según el proyecto).",
          "Licencia: Desert Ant Labs Source-Available License, no es una licencia de código abierto.",
          "Idiomas: 25 idiomas europeos; sin detección automática del idioma.",
          "Plataformas: iOS, iPadOS, macOS, tvOS, visionOS, Android, Linux, Windows y navegadores; no Node.",
          "Última versión revisada: SDK 7.1.1 del 23 de diciembre de 2026; última actualización del repositorio ese mismo día."
        ],
        callouts: [
          {
            type: "note",
            text: "Esta reseña se basa en la documentación del proyecto, leída el 22 de diciembre de 2026 y el 1 de enero de 2027. No hemos probado Voz."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtener Voz",
        content: [
          "**Voz se añade a una app como dependencia; no hay instalador solo para Voz.** El proyecto documenta un paquete de Swift, una dependencia de Gradle y un paquete de npm, además de una vía por línea de comandos mediante la Desert Ant CLI, un proyecto aparte.",
          "Líneas de instalación del proyecto: `npm i @desert-ant-labs/voz` para JavaScript, `implementation(\"ai.desertant:voz\")` para Kotlin (con la plataforma `ai.desertant:bom`), el paquete de Swift `desert-ant-core` con el producto `Voz` y `da voz talk.mp4 -t` tras instalar la CLI."
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Sitio web",
            Enlace: "[desertant.com](https://desertant.com)"
          },
          {
            Elemento: "Ficha del modelo",
            Enlace: "[Voz en Hugging Face](https://huggingface.co/desert-ant-labs/voz)"
          },
          {
            Elemento: "Código fuente",
            Enlace: "[desert-ant-core en GitHub](https://github.com/Desert-Ant-Labs/desert-ant-core)"
          },
          {
            Elemento: "Documentación de Voz",
            Enlace: "[Documentación de Voz](https://github.com/Desert-Ant-Labs/desert-ant-core/blob/main/docs/models/voz.md)"
          },
          {
            Elemento: "Línea de comandos",
            Enlace: "[Desert Ant CLI](https://github.com/Desert-Ant-Labs/desert-ant-cli)"
          },
          {
            Elemento: "Versión",
            Enlace: "[SDK 7.1.1](https://github.com/Desert-Ant-Labs/desert-ant-core/releases/tag/v7.1.1)"
          },
          {
            Elemento: "Términos",
            Enlace: "[Términos del servicio](https://license.desertant.com/terms)"
          }
        ],
        note: "Voz no tiene una app propia para el público general. Según el README, las plataformas Apple requieren iOS 18 o macOS 15 o posterior con Swift 6.2, y Android requiere el nivel de API 24 y Kotlin 2.3."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "Voz"
        ],
        rows: [
          {
            Atributo: "Versión",
            Voz: "SDK 7.1.1, pesos del modelo v0.7.0"
          },
          {
            Atributo: "Publicada",
            Voz: "23 de diciembre de 2026"
          },
          {
            Atributo: "Licencia",
            Voz: "Código disponible, no abierto"
          },
          {
            Atributo: "Plataformas",
            Voz: "Apple, Android, Windows, Linux, navegador"
          },
          {
            Atributo: "Precio",
            Voz: "Nivel gratuito, 100.000 licencias al mes"
          },
          {
            Atributo: "Idiomas",
            Voz: "25 idiomas europeos"
          },
          {
            Atributo: "Modelo",
            Voz: "NVIDIA Parakeet TDT 0.6B v3, comprimido"
          },
          {
            Atributo: "Creador",
            Voz: "Desert Ant Labs B.V., Países Bajos"
          }
        ]
      },
      whatIs: {
        id: "what-is-voz",
        title: "Qué hace Voz",
        content: [
          "**Voz convierte voz grabada en texto con una marca de tiempo por palabra, en el dispositivo.** Según el proyecto, es el modelo Parakeet TDT 0.6B v3 de NVIDIA, convertido y comprimido para funcionar en teléfonos, portátiles y en el navegador. Procesa la grabación ventana a ventana, de modo que un archivo largo no necesita más memoria que uno corto.",
          "**Los desarrolladores lo usan desde Swift, Kotlin o JavaScript.** El SDK descarga el modelo en el primer uso y lo conserva en el dispositivo. La documentación describe además pistas de vocabulario para nombres y jerga en Swift y Kotlin, y sesiones en vivo en plataformas Apple.",
          "**Voz es uno de los muchos modelos de Desert Ant Core,** junto a modelos de mejora de voz, detección de muletillas, etiquetado de hablantes e identificación de idioma. La documentación recomienda comprobar primero el idioma con el modelo de identificación de idioma. El comando de la CLI `da voz talk.mp4 -t` imprime una transcripción con la hora en cada línea."
        ]
      },
      details: {
        id: "speed-and-limits",
        title: "Velocidad, precisión y límites",
        content: [
          "**Las cifras de velocidad y precisión de abajo son del propio proyecto.**"
        ],
        columns: [
          "Aspecto",
          "Lo que dice el proyecto",
          "Límite"
        ],
        rows: [
          {
            Aspecto: "Velocidad en iPhone",
            "Lo que dice el proyecto": "10 min de audio en 1,35 s (iPhone 17 Pro)",
            "Límite": "Chip de Apple; no se extrapola a otros"
          },
          {
            Aspecto: "Velocidad en Android",
            "Lo que dice el proyecto": "5 min en 6,96 s (Snapdragon 7 Gen 4)",
            "Límite": "Solo CPU; mucho más lento que Apple"
          },
          {
            Aspecto: "Raspberry Pi 5",
            "Lo que dice el proyecto": "5 min en 13,6 s",
            "Límite": "Unas 22 veces el tiempo real"
          },
          {
            Aspecto: "Precisión",
            "Lo que dice el proyecto": "6,43 % de tasa de error, seis conjuntos",
            "Límite": "Whisper large-v3-turbo: 7,00 %"
          },
          {
            Aspecto: "Grabaciones reales",
            "Lo que dice el proyecto": "Reuniones y pódcast, 8–11 % aprox.",
            "Límite": "Revisa una de cada diez palabras"
          },
          {
            Aspecto: "Idiomas",
            "Lo que dice el proyecto": "25; sin detección automática",
            "Límite": "Otros idiomas dan texto fluido y erróneo"
          },
          {
            Aspecto: "Navegador",
            "Lo que dice el proyecto": "Descarga de 399 MB, 1,1 GB de memoria en Chrome",
            "Límite": "Requiere 1,2 GB; sin Node"
          }
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidad, licencia y red",
        content: [
          "**Según el proyecto, el audio se transcribe en el dispositivo y no sale de él, pero el SDK contacta con Desert Ant Labs para descargar modelos y comprobar la licencia.**"
        ],
        items: [
          "El modelo se descarga en el primer uso desde Hugging Face o desde los servidores de Desert Ant Labs, que ven la dirección IP de quien descarga, según la [política de privacidad](https://desertant.com/privacy).",
          "La comprobación de licencia envía un ID de instalación, el identificador de la app, las versiones del modelo y del SDK, la plataforma y la clave de API si existe; los [términos](https://license.desertant.com/terms) dicen que nunca envía entradas, salidas ni contenido de los usuarios.",
          "El desarrollo no necesita clave de API. El uso en producción sin una clave válida incumple los términos, y el README dice que las claves son gratuitas.",
          "La licencia es de código disponible: el código se puede leer, pero el uso se rige por la licencia de Desert Ant Labs, y no se permite eliminar ni interferir en la comprobación de licencia. Una app que incluye los modelos da crédito a Desert Ant Labs.",
          "El creador es Desert Ant Labs B.V.; la política de privacidad indica como sede registrada Ámsterdam, Países Bajos, y los términos aplican la ley neerlandesa con los tribunales de Ámsterdam."
        ]
      },
      setup: {
        id: "setup",
        title: "Cómo configurar Voz",
        numberedItems: [
          "Para probarlo sin escribir código, instala la CLI en un Mac con Apple silicon o en Linux con `curl -fsSL https://desertant.com/install.sh | sh`, o en Windows desde PowerShell con `irm https://desertant.com/install.ps1 | iex`.",
          "Transcribe un archivo con `da voz talk.mp4 -t` para tener la hora en cada línea. El modelo se descarga la primera vez.",
          "Para tu app, añade el paquete Swift, la dependencia de Gradle o `npm i @desert-ant-labs/voz`.",
          "Descarga el modelo en la bienvenida con `Voz.download()` para que la primera transcripción no espere.",
          "Antes de pasar a producción, consigue una clave API gratuita en platform.desertant.com y configúrala antes de cargar el primer modelo."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        items: [
          "**Apple:** iOS 18, macOS 15, tvOS 18 o visionOS 2 o posteriores, con Swift 6.2.",
          "**Android:** nivel de API 24 o superior, Kotlin 2.3 o posterior, arm64-v8a o x86_64.",
          "**Windows:** 64 bits; usa la GPU en Intel Arc 140V o AMD Radeon 820M y, en otros casos, la CPU.",
          "**Navegador:** Chrome o Edge 91+, Firefox 114+ o Safari 16.4+, con unos 1,2 GB de memoria disponible."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Subtítulos:** `da voz talk.mp4 --srt` escribe talk.srt; `--vtt --txt` genera los otros dos formatos.",
          "**Nombres de hablantes:** `da voz talk.mp4 --speakers --names \"Anna,Ben\"` etiqueta cada línea, en el orden en que hablan por primera vez.",
          "**Nombres propios y jerga:** en Swift y Kotlin, una lista `vocabulary` corta orienta la ortografía."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Dar un idioma no compatible.** Sale un texto fluido pero erróneo, sin aviso; comprueba antes el idioma con el modelo Ear.",
          "**Grabaciones en varios idiomas.** Un [informe de error](https://github.com/Desert-Ant-Labs/desert-ant-core/issues/245) abierto dice que Voz puede seguir un cambio de idioma y que un subtítulo en francés puede salir en inglés (informe de usuario).",
          "**Llamarlo desde Node.js.** En JavaScript, Voz solo funciona en el navegador; en un servidor usa el SDK de Swift.",
          "**Una lista de palabras larga.** Según la documentación, una lista genérica larga empeora las transcripciones."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Voz frente a las alternativas",
        content: [
          "Estas herramientas de voz a texto también están en el directorio."
        ],
        columns: [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        rows: [
          {
            Herramienta: "Voz",
            "Elígela si": "Creas una app y quieres modelos pequeños en el dispositivo con marcas de tiempo por palabra",
            Precio: "Nivel gratuito"
          },
          {
            Herramienta: "[faster-whisper](/es/power-local-llm/faster-whisper-review)",
            "Elígela si": "Quieres una biblioteca de Python para modelos Whisper",
            Precio: "Gratis"
          },
          {
            Herramienta: "[whisper.cpp](/es/power-local-llm/whisper-cpp-review)",
            "Elígela si": "Quieres transcripción local con Whisper optimizada para CPU y GPU",
            Precio: "Gratis"
          },
          {
            Herramienta: "[SpeechBrain](/es/power-local-llm/speechbrain-review)",
            "Elígela si": "Quieres un kit de PyTorch para varias tareas de voz",
            Precio: "Gratis"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Voz es gratis?",
            a: "Voz es gratis para desarrollo, y los términos incluyen 100.000 licencias mensuales sin coste cada mes; por encima se paga por licencia. El uso en producción requiere una clave de API, y la licencia es de código disponible, no de código abierto."
          },
          {
            q: "¿Qué idiomas admite Voz?",
            a: "25 idiomas europeos: búlgaro, croata, checo, danés, neerlandés, inglés, estonio, finés, francés, alemán, griego, húngaro, italiano, letón, lituano, maltés, polaco, portugués, rumano, ruso, eslovaco, esloveno, español, sueco y ucraniano. El japonés, el chino, el coreano y el árabe no están en la lista, y Voz no detecta el idioma, así que el audio en un idioma no admitido devuelve texto fluido pero erróneo, según la documentación."
          },
          {
            q: "¿Hay una app de Voz que pueda descargar?",
            a: "No solo para Voz. Voz es un SDK para desarrolladores. La Desert Ant CLI, un proyecto aparte, ofrece `da voz` para transcribir un archivo en la terminal, y PromptQuorum no encontró ninguna app de escritorio o móvil para Voz."
          },
          {
            q: "¿Voz funciona sin conexión?",
            a: "Según el proyecto, la transcripción se ejecuta en el dispositivo. Primero hay que descargar el modelo y las comprobaciones de licencia contactan con Desert Ant Labs, así que la primera ejecución necesita conexión."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "Voz encaja con desarrolladores que necesitan voz a texto dentro de su propia app en dispositivos Apple, Android, Windows, Linux o la web, en uno de 25 idiomas europeos, con marcas de tiempo por palabra y, según el proyecto, sin enviar audio a un servicio en la nube.",
          "Las reservas: es un SDK, no una app; la licencia permite ver el código pero no es open source, con un tramo gratuito de 100.000 licencias al mes y clave API para producción; no hay japonés, chino, coreano ni árabe, ni detección de idioma; las cifras de velocidad y precisión son del proyecto."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Ficha del modelo Voz](https://huggingface.co/desert-ant-labs/voz) — idiomas, plataformas y licencia.",
          "[desert-ant-core en GitHub](https://github.com/Desert-Ant-Labs/desert-ant-core) — README y requisitos.",
          "[Documentación de Voz](https://github.com/Desert-Ant-Labs/desert-ant-core/blob/main/docs/models/voz.md) — velocidad, precisión y limitaciones.",
          "[Versión 7.1.1 del SDK](https://github.com/Desert-Ant-Labs/desert-ant-core/releases/tag/v7.1.1) — versión y fecha de publicación.",
          "[Desert Ant CLI](https://github.com/Desert-Ant-Labs/desert-ant-cli) — vía por línea de comandos.",
          "[Términos del servicio](https://license.desertant.com/terms) — nivel gratuito, comprobación de licencia y ley aplicable.",
          "[Política de privacidad](https://desertant.com/privacy) — responsable, descargas y datos.",
          "[Sitio web de Desert Ant Labs](https://desertant.com) — creador."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Herramientas locales de voz y audio comparadas](/es/power-local-llm/local-llm-voice-audio-compared) — herramientas de voz lado a lado.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/voz-review-hero-fr.webp",
    title: "Avis Voz : SDK de reconnaissance vocale sur l’appareil pour 25 langues européennes",
    seoTitle: "Avis Voz : SDK de reconnaissance vocale sur l’appareil",
    intro: "Voz est un SDK de reconnaissance vocale sur l’appareil, avec horodatage des mots, signé Desert Ant Labs, pour les appareils Apple, Android, Windows, Linux et le navigateur. Il s’adresse aux développeurs d’applications, avec une voie en ligne de commande via la Desert Ant CLI, distincte. Vous trouverez ci-dessous l’installation, le matériel requis, des exemples, la licence, la confidentialité et les limites, d’après la documentation du projet.",
    metaDescription: "Voz : transcription sur l’appareil avec horodatage des mots en 25 langues, et sous-titres en ligne de commande. Installation, licence et limites.",
    twitterDescription: "Voz : transcription sur l’appareil avec horodatage des mots en 25 langues, et sous-titres en ligne de commande. Installation, licence et limites.",
    audience: "Développeurs qui veulent la transcription vocale dans une application iOS, Android, de bureau ou web où, selon le projet, l’audio n’est pas envoyé à un service cloud, et lecteurs qui veulent connaître d’abord les langues, la licence et les limites.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "voz review",
    targetKeywords: [
      "test voz",
      "voz reconnaissance vocale",
      "desert ant labs voz",
      "sdk reconnaissance vocale sur l’appareil",
      "voz parakeet"
    ],
    current_models_mentioned: [
      "Parakeet TDT 0.6B v3"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Voz transcrit la parole sur l’appareil avec un horodatage pour chaque mot, et la [Desert Ant CLI](https://github.com/Desert-Ant-Labs/desert-ant-cli) associée transforme un enregistrement en sous-titres SRT ou VTT en une commande, selon le projet.** Vingt-cinq langues européennes sont couvertes. C’est un SDK pour développeurs, au code consultable, gratuit en développement et jusqu’à 100 000 licences mensuelles.",
    quickAnswerTop: {
      fr: {
        question: "Voz transcrit-il la parole sur mon appareil sans le cloud ?",
        answer: "Selon le projet, oui : le modèle est téléchargé à la première utilisation et la transcription s’exécute sur l’appareil, donc l’audio ne le quitte pas. Voz est un SDK pour développeurs ; sans programmer, on peut l’essayer via la Desert Ant CLI, un projet distinct. Il couvre 25 langues européennes, sans japonais, chinois, coréen ni arabe.",
        bullets: [
          "Licence à code source disponible ; gratuit pour le développement et jusqu’à 100 000 licences par mois, la production exige une clé d’API.",
          "SDK Swift, Kotlin et JavaScript pour iOS, macOS, Android, Windows, Linux et navigateurs.",
          "Dernière version consultée : SDK 7.1.1 du 23 décembre 2026 ; poids du modèle v0.7.0."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Obtenir Voz",
        anchor: "get-it"
      },
      {
        label: "En un coup d’œil",
        anchor: "at-a-glance"
      },
      {
        label: "Ce que fait Voz",
        anchor: "what-is-voz"
      },
      {
        label: "Vitesse, précision et limites",
        anchor: "speed-and-limits"
      },
      {
        label: "Confidentialité, licence et réseau",
        anchor: "privacy"
      },
      {
        label: "Installer et configurer Voz",
        anchor: "setup"
      },
      {
        label: "Configuration matérielle requise",
        anchor: "hardware-requirements"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "À lire aussi",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Voz est un SDK pour développeurs, avec des poids de modèle compressés, pour la reconnaissance vocale sur l’appareil avec horodatage des mots."
          },
          {
            type: "plain-terms",
            text: "Un développeur intègre Voz à une application, et celle-ci convertit la parole enregistrée en texte sur le téléphone ou l’ordinateur. Il n’y a pas d’application Voz à télécharger ; la voie en ligne de commande est la Desert Ant CLI, un projet distinct."
          }
        ],
        items: [
          "Coût : gratuit pour le développement ; le niveau gratuit couvre 100 000 licences par mois, au-delà on paie par licence ; la production exige une clé d’API (gratuite, selon le projet).",
          "Licence : Desert Ant Labs Source-Available License, qui n’est pas une licence open source.",
          "Langues : 25 langues européennes ; pas de détection automatique de la langue.",
          "Plateformes : iOS, iPadOS, macOS, tvOS, visionOS, Android, Linux, Windows et navigateurs ; pas Node.",
          "Dernière version consultée : SDK 7.1.1 du 23 décembre 2026 ; dernière mise à jour du dépôt le même jour."
        ],
        callouts: [
          {
            type: "note",
            text: "Cet avis s’appuie sur la documentation du projet, lue le 22 décembre 2026 et le 1er janvier 2027. Voz n’a pas été essayé par nous."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir Voz",
        content: [
          "**Voz s’ajoute à une application comme dépendance ; il n’existe pas d’installateur pour Voz seul.** Le projet documente un paquet Swift, une dépendance Gradle et un paquet npm, ainsi qu’une voie en ligne de commande via la Desert Ant CLI, un projet distinct.",
          "Lignes d’installation du projet : `npm i @desert-ant-labs/voz` pour JavaScript, `implementation(\"ai.desertant:voz\")` pour Kotlin (avec la plateforme `ai.desertant:bom`), le paquet Swift `desert-ant-core` avec le produit `Voz`, et `da voz talk.mp4 -t` après l’installation de la CLI."
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[desertant.com](https://desertant.com)"
          },
          {
            "Élément": "Fiche du modèle",
            Lien: "[Voz sur Hugging Face](https://huggingface.co/desert-ant-labs/voz)"
          },
          {
            "Élément": "Code source",
            Lien: "[desert-ant-core sur GitHub](https://github.com/Desert-Ant-Labs/desert-ant-core)"
          },
          {
            "Élément": "Documentation de Voz",
            Lien: "[Documentation de Voz](https://github.com/Desert-Ant-Labs/desert-ant-core/blob/main/docs/models/voz.md)"
          },
          {
            "Élément": "Ligne de commande",
            Lien: "[Desert Ant CLI](https://github.com/Desert-Ant-Labs/desert-ant-cli)"
          },
          {
            "Élément": "Version",
            Lien: "[SDK 7.1.1](https://github.com/Desert-Ant-Labs/desert-ant-core/releases/tag/v7.1.1)"
          },
          {
            "Élément": "Conditions",
            Lien: "[Conditions d’utilisation](https://license.desertant.com/terms)"
          }
        ],
        note: "Voz n’a pas d’application grand public propre. Selon le README, les plateformes Apple exigent iOS 18 ou macOS 15 ou plus récent avec Swift 6.2, et Android exige le niveau d’API 24 et Kotlin 2.3."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En un coup d’œil",
        columns: [
          "Attribut",
          "Voz"
        ],
        rows: [
          {
            Attribut: "Version",
            Voz: "SDK 7.1.1, poids du modèle v0.7.0"
          },
          {
            Attribut: "Publiée",
            Voz: "23 décembre 2026"
          },
          {
            Attribut: "Licence",
            Voz: "Source disponible, pas open source"
          },
          {
            Attribut: "Plateformes",
            Voz: "Apple, Android, Windows, Linux, navigateur"
          },
          {
            Attribut: "Prix",
            Voz: "Niveau gratuit, 100 000 licences/mois"
          },
          {
            Attribut: "Langues",
            Voz: "25 langues européennes"
          },
          {
            Attribut: "Modèle",
            Voz: "NVIDIA Parakeet TDT 0.6B v3, compressé"
          },
          {
            Attribut: "Éditeur",
            Voz: "Desert Ant Labs B.V., Pays-Bas"
          }
        ]
      },
      whatIs: {
        id: "what-is-voz",
        title: "Ce que fait Voz",
        content: [
          "**Voz convertit la parole enregistrée en texte avec un horodatage pour chaque mot, sur l’appareil.** Selon le projet, il s’agit du modèle Parakeet TDT 0.6B v3 de NVIDIA, converti et compressé pour tourner sur téléphones, ordinateurs portables et dans le navigateur. Il traite l’enregistrement fenêtre par fenêtre, si bien qu’un long fichier ne demande pas plus de mémoire qu’un court.",
          "**Les développeurs l’appellent depuis Swift, Kotlin ou JavaScript.** Le SDK télécharge le modèle à la première utilisation et le conserve sur l’appareil. La documentation décrit aussi des indices de vocabulaire pour les noms et le jargon en Swift et Kotlin, ainsi que des sessions en direct sur les plateformes Apple.",
          "**Voz est l’un des nombreux modèles de Desert Ant Core,** à côté de modèles d’amélioration audio, de détection des mots de remplissage, d’identification des locuteurs et d’identification de la langue. La documentation recommande de vérifier d’abord la langue avec le modèle d’identification de langue. La commande `da voz talk.mp4 -t` de la CLI affiche une transcription avec l’heure sur chaque ligne."
        ]
      },
      details: {
        id: "speed-and-limits",
        title: "Vitesse, précision et limites",
        content: [
          "**Les chiffres de vitesse et de précision ci-dessous sont ceux du projet.**"
        ],
        columns: [
          "Point",
          "Ce que dit le projet",
          "Limite"
        ],
        rows: [
          {
            Point: "Vitesse sur iPhone",
            "Ce que dit le projet": "10 min d’audio en 1,35 s (iPhone 17 Pro)",
            Limite: "Puce Apple ; non transposable ailleurs"
          },
          {
            Point: "Vitesse sur Android",
            "Ce que dit le projet": "5 min en 6,96 s (Snapdragon 7 Gen 4)",
            Limite: "CPU seul ; bien plus lent qu’Apple"
          },
          {
            Point: "Raspberry Pi 5",
            "Ce que dit le projet": "5 min en 13,6 s",
            Limite: "Environ 22 fois le temps réel"
          },
          {
            Point: "Précision",
            "Ce que dit le projet": "6,43 % de taux d’erreur, six jeux de test",
            Limite: "Whisper large-v3-turbo : 7,00 %"
          },
          {
            Point: "Vrais enregistrements",
            "Ce que dit le projet": "Réunions et podcasts, env. 8–11 %",
            Limite: "Vérifier environ un mot sur dix"
          },
          {
            Point: "Langues",
            "Ce que dit le projet": "25 ; pas de détection automatique",
            Limite: "Autres langues : texte fluide mais faux"
          },
          {
            Point: "Navigateur",
            "Ce que dit le projet": "Téléchargement de 399 Mo, 1,1 Go de mémoire sous Chrome",
            Limite: "Exige 1,2 Go ; pas de Node"
          }
        ]
      },
      privacy: {
        id: "privacy",
        title: "Confidentialité, licence et réseau",
        content: [
          "**Selon le projet, l’audio est transcrit sur l’appareil et ne le quitte pas, mais le SDK contacte Desert Ant Labs pour télécharger les modèles et vérifier la licence.**"
        ],
        items: [
          "Le modèle est téléchargé à la première utilisation depuis Hugging Face ou depuis les serveurs de Desert Ant Labs, qui voient l’adresse IP de la personne qui télécharge, selon la [politique de confidentialité](https://desertant.com/privacy).",
          "La vérification de licence envoie un identifiant d’installation, l’identifiant de l’application, les versions du modèle et du SDK, la plateforme et la clé d’API si elle est définie ; selon les [conditions](https://license.desertant.com/terms), elle n’envoie jamais les entrées, les sorties ni le contenu des utilisateurs.",
          "Le développement n’exige pas de clé d’API. L’usage en production sans clé valide enfreint les conditions, et le README indique que les clés sont gratuites.",
          "La licence est à code source disponible : le code est lisible, mais l’usage est régi par la licence de Desert Ant Labs, et il est interdit de supprimer ou de contourner la vérification de licence. Une application qui embarque les modèles cite Desert Ant Labs.",
          "L’éditeur est Desert Ant Labs B.V. ; la politique de confidentialité indique un siège enregistré à Amsterdam, aux Pays-Bas, et les conditions appliquent le droit néerlandais avec les tribunaux d’Amsterdam."
        ]
      },
      setup: {
        id: "setup",
        title: "Installer et configurer Voz",
        numberedItems: [
          "Pour essayer sans écrire de code, installez la CLI sur un Mac Apple silicon ou sous Linux avec `curl -fsSL https://desertant.com/install.sh | sh`, ou sous Windows dans PowerShell avec `irm https://desertant.com/install.ps1 | iex`.",
          "Transcrivez un fichier avec `da voz talk.mp4 -t` pour obtenir un repère horaire par ligne. Le modèle est téléchargé au premier usage.",
          "Pour votre application, ajoutez le paquet Swift, la dépendance Gradle ou `npm i @desert-ant-labs/voz`.",
          "Téléchargez le modèle à l’accueil avec `Voz.download()` pour que la première transcription n’attende pas.",
          "Avant la mise en production, obtenez une clé API gratuite sur platform.desertant.com et définissez-la avant le premier chargement de modèle."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Configuration matérielle requise",
        items: [
          "**Apple :** iOS 18, macOS 15, tvOS 18 ou visionOS 2 et versions ultérieures, avec Swift 6.2.",
          "**Android :** API 24 ou plus, Kotlin 2.3 ou plus, arm64-v8a ou x86_64.",
          "**Windows :** 64 bits ; le GPU sert sur Intel Arc 140V ou AMD Radeon 820M, sinon le processeur.",
          "**Navigateur :** Chrome ou Edge 91+, Firefox 114+ ou Safari 16.4+, avec environ 1,2 Go de mémoire disponible."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Sous-titres :** `da voz talk.mp4 --srt` écrit talk.srt ; `--vtt --txt` produit les deux autres formats.",
          "**Noms des intervenants :** `da voz talk.mp4 --speakers --names \"Anna,Ben\"` étiquette chaque ligne, dans l’ordre de première prise de parole.",
          "**Noms propres et jargon :** en Swift et Kotlin, une courte liste `vocabulary` oriente l’orthographe."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Fournir une langue non prise en charge.** Vous obtenez un texte fluide mais faux, sans erreur ; vérifiez d’abord la langue avec le modèle Ear.",
          "**Enregistrements multilingues.** Un [rapport de bogue](https://github.com/Desert-Ant-Labs/desert-ant-core/issues/245) ouvert signale que Voz peut suivre un changement de langue, au point qu’un sous-titre français sorte en anglais (signalement d’utilisateur).",
          "**L’appeler depuis Node.js.** En JavaScript, Voz tourne seulement dans le navigateur ; sur un serveur, utilisez le SDK Swift.",
          "**Une longue liste de mots.** Selon la documentation, une longue liste générique dégrade les transcriptions."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Voz et les alternatives",
        content: [
          "Ces outils de reconnaissance vocale figurent aussi dans l’annuaire."
        ],
        columns: [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        rows: [
          {
            Outil: "Voz",
            "À choisir si": "Vous créez une application et voulez de petits modèles sur l’appareil avec horodatage des mots",
            Prix: "Niveau gratuit"
          },
          {
            Outil: "[faster-whisper](/fr/power-local-llm/faster-whisper-review)",
            "À choisir si": "Vous voulez une bibliothèque Python pour les modèles Whisper",
            Prix: "Gratuit"
          },
          {
            Outil: "[whisper.cpp](/fr/power-local-llm/whisper-cpp-review)",
            "À choisir si": "Vous voulez une transcription Whisper locale optimisée pour CPU et GPU",
            Prix: "Gratuit"
          },
          {
            Outil: "[SpeechBrain](/fr/power-local-llm/speechbrain-review)",
            "À choisir si": "Vous voulez une boîte à outils PyTorch pour plusieurs tâches vocales",
            Prix: "Gratuit"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Voz est-il gratuit ?",
            a: "Voz est gratuit pour le développement, et les conditions incluent 100 000 licences par mois sans frais ; au-delà, on paie par licence. La production exige une clé d’API, et la licence est à code source disponible, pas open source."
          },
          {
            q: "Quelles langues Voz prend-il en charge ?",
            a: "25 langues européennes : bulgare, croate, tchèque, danois, néerlandais, anglais, estonien, finnois, français, allemand, grec, hongrois, italien, letton, lituanien, maltais, polonais, portugais, roumain, russe, slovaque, slovène, espagnol, suédois et ukrainien. Le japonais, le chinois, le coréen et l’arabe ne figurent pas dans la liste, et Voz ne détecte pas la langue : un audio dans une langue non prise en charge ressort sous forme de texte fluide mais faux, selon la documentation."
          },
          {
            q: "Existe-t-il une application Voz à télécharger ?",
            a: "Pas pour Voz seul. Voz est un SDK pour développeurs. La Desert Ant CLI, un projet distinct, propose `da voz` pour transcrire un fichier dans le terminal, et PromptQuorum n’a trouvé aucune application de bureau ou mobile pour Voz."
          },
          {
            q: "Voz fonctionne-t-il hors ligne ?",
            a: "Selon le projet, la transcription s’exécute sur l’appareil. Le modèle doit d’abord être téléchargé et les vérifications de licence contactent Desert Ant Labs, donc le premier lancement exige une connexion."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Voz convient aux développeurs qui ont besoin de la transcription vocale dans leur propre application sur appareils Apple, Android, Windows, Linux ou le web, dans l’une des 25 langues européennes, avec horodatage des mots et, selon le projet, sans envoyer l’audio à un service cloud.",
          "Réserves : c’est un SDK et non une application ; la licence donne accès au code sans être open source, avec un palier gratuit de 100 000 licences mensuelles et une clé API en production ; ni japonais, ni chinois, ni coréen, ni arabe, et pas de détection de langue ; les chiffres de vitesse et de précision viennent du projet."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Fiche du modèle Voz](https://huggingface.co/desert-ant-labs/voz) — langues, plateformes et licence.",
          "[desert-ant-core sur GitHub](https://github.com/Desert-Ant-Labs/desert-ant-core) — README et prérequis.",
          "[Documentation de Voz](https://github.com/Desert-Ant-Labs/desert-ant-core/blob/main/docs/models/voz.md) — vitesse, précision et limites.",
          "[SDK version 7.1.1](https://github.com/Desert-Ant-Labs/desert-ant-core/releases/tag/v7.1.1) — version et date de publication.",
          "[Desert Ant CLI](https://github.com/Desert-Ant-Labs/desert-ant-cli) — voie en ligne de commande.",
          "[Conditions d’utilisation](https://license.desertant.com/terms) — niveau gratuit, vérification de licence et droit applicable.",
          "[Politique de confidentialité](https://desertant.com/privacy) — responsable, téléchargements et données.",
          "[Site de Desert Ant Labs](https://desertant.com) — éditeur."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Outils vocaux et audio locaux comparés](/fr/power-local-llm/local-llm-voice-audio-compared) — les outils vocaux côte à côte.",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/voz-review-hero-ja.webp",
    title: "Vozレビュー：ヨーロッパ系25言語に対応するオンデバイス音声認識SDK",
    seoTitle: "Vozレビュー：オンデバイス音声認識SDK",
    intro: "Vozは、Desert Ant Labsが提供する、単語単位のタイムスタンプ付き端末内音声認識SDKです。Apple製品、Android、Windows、Linux、ブラウザーで使えます。アプリ開発者向けで、別製品のDesert Ant CLIからコマンドでも利用できます。以下では公式ドキュメントをもとに、導入手順、必要な環境、使用例、ライセンス、プライバシー、制限をまとめます。",
    metaDescription: "Vozは単語ごとの時刻付きで25の欧州言語を端末上で文字にし、コマンドで字幕も作れます。導入手順、ライセンス、制限を解説。",
    twitterDescription: "Vozは単語ごとの時刻付きで25の欧州言語を端末上で文字にし、コマンドで字幕も作れます。導入手順、ライセンス、制限を解説。",
    audience: "iOS、Android、デスクトップ、Webのアプリに、プロジェクトによるとクラウドへ音声を送らずに音声文字起こしを組み込みたい開発者と、対応言語、ライセンス、制約を先に知りたい方。",
    readTime: "読了6分",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "voz review",
    targetKeywords: [
      "voz レビュー",
      "voz 音声認識",
      "desert ant labs voz",
      "オンデバイス 音声認識 sdk",
      "voz parakeet"
    ],
    current_models_mentioned: [
      "Parakeet TDT 0.6B v3"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Vozは端末上で音声を文字にし、単語ごとにタイムスタンプを付けます。付属の[Desert Ant CLI](https://github.com/Desert-Ant-Labs/desert-ant-cli)を使うと、1つのコマンドで録音からSRTやVTTの字幕を作れると公式は説明しています。** 対応は欧州の25言語です。開発者向けのSDKで、ソースは公開されており、開発時と月10万ライセンスまでは無料です。",
    quickAnswerTop: {
      ja: {
        question: "Vozはクラウドなしで自分のデバイス上で文字起こしをしますか？",
        answer: "プロジェクトによれば、はい。モデルは初回利用時にダウンロードされ、文字起こしはデバイス上で実行されるため、音声はデバイスの外に出ません。Vozは開発者向けのSDKです。コードを書かない方は、別プロジェクトのDesert Ant CLIで試せます。対応はヨーロッパ系25言語で、日本語、中国語、韓国語、アラビア語は含まれません。",
        bullets: [
          "ソース公開型ライセンス。開発用と月10万ライセンスまでは無料で、本番利用にはAPIキーが必要です。",
          "iOS、macOS、Android、Windows、Linux、ブラウザ向けのSwift、Kotlin、JavaScript用SDK。",
          "最新リリース：SDK 7.1.1（2026年12月23日）、モデルの重みはv0.7.0です。"
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "すぐ分かる答え",
        anchor: "quick-answer"
      },
      {
        label: "Vozの入手",
        anchor: "get-it"
      },
      {
        label: "概要表",
        anchor: "at-a-glance"
      },
      {
        label: "Vozでできること",
        anchor: "what-is-voz"
      },
      {
        label: "速度・精度・制約",
        anchor: "speed-and-limits"
      },
      {
        label: "プライバシー・ライセンス・通信",
        anchor: "privacy"
      },
      {
        label: "Vozのセットアップ手順",
        anchor: "setup"
      },
      {
        label: "ハードウェア要件",
        anchor: "hardware-requirements"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "よくあるつまずき",
        anchor: "common-mistakes"
      },
      {
        label: "代替候補",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "結論",
        anchor: "verdict"
      },
      {
        label: "出典",
        anchor: "sources"
      },
      {
        label: "関連記事",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Vozは、単語タイムスタンプ付きのオンデバイス音声認識に使う、圧縮したモデルの重みを含む開発者向けSDKです。"
          },
          {
            type: "plain-terms",
            text: "開発者がVozをアプリに組み込むと、アプリが録音した音声をスマートフォンやパソコン上でテキストに変換します。ダウンロードして使えるVozアプリはなく、コマンドラインで使う場合は別プロジェクトのDesert Ant CLIになります。"
          }
        ],
        items: [
          "費用：開発用は無料。無料枠は月10万ライセンスで、超えるとライセンスごとの支払いです。本番利用にはAPIキーが必要です（プロジェクトによればキーは無料）。",
          "ライセンス：Desert Ant Labs Source-Available License。オープンソースライセンスではありません。",
          "言語：ヨーロッパ系25言語。言語の自動判定はありません。",
          "対応環境：iOS、iPadOS、macOS、tvOS、visionOS、Android、Linux、Windows、ブラウザ。Nodeは非対応です。",
          "最新リリース：SDK 7.1.1（2026年12月23日）。リポジトリの最終更新も同日です。"
        ],
        callouts: [
          {
            type: "note",
            text: "このレビューは、2026年12月22日と2027年1月1日に確認した公式ドキュメントに基づきます。実機では試していません。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Vozを入手する",
        content: [
          "**Vozは依存パッケージとしてアプリに組み込みます。Voz単体のインストーラーはありません。**プロジェクトはSwiftパッケージ、Gradle依存、npmパッケージに加え、別プロジェクトのDesert Ant CLIを使うコマンドラインの方法を文書化しています。",
          "プロジェクトが示すインストール例：JavaScriptは`npm i @desert-ant-labs/voz`、Kotlinは`implementation(\"ai.desertant:voz\")`（`ai.desertant:bom`プラットフォームと併用）、Swiftは`desert-ant-core`パッケージの`Voz`プロダクト、CLIをインストールした後は`da voz talk.mp4 -t`です。"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
          {
            "項目": "ウェブサイト",
            "リンク": "[desertant.com](https://desertant.com)"
          },
          {
            "項目": "モデルカード",
            "リンク": "[Hugging FaceのVoz](https://huggingface.co/desert-ant-labs/voz)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのdesert-ant-core](https://github.com/Desert-Ant-Labs/desert-ant-core)"
          },
          {
            "項目": "Vozの文書",
            "リンク": "[Vozの文書](https://github.com/Desert-Ant-Labs/desert-ant-core/blob/main/docs/models/voz.md)"
          },
          {
            "項目": "コマンドライン",
            "リンク": "[Desert Ant CLI](https://github.com/Desert-Ant-Labs/desert-ant-cli)"
          },
          {
            "項目": "リリース",
            "リンク": "[SDK 7.1.1](https://github.com/Desert-Ant-Labs/desert-ant-core/releases/tag/v7.1.1)"
          },
          {
            "項目": "利用規約",
            "リンク": "[利用規約](https://license.desertant.com/terms)"
          }
        ],
        note: "Vozには一般向けの専用アプリはありません。READMEによれば、AppleプラットフォームはiOS 18またはmacOS 15以降とSwift 6.2、AndroidはAPIレベル24とKotlin 2.3が必要です。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要表",
        columns: [
          "項目",
          "Voz"
        ],
        rows: [
          {
            "項目": "バージョン",
            Voz: "SDK 7.1.1、モデルの重みv0.7.0"
          },
          {
            "項目": "公開日",
            Voz: "2026年12月23日"
          },
          {
            "項目": "ライセンス",
            Voz: "ソース公開型（オープンソースではない）"
          },
          {
            "項目": "対応環境",
            Voz: "Apple、Android、Windows、Linux、ブラウザ"
          },
          {
            "項目": "価格",
            Voz: "無料枠あり（月10万ライセンス）"
          },
          {
            "項目": "言語",
            Voz: "ヨーロッパ系25言語"
          },
          {
            "項目": "モデル",
            Voz: "NVIDIA Parakeet TDT 0.6B v3（圧縮版）"
          },
          {
            "項目": "提供元",
            Voz: "Desert Ant Labs B.V.（オランダ）"
          }
        ]
      },
      whatIs: {
        id: "what-is-voz",
        title: "Vozでできること",
        content: [
          "**Vozは、録音した音声を、単語ごとのタイムスタンプ付きでデバイス上でテキストに変換します。**プロジェクトによれば、NVIDIAのParakeet TDT 0.6B v3モデルを変換・圧縮し、スマートフォン、ノートPC、ブラウザで動くようにしたものです。録音をウィンドウ単位で処理するため、長いファイルでも短いファイルと同程度のメモリで済みます。",
          "**開発者はSwift、Kotlin、JavaScriptから呼び出します。**SDKは初回利用時にモデルをダウンロードし、デバイスに保存します。文書には、SwiftとKotlinで人名や専門用語をヒントとして渡す機能と、Appleプラットフォームでのライブセッションも記載されています。",
          "**Vozは、Desert Ant Coreに含まれる多数のモデルの一つです。**音声の品質改善、フィラーワード検出、話者ラベル付け、言語判定のモデルも並んでいます。文書は、先に言語判定モデルで言語を確認することを勧めています。CLIのコマンド`da voz talk.mp4 -t`は、各行に時刻を付けた文字起こしを出力します。"
        ]
      },
      details: {
        id: "speed-and-limits",
        title: "速度・精度・制約",
        content: [
          "**以下の速度と精度の数値は、プロジェクト自身の公表値です。**"
        ],
        columns: [
          "項目",
          "プロジェクトの説明",
          "制約"
        ],
        rows: [
          {
            "項目": "iPhoneでの速度",
            "プロジェクトの説明": "音声10分を1.35秒（iPhone 17 Pro）",
            "制約": "Appleチップの値で他機種には当てはまらない"
          },
          {
            "項目": "Androidでの速度",
            "プロジェクトの説明": "5分を6.96秒（Snapdragon 7 Gen 4）",
            "制約": "CPUのみ。Appleよりかなり遅い"
          },
          {
            "項目": "Raspberry Pi 5",
            "プロジェクトの説明": "5分を13.6秒",
            "制約": "実時間の約22倍"
          },
          {
            "項目": "精度",
            "プロジェクトの説明": "単語誤り率6.43％（6つのベンチマーク）",
            "制約": "Whisper large-v3-turboは7.00％"
          },
          {
            "項目": "実際の録音",
            "プロジェクトの説明": "会議やポッドキャストで約8〜11％",
            "制約": "約10語に1語は確認が必要"
          },
          {
            "項目": "言語",
            "プロジェクトの説明": "25言語。自動判定なし",
            "制約": "非対応言語は流暢だが誤ったテキストになる"
          },
          {
            "項目": "ブラウザ",
            "プロジェクトの説明": "399MBのダウンロード、Chromeで1.1GB",
            "制約": "1.2GB必要。Nodeは非対応"
          }
        ]
      },
      privacy: {
        id: "privacy",
        title: "プライバシー・ライセンス・通信",
        content: [
          "**プロジェクトによれば、音声はデバイス上で文字起こしされ、デバイスの外に出ません。ただしSDKはモデルのダウンロードとライセンス確認のためにDesert Ant Labsへ接続します。**"
        ],
        items: [
          "モデルは初回利用時にHugging FaceまたはDesert Ant Labs自身のサーバーからダウンロードされ、[プライバシーポリシー](https://desertant.com/privacy)によれば、これらのサーバーはダウンロードした人のIPアドレスを把握します。",
          "ライセンス確認では、インストールID、アプリ識別子、モデルとSDKのバージョン、プラットフォーム、設定していればAPIキーが送られます。[利用規約](https://license.desertant.com/terms)は、入力、出力、ユーザーのコンテンツは送らないとしています。",
          "開発用にAPIキーは不要です。有効なキーなしの本番利用は規約違反で、READMEによればキーは無料です。",
          "ライセンスはソース公開型で、コードは読めますが、利用はDesert Ant Labsのライセンスに従い、ライセンス確認の削除や妨害は認められていません。モデルを同梱するアプリは、Desert Ant Labsのクレジットを表示します。",
          "提供元はDesert Ant Labs B.V.です。プライバシーポリシーは登録上の所在地をオランダのアムステルダムとし、利用規約はオランダ法を準拠法、アムステルダムの裁判所を管轄としています。"
        ]
      },
      setup: {
        id: "setup",
        title: "Vozのセットアップ手順",
        numberedItems: [
          "コードを書かずに試すには、CLIを入れます。Appleシリコン搭載MacとLinuxは`curl -fsSL https://desertant.com/install.sh | sh`、WindowsはPowerShellで`irm https://desertant.com/install.ps1 | iex`です。",
          "`da voz talk.mp4 -t`でファイルを文字起こしすると、各行に時刻が付きます。モデルは初回にダウンロードされます。",
          "自分のアプリには、Swiftパッケージ、Gradleの依存関係、または`npm i @desert-ant-labs/voz`を追加します。",
          "初回起動の案内で`Voz.download()`を呼んでモデルを取得しておくと、最初の文字起こしが待たされません。",
          "本番公開の前にplatform.desertant.comで無料のAPIキーを取得し、最初のモデル読み込みより前に設定します。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "ハードウェア要件",
        items: [
          "**Apple：** iOS 18、macOS 15、tvOS 18、visionOS 2以降。Swift 6.2。",
          "**Android：** APIレベル24以上、Kotlin 2.3以降、arm64-v8aまたはx86_64。",
          "**Windows：** 64ビット。Intel Arc 140VとAMD Radeon 820MではGPU、それ以外はCPUを使います。",
          "**ブラウザー：** ChromeかEdge 91以降、Firefox 114以降、Safari 16.4以降。約1.2GBの空きメモリが必要です。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "**字幕：** `da voz talk.mp4 --srt`でtalk.srtを出力します。`--vtt --txt`で他の2形式も作れます。",
          "**話者名：** `da voz talk.mp4 --speakers --names \"Anna,Ben\"`で各行に話者を付けます。名前は最初に話した順に割り当てられます。",
          "**固有名詞や専門用語：** SwiftとKotlinでは、短い`vocabulary`リストで表記を誘導できます。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        items: [
          "**非対応の言語を入力する。** エラーなしで、流暢だが誤った文章が出ます。先にEarモデルで言語を確認してください。",
          "**複数言語の録音。** 未解決の[不具合報告](https://github.com/Desert-Ant-Labs/desert-ant-core/issues/245)では、途中の言語切り替えに追従し、フランス語の字幕が英語になることがあるとされています（利用者の報告）。",
          "**Node.jsから呼び出す。** JavaScript版はブラウザー専用です。サーバーではSwift SDKを使います。",
          "**長い語彙リスト。** ドキュメントによると、長い汎用リストは文字起こしを悪化させます。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Vozと他のツールの比較",
        content: [
          "これらの音声認識ツールもディレクトリに載っています。"
        ],
        columns: [
          "ツール",
          "選ぶ場面",
          "価格"
        ],
        rows: [
          {
            "ツール": "Voz",
            "選ぶ場面": "アプリを作り、単語タイムスタンプ付きの小型オンデバイスモデルを使いたい",
            "価格": "無料枠あり"
          },
          {
            "ツール": "[faster-whisper](/ja/power-local-llm/faster-whisper-review)",
            "選ぶ場面": "Whisperモデル用のPythonライブラリが欲しい",
            "価格": "無料"
          },
          {
            "ツール": "[whisper.cpp](/ja/power-local-llm/whisper-cpp-review)",
            "選ぶ場面": "CPUとGPU向けに最適化したローカルのWhisper文字起こしが欲しい",
            "価格": "無料"
          },
          {
            "ツール": "[SpeechBrain](/ja/power-local-llm/speechbrain-review)",
            "選ぶ場面": "複数の音声タスク向けのPyTorchツールキットが欲しい",
            "価格": "無料"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Vozは無料ですか？",
            a: "Vozは開発用なら無料で、規約には毎月10万ライセンス分の無料枠が含まれます。超えるとライセンスごとの支払いです。本番利用にはAPIキーが必要で、ライセンスはソース公開型でありオープンソースではありません。"
          },
          {
            q: "Vozはどの言語に対応していますか？",
            a: "ヨーロッパ系25言語（ブルガリア語、クロアチア語、チェコ語、デンマーク語、オランダ語、英語、エストニア語、フィンランド語、フランス語、ドイツ語、ギリシャ語、ハンガリー語、イタリア語、ラトビア語、リトアニア語、マルタ語、ポーランド語、ポルトガル語、ルーマニア語、ロシア語、スロバキア語、スロベニア語、スペイン語、スウェーデン語、ウクライナ語）です。日本語、中国語、韓国語、アラビア語は一覧になく、日本語の音声を文字起こしするには別のツールが必要です。Vozは言語を自動判定しないため、文書によれば、非対応言語の音声は流暢だが誤ったテキストとして返ります。"
          },
          {
            q: "ダウンロードできるVozのアプリはありますか？",
            a: "Voz単体のアプリはありません。Vozは開発者向けのSDKです。別プロジェクトのDesert Ant CLIには、ターミナルでファイルを文字起こしする`da voz`があります。PromptQuorumは、Vozのデスクトップアプリやモバイルアプリを見つけられませんでした。"
          },
          {
            q: "Vozはオフラインで使えますか？",
            a: "プロジェクトによれば、文字起こしはデバイス上で実行されます。先にモデルをダウンロードする必要があり、ライセンス確認でDesert Ant Labsに接続するため、初回は接続が必要です。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: [
          "Vozは、Apple製品、Android、Windows、Linux、Webのいずれかで、自社アプリにヨーロッパ系25言語のいずれかの音声文字起こしを、単語タイムスタンプ付きで、プロジェクトによるとクラウドへ音声を送らずに組み込みたい開発者に向いています。",
          "留意点は次のとおりです。アプリではなくSDKであること。ソースは読めますがオープンソースではなく、無料枠は月10万ライセンスで本番にはAPIキーが必要なこと。日本語、中国語、韓国語、アラビア語に非対応で、言語の自動判定がないこと。速度と精度の数値はプロジェクトの公表値であること。"
        ]
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[Vozのモデルカード](https://huggingface.co/desert-ant-labs/voz) — 言語、対応環境、ライセンス.",
          "[GitHubのdesert-ant-core](https://github.com/Desert-Ant-Labs/desert-ant-core) — READMEと動作要件.",
          "[Vozの文書](https://github.com/Desert-Ant-Labs/desert-ant-core/blob/main/docs/models/voz.md) — 速度、精度、制約.",
          "[SDK 7.1.1のリリース](https://github.com/Desert-Ant-Labs/desert-ant-core/releases/tag/v7.1.1) — バージョンと公開日.",
          "[Desert Ant CLI](https://github.com/Desert-Ant-Labs/desert-ant-cli) — コマンドラインでの利用.",
          "[利用規約](https://license.desertant.com/terms) — 無料枠、ライセンス確認、準拠法.",
          "[プライバシーポリシー](https://desertant.com/privacy) — 管理者、ダウンロード、データ.",
          "[Desert Ant Labsのウェブサイト](https://desertant.com) — 提供元."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[ローカル音声・オーディオツール比較](/ja/power-local-llm/local-llm-voice-audio-compared) — 音声ツールを並べて比較。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — そのほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/voz-review-hero-zh.webp",
    title: "Voz 评测：支持 25 种欧洲语言的设备端语音识别 SDK",
    seoTitle: "Voz 评测：设备端语音识别 SDK",
    intro: "Voz 是 Desert Ant Labs 推出的设备端语音识别 SDK，带逐词时间戳，支持 Apple 设备、Android、Windows、Linux 和浏览器。它面向应用开发者，也可通过独立的 Desert Ant CLI 在命令行使用。下文根据项目文档整理安装步骤、硬件要求、使用示例、许可证、隐私与限制。",
    metaDescription: "Voz 在设备端转写 25 种欧洲语言，附带逐词时间戳，命令行还能生成字幕。介绍安装步骤、许可证与限制。",
    twitterDescription: "Voz 在设备端转写 25 种欧洲语言，附带逐词时间戳，命令行还能生成字幕。介绍安装步骤、许可证与限制。",
    audience: "希望在 iOS、Android、桌面或网页应用中加入语音转文字、且据项目介绍无需把音频发送到云服务的开发者，以及想先了解支持语言、许可和限制的读者。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "voz review",
    targetKeywords: [
      "voz 评测",
      "voz 语音识别",
      "desert ant labs voz",
      "设备端语音识别 sdk",
      "voz parakeet"
    ],
    current_models_mentioned: [
      "Parakeet TDT 0.6B v3"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Voz 在设备端把语音转成文字，每个词都带时间戳；据项目介绍，配套的 [Desert Ant CLI](https://github.com/Desert-Ant-Labs/desert-ant-cli) 一条命令即可把录音生成 SRT 或 VTT 字幕。** 支持 25 种欧洲语言。它是面向开发者的源码可见 SDK，开发阶段及每月 10 万个许可以内免费。",
    quickAnswerTop: {
      zh: {
        question: "Voz 能在我的设备上不经云端转写语音吗？",
        answer: "据项目介绍，可以：模型在首次使用时下载，转写在设备上运行，音频不会离开设备。Voz 是面向开发者的 SDK；不写代码的用户可以通过独立项目 Desert Ant CLI 试用。它覆盖 25 种欧洲语言，不含日语、中文、韩语和阿拉伯语。",
        bullets: [
          "源码可用许可；开发使用以及每月 10 万个许可以内免费，正式上线需要 API 密钥。",
          "提供 Swift、Kotlin 和 JavaScript SDK，覆盖 iOS、macOS、Android、Windows、Linux 和浏览器。",
          "已查阅的最新版本：SDK 7.1.1（2026 年 12 月 23 日），模型权重 v0.7.0。"
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "获取 Voz",
        anchor: "get-it"
      },
      {
        label: "概览",
        anchor: "at-a-glance"
      },
      {
        label: "Voz 的功能",
        anchor: "what-is-voz"
      },
      {
        label: "速度、精度与限制",
        anchor: "speed-and-limits"
      },
      {
        label: "隐私、许可与网络",
        anchor: "privacy"
      },
      {
        label: "如何设置 Voz",
        anchor: "setup"
      },
      {
        label: "硬件要求",
        anchor: "hardware-requirements"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "替代方案",
        anchor: "vs-alternatives"
      },
      {
        label: "常见问题",
        anchor: "faq"
      },
      {
        label: "结论",
        anchor: "verdict"
      },
      {
        label: "来源",
        anchor: "sources"
      },
      {
        label: "相关阅读",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Voz 是面向开发者的 SDK，附带压缩后的模型权重，用于带词级时间戳的设备端语音识别。"
          },
          {
            type: "plain-terms",
            text: "开发者把 Voz 加入应用，应用即可在手机或电脑上把录制的语音转成文字。没有可单独下载的 Voz 应用；命令行方式是独立项目 Desert Ant CLI。"
          }
        ],
        items: [
          "费用：开发免费；免费额度为每月 10 万个许可，超出按许可付费；正式上线需要 API 密钥（据项目介绍密钥免费）。",
          "许可：Desert Ant Labs Source-Available License，不是开源许可。",
          "语言：25 种欧洲语言；不自动检测语言。",
          "平台：iOS、iPadOS、macOS、tvOS、visionOS、Android、Linux、Windows 和浏览器；不支持 Node。",
          "已查阅的最新版本：SDK 7.1.1（2026 年 12 月 23 日）；仓库最近一次更新也在当天。"
        ],
        callouts: [
          {
            type: "note",
            text: "本评测依据项目文档，于 2026 年 12 月 22 日和 2027 年 1 月 1 日查阅。我们没有实际试用 Voz。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 Voz",
        content: [
          "**Voz 作为依赖项加入应用；没有单独的 Voz 安装程序。**项目提供 Swift 包、Gradle 依赖和 npm 包，并通过独立项目 Desert Ant CLI 提供命令行方式。",
          "项目给出的安装方式：JavaScript 用 `npm i @desert-ant-labs/voz`，Kotlin 用 `implementation(\"ai.desertant:voz\")`（搭配 `ai.desertant:bom` 平台），Swift 使用 `desert-ant-core` 包中的 `Voz` 产品，安装 CLI 后用 `da voz talk.mp4 -t`。"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
          {
            "项目": "网站",
            "链接": "[desertant.com](https://desertant.com)"
          },
          {
            "项目": "模型页",
            "链接": "[Hugging Face 上的 Voz](https://huggingface.co/desert-ant-labs/voz)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 desert-ant-core](https://github.com/Desert-Ant-Labs/desert-ant-core)"
          },
          {
            "项目": "Voz 文档",
            "链接": "[Voz 文档](https://github.com/Desert-Ant-Labs/desert-ant-core/blob/main/docs/models/voz.md)"
          },
          {
            "项目": "命令行",
            "链接": "[Desert Ant CLI](https://github.com/Desert-Ant-Labs/desert-ant-cli)"
          },
          {
            "项目": "版本",
            "链接": "[SDK 7.1.1](https://github.com/Desert-Ant-Labs/desert-ant-core/releases/tag/v7.1.1)"
          },
          {
            "项目": "服务条款",
            "链接": "[服务条款](https://license.desertant.com/terms)"
          }
        ],
        note: "Voz 没有面向普通用户的独立应用。据 README，Apple 平台需要 iOS 18 或 macOS 15 及以上并使用 Swift 6.2，Android 需要 API 级别 24 和 Kotlin 2.3。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概览",
        columns: [
          "属性",
          "Voz"
        ],
        rows: [
          {
            "属性": "版本",
            Voz: "SDK 7.1.1，模型权重 v0.7.0"
          },
          {
            "属性": "发布日期",
            Voz: "2026 年 12 月 23 日"
          },
          {
            "属性": "许可",
            Voz: "源码可用，非开源"
          },
          {
            "属性": "平台",
            Voz: "Apple、Android、Windows、Linux、浏览器"
          },
          {
            "属性": "价格",
            Voz: "有免费额度，每月 10 万个许可"
          },
          {
            "属性": "语言",
            Voz: "25 种欧洲语言"
          },
          {
            "属性": "模型",
            Voz: "NVIDIA Parakeet TDT 0.6B v3（压缩版）"
          },
          {
            "属性": "开发方",
            Voz: "Desert Ant Labs B.V.，荷兰"
          }
        ]
      },
      whatIs: {
        id: "what-is-voz",
        title: "Voz 的功能",
        content: [
          "**Voz 在设备上把录制的语音转成文字，并给每个词附上时间戳。**据项目介绍，它基于 NVIDIA 的 Parakeet TDT 0.6B v3 模型，经转换和压缩后可在手机、笔记本电脑和浏览器中运行。它按窗口逐段处理录音，因此长文件所需内存不会比短文件更多。",
          "**开发者可通过 Swift、Kotlin 或 JavaScript 调用。**SDK 在首次使用时下载模型并保存在设备上。文档还介绍了 Swift 和 Kotlin 中针对人名和专业术语的词汇提示，以及 Apple 平台上的实时会话。",
          "**Voz 是 Desert Ant Core 中众多模型之一，**同系列还有语音增强、语气词检测、说话人标注和语言识别模型。文档建议先用语言识别模型确认语言。CLI 命令 `da voz talk.mp4 -t` 会输出每行带时间的转写文本。"
        ]
      },
      details: {
        id: "speed-and-limits",
        title: "速度、精度与限制",
        content: [
          "**以下速度与准确率数字均为项目自己公布的数据。**"
        ],
        columns: [
          "项目",
          "项目的说法",
          "限制"
        ],
        rows: [
          {
            "项目": "iPhone 上的速度",
            "项目的说法": "10 分钟音频用时 1.35 秒（iPhone 17 Pro）",
            "限制": "Apple 芯片数据，不适用于其他设备"
          },
          {
            "项目": "Android 上的速度",
            "项目的说法": "5 分钟用时 6.96 秒（Snapdragon 7 Gen 4）",
            "限制": "仅 CPU，明显慢于 Apple"
          },
          {
            "项目": "Raspberry Pi 5",
            "项目的说法": "5 分钟用时 13.6 秒",
            "限制": "约为实时速度的 22 倍"
          },
          {
            "项目": "精度",
            "项目的说法": "词错误率 6.43%（六个基准集）",
            "限制": "Whisper large-v3-turbo 为 7.00%"
          },
          {
            "项目": "真实录音",
            "项目的说法": "会议和播客约 8–11%",
            "限制": "约每十个词需核对一个"
          },
          {
            "项目": "语言",
            "项目的说法": "25 种；不自动检测",
            "限制": "其他语言会得到流畅但错误的文本"
          },
          {
            "项目": "浏览器",
            "项目的说法": "下载 399 MB，Chrome 中占用 1.1 GB",
            "限制": "需要 1.2 GB；不支持 Node"
          }
        ]
      },
      privacy: {
        id: "privacy",
        title: "隐私、许可与网络",
        content: [
          "**据项目介绍，音频在设备上转写，不会离开设备，但 SDK 会为下载模型和检查许可联系 Desert Ant Labs。**"
        ],
        items: [
          "据[隐私政策](https://desertant.com/privacy)，模型在首次使用时从 Hugging Face 或 Desert Ant Labs 自己的服务器下载，这些服务器能看到下载者的 IP 地址。",
          "许可检查会发送安装 ID、应用标识、模型和 SDK 版本、平台，以及已设置的 API 密钥；[条款](https://license.desertant.com/terms)称它从不发送输入、输出或用户内容。",
          "开发使用无需 API 密钥。没有有效密钥而正式上线违反条款，README 称密钥免费。",
          "许可为源码可用：代码可以阅读，但使用受 Desert Ant Labs 许可约束，不允许移除或干扰许可检查。内置这些模型的应用需标注 Desert Ant Labs。",
          "开发方是 Desert Ant Labs B.V.；隐私政策给出的注册地为荷兰阿姆斯特丹，条款适用荷兰法律，由阿姆斯特丹法院管辖。"
        ]
      },
      setup: {
        id: "setup",
        title: "如何设置 Voz",
        numberedItems: [
          "想不写代码先体验，可安装 CLI：Apple 芯片的 Mac 或 Linux 用 `curl -fsSL https://desertant.com/install.sh | sh`，Windows 在 PowerShell 中用 `irm https://desertant.com/install.ps1 | iex`。",
          "用 `da voz talk.mp4 -t` 转写文件，每行带时间。模型在首次使用时下载。",
          "在自己的应用中加入 Swift 包、Gradle 依赖或 `npm i @desert-ant-labs/voz`。",
          "在首次引导时用 `Voz.download()` 下载模型，避免第一次转写等待。",
          "上线前在 platform.desertant.com 获取免费 API 密钥，并在加载第一个模型之前设置。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "硬件要求",
        items: [
          "**Apple：** iOS 18、macOS 15、tvOS 18 或 visionOS 2 及以上，Swift 6.2。",
          "**Android：** API 24 及以上，Kotlin 2.3 及以上，arm64-v8a 或 x86_64。",
          "**Windows：** 64 位；在 Intel Arc 140V 或 AMD Radeon 820M 上使用 GPU，其他机器使用 CPU。",
          "**浏览器：** Chrome 或 Edge 91+、Firefox 114+、Safari 16.4+，需约 1.2 GB 可用内存。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**字幕：** `da voz talk.mp4 --srt` 生成 talk.srt；`--vtt --txt` 生成另外两种格式。",
          "**说话人姓名：** `da voz talk.mp4 --speakers --names \"Anna,Ben\"` 为每行标注说话人，按首次发言顺序对应姓名。",
          "**人名与术语：** 在 Swift 和 Kotlin 中传入简短的 `vocabulary` 列表来引导拼写。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**输入不支持的语言。** 会得到通顺但错误的文字且不报错；请先用 Ear 模型检查语言。",
          "**多语言混合录音。** 一条未关闭的[缺陷报告](https://github.com/Desert-Ant-Labs/desert-ant-core/issues/245)称 Voz 可能跟随中途的语言切换，法语字幕可能变成英语（用户报告）。",
          "**从 Node.js 调用。** JavaScript 版本只在浏览器中运行；服务器端请用 Swift SDK。",
          "**词表过长。** 文档称冗长的通用词表会让转写变差。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Voz 与替代方案",
        content: [
          "下列语音转文字工具同样收录在目录中。"
        ],
        columns: [
          "工具",
          "适合场景",
          "价格"
        ],
        rows: [
          {
            "工具": "Voz",
            "适合场景": "你在开发应用，需要带词级时间戳的小型设备端模型",
            "价格": "有免费额度"
          },
          {
            "工具": "[faster-whisper](/zh/power-local-llm/faster-whisper-review)",
            "适合场景": "你需要用于 Whisper 模型的 Python 库",
            "价格": "免费"
          },
          {
            "工具": "[whisper.cpp](/zh/power-local-llm/whisper-cpp-review)",
            "适合场景": "你需要针对 CPU 和 GPU 优化的本地 Whisper 转写",
            "价格": "免费"
          },
          {
            "工具": "[SpeechBrain](/zh/power-local-llm/speechbrain-review)",
            "适合场景": "你需要覆盖多种语音任务的 PyTorch 工具包",
            "价格": "免费"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Voz 免费吗？",
            a: "Voz 开发使用免费，条款包含每月 10 万个免费许可；超出部分按许可付费。正式上线需要 API 密钥，许可为源码可用而非开源。"
          },
          {
            q: "Voz 支持哪些语言？",
            a: "25 种欧洲语言：保加利亚语、克罗地亚语、捷克语、丹麦语、荷兰语、英语、爱沙尼亚语、芬兰语、法语、德语、希腊语、匈牙利语、意大利语、拉脱维亚语、立陶宛语、马耳他语、波兰语、葡萄牙语、罗马尼亚语、俄语、斯洛伐克语、斯洛文尼亚语、西班牙语、瑞典语和乌克兰语。日语、中文、韩语和阿拉伯语不在列表中，且 Voz 不自动检测语言，据文档，不受支持语言的音频会返回流畅但错误的文本。"
          },
          {
            q: "有可以下载的 Voz 应用吗？",
            a: "没有单独的 Voz 应用。Voz 是面向开发者的 SDK。独立项目 Desert Ant CLI 提供 `da voz`，可在终端转写文件；PromptQuorum 未发现 Voz 的桌面或移动应用。"
          },
          {
            q: "Voz 可以离线使用吗？",
            a: "据项目介绍，转写在设备上运行。需要先下载模型，许可检查也会联系 Desert Ant Labs，因此首次运行需要联网。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "Voz 适合需要在自己的应用中加入语音转文字的开发者：覆盖 Apple 设备、Android、Windows、Linux 或网页，使用 25 种欧洲语言之一，需要词级时间戳，并且据项目介绍无需把音频发送到云服务。",
          "保留意见：它是 SDK 而不是应用；许可证允许查看源码但不是开源，免费层为每月 10 万个许可，生产环境需要 API 密钥；不支持中文、日语、韩语和阿拉伯语，也没有语言检测；速度与准确率数字为项目自己公布。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Voz 模型页](https://huggingface.co/desert-ant-labs/voz) — 语言、平台与许可.",
          "[GitHub 上的 desert-ant-core](https://github.com/Desert-Ant-Labs/desert-ant-core) — README 与运行要求.",
          "[Voz 文档](https://github.com/Desert-Ant-Labs/desert-ant-core/blob/main/docs/models/voz.md) — 速度、精度与限制.",
          "[SDK 7.1.1 版本](https://github.com/Desert-Ant-Labs/desert-ant-core/releases/tag/v7.1.1) — 版本与发布日期.",
          "[Desert Ant CLI](https://github.com/Desert-Ant-Labs/desert-ant-cli) — 命令行方式.",
          "[服务条款](https://license.desertant.com/terms) — 免费额度、许可检查与适用法律.",
          "[隐私政策](https://desertant.com/privacy) — 数据控制方、下载与数据.",
          "[Desert Ant Labs 网站](https://desertant.com) — 开发方."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[本地语音与音频工具对比](/zh/power-local-llm/local-llm-voice-audio-compared) — 语音工具并排比较。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/voz-review-hero-pt.webp",
    title: "Análise do Voz: SDK de reconhecimento de voz no dispositivo para 25 idiomas europeus",
    seoTitle: "Análise do Voz: SDK de voz para texto no dispositivo",
    intro: "O Voz é um SDK de reconhecimento de fala no próprio aparelho, com carimbo de tempo por palavra, da Desert Ant Labs, para aparelhos Apple, Android, Windows, Linux e navegador. É voltado a desenvolvedores de apps, com um caminho pela linha de comando através da Desert Ant CLI, separada. Abaixo estão a instalação, os requisitos, exemplos, licença, privacidade e limites conforme a documentação do projeto.",
    metaDescription: "Voz: fala em texto no aparelho com tempo por palavra em 25 idiomas e legendas pelo terminal. Instalação, licença e limites.",
    twitterDescription: "Voz: fala em texto no aparelho com tempo por palavra em 25 idiomas e legendas pelo terminal. Instalação, licença e limites.",
    audience: "Desenvolvedores que querem voz para texto dentro de um app para iOS, Android, desktop ou web em que, segundo o projeto, o áudio não é enviado a um serviço na nuvem, e leitores que querem conhecer primeiro os idiomas, a licença e os limites.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "voz review",
    targetKeywords: [
      "análise voz",
      "voz reconhecimento de voz",
      "desert ant labs voz",
      "sdk reconhecimento de voz no dispositivo",
      "voz parakeet"
    ],
    current_models_mentioned: [
      "Parakeet TDT 0.6B v3"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O Voz transcreve a fala no aparelho com um carimbo de tempo para cada palavra, e a [Desert Ant CLI](https://github.com/Desert-Ant-Labs/desert-ant-cli), que o acompanha, transforma uma gravação em legendas SRT ou VTT com um comando, segundo o projeto.** Cobre 25 idiomas europeus. É um SDK para desenvolvedores, de código visível, gratuito para desenvolvimento e até 100.000 licenças por mês.",
    quickAnswerTop: {
      pt: {
        question: "O Voz transcreve fala no meu dispositivo sem a nuvem?",
        answer: "Segundo o projeto, sim: o modelo é baixado no primeiro uso e a transcrição roda no dispositivo, então o áudio não sai dele. O Voz é um SDK para desenvolvedores; quem não programa pode experimentá-lo pela Desert Ant CLI, um projeto separado. Ele cobre 25 idiomas europeus e não inclui japonês, chinês, coreano nem árabe.",
        bullets: [
          "Licença de código disponível; gratuito para desenvolvimento e até 100.000 licenças por mês, o uso em produção exige uma chave de API.",
          "SDKs para Swift, Kotlin e JavaScript em iOS, macOS, Android, Windows, Linux e navegadores.",
          "Última versão consultada: SDK 7.1.1 de 23 de dezembro de 2026; pesos do modelo v0.7.0."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obter o Voz",
        anchor: "get-it"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que o Voz faz",
        anchor: "what-is-voz"
      },
      {
        label: "Velocidade, precisão e limites",
        anchor: "speed-and-limits"
      },
      {
        label: "Privacidade, licença e rede",
        anchor: "privacy"
      },
      {
        label: "Como configurar o Voz",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Perguntas frequentes",
        anchor: "faq"
      },
      {
        label: "Veredito",
        anchor: "verdict"
      },
      {
        label: "Fontes",
        anchor: "sources"
      },
      {
        label: "Leitura relacionada",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O Voz é um SDK para desenvolvedores, com pesos de modelo comprimidos, para reconhecimento de voz no dispositivo com marcas de tempo por palavra."
          },
          {
            type: "plain-terms",
            text: "Um programador adiciona o Voz a um app, e o app converte fala gravada em texto no celular ou no computador. Não há um app do Voz para baixar; o caminho por linha de comando é a Desert Ant CLI, um projeto separado."
          }
        ],
        items: [
          "Custo: gratuito para desenvolvimento; o nível gratuito cobre 100.000 licenças por mês e, acima disso, paga-se por licença; o uso em produção exige uma chave de API (gratuita, segundo o projeto).",
          "Licença: Desert Ant Labs Source-Available License, que não é uma licença de código aberto.",
          "Idiomas: 25 idiomas europeus; sem detecção automática do idioma.",
          "Plataformas: iOS, iPadOS, macOS, tvOS, visionOS, Android, Linux, Windows e navegadores; não Node.",
          "Última versão consultada: SDK 7.1.1 de 23 de dezembro de 2026; última atualização do repositório no mesmo dia."
        ],
        callouts: [
          {
            type: "note",
            text: "Esta análise se baseia na documentação do projeto, lida em 22 de dezembro de 2026 e 1º de janeiro de 2027. Não testamos o Voz."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obter o Voz",
        content: [
          "**O Voz é adicionado a um app como dependência; não há instalador só para o Voz.** O projeto documenta um pacote Swift, uma dependência Gradle e um pacote npm, além de um caminho por linha de comando pela Desert Ant CLI, um projeto separado.",
          "Linhas de instalação do projeto: `npm i @desert-ant-labs/voz` para JavaScript, `implementation(\"ai.desertant:voz\")` para Kotlin (com a plataforma `ai.desertant:bom`), o pacote Swift `desert-ant-core` com o produto `Voz` e `da voz talk.mp4 -t` depois de instalar a CLI."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[desertant.com](https://desertant.com)"
          },
          {
            Item: "Ficha do modelo",
            Link: "[Voz no Hugging Face](https://huggingface.co/desert-ant-labs/voz)"
          },
          {
            Item: "Código-fonte",
            Link: "[desert-ant-core no GitHub](https://github.com/Desert-Ant-Labs/desert-ant-core)"
          },
          {
            Item: "Documentação do Voz",
            Link: "[Documentação do Voz](https://github.com/Desert-Ant-Labs/desert-ant-core/blob/main/docs/models/voz.md)"
          },
          {
            Item: "Linha de comando",
            Link: "[Desert Ant CLI](https://github.com/Desert-Ant-Labs/desert-ant-cli)"
          },
          {
            Item: "Versão",
            Link: "[SDK 7.1.1](https://github.com/Desert-Ant-Labs/desert-ant-core/releases/tag/v7.1.1)"
          },
          {
            Item: "Termos",
            Link: "[Termos de Serviço](https://license.desertant.com/terms)"
          }
        ],
        note: "O Voz não tem um app próprio para o público geral. Segundo o README, as plataformas Apple exigem iOS 18 ou macOS 15 ou posterior com Swift 6.2, e o Android exige API de nível 24 e Kotlin 2.3."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "Voz"
        ],
        rows: [
          {
            Atributo: "Versão",
            Voz: "SDK 7.1.1, pesos do modelo v0.7.0"
          },
          {
            Atributo: "Publicada",
            Voz: "23 de dezembro de 2026"
          },
          {
            Atributo: "Licença",
            Voz: "Código disponível, não aberto"
          },
          {
            Atributo: "Plataformas",
            Voz: "Apple, Android, Windows, Linux, navegador"
          },
          {
            Atributo: "Preço",
            Voz: "Nível gratuito, 100.000 licenças/mês"
          },
          {
            Atributo: "Idiomas",
            Voz: "25 idiomas europeus"
          },
          {
            Atributo: "Modelo",
            Voz: "NVIDIA Parakeet TDT 0.6B v3, comprimido"
          },
          {
            Atributo: "Criador",
            Voz: "Desert Ant Labs B.V., Países Baixos"
          }
        ]
      },
      whatIs: {
        id: "what-is-voz",
        title: "O que o Voz faz",
        content: [
          "**O Voz converte fala gravada em texto com uma marca de tempo para cada palavra, no dispositivo.** Segundo o projeto, é o modelo Parakeet TDT 0.6B v3 da NVIDIA, convertido e comprimido para rodar em celulares, notebooks e no navegador. Ele processa a gravação janela por janela, de modo que um arquivo longo não exige mais memória que um curto.",
          "**Os desenvolvedores o chamam a partir de Swift, Kotlin ou JavaScript.** O SDK baixa o modelo no primeiro uso e o mantém no dispositivo. A documentação descreve ainda dicas de vocabulário para nomes e jargões em Swift e Kotlin, e sessões ao vivo em plataformas Apple.",
          "**O Voz é um dos vários modelos do Desert Ant Core,** ao lado de modelos de melhoria de áudio, detecção de palavras de preenchimento, rotulagem de falantes e identificação de idioma. A documentação recomenda verificar primeiro o idioma com o modelo de identificação de idioma. O comando da CLI `da voz talk.mp4 -t` imprime uma transcrição com o horário em cada linha."
        ]
      },
      details: {
        id: "speed-and-limits",
        title: "Velocidade, precisão e limites",
        content: [
          "**Os números de velocidade e precisão abaixo são do próprio projeto.**"
        ],
        columns: [
          "Item",
          "O que o projeto diz",
          "Limite"
        ],
        rows: [
          {
            Item: "Velocidade no iPhone",
            "O que o projeto diz": "10 min de áudio em 1,35 s (iPhone 17 Pro)",
            Limite: "Chip da Apple; não vale para outros"
          },
          {
            Item: "Velocidade no Android",
            "O que o projeto diz": "5 min em 6,96 s (Snapdragon 7 Gen 4)",
            Limite: "Só CPU; bem mais lento que a Apple"
          },
          {
            Item: "Raspberry Pi 5",
            "O que o projeto diz": "5 min em 13,6 s",
            Limite: "Cerca de 22 vezes o tempo real"
          },
          {
            Item: "Precisão",
            "O que o projeto diz": "6,43 % de taxa de erro, seis conjuntos",
            Limite: "Whisper large-v3-turbo: 7,00 %"
          },
          {
            Item: "Gravações reais",
            "O que o projeto diz": "Reuniões e podcasts, cerca de 8–11 %",
            Limite: "Confira cerca de uma em dez palavras"
          },
          {
            Item: "Idiomas",
            "O que o projeto diz": "25; sem detecção automática",
            Limite: "Outros idiomas geram texto fluente e errado"
          },
          {
            Item: "Navegador",
            "O que o projeto diz": "Download de 399 MB, 1,1 GB de memória no Chrome",
            Limite: "Exige 1,2 GB; sem Node"
          }
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidade, licença e rede",
        content: [
          "**Segundo o projeto, o áudio é transcrito no dispositivo e não sai dele, mas o SDK contata a Desert Ant Labs para baixar modelos e verificar a licença.**"
        ],
        items: [
          "O modelo é baixado no primeiro uso do Hugging Face ou dos servidores da própria Desert Ant Labs, que veem o endereço IP de quem baixa, segundo a [política de privacidade](https://desertant.com/privacy).",
          "A verificação de licença envia um ID de instalação, o identificador do app, as versões do modelo e do SDK, a plataforma e a chave de API, se houver; os [termos](https://license.desertant.com/terms) dizem que ela nunca envia entradas, saídas nem conteúdo dos usuários.",
          "O desenvolvimento não exige chave de API. O uso em produção sem uma chave válida viola os termos, e o README diz que as chaves são gratuitas.",
          "A licença é de código disponível: o código pode ser lido, mas o uso segue a licença da Desert Ant Labs, e remover ou interferir na verificação de licença não é permitido. Um app que inclui os modelos dá crédito à Desert Ant Labs.",
          "O criador é a Desert Ant Labs B.V.; a política de privacidade informa como sede registrada Amsterdã, Países Baixos, e os termos aplicam a lei neerlandesa, com os tribunais de Amsterdã."
        ]
      },
      setup: {
        id: "setup",
        title: "Como configurar o Voz",
        numberedItems: [
          "Para experimentar sem programar, instale a CLI em um Mac com Apple silicon ou no Linux com `curl -fsSL https://desertant.com/install.sh | sh`, ou no Windows pelo PowerShell com `irm https://desertant.com/install.ps1 | iex`.",
          "Transcreva um arquivo com `da voz talk.mp4 -t` para ter o tempo em cada linha. O modelo é baixado no primeiro uso.",
          "No seu app, adicione o pacote Swift, a dependência do Gradle ou `npm i @desert-ant-labs/voz`.",
          "Baixe o modelo na apresentação inicial com `Voz.download()` para a primeira transcrição não esperar.",
          "Antes de ir para produção, pegue uma chave de API gratuita em platform.desertant.com e defina-a antes de carregar o primeiro modelo."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        items: [
          "**Apple:** iOS 18, macOS 15, tvOS 18 ou visionOS 2 ou mais recentes, com Swift 6.2.",
          "**Android:** nível de API 24 ou superior, Kotlin 2.3 ou mais recente, arm64-v8a ou x86_64.",
          "**Windows:** 64 bits; usa a GPU na Intel Arc 140V ou AMD Radeon 820M; nos demais casos, a CPU.",
          "**Navegador:** Chrome ou Edge 91+, Firefox 114+ ou Safari 16.4+, com cerca de 1,2 GB de memória disponível."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Legendas:** `da voz talk.mp4 --srt` grava talk.srt; `--vtt --txt` gera os outros dois formatos.",
          "**Nomes de quem fala:** `da voz talk.mp4 --speakers --names \"Anna,Ben\"` rotula cada linha, na ordem da primeira fala.",
          "**Nomes próprios e jargão:** em Swift e Kotlin, uma lista `vocabulary` curta orienta a grafia."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Enviar um idioma não suportado.** Sai um texto fluente, porém errado, sem erro; verifique o idioma antes com o modelo Ear.",
          "**Gravações com mais de um idioma.** Um [relato de bug](https://github.com/Desert-Ant-Labs/desert-ant-core/issues/245) em aberto diz que o Voz pode acompanhar uma troca de idioma, e uma legenda em francês pode sair em inglês (relato de usuário).",
          "**Chamar pelo Node.js.** Em JavaScript, o Voz roda só no navegador; em servidor, use o SDK Swift.",
          "**Lista de palavras longa.** Segundo a documentação, uma lista genérica longa piora as transcrições."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Voz e as alternativas",
        content: [
          "Estas ferramentas de voz para texto também estão no diretório."
        ],
        columns: [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        rows: [
          {
            Ferramenta: "Voz",
            "Escolha quando": "Você cria um app e quer modelos pequenos no dispositivo com marcas de tempo por palavra",
            "Preço": "Nível gratuito"
          },
          {
            Ferramenta: "[faster-whisper](/pt/power-local-llm/faster-whisper-review)",
            "Escolha quando": "Você quer uma biblioteca Python para modelos Whisper",
            "Preço": "Grátis"
          },
          {
            Ferramenta: "[whisper.cpp](/pt/power-local-llm/whisper-cpp-review)",
            "Escolha quando": "Você quer transcrição local com Whisper otimizada para CPU e GPU",
            "Preço": "Grátis"
          },
          {
            Ferramenta: "[SpeechBrain](/pt/power-local-llm/speechbrain-review)",
            "Escolha quando": "Você quer um kit PyTorch para várias tarefas de fala",
            "Preço": "Grátis"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Voz é gratuito?",
            a: "O Voz é gratuito para desenvolvimento, e os termos incluem 100.000 licenças por mês sem custo; acima disso, paga-se por licença. O uso em produção exige uma chave de API, e a licença é de código disponível, não de código aberto."
          },
          {
            q: "Quais idiomas o Voz suporta?",
            a: "25 idiomas europeus: búlgaro, croata, tcheco, dinamarquês, holandês, inglês, estoniano, finlandês, francês, alemão, grego, húngaro, italiano, letão, lituano, maltês, polonês, português, romeno, russo, eslovaco, esloveno, espanhol, sueco e ucraniano. Japonês, chinês, coreano e árabe não estão na lista, e o Voz não detecta o idioma, então áudio em um idioma não suportado volta como texto fluente, mas errado, segundo a documentação."
          },
          {
            q: "Existe um app do Voz para baixar?",
            a: "Não só para o Voz. O Voz é um SDK para desenvolvedores. A Desert Ant CLI, um projeto separado, oferece `da voz` para transcrever um arquivo no terminal, e a PromptQuorum não encontrou app de desktop ou mobile para o Voz."
          },
          {
            q: "O Voz funciona offline?",
            a: "Segundo o projeto, a transcrição roda no dispositivo. O modelo precisa ser baixado antes e as verificações de licença contatam a Desert Ant Labs, então a primeira execução exige conexão."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O Voz serve a desenvolvedores que precisam de voz para texto dentro do próprio app em dispositivos Apple, Android, Windows, Linux ou na web, em um dos 25 idiomas europeus, com marcas de tempo por palavra e, segundo o projeto, sem enviar áudio a um serviço na nuvem.",
          "As ressalvas: é um SDK, não um app; a licença deixa ver o código, mas não é open source, com faixa gratuita de 100.000 licenças por mês e chave de API em produção; não há japonês, chinês, coreano nem árabe, nem detecção de idioma; os números de velocidade e precisão são do projeto."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Ficha do modelo Voz](https://huggingface.co/desert-ant-labs/voz) — idiomas, plataformas e licença.",
          "[desert-ant-core no GitHub](https://github.com/Desert-Ant-Labs/desert-ant-core) — README e requisitos.",
          "[Documentação do Voz](https://github.com/Desert-Ant-Labs/desert-ant-core/blob/main/docs/models/voz.md) — velocidade, precisão e limitações.",
          "[Versão 7.1.1 do SDK](https://github.com/Desert-Ant-Labs/desert-ant-core/releases/tag/v7.1.1) — versão e data de publicação.",
          "[Desert Ant CLI](https://github.com/Desert-Ant-Labs/desert-ant-cli) — caminho por linha de comando.",
          "[Termos de Serviço](https://license.desertant.com/terms) — nível gratuito, verificação de licença e lei aplicável.",
          "[Política de privacidade](https://desertant.com/privacy) — controlador, downloads e dados.",
          "[Site da Desert Ant Labs](https://desertant.com) — criador."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Ferramentas locais de voz e áudio comparadas](/pt/power-local-llm/local-llm-voice-audio-compared) — ferramentas de voz lado a lado.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/voz-review-hero-ar.webp",
    title: "مراجعة Voz: حزمة SDK للتعرّف على الكلام على الجهاز بـ 25 لغة أوروبية",
    seoTitle: "مراجعة Voz: SDK لتحويل الكلام إلى نص على الجهاز",
    intro: "Voz حزمة تطوير من Desert Ant Labs للتعرّف على الكلام على الجهاز مع توقيت لكل كلمة، لأجهزة Apple وAndroid وWindows وLinux والمتصفح. وهي موجهة لمطوري التطبيقات، مع طريق عبر سطر الأوامر من خلال أداة Desert Ant CLI المنفصلة. تجد أدناه الإعداد ومتطلبات العتاد وأمثلة الاستخدام والرخصة والخصوصية والحدود من وثائق المشروع.",
    metaDescription: "Voz تحوّل الكلام إلى نص على الجهاز بتوقيت لكل كلمة في 25 لغة أوروبية، مع إنشاء ترجمات من الطرفية. الإعداد والرخصة والحدود.",
    twitterDescription: "Voz تحوّل الكلام إلى نص على الجهاز بتوقيت لكل كلمة في 25 لغة أوروبية، مع إنشاء ترجمات من الطرفية. الإعداد والرخصة والحدود.",
    audience: "المطوّرون الذين يريدون تحويل الكلام إلى نص داخل تطبيق iOS أو Android أو سطح المكتب أو الويب حيث لا يُرسل الصوت، وفق المشروع، إلى خدمة سحابية، والقرّاء الذين يريدون معرفة اللغات والترخيص والحدود أولاً.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "voz review",
    targetKeywords: [
      "مراجعة voz",
      "voz التعرف على الكلام",
      "desert ant labs voz",
      "sdk التعرف على الكلام على الجهاز",
      "voz parakeet"
    ],
    current_models_mentioned: [
      "Parakeet TDT 0.6B v3"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**تحوّل Voz الكلام إلى نص على الجهاز نفسه مع توقيت لكل كلمة، وتحوّل أداة [Desert Ant CLI](https://github.com/Desert-Ant-Labs/desert-ant-cli) المرافقة التسجيل إلى ترجمات SRT أو VTT بأمر واحد، وفق المشروع.** تغطي 25 لغة أوروبية. وهي حزمة تطوير (SDK) بشيفرة متاحة للاطلاع، ومجانية للتطوير وحتى 100,000 ترخيص شهرياً.",
    quickAnswerTop: {
      ar: {
        question: "هل يحوّل Voz الكلام إلى نص على جهازي دون السحابة؟",
        answer: "بحسب المشروع، نعم: يُنزَّل النموذج عند أول استخدام ويجري التحويل على الجهاز، فلا يغادره الصوت. Voz حزمة SDK للمطوّرين؛ ومن لا يكتب شيفرة يمكنه تجربتها عبر Desert Ant CLI، وهو مشروع منفصل. تغطي 25 لغة أوروبية ولا تشمل اليابانية ولا الصينية ولا الكورية ولا العربية.",
        bullets: [
          "ترخيص متاح المصدر؛ مجاني للتطوير ولحد 100,000 ترخيص شهرياً، ويتطلب الإنتاج مفتاح API.",
          "حزم SDK لـ Swift وKotlin وJavaScript على iOS وmacOS وAndroid وWindows وLinux والمتصفحات.",
          "آخر إصدار اطّلعنا عليه: SDK 7.1.1 بتاريخ 23 ديسمبر 2026؛ أوزان النموذج v0.7.0."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "الحصول على Voz",
        anchor: "get-it"
      },
      {
        label: "نظرة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ما الذي يفعله Voz",
        anchor: "what-is-voz"
      },
      {
        label: "السرعة والدقة والحدود",
        anchor: "speed-and-limits"
      },
      {
        label: "الخصوصية والترخيص والشبكة",
        anchor: "privacy"
      },
      {
        label: "طريقة إعداد Voz",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware-requirements"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "البدائل",
        anchor: "vs-alternatives"
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "faq"
      },
      {
        label: "الخلاصة",
        anchor: "verdict"
      },
      {
        label: "المصادر",
        anchor: "sources"
      },
      {
        label: "قراءات ذات صلة",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Voz حزمة SDK للمطوّرين مع أوزان نموذج مضغوطة للتعرّف على الكلام على الجهاز مع طوابع زمنية للكلمات."
          },
          {
            type: "plain-terms",
            text: "يضيف المبرمج Voz إلى تطبيق، فيحوّل التطبيق الكلام المسجّل إلى نص على الهاتف أو الحاسوب. لا يوجد تطبيق Voz للتنزيل؛ وطريقة سطر الأوامر هي Desert Ant CLI المنفصل."
          }
        ],
        items: [
          "التكلفة: مجاني للتطوير؛ يغطي المستوى المجاني 100,000 ترخيص شهرياً وما فوق ذلك يُدفع عن كل ترخيص؛ ويتطلب الإنتاج مفتاح API (والمفاتيح مجانية بحسب المشروع).",
          "الترخيص: Desert Ant Labs Source-Available License، وهو ليس ترخيصاً مفتوح المصدر.",
          "اللغات: 25 لغة أوروبية؛ دون اكتشاف تلقائي للغة.",
          "المنصات: iOS وiPadOS وmacOS وtvOS وvisionOS وAndroid وLinux وWindows والمتصفحات؛ ولا تدعم Node.",
          "آخر إصدار اطّلعنا عليه: SDK 7.1.1 بتاريخ 23 ديسمبر 2026؛ وآخر تحديث للمستودع في اليوم نفسه."
        ],
        callouts: [
          {
            type: "note",
            text: "تستند هذه المراجعة إلى وثائق المشروع التي اطّلعنا عليها في 22 ديسمبر 2026 و1 يناير 2027. لم نجرّب Voz بأنفسنا."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على Voz",
        content: [
          "**يُضاف Voz إلى التطبيق كاعتماد (dependency)؛ ولا يوجد مثبّت لـ Voz وحده.** يوثّق المشروع حزمة Swift واعتماد Gradle وحزمة npm، إضافةً إلى طريقة سطر أوامر عبر Desert Ant CLI المنفصل.",
          "أسطر التثبيت من المشروع: `npm i @desert-ant-labs/voz` لـ JavaScript، و`implementation(\"ai.desertant:voz\")` لـ Kotlin (مع منصة `ai.desertant:bom`)، وحزمة Swift باسم `desert-ant-core` مع المنتج `Voz`، والأمر `da voz talk.mp4 -t` بعد تثبيت CLI."
        ],
        columns: [
          "البند",
          "الرابط"
        ],
        rows: [
          {
            "البند": "الموقع",
            "الرابط": "[desertant.com](https://desertant.com)"
          },
          {
            "البند": "صفحة النموذج",
            "الرابط": "[Voz على Hugging Face](https://huggingface.co/desert-ant-labs/voz)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[desert-ant-core على GitHub](https://github.com/Desert-Ant-Labs/desert-ant-core)"
          },
          {
            "البند": "وثائق Voz",
            "الرابط": "[وثائق Voz](https://github.com/Desert-Ant-Labs/desert-ant-core/blob/main/docs/models/voz.md)"
          },
          {
            "البند": "سطر الأوامر",
            "الرابط": "[Desert Ant CLI](https://github.com/Desert-Ant-Labs/desert-ant-cli)"
          },
          {
            "البند": "الإصدار",
            "الرابط": "[SDK 7.1.1](https://github.com/Desert-Ant-Labs/desert-ant-core/releases/tag/v7.1.1)"
          },
          {
            "البند": "الشروط",
            "الرابط": "[شروط الخدمة](https://license.desertant.com/terms)"
          }
        ],
        note: "ليس لـ Voz تطبيق خاص للمستخدم العادي. بحسب README، تتطلب منصات Apple نظام iOS 18 أو macOS 15 أو أحدث مع Swift 6.2، ويتطلب Android مستوى API 24 وKotlin 2.3."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "نظرة سريعة",
        columns: [
          "السمة",
          "Voz"
        ],
        rows: [
          {
            "السمة": "الإصدار",
            Voz: "SDK 7.1.1، أوزان النموذج v0.7.0"
          },
          {
            "السمة": "تاريخ الإصدار",
            Voz: "23 ديسمبر 2026"
          },
          {
            "السمة": "الترخيص",
            Voz: "متاح المصدر وليس مفتوحاً"
          },
          {
            "السمة": "المنصات",
            Voz: "Apple وAndroid وWindows وLinux والمتصفح"
          },
          {
            "السمة": "السعر",
            Voz: "مستوى مجاني، 100,000 ترخيص شهرياً"
          },
          {
            "السمة": "اللغات",
            Voz: "25 لغة أوروبية"
          },
          {
            "السمة": "النموذج",
            Voz: "NVIDIA Parakeet TDT 0.6B v3 مضغوط"
          },
          {
            "السمة": "الجهة المطوّرة",
            Voz: "Desert Ant Labs B.V.، هولندا"
          }
        ]
      },
      whatIs: {
        id: "what-is-voz",
        title: "ما الذي يفعله Voz",
        content: [
          "**يحوّل Voz الكلام المسجّل إلى نص مع طابع زمني لكل كلمة، على الجهاز.** بحسب المشروع، هو نموذج Parakeet TDT 0.6B v3 من NVIDIA بعد تحويله وضغطه ليعمل على الهواتف والحواسيب المحمولة وفي المتصفح. يعالج التسجيل نافذةً بعد نافذة، فلا يحتاج الملف الطويل إلى ذاكرة أكبر من القصير.",
          "**يستدعيه المطوّرون من Swift أو Kotlin أو JavaScript.** تنزّل الحزمة النموذج عند أول استخدام وتبقيه على الجهاز. وتصف الوثائق أيضاً تلميحات المفردات للأسماء والمصطلحات في Swift وKotlin، وجلسات مباشرة على منصات Apple.",
          "**Voz واحد من نماذج كثيرة في Desert Ant Core،** إلى جانب نماذج لتحسين الصوت واكتشاف كلمات الحشو وتمييز المتحدثين وتحديد اللغة. وتوصي الوثائق بالتحقق من اللغة أولاً بنموذج تحديد اللغة. ويطبع أمر CLI المسمّى `da voz talk.mp4 -t` نصاً مفرّغاً مع الوقت في كل سطر."
        ]
      },
      details: {
        id: "speed-and-limits",
        title: "السرعة والدقة والحدود",
        content: [
          "**أرقام السرعة والدقة أدناه هي أرقام المشروع نفسه.**"
        ],
        columns: [
          "البند",
          "ما يقوله المشروع",
          "الحد"
        ],
        rows: [
          {
            "البند": "السرعة على iPhone",
            "ما يقوله المشروع": "10 دقائق من الصوت في 1.35 ث (iPhone 17 Pro)",
            "الحد": "شريحة Apple؛ لا تنطبق على غيرها"
          },
          {
            "البند": "السرعة على Android",
            "ما يقوله المشروع": "5 دقائق في 6.96 ث (Snapdragon 7 Gen 4)",
            "الحد": "المعالج فقط؛ أبطأ كثيراً من Apple"
          },
          {
            "البند": "Raspberry Pi 5",
            "ما يقوله المشروع": "5 دقائق في 13.6 ث",
            "الحد": "نحو 22 ضعف الزمن الحقيقي"
          },
          {
            "البند": "الدقة",
            "ما يقوله المشروع": "معدل خطأ الكلمات 6.43% في ست مجموعات اختبار",
            "الحد": "Whisper large-v3-turbo: 7.00%"
          },
          {
            "البند": "تسجيلات واقعية",
            "ما يقوله المشروع": "الاجتماعات والبودكاست نحو 8–11%",
            "الحد": "راجع كلمة من كل عشر تقريباً"
          },
          {
            "البند": "اللغات",
            "ما يقوله المشروع": "25؛ دون اكتشاف تلقائي",
            "الحد": "لغات أخرى تعطي نصاً سلساً لكنه خاطئ"
          },
          {
            "البند": "المتصفح",
            "ما يقوله المشروع": "تنزيل 399 MB، و1.1 GB ذاكرة في Chrome",
            "الحد": "يتطلب 1.2 GB؛ دون Node"
          }
        ]
      },
      privacy: {
        id: "privacy",
        title: "الخصوصية والترخيص والشبكة",
        content: [
          "**بحسب المشروع، يُحوَّل الصوت إلى نص على الجهاز ولا يغادره، لكن الحزمة تتصل بـ Desert Ant Labs لتنزيل النماذج والتحقق من الترخيص.**"
        ],
        items: [
          "يُنزَّل النموذج عند أول استخدام من Hugging Face أو من خوادم Desert Ant Labs نفسها، وهذه الخوادم ترى عنوان IP لمن ينزّل، بحسب [سياسة الخصوصية](https://desertant.com/privacy).",
          "يرسل فحص الترخيص معرّف التثبيت ومعرّف التطبيق وإصدارَي النموذج والحزمة والمنصة ومفتاح API إن وُجد؛ وتقول [الشروط](https://license.desertant.com/terms) إنه لا يرسل أبداً المدخلات ولا المخرجات ولا محتوى المستخدمين.",
          "لا يتطلب التطوير مفتاح API. والإنتاج بلا مفتاح صالح يخالف الشروط، ويقول README إن المفاتيح مجانية.",
          "الترخيص متاح المصدر: يمكن قراءة الشيفرة لكن الاستخدام يخضع لترخيص Desert Ant Labs، ولا يُسمح بإزالة فحص الترخيص أو التدخل فيه. والتطبيق الذي يضمّن النماذج ينسب الفضل إلى Desert Ant Labs.",
          "الجهة المطوّرة هي Desert Ant Labs B.V.؛ وتذكر سياسة الخصوصية أن مقرها المسجّل أمستردام، هولندا، وتطبّق الشروط القانون الهولندي مع محاكم أمستردام."
        ]
      },
      setup: {
        id: "setup",
        title: "طريقة إعداد Voz",
        numberedItems: [
          "للتجربة دون كتابة شيفرة ثبّت الأداة: على جهاز Mac بشريحة Apple أو على Linux بالأمر `curl -fsSL https://desertant.com/install.sh | sh`، وعلى Windows في PowerShell بالأمر `irm https://desertant.com/install.ps1 | iex`.",
          "فرّغ ملفاً بالأمر `da voz talk.mp4 -t` لتحصل على الوقت في كل سطر. يُنزّل النموذج عند أول استخدام.",
          "في تطبيقك أضف حزمة Swift أو اعتمادية Gradle أو `npm i @desert-ant-labs/voz`.",
          "نزّل النموذج أثناء شاشة الترحيب عبر `Voz.download()` كي لا ينتظر التفريغ الأول.",
          "قبل الإطلاق احصل على مفتاح API مجاني من platform.desertant.com واضبطه قبل تحميل أول نموذج."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات العتاد",
        items: [
          "**Apple:** ‏iOS 18 أو macOS 15 أو tvOS 18 أو visionOS 2 وما بعدها، مع Swift 6.2.",
          "**Android:** مستوى API ‏24 أو أعلى، وKotlin 2.3 أو أحدث، وarm64-v8a أو x86_64.",
          "**Windows:** إصدار 64 بت؛ تُستخدم بطاقة الرسوميات في Intel Arc 140V أو AMD Radeon 820M، وإلا فالمعالج.",
          "**المتصفح:** Chrome أو Edge ‏91+ أو Firefox ‏114+ أو Safari ‏16.4+، مع نحو 1.2 GB من الذاكرة المتاحة."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "**الترجمات:** الأمر `da voz talk.mp4 --srt` يكتب talk.srt، و`--vtt --txt` ينتج الصيغتين الأخريين.",
          "**أسماء المتحدثين:** `da voz talk.mp4 --speakers --names \"Anna,Ben\"` يضع اسماً لكل سطر بترتيب أول ظهور.",
          "**الأسماء والمصطلحات:** في Swift وKotlin تمرّر قائمة `vocabulary` قصيرة لتوجيه الإملاء."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**إدخال لغة غير مدعومة.** يخرج نص سلس لكنه خاطئ دون أي خطأ؛ تحقق من اللغة أولاً بنموذج Ear.",
          "**تسجيلات بأكثر من لغة.** يقول [تقرير خلل](https://github.com/Desert-Ant-Labs/desert-ant-core/issues/245) مفتوح إن Voz قد تتبع تبديل اللغة أثناء التسجيل فتخرج ترجمة فرنسية بالإنجليزية (تقرير مستخدم).",
          "**الاستدعاء من Node.js.** نسخة JavaScript تعمل في المتصفح فقط؛ على الخادم استخدم حزمة Swift.",
          "**قائمة مفردات طويلة.** تقول الوثائق إن القائمة العامة الطويلة تُضعف التفريغ."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Voz مقابل البدائل",
        content: [
          "أدوات تحويل الكلام إلى نص التالية موجودة أيضاً في الدليل."
        ],
        columns: [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        rows: [
          {
            "الأداة": "Voz",
            "اخترها عندما": "تبني تطبيقاً وتريد نماذج صغيرة على الجهاز مع طوابع زمنية للكلمات",
            "السعر": "مستوى مجاني"
          },
          {
            "الأداة": "[faster-whisper](/ar/power-local-llm/faster-whisper-review)",
            "اخترها عندما": "تريد مكتبة Python لنماذج Whisper",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[whisper.cpp](/ar/power-local-llm/whisper-cpp-review)",
            "اخترها عندما": "تريد تفريغاً محلياً بـ Whisper محسّناً للمعالج وبطاقة الرسوميات",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[SpeechBrain](/ar/power-local-llm/speechbrain-review)",
            "اخترها عندما": "تريد حزمة أدوات PyTorch لعدة مهام كلامية",
            "السعر": "مجاني"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Voz مجاني؟",
            a: "Voz مجاني للتطوير، وتتضمن الشروط 100,000 ترخيص شهرياً بلا رسوم؛ وما فوق ذلك يُدفع عن كل ترخيص. ويتطلب الإنتاج مفتاح API، والترخيص متاح المصدر وليس مفتوح المصدر."
          },
          {
            q: "ما اللغات التي يدعمها Voz؟",
            a: "25 لغة أوروبية: البلغارية والكرواتية والتشيكية والدنماركية والهولندية والإنجليزية والإستونية والفنلندية والفرنسية والألمانية واليونانية والمجرية والإيطالية واللاتفية والليتوانية والمالطية والبولندية والبرتغالية والرومانية والروسية والسلوفاكية والسلوفينية والإسبانية والسويدية والأوكرانية. اليابانية والصينية والكورية والعربية ليست في القائمة، ولا يكتشف Voz اللغة، لذا يعيد الصوت بلغة غير مدعومة نصاً سلساً لكنه خاطئ، بحسب الوثائق."
          },
          {
            q: "هل يوجد تطبيق Voz يمكنني تنزيله؟",
            a: "ليس لـ Voz وحده. Voz حزمة SDK للمطوّرين. ويوفّر Desert Ant CLI المنفصل الأمر `da voz` لتفريغ ملف في الطرفية، ولم تعثر PromptQuorum على تطبيق لسطح المكتب أو للجوال لـ Voz."
          },
          {
            q: "هل يعمل Voz دون اتصال بالإنترنت؟",
            a: "بحسب المشروع، يجري التحويل على الجهاز. يجب تنزيل النموذج أولاً، وتتصل فحوص الترخيص بـ Desert Ant Labs، لذا يحتاج التشغيل الأول إلى اتصال."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يناسب Voz المطوّرين الذين يحتاجون إلى تحويل الكلام إلى نص داخل تطبيقهم على أجهزة Apple أو Android أو Windows أو Linux أو الويب، بإحدى 25 لغة أوروبية، مع طوابع زمنية للكلمات ووفق المشروع دون إرسال الصوت إلى خدمة سحابية.",
          "التحفظات: إنها حزمة تطوير لا تطبيق؛ الرخصة تتيح الاطلاع على الشيفرة لكنها ليست مفتوحة المصدر، مع فئة مجانية حتى 100,000 ترخيص شهرياً ومفتاح API للإنتاج؛ ولا تدعم اليابانية ولا الصينية ولا الكورية ولا العربية، ولا تكتشف اللغة؛ وأرقام السرعة والدقة من المشروع."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[صفحة نموذج Voz](https://huggingface.co/desert-ant-labs/voz) — اللغات والمنصات والترخيص.",
          "[desert-ant-core على GitHub](https://github.com/Desert-Ant-Labs/desert-ant-core) — README والمتطلبات.",
          "[وثائق Voz](https://github.com/Desert-Ant-Labs/desert-ant-core/blob/main/docs/models/voz.md) — السرعة والدقة والقيود.",
          "[إصدار SDK 7.1.1](https://github.com/Desert-Ant-Labs/desert-ant-core/releases/tag/v7.1.1) — رقم الإصدار وتاريخه.",
          "[Desert Ant CLI](https://github.com/Desert-Ant-Labs/desert-ant-cli) — طريقة سطر الأوامر.",
          "[شروط الخدمة](https://license.desertant.com/terms) — المستوى المجاني وفحص الترخيص والقانون الواجب التطبيق.",
          "[سياسة الخصوصية](https://desertant.com/privacy) — المتحكم في البيانات والتنزيلات والبيانات.",
          "[موقع Desert Ant Labs](https://desertant.com) — الجهة المطوّرة."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[أدوات الصوت والكلام المحلية: مقارنة](/ar/power-local-llm/local-llm-voice-audio-compared) — أدوات الكلام جنباً إلى جنب.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/voz-review-hero-ko.webp",
    title: "Voz 리뷰: 유럽 25개 언어를 지원하는 온디바이스 음성 인식 SDK",
    seoTitle: "Voz 리뷰: 온디바이스 음성 인식 SDK",
    intro: "Voz는 Desert Ant Labs가 만든 단어 단위 타임스탬프 지원 온디바이스 음성 인식 SDK로, Apple 기기, Android, Windows, Linux, 브라우저에서 동작합니다. 앱 개발자용 도구이며 별도의 Desert Ant CLI를 통해 명령줄에서도 쓸 수 있습니다. 아래에 프로젝트 문서를 바탕으로 설치, 하드웨어 요구 사항, 사용 예시, 라이선스, 개인정보, 한계를 정리했습니다.",
    metaDescription: "Voz는 단어별 시간 정보와 함께 유럽 25개 언어를 기기에서 받아쓰고 명령어로 자막을 만듭니다. 설치, 라이선스, 한계 정리.",
    twitterDescription: "Voz는 단어별 시간 정보와 함께 유럽 25개 언어를 기기에서 받아쓰고 명령어로 자막을 만듭니다. 설치, 라이선스, 한계 정리.",
    audience: "iOS, Android, 데스크톱, 웹 앱에 프로젝트에 따르면 음성을 클라우드로 보내지 않고 음성-텍스트 변환을 넣으려는 개발자와, 지원 언어와 라이선스, 한계를 먼저 알고 싶은 독자.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "voz review",
    targetKeywords: [
      "voz 리뷰",
      "voz 음성 인식",
      "desert ant labs voz",
      "온디바이스 음성 인식 sdk",
      "voz parakeet"
    ],
    current_models_mentioned: [
      "Parakeet TDT 0.6B v3"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Voz는 기기에서 음성을 텍스트로 바꾸며 단어마다 타임스탬프를 붙입니다. 프로젝트에 따르면 함께 제공되는 [Desert Ant CLI](https://github.com/Desert-Ant-Labs/desert-ant-cli)로 명령 한 번에 녹음을 SRT나 VTT 자막으로 만들 수 있습니다.** 유럽 25개 언어를 지원합니다. 개발자용 SDK로 소스를 볼 수 있으며, 개발 용도와 월 10만 라이선스까지는 무료입니다.",
    quickAnswerTop: {
      ko: {
        question: "Voz는 클라우드 없이 내 기기에서 음성을 텍스트로 변환합니까?",
        answer: "프로젝트에 따르면 그렇습니다. 모델은 처음 사용할 때 내려받고 변환은 기기에서 실행되므로 오디오는 기기를 떠나지 않습니다. Voz는 개발자용 SDK이며, 코드를 쓰지 않는 사용자는 별도 프로젝트인 Desert Ant CLI로 써 볼 수 있습니다. 유럽 25개 언어를 지원하며 일본어, 중국어, 한국어, 아랍어는 포함되지 않습니다.",
        bullets: [
          "소스 공개형 라이선스. 개발 용도와 월 100,000 라이선스까지 무료이며, 실서비스에는 API 키가 필요합니다.",
          "iOS, macOS, Android, Windows, Linux, 브라우저용 Swift, Kotlin, JavaScript SDK.",
          "최신 릴리스: SDK 7.1.1(2026년 12월 23일), 모델 가중치 v0.7.0."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "Voz 받기",
        anchor: "get-it"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "Voz가 하는 일",
        anchor: "what-is-voz"
      },
      {
        label: "속도, 정확도, 한계",
        anchor: "speed-and-limits"
      },
      {
        label: "개인정보, 라이선스, 네트워크",
        anchor: "privacy"
      },
      {
        label: "Voz 설정 방법",
        anchor: "setup"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware-requirements"
      },
      {
        label: "사용 예시",
        anchor: "usage-examples"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "대안",
        anchor: "vs-alternatives"
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq"
      },
      {
        label: "결론",
        anchor: "verdict"
      },
      {
        label: "출처",
        anchor: "sources"
      },
      {
        label: "관련 글",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Voz는 단어 타임스탬프가 있는 온디바이스 음성 인식을 위한, 압축된 모델 가중치가 포함된 개발자용 SDK입니다."
          },
          {
            type: "plain-terms",
            text: "개발자가 앱에 Voz를 넣으면 앱이 녹음된 음성을 휴대폰이나 컴퓨터에서 텍스트로 바꿉니다. 내려받아 쓰는 Voz 앱은 없고, 명령줄 방식은 별도 프로젝트인 Desert Ant CLI입니다."
          }
        ],
        items: [
          "비용: 개발 용도는 무료입니다. 무료 구간은 월 100,000 라이선스이며 초과하면 라이선스당 요금이 붙습니다. 실서비스에는 API 키가 필요합니다(프로젝트에 따르면 키는 무료).",
          "라이선스: Desert Ant Labs Source-Available License. 오픈 소스 라이선스가 아닙니다.",
          "언어: 유럽 25개 언어. 언어 자동 감지는 없습니다.",
          "플랫폼: iOS, iPadOS, macOS, tvOS, visionOS, Android, Linux, Windows, 브라우저. Node는 지원하지 않습니다.",
          "최신 릴리스: SDK 7.1.1(2026년 12월 23일). 저장소의 마지막 업데이트도 같은 날입니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이 리뷰는 2026년 12월 22일과 2027년 1월 1일에 확인한 프로젝트 문서를 바탕으로 합니다. Voz를 직접 써 보지는 않았습니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Voz 받기",
        content: [
          "**Voz는 의존성으로 앱에 추가합니다. Voz만을 위한 설치 프로그램은 없습니다.** 프로젝트는 Swift 패키지, Gradle 의존성, npm 패키지를 문서화하고 있으며, 별도 프로젝트인 Desert Ant CLI를 통한 명령줄 방식도 있습니다.",
          "프로젝트가 안내하는 설치 방법: JavaScript는 `npm i @desert-ant-labs/voz`, Kotlin은 `implementation(\"ai.desertant:voz\")`(`ai.desertant:bom` 플랫폼과 함께), Swift는 `desert-ant-core` 패키지의 `Voz` 제품, CLI를 설치한 뒤에는 `da voz talk.mp4 -t`입니다."
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "링크": "[desertant.com](https://desertant.com)"
          },
          {
            "항목": "모델 카드",
            "링크": "[Hugging Face의 Voz](https://huggingface.co/desert-ant-labs/voz)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 desert-ant-core](https://github.com/Desert-Ant-Labs/desert-ant-core)"
          },
          {
            "항목": "Voz 문서",
            "링크": "[Voz 문서](https://github.com/Desert-Ant-Labs/desert-ant-core/blob/main/docs/models/voz.md)"
          },
          {
            "항목": "명령줄",
            "링크": "[Desert Ant CLI](https://github.com/Desert-Ant-Labs/desert-ant-cli)"
          },
          {
            "항목": "릴리스",
            "링크": "[SDK 7.1.1](https://github.com/Desert-Ant-Labs/desert-ant-core/releases/tag/v7.1.1)"
          },
          {
            "항목": "이용 약관",
            "링크": "[서비스 약관](https://license.desertant.com/terms)"
          }
        ],
        note: "Voz에는 일반 사용자용 전용 앱이 없습니다. README에 따르면 Apple 플랫폼은 iOS 18 또는 macOS 15 이상과 Swift 6.2가, Android는 API 레벨 24와 Kotlin 2.3이 필요합니다."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "Voz"
        ],
        rows: [
          {
            "항목": "버전",
            Voz: "SDK 7.1.1, 모델 가중치 v0.7.0"
          },
          {
            "항목": "공개일",
            Voz: "2026년 12월 23일"
          },
          {
            "항목": "라이선스",
            Voz: "소스 공개형, 오픈 소스 아님"
          },
          {
            "항목": "플랫폼",
            Voz: "Apple, Android, Windows, Linux, 브라우저"
          },
          {
            "항목": "가격",
            Voz: "무료 구간 있음(월 100,000 라이선스)"
          },
          {
            "항목": "언어",
            Voz: "유럽 25개 언어"
          },
          {
            "항목": "모델",
            Voz: "NVIDIA Parakeet TDT 0.6B v3(압축)"
          },
          {
            "항목": "제작사",
            Voz: "Desert Ant Labs B.V.(네덜란드)"
          }
        ]
      },
      whatIs: {
        id: "what-is-voz",
        title: "Voz가 하는 일",
        content: [
          "**Voz는 녹음된 음성을 기기에서 단어마다 타임스탬프가 붙은 텍스트로 바꿉니다.** 프로젝트에 따르면 NVIDIA의 Parakeet TDT 0.6B v3 모델을 변환하고 압축해 휴대폰, 노트북, 브라우저에서 돌아가게 한 것입니다. 녹음을 창 단위로 처리하므로 긴 파일도 짧은 파일보다 더 많은 메모리가 필요하지 않습니다.",
          "**개발자는 Swift, Kotlin, JavaScript에서 호출합니다.** SDK는 처음 사용할 때 모델을 내려받아 기기에 보관합니다. 문서에는 Swift와 Kotlin에서 이름과 전문 용어를 힌트로 넘기는 기능과 Apple 플랫폼의 라이브 세션도 설명되어 있습니다.",
          "**Voz는 Desert Ant Core에 포함된 여러 모델 중 하나입니다.** 음성 개선, 군더더기 단어 감지, 화자 구분, 언어 식별 모델이 함께 있습니다. 문서는 먼저 언어 식별 모델로 언어를 확인할 것을 권합니다. CLI 명령 `da voz talk.mp4 -t`는 각 줄에 시간이 붙은 전사문을 출력합니다."
        ]
      },
      details: {
        id: "speed-and-limits",
        title: "속도, 정확도, 한계",
        content: [
          "**아래의 속도와 정확도 수치는 프로젝트가 자체 공개한 값입니다.**"
        ],
        columns: [
          "항목",
          "프로젝트의 설명",
          "한계"
        ],
        rows: [
          {
            "항목": "iPhone 속도",
            "프로젝트의 설명": "오디오 10분을 1.35초에(iPhone 17 Pro)",
            "한계": "Apple 칩 기준이며 다른 기기에는 해당 없음"
          },
          {
            "항목": "Android 속도",
            "프로젝트의 설명": "5분을 6.96초에(Snapdragon 7 Gen 4)",
            "한계": "CPU만 사용, Apple보다 훨씬 느림"
          },
          {
            "항목": "Raspberry Pi 5",
            "프로젝트의 설명": "5분을 13.6초에",
            "한계": "실시간의 약 22배"
          },
          {
            "항목": "정확도",
            "프로젝트의 설명": "단어 오류율 6.43%(벤치마크 6종)",
            "한계": "Whisper large-v3-turbo는 7.00%"
          },
          {
            "항목": "실제 녹음",
            "프로젝트의 설명": "회의와 팟캐스트는 약 8~11%",
            "한계": "열 단어 중 한 단어쯤 확인 필요"
          },
          {
            "항목": "언어",
            "프로젝트의 설명": "25개, 자동 감지 없음",
            "한계": "미지원 언어는 유창하지만 틀린 텍스트"
          },
          {
            "항목": "브라우저",
            "프로젝트의 설명": "다운로드 399MB, Chrome에서 메모리 1.1GB",
            "한계": "1.2GB 필요, Node 미지원"
          }
        ]
      },
      privacy: {
        id: "privacy",
        title: "개인정보, 라이선스, 네트워크",
        content: [
          "**프로젝트에 따르면 오디오는 기기에서 변환되며 기기를 떠나지 않지만, SDK는 모델 다운로드와 라이선스 확인을 위해 Desert Ant Labs에 접속합니다.**"
        ],
        items: [
          "[개인정보 처리방침](https://desertant.com/privacy)에 따르면 모델은 처음 사용할 때 Hugging Face 또는 Desert Ant Labs 자체 서버에서 내려받으며, 이 서버들은 내려받는 사람의 IP 주소를 볼 수 있습니다.",
          "라이선스 확인은 설치 ID, 앱 식별자, 모델과 SDK 버전, 플랫폼, 설정한 경우 API 키를 전송하며, [약관](https://license.desertant.com/terms)은 입력, 출력, 사용자 콘텐츠는 보내지 않는다고 밝힙니다.",
          "개발 용도에는 API 키가 필요하지 않습니다. 유효한 키 없이 실서비스에 쓰면 약관 위반이며, README에 따르면 키는 무료입니다.",
          "라이선스는 소스 공개형입니다. 코드를 읽을 수는 있지만 사용은 Desert Ant Labs 라이선스를 따르며, 라이선스 확인을 제거하거나 방해하는 것은 허용되지 않습니다. 모델을 포함해 배포하는 앱은 Desert Ant Labs를 표기해야 합니다.",
          "제작사는 Desert Ant Labs B.V.이며, 개인정보 처리방침은 등록 소재지를 네덜란드 암스테르담으로 밝히고, 약관은 네덜란드 법을 적용하고 암스테르담 법원을 관할로 합니다."
        ]
      },
      setup: {
        id: "setup",
        title: "Voz 설정 방법",
        numberedItems: [
          "코드 없이 써 보려면 CLI를 설치합니다. Apple silicon Mac과 Linux는 `curl -fsSL https://desertant.com/install.sh | sh`, Windows는 PowerShell에서 `irm https://desertant.com/install.ps1 | iex`입니다.",
          "`da voz talk.mp4 -t`로 파일을 받아쓰면 줄마다 시간이 붙습니다. 모델은 처음 사용할 때 내려받습니다.",
          "내 앱에는 Swift 패키지, Gradle 의존성 또는 `npm i @desert-ant-labs/voz`를 추가합니다.",
          "첫 실행 안내 단계에서 `Voz.download()`로 모델을 받아 두면 첫 받아쓰기가 기다리지 않습니다.",
          "배포 전에 platform.desertant.com에서 무료 API 키를 받아 첫 모델을 불러오기 전에 설정합니다."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "하드웨어 요구 사항",
        items: [
          "**Apple:** iOS 18, macOS 15, tvOS 18, visionOS 2 이상, Swift 6.2.",
          "**Android:** API 24 이상, Kotlin 2.3 이상, arm64-v8a 또는 x86_64.",
          "**Windows:** 64비트. Intel Arc 140V와 AMD Radeon 820M에서는 GPU를, 그 외에는 CPU를 사용합니다.",
          "**브라우저:** Chrome·Edge 91+, Firefox 114+, Safari 16.4+이며 약 1.2GB의 여유 메모리가 필요합니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**자막:** `da voz talk.mp4 --srt`는 talk.srt를 만들고 `--vtt --txt`는 나머지 두 형식을 만듭니다.",
          "**화자 이름:** `da voz talk.mp4 --speakers --names \"Anna,Ben\"`는 처음 말한 순서대로 줄마다 이름을 붙입니다.",
          "**고유명사와 전문 용어:** Swift와 Kotlin에서는 짧은 `vocabulary` 목록으로 표기를 유도합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**지원하지 않는 언어 입력.** 오류 없이 자연스럽지만 틀린 글이 나옵니다. 먼저 Ear 모델로 언어를 확인하세요.",
          "**여러 언어가 섞인 녹음.** 열려 있는 [버그 보고](https://github.com/Desert-Ant-Labs/desert-ant-core/issues/245)에 따르면 Voz가 중간의 언어 전환을 따라가 프랑스어 자막이 영어로 나올 수 있습니다(사용자 보고).",
          "**Node.js에서 호출.** JavaScript용 Voz는 브라우저에서만 동작합니다. 서버에서는 Swift SDK를 쓰세요.",
          "**긴 단어 목록.** 문서에 따르면 긴 일반 목록은 받아쓰기 품질을 떨어뜨립니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Voz와 대안 비교",
        content: [
          "다음 음성-텍스트 도구도 디렉터리에 있습니다."
        ],
        columns: [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        rows: [
          {
            "도구": "Voz",
            "이럴 때 선택": "앱을 만들며 단어 타임스탬프가 있는 작은 온디바이스 모델이 필요할 때",
            "가격": "무료 구간 있음"
          },
          {
            "도구": "[faster-whisper](/ko/power-local-llm/faster-whisper-review)",
            "이럴 때 선택": "Whisper 모델용 Python 라이브러리가 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[whisper.cpp](/ko/power-local-llm/whisper-cpp-review)",
            "이럴 때 선택": "CPU와 GPU에 최적화된 로컬 Whisper 전사가 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[SpeechBrain](/ko/power-local-llm/speechbrain-review)",
            "이럴 때 선택": "여러 음성 작업용 PyTorch 툴킷이 필요할 때",
            "가격": "무료"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Voz는 무료입니까?",
            a: "Voz는 개발 용도로는 무료이며, 약관에 매달 100,000 라이선스가 무료로 포함되어 있습니다. 초과하면 라이선스당 요금을 냅니다. 실서비스에는 API 키가 필요하고, 라이선스는 소스 공개형이며 오픈 소스가 아닙니다."
          },
          {
            q: "Voz는 어떤 언어를 지원합니까?",
            a: "유럽 25개 언어입니다: 불가리아어, 크로아티아어, 체코어, 덴마크어, 네덜란드어, 영어, 에스토니아어, 핀란드어, 프랑스어, 독일어, 그리스어, 헝가리어, 이탈리아어, 라트비아어, 리투아니아어, 몰타어, 폴란드어, 포르투갈어, 루마니아어, 러시아어, 슬로바키아어, 슬로베니아어, 스페인어, 스웨덴어, 우크라이나어. 일본어, 중국어, 한국어, 아랍어는 목록에 없어 한국어 음성을 전사하려면 다른 도구가 필요합니다. Voz는 언어를 감지하지 않으므로 문서에 따르면 미지원 언어의 오디오는 유창하지만 틀린 텍스트로 나옵니다."
          },
          {
            q: "내려받아 쓸 수 있는 Voz 앱이 있습니까?",
            a: "Voz만을 위한 앱은 없습니다. Voz는 개발자용 SDK입니다. 별도 프로젝트인 Desert Ant CLI에는 터미널에서 파일을 전사하는 `da voz`가 있으며, PromptQuorum은 Voz용 데스크톱 앱이나 모바일 앱을 찾지 못했습니다."
          },
          {
            q: "Voz는 오프라인에서 작동합니까?",
            a: "프로젝트에 따르면 변환은 기기에서 실행됩니다. 먼저 모델을 내려받아야 하고 라이선스 확인이 Desert Ant Labs에 접속하므로 첫 실행에는 연결이 필요합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: [
          "Voz는 Apple 기기, Android, Windows, Linux, 웹 중 어느 곳에서든 자기 앱에 유럽 25개 언어 중 하나의 음성-텍스트 변환을 단어 타임스탬프와 함께, 프로젝트에 따르면 오디오를 클라우드로 보내지 않고 넣으려는 개발자에게 맞습니다.",
          "유의할 점: 앱이 아니라 SDK입니다. 소스는 볼 수 있지만 오픈 소스는 아니며, 무료 구간은 월 10만 라이선스이고 운영 환경에는 API 키가 필요합니다. 일본어, 중국어, 한국어, 아랍어는 지원하지 않고 언어 감지도 없습니다. 속도와 정확도 수치는 프로젝트의 자체 값입니다."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Voz 모델 카드](https://huggingface.co/desert-ant-labs/voz) — 언어, 플랫폼, 라이선스.",
          "[GitHub의 desert-ant-core](https://github.com/Desert-Ant-Labs/desert-ant-core) — README와 요구 사항.",
          "[Voz 문서](https://github.com/Desert-Ant-Labs/desert-ant-core/blob/main/docs/models/voz.md) — 속도, 정확도, 한계.",
          "[SDK 7.1.1 릴리스](https://github.com/Desert-Ant-Labs/desert-ant-core/releases/tag/v7.1.1) — 버전과 공개일.",
          "[Desert Ant CLI](https://github.com/Desert-Ant-Labs/desert-ant-cli) — 명령줄 방식.",
          "[서비스 약관](https://license.desertant.com/terms) — 무료 구간, 라이선스 확인, 준거법.",
          "[개인정보 처리방침](https://desertant.com/privacy) — 관리자, 다운로드, 데이터.",
          "[Desert Ant Labs 웹사이트](https://desertant.com) — 제작사."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[로컬 음성·오디오 도구 비교](/ko/power-local-llm/local-llm-voice-audio-compared) — 음성 도구를 나란히 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
