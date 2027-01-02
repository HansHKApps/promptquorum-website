// Tomoru Review: live bilingual subtitles for computer audio (GPL-3.0)
// Slug: tomoru-review
// Sources (all read 2026-12-25, no hands-on testing): tomoru.acane.dev (home, help/install, help/offline),
// github.com/ACAne0320/Tomoru (README, docs/privacy.md, TRADEMARKS.md, release v0.3.2, commits, issues).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    originalSource: "https://tomoru.acane.dev/",
    nugget: {
      angle: "draft translation before the sentence ends",
      fact: "The website says Tomoru shows an early draft translation before the speaker pauses, then updates it to the full translation once the sentence finishes.",
      sourceUrl: "https://tomoru.acane.dev/en/",
      readDate: "2027-01-01"
    },
    title: "Tomoru Review: Live Bilingual Subtitles for Any Audio",
    seoTitle: "Tomoru Review: Live Bilingual Subtitles for Any Audio",
    intro: "Tomoru is a free, open-source (GPL-3.0) desktop app that listens to what your computer plays and shows live bilingual subtitles in a floating window on macOS, Windows and Linux. This review covers setup, local models, common mistakes and alternatives.",
    metaDescription: "Tomoru review: live bilingual subtitles for computer audio, with a draft before the sentence ends. Local or cloud engines, setup and requirements.",
    twitterDescription: "Tomoru review: live bilingual subtitles for streams, games and calls, with draft translation, local or cloud engines and a meeting panel.",
    audience: "Viewers of foreign streams, gamers and meeting participants who want live subtitles and care where the audio and text go.",
    readTime: "6 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Tomoru review",
    targetKeywords: [
      "Tomoru review",
      "Tomoru app",
      "live subtitles computer audio",
      "real time translation app local",
      "offline live captions",
      "Tomoru privacy"
    ],
    current_models_mentioned: [
      "SenseVoice",
      "Qwen3-ASR",
      "Cohere Transcribe",
      "Index-Translate",
      "Hy-MT3"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "CPU"
    ],
    leadAnswerBlock: "**Tomoru shows a draft translation before the speaker finishes, then updates it to the full line, according to the [official site](https://tomoru.acane.dev/en/).** It puts live bilingual subtitles over whatever your computer plays, with recognition and translation on your own machine if you pick local engines; translation starts on a free cloud service.",
    quickAnswerTop: {
      en: {
        question: "Does Tomoru work offline?",
        answer: "Yes: choose on-device engines for recognition and translation and let the models download. It then shows live bilingual subtitles without a connection. Translation is cloud-based by default.",
        bullets: [
          "According to the maker, it records system sound only, not your microphone.",
          "macOS 26 or later needs Apple silicon; Windows 10/11 and Linux are also supported.",
          "The installers are not yet notarised by Apple or signed for Windows."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install Tomoru",
        anchor: "before-you-install"
      },
      {
        label: "What Is Tomoru?",
        anchor: "what-is"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Requirements",
        anchor: "requirements"
      },
      {
        label: "How to Set Up Tomoru",
        anchor: "setup"
      },
      {
        label: "Key Features",
        anchor: "features"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "Usage Examples",
        anchor: "usage"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Data Flow and Privacy",
        anchor: "privacy"
      },
      {
        label: "Competitors and Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Frequently Asked Questions",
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
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Tomoru puts translated subtitles over anything your computer is playing."
          },
          {
            type: "plain-terms",
            text: "You play a stream or join a call, and a small window shows what is said and what it means in your language."
          }
        ],
        items: [
          "Standout: per the website, a draft translation appears before the speaker pauses and is then replaced by the full one.",
          "Latest release: v0.3.3, dated 1 January 2027.",
          "Recognition: Apple Speech on macOS, or downloadable SenseVoice, Qwen3-ASR and Cohere Transcribe models.",
          "Translation: the default cloud service, local Index-Translate or Hy-MT3 models, or your own API.",
          "Also translates text on screen and can label speakers."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested Tomoru. Features, privacy and requirements are the maker’s statements from the website, help pages and repository, read on 1 January 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Tomoru",
        content: "**Choose your engines deliberately before you rely on Tomoru for anything private.**",
        items: [
          "Translation uses the free Index-Translate cloud by default, per the [on-device models page](https://tomoru.acane.dev/en/help/offline/); switch engines if the text must stay local.",
          "Per the [install page](https://tomoru.acane.dev/en/help/install/), Intel Macs are unsupported, and Linux captures all system sound rather than a single app.",
          "The installers are not notarised by Apple or signed for Windows, so macOS and Windows warn on first launch.",
          "Alternatives: [Buzz](/power-local-llm/buzz-captions-review) for offline transcription of files, or [TranscriptionSuite](/power-local-llm/transcriptionsuite-review) for transcription with speaker diarisation."
        ]
      },
      overview: {
        id: "what-is",
        title: "What Is Tomoru?",
        content: [
          "**Tomoru is a subtitle overlay for watching, built by the developer ACAne and published on GitHub.** It can listen to all system sound or, on macOS and Windows, to one application, and the window can be locked so clicks pass through.",
          "The [repository](https://github.com/ACAne0320/Tomoru) is GPL-3.0-or-later; the project name, icons and mascot are reserved trademarks. A glossary feature keeps names consistent across a show or game."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Download an installer from the site or GitHub, or use the one-line install script.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "macOS",
            "How to get it": "[Download](https://tomoru.acane.dev/en/) .dmg, macOS 26+ on Apple silicon"
          },
          {
            Option: "Windows",
            "How to get it": ".exe installer, Windows 10/11, x64 or arm64"
          },
          {
            Option: "Linux",
            "How to get it": "Script install; .deb does not self-update"
          },
          {
            Option: "Website",
            "How to get it": "[tomoru.acane.dev](https://tomoru.acane.dev/en/)"
          },
          {
            Option: "Source and releases",
            "How to get it": "[GitHub](https://github.com/ACAne0320/Tomoru/releases)"
          }
        ],
        note: "The app is free. A cloud recognition service or your own chat API is billed by whoever runs it."
      },
      requirements: {
        id: "requirements",
        title: "Requirements",
        content: [
          "**The [install page](https://tomoru.acane.dev/en/help/install/) lists these systems:**"
        ],
        items: [
          "macOS 26 or later on Apple silicon; Intel Macs and macOS 15 or earlier are not supported.",
          "Windows 10/11, x64 or arm64.",
          "Linux x64 from Ubuntu 22.04, arm64 from 24.04, with GNOME or KDE and PipeWire or PulseAudio.",
          "Local models need memory or video memory of their own."
        ]
      },
      setup: {
        id: "setup",
        title: "How to Set Up Tomoru",
        content: [
          "**The steps follow the [install page](https://tomoru.acane.dev/en/help/install/) and [model page](https://tomoru.acane.dev/en/help/offline/).**"
        ],
        numberedItems: [
          "Install from the .dmg, .exe or .deb, or with the one-line install script.",
          "If the first launch is blocked, allow it: “Open Anyway” on macOS, “Run anyway” on Windows.",
          "On macOS, allow system audio recording.",
          "In the first-run guide, pick the spoken and target languages.",
          "To stay offline, choose on-device engines for both recognition and translation under Settings › Speech & translation, and set the screen-text engine too.",
          "Play the sample, then start subtitles."
        ]
      },
      features: {
        id: "features",
        title: "Key Features",
        content: [
          "**What the maker describes:**"
        ],
        items: [
          "**Translate ahead:** a draft appears mid-sentence and is then completed.",
          "**All audio or one app:** one app can be picked on macOS and Windows.",
          "**Overlay:** stays on top, can pass clicks through and is hidden from screen recordings.",
          "**Screen text:** press ⌥⇧S (Alt+Shift+S) and select an area to translate it.",
          "**Glossaries per show or game**, to keep names consistent.",
          "**Meeting mode:** a panel that keeps every sentence with its translation."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: [
          "**Sizes and memory, per the [model page](https://tomoru.acane.dev/en/help/offline/):**"
        ],
        items: [
          "**SenseVoice Small** (228 MB) recognises speech on the CPU.",
          "**Qwen3-ASR and Cohere Transcribe** need a GPU: 1 to 4 GB depending on the model.",
          "**Index-Translate 2B** (1.6 GB) and **Hy-MT3 1.8B**: 8 GB of Mac memory or 4 GB of video memory.",
          "**Index-Translate 9B** (6.0 GB) and **Hy-MT3 7B**: 16 GB of Mac memory or 8 GB of video memory.",
          "On macOS, recognition uses Apple Speech by default, which runs on the Mac."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        items: [
          "Watch a foreign live stream or an anime without subtitles.",
          "Translate unvoiced game dialogue or chat with the screen shortcut.",
          "Follow a call or online class in meeting mode and scroll back.",
          "For finished subtitle files, the maker points to its separate project, OpenBBQ."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Assuming translation is offline from the start.** It uses the cloud until you switch.",
          "**Forgetting screen text has its own engine.** Check it separately.",
          "**“Tomoru can’t hear your Mac”.** Turn on the audio recording permission and reopen the app.",
          "**A silent Teams call in single-app capture.** On Windows, capture all system audio on the same device.",
          "**Using the .deb and expecting updates.** That package does not update itself."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**According to the [privacy document](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md), local engines keep audio and text on your computer, while cloud engines send data only to the service you select.** Subtitle history is off by default, and the site says there is no telemetry beyond update checks and model downloads."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "License",
          "Key difference"
        ],
        rows: [
          {
            App: "[Buzz](/power-local-llm/buzz-captions-review)",
            Platforms: "Windows, macOS, Linux",
            License: "MIT",
            "Key difference": "Transcribes and translates files offline with Whisper"
          },
          {
            App: "[WhisperStream](/power-local-llm/whisperstream-review)",
            Platforms: "Windows, macOS",
            License: "GPL-3.0",
            "Key difference": "Dictation and meeting notes with on-device recognition"
          },
          {
            App: "[TranscriptionSuite](/power-local-llm/transcriptionsuite-review)",
            Platforms: "Windows, macOS, Linux",
            License: "GPL-3.0",
            "Key difference": "Live transcription, diarisation and an audio notebook"
          }
        ],
        note: "These do related jobs rather than the same floating overlay."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Which languages does it cover?",
            a: "The site lists 31 languages for translation. Each recognition model has its own set, from 5 languages for SenseVoice to 30 for Qwen3-ASR."
          },
          {
            q: "Does cloud recognition cost money?",
            a: "The help page says cloud recognition uses your own API key, so the provider sets the price. Default cloud translation is described as free."
          },
          {
            q: "What changed in version 0.3.3?",
            a: "Per the [release notes](https://github.com/ACAne0320/Tomoru/releases/tag/v0.3.3), pausing and restarting no longer lose words or cut off a translation, and scenes use only the engines you chose."
          },
          {
            q: "Does it keep a transcript?",
            a: "History is off by default; when you turn it on, it is stored on your computer, per the [privacy document](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md)."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Tomoru fits people who want live bilingual subtitles over streams, games or calls on a recent machine. Pick local engines for private material, and expect a first-launch warning with the installer."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Tomoru website](https://tomoru.acane.dev/en/) — features, read 1 January 2027.",
          "[On-device models](https://tomoru.acane.dev/en/help/offline/) and [install guide](https://tomoru.acane.dev/en/help/install/).",
          "[Privacy document](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md) and [README](https://github.com/ACAne0320/Tomoru).",
          "[Release v0.3.3](https://github.com/ACAne0320/Tomoru/releases/tag/v0.3.3) — dated 1 January 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Buzz](/power-local-llm/buzz-captions-review) — Transcribes and translates files offline with Whisper",
          "[WhisperStream](/power-local-llm/whisperstream-review) — Dictation and meeting notes with on-device recognition",
          "[TranscriptionSuite](/power-local-llm/transcriptionsuite-review) — Live transcription, diarisation and an audio notebook",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      author: authorRef(),
      headline: "Tomoru Review: Live Bilingual Subtitles for Any Audio",
      description: "Tomoru review: live bilingual subtitles for computer audio, with a draft before the sentence ends. Local or cloud engines, setup and requirements.",
      url: "https://www.promptquorum.com/power-local-llm/tomoru-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Beginner",
      proficiencyLevel: "Beginner",
      audience: {
        "@type": "Audience",
        audienceType: "People who watch or join foreign-language audio on a computer"
      },
      about: [
        {
          "@type": "Thing",
          name: "Tomoru"
        },
        {
          "@type": "Thing",
          name: "Live subtitles"
        },
        {
          "@type": "Thing",
          name: "Speech recognition"
        },
        {
          "@type": "Thing",
          name: "Translation"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/tomoru-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Tomoru Review",
          item: "https://www.promptquorum.com/power-local-llm/tomoru-review"
        }
      ]
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Tomoru Rezension: Zweisprachige Live-Untertitel für alles",
    seoTitle: "Tomoru Rezension: Zweisprachige Live-Untertitel für alles",
    intro: "Tomoru ist eine kostenlose Open-Source-App (GPL-3.0) für den Desktop, die mithört, was der Computer abspielt, und live zweisprachige Untertitel in einem schwebenden Fenster zeigt, unter macOS, Windows und Linux. Diese Rezension behandelt Einrichtung, lokale Modelle, häufige Fehler und Alternativen.",
    metaDescription: "Tomoru Rezension: zweisprachige Live-Untertitel für den Computerton, mit Vorab-Entwurf vor dem Satzende. Lokale oder Cloud-Engines, Start, Bedarf.",
    twitterDescription: "Tomoru Rezension: zweisprachige Live-Untertitel für Streams, Spiele und Anrufe, mit Vorab-Übersetzung, lokalen oder Cloud-Engines und Meeting-Panel.",
    audience: "Zuschauer fremdsprachiger Streams, Spieler und Meeting-Teilnehmer, die Live-Untertitel wollen und wissen möchten, wohin Ton und Text gehen.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Tomoru Rezension",
    targetKeywords: [
      "Tomoru Rezension",
      "Tomoru App",
      "Live-Untertitel Computerton",
      "lokale Echtzeit-Übersetzung",
      "Offline-Untertitel live",
      "Tomoru Datenschutz"
    ],
    current_models_mentioned: [
      "SenseVoice",
      "Qwen3-ASR",
      "Cohere Transcribe",
      "Index-Translate",
      "Hy-MT3"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "CPU"
    ],
    leadAnswerBlock: "**Tomoru zeigt laut [offizieller Website](https://tomoru.acane.dev/en/) schon vor Satzende einen Übersetzungsentwurf und ersetzt ihn dann durch die vollständige Zeile.** Die App legt zweisprachige Live-Untertitel über alles, was der Computer abspielt; mit lokalen Engines laufen Erkennung und Übersetzung auf dem eigenen Rechner, ab Werk übersetzt ein kostenloser Cloud-Dienst.",
    quickAnswerTop: {
      de: {
        question: "Funktioniert Tomoru offline?",
        answer: "Ja: Wählen Sie für Erkennung und Übersetzung Engines auf dem Gerät und laden Sie die Modelle. Dann laufen die zweisprachigen Live-Untertitel ohne Verbindung. Die Übersetzung nutzt standardmäßig die Cloud.",
        bullets: [
          "Laut Hersteller wird nur der Systemton aufgenommen, nicht das Mikrofon.",
          "Auf dem Mac ab macOS 26 mit Apple Silicon; außerdem Windows 10/11 und Linux.",
          "Die Installer sind noch nicht von Apple notarisiert bzw. für Windows signiert."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Bevor Sie Tomoru installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Tomoru?",
        anchor: "what-is"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Anforderungen",
        anchor: "requirements"
      },
      {
        label: "Tomoru einrichten",
        anchor: "setup"
      },
      {
        label: "Wichtige Funktionen",
        anchor: "features"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-models"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Konkurrenten und Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufige Fragen",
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
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Tomoru legt übersetzte Untertitel über alles, was Ihr Computer abspielt."
          },
          {
            type: "plain-terms",
            text: "Sie starten einen Stream oder Anruf, und ein kleines Fenster zeigt das Gesagte und seine Bedeutung in Ihrer Sprache."
          }
        ],
        items: [
          "Besonderheit: Laut Website erscheint ein Übersetzungsentwurf, bevor die Sprechpause kommt, und wird dann durch die vollständige Fassung ersetzt.",
          "Neueste Version: v0.3.3 vom 1. Januar 2027.",
          "Erkennung: Apple Speech auf macOS oder ladbare Modelle SenseVoice, Qwen3-ASR und Cohere Transcribe.",
          "Übersetzung: der voreingestellte Cloud-Dienst, lokale Modelle Index-Translate oder Hy-MT3 oder eine eigene API.",
          "Übersetzt auch Text auf dem Bildschirm und kann Sprecher kennzeichnen."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat Tomoru nicht selbst ausprobiert. Angaben zu Funktionen, Datenschutz und Anforderungen stammen vom Hersteller (Website, Hilfeseiten, Repository, gelesen am 1. Januar 2027)."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Tomoru installieren",
        content: "**Wählen Sie die Engines bewusst, bevor Sie Tomoru für Vertrauliches nutzen.**",
        items: [
          "Übersetzt wird laut [Seite zu den Modellen](https://tomoru.acane.dev/en/help/offline/) standardmäßig über die kostenlose Index-Translate-Cloud; wechseln Sie die Engine, wenn der Text lokal bleiben muss.",
          "Laut [Installationsseite](https://tomoru.acane.dev/en/help/install/) werden Intel-Macs nicht unterstützt, und unter Linux wird der gesamte Systemton erfasst, nicht eine einzelne App.",
          "Die Installer sind weder von Apple notarisiert noch für Windows signiert, daher warnen macOS und Windows beim ersten Start.",
          "Alternativen: [Buzz](/de/power-local-llm/buzz-captions-review) für die Offline-Transkription von Dateien oder [TranscriptionSuite](/de/power-local-llm/transcriptionsuite-review) für Transkription mit Sprechertrennung."
        ]
      },
      overview: {
        id: "what-is",
        title: "Was ist Tomoru?",
        content: [
          "**Tomoru ist ein Untertitel-Overlay zum Zuschauen, entwickelt von ACAne und auf GitHub veröffentlicht.** Es hört den gesamten Systemton ab oder unter macOS und Windows eine einzelne Anwendung; das Fenster lässt sich so sperren, dass Klicks hindurchgehen.",
          "Das [Repository](https://github.com/ACAne0320/Tomoru) steht unter GPL-3.0-or-later; Name, Symbole und Maskottchen sind als Marken vorbehalten. Ein Glossar hält Namen in einer Serie oder einem Spiel einheitlich."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Laden Sie einen Installer von der Website oder GitHub, oder nutzen Sie das Ein-Zeilen-Skript.**"
        ],
        columns: [
          "Option",
          "So bekommen Sie es"
        ],
        rows: [
          {
            Option: "macOS",
            "So bekommen Sie es": "[Download](https://tomoru.acane.dev/en/) .dmg, ab macOS 26, Apple Silicon"
          },
          {
            Option: "Windows",
            "So bekommen Sie es": ".exe-Installer, Windows 10/11, x64 oder arm64"
          },
          {
            Option: "Linux",
            "So bekommen Sie es": "Installation per Skript; .deb ohne Auto-Update"
          },
          {
            Option: "Website",
            "So bekommen Sie es": "[tomoru.acane.dev](https://tomoru.acane.dev/en/)"
          },
          {
            Option: "Quellcode und Releases",
            "So bekommen Sie es": "[GitHub](https://github.com/ACAne0320/Tomoru/releases)"
          }
        ],
        note: "Die App ist kostenlos. Ein Cloud-Erkennungsdienst oder eine eigene Chat-API wird vom jeweiligen Anbieter abgerechnet."
      },
      requirements: {
        id: "requirements",
        title: "Anforderungen",
        content: [
          "**Die [Installationsseite](https://tomoru.acane.dev/en/help/install/) nennt diese Systeme:**"
        ],
        items: [
          "macOS 26 oder neuer auf Apple Silicon; Intel-Macs und macOS 15 oder älter werden nicht unterstützt.",
          "Windows 10/11, x64 oder arm64.",
          "Linux x64 ab Ubuntu 22.04, arm64 ab 24.04, mit GNOME oder KDE und PipeWire oder PulseAudio.",
          "Lokale Modelle brauchen eigenen Arbeits- oder Grafikspeicher."
        ]
      },
      setup: {
        id: "setup",
        title: "Tomoru einrichten",
        content: [
          "**Die Schritte folgen der [Installationsseite](https://tomoru.acane.dev/en/help/install/) und der [Modellseite](https://tomoru.acane.dev/en/help/offline/).**"
        ],
        numberedItems: [
          "Über .dmg, .exe oder .deb oder mit dem Einzeiler-Skript installieren.",
          "Wird der erste Start blockiert, erlauben: „Trotzdem öffnen“ (macOS) bzw. „Trotzdem ausführen“ (Windows).",
          "Unter macOS die Aufnahme des Systemtons erlauben.",
          "Im Startassistenten Ausgangs- und Zielsprache wählen.",
          "Für Offline-Betrieb unter Einstellungen › Sprache und Übersetzung für Erkennung und Übersetzung Engines auf dem Gerät wählen und auch die Engine für Bildschirmtext setzen.",
          "Das Beispiel abspielen und dann die Untertitel starten."
        ]
      },
      features: {
        id: "features",
        title: "Wichtige Funktionen",
        content: [
          "**Was der Hersteller beschreibt:**"
        ],
        items: [
          "**Vorab-Übersetzung:** Ein Entwurf erscheint mitten im Satz und wird dann vervollständigt.",
          "**Gesamter Ton oder eine App:** Die Auswahl einer App geht unter macOS und Windows.",
          "**Overlay:** bleibt im Vordergrund, lässt Klicks durch und ist in Bildschirmaufnahmen ausgeblendet.",
          "**Bildschirmtext:** ⌥⇧S (Alt+Shift+S) drücken und einen Bereich zum Übersetzen markieren.",
          "**Glossare je Serie oder Spiel**, damit Namen gleich bleiben.",
          "**Meeting-Modus:** ein Panel, das jeden Satz samt Übersetzung behält."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: [
          "**Größen und Speicher laut [Modellseite](https://tomoru.acane.dev/en/help/offline/):**"
        ],
        items: [
          "**SenseVoice Small** (228 MB) erkennt Sprache auf der CPU.",
          "**Qwen3-ASR und Cohere Transcribe** brauchen eine GPU, je nach Modell 1 bis 4 GB.",
          "**Index-Translate 2B** (1,6 GB) und **Hy-MT3 1.8B**: 8 GB Mac-Speicher oder 4 GB Grafikspeicher.",
          "**Index-Translate 9B** (6,0 GB) und **Hy-MT3 7B**: 16 GB Mac-Speicher oder 8 GB Grafikspeicher.",
          "Unter macOS nutzt die Erkennung standardmäßig Apple Speech, das auf dem Mac läuft."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        items: [
          "Fremdsprachige Livestreams oder Anime ohne Untertitel ansehen.",
          "Unvertonte Spieldialoge oder Chats per Bildschirm-Kurzbefehl übersetzen.",
          "Anrufe oder Online-Kurse im Meeting-Modus verfolgen und zurückscrollen.",
          "Für fertige Untertiteldateien verweist der Hersteller auf sein separates Projekt OpenBBQ."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Annehmen, die Übersetzung sei von Anfang an offline.** Sie nutzt die Cloud, bis Sie wechseln.",
          "**Vergessen, dass Bildschirmtext eine eigene Engine hat.** Separat prüfen.",
          "**„Tomoru kann Ihren Mac nicht hören“.** Aufnahmeberechtigung aktivieren und App neu öffnen.",
          "**Stummer Teams-Anruf bei Einzel-App-Erfassung.** Unter Windows den gesamten Systemton auf demselben Gerät erfassen.",
          "**Beim .deb auf Updates hoffen.** Dieses Paket aktualisiert sich nicht selbst."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut [Datenschutzdokument](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md) bleiben Ton und Text bei lokalen Engines auf dem Computer, Cloud-Engines senden nur an den gewählten Dienst.** Der Untertitelverlauf ist standardmäßig aus, und laut Website gibt es außer Update-Prüfungen und Modell-Downloads keine Telemetrie."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Konkurrenten und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Lizenz",
          "Hauptunterschied"
        ],
        rows: [
          {
            App: "[Buzz](/de/power-local-llm/buzz-captions-review)",
            Plattformen: "Windows, macOS, Linux",
            Lizenz: "MIT",
            Hauptunterschied: "Transkribiert und übersetzt Dateien offline mit Whisper"
          },
          {
            App: "[WhisperStream](/de/power-local-llm/whisperstream-review)",
            Plattformen: "Windows, macOS",
            Lizenz: "GPL-3.0",
            Hauptunterschied: "Diktat und Meeting-Notizen mit Erkennung auf dem Gerät"
          },
          {
            App: "[TranscriptionSuite](/de/power-local-llm/transcriptionsuite-review)",
            Plattformen: "Windows, macOS, Linux",
            Lizenz: "GPL-3.0",
            Hauptunterschied: "Live-Transkription, Sprechertrennung und Audio-Notizbuch"
          }
        ],
        note: "Diese Apps erledigen verwandte Aufgaben, aber nicht dasselbe schwebende Overlay."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Welche Sprachen werden abgedeckt?",
            a: "Die Website nennt 31 Sprachen für die Übersetzung. Jedes Erkennungsmodell hat seinen eigenen Umfang, von 5 Sprachen bei SenseVoice bis 30 bei Qwen3-ASR."
          },
          {
            q: "Kostet die Cloud-Erkennung Geld?",
            a: "Laut Hilfeseite nutzt die Cloud-Erkennung Ihren eigenen API-Schlüssel, den Preis bestimmt also der Anbieter. Die voreingestellte Cloud-Übersetzung wird als kostenlos beschrieben."
          },
          {
            q: "Was ändert Version 0.3.3?",
            a: "Laut [Versionshinweisen](https://github.com/ACAne0320/Tomoru/releases/tag/v0.3.3) gehen beim Pausieren und Neustarten keine Wörter mehr verloren und keine Übersetzung wird abgeschnitten; Szenen nutzen nur die gewählten Engines."
          },
          {
            q: "Wird ein Transkript gespeichert?",
            a: "Der Verlauf ist standardmäßig aus; eingeschaltet liegt er laut [Datenschutzdokument](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md) auf Ihrem Rechner."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Tomoru passt zu Menschen, die auf einem aktuellen Rechner zweisprachige Live-Untertitel für Streams, Spiele oder Anrufe wollen. Wählen Sie für Vertrauliches lokale Engines und rechnen Sie beim Installer mit einer Warnung beim ersten Start."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Tomoru-Website](https://tomoru.acane.dev/en/) — Funktionen, gelesen am 1. Januar 2027.",
          "[Lokale Modelle](https://tomoru.acane.dev/en/help/offline/) und [Installationsanleitung](https://tomoru.acane.dev/en/help/install/).",
          "[Datenschutzdokument](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md) und [README](https://github.com/ACAne0320/Tomoru).",
          "[Release v0.3.3](https://github.com/ACAne0320/Tomoru/releases/tag/v0.3.3) — vom 1. Januar 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Buzz](/de/power-local-llm/buzz-captions-review) — Transkribiert und übersetzt Dateien offline mit Whisper",
          "[WhisperStream](/de/power-local-llm/whisperstream-review) — Diktat und Meeting-Notizen mit Erkennung auf dem Gerät",
          "[TranscriptionSuite](/de/power-local-llm/transcriptionsuite-review) — Live-Transkription, Sprechertrennung und Audio-Notizbuch",
          "[Verzeichnis für lokale LLM-Software](/de/directory) — der Gesamtkatalog lokaler KI-Tools."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Tomoru Reseña: subtítulos bilingües para todo audio",
    seoTitle: "Tomoru Reseña: subtítulos bilingües para todo audio",
    intro: "Tomoru es una app de escritorio gratuita y de código abierto (GPL-3.0) que escucha lo que reproduce tu equipo y muestra subtítulos bilingües en directo en una ventana flotante, en macOS, Windows y Linux. Esta reseña cubre la instalación, los modelos locales, los errores frecuentes y las alternativas.",
    metaDescription: "Reseña de Tomoru: subtítulos bilingües en directo para el audio del equipo, con un borrador antes de acabar la frase. Motores locales o en la nube.",
    twitterDescription: "Reseña de Tomoru: subtítulos bilingües en directo para streams, juegos y llamadas, con borrador de traducción, motores locales o en la nube.",
    audience: "Quien ve streams en otros idiomas, juega o asiste a reuniones y quiere subtítulos en directo sabiendo adónde van el audio y el texto.",
    readTime: "6 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "reseña de Tomoru",
    targetKeywords: [
      "reseña de Tomoru",
      "app Tomoru",
      "subtítulos en directo audio del PC",
      "traducción en tiempo real local",
      "subtítulos sin conexión",
      "privacidad de Tomoru"
    ],
    current_models_mentioned: [
      "SenseVoice",
      "Qwen3-ASR",
      "Cohere Transcribe",
      "Index-Translate",
      "Hy-MT3"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "CPU"
    ],
    leadAnswerBlock: "**Según la [web oficial](https://tomoru.acane.dev/en/), Tomoru muestra un borrador de la traducción antes de que acabe la frase y luego lo sustituye por la línea completa.** La app pone subtítulos bilingües en directo sobre todo lo que reproduce tu equipo; con motores locales, el reconocimiento y la traducción se quedan en tu máquina, aunque por defecto traduce un servicio gratuito en la nube.",
    quickAnswerTop: {
      es: {
        question: "¿Tomoru funciona sin conexión?",
        answer: "Sí: elige motores en el dispositivo para el reconocimiento y la traducción y deja que se descarguen los modelos. Entonces los subtítulos bilingües funcionan sin conexión. La traducción usa la nube por defecto.",
        bullets: [
          "Según el desarrollador, solo graba el sonido del sistema, no el micrófono.",
          "En Mac, macOS 26 o posterior con Apple silicon; también Windows 10/11 y Linux.",
          "Los instaladores aún no están notarizados por Apple ni firmados para Windows."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar Tomoru",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Tomoru?",
        anchor: "what-is"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Cómo instalar Tomoru",
        anchor: "setup"
      },
      {
        label: "Funciones principales",
        anchor: "features"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-models"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Competidores y alternativas",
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
        id: "tldr",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Tomoru pone subtítulos traducidos sobre cualquier cosa que reproduzca tu ordenador."
          },
          {
            type: "plain-terms",
            text: "Abres un stream o una llamada y una pequeña ventana muestra lo que se dice y lo que significa en tu idioma."
          }
        ],
        items: [
          "Destaca: según la web, aparece un borrador de traducción antes de la pausa del hablante y luego lo reemplaza la versión completa.",
          "Última versión: v0.3.3, del 1 de enero de 2027.",
          "Reconocimiento: Apple Speech en macOS o modelos descargables SenseVoice, Qwen3-ASR y Cohere Transcribe.",
          "Traducción: el servicio en la nube por defecto, modelos locales Index-Translate o Hy-MT3, o tu propia API.",
          "También traduce texto en pantalla y puede etiquetar hablantes."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado Tomoru de forma práctica. Las funciones, la privacidad y los requisitos son afirmaciones del desarrollador (web, ayuda y repositorio, consultados el 1 de enero de 2027)."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Tomoru",
        content: "**Elige los motores a conciencia antes de usar Tomoru con algo privado.**",
        items: [
          "La traducción usa por defecto la nube gratuita de Index-Translate, según la [página de modelos](https://tomoru.acane.dev/en/help/offline/); cambia de motor si el texto debe quedarse en local.",
          "Según la [página de instalación](https://tomoru.acane.dev/en/help/install/), los Mac con Intel no son compatibles y Linux capta todo el sonido del sistema, no una sola app.",
          "Los instaladores no están notarizados por Apple ni firmados para Windows, así que macOS y Windows avisan en el primer arranque.",
          "Alternativas: [Buzz](/es/power-local-llm/buzz-captions-review) para transcribir archivos sin conexión, o [TranscriptionSuite](/es/power-local-llm/transcriptionsuite-review) con separación de hablantes."
        ]
      },
      overview: {
        id: "what-is",
        title: "¿Qué es Tomoru?",
        content: [
          "**Tomoru es una capa de subtítulos pensada para ver contenido, creada por ACAne y publicada en GitHub.** Puede escuchar todo el sonido del sistema o, en macOS y Windows, una sola aplicación, y la ventana se puede bloquear para que los clics la atraviesen.",
          "El [repositorio](https://github.com/ACAne0320/Tomoru) tiene licencia GPL-3.0-or-later; el nombre, los iconos y la mascota son marcas reservadas. Un glosario mantiene los nombres coherentes en una serie o juego."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Descarga un instalador desde el sitio o GitHub, o usa el script de una línea.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "macOS",
            "Cómo obtenerlo": "[Descarga](https://tomoru.acane.dev/en/) .dmg, macOS 26+ con Apple silicon"
          },
          {
            "Opción": "Windows",
            "Cómo obtenerlo": "Instalador .exe, Windows 10/11, x64 o arm64"
          },
          {
            "Opción": "Linux",
            "Cómo obtenerlo": "Instalación por script; el .deb no se actualiza solo"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[tomoru.acane.dev](https://tomoru.acane.dev/en/)"
          },
          {
            "Opción": "Código y versiones",
            "Cómo obtenerlo": "[GitHub](https://github.com/ACAne0320/Tomoru/releases)"
          }
        ],
        note: "La app es gratuita. Un servicio de reconocimiento en la nube o tu propia API de chat los factura su proveedor."
      },
      requirements: {
        id: "requirements",
        title: "Requisitos",
        content: [
          "**La [página de instalación](https://tomoru.acane.dev/en/help/install/) indica estos sistemas:**"
        ],
        items: [
          "macOS 26 o posterior en Apple silicon; no admite Mac con Intel ni macOS 15 o anterior.",
          "Windows 10/11, x64 o arm64.",
          "Linux x64 desde Ubuntu 22.04, arm64 desde 24.04, con GNOME o KDE y PipeWire o PulseAudio.",
          "Los modelos locales necesitan su propia memoria o memoria de vídeo."
        ]
      },
      setup: {
        id: "setup",
        title: "Cómo instalar Tomoru",
        content: [
          "**Los pasos siguen la [página de instalación](https://tomoru.acane.dev/en/help/install/) y la [página de modelos](https://tomoru.acane.dev/en/help/offline/).**"
        ],
        numberedItems: [
          "Instala con el .dmg, .exe o .deb, o con el script de una línea.",
          "Si el primer arranque se bloquea, permítelo: «Abrir igualmente» (macOS) o «Ejecutar de todas formas» (Windows).",
          "En macOS, permite grabar el audio del sistema.",
          "En el asistente, elige el idioma hablado y el de destino.",
          "Para trabajar sin conexión, elige en Ajustes › Voz y traducción motores en el dispositivo para reconocimiento y traducción, y ajusta también el del texto en pantalla.",
          "Reproduce el ejemplo e inicia los subtítulos."
        ]
      },
      features: {
        id: "features",
        title: "Funciones principales",
        content: [
          "**Lo que describe el desarrollador:**"
        ],
        items: [
          "**Traducción anticipada:** un borrador aparece a mitad de frase y después se completa.",
          "**Todo el audio o una app:** elegir una app funciona en macOS y Windows.",
          "**Ventana flotante:** queda encima, deja pasar los clics y se oculta en las grabaciones de pantalla.",
          "**Texto en pantalla:** pulsa ⌥⇧S (Alt+Shift+S) y selecciona un área para traducirla.",
          "**Glosarios por serie o juego** para mantener los nombres.",
          "**Modo reunión:** un panel que conserva cada frase con su traducción."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        content: [
          "**Tamaños y memoria según la [página de modelos](https://tomoru.acane.dev/en/help/offline/):**"
        ],
        items: [
          "**SenseVoice Small** (228 MB) reconoce el habla en la CPU.",
          "**Qwen3-ASR y Cohere Transcribe** necesitan GPU: de 1 a 4 GB según el modelo.",
          "**Index-Translate 2B** (1,6 GB) y **Hy-MT3 1.8B**: 8 GB de memoria en Mac o 4 GB de vídeo.",
          "**Index-Translate 9B** (6,0 GB) y **Hy-MT3 7B**: 16 GB de memoria en Mac o 8 GB de vídeo.",
          "En macOS, el reconocimiento usa por defecto Apple Speech, que se ejecuta en el Mac."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        items: [
          "Ver un directo o un anime extranjero sin subtítulos.",
          "Traducir diálogos de juego sin voz o un chat con el atajo de pantalla.",
          "Seguir una llamada o clase en modo reunión y volver atrás.",
          "Para archivos de subtítulos, el desarrollador remite a su proyecto aparte, OpenBBQ."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Dar por hecho que la traducción es local desde el principio.** Usa la nube hasta que la cambies.",
          "**Olvidar que el texto en pantalla tiene su propio motor.** Revísalo aparte.",
          "**«Tomoru no oye tu Mac».** Activa el permiso de grabación y vuelve a abrir la app.",
          "**Llamada de Teams muda al captar una sola app.** En Windows, capta todo el audio en el mismo dispositivo.",
          "**Esperar actualizaciones del .deb.** Ese paquete no se actualiza solo."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Según el [documento de privacidad](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md), con motores locales el audio y el texto se quedan en tu equipo, y los motores en la nube envían datos solo al servicio elegido.** El historial está desactivado por defecto y el sitio dice que no hay telemetría salvo la comprobación de actualizaciones y la descarga de modelos."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "App",
          "Plataformas",
          "Licencia",
          "Diferencia clave"
        ],
        rows: [
          {
            App: "[Buzz](/es/power-local-llm/buzz-captions-review)",
            Plataformas: "Windows, macOS, Linux",
            Licencia: "MIT",
            "Diferencia clave": "Transcribe y traduce archivos sin conexión con Whisper"
          },
          {
            App: "[WhisperStream](/es/power-local-llm/whisperstream-review)",
            Plataformas: "Windows, macOS",
            Licencia: "GPL-3.0",
            "Diferencia clave": "Dictado y notas de reunión con reconocimiento local"
          },
          {
            App: "[TranscriptionSuite](/es/power-local-llm/transcriptionsuite-review)",
            Plataformas: "Windows, macOS, Linux",
            Licencia: "GPL-3.0",
            "Diferencia clave": "Transcripción en directo, separación de hablantes y cuaderno de audio"
          }
        ],
        note: "Estas apps hacen tareas afines, no la misma ventana flotante."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Qué idiomas cubre?",
            a: "La web indica 31 idiomas de traducción. Cada modelo de reconocimiento tiene los suyos, desde 5 en SenseVoice hasta 30 en Qwen3-ASR."
          },
          {
            q: "¿El reconocimiento en la nube cuesta dinero?",
            a: "Según la ayuda, usa tu propia clave de API, así que el proveedor fija el precio. La traducción en la nube por defecto se describe como gratuita."
          },
          {
            q: "¿Qué cambia la versión 0.3.3?",
            a: "Según las [notas de la versión](https://github.com/ACAne0320/Tomoru/releases/tag/v0.3.3), pausar y reiniciar ya no pierde palabras ni corta una traducción, y las escenas usan solo los motores elegidos."
          },
          {
            q: "¿Guarda la transcripción?",
            a: "El historial está desactivado por defecto; si lo activas, se guarda en tu equipo, según el [documento de privacidad](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md)."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Tomoru encaja con quien quiere subtítulos bilingües en directo en streams, juegos o llamadas con un equipo reciente. Elige motores locales para material privado y cuenta con un aviso en el primer arranque con el instalador."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Web de Tomoru](https://tomoru.acane.dev/en/) — funciones, consultada el 1 de enero de 2027.",
          "[Modelos locales](https://tomoru.acane.dev/en/help/offline/) y [guía de instalación](https://tomoru.acane.dev/en/help/install/).",
          "[Documento de privacidad](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md) y [README](https://github.com/ACAne0320/Tomoru).",
          "[Versión v0.3.3](https://github.com/ACAne0320/Tomoru/releases/tag/v0.3.3) — del 1 de enero de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Buzz](/es/power-local-llm/buzz-captions-review) — Transcribe y traduce archivos sin conexión con Whisper",
          "[WhisperStream](/es/power-local-llm/whisperstream-review) — Dictado y notas de reunión con reconocimiento local",
          "[TranscriptionSuite](/es/power-local-llm/transcriptionsuite-review) — Transcripción en directo, separación de hablantes y cuaderno de audio",
          "[Directorio de software de LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Tomoru Avis : des sous-titres bilingues en direct",
    seoTitle: "Tomoru Avis : des sous-titres bilingues en direct",
    intro: "Tomoru est une application de bureau gratuite et open source (GPL-3.0) qui écoute ce que joue votre ordinateur et affiche des sous-titres bilingues en direct dans une fenêtre flottante, sous macOS, Windows et Linux. Cet avis couvre l’installation, les modèles locaux, les erreurs fréquentes et les alternatives.",
    metaDescription: "Avis Tomoru : sous-titres bilingues en direct pour le son de l’ordinateur, avec un brouillon avant la fin de la phrase. Moteurs locaux ou cloud.",
    twitterDescription: "Avis Tomoru : sous-titres bilingues en direct pour lives, jeux et appels, avec brouillon de traduction, moteurs locaux ou cloud et mode réunion.",
    audience: "Spectateurs de streams étrangers, joueurs et participants à des réunions qui veulent des sous-titres en direct et savoir où vont le son et le texte.",
    readTime: "6 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "test Tomoru",
    targetKeywords: [
      "test Tomoru",
      "application Tomoru",
      "sous-titres en direct son du PC",
      "traduction en temps réel locale",
      "sous-titres hors ligne",
      "confidentialité Tomoru"
    ],
    current_models_mentioned: [
      "SenseVoice",
      "Qwen3-ASR",
      "Cohere Transcribe",
      "Index-Translate",
      "Hy-MT3"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "CPU"
    ],
    leadAnswerBlock: "**Selon le [site officiel](https://tomoru.acane.dev/en/), Tomoru affiche un brouillon de traduction avant la fin de la phrase, puis le remplace par la ligne complète.** L’application pose des sous-titres bilingues en direct sur tout ce que joue votre ordinateur ; avec des moteurs locaux, reconnaissance et traduction restent sur votre machine, mais par défaut un service cloud gratuit traduit.",
    quickAnswerTop: {
      fr: {
        question: "Tomoru fonctionne-t-il hors ligne ?",
        answer: "Oui : choisissez des moteurs sur l’appareil pour la reconnaissance et la traduction et laissez les modèles se télécharger. Les sous-titres bilingues en direct fonctionnent alors sans connexion. La traduction passe par le cloud par défaut.",
        bullets: [
          "Selon l’éditeur, il n’enregistre que le son du système, pas le micro.",
          "Sur Mac, macOS 26 ou plus avec Apple silicon ; Windows 10/11 et Linux aussi.",
          "Les installateurs ne sont pas encore notarisés par Apple ni signés pour Windows."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d’installer Tomoru",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Tomoru ?",
        anchor: "what-is"
      },
      {
        label: "Où le télécharger",
        anchor: "get-it"
      },
      {
        label: "Configuration requise",
        anchor: "requirements"
      },
      {
        label: "Installer Tomoru",
        anchor: "setup"
      },
      {
        label: "Fonctions principales",
        anchor: "features"
      },
      {
        label: "Prise en charge des modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "Concurrents et alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Questions fréquentes",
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
        id: "tldr",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Tomoru superpose des sous-titres traduits à tout ce que joue votre ordinateur."
          },
          {
            type: "plain-terms",
            text: "Vous lancez un stream ou un appel, et une petite fenêtre montre ce qui est dit et ce que cela signifie dans votre langue."
          }
        ],
        items: [
          "Point fort : selon le site, un brouillon de traduction apparaît avant la pause de l’orateur, puis la version complète le remplace.",
          "Dernière version : v0.3.3 du 1er janvier 2027.",
          "Reconnaissance : Apple Speech sur macOS, ou modèles téléchargeables SenseVoice, Qwen3-ASR et Cohere Transcribe.",
          "Traduction : le service cloud par défaut, des modèles locaux Index-Translate ou Hy-MT3, ou votre propre API.",
          "Traduit aussi le texte à l’écran et peut étiqueter les interlocuteurs."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas pris en main Tomoru. Les fonctions, la confidentialité et les prérequis sont les affirmations de l’éditeur (site, aide, dépôt), consultées le 1er janvier 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Tomoru",
        content: "**Choisissez les moteurs en connaissance de cause avant de confier à Tomoru quoi que ce soit de privé.**",
        items: [
          "La traduction passe par défaut par le cloud gratuit Index-Translate, selon la [page des modèles](https://tomoru.acane.dev/en/help/offline/) ; changez de moteur si le texte doit rester local.",
          "Selon la [page d’installation](https://tomoru.acane.dev/en/help/install/), les Mac Intel ne sont pas pris en charge, et Linux capte tout le son du système plutôt qu’une seule application.",
          "Les installateurs ne sont ni notarisés par Apple ni signés pour Windows : macOS et Windows avertissent au premier lancement.",
          "Alternatives : [Buzz](/fr/power-local-llm/buzz-captions-review) pour transcrire des fichiers hors ligne, ou [TranscriptionSuite](/fr/power-local-llm/transcriptionsuite-review) avec séparation des interlocuteurs."
        ]
      },
      overview: {
        id: "what-is",
        title: "Qu’est-ce que Tomoru ?",
        content: [
          "**Tomoru est une surcouche de sous-titres pour le visionnage, développée par ACAne et publiée sur GitHub.** Elle écoute tout le son du système ou, sous macOS et Windows, une seule application, et la fenêtre peut être verrouillée pour laisser passer les clics.",
          "Le [dépôt](https://github.com/ACAne0320/Tomoru) est sous GPL-3.0-or-later ; le nom, les icônes et la mascotte sont des marques réservées. Un glossaire garde les noms cohérents d’une série ou d’un jeu."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où le télécharger",
        content: [
          "**Téléchargez un installateur sur le site ou GitHub, ou utilisez le script d’une ligne.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "macOS",
            "Comment l’obtenir": "[Téléchargement](https://tomoru.acane.dev/en/) .dmg, macOS 26+ Apple silicon"
          },
          {
            Option: "Windows",
            "Comment l’obtenir": "Installateur .exe, Windows 10/11, x64 ou arm64"
          },
          {
            Option: "Linux",
            "Comment l’obtenir": "Installation par script ; le .deb ne s’actualise pas"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[tomoru.acane.dev](https://tomoru.acane.dev/en/)"
          },
          {
            Option: "Code et versions",
            "Comment l’obtenir": "[GitHub](https://github.com/ACAne0320/Tomoru/releases)"
          }
        ],
        note: "L’application est gratuite. Un service de reconnaissance cloud ou votre propre API de chat est facturé par son fournisseur."
      },
      requirements: {
        id: "requirements",
        title: "Configuration requise",
        content: [
          "**La [page d’installation](https://tomoru.acane.dev/en/help/install/) cite ces systèmes :**"
        ],
        items: [
          "macOS 26 ou plus sur Apple silicon ; Mac Intel et macOS 15 ou antérieur non pris en charge.",
          "Windows 10/11, x64 ou arm64.",
          "Linux x64 à partir d’Ubuntu 22.04, arm64 à partir de 24.04, avec GNOME ou KDE et PipeWire ou PulseAudio.",
          "Les modèles locaux demandent leur propre mémoire ou mémoire vidéo."
        ]
      },
      setup: {
        id: "setup",
        title: "Installer Tomoru",
        content: [
          "**Les étapes suivent la [page d’installation](https://tomoru.acane.dev/en/help/install/) et la [page des modèles](https://tomoru.acane.dev/en/help/offline/).**"
        ],
        numberedItems: [
          "Installez avec le .dmg, .exe ou .deb, ou le script en une ligne.",
          "Si le premier lancement est bloqué, autorisez-le : « Ouvrir quand même » (macOS) ou « Exécuter quand même » (Windows).",
          "Sur macOS, autorisez l’enregistrement du son du système.",
          "Dans l’assistant, choisissez la langue parlée et la langue cible.",
          "Pour rester hors ligne, choisissez sous Réglages › Voix et traduction des moteurs sur l’appareil pour la reconnaissance et la traduction, et réglez aussi celui du texte à l’écran.",
          "Lancez l’exemple puis démarrez les sous-titres."
        ]
      },
      features: {
        id: "features",
        title: "Fonctions principales",
        content: [
          "**Ce que décrit l’éditeur :**"
        ],
        items: [
          "**Traduction anticipée :** un brouillon apparaît au milieu de la phrase puis est complété.",
          "**Tout le son ou une application :** le choix d’une application fonctionne sur macOS et Windows.",
          "**Fenêtre flottante :** reste au premier plan, laisse passer les clics et est masquée des enregistrements d’écran.",
          "**Texte à l’écran :** ⌥⇧S (Alt+Shift+S) puis sélectionnez une zone à traduire.",
          "**Glossaires par série ou jeu** pour garder les noms cohérents.",
          "**Mode réunion :** un panneau qui garde chaque phrase avec sa traduction."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        content: [
          "**Tailles et mémoire selon la [page des modèles](https://tomoru.acane.dev/en/help/offline/) :**"
        ],
        items: [
          "**SenseVoice Small** (228 Mo) reconnaît la parole sur le processeur.",
          "**Qwen3-ASR et Cohere Transcribe** demandent un GPU : 1 à 4 Go selon le modèle.",
          "**Index-Translate 2B** (1,6 Go) et **Hy-MT3 1.8B** : 8 Go de mémoire Mac ou 4 Go de mémoire vidéo.",
          "**Index-Translate 9B** (6,0 Go) et **Hy-MT3 7B** : 16 Go de mémoire Mac ou 8 Go de mémoire vidéo.",
          "Sur macOS, la reconnaissance utilise par défaut Apple Speech, qui tourne sur le Mac."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        items: [
          "Regarder un live ou un anime étranger sans sous-titres.",
          "Traduire des dialogues de jeu non doublés ou un chat avec le raccourci d’écran.",
          "Suivre un appel ou un cours en mode réunion et remonter le fil.",
          "Pour des fichiers de sous-titres, l’éditeur renvoie à son projet distinct OpenBBQ."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Croire la traduction hors ligne dès le départ.** Elle passe par le cloud tant que vous n’avez pas changé.",
          "**Oublier que le texte à l’écran a son propre moteur.** Vérifiez-le.",
          "**« Tomoru n’entend pas votre Mac ».** Activez l’autorisation d’enregistrement et rouvrez l’application.",
          "**Appel Teams muet en capture d’une application.** Sous Windows, captez tout le son sur le même périphérique.",
          "**Attendre des mises à jour du .deb.** Ce paquet ne se met pas à jour seul."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Selon le [document de confidentialité](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md), les moteurs locaux gardent son et texte sur votre ordinateur, et les moteurs cloud n’envoient les données qu’au service choisi.** L’historique est désactivé par défaut et le site dit ne faire aucune télémétrie hors vérification des mises à jour et téléchargement de modèles."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Application",
          "Plateformes",
          "Licence",
          "Différence clé"
        ],
        rows: [
          {
            Application: "[Buzz](/fr/power-local-llm/buzz-captions-review)",
            Plateformes: "Windows, macOS, Linux",
            Licence: "MIT",
            "Différence clé": "Transcrit et traduit des fichiers hors ligne avec Whisper"
          },
          {
            Application: "[WhisperStream](/fr/power-local-llm/whisperstream-review)",
            Plateformes: "Windows, macOS",
            Licence: "GPL-3.0",
            "Différence clé": "Dictée et notes de réunion avec reconnaissance embarquée"
          },
          {
            Application: "[TranscriptionSuite](/fr/power-local-llm/transcriptionsuite-review)",
            Plateformes: "Windows, macOS, Linux",
            Licence: "GPL-3.0",
            "Différence clé": "Transcription en direct, diarisation et carnet audio"
          }
        ],
        note: "Ces applications font des tâches voisines, mais pas la même fenêtre flottante."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Quelles langues sont couvertes ?",
            a: "Le site cite 31 langues de traduction. Chaque modèle de reconnaissance a sa propre liste, de 5 langues pour SenseVoice à 30 pour Qwen3-ASR."
          },
          {
            q: "La reconnaissance cloud est-elle payante ?",
            a: "Selon l’aide, la reconnaissance cloud utilise votre propre clé d’API, le fournisseur fixe donc le prix. La traduction cloud par défaut est décrite comme gratuite."
          },
          {
            q: "Qu’apporte la version 0.3.3 ?",
            a: "Selon les [notes de version](https://github.com/ACAne0320/Tomoru/releases/tag/v0.3.3), mettre en pause puis relancer ne fait plus perdre de mots ni couper de traduction, et les scènes n’utilisent que les moteurs choisis."
          },
          {
            q: "Une transcription est-elle conservée ?",
            a: "L’historique est désactivé par défaut ; activé, il est stocké sur votre ordinateur, selon le [document de confidentialité](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md)."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Tomoru convient à qui veut des sous-titres bilingues en direct sur des lives, des jeux ou des appels avec une machine récente. Choisissez des moteurs locaux pour le confidentiel et attendez un avertissement au premier lancement avec l’installateur."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site de Tomoru](https://tomoru.acane.dev/en/) — fonctions, consulté le 1er janvier 2027.",
          "[Modèles locaux](https://tomoru.acane.dev/en/help/offline/) et [guide d’installation](https://tomoru.acane.dev/en/help/install/).",
          "[Document de confidentialité](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md) et [README](https://github.com/ACAne0320/Tomoru).",
          "[Version v0.3.3](https://github.com/ACAne0320/Tomoru/releases/tag/v0.3.3) — du 1er janvier 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Buzz](/fr/power-local-llm/buzz-captions-review) — Transcrit et traduit des fichiers hors ligne avec Whisper",
          "[WhisperStream](/fr/power-local-llm/whisperstream-review) — Dictée et notes de réunion avec reconnaissance embarquée",
          "[TranscriptionSuite](/fr/power-local-llm/transcriptionsuite-review) — Transcription en direct, diarisation et carnet audio",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Tomoruレビュー：どんな音声にも二言語ライブ字幕",
    seoTitle: "Tomoruレビュー：どんな音声にも二言語ライブ字幕",
    intro: "Tomoruは、パソコンで再生している音声を聞き取り、フローティングウィンドウに二言語字幕をリアルタイム表示する、無料のオープンソース（GPL-3.0）デスクトップアプリです。macOS、Windows、Linuxに対応します。本レビューでは導入手順、ローカルモデル、よくあるミス、代替アプリを扱います。",
    metaDescription: "Tomoruレビュー。パソコンの音声に二言語のライブ字幕を付け、文が終わる前に下訳を表示。ローカルかクラウドのエンジン、導入手順と必要環境を紹介します。",
    twitterDescription: "Tomoruレビュー：配信やゲーム、通話に二言語ライブ字幕。下訳の先行表示、ローカルかクラウドのエンジン、会議モードを紹介。",
    audience: "外国語の配信を見る人、ゲームや会議をする人で、ライブ字幕が欲しく、音声とテキストの行き先を知りたい人向け。",
    readTime: "6分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Tomoru レビュー",
    targetKeywords: [
      "Tomoru レビュー",
      "Tomoru アプリ",
      "ライブ字幕 パソコン音声",
      "ローカル リアルタイム翻訳",
      "オフライン 字幕",
      "Tomoru プライバシー"
    ],
    current_models_mentioned: [
      "SenseVoice",
      "Qwen3-ASR",
      "Cohere Transcribe",
      "Index-Translate",
      "Hy-MT3"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "CPU"
    ],
    leadAnswerBlock: "**[公式サイト](https://tomoru.acane.dev/en/)によると、Tomoruは話し手が言い終える前に下訳を表示し、その後、全文の訳に置き換えます。** パソコンで再生中のあらゆる音声に二言語のライブ字幕を重ねます。ローカルエンジンを選べば認識も翻訳も手元で実行でき、初期設定の翻訳は無料のクラウドサービスです。",
    quickAnswerTop: {
      ja: {
        question: "Tomoruはオフラインで使えますか？",
        answer: "はい。認識と翻訳の両方で端末内エンジンを選び、モデルをダウンロードすれば、接続なしで二言語ライブ字幕が使えます。翻訳の初期設定はクラウドです。",
        bullets: [
          "開発者によると、取り込むのはシステム音声だけで、マイクは使いません。",
          "MacはmacOS 26以降のAppleシリコンが必要です。Windows 10/11とLinuxにも対応します。",
          "インストーラーはAppleの公証もWindowsの署名もまだありません。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "クイック回答",
        anchor: "quick-answer"
      },
      {
        label: "Tomoruをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "Tomoruとは",
        anchor: "what-is"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "必要環境",
        anchor: "requirements"
      },
      {
        label: "Tomoruの導入手順",
        anchor: "setup"
      },
      {
        label: "主な機能",
        anchor: "features"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-models"
      },
      {
        label: "使用例",
        anchor: "usage"
      },
      {
        label: "よくあるミス",
        anchor: "common-mistakes"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "競合と代替ツール",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "評価",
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
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Tomoruは、パソコンで再生中のあらゆる音に翻訳字幕を重ねます。"
          },
          {
            type: "plain-terms",
            text: "配信や通話を始めると、小さなウィンドウに話された内容と自分の言語での意味が表示されます。"
          }
        ],
        items: [
          "注目点：サイトによると、話し手が間を置く前に下訳が表示され、文の終了後に全文の訳へ更新されます。",
          "最新版：v0.3.3（2027年1月1日）。",
          "音声認識：macOSのApple Speech、またはダウンロードできるSenseVoice、Qwen3-ASR、Cohere Transcribe。",
          "翻訳：初期設定のクラウドサービス、ローカルのIndex-TranslateやHy-MT3、または自前のAPI。",
          "画面上の文字の翻訳と話者のラベル付けにも対応します。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはTomoruを実機で試していません。機能、プライバシー、必要環境は、開発者のサイト、ヘルプ、リポジトリ（2027年1月1日確認）に基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Tomoruをインストールする前に",
        content: "**内密な内容に使う前に、エンジンを意識して選んでください。**",
        items: [
          "[モデルのページ](https://tomoru.acane.dev/en/help/offline/)によると、翻訳の初期設定は無料のIndex-Translateクラウドです。テキストを手元に留めるならエンジンを切り替えてください。",
          "[インストールページ](https://tomoru.acane.dev/en/help/install/)によると、Intel Macは非対応で、Linuxでは単一アプリではなくシステム全体の音声を取り込みます。",
          "インストーラーはAppleの公証もWindowsの署名もないため、初回起動時にmacOSとWindowsが警告します。",
          "代替：ファイルのオフライン文字起こしなら[Buzz](/ja/power-local-llm/buzz-captions-review)、話者分離付きなら[TranscriptionSuite](/ja/power-local-llm/transcriptionsuite-review)。"
        ]
      },
      overview: {
        id: "what-is",
        title: "Tomoruとは",
        content: [
          "**Tomoruは視聴向けの字幕オーバーレイで、開発者ACAne氏がGitHubで公開しています。** システム音声全体、またはmacOSとWindowsでは特定のアプリの音を聞き取り、ウィンドウはクリックを通すように固定できます。",
          "[リポジトリ](https://github.com/ACAne0320/Tomoru)はGPL-3.0-or-laterで、名称、アイコン、マスコットは商標として留保されています。用語集機能で作品やゲームの固有名詞を統一できます。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**サイトかGitHubからインストーラーを取得するか、1行のインストールスクリプトを使います。**"
        ],
        columns: [
          "項目",
          "入手先"
        ],
        rows: [
          {
            "項目": "macOS",
            "入手先": "[ダウンロード](https://tomoru.acane.dev/ja/) .dmg、macOS 26以降・Appleシリコン"
          },
          {
            "項目": "Windows",
            "入手先": ".exeインストーラー、Windows 10/11、x64・arm64"
          },
          {
            "項目": "Linux",
            "入手先": "スクリプトで導入。.debは自動更新なし"
          },
          {
            "項目": "公式サイト",
            "入手先": "[tomoru.acane.dev](https://tomoru.acane.dev/ja/)"
          },
          {
            "項目": "ソースとリリース",
            "入手先": "[GitHub](https://github.com/ACAne0320/Tomoru/releases)"
          }
        ],
        note: "アプリは無料です。クラウド認識や自分のチャットAPIの料金は提供元に支払います。"
      },
      requirements: {
        id: "requirements",
        title: "必要環境",
        content: [
          "**[インストールページ](https://tomoru.acane.dev/en/help/install/)の対応システム：**"
        ],
        items: [
          "AppleシリコンのmacOS 26以降。Intel MacとmacOS 15以前は非対応です。",
          "Windows 10/11（x64またはarm64）。",
          "Linux x64はUbuntu 22.04以降、arm64は24.04以降で、GNOMEかKDE、PipeWireかPulseAudio。",
          "ローカルモデルには専用のメモリかVRAMが必要です。"
        ]
      },
      setup: {
        id: "setup",
        title: "Tomoruの導入手順",
        content: [
          "**手順は[インストールページ](https://tomoru.acane.dev/en/help/install/)と[モデルのページ](https://tomoru.acane.dev/en/help/offline/)に基づきます。**"
        ],
        numberedItems: [
          ".dmg、.exe、.deb、または1行のインストールスクリプトで導入します。",
          "初回起動がブロックされたら許可します（macOSは「このまま開く」、Windowsは「実行」）。",
          "macOSではシステム音声の録音を許可します。",
          "初回ガイドで話される言語と翻訳先を選びます。",
          "オフラインで使うには、設定の「音声と翻訳」で認識と翻訳の両方に端末内エンジンを選び、画面文字用のエンジンも設定します。",
          "サンプルを再生してから字幕を開始します。"
        ]
      },
      features: {
        id: "features",
        title: "主な機能",
        content: [
          "**開発者が説明する内容：**"
        ],
        items: [
          "**先行翻訳：**文の途中で下訳が出て、その後補完されます。",
          "**全音声か単一アプリ：**単一アプリの指定はmacOSとWindowsで使えます。",
          "**オーバーレイ：**最前面に表示し、クリックを透過でき、画面録画には映りません。",
          "**画面の文字：**⌥⇧S（Alt+Shift+S）で範囲を選ぶと翻訳します。",
          "**作品・ゲーム別の用語集**で固有名詞を統一できます。",
          "**会議モード：**すべての文と訳を残すパネルです。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        content: [
          "**[モデルのページ](https://tomoru.acane.dev/en/help/offline/)によるサイズとメモリ：**"
        ],
        items: [
          "**SenseVoice Small**（228MB）はCPUで音声認識します。",
          "**Qwen3-ASRとCohere Transcribe**はGPUが必要で、モデルにより1〜4GBです。",
          "**Index-Translate 2B**（1.6GB）と**Hy-MT3 1.8B**：Macはメモリ8GB、他はVRAM 4GB。",
          "**Index-Translate 9B**（6.0GB）と**Hy-MT3 7B**：Macは16GB、他はVRAM 8GB。",
          "macOSの認識の初期設定はMac上で動くApple Speechです。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用例",
        items: [
          "字幕のない海外配信やアニメを見る。",
          "音声のないゲームの台詞やチャットを画面ショートカットで翻訳する。",
          "通話やオンライン授業を会議モードで追い、さかのぼって読む。",
          "完成した字幕ファイルが必要なら、開発者は別プロジェクトのOpenBBQを案内しています。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるミス",
        items: [
          "**翻訳が最初からオフラインだと思う。**切り替えるまではクラウドです。",
          "**画面文字のエンジンが別だと忘れる。**個別に確認します。",
          "**「Macの音が聞こえない」と表示される。**録音の権限を許可してアプリを開き直します。",
          "**単一アプリ取り込みでTeamsが無音。**Windowsでは同じ出力デバイスで全システム音声を取り込みます。",
          "**.debの自動更新を期待する。**このパッケージは自動更新しません。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**[プライバシー文書](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md)によると、ローカルエンジンなら音声とテキストは端末に残り、クラウドエンジンは選んだサービスにだけ送信します。** 字幕履歴は初期状態でオフで、サイトは更新確認とモデル取得以外のテレメトリはないとしています。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "アプリ",
          "対応OS",
          "ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Buzz](/ja/power-local-llm/buzz-captions-review)",
            "対応OS": "Windows, macOS, Linux",
            "ライセンス": "MIT",
            "主な違い": "Whisperでファイルをオフライン文字起こし・翻訳"
          },
          {
            "アプリ": "[WhisperStream](/ja/power-local-llm/whisperstream-review)",
            "対応OS": "Windows, macOS",
            "ライセンス": "GPL-3.0",
            "主な違い": "端末内認識の音声入力と会議メモ"
          },
          {
            "アプリ": "[TranscriptionSuite](/ja/power-local-llm/transcriptionsuite-review)",
            "対応OS": "Windows, macOS, Linux",
            "ライセンス": "GPL-3.0",
            "主な違い": "ライブ文字起こし、話者分離、音声ノート"
          }
        ],
        note: "これらは近い用途のアプリで、同じフローティング字幕ではありません。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "対応言語は？",
            a: "サイトによると翻訳は31言語です。認識モデルごとに対応言語は異なり、SenseVoiceは5言語、Qwen3-ASRは30言語です。"
          },
          {
            q: "クラウド認識は有料ですか？",
            a: "ヘルプによると、クラウド認識は自分のAPIキーを使うため、料金は提供元次第です。初期設定のクラウド翻訳は無料とされています。"
          },
          {
            q: "バージョン0.3.3の変更点は？",
            a: "[リリースノート](https://github.com/ACAne0320/Tomoru/releases/tag/v0.3.3)によると、一時停止して再開しても言葉が欠けたり訳が途切れたりしなくなり、シーンは選んだエンジンだけを使います。"
          },
          {
            q: "文字起こしは保存されますか？",
            a: "履歴は初期状態でオフです。オンにすると[プライバシー文書](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md)のとおりパソコンに保存されます。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "評価",
        content: "Tomoruは、新しめのPCで配信、ゲーム、通話に二言語のライブ字幕を付けたい人に向いています。機密性のある内容にはローカルエンジンを選び、インストーラーの初回起動では警告が出ると考えてください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[Tomoru公式サイト](https://tomoru.acane.dev/en/) — 機能（2027年1月1日確認）。",
          "[オフラインモデル](https://tomoru.acane.dev/en/help/offline/)と[インストールガイド](https://tomoru.acane.dev/en/help/install/)。",
          "[プライバシー文書](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md)と[README](https://github.com/ACAne0320/Tomoru)。",
          "[リリースv0.3.3](https://github.com/ACAne0320/Tomoru/releases/tag/v0.3.3) — 2027年1月1日付。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Buzz](/ja/power-local-llm/buzz-captions-review) — Whisperでファイルをオフライン文字起こし・翻訳",
          "[WhisperStream](/ja/power-local-llm/whisperstream-review) — 端末内認識の音声入力と会議メモ",
          "[TranscriptionSuite](/ja/power-local-llm/transcriptionsuite-review) — ライブ文字起こし、話者分離、音声ノート",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Tomoru Análise: legendas bilíngues ao vivo para tudo",
    seoTitle: "Tomoru Análise: legendas bilíngues ao vivo para tudo",
    intro: "O Tomoru é um app de desktop gratuito e de código aberto (GPL-3.0) que escuta o que o computador toca e mostra legendas bilíngues ao vivo em uma janela flutuante, no macOS, no Windows e no Linux. Esta análise cobre instalação, modelos locais, erros comuns e alternativas.",
    metaDescription: "Análise do Tomoru: legendas bilíngues ao vivo para o áudio do computador, com rascunho antes do fim da frase. Motores locais ou na nuvem. Veja como usar.",
    twitterDescription: "Análise do Tomoru: legendas bilíngues ao vivo para transmissões, jogos e chamadas, com rascunho de tradução, motores locais ou na nuvem.",
    audience: "Quem assiste a streams em outros idiomas, joga ou participa de reuniões e quer legendas ao vivo sabendo para onde vão o áudio e o texto.",
    readTime: "6 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "análise do Tomoru",
    targetKeywords: [
      "análise do Tomoru",
      "app Tomoru",
      "legendas ao vivo áudio do PC",
      "tradução em tempo real local",
      "legendas offline",
      "privacidade do Tomoru"
    ],
    current_models_mentioned: [
      "SenseVoice",
      "Qwen3-ASR",
      "Cohere Transcribe",
      "Index-Translate",
      "Hy-MT3"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "CPU"
    ],
    leadAnswerBlock: "**Segundo o [site oficial](https://tomoru.acane.dev/en/), o Tomoru mostra um rascunho da tradução antes de a frase terminar e depois o troca pela linha completa.** O app coloca legendas bilíngues ao vivo sobre tudo o que o computador toca; com motores locais, reconhecimento e tradução ficam na sua máquina, mas por padrão um serviço gratuito na nuvem traduz.",
    quickAnswerTop: {
      pt: {
        question: "O Tomoru funciona offline?",
        answer: "Sim: escolha motores no dispositivo para reconhecimento e tradução e deixe os modelos baixarem. Assim as legendas bilíngues ao vivo funcionam sem conexão. A tradução usa a nuvem por padrão.",
        bullets: [
          "Segundo o desenvolvedor, ele grava só o som do sistema, não o microfone.",
          "No Mac, macOS 26 ou posterior com Apple silicon; também Windows 10/11 e Linux.",
          "Os instaladores ainda não são notarizados pela Apple nem assinados para o Windows."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar o Tomoru",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Tomoru?",
        anchor: "what-is"
      },
      {
        label: "Onde baixar",
        anchor: "get-it"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Como instalar o Tomoru",
        anchor: "setup"
      },
      {
        label: "Principais recursos",
        anchor: "features"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-models"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
      },
      {
        label: "Concorrentes e alternativas",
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
        label: "Leia também",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O Tomoru coloca legendas traduzidas sobre qualquer coisa que o computador esteja tocando."
          },
          {
            type: "plain-terms",
            text: "Você abre um stream ou uma chamada, e uma janelinha mostra o que está sendo dito e o significado no seu idioma."
          }
        ],
        items: [
          "Destaque: segundo o site, um rascunho de tradução aparece antes da pausa do falante e depois é trocado pela versão completa.",
          "Versão mais recente: v0.3.3, de 1º de janeiro de 2027.",
          "Reconhecimento: Apple Speech no macOS ou modelos baixáveis SenseVoice, Qwen3-ASR e Cohere Transcribe.",
          "Tradução: o serviço na nuvem padrão, modelos locais Index-Translate ou Hy-MT3, ou sua própria API.",
          "Também traduz texto na tela e pode identificar falantes."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou o Tomoru na prática. Recursos, privacidade e requisitos são afirmações do desenvolvedor (site, ajuda e repositório, consultados em 1º de janeiro de 2027)."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Tomoru",
        content: "**Escolha os motores com cuidado antes de usar o Tomoru com algo privado.**",
        items: [
          "A tradução usa por padrão a nuvem gratuita do Index-Translate, segundo a [página de modelos](https://tomoru.acane.dev/en/help/offline/); troque o motor se o texto precisar ficar local.",
          "Segundo a [página de instalação](https://tomoru.acane.dev/en/help/install/), Macs com Intel não são compatíveis e o Linux capta todo o som do sistema, não um único app.",
          "Os instaladores não são notarizados pela Apple nem assinados para o Windows, por isso macOS e Windows avisam na primeira abertura.",
          "Alternativas: [Buzz](/pt/power-local-llm/buzz-captions-review) para transcrever arquivos offline, ou [TranscriptionSuite](/pt/power-local-llm/transcriptionsuite-review) com separação de falantes."
        ]
      },
      overview: {
        id: "what-is",
        title: "O que é o Tomoru?",
        content: [
          "**O Tomoru é uma sobreposição de legendas para assistir, criada por ACAne e publicada no GitHub.** Ele escuta todo o som do sistema ou, no macOS e no Windows, um único app, e a janela pode ser travada para os cliques passarem.",
          "O [repositório](https://github.com/ACAne0320/Tomoru) usa GPL-3.0-or-later; nome, ícones e mascote são marcas reservadas. Um glossário mantém os nomes consistentes em uma série ou jogo."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Onde baixar",
        content: [
          "**Baixe um instalador no site ou no GitHub, ou use o script de uma linha.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "macOS",
            "Como obter": "[Download](https://tomoru.acane.dev/en/) .dmg, macOS 26+ com Apple silicon"
          },
          {
            "Opção": "Windows",
            "Como obter": "Instalador .exe, Windows 10/11, x64 ou arm64"
          },
          {
            "Opção": "Linux",
            "Como obter": "Instalação por script; o .deb não se atualiza"
          },
          {
            "Opção": "Site",
            "Como obter": "[tomoru.acane.dev](https://tomoru.acane.dev/en/)"
          },
          {
            "Opção": "Código e versões",
            "Como obter": "[GitHub](https://github.com/ACAne0320/Tomoru/releases)"
          }
        ],
        note: "O app é gratuito. Um serviço de reconhecimento na nuvem ou a sua própria API de chat é cobrado por quem o oferece."
      },
      requirements: {
        id: "requirements",
        title: "Requisitos",
        content: [
          "**A [página de instalação](https://tomoru.acane.dev/en/help/install/) indica estes sistemas:**"
        ],
        items: [
          "macOS 26 ou posterior em Apple silicon; Macs Intel e macOS 15 ou anterior não são compatíveis.",
          "Windows 10/11, x64 ou arm64.",
          "Linux x64 a partir do Ubuntu 22.04, arm64 a partir do 24.04, com GNOME ou KDE e PipeWire ou PulseAudio.",
          "Modelos locais precisam de memória ou memória de vídeo própria."
        ]
      },
      setup: {
        id: "setup",
        title: "Como instalar o Tomoru",
        content: [
          "**Os passos seguem a [página de instalação](https://tomoru.acane.dev/en/help/install/) e a [página de modelos](https://tomoru.acane.dev/en/help/offline/).**"
        ],
        numberedItems: [
          "Instale pelo .dmg, .exe ou .deb, ou pelo script de uma linha.",
          "Se a primeira abertura for bloqueada, permita: “Abrir Mesmo Assim” (macOS) ou “Executar assim mesmo” (Windows).",
          "No macOS, permita a gravação do áudio do sistema.",
          "No assistente inicial, escolha o idioma falado e o de destino.",
          "Para ficar offline, escolha em Configurações › Fala e tradução motores no dispositivo para reconhecimento e tradução, e ajuste também o do texto na tela.",
          "Toque o exemplo e inicie as legendas."
        ]
      },
      features: {
        id: "features",
        title: "Principais recursos",
        content: [
          "**O que o desenvolvedor descreve:**"
        ],
        items: [
          "**Tradução antecipada:** um rascunho aparece no meio da frase e depois é completado.",
          "**Todo o áudio ou um app:** escolher um app funciona no macOS e no Windows.",
          "**Janela flutuante:** fica por cima, deixa os cliques passarem e fica oculta em gravações de tela.",
          "**Texto na tela:** pressione ⌥⇧S (Alt+Shift+S) e selecione uma área para traduzir.",
          "**Glossários por série ou jogo** para manter os nomes.",
          "**Modo reunião:** um painel que guarda cada frase com a tradução."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        content: [
          "**Tamanhos e memória segundo a [página de modelos](https://tomoru.acane.dev/en/help/offline/):**"
        ],
        items: [
          "**SenseVoice Small** (228 MB) reconhece fala na CPU.",
          "**Qwen3-ASR e Cohere Transcribe** precisam de GPU: de 1 a 4 GB conforme o modelo.",
          "**Index-Translate 2B** (1,6 GB) e **Hy-MT3 1.8B**: 8 GB de memória no Mac ou 4 GB de vídeo.",
          "**Index-Translate 9B** (6,0 GB) e **Hy-MT3 7B**: 16 GB de memória no Mac ou 8 GB de vídeo.",
          "No macOS, o reconhecimento usa por padrão o Apple Speech, que roda no Mac."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        items: [
          "Assistir a uma transmissão ou anime estrangeiro sem legendas.",
          "Traduzir diálogos de jogo sem voz ou um chat com o atalho de tela.",
          "Acompanhar uma chamada ou aula no modo reunião e voltar no texto.",
          "Para arquivos de legenda, o desenvolvedor indica seu projeto separado, OpenBBQ."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Supor que a tradução é offline desde o início.** Ela usa a nuvem até você trocar.",
          "**Esquecer que o texto na tela tem motor próprio.** Confira separadamente.",
          "**“O Tomoru não ouve seu Mac”.** Ative a permissão de gravação e reabra o app.",
          "**Chamada do Teams muda na captura de um app.** No Windows, capture todo o áudio no mesmo dispositivo.",
          "**Esperar atualização do .deb.** Esse pacote não se atualiza sozinho."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Segundo o [documento de privacidade](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md), com motores locais áudio e texto ficam no computador, e motores na nuvem enviam dados só ao serviço escolhido.** O histórico vem desligado, e o site diz não haver telemetria além da checagem de atualizações e do download de modelos."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "App",
          "Plataformas",
          "Licença",
          "Diferença principal"
        ],
        rows: [
          {
            App: "[Buzz](/pt/power-local-llm/buzz-captions-review)",
            Plataformas: "Windows, macOS, Linux",
            "Licença": "MIT",
            "Diferença principal": "Transcreve e traduz arquivos offline com Whisper"
          },
          {
            App: "[WhisperStream](/pt/power-local-llm/whisperstream-review)",
            Plataformas: "Windows, macOS",
            "Licença": "GPL-3.0",
            "Diferença principal": "Ditado e notas de reunião com reconhecimento local"
          },
          {
            App: "[TranscriptionSuite](/pt/power-local-llm/transcriptionsuite-review)",
            Plataformas: "Windows, macOS, Linux",
            "Licença": "GPL-3.0",
            "Diferença principal": "Transcrição ao vivo, separação de falantes e caderno de áudio"
          }
        ],
        note: "Esses apps fazem tarefas parecidas, não a mesma janela flutuante."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Quais idiomas são cobertos?",
            a: "O site lista 31 idiomas de tradução. Cada modelo de reconhecimento tem o seu conjunto, de 5 no SenseVoice a 30 no Qwen3-ASR."
          },
          {
            q: "O reconhecimento na nuvem custa dinheiro?",
            a: "Segundo a ajuda, ele usa sua própria chave de API, então o provedor define o preço. A tradução em nuvem padrão é descrita como gratuita."
          },
          {
            q: "O que muda na versão 0.3.3?",
            a: "Segundo as [notas da versão](https://github.com/ACAne0320/Tomoru/releases/tag/v0.3.3), pausar e reiniciar não perde mais palavras nem corta uma tradução, e as cenas usam só os motores escolhidos."
          },
          {
            q: "A transcrição é guardada?",
            a: "O histórico vem desligado; ligado, fica no seu computador, segundo o [documento de privacidade](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md)."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Tomoru serve a quem quer legendas bilíngues ao vivo em transmissões, jogos ou chamadas em um computador recente. Escolha motores locais para material privado e espere um aviso na primeira abertura com o instalador."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do Tomoru](https://tomoru.acane.dev/en/) — recursos, consultado em 1º de janeiro de 2027.",
          "[Modelos locais](https://tomoru.acane.dev/en/help/offline/) e [guia de instalação](https://tomoru.acane.dev/en/help/install/).",
          "[Documento de privacidade](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md) e [README](https://github.com/ACAne0320/Tomoru).",
          "[Versão v0.3.3](https://github.com/ACAne0320/Tomoru/releases/tag/v0.3.3) — de 1º de janeiro de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Buzz](/pt/power-local-llm/buzz-captions-review) — Transcreve e traduz arquivos offline com Whisper",
          "[WhisperStream](/pt/power-local-llm/whisperstream-review) — Ditado e notas de reunião com reconhecimento local",
          "[TranscriptionSuite](/pt/power-local-llm/transcriptionsuite-review) — Transcrição ao vivo, separação de falantes e caderno de áudio",
          "[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "مراجعة Tomoru: ترجمة حية بلغتين لكل ما تشغّله",
    seoTitle: "مراجعة Tomoru: ترجمة حية بلغتين لكل ما تشغّله",
    intro: "Tomoru تطبيق سطح مكتب مجاني ومفتوح المصدر (GPL-3.0) يستمع إلى ما يشغّله حاسوبك ويعرض ترجمة حية بلغتين في نافذة عائمة على macOS وWindows وLinux. تتناول هذه المراجعة الإعداد والنماذج المحلية والأخطاء الشائعة والبدائل.",
    metaDescription: "مراجعة Tomoru: ترجمة حية بلغتين لصوت الحاسوب، مع مسودة قبل انتهاء الجملة. محركات محلية أو سحابية، مع خطوات الإعداد والمتطلبات.",
    twitterDescription: "مراجعة Tomoru: ترجمة حية بلغتين للبث والألعاب والمكالمات، مع مسودة مسبقة ومحركات محلية أو سحابية ووضع للاجتماعات.",
    audience: "من يتابعون بثاً بلغات أجنبية أو يلعبون أو يحضرون اجتماعات ويريدون ترجمة حية ويهمهم أين يذهب الصوت والنص.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Tomoru",
    targetKeywords: [
      "مراجعة Tomoru",
      "تطبيق Tomoru",
      "ترجمة حية لصوت الحاسوب",
      "ترجمة فورية محلية",
      "ترجمة دون اتصال",
      "خصوصية Tomoru"
    ],
    current_models_mentioned: [
      "SenseVoice",
      "Qwen3-ASR",
      "Cohere Transcribe",
      "Index-Translate",
      "Hy-MT3"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "CPU"
    ],
    leadAnswerBlock: "**وفق [الموقع الرسمي](https://tomoru.acane.dev/en/)، يعرض Tomoru مسودة للترجمة قبل أن ينهي المتحدث جملته، ثم يستبدلها بالسطر الكامل.** يضع التطبيق ترجمة حية بلغتين فوق كل ما يشغّله حاسوبك؛ ومع المحركات المحلية يبقى التعرف والترجمة على جهازك، أما الترجمة الافتراضية فتمر بخدمة سحابية مجانية.",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل Tomoru دون اتصال؟",
        answer: "نعم: اختر محركات على الجهاز للتعرف والترجمة ودع النماذج تُنزَّل، فتعمل الترجمة الحية بلغتين دون اتصال. الترجمة سحابية افتراضيًا.",
        bullets: [
          "وفق المطوّر، يسجل صوت النظام فقط وليس الميكروفون.",
          "على Mac يلزم macOS 26 أو أحدث بشريحة Apple، ويدعم أيضًا Windows 10/11 وLinux.",
          "المثبتات غير موثقة من Apple وغير موقعة لنظام Windows بعد."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل تثبيت Tomoru",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Tomoru؟",
        anchor: "what-is"
      },
      {
        label: "كيفية الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "المتطلبات",
        anchor: "requirements"
      },
      {
        label: "طريقة إعداد Tomoru",
        anchor: "setup"
      },
      {
        label: "أهم الميزات",
        anchor: "features"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "أمثلة استخدام",
        anchor: "usage"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "المنافسون والبدائل",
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
        id: "tldr",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "يضع Tomoru ترجمة فوق كل ما يشغّله حاسوبك."
          },
          {
            type: "plain-terms",
            text: "تشغّل بثاً أو مكالمة، فتعرض نافذة صغيرة ما يُقال ومعناه بلغتك."
          }
        ],
        items: [
          "ما يميزه: وفق الموقع، تظهر مسودة للترجمة قبل توقف المتحدث، ثم تحل محلها الترجمة الكاملة.",
          "أحدث إصدار: v0.3.3 بتاريخ 1 يناير 2027.",
          "التعرف: Apple Speech على macOS أو نماذج قابلة للتنزيل: SenseVoice وQwen3-ASR وCohere Transcribe.",
          "الترجمة: الخدمة السحابية الافتراضية، أو نماذج Index-Translate أو Hy-MT3 المحلية، أو واجهتك البرمجية.",
          "يترجم النص الظاهر على الشاشة أيضًا ويمكنه تمييز المتحدثين."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تجرّب PromptQuorum تطبيق Tomoru عمليًا. الميزات والخصوصية والمتطلبات هي ما يقوله المطوّر (الموقع وصفحات المساعدة والمستودع، قُرئت في 1 يناير 2027)."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Tomoru",
        content: "**اختر المحركات بوعي قبل استخدام Tomoru مع أي محتوى خاص.**",
        items: [
          "تستخدم الترجمة افتراضيًا سحابة Index-Translate المجانية وفق [صفحة النماذج](https://tomoru.acane.dev/en/help/offline/)؛ بدّل المحرك إن كان يجب أن يبقى النص محليًا.",
          "وفق [صفحة التثبيت](https://tomoru.acane.dev/en/help/install/)، أجهزة Mac بمعالج Intel غير مدعومة، ويلتقط Linux صوت النظام كله لا تطبيقًا واحدًا.",
          "المثبتات غير موثقة من Apple وغير موقعة لنظام Windows، فيحذّر النظامان عند التشغيل الأول.",
          "بدائل: [Buzz](/ar/power-local-llm/buzz-captions-review) لتفريغ الملفات دون اتصال، أو [TranscriptionSuite](/ar/power-local-llm/transcriptionsuite-review) مع تمييز المتحدثين."
        ]
      },
      overview: {
        id: "what-is",
        title: "ما هو Tomoru؟",
        content: [
          "**Tomoru طبقة ترجمة عائمة للمشاهدة، طوّرها ACAne ونشرها على GitHub.** يستمع إلى كل صوت النظام أو، على macOS وWindows، إلى تطبيق واحد، ويمكن قفل النافذة لتمر النقرات من خلالها.",
          "[المستودع](https://github.com/ACAne0320/Tomoru) برخصة GPL-3.0-or-later، أما الاسم والأيقونات والتميمة فعلامات محفوظة. ويحافظ قاموس المصطلحات على اتساق الأسماء في مسلسل أو لعبة."
        ]
      },
      getIt: {
        id: "get-it",
        title: "كيفية الحصول عليه",
        content: [
          "**نزّل مثبّتاً من الموقع أو GitHub، أو استخدم برنامج التثبيت ذا السطر الواحد.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "macOS",
            "طريقة الحصول": "[تنزيل](https://tomoru.acane.dev/en/) ‎.dmg، ‏macOS 26+ بشريحة Apple"
          },
          {
            "الخيار": "Windows",
            "طريقة الحصول": "مثبّت ‎.exe، ‏Windows 10/11، x64 أو arm64"
          },
          {
            "الخيار": "Linux",
            "طريقة الحصول": "تثبيت بسكربت؛ حزمة ‎.deb لا تتحدّث ذاتياً"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[tomoru.acane.dev](https://tomoru.acane.dev/en/)"
          },
          {
            "الخيار": "الشيفرة والإصدارات",
            "طريقة الحصول": "[GitHub](https://github.com/ACAne0320/Tomoru/releases)"
          }
        ],
        note: "التطبيق مجاني. أما خدمة التعرف السحابية أو واجهة الدردشة الخاصة بك فيحاسبك عليها مزودها."
      },
      requirements: {
        id: "requirements",
        title: "المتطلبات",
        content: [
          "**تذكر [صفحة التثبيت](https://tomoru.acane.dev/en/help/install/) هذه الأنظمة:**"
        ],
        items: [
          "macOS 26 أو أحدث على شرائح Apple؛ ولا يدعم أجهزة Intel ولا macOS 15 وما قبله.",
          "Windows 10/11 بمعمارية x64 أو arm64.",
          "Linux x64 من Ubuntu 22.04، وarm64 من 24.04، مع GNOME أو KDE وPipeWire أو PulseAudio.",
          "النماذج المحلية تحتاج ذاكرة أو ذاكرة فيديو خاصة بها."
        ]
      },
      setup: {
        id: "setup",
        title: "طريقة إعداد Tomoru",
        content: [
          "**تتبع الخطوات [صفحة التثبيت](https://tomoru.acane.dev/en/help/install/) و[صفحة النماذج](https://tomoru.acane.dev/en/help/offline/).**"
        ],
        numberedItems: [
          "ثبّت بملف ‎.dmg‏ أو ‎.exe‏ أو ‎.deb‏، أو بسكربت من سطر واحد.",
          "إن مُنع التشغيل الأول فاسمح به: «Open Anyway» على macOS و«Run anyway» على Windows.",
          "على macOS اسمح بتسجيل صوت النظام.",
          "في دليل التشغيل الأول اختر لغة الكلام واللغة المستهدفة.",
          "للعمل دون اتصال اختر في الإعدادات › الكلام والترجمة محركات على الجهاز للتعرف والترجمة، واضبط محرك نص الشاشة أيضًا.",
          "شغّل العينة ثم ابدأ الترجمة."
        ]
      },
      features: {
        id: "features",
        title: "أهم الميزات",
        content: [
          "**ما يصفه المطوّر:**"
        ],
        items: [
          "**ترجمة مسبقة:** تظهر مسودة في منتصف الجملة ثم تكتمل.",
          "**كل الصوت أو تطبيق واحد:** يعمل اختيار تطبيق واحد على macOS وWindows.",
          "**نافذة عائمة:** تبقى في المقدمة وتمرر النقرات ولا تظهر في تسجيلات الشاشة.",
          "**نص الشاشة:** اضغط ‎⌥⇧S‏ (Alt+Shift+S) وحدد منطقة لترجمتها.",
          "**قوائم مصطلحات لكل مسلسل أو لعبة** لتوحيد الأسماء.",
          "**وضع الاجتماعات:** لوحة تحتفظ بكل جملة مع ترجمتها."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: [
          "**الأحجام والذاكرة وفق [صفحة النماذج](https://tomoru.acane.dev/en/help/offline/):**"
        ],
        items: [
          "**SenseVoice Small** ‏(228 MB) يتعرف على الكلام بالمعالج المركزي.",
          "**Qwen3-ASR وCohere Transcribe** يحتاجان معالج رسوميات: من 1 إلى 4 GB حسب النموذج.",
          "**Index-Translate 2B** ‏(1.6 GB) و**Hy-MT3 1.8B**: ‏8 GB ذاكرة على Mac أو 4 GB ذاكرة فيديو.",
          "**Index-Translate 9B** ‏(6.0 GB) و**Hy-MT3 7B**: ‏16 GB ذاكرة على Mac أو 8 GB ذاكرة فيديو.",
          "على macOS يستخدم التعرف افتراضيًا Apple Speech الذي يعمل على الجهاز."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة استخدام",
        items: [
          "مشاهدة بث أجنبي أو أنمي دون ترجمة.",
          "ترجمة حوارات ألعاب غير منطوقة أو دردشة باختصار الشاشة.",
          "متابعة مكالمة أو درس في وضع الاجتماعات والرجوع إلى ما قيل.",
          "لملفات الترجمة النهائية يشير المطوّر إلى مشروعه المنفصل OpenBBQ."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**افتراض أن الترجمة محلية من البداية.** فهي سحابية إلى أن تبدّلها.",
          "**نسيان أن لنص الشاشة محركًا خاصًا.** تحقق منه وحده.",
          "**«Tomoru لا يسمع جهازك».** فعّل إذن التسجيل وأعد فتح التطبيق.",
          "**مكالمة Teams صامتة عند التقاط تطبيق واحد.** على Windows التقط كل الصوت على الجهاز نفسه.",
          "**انتظار تحديث حزمة ‎.deb‏.** هذه الحزمة لا تحدّث نفسها."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**وفق [وثيقة الخصوصية](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md) تبقي المحركات المحلية الصوت والنص على حاسوبك، وترسل المحركات السحابية البيانات إلى الخدمة المختارة فقط.** سجل الترجمة معطّل افتراضياً، ويقول الموقع إنه لا توجد قياسات عن بُعد سوى فحص التحديثات وتنزيل النماذج."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "الترخيص",
          "الفرق الأساسي"
        ],
        rows: [
          {
            "التطبيق": "[Buzz](/ar/power-local-llm/buzz-captions-review)",
            "المنصات": "Windows, macOS, Linux",
            "الترخيص": "MIT",
            "الفرق الأساسي": "يفرّغ الملفات ويترجمها دون اتصال عبر Whisper"
          },
          {
            "التطبيق": "[WhisperStream](/ar/power-local-llm/whisperstream-review)",
            "المنصات": "Windows, macOS",
            "الترخيص": "GPL-3.0",
            "الفرق الأساسي": "إملاء وملاحظات اجتماعات بتعرف على الجهاز"
          },
          {
            "التطبيق": "[TranscriptionSuite](/ar/power-local-llm/transcriptionsuite-review)",
            "المنصات": "Windows, macOS, Linux",
            "الترخيص": "GPL-3.0",
            "الفرق الأساسي": "تفريغ حي وتمييز المتحدثين ودفتر صوتي"
          }
        ],
        note: "تؤدي هذه التطبيقات مهامًا قريبة، لا النافذة العائمة نفسها."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "ما اللغات المدعومة؟",
            a: "يذكر الموقع 31 لغة للترجمة، ولكل نموذج تعرف مجموعته: من 5 لغات لـ SenseVoice إلى 30 لـ Qwen3-ASR."
          },
          {
            q: "هل التعرف السحابي مدفوع؟",
            a: "تقول صفحة المساعدة إنه يستخدم مفتاح واجهتك البرمجية، فيحدد المزوّد السعر. وتوصف الترجمة السحابية الافتراضية بأنها مجانية."
          },
          {
            q: "ما الجديد في الإصدار 0.3.3؟",
            a: "وفق [ملاحظات الإصدار](https://github.com/ACAne0320/Tomoru/releases/tag/v0.3.3)، لم يعد الإيقاف المؤقت ثم البدء يُضيّع كلمات أو يقطع ترجمة، وتستخدم المشاهد المحركات التي تختارها فقط."
          },
          {
            q: "هل يُحفظ النص؟",
            a: "السجل معطّل افتراضيًا؛ وإن فعّلته يُحفظ على حاسوبك وفق [وثيقة الخصوصية](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md)."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب Tomoru من يريد ترجمة حية بلغتين للبث أو الألعاب أو المكالمات على جهاز حديث. اختر المحركات المحلية للمحتوى الخاص، وتوقع تحذيرًا عند التشغيل الأول مع المثبت."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع Tomoru](https://tomoru.acane.dev/en/) — الميزات، قُرئ في 1 يناير 2027.",
          "[النماذج المحلية](https://tomoru.acane.dev/en/help/offline/) و[دليل التثبيت](https://tomoru.acane.dev/en/help/install/).",
          "[وثيقة الخصوصية](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md) و[README](https://github.com/ACAne0320/Tomoru).",
          "[الإصدار v0.3.3](https://github.com/ACAne0320/Tomoru/releases/tag/v0.3.3) — بتاريخ 1 يناير 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[Buzz](/ar/power-local-llm/buzz-captions-review) — يفرّغ الملفات ويترجمها دون اتصال عبر Whisper",
          "[WhisperStream](/ar/power-local-llm/whisperstream-review) — إملاء وملاحظات اجتماعات بتعرف على الجهاز",
          "[TranscriptionSuite](/ar/power-local-llm/transcriptionsuite-review) — تفريغ حي وتمييز المتحدثين ودفتر صوتي",
          "[دليل برمجيات LLM المحلية](/ar/directory) — الدليل الكامل لأدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Tomoru 评测：任何声音都能配上双语实时字幕",
    seoTitle: "Tomoru 评测：任何声音都能配上双语实时字幕",
    intro: "Tomoru 是一款免费开源（GPL-3.0）的桌面应用，监听电脑播放的声音，在悬浮窗中实时显示双语字幕，支持 macOS、Windows 和 Linux。本评测介绍安装、本地模型、常见错误和替代方案。",
    metaDescription: "Tomoru 评测：为电脑声音生成双语实时字幕，句子说完前先显示草稿译文。可选本地或云端引擎，并介绍安装步骤、本地模型、系统要求和常见错误。",
    twitterDescription: "Tomoru 评测：直播、游戏和通话的双语实时字幕，提前显示草稿译文，可选本地或云端引擎，并有会议模式。",
    audience: "看外语直播、打游戏或参加会议，需要实时字幕并在意声音和文本去向的用户。",
    readTime: "阅读约6分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Tomoru 评测",
    targetKeywords: [
      "Tomoru 评测",
      "Tomoru 应用",
      "电脑声音实时字幕",
      "本地实时翻译",
      "离线字幕",
      "Tomoru 隐私"
    ],
    current_models_mentioned: [
      "SenseVoice",
      "Qwen3-ASR",
      "Cohere Transcribe",
      "Index-Translate",
      "Hy-MT3"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "CPU"
    ],
    leadAnswerBlock: "**据[官网](https://tomoru.acane.dev/en/)，Tomoru 在说话人讲完之前就显示草稿译文，随后更新为完整译文。** 它为电脑播放的任何声音叠加双语实时字幕；选用本地引擎时，识别和翻译都在自己电脑上完成，默认翻译则走免费云端服务。",
    quickAnswerTop: {
      zh: {
        question: "Tomoru 能离线使用吗？",
        answer: "能：识别和翻译都选择设备端引擎并下载模型后，无需联网即可显示双语实时字幕。翻译默认走云端。",
        bullets: [
          "据开发者称，只录系统声音，不使用麦克风。",
          "Mac 需要 macOS 26 及以上的 Apple 芯片；也支持 Windows 10/11 和 Linux。",
          "安装包尚未经 Apple 公证，也没有 Windows 签名。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装 Tomoru 之前",
        anchor: "before-you-install"
      },
      {
        label: "Tomoru 是什么？",
        anchor: "what-is"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "系统要求",
        anchor: "requirements"
      },
      {
        label: "如何安装 Tomoru",
        anchor: "setup"
      },
      {
        label: "主要功能",
        anchor: "features"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "使用示例",
        anchor: "usage"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "同类与替代方案",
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
        label: "延伸阅读",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Tomoru 给电脑里播放的任何声音叠加翻译字幕。"
          },
          {
            type: "plain-terms",
            text: "打开直播或通话，小窗口会显示对方说了什么以及用你的语言是什么意思。"
          }
        ],
        items: [
          "亮点：据官网，说话人停顿前就出现草稿译文，句子结束后自动换成完整译文。",
          "最新版本：v0.3.3（2027 年 1 月 1 日）。",
          "语音识别：macOS 的 Apple Speech，或可下载的 SenseVoice、Qwen3-ASR、Cohere Transcribe 模型。",
          "翻译：默认云端服务、本地 Index-Translate 或 Hy-MT3 模型，或自备 API。",
          "还能翻译屏幕上的文字，并可标注说话人。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 Tomoru 做过上手实测。功能、隐私和系统要求均为开发者的说法（官网、帮助页和代码仓库，2027 年 1 月 1 日查阅）。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Tomoru 之前",
        content: "**处理私密内容前，请先认真选择引擎。**",
        items: [
          "据[模型页面](https://tomoru.acane.dev/en/help/offline/)，翻译默认使用免费的 Index-Translate 云端；如果文本必须留在本机，请切换引擎。",
          "据[安装页面](https://tomoru.acane.dev/en/help/install/)，不支持 Intel Mac；Linux 上采集的是全部系统声音，而非单个应用。",
          "安装包未经 Apple 公证、没有 Windows 签名，首次启动时 macOS 和 Windows 会弹出警告。",
          "替代方案：离线转写文件可用 [Buzz](/zh/power-local-llm/buzz-captions-review)，需要区分说话人可用 [TranscriptionSuite](/zh/power-local-llm/transcriptionsuite-review)。"
        ]
      },
      overview: {
        id: "what-is",
        title: "Tomoru 是什么？",
        content: [
          "**Tomoru 是为观看场景设计的字幕悬浮层，由开发者 ACAne 在 GitHub 发布。** 它可以监听全部系统声音，macOS 和 Windows 上还可只监听某个应用；字幕窗口可锁定，让鼠标穿透。",
          "[仓库](https://github.com/ACAne0320/Tomoru)采用 GPL-3.0-or-later；名称、图标和看板娘作为商标保留。术语表功能可让番剧或游戏中的专有名词保持一致。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**从官网或 GitHub 下载安装包，或使用一行安装脚本。**"
        ],
        columns: [
          "项目",
          "获取方式"
        ],
        rows: [
          {
            "项目": "macOS",
            "获取方式": "[下载](https://tomoru.acane.dev/) .dmg，macOS 26+，Apple 芯片"
          },
          {
            "项目": "Windows",
            "获取方式": ".exe 安装包，Windows 10/11，x64 或 arm64"
          },
          {
            "项目": "Linux",
            "获取方式": "脚本安装；.deb 包不会自动更新"
          },
          {
            "项目": "官网",
            "获取方式": "[tomoru.acane.dev](https://tomoru.acane.dev/)"
          },
          {
            "项目": "源码与版本",
            "获取方式": "[GitHub](https://github.com/ACAne0320/Tomoru/releases)"
          }
        ],
        note: "应用本身免费。云端识别或自带聊天 API 的费用由相应服务商收取。"
      },
      requirements: {
        id: "requirements",
        title: "系统要求",
        content: [
          "**[安装页面](https://tomoru.acane.dev/en/help/install/)列出的系统：**"
        ],
        items: [
          "Apple 芯片的 macOS 26 及以上；不支持 Intel Mac 和 macOS 15 及更早版本。",
          "Windows 10/11（x64 或 arm64）。",
          "Linux x64 需 Ubuntu 22.04 起，arm64 需 24.04 起，配 GNOME 或 KDE 以及 PipeWire 或 PulseAudio。",
          "本地模型需要相应的内存或显存。"
        ]
      },
      setup: {
        id: "setup",
        title: "如何安装 Tomoru",
        content: [
          "**步骤依据[安装页面](https://tomoru.acane.dev/en/help/install/)和[模型页面](https://tomoru.acane.dev/en/help/offline/)。**"
        ],
        numberedItems: [
          "用 .dmg、.exe、.deb 安装，或用一行安装脚本。",
          "首次启动被拦截时放行：macOS 点“仍要打开”，Windows 点“仍要运行”。",
          "在 macOS 上允许录制系统音频。",
          "在首次引导中选择原文语言和目标语言。",
          "若要离线，在“设置 › 语音与翻译”中为识别和翻译都选设备端引擎，屏幕文字的引擎也要单独设置。",
          "播放示例，然后开始字幕。"
        ]
      },
      features: {
        id: "features",
        title: "主要功能",
        content: [
          "**开发者描述的功能：**"
        ],
        items: [
          "**提前翻译：**句子进行中就出现草稿，随后补全。",
          "**全部声音或单个应用：**单个应用采集支持 macOS 和 Windows。",
          "**悬浮层：**置顶、可鼠标穿透，录屏时自动隐藏。",
          "**屏幕文字：**按 ⌥⇧S（Alt+Shift+S）框选区域即可翻译。",
          "**按作品或游戏建立术语表**，专有名词保持一致。",
          "**会议模式：**用面板保留每一句话及其译文。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: [
          "**据[模型页面](https://tomoru.acane.dev/en/help/offline/)的大小与内存：**"
        ],
        items: [
          "**SenseVoice Small**（228 MB）用 CPU 识别语音。",
          "**Qwen3-ASR 和 Cohere Transcribe** 需要 GPU，按模型需 1 到 4 GB。",
          "**Index-Translate 2B**（1.6 GB）和 **Hy-MT3 1.8B**：Mac 内存 8 GB 或显存 4 GB。",
          "**Index-Translate 9B**（6.0 GB）和 **Hy-MT3 7B**：Mac 内存 16 GB 或显存 8 GB。",
          "macOS 默认用在本机运行的 Apple Speech 做识别。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "观看没有字幕的外语直播或动画。",
          "用屏幕快捷键翻译无配音的游戏台词或聊天。",
          "用会议模式跟进通话或网课，并回看内容。",
          "若需要成品字幕文件，开发者推荐其另一个项目 OpenBBQ。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**以为翻译一开始就是离线的。**切换之前走云端。",
          "**忘记屏幕文字有单独的引擎。**需另行检查。",
          "**提示“听不到 Mac 的声音”。**开启录音权限后重新打开应用。",
          "**单应用采集时 Teams 没声音。**在 Windows 上改为采集同一输出设备的全部系统声音。",
          "**指望 .deb 自动更新。**该安装包不会自动更新。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**据[隐私文档](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md)，使用本地引擎时声音和文本不离开电脑，云端引擎只把数据发给你选择的服务。** 字幕记录默认关闭，官网称除检查更新和下载模型外没有遥测。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "同类与替代方案",
        columns: [
          "应用",
          "平台",
          "许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Buzz](/zh/power-local-llm/buzz-captions-review)",
            "平台": "Windows, macOS, Linux",
            "许可证": "MIT",
            "主要区别": "用 Whisper 离线转写并翻译文件"
          },
          {
            "应用": "[WhisperStream](/zh/power-local-llm/whisperstream-review)",
            "平台": "Windows, macOS",
            "许可证": "GPL-3.0",
            "主要区别": "本地识别的听写与会议记录"
          },
          {
            "应用": "[TranscriptionSuite](/zh/power-local-llm/transcriptionsuite-review)",
            "平台": "Windows, macOS, Linux",
            "许可证": "GPL-3.0",
            "主要区别": "实时转写、说话人区分和音频笔记本"
          }
        ],
        note: "这些应用功能相近，但并非同样的悬浮字幕。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "支持哪些语言？",
            a: "官网称翻译支持 31 种语言。各识别模型的语言范围不同，SenseVoice 为 5 种，Qwen3-ASR 为 30 种。"
          },
          {
            q: "云端识别收费吗？",
            a: "帮助页称云端识别使用你自己的 API 密钥，价格由服务商决定。默认的云端翻译称为免费。"
          },
          {
            q: "0.3.3 版本改了什么？",
            a: "据[发布说明](https://github.com/ACAne0320/Tomoru/releases/tag/v0.3.3)，暂停后重新开始不再丢字或截断译文，场景只使用你选定的引擎。"
          },
          {
            q: "会保存字幕记录吗？",
            a: "字幕记录默认关闭；开启后存在本机，见[隐私文档](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md)。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Tomoru 适合在较新的电脑上为直播、游戏或通话配双语实时字幕的用户。涉及私密内容请选本地引擎；用安装包首次启动时会看到警告。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Tomoru 官网](https://tomoru.acane.dev/en/) — 功能（2027 年 1 月 1 日查阅）。",
          "[离线模型](https://tomoru.acane.dev/en/help/offline/)与[安装指南](https://tomoru.acane.dev/en/help/install/)。",
          "[隐私文档](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md)和 [README](https://github.com/ACAne0320/Tomoru)。",
          "[v0.3.3 发布页](https://github.com/ACAne0320/Tomoru/releases/tag/v0.3.3) — 2027 年 1 月 1 日。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[Buzz](/zh/power-local-llm/buzz-captions-review) — 用 Whisper 离线转写并翻译文件",
          "[WhisperStream](/zh/power-local-llm/whisperstream-review) — 本地识别的听写与会议记录",
          "[TranscriptionSuite](/zh/power-local-llm/transcriptionsuite-review) — 实时转写、说话人区分和音频笔记本",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。"
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Tomoru 리뷰: 모든 소리에 이중 언어 실시간 자막",
    seoTitle: "Tomoru 리뷰: 모든 소리에 이중 언어 실시간 자막",
    intro: "Tomoru는 컴퓨터에서 재생되는 소리를 듣고 떠 있는 창에 이중 언어 자막을 실시간으로 보여 주는 무료 오픈소스(GPL-3.0) 데스크톱 앱으로, macOS, Windows, Linux를 지원합니다. 이 리뷰는 설치, 로컬 모델, 흔한 실수, 대안을 다룹니다.",
    metaDescription: "Tomoru 리뷰: 컴퓨터 소리에 이중 언어 실시간 자막을 달고 문장이 끝나기 전 초벌 번역을 보여 줍니다. 로컬·클라우드 엔진, 설치 방법과 요구 사양.",
    twitterDescription: "Tomoru 리뷰: 방송, 게임, 통화에 이중 언어 실시간 자막. 초벌 번역, 로컬 또는 클라우드 엔진, 회의 모드.",
    audience: "외국어 방송을 보거나 게임·회의를 하며 실시간 자막이 필요하고 음성과 텍스트의 행선지를 알고 싶은 사용자.",
    readTime: "6분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Tomoru 리뷰",
    targetKeywords: [
      "Tomoru 리뷰",
      "Tomoru 앱",
      "컴퓨터 소리 실시간 자막",
      "로컬 실시간 번역",
      "오프라인 자막",
      "Tomoru 개인정보"
    ],
    current_models_mentioned: [
      "SenseVoice",
      "Qwen3-ASR",
      "Cohere Transcribe",
      "Index-Translate",
      "Hy-MT3"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "CPU"
    ],
    leadAnswerBlock: "**[공식 사이트](https://tomoru.acane.dev/en/)에 따르면 Tomoru는 말이 끝나기 전에 초벌 번역을 먼저 보여 주고, 이어서 전체 번역으로 바꿉니다.** 컴퓨터에서 재생되는 모든 소리에 이중 언어 실시간 자막을 얹으며, 로컬 엔진을 고르면 인식과 번역이 내 컴퓨터에서 이뤄지고 기본 번역은 무료 클라우드 서비스를 씁니다.",
    quickAnswerTop: {
      ko: {
        question: "Tomoru는 오프라인으로 작동하나요?",
        answer: "네. 인식과 번역 모두 기기 내 엔진을 선택하고 모델을 내려받으면 연결 없이 이중 언어 실시간 자막이 작동합니다. 번역 기본값은 클라우드입니다.",
        bullets: [
          "개발자에 따르면 마이크가 아닌 시스템 소리만 받습니다.",
          "Mac은 macOS 26 이상의 Apple 실리콘이 필요하며 Windows 10/11과 Linux도 지원합니다.",
          "설치 파일은 아직 Apple 공증이나 Windows 서명이 없습니다."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "Tomoru 설치 전 확인",
        anchor: "before-you-install"
      },
      {
        label: "Tomoru란?",
        anchor: "what-is"
      },
      {
        label: "다운로드",
        anchor: "get-it"
      },
      {
        label: "요구 사양",
        anchor: "requirements"
      },
      {
        label: "Tomoru 설치 방법",
        anchor: "setup"
      },
      {
        label: "주요 기능",
        anchor: "features"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "사용 예",
        anchor: "usage"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "경쟁 제품과 대안",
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
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Tomoru는 컴퓨터에서 나는 모든 소리에 번역 자막을 얹어 줍니다."
          },
          {
            type: "plain-terms",
            text: "방송이나 통화를 켜면 작은 창에 말한 내용과 내 언어로의 뜻이 나옵니다."
          }
        ],
        items: [
          "돋보이는 점: 사이트에 따르면 말이 멈추기 전에 초벌 번역이 나타나고, 문장이 끝나면 전체 번역으로 바뀝니다.",
          "최신 버전: v0.3.3(2027년 1월 1일).",
          "음성 인식: macOS의 Apple Speech 또는 내려받는 SenseVoice, Qwen3-ASR, Cohere Transcribe 모델.",
          "번역: 기본 클라우드 서비스, 로컬 Index-Translate·Hy-MT3 모델 또는 직접 쓰는 API.",
          "화면의 글자 번역과 화자 표시도 지원합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 Tomoru를 직접 테스트하지 않았습니다. 기능, 개인정보, 요구 사양은 개발자의 사이트, 도움말, 저장소(2027년 1월 1일 확인)에 따른 것입니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Tomoru 설치 전 확인",
        content: "**사적인 내용에 쓰기 전에 엔진을 신중히 고르세요.**",
        items: [
          "[모델 페이지](https://tomoru.acane.dev/en/help/offline/)에 따르면 번역 기본값은 무료 Index-Translate 클라우드입니다. 텍스트가 밖으로 나가면 안 된다면 엔진을 바꾸십시오.",
          "[설치 페이지](https://tomoru.acane.dev/en/help/install/)에 따르면 Intel Mac은 지원하지 않으며 Linux는 앱 하나가 아닌 시스템 전체 소리를 받습니다.",
          "설치 파일에 Apple 공증과 Windows 서명이 없어 첫 실행 때 macOS와 Windows가 경고합니다.",
          "대안: 파일의 오프라인 받아쓰기는 [Buzz](/ko/power-local-llm/buzz-captions-review), 화자 분리가 필요하면 [TranscriptionSuite](/ko/power-local-llm/transcriptionsuite-review)."
        ]
      },
      overview: {
        id: "what-is",
        title: "Tomoru란?",
        content: [
          "**Tomoru는 시청용 자막 오버레이로, 개발자 ACAne가 GitHub에 공개했습니다.** 시스템 소리 전체 또는 macOS·Windows에서는 앱 하나를 듣고, 창을 잠가 클릭이 통과하게 할 수 있습니다.",
          "[저장소](https://github.com/ACAne0320/Tomoru)는 GPL-3.0-or-later이며 이름, 아이콘, 마스코트는 상표로 보호됩니다. 용어집 기능으로 작품이나 게임의 고유명사를 통일할 수 있습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "다운로드",
        content: [
          "**사이트나 GitHub에서 설치 파일을 받거나 한 줄 설치 스크립트를 사용합니다.**"
        ],
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
          {
            "항목": "macOS",
            "받는 방법": "[다운로드](https://tomoru.acane.dev/ko/) .dmg, macOS 26 이상, Apple 실리콘"
          },
          {
            "항목": "Windows",
            "받는 방법": ".exe 설치 파일, Windows 10/11, x64 또는 arm64"
          },
          {
            "항목": "Linux",
            "받는 방법": "스크립트 설치; .deb는 자동 업데이트 없음"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[tomoru.acane.dev](https://tomoru.acane.dev/ko/)"
          },
          {
            "항목": "소스와 릴리스",
            "받는 방법": "[GitHub](https://github.com/ACAne0320/Tomoru/releases)"
          }
        ],
        note: "앱은 무료입니다. 클라우드 인식이나 내 채팅 API 요금은 해당 제공업체가 청구합니다."
      },
      requirements: {
        id: "requirements",
        title: "요구 사양",
        content: [
          "**[설치 페이지](https://tomoru.acane.dev/en/help/install/)가 밝힌 시스템:**"
        ],
        items: [
          "Apple 실리콘의 macOS 26 이상. Intel Mac과 macOS 15 이하는 지원하지 않습니다.",
          "Windows 10/11(x64 또는 arm64).",
          "Linux x64는 Ubuntu 22.04 이상, arm64는 24.04 이상이며 GNOME 또는 KDE, PipeWire 또는 PulseAudio.",
          "로컬 모델에는 그에 맞는 메모리나 VRAM이 필요합니다."
        ]
      },
      setup: {
        id: "setup",
        title: "Tomoru 설치 방법",
        content: [
          "**단계는 [설치 페이지](https://tomoru.acane.dev/en/help/install/)와 [모델 페이지](https://tomoru.acane.dev/en/help/offline/)를 따릅니다.**"
        ],
        numberedItems: [
          ".dmg, .exe, .deb 파일이나 한 줄 설치 스크립트로 설치합니다.",
          "첫 실행이 차단되면 허용합니다(macOS “그래도 열기”, Windows “실행”).",
          "macOS에서는 시스템 오디오 녹음을 허용합니다.",
          "첫 실행 안내에서 원문 언어와 번역 언어를 고릅니다.",
          "오프라인으로 쓰려면 설정 › 음성 및 번역에서 인식과 번역 모두 기기 내 엔진을 고르고 화면 글자용 엔진도 설정합니다.",
          "샘플을 재생한 뒤 자막을 시작합니다."
        ]
      },
      features: {
        id: "features",
        title: "주요 기능",
        content: [
          "**개발자가 설명하는 기능:**"
        ],
        items: [
          "**미리 번역:** 문장 중간에 초벌이 나오고 이어서 완성됩니다.",
          "**전체 소리 또는 앱 하나:** 앱 하나 지정은 macOS와 Windows에서 됩니다.",
          "**오버레이:** 항상 위에 표시되고 클릭을 통과시키며 화면 녹화에는 보이지 않습니다.",
          "**화면 글자:** ⌥⇧S(Alt+Shift+S)를 누르고 영역을 선택해 번역합니다.",
          "**작품·게임별 용어집**으로 이름을 통일합니다.",
          "**회의 모드:** 모든 문장과 번역을 남기는 패널입니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: [
          "**[모델 페이지](https://tomoru.acane.dev/en/help/offline/) 기준 크기와 메모리:**"
        ],
        items: [
          "**SenseVoice Small**(228MB)은 CPU로 음성을 인식합니다.",
          "**Qwen3-ASR과 Cohere Transcribe**는 GPU가 필요하며 모델에 따라 1~4GB입니다.",
          "**Index-Translate 2B**(1.6GB)와 **Hy-MT3 1.8B**: Mac 메모리 8GB 또는 VRAM 4GB.",
          "**Index-Translate 9B**(6.0GB)와 **Hy-MT3 7B**: Mac 메모리 16GB 또는 VRAM 8GB.",
          "macOS의 인식 기본값은 Mac에서 실행되는 Apple Speech입니다."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예",
        items: [
          "자막 없는 해외 방송이나 애니메이션 보기.",
          "음성 없는 게임 대사나 채팅을 화면 단축키로 번역하기.",
          "통화나 온라인 수업을 회의 모드로 따라가며 되돌아보기.",
          "완성된 자막 파일이 필요하면 개발자는 별도 프로젝트 OpenBBQ를 안내합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**번역이 처음부터 오프라인이라고 생각하기.** 바꾸기 전까지는 클라우드입니다.",
          "**화면 글자 엔진이 따로 있다는 점 잊기.** 별도로 확인합니다.",
          "**“Mac 소리를 들을 수 없음” 표시.** 녹음 권한을 켜고 앱을 다시 엽니다.",
          "**앱 하나만 받을 때 Teams가 무음.** Windows에서는 같은 장치의 전체 시스템 소리를 받습니다.",
          "**.deb의 자동 업데이트 기대.** 이 패키지는 스스로 업데이트하지 않습니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**[개인정보 문서](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md)에 따르면 로컬 엔진은 음성과 텍스트를 컴퓨터에 두고, 클라우드 엔진은 선택한 서비스에만 보냅니다.** 자막 기록은 기본적으로 꺼져 있고, 사이트는 업데이트 확인과 모델 다운로드 외의 원격 측정이 없다고 밝힙니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 제품과 대안",
        columns: [
          "앱",
          "플랫폼",
          "라이선스",
          "핵심 차이"
        ],
        rows: [
          {
            "앱": "[Buzz](/ko/power-local-llm/buzz-captions-review)",
            "플랫폼": "Windows, macOS, Linux",
            "라이선스": "MIT",
            "핵심 차이": "Whisper로 파일을 오프라인 받아쓰기·번역"
          },
          {
            "앱": "[WhisperStream](/ko/power-local-llm/whisperstream-review)",
            "플랫폼": "Windows, macOS",
            "라이선스": "GPL-3.0",
            "핵심 차이": "기기 내 인식 받아쓰기와 회의 메모"
          },
          {
            "앱": "[TranscriptionSuite](/ko/power-local-llm/transcriptionsuite-review)",
            "플랫폼": "Windows, macOS, Linux",
            "라이선스": "GPL-3.0",
            "핵심 차이": "실시간 받아쓰기, 화자 분리, 오디오 노트"
          }
        ],
        note: "이 앱들은 비슷한 일을 하지만 같은 떠 있는 자막은 아닙니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "어떤 언어를 지원하나요?",
            a: "사이트에 따르면 번역은 31개 언어입니다. 인식 모델마다 범위가 달라 SenseVoice는 5개, Qwen3-ASR은 30개입니다."
          },
          {
            q: "클라우드 인식은 유료인가요?",
            a: "도움말에 따르면 클라우드 인식은 내 API 키를 쓰므로 가격은 제공사가 정합니다. 기본 클라우드 번역은 무료라고 합니다."
          },
          {
            q: "0.3.3 버전에서 바뀐 점은?",
            a: "[릴리스 노트](https://github.com/ACAne0320/Tomoru/releases/tag/v0.3.3)에 따르면 일시정지 후 다시 시작해도 단어가 빠지거나 번역이 끊기지 않으며, 장면은 선택한 엔진만 사용합니다."
          },
          {
            q: "자막 기록이 저장되나요?",
            a: "기록은 기본적으로 꺼져 있고, 켜면 [개인정보 문서](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md)에 따라 내 컴퓨터에 저장됩니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Tomoru는 비교적 최신 컴퓨터에서 방송, 게임, 통화에 이중 언어 실시간 자막을 원하는 사용자에게 맞습니다. 비공개 자료에는 로컬 엔진을 고르고, 설치 파일의 첫 실행 경고를 예상하십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Tomoru 웹사이트](https://tomoru.acane.dev/en/) — 기능, 2027년 1월 1일 확인.",
          "[로컬 모델](https://tomoru.acane.dev/en/help/offline/)과 [설치 안내](https://tomoru.acane.dev/en/help/install/).",
          "[개인정보 문서](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md)와 [README](https://github.com/ACAne0320/Tomoru).",
          "[v0.3.3 릴리스](https://github.com/ACAne0320/Tomoru/releases/tag/v0.3.3) — 2027년 1월 1일."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Buzz](/ko/power-local-llm/buzz-captions-review) — Whisper로 파일을 오프라인 받아쓰기·번역",
          "[WhisperStream](/ko/power-local-llm/whisperstream-review) — 기기 내 인식 받아쓰기와 회의 메모",
          "[TranscriptionSuite](/ko/power-local-llm/transcriptionsuite-review) — 실시간 받아쓰기, 화자 분리, 오디오 노트",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
