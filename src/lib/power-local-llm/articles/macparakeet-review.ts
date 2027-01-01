// MacParakeet Review: free open-source Mac dictation, file transcription and meeting recording with local speech models
// Slug: macparakeet-review
// Facts read 2026-12-22 from the GitHub repository (README, LICENSE, API, releases), macparakeet.com (home, privacy policy, llms.txt). Not hands-on tested, no network capture.
// Stale-project warning is OFF (release 0.8.10 on 2026-10-14, last substantive commit 2026-11-02).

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
    heroImage: "/images/macparakeet-review-hero-en.webp",
    title: "MacParakeet Review: Free Mac Dictation and Meeting Recorder",
    seoTitle: "MacParakeet Review: Free Mac Dictation With Local Models",
    intro: "MacParakeet is a free, open-source Mac app for system-wide dictation, file and URL transcription and meeting recording. Speech recognition runs on the Mac through local models on Apple Silicon. This review covers what it does, the engines, privacy limits and alternatives.",
    metaDescription: "MacParakeet is a free GPL-3.0 Mac app for dictation, file transcription and meeting recording with local speech models on Apple Silicon.",
    twitterDescription: "MacParakeet is a free GPL-3.0 Mac app for dictation, file transcription and meeting recording with local speech models on Apple Silicon.",
    audience: "Mac users with an Apple Silicon chip who want free dictation, file transcription and meeting recording with speech recognition on the Mac, and who want to know what still goes online.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "macparakeet review",
    targetKeywords: [
      "macparakeet review",
      "free mac dictation app",
      "local meeting recorder mac",
      "parakeet speech to text mac",
      "open source transcription mac"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**MacParakeet is a free, open-source Mac app that combines dictation, file and URL transcription and meeting recording, with speech recognition on the Mac.** It runs on Apple Silicon only and uses NVIDIA Parakeet as the default engine. The source is GPL-3.0.",
    quickAnswerTop: {
      en: {
        question: "Does MacParakeet send my audio to the cloud?",
        answer: "No. According to the project, speech recognition runs on the Mac and audio is not sent for transcription. Optional AI features send transcript text to a provider you choose, and anonymous telemetry can be switched off.",
        bullets: [
          "Free, GPL-3.0, no account and no paid tier, according to the project.",
          "Needs macOS 14.2 or later and an Apple Silicon Mac.",
          "Stable release 0.8.10 was published on 14 October 2026."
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
        label: "Get MacParakeet",
        anchor: "get-it"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What It Does",
        anchor: "what-is-macparakeet"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware-requirements"
      },
      {
        label: "Engines and Limits",
        anchor: "engines-and-limits"
      },
      {
        label: "How to Set Up MacParakeet",
        anchor: "setup"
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
        label: "Privacy and Limits",
        anchor: "privacy"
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
            text: "MacParakeet is a free Mac app for dictation, transcription and meeting recording with local speech models."
          },
          {
            type: "plain-terms",
            text: "You press a hotkey and speak to type into any app, drop in audio or paste a link to get a transcript, or record a meeting from system audio and microphone."
          }
        ],
        items: [
          "Default engine is Parakeet; WhisperKit and Cohere Transcribe are optional local engines.",
          "Transcripts export to 8 formats, including SRT, DOCX and PDF.",
          "AI summaries and chat are optional and use your own provider, including local Ollama or LM Studio.",
          "Latest stable release: 0.8.10, published on 14 October 2026.",
          "Apple Silicon only; macOS 14.2 or later."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested MacParakeet. This review rests on the repository, the website and the privacy policy."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get MacParakeet",
        content: [
          "**Download the notarized DMG, install it with Homebrew or build it from the public source.** The first launch downloads the speech model."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[macparakeet.com](https://macparakeet.com)"
          },
          {
            Item: "Mac download (DMG)",
            Link: "[MacParakeet.dmg](https://downloads.macparakeet.com/MacParakeet.dmg)"
          },
          {
            Item: "Homebrew",
            Link: "[Homebrew cask](https://formulae.brew.sh/cask/macparakeet)"
          },
          {
            Item: "Source code",
            Link: "[MacParakeet on GitHub](https://github.com/moona3k/macparakeet)"
          },
          {
            Item: "Release notes",
            Link: "[MacParakeet releases](https://github.com/moona3k/macparakeet/releases)"
          },
          {
            Item: "Privacy policy",
            Link: "[Privacy policy](https://macparakeet.com/privacy)"
          }
        ],
        note: "The project lists about 465 MB for the default Parakeet model plus speaker-detection assets of about 130 MB. WhisperKit needs about 632 MB, and Cohere Transcribe is a separate download that the project recommends only for Macs with 16 GB or more."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "MacParakeet"
        ],
        rows: [
          {
            Attribute: "Version",
            MacParakeet: "0.8.10 (stable)"
          },
          {
            Attribute: "Released",
            MacParakeet: "14 October 2026"
          },
          {
            Attribute: "Last repository work",
            MacParakeet: "2 November 2026"
          },
          {
            Attribute: "Licence",
            MacParakeet: "GPL-3.0"
          },
          {
            Attribute: "Platform",
            MacParakeet: "macOS 14.2+, Apple Silicon only"
          },
          {
            Attribute: "Processing",
            MacParakeet: "Local speech models; AI optional"
          },
          {
            Attribute: "Price",
            MacParakeet: "Free"
          }
        ]
      },
      whatIs: {
        id: "what-is-macparakeet",
        title: "What MacParakeet Does",
        content: [
          "**MacParakeet has three modes: dictation into any app, transcription of files and links, and meeting recording.** Dictation uses a hotkey, with Fn as the default.",
          "File and URL transcription accepts audio and video files and links from sites supported by yt-dlp. Meetings record system audio and microphone together, with a live transcript, notes and calendar reminders.",
          "Optional AI summaries, chat and text transforms use a provider you configure. A command-line tool, macparakeet-cli, is meant for scripts and agents."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware Requirements",
        content: [
          "**You need an Apple Silicon Mac (M1 or newer) with macOS 14.2 or later, per the [README](https://github.com/moona3k/macparakeet#readme).**"
        ],
        items: [
          "The default Parakeet model is about 465 MB, plus about 130 MB of speaker-detection assets.",
          "WhisperKit is about 632 MB.",
          "Cohere Transcribe is a separate download that the project recommends for Macs with 16 GB or more.",
          "No separate graphics card is needed; speech models run on the Mac’s own chip."
        ]
      },
      details: {
        id: "engines-and-limits",
        title: "Engines and Limits",
        content: [
          "**The default engine is Parakeet; other local engines cover other languages.** The project publishes its own benchmark in the repository."
        ],
        columns: [
          "Item",
          "What the project says",
          "Limit"
        ],
        rows: [
          {
            Item: "Parakeet v3 (default)",
            "What the project says": "Fast; English and 25 European languages",
            Limit: "Not for Korean, Japanese or Chinese"
          },
          {
            Item: "WhisperKit",
            "What the project says": "Broader language coverage, including CJK",
            Limit: "Separate model download"
          },
          {
            Item: "Cohere Transcribe",
            "What the project says": "Optional engine for accuracy-critical files",
            Limit: "Batch only; large memory use"
          },
          {
            Item: "Platform",
            "What the project says": "macOS 14.2 or later",
            Limit: "Apple Silicon only"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "How to Set Up MacParakeet",
        content: [
          "**The order follows the [README](https://github.com/moona3k/macparakeet#readme).**"
        ],
        numberedItems: [
          "Download the DMG and drag the app to Applications, or run `brew install --cask macparakeet`.",
          "Start it and let the first launch download the speech model.",
          "Grant microphone and Accessibility permission for dictation; recording system audio also needs Screen Recording permission.",
          "Set your dictation hotkey; Fn is the default.",
          "Optional: add Ollama, LM Studio or a cloud provider under Settings → AI Provider for summaries and chat.",
          "Review the telemetry and Discover switches in Settings."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Dictate anywhere.** Hold the hotkey, speak and the text is pasted into the active app.",
          "**Transcribe a link.** Paste a YouTube or podcast link and export SRT, DOCX or PDF.",
          "**Record a meeting.** Capture system audio and microphone with a live transcript and notes.",
          "**Script it.** `macparakeet-cli transcribe /path/to/audio.mp3` transcribes from the terminal."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Using the default engine for Korean, Japanese or Chinese.** Choose WhisperKit; the project’s benchmark shows Parakeet v3 romanizing these languages.",
          "**Expecting a live preview from Cohere.** It is batch only and gives plain text without timestamps or speaker labels.",
          "**Assuming telemetry off means no network.** The Discover feed and update checks still connect.",
          "**Expecting recordings to stop on their own.** They stop manually unless you enable activity-based auto-stop."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacy and Limits",
        content: [
          "**Core speech recognition stays on the Mac, but updates, telemetry, link downloads and optional AI features use the network.**"
        ],
        items: [
          "The privacy policy says audio is processed on the device and temporary files are deleted afterwards.",
          "Optional AI features send transcript text, never audio, directly to the provider you choose; with Ollama it stays on the device.",
          "The app sends anonymous usage events to the maker's own server; the policy says this can be switched off in Settings.",
          "The app also requests a Discover feed from macparakeet.com at launch by default, even with telemetry off; turning off “Show Discover in the sidebar” stops it, per the [README](https://github.com/moona3k/macparakeet#readme).",
          "Model downloads, update checks and pasted-link downloads need an internet connection."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "MacParakeet vs. Alternatives",
        content: [
          "These dictation tools are also in the directory."
        ],
        columns: [
          "Tool",
          "Pick it when",
          "Price"
        ],
        rows: [
          {
            Tool: "MacParakeet",
            "Pick it when": "You want free open-source dictation plus meeting recording on Apple Silicon",
            Price: "Free"
          },
          {
            Tool: "[VoiceInk](/power-local-llm/voiceink-review)",
            "Pick it when": "You want Mac dictation with a one-time paid app",
            Price: "$25–$49 once"
          },
          {
            Tool: "[Handy](/power-local-llm/handy-review)",
            "Pick it when": "You want free desktop dictation on more than one OS",
            Price: "Free"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is MacParakeet free?",
            a: "Yes. The project states that it is free and open-source under GPL-3.0, with no paid tier, subscription or account."
          },
          {
            q: "Does MacParakeet work on Intel Macs?",
            a: "No. It requires an Apple Silicon Mac (M1 or newer) running macOS 14.2 or later."
          },
          {
            q: "Can MacParakeet record meetings?",
            a: "Yes. It records system audio and microphone together, or either one alone, and shows a live transcript."
          },
          {
            q: "Which languages does it support?",
            a: "The website lists 98 languages. The default Parakeet engine covers English and 25 European languages; Korean, Japanese and Chinese use the WhisperKit engine."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "MacParakeet suits Apple Silicon Mac users who want free, open-source dictation, file transcription and meeting recording with local engines.",
          "The reservations: it does not run on Intel Macs, the default engine does not cover Korean, Japanese or Chinese, and the website names no company or country."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/moona3k/macparakeet) — README, licence and API.",
          "[Releases](https://github.com/moona3k/macparakeet/releases) — version 0.8.10.",
          "[Privacy policy](https://macparakeet.com/privacy) — data handling and telemetry.",
          "[macparakeet.com](https://macparakeet.com) — features and downloads."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Local LLM Voice and Audio Compared](/power-local-llm/local-llm-voice-audio-compared) — speech tools side by side.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    nugget: {
      angle: "dictation, file and URL transcription and meeting recording in one free app with on-device speech recognition",
      fact: "MacParakeet combines system-wide dictation, file/media transcription and meeting recording, with speech recognition on the Mac.",
      sourceUrl: "https://github.com/moona3k/macparakeet#readme",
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
    heroImage: "/images/macparakeet-review-hero-de.webp",
    title: "MacParakeet Review: Gratis-Diktat und Meetings am Mac",
    seoTitle: "MacParakeet Review: Gratis-Diktat und Meetings am Mac",
    intro: "MacParakeet ist eine kostenlose Open-Source-Mac-App für systemweites Diktat, Datei- und URL-Transkription und Meeting-Aufnahme. Die Spracherkennung läuft über lokale Modelle auf Apple Silicon. Die Rezension behandelt Funktionen, Engines, Datenschutzgrenzen und Alternativen.",
    metaDescription: "MacParakeet ist eine kostenlose GPL-3.0-Mac-App für Diktat, Dateitranskription und Meeting-Aufnahme mit lokalen Sprachmodellen auf Apple Silicon.",
    twitterDescription: "MacParakeet ist eine kostenlose GPL-3.0-Mac-App für Diktat, Dateitranskription und Meeting-Aufnahme mit lokalen Sprachmodellen auf Apple Silicon.",
    audience: "Mac-Nutzer mit Apple-Silicon-Chip, die kostenloses Diktat, Dateitranskription und Meeting-Aufnahme mit Spracherkennung auf dem Mac möchten und wissen wollen, was trotzdem online geht.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "macparakeet review",
    targetKeywords: [
      "macparakeet test",
      "kostenlose diktier app mac",
      "lokaler meeting recorder mac",
      "parakeet spracherkennung mac",
      "open source transkription mac"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**MacParakeet ist eine kostenlose Open-Source-Mac-App, die Diktat, Datei- und URL-Transkription und Meeting-Aufnahme verbindet, mit Spracherkennung auf dem Mac.** Sie läuft nur auf Apple Silicon und nutzt NVIDIA Parakeet als Standard-Engine. Der Quellcode steht unter GPL-3.0.",
    quickAnswerTop: {
      de: {
        question: "Sendet MacParakeet meine Audiodaten in die Cloud?",
        answer: "Nein. Laut Projekt läuft die Spracherkennung auf dem Mac, und Audio wird nicht zur Transkription versendet. Optionale KI-Funktionen senden Transkripttext an einen Anbieter Ihrer Wahl, anonyme Telemetrie lässt sich abschalten.",
        bullets: [
          "Kostenlos, GPL-3.0, kein Konto und keine Bezahlstufe, laut Projekt.",
          "Erfordert macOS 14.2 oder neuer und einen Apple-Silicon-Mac.",
          "Die stabile Version 0.8.10 erschien am 14. Oktober 2026."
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
        label: "MacParakeet holen",
        anchor: "get-it"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Was die App kann",
        anchor: "what-is-macparakeet"
      },
      {
        label: "Hardware-Anforderungen",
        anchor: "hardware-requirements"
      },
      {
        label: "Engines und Grenzen",
        anchor: "engines-and-limits"
      },
      {
        label: "MacParakeet einrichten",
        anchor: "setup"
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
        label: "Datenschutz und Grenzen",
        anchor: "privacy"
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
            text: "MacParakeet ist eine kostenlose Mac-App für Diktat, Transkription und Meeting-Aufnahme mit lokalen Sprachmodellen."
          },
          {
            type: "plain-terms",
            text: "Sie drücken ein Tastenkürzel und sprechen, um in jede App zu tippen, ziehen Audio hinein oder fügen einen Link ein, um ein Transkript zu erhalten, oder nehmen ein Meeting aus Systemton und Mikrofon auf."
          }
        ],
        items: [
          "Standard-Engine ist Parakeet; WhisperKit und Cohere Transcribe sind optionale lokale Engines.",
          "Transkripte lassen sich in 8 Formate exportieren, darunter SRT, DOCX und PDF.",
          "KI-Zusammenfassungen und Chat sind optional und nutzen Ihren eigenen Anbieter, auch lokal mit Ollama oder LM Studio.",
          "Aktuelle stabile Version: 0.8.10, veröffentlicht am 14. Oktober 2026.",
          "Nur Apple Silicon; macOS 14.2 oder neuer."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat MacParakeet nicht praktisch getestet. Diese Rezension stützt sich auf Repository, Website und Datenschutzerklärung."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "MacParakeet bekommen",
        content: [
          "**Laden Sie das notarisierte DMG, installieren Sie es mit Homebrew oder bauen Sie es aus dem öffentlichen Quellcode.** Beim ersten Start wird das Sprachmodell geladen."
        ],
        columns: [
          "Angebot",
          "Link"
        ],
        rows: [
          {
            Angebot: "Website",
            Link: "[macparakeet.com](https://macparakeet.com)"
          },
          {
            Angebot: "Mac-Download (DMG)",
            Link: "[MacParakeet.dmg](https://downloads.macparakeet.com/MacParakeet.dmg)"
          },
          {
            Angebot: "Homebrew",
            Link: "[Homebrew cask](https://formulae.brew.sh/cask/macparakeet)"
          },
          {
            Angebot: "Quellcode",
            Link: "[MacParakeet on GitHub](https://github.com/moona3k/macparakeet)"
          },
          {
            Angebot: "Versionshinweise",
            Link: "[MacParakeet releases](https://github.com/moona3k/macparakeet/releases)"
          },
          {
            Angebot: "Datenschutzerklärung",
            Link: "[Privacy policy](https://macparakeet.com/privacy)"
          }
        ],
        note: "Das Projekt nennt etwa 465 MB für das Standardmodell Parakeet plus rund 130 MB für Sprechererkennung. WhisperKit braucht etwa 632 MB, und Cohere Transcribe ist ein eigener Download, den das Projekt nur für Macs mit 16 GB oder mehr empfiehlt."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "MacParakeet"
        ],
        rows: [
          {
            Merkmal: "Version",
            MacParakeet: "0.8.10 (stabil)"
          },
          {
            Merkmal: "Veröffentlicht",
            MacParakeet: "14. Oktober 2026"
          },
          {
            Merkmal: "Letzte Arbeit im Repository",
            MacParakeet: "2. November 2026"
          },
          {
            Merkmal: "Lizenz",
            MacParakeet: "GPL-3.0"
          },
          {
            Merkmal: "Plattform",
            MacParakeet: "macOS 14.2+, nur Apple Silicon"
          },
          {
            Merkmal: "Verarbeitung",
            MacParakeet: "Lokale Sprachmodelle; KI optional"
          },
          {
            Merkmal: "Preis",
            MacParakeet: "Kostenlos"
          }
        ]
      },
      whatIs: {
        id: "what-is-macparakeet",
        title: "Was MacParakeet kann",
        content: [
          "**MacParakeet hat drei Modi: Diktat in jede App, Transkription von Dateien und Links sowie Meeting-Aufnahme.** Das Diktat läuft über ein Tastenkürzel, standardmäßig Fn.",
          "Die Datei- und URL-Transkription nimmt Audio- und Videodateien sowie Links von Seiten an, die yt-dlp unterstützt. Meetings nehmen Systemton und Mikrofon gemeinsam auf, mit Live-Transkript, Notizen und Kalender-Erinnerungen.",
          "Optionale KI-Zusammenfassungen, Chat und Text-Transformationen nutzen einen von Ihnen eingerichteten Anbieter. Das Kommandozeilen-Tool macparakeet-cli ist für Skripte und Agenten gedacht."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware-Anforderungen",
        content: [
          "**Sie brauchen laut [README](https://github.com/moona3k/macparakeet#readme) einen Mac mit Apple Silicon (M1 oder neuer) und macOS 14.2 oder neuer.**"
        ],
        items: [
          "Das Standardmodell Parakeet ist rund 465 MB groß, dazu etwa 130 MB für die Sprechererkennung.",
          "WhisperKit belegt rund 632 MB.",
          "Cohere Transcribe wird separat geladen; das Projekt empfiehlt dafür Macs mit 16 GB oder mehr.",
          "Eine separate Grafikkarte ist nicht nötig; die Sprachmodelle laufen auf dem Chip des Macs."
        ]
      },
      details: {
        id: "engines-and-limits",
        title: "Engines und Grenzen",
        content: [
          "**Standard-Engine ist Parakeet; weitere lokale Engines decken andere Sprachen ab.** Das Projekt veröffentlicht einen eigenen Benchmark im Repository."
        ],
        columns: [
          "Punkt",
          "Laut Projekt",
          "Grenze"
        ],
        rows: [
          {
            Punkt: "Parakeet v3 (Standard)",
            "Laut Projekt": "Schnell; Englisch und 25 europäische Sprachen",
            Grenze: "Nicht für Koreanisch, Japanisch, Chinesisch"
          },
          {
            Punkt: "WhisperKit",
            "Laut Projekt": "Breitere Sprachabdeckung inkl. CJK",
            Grenze: "Eigener Modell-Download"
          },
          {
            Punkt: "Cohere Transcribe",
            "Laut Projekt": "Optional für genauigkeitskritische Dateien",
            Grenze: "Nur Batch; hoher Speicherbedarf"
          },
          {
            Punkt: "Plattform",
            "Laut Projekt": "macOS 14.2 oder neuer",
            Grenze: "Nur Apple Silicon"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "MacParakeet einrichten",
        content: [
          "**Die Reihenfolge folgt dem [README](https://github.com/moona3k/macparakeet#readme).**"
        ],
        numberedItems: [
          "DMG laden und die App nach Programme ziehen oder `brew install --cask macparakeet` ausführen.",
          "Starten und beim ersten Start das Sprachmodell laden lassen.",
          "Mikrofon und Bedienungshilfen für das Diktat erlauben; für Systemaudio auch die Bildschirmaufnahme.",
          "Diktat-Kurzbefehl festlegen; Standard ist Fn.",
          "Optional: unter Settings → AI Provider Ollama, LM Studio oder einen Cloud-Anbieter für Zusammenfassungen und Chat hinzufügen.",
          "Die Schalter für Telemetrie und Discover in den Einstellungen prüfen."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Überall diktieren.** Kurzbefehl halten, sprechen, der Text landet in der aktiven App.",
          "**Link transkribieren.** YouTube- oder Podcast-Link einfügen und als SRT, DOCX oder PDF exportieren.",
          "**Meeting aufnehmen.** Systemaudio und Mikrofon mit Live-Transkript und Notizen aufzeichnen.",
          "**Per Skript.** `macparakeet-cli transcribe /path/to/audio.mp3` transkribiert im Terminal."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Die Standard-Engine für Koreanisch, Japanisch oder Chinesisch nutzen.** WhisperKit wählen; im Benchmark des Projekts gibt Parakeet v3 diese Sprachen romanisiert aus.",
          "**Bei Cohere eine Live-Vorschau erwarten.** Es arbeitet nur im Stapel und liefert reinen Text ohne Zeitstempel und Sprecher.",
          "**Glauben, ohne Telemetrie gebe es keinen Netzverkehr.** Discover-Feed und Update-Prüfung verbinden weiterhin.",
          "**Erwarten, dass Aufnahmen von selbst enden.** Sie enden manuell, sofern der aktivitätsbasierte Auto-Stopp nicht aktiv ist."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenschutz und Grenzen",
        content: [
          "**Die Kern-Spracherkennung bleibt auf dem Mac, aber Updates, Telemetrie, Link-Downloads und optionale KI-Funktionen nutzen das Netz.**"
        ],
        items: [
          "Laut Datenschutzerklärung wird Audio auf dem Gerät verarbeitet und temporäre Dateien werden danach gelöscht.",
          "Optionale KI-Funktionen senden Transkripttext, nie Audio, direkt an den gewählten Anbieter; mit Ollama bleibt er auf dem Gerät.",
          "Die App sendet anonyme Nutzungsereignisse an den Server des Entwicklers; laut Erklärung lässt sich das in den Einstellungen abschalten.",
          "Außerdem ruft die App laut [README](https://github.com/moona3k/macparakeet#readme) beim Start standardmäßig einen Discover-Feed von macparakeet.com ab, auch ohne Telemetrie; das Abschalten von „Show Discover in the sidebar“ beendet das.",
          "Modell-Downloads, Update-Prüfungen und Downloads über eingefügte Links brauchen eine Internetverbindung."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "MacParakeet im Vergleich",
        content: [
          "Diese Diktier-Tools stehen ebenfalls im Verzeichnis."
        ],
        columns: [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        rows: [
          {
            Tool: "MacParakeet",
            "Wählen, wenn": "Sie kostenloses Open-Source-Diktat plus Meeting-Aufnahme auf Apple Silicon möchten",
            Preis: "Kostenlos"
          },
          {
            Tool: "[VoiceInk](/de/power-local-llm/voiceink-review)",
            "Wählen, wenn": "Sie Mac-Diktat als einmalig bezahlte App möchten",
            Preis: "25–49 $ einmalig"
          },
          {
            Tool: "[Handy](/de/power-local-llm/handy-review)",
            "Wählen, wenn": "Sie kostenloses Diktat auf mehr als einem Betriebssystem möchten",
            Preis: "Kostenlos"
          }
        ],
        note: "Preise in Deutschland können abweichen."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist MacParakeet kostenlos?",
            a: "Ja. Laut Projekt ist es kostenlos und Open Source unter GPL-3.0, ohne Bezahlstufe, Abo oder Konto."
          },
          {
            q: "Läuft MacParakeet auf Intel-Macs?",
            a: "Nein. Es braucht einen Apple-Silicon-Mac (M1 oder neuer) mit macOS 14.2 oder neuer."
          },
          {
            q: "Kann MacParakeet Meetings aufnehmen?",
            a: "Ja. Es nimmt Systemton und Mikrofon gemeinsam oder einzeln auf und zeigt ein Live-Transkript."
          },
          {
            q: "Welche Sprachen werden unterstützt?",
            a: "Die Website nennt 98 Sprachen. Die Standard-Engine Parakeet deckt Englisch und 25 europäische Sprachen ab; Koreanisch, Japanisch und Chinesisch laufen über WhisperKit."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "MacParakeet eignet sich für Nutzer von Apple-Silicon-Macs, die kostenloses Open-Source-Diktat, Dateitranskription und Meeting-Aufnahme mit lokalen Engines wollen.",
          "Die Vorbehalte: Es läuft nicht auf Intel-Macs, die Standard-Engine deckt Koreanisch, Japanisch und Chinesisch nicht ab, und die Website nennt weder Firma noch Land."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[GitHub](https://github.com/moona3k/macparakeet) — README, Lizenz und API.",
          "[Releases](https://github.com/moona3k/macparakeet/releases) — Version 0.8.10.",
          "[Privacy policy](https://macparakeet.com/privacy) — Datenverarbeitung und Telemetrie.",
          "[macparakeet.com](https://macparakeet.com) — Funktionen und Downloads."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Lokale LLMs für Sprache und Audio im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared) — Sprach-Tools nebeneinander.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Tools."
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
    heroImage: "/images/macparakeet-review-hero-es.webp",
    title: "Reseña de MacParakeet: dictado y reuniones gratis en Mac",
    seoTitle: "Reseña de MacParakeet: dictado y reuniones gratis en Mac",
    intro: "MacParakeet es una app gratuita y de código abierto para Mac que ofrece dictado en todo el sistema, transcripción de archivos y enlaces, y grabación de reuniones. El reconocimiento de voz se ejecuta en el Mac con modelos locales en Apple Silicon. La reseña cubre funciones, motores, límites de privacidad y alternativas.",
    metaDescription: "MacParakeet es una app gratuita GPL-3.0 para Mac: dictado, transcripción de archivos y grabación de reuniones con modelos de voz locales.",
    twitterDescription: "MacParakeet es una app gratuita GPL-3.0 para Mac: dictado, transcripción de archivos y grabación de reuniones con modelos de voz locales.",
    audience: "Usuarios de Mac con chip Apple Silicon que quieren dictado, transcripción de archivos y grabación de reuniones gratis, con reconocimiento de voz en el Mac, y saber qué sigue usando internet.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "macparakeet review",
    targetKeywords: [
      "reseña macparakeet",
      "app de dictado gratis mac",
      "grabador de reuniones local mac",
      "voz a texto parakeet mac",
      "transcripción código abierto mac"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**MacParakeet es una app gratuita y de código abierto para Mac que reúne dictado, transcripción de archivos y enlaces y grabación de reuniones, con reconocimiento de voz en el Mac.** Solo funciona en Apple Silicon y usa NVIDIA Parakeet como motor por defecto. El código es GPL-3.0.",
    quickAnswerTop: {
      es: {
        question: "¿MacParakeet envía mi audio a la nube?",
        answer: "No. Según el proyecto, el reconocimiento de voz se ejecuta en el Mac y el audio no se envía para transcribir. Las funciones de IA opcionales envían texto transcrito a un proveedor que eliges, y la telemetría anónima se puede desactivar.",
        bullets: [
          "Gratis, GPL-3.0, sin cuenta ni plan de pago, según el proyecto.",
          "Requiere macOS 14.2 o posterior y un Mac con Apple Silicon.",
          "La versión estable 0.8.10 se publicó el 14 de octubre de 2026."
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
        label: "Obtener MacParakeet",
        anchor: "get-it"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace",
        anchor: "what-is-macparakeet"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Motores y límites",
        anchor: "engines-and-limits"
      },
      {
        label: "Cómo configurar MacParakeet",
        anchor: "setup"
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
        label: "Privacidad y límites",
        anchor: "privacy"
      },
      {
        label: "Alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
            text: "MacParakeet es una app gratuita para Mac de dictado, transcripción y grabación de reuniones con modelos de voz locales."
          },
          {
            type: "plain-terms",
            text: "Pulsas un atajo y hablas para escribir en cualquier app, sueltas audio o pegas un enlace para obtener una transcripción, o grabas una reunión con el audio del sistema y el micrófono."
          }
        ],
        items: [
          "El motor por defecto es Parakeet; WhisperKit y Cohere Transcribe son motores locales opcionales.",
          "Las transcripciones se exportan a 8 formatos, incluidos SRT, DOCX y PDF.",
          "Los resúmenes y el chat con IA son opcionales y usan tu propio proveedor, incluso Ollama o LM Studio en local.",
          "Última versión estable: 0.8.10, publicada el 14 de octubre de 2026.",
          "Solo Apple Silicon; macOS 14.2 o posterior."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado MacParakeet de primera mano. Esta reseña se basa en el repositorio, la web y la política de privacidad."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Conseguir MacParakeet",
        content: [
          "**Descarga el DMG notarizado, instálalo con Homebrew o compílalo desde el código público.** En el primer inicio se descarga el modelo de voz."
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Web",
            Enlace: "[macparakeet.com](https://macparakeet.com)"
          },
          {
            Elemento: "Descarga para Mac (DMG)",
            Enlace: "[MacParakeet.dmg](https://downloads.macparakeet.com/MacParakeet.dmg)"
          },
          {
            Elemento: "Homebrew",
            Enlace: "[Homebrew cask](https://formulae.brew.sh/cask/macparakeet)"
          },
          {
            Elemento: "Código fuente",
            Enlace: "[MacParakeet on GitHub](https://github.com/moona3k/macparakeet)"
          },
          {
            Elemento: "Notas de versión",
            Enlace: "[MacParakeet releases](https://github.com/moona3k/macparakeet/releases)"
          },
          {
            Elemento: "Política de privacidad",
            Enlace: "[Privacy policy](https://macparakeet.com/privacy)"
          }
        ],
        note: "El proyecto indica unos 465 MB para el modelo Parakeet por defecto más unos 130 MB de recursos de detección de hablantes. WhisperKit necesita unos 632 MB, y Cohere Transcribe es una descarga aparte que el proyecto recomienda solo para Macs con 16 GB o más."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "MacParakeet"
        ],
        rows: [
          {
            Atributo: "Versión",
            MacParakeet: "0.8.10 (estable)"
          },
          {
            Atributo: "Publicada",
            MacParakeet: "14 de octubre de 2026"
          },
          {
            Atributo: "Último trabajo en el repositorio",
            MacParakeet: "2 de noviembre de 2026"
          },
          {
            Atributo: "Licencia",
            MacParakeet: "GPL-3.0"
          },
          {
            Atributo: "Plataforma",
            MacParakeet: "macOS 14.2+, solo Apple Silicon"
          },
          {
            Atributo: "Procesamiento",
            MacParakeet: "Modelos de voz locales; IA opcional"
          },
          {
            Atributo: "Precio",
            MacParakeet: "Gratis"
          }
        ]
      },
      whatIs: {
        id: "what-is-macparakeet",
        title: "Qué hace MacParakeet",
        content: [
          "**MacParakeet tiene tres modos: dictado en cualquier app, transcripción de archivos y enlaces, y grabación de reuniones.** El dictado usa un atajo de teclado, por defecto Fn.",
          "La transcripción de archivos y URL acepta archivos de audio y vídeo y enlaces de sitios compatibles con yt-dlp. Las reuniones graban el audio del sistema y el micrófono a la vez, con transcripción en vivo, notas y recordatorios del calendario.",
          "Los resúmenes, el chat y las transformaciones de texto con IA, opcionales, usan un proveedor que configuras. La herramienta de línea de comandos macparakeet-cli está pensada para scripts y agentes."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**Necesitas un Mac con Apple Silicon (M1 o posterior) y macOS 14.2 o posterior, según el [README](https://github.com/moona3k/macparakeet#readme).**"
        ],
        items: [
          "El modelo Parakeet por defecto ocupa unos 465 MB, más unos 130 MB para detectar hablantes.",
          "WhisperKit ocupa unos 632 MB.",
          "Cohere Transcribe se descarga aparte; el proyecto lo recomienda para Mac con 16 GB o más.",
          "No hace falta una tarjeta gráfica aparte; los modelos corren en el chip del Mac."
        ]
      },
      details: {
        id: "engines-and-limits",
        title: "Motores y límites",
        content: [
          "**El motor por defecto es Parakeet; otros motores locales cubren otros idiomas.** El proyecto publica su propio benchmark en el repositorio."
        ],
        columns: [
          "Elemento",
          "Según el proyecto",
          "Límite"
        ],
        rows: [
          {
            Elemento: "Parakeet v3 (por defecto)",
            "Según el proyecto": "Rápido; inglés y 25 idiomas europeos",
            "Límite": "No sirve para coreano, japonés ni chino"
          },
          {
            Elemento: "WhisperKit",
            "Según el proyecto": "Más idiomas, incluidos CJK",
            "Límite": "Descarga de modelo aparte"
          },
          {
            Elemento: "Cohere Transcribe",
            "Según el proyecto": "Opcional para archivos que exigen precisión",
            "Límite": "Solo por lotes; mucha memoria"
          },
          {
            Elemento: "Plataforma",
            "Según el proyecto": "macOS 14.2 o posterior",
            "Límite": "Solo Apple Silicon"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Cómo configurar MacParakeet",
        content: [
          "**El orden sigue el [README](https://github.com/moona3k/macparakeet#readme).**"
        ],
        numberedItems: [
          "Descarga el DMG y arrastra la app a Aplicaciones, o ejecuta `brew install --cask macparakeet`.",
          "Ábrela y deja que el primer arranque descargue el modelo de voz.",
          "Permite micrófono y Accesibilidad para dictar; el audio del sistema requiere además grabación de pantalla.",
          "Define el atajo de dictado; por defecto es Fn.",
          "Opcional: añade Ollama, LM Studio o un proveedor en la nube en Settings → AI Provider para resúmenes y chat.",
          "Revisa los interruptores de telemetría y Discover en Ajustes."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Dictar en cualquier sitio.** Mantén el atajo, habla y el texto se pega en la app activa.",
          "**Transcribir un enlace.** Pega un enlace de YouTube o de un podcast y exporta a SRT, DOCX o PDF.",
          "**Grabar una reunión.** Audio del sistema y micrófono con transcripción en vivo y notas.",
          "**Con scripts.** `macparakeet-cli transcribe /path/to/audio.mp3` transcribe desde la terminal."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Usar el motor por defecto para coreano, japonés o chino.** Elige WhisperKit; el benchmark del proyecto muestra que Parakeet v3 romaniza estos idiomas.",
          "**Esperar vista previa en vivo con Cohere.** Solo procesa por lotes y da texto plano sin marcas de tiempo ni hablantes.",
          "**Creer que sin telemetría no hay red.** El feed Discover y las actualizaciones siguen conectando.",
          "**Esperar que las grabaciones paren solas.** Se detienen a mano salvo que actives la parada automática por actividad."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidad y límites",
        content: [
          "**El reconocimiento de voz principal se queda en el Mac, pero las actualizaciones, la telemetría, las descargas de enlaces y las funciones de IA opcionales usan la red.**"
        ],
        items: [
          "La política de privacidad dice que el audio se procesa en el dispositivo y que los archivos temporales se borran después.",
          "Las funciones de IA opcionales envían texto transcrito, nunca audio, directamente al proveedor elegido; con Ollama se queda en el dispositivo.",
          "La app envía eventos de uso anónimos al servidor del desarrollador; según la política, se puede desactivar en Ajustes.",
          "Según el [README](https://github.com/moona3k/macparakeet#readme), la app también pide por defecto al arrancar un feed Discover a macparakeet.com, incluso sin telemetría; desactivar «Show Discover in the sidebar» lo detiene.",
          "Las descargas de modelos, las comprobaciones de actualización y las descargas por enlace necesitan conexión a internet."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "MacParakeet frente a alternativas",
        content: [
          "Estas herramientas de dictado también están en el directorio."
        ],
        columns: [
          "Herramienta",
          "Elígela cuando",
          "Precio"
        ],
        rows: [
          {
            Herramienta: "MacParakeet",
            "Elígela cuando": "Quieres dictado gratis de código abierto y grabación de reuniones en Apple Silicon",
            Precio: "Gratis"
          },
          {
            Herramienta: "[VoiceInk](/es/power-local-llm/voiceink-review)",
            "Elígela cuando": "Quieres dictado en Mac como app de pago único",
            Precio: "25–49 $ único"
          },
          {
            Herramienta: "[Handy](/es/power-local-llm/handy-review)",
            "Elígela cuando": "Quieres dictado gratis en más de un sistema operativo",
            Precio: "Gratis"
          }
        ],
        note: "Los precios en tu país pueden variar."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿MacParakeet es gratis?",
            a: "Sí. El proyecto afirma que es gratis y de código abierto bajo GPL-3.0, sin plan de pago, suscripción ni cuenta."
          },
          {
            q: "¿Funciona MacParakeet en Macs Intel?",
            a: "No. Requiere un Mac con Apple Silicon (M1 o posterior) y macOS 14.2 o posterior."
          },
          {
            q: "¿Puede MacParakeet grabar reuniones?",
            a: "Sí. Graba el audio del sistema y el micrófono juntos o por separado, y muestra una transcripción en vivo."
          },
          {
            q: "¿Qué idiomas admite?",
            a: "La web indica 98 idiomas. El motor por defecto, Parakeet, cubre inglés y 25 idiomas europeos; coreano, japonés y chino usan el motor WhisperKit."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "MacParakeet encaja con usuarios de Macs con Apple Silicon que quieren dictado, transcripción de archivos y grabación de reuniones gratis, de código abierto y con motores locales.",
          "Las reservas: no funciona en Macs Intel, el motor por defecto no cubre coreano, japonés ni chino, y la web no indica empresa ni país."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[GitHub](https://github.com/moona3k/macparakeet) — README, licencia y API.",
          "[Releases](https://github.com/moona3k/macparakeet/releases) — versión 0.8.10.",
          "[Privacy policy](https://macparakeet.com/privacy) — tratamiento de datos y telemetría.",
          "[macparakeet.com](https://macparakeet.com) — funciones y descargas."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[LLM locales de voz y audio: comparativa](/es/power-local-llm/local-llm-voice-audio-compared) — herramientas de voz lado a lado.",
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
    heroImage: "/images/macparakeet-review-hero-fr.webp",
    title: "Avis MacParakeet : dictée et réunions gratuites sur Mac",
    seoTitle: "Avis MacParakeet : dictée et réunions gratuites sur Mac",
    intro: "MacParakeet est une appli Mac gratuite et open source pour la dictée dans tout le système, la transcription de fichiers et de liens et l’enregistrement de réunions. La reconnaissance vocale s’exécute sur le Mac avec des modèles locaux sur Apple Silicon. Cet avis couvre fonctions, moteurs, limites de confidentialité et alternatives.",
    metaDescription: "MacParakeet est une appli Mac gratuite GPL-3.0 : dictée, transcription de fichiers et enregistrement de réunions avec modèles vocaux locaux.",
    twitterDescription: "MacParakeet est une appli Mac gratuite GPL-3.0 : dictée, transcription de fichiers et enregistrement de réunions avec modèles vocaux locaux.",
    audience: "Utilisateurs de Mac à puce Apple Silicon qui veulent une dictée, une transcription de fichiers et un enregistrement de réunions gratuits, avec reconnaissance vocale sur le Mac, et savoir ce qui passe quand même par Internet.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "macparakeet review",
    targetKeywords: [
      "test macparakeet",
      "appli de dictée gratuite mac",
      "enregistreur de réunions local mac",
      "reconnaissance vocale parakeet mac",
      "transcription open source mac"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**MacParakeet est une appli Mac gratuite et open source qui réunit dictée, transcription de fichiers et de liens et enregistrement de réunions, avec reconnaissance vocale sur le Mac.** Elle ne tourne que sur Apple Silicon et utilise NVIDIA Parakeet comme moteur par défaut. Le code est sous GPL-3.0.",
    quickAnswerTop: {
      fr: {
        question: "MacParakeet envoie-t-il mon audio dans le cloud ?",
        answer: "Non. Selon le projet, la reconnaissance vocale s’exécute sur le Mac et l’audio n’est pas envoyé pour la transcription. Les fonctions d’IA optionnelles envoient du texte transcrit à un fournisseur de votre choix, et la télémétrie anonyme peut être désactivée.",
        bullets: [
          "Gratuit, GPL-3.0, sans compte ni offre payante, selon le projet.",
          "Requiert macOS 14.2 ou plus et un Mac Apple Silicon.",
          "La version stable 0.8.10 est parue le 14 octobre 2026."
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
        label: "Obtenir MacParakeet",
        anchor: "get-it"
      },
      {
        label: "En bref",
        anchor: "at-a-glance"
      },
      {
        label: "Ce que fait l’appli",
        anchor: "what-is-macparakeet"
      },
      {
        label: "Configuration matérielle",
        anchor: "hardware-requirements"
      },
      {
        label: "Moteurs et limites",
        anchor: "engines-and-limits"
      },
      {
        label: "Installer MacParakeet",
        anchor: "setup"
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
        label: "Confidentialité et limites",
        anchor: "privacy"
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
        label: "Lectures associées",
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
            text: "MacParakeet est une appli Mac gratuite de dictée, de transcription et d’enregistrement de réunions avec modèles vocaux locaux."
          },
          {
            type: "plain-terms",
            text: "Vous appuyez sur un raccourci et parlez pour saisir dans n’importe quelle appli, vous déposez de l’audio ou collez un lien pour obtenir une transcription, ou vous enregistrez une réunion avec le son du système et le micro."
          }
        ],
        items: [
          "Le moteur par défaut est Parakeet ; WhisperKit et Cohere Transcribe sont des moteurs locaux optionnels.",
          "Les transcriptions s’exportent en 8 formats, dont SRT, DOCX et PDF.",
          "Résumés et chat par IA sont optionnels et utilisent votre propre fournisseur, y compris Ollama ou LM Studio en local.",
          "Dernière version stable : 0.8.10, parue le 14 octobre 2026.",
          "Apple Silicon uniquement ; macOS 14.2 ou plus."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas essayé MacParakeet en main propre. Cet avis s’appuie sur le dépôt, le site et la politique de confidentialité."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir MacParakeet",
        content: [
          "**Téléchargez le DMG notarisé, installez-le avec Homebrew ou compilez-le depuis le code public.** Le modèle vocal est téléchargé au premier lancement."
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[macparakeet.com](https://macparakeet.com)"
          },
          {
            "Élément": "Téléchargement Mac (DMG)",
            Lien: "[MacParakeet.dmg](https://downloads.macparakeet.com/MacParakeet.dmg)"
          },
          {
            "Élément": "Homebrew",
            Lien: "[Homebrew cask](https://formulae.brew.sh/cask/macparakeet)"
          },
          {
            "Élément": "Code source",
            Lien: "[MacParakeet on GitHub](https://github.com/moona3k/macparakeet)"
          },
          {
            "Élément": "Notes de version",
            Lien: "[MacParakeet releases](https://github.com/moona3k/macparakeet/releases)"
          },
          {
            "Élément": "Politique de confidentialité",
            Lien: "[Privacy policy](https://macparakeet.com/privacy)"
          }
        ],
        note: "Le projet indique environ 465 Mo pour le modèle Parakeet par défaut, plus environ 130 Mo pour la détection des locuteurs. WhisperKit demande environ 632 Mo, et Cohere Transcribe est un téléchargement à part que le projet ne conseille que pour les Mac de 16 Go ou plus."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En bref",
        columns: [
          "Critère",
          "MacParakeet"
        ],
        rows: [
          {
            "Critère": "Version",
            MacParakeet: "0.8.10 (stable)"
          },
          {
            "Critère": "Publiée le",
            MacParakeet: "14 octobre 2026"
          },
          {
            "Critère": "Dernier travail dans le dépôt",
            MacParakeet: "2 novembre 2026"
          },
          {
            "Critère": "Licence",
            MacParakeet: "GPL-3.0"
          },
          {
            "Critère": "Plateforme",
            MacParakeet: "macOS 14.2+, Apple Silicon uniquement"
          },
          {
            "Critère": "Traitement",
            MacParakeet: "Modèles vocaux locaux ; IA optionnelle"
          },
          {
            "Critère": "Prix",
            MacParakeet: "Gratuit"
          }
        ]
      },
      whatIs: {
        id: "what-is-macparakeet",
        title: "Ce que fait MacParakeet",
        content: [
          "**MacParakeet a trois modes : dictée dans n’importe quelle appli, transcription de fichiers et de liens, et enregistrement de réunions.** La dictée passe par un raccourci clavier, Fn par défaut.",
          "La transcription de fichiers et d’URL accepte des fichiers audio et vidéo et des liens de sites pris en charge par yt-dlp. Les réunions enregistrent le son du système et le micro ensemble, avec transcription en direct, notes et rappels d’agenda.",
          "Les résumés, le chat et les transformations de texte par IA, optionnels, utilisent un fournisseur que vous configurez. L’outil en ligne de commande macparakeet-cli est conçu pour les scripts et les agents."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Configuration matérielle",
        content: [
          "**Il faut un Mac Apple Silicon (M1 ou plus) sous macOS 14.2 ou plus, selon le [README](https://github.com/moona3k/macparakeet#readme).**"
        ],
        items: [
          "Le modèle Parakeet par défaut pèse environ 465 Mo, plus environ 130 Mo pour la détection des locuteurs.",
          "WhisperKit pèse environ 632 Mo.",
          "Cohere Transcribe se télécharge à part ; le projet le recommande pour les Mac avec 16 Go ou plus.",
          "Aucune carte graphique séparée n’est requise ; les modèles tournent sur la puce du Mac."
        ]
      },
      details: {
        id: "engines-and-limits",
        title: "Moteurs et limites",
        content: [
          "**Le moteur par défaut est Parakeet ; d’autres moteurs locaux couvrent d’autres langues.** Le projet publie son propre benchmark dans le dépôt."
        ],
        columns: [
          "Élément",
          "Selon le projet",
          "Limite"
        ],
        rows: [
          {
            "Élément": "Parakeet v3 (défaut)",
            "Selon le projet": "Rapide ; anglais et 25 langues européennes",
            Limite: "Pas pour coréen, japonais, chinois"
          },
          {
            "Élément": "WhisperKit",
            "Selon le projet": "Couverture de langues plus large, CJK inclus",
            Limite: "Modèle à télécharger à part"
          },
          {
            "Élément": "Cohere Transcribe",
            "Selon le projet": "Optionnel pour fichiers exigeant la précision",
            Limite: "Par lots ; forte mémoire"
          },
          {
            "Élément": "Plateforme",
            "Selon le projet": "macOS 14.2 ou plus",
            Limite: "Apple Silicon uniquement"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Installer MacParakeet",
        content: [
          "**L’ordre suit le [README](https://github.com/moona3k/macparakeet#readme).**"
        ],
        numberedItems: [
          "Téléchargez le DMG et glissez l’appli dans Applications, ou lancez `brew install --cask macparakeet`.",
          "Ouvrez-la et laissez le premier lancement télécharger le modèle vocal.",
          "Autorisez le micro et l’accessibilité pour la dictée ; l’audio système demande aussi l’enregistrement de l’écran.",
          "Réglez le raccourci de dictée ; Fn par défaut.",
          "Facultatif : ajoutez Ollama, LM Studio ou un fournisseur cloud dans Settings → AI Provider pour résumés et discussion.",
          "Vérifiez les réglages de télémétrie et Discover."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Dicter partout.** Maintenez le raccourci, parlez, le texte est collé dans l’appli active.",
          "**Transcrire un lien.** Collez un lien YouTube ou podcast et exportez en SRT, DOCX ou PDF.",
          "**Enregistrer une réunion.** Audio système et micro avec transcription en direct et notes.",
          "**En script.** `macparakeet-cli transcribe /path/to/audio.mp3` transcrit au terminal."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Utiliser le moteur par défaut pour le coréen, le japonais ou le chinois.** Choisissez WhisperKit ; le benchmark du projet montre Parakeet v3 romanisant ces langues.",
          "**Attendre un aperçu en direct avec Cohere.** Il ne fait que du traitement par lot, en texte brut sans horodatage ni locuteurs.",
          "**Croire que couper la télémétrie coupe le réseau.** Le flux Discover et les mises à jour se connectent toujours.",
          "**Croire que les enregistrements s’arrêtent seuls.** L’arrêt est manuel sauf si l’arrêt automatique sur activité est activé."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Confidentialité et limites",
        content: [
          "**La reconnaissance vocale principale reste sur le Mac, mais les mises à jour, la télémétrie, les téléchargements de liens et les fonctions d’IA optionnelles utilisent le réseau.**"
        ],
        items: [
          "La politique de confidentialité indique que l’audio est traité sur l’appareil et que les fichiers temporaires sont ensuite supprimés.",
          "Les fonctions d’IA optionnelles envoient du texte transcrit, jamais de l’audio, directement au fournisseur choisi ; avec Ollama, il reste sur l’appareil.",
          "L’appli envoie des événements d’usage anonymes au serveur du développeur ; selon la politique, cela se désactive dans les réglages.",
          "Selon le [README](https://github.com/moona3k/macparakeet#readme), l’appli demande aussi par défaut au lancement un flux Discover à macparakeet.com, même sans télémétrie ; désactiver « Show Discover in the sidebar » l’arrête.",
          "Les téléchargements de modèles, la recherche de mises à jour et les téléchargements par lien nécessitent une connexion Internet."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "MacParakeet face aux alternatives",
        content: [
          "Ces outils de dictée figurent aussi dans l’annuaire."
        ],
        columns: [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        rows: [
          {
            Outil: "MacParakeet",
            "À choisir si": "Vous voulez une dictée gratuite open source et l’enregistrement de réunions sur Apple Silicon",
            Prix: "Gratuit"
          },
          {
            Outil: "[VoiceInk](/fr/power-local-llm/voiceink-review)",
            "À choisir si": "Vous voulez une dictée Mac en appli payante à prix unique",
            Prix: "25–49 $ une fois"
          },
          {
            Outil: "[Handy](/fr/power-local-llm/handy-review)",
            "À choisir si": "Vous voulez une dictée gratuite sur plusieurs systèmes",
            Prix: "Gratuit"
          }
        ],
        note: "Les prix en France peuvent différer."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "MacParakeet est-il gratuit ?",
            a: "Oui. Le projet indique qu’il est gratuit et open source sous GPL-3.0, sans offre payante, abonnement ni compte."
          },
          {
            q: "MacParakeet fonctionne-t-il sur les Mac Intel ?",
            a: "Non. Il requiert un Mac Apple Silicon (M1 ou plus récent) avec macOS 14.2 ou plus."
          },
          {
            q: "MacParakeet peut-il enregistrer des réunions ?",
            a: "Oui. Il enregistre le son du système et le micro ensemble ou séparément, et affiche une transcription en direct."
          },
          {
            q: "Quelles langues prend-il en charge ?",
            a: "Le site annonce 98 langues. Le moteur par défaut, Parakeet, couvre l’anglais et 25 langues européennes ; le coréen, le japonais et le chinois passent par WhisperKit."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "MacParakeet convient aux utilisateurs de Mac Apple Silicon qui veulent dictée, transcription de fichiers et enregistrement de réunions gratuits, open source et à moteurs locaux.",
          "Les réserves : il ne tourne pas sur les Mac Intel, le moteur par défaut ne couvre pas le coréen, le japonais ni le chinois, et le site ne nomme ni société ni pays."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/moona3k/macparakeet) — README, licence et API.",
          "[Releases](https://github.com/moona3k/macparakeet/releases) — version 0.8.10.",
          "[Privacy policy](https://macparakeet.com/privacy) — traitement des données et télémétrie.",
          "[macparakeet.com](https://macparakeet.com) — fonctions et téléchargements."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[LLM locaux pour la voix et l’audio : comparatif](/fr/power-local-llm/local-llm-voice-audio-compared) — outils vocaux côte à côte.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    heroImage: "/images/macparakeet-review-hero-ja.webp",
    title: "MacParakeetレビュー：無料のMac音声入力と会議録音",
    seoTitle: "MacParakeetレビュー：無料のMac音声入力と会議録音",
    intro: "MacParakeetは、システム全体の音声入力、ファイルとURLの文字起こし、会議の録音ができる無料のオープンソースMacアプリです。音声認識はApple Silicon上のローカルモデルでMac内で動きます。機能、エンジン、プライバシー上の限界、代替ツールを扱います。",
    metaDescription: "MacParakeetは無料のGPL-3.0 Macアプリ。Apple Siliconのローカル音声モデルで音声入力、ファイル文字起こし、会議録音ができます。",
    twitterDescription: "MacParakeetは無料のGPL-3.0 Macアプリ。Apple Siliconのローカル音声モデルで音声入力、ファイル文字起こし、会議録音ができます。",
    audience: "Apple SiliconのMacで、音声認識をMac内で行う無料の音声入力、ファイル文字起こし、会議録音を使いたい方、そして何がそれでも通信するかを知りたい方向けです。",
    readTime: "読了5分",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "macparakeet review",
    targetKeywords: [
      "macparakeet レビュー",
      "無料 音声入力 mac",
      "ローカル 会議録音 mac",
      "parakeet 文字起こし mac",
      "オープンソース 文字起こし mac"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**MacParakeetは、音声入力、ファイル・URLの文字起こし、会議録音をまとめた無料のオープンソースMacアプリで、音声認識はMac内で行います。** Apple Silicon専用で、標準エンジンにはNVIDIA Parakeetを使います。ソースはGPL-3.0です。",
    quickAnswerTop: {
      ja: {
        question: "MacParakeetは音声をクラウドへ送りますか？",
        answer: "いいえ。プロジェクトによれば、音声認識はMac内で動き、文字起こしのために音声が送られることはありません。任意のAI機能は選んだプロバイダーに文字起こしテキストを送り、匿名のテレメトリーはオフにできます。",
        bullets: [
          "プロジェクトによれば無料、GPL-3.0で、アカウントも有料プランもありません。",
          "macOS 14.2以降とApple SiliconのMacが必要です。",
          "安定版0.8.10は2026年10月14日に公開されました。"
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
        label: "MacParakeetの入手",
        anchor: "get-it"
      },
      {
        label: "概要表",
        anchor: "at-a-glance"
      },
      {
        label: "できること",
        anchor: "what-is-macparakeet"
      },
      {
        label: "ハードウェア要件",
        anchor: "hardware-requirements"
      },
      {
        label: "エンジンと限界",
        anchor: "engines-and-limits"
      },
      {
        label: "MacParakeetの設定手順",
        anchor: "setup"
      },
      {
        label: "使い方の例",
        anchor: "usage-examples"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "プライバシーと限界",
        anchor: "privacy"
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
            text: "MacParakeetは、ローカル音声モデルで音声入力、文字起こし、会議録音ができる無料のMacアプリです。"
          },
          {
            type: "plain-terms",
            text: "ホットキーを押して話せば任意のアプリに入力でき、音声ファイルを渡したりリンクを貼れば文字起こしでき、システム音声とマイクで会議も録音できます。"
          }
        ],
        items: [
          "標準エンジンはParakeet。WhisperKitとCohere Transcribeは任意のローカルエンジンです。",
          "文字起こしはSRT、DOCX、PDFなど8形式で書き出せます。",
          "AI要約とチャットは任意で、ローカルのOllamaやLM Studioを含む自分のプロバイダーを使います。",
          "最新の安定版は0.8.10（2026年10月14日公開）です。",
          "Apple Silicon専用、macOS 14.2以降。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはMacParakeetを実機で検証していません。本レビューはリポジトリ、公式サイト、プライバシーポリシーに基づきます。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "MacParakeetを入手する",
        content: [
          "**公証済みDMGをダウンロードするか、Homebrewで入れるか、公開ソースからビルドします。** 初回起動時に音声モデルがダウンロードされます。"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "リンク": "[macparakeet.com](https://macparakeet.com)"
          },
          {
            "項目": "Mac版ダウンロード（DMG）",
            "リンク": "[MacParakeet.dmg](https://downloads.macparakeet.com/MacParakeet.dmg)"
          },
          {
            "項目": "Homebrew",
            "リンク": "[Homebrew cask](https://formulae.brew.sh/cask/macparakeet)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[MacParakeet on GitHub](https://github.com/moona3k/macparakeet)"
          },
          {
            "項目": "リリースノート",
            "リンク": "[MacParakeet releases](https://github.com/moona3k/macparakeet/releases)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[Privacy policy](https://macparakeet.com/privacy)"
          }
        ],
        note: "プロジェクトによれば、標準のParakeetモデルは約465 MB、話者検出用データは約130 MBです。WhisperKitは約632 MBで、Cohere Transcribeは別ダウンロードのうえ16 GB以上のMacでの利用が推奨されています。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要表",
        columns: [
          "項目",
          "MacParakeet"
        ],
        rows: [
          {
            "項目": "バージョン",
            MacParakeet: "0.8.10（安定版）"
          },
          {
            "項目": "公開日",
            MacParakeet: "2026年10月14日"
          },
          {
            "項目": "リポジトリの最終作業",
            MacParakeet: "2026年11月2日"
          },
          {
            "項目": "ライセンス",
            MacParakeet: "GPL-3.0"
          },
          {
            "項目": "対応環境",
            MacParakeet: "macOS 14.2以降、Apple Silicon専用"
          },
          {
            "項目": "処理",
            MacParakeet: "ローカル音声モデル、AIは任意"
          },
          {
            "項目": "価格",
            MacParakeet: "無料"
          }
        ]
      },
      whatIs: {
        id: "what-is-macparakeet",
        title: "MacParakeetでできること",
        content: [
          "**MacParakeetには、任意のアプリへの音声入力、ファイルとリンクの文字起こし、会議録音の3つのモードがあります。** 音声入力はホットキーで、標準はFnです。",
          "ファイル・URLの文字起こしは、音声・動画ファイルと、yt-dlpが対応するサイトのリンクに使えます。会議ではシステム音声とマイクを同時に録音し、ライブ文字起こし、メモ、カレンダー通知が使えます。",
          "任意のAI要約、チャット、テキスト変換は、自分で設定したプロバイダーを使います。コマンドラインツールmacparakeet-cliはスクリプトやエージェント向けです。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "ハードウェア要件",
        content: [
          "**[README](https://github.com/moona3k/macparakeet#readme)によると、Apple Silicon（M1以降）のMacとmacOS 14.2以降が必要です。**"
        ],
        items: [
          "標準のParakeetモデルは約465MB、話者検出用が約130MBです。",
          "WhisperKitは約632MBです。",
          "Cohere Transcribeは別途ダウンロードで、プロジェクトは16GB以上のMacを勧めています。",
          "別のグラフィックボードは不要で、モデルはMacのチップで動きます。"
        ]
      },
      details: {
        id: "engines-and-limits",
        title: "エンジンと限界",
        content: [
          "**標準エンジンはParakeetで、ほかのローカルエンジンが別の言語を補います。**プロジェクトはリポジトリで独自のベンチマークを公開しています。"
        ],
        columns: [
          "項目",
          "プロジェクトの説明",
          "限界"
        ],
        rows: [
          {
            "項目": "Parakeet v3（標準）",
            "プロジェクトの説明": "高速、英語と欧州25言語",
            "限界": "韓国語・日本語・中国語は不可"
          },
          {
            "項目": "WhisperKit",
            "プロジェクトの説明": "CJKを含む幅広い言語",
            "限界": "別途モデルのダウンロード"
          },
          {
            "項目": "Cohere Transcribe",
            "プロジェクトの説明": "精度重視のファイル向けの任意エンジン",
            "限界": "バッチのみ、メモリ消費大"
          },
          {
            "項目": "対応環境",
            "プロジェクトの説明": "macOS 14.2以降",
            "限界": "Apple Silicon専用"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "MacParakeetの設定手順",
        content: [
          "**順序は[README](https://github.com/moona3k/macparakeet#readme)に沿っています。**"
        ],
        numberedItems: [
          "DMGを入手してアプリケーションへドラッグするか、`brew install --cask macparakeet`を実行します。",
          "起動し、初回に音声モデルをダウンロードします。",
          "音声入力にはマイクとアクセシビリティを許可します。システム音声の録音には画面収録の許可も必要です。",
          "音声入力のショートカットを決めます。標準はFnです。",
          "任意：Settings → AI ProviderでOllama、LM Studio、クラウド提供元を追加すると要約とチャットが使えます。",
          "設定でテレメトリーとDiscoverの切り替えを確認します。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使い方の例",
        items: [
          "**どこでも音声入力。** ショートカットを押しながら話すと、使用中のアプリに貼り付けられます。",
          "**リンクを文字起こし。** YouTubeやポッドキャストのリンクを貼り、SRT・DOCX・PDFで書き出します。",
          "**会議を録音。** システム音声とマイクを録り、リアルタイム文字起こしとメモを残します。",
          "**スクリプトで。** `macparakeet-cli transcribe /path/to/audio.mp3`で端末から文字起こしします。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**韓国語・日本語・中国語で標準エンジンを使う。** WhisperKitを選びます。プロジェクトのベンチマークではParakeet v3はこれらをローマ字化しています。",
          "**Cohereにリアルタイム表示を期待する。** 一括処理のみで、タイムスタンプや話者のないプレーンテキストです。",
          "**テレメトリーを切れば通信がないと思う。** Discoverフィードと更新確認は接続します。",
          "**録音が自動で止まると思う。** 操作で止めます。活動検出の自動停止を有効にした場合は別です。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "プライバシーと限界",
        content: [
          "**中核の音声認識はMac内にとどまりますが、アップデート、テレメトリー、リンクのダウンロード、任意のAI機能は通信を使います。**"
        ],
        items: [
          "プライバシーポリシーによると、音声は端末上で処理され、一時ファイルは処理後に削除されます。",
          "任意のAI機能は、音声ではなく文字起こしテキストだけを選んだプロバイダーに直接送ります。Ollamaなら端末内にとどまります。",
          "アプリは匿名の利用イベントを開発者のサーバーに送ります。ポリシーによれば設定でオフにできます。",
          "[README](https://github.com/moona3k/macparakeet#readme)によると、テレメトリーを切っていても、起動時に既定でmacparakeet.comからDiscoverのフィードを取得します。「Show Discover in the sidebar」をオフにすると止まります。",
          "モデルのダウンロード、アップデート確認、貼り付けたリンクのダウンロードにはインターネット接続が必要です。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "MacParakeetと代替ツールの比較",
        content: [
          "ディレクトリには次の音声入力ツールも載っています。"
        ],
        columns: [
          "ツール",
          "向いている場合",
          "価格"
        ],
        rows: [
          {
            "ツール": "MacParakeet",
            "向いている場合": "Apple Siliconで無料のオープンソース音声入力と会議録音が欲しい",
            "価格": "無料"
          },
          {
            "ツール": "[VoiceInk](/ja/power-local-llm/voiceink-review)",
            "向いている場合": "買い切りの有料アプリでMac音声入力をしたい",
            "価格": "25〜49ドル買い切り"
          },
          {
            "ツール": "[Handy](/ja/power-local-llm/handy-review)",
            "向いている場合": "複数OSで使える無料の音声入力が欲しい",
            "価格": "無料"
          }
        ],
        note: "日本での価格は税や輸入コストにより異なる場合があります。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "MacParakeetは無料ですか？",
            a: "はい。プロジェクトによれば無料でGPL-3.0のオープンソースであり、有料プラン、サブスクリプション、アカウントはありません。"
          },
          {
            q: "Intel Macで動きますか？",
            a: "いいえ。macOS 14.2以降のApple SiliconのMac（M1以降）が必要です。"
          },
          {
            q: "会議を録音できますか？",
            a: "はい。システム音声とマイクを同時に、またはどちらか一方を録音でき、ライブ文字起こしを表示します。"
          },
          {
            q: "対応言語は？",
            a: "公式サイトでは98言語とされています。標準のParakeetは英語と欧州25言語に対応し、韓国語・日本語・中国語はWhisperKitエンジンを使います。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: [
          "MacParakeetは、無料のオープンソースで、音声入力、ファイル文字起こし、会議録音をローカルエンジンで行いたいApple Silicon Macユーザーに向いています。",
          "留意点は、Intel Macでは動かないこと、標準エンジンが韓国語・日本語・中国語に対応しないこと、公式サイトに会社名も国も記載がないことです。"
        ]
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[GitHub](https://github.com/moona3k/macparakeet) — README、ライセンス、API。",
          "[Releases](https://github.com/moona3k/macparakeet/releases) — バージョン0.8.10。",
          "[Privacy policy](https://macparakeet.com/privacy) — データの扱いとテレメトリー。",
          "[macparakeet.com](https://macparakeet.com) — 機能とダウンロード。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[ローカルLLMの音声・オーディオ比較](/ja/power-local-llm/local-llm-voice-audio-compared) — 音声ツールの並列比較。",
          "[ローカルAIアプリ ディレクトリ](/ja/directory) — ほかのローカルAIツール。"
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
    heroImage: "/images/macparakeet-review-hero-zh.webp",
    title: "MacParakeet 评测：免费的 Mac 听写与会议录音",
    seoTitle: "MacParakeet 评测：本地模型的免费 Mac 听写",
    intro: "MacParakeet 是免费的开源 Mac 应用，提供系统级听写、文件与链接转写以及会议录音。语音识别通过 Apple 芯片上的本地模型在 Mac 上运行。本文介绍功能、引擎、隐私限制和替代方案。",
    metaDescription: "MacParakeet 是免费的 GPL-3.0 Mac 应用，用 Apple 芯片上的本地语音模型做听写、文件转写和会议录音。",
    twitterDescription: "MacParakeet 是免费的 GPL-3.0 Mac 应用，用 Apple 芯片上的本地语音模型做听写、文件转写和会议录音。",
    audience: "使用 Apple 芯片 Mac、想要在本机做语音识别的免费听写、文件转写和会议录音的用户，以及想知道哪些功能仍会联网的读者。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "macparakeet review",
    targetKeywords: [
      "macparakeet 评测",
      "免费 mac 听写应用",
      "本地会议录音 mac",
      "parakeet 语音转文字 mac",
      "开源转写 mac"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**MacParakeet 是免费的开源 Mac 应用，把听写、文件与链接转写和会议录音合在一起，语音识别在 Mac 上完成。** 它只支持 Apple 芯片，默认引擎为 NVIDIA Parakeet。源码为 GPL-3.0。",
    quickAnswerTop: {
      zh: {
        question: "MacParakeet 会把我的音频发到云端吗？",
        answer: "不会。据项目所述，语音识别在 Mac 上运行，音频不会为转写而发送。可选的 AI 功能会把转写文本发给你选择的服务商，匿名遥测可以关闭。",
        bullets: [
          "据项目所述免费、GPL-3.0，无需账号，没有付费版。",
          "需要 macOS 14.2 或更高版本和 Apple 芯片 Mac。",
          "稳定版 0.8.10 发布于 2026 年 10 月 14 日。"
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
        label: "获取 MacParakeet",
        anchor: "get-it"
      },
      {
        label: "概览",
        anchor: "at-a-glance"
      },
      {
        label: "功能",
        anchor: "what-is-macparakeet"
      },
      {
        label: "硬件要求",
        anchor: "hardware-requirements"
      },
      {
        label: "引擎与限制",
        anchor: "engines-and-limits"
      },
      {
        label: "如何设置 MacParakeet",
        anchor: "setup"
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
        label: "隐私与限制",
        anchor: "privacy"
      },
      {
        label: "同类工具",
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
            text: "MacParakeet 是用本地语音模型做听写、转写和会议录音的免费 Mac 应用。"
          },
          {
            type: "plain-terms",
            text: "按下快捷键说话即可在任意应用输入，拖入音频或粘贴链接即可得到转写，也可用系统音频和麦克风录制会议。"
          }
        ],
        items: [
          "默认引擎为 Parakeet；WhisperKit 和 Cohere Transcribe 是可选的本地引擎。",
          "转写结果可导出为 8 种格式，包括 SRT、DOCX 和 PDF。",
          "AI 摘要和聊天为可选，使用你自己的服务商，也可用本地 Ollama 或 LM Studio。",
          "最新稳定版为 0.8.10，发布于 2026 年 10 月 14 日。",
          "仅限 Apple 芯片；macOS 14.2 或更高版本。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未实际上手测试 MacParakeet。本评测依据代码仓库、官网和隐私政策。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 MacParakeet",
        content: [
          "**可下载经公证的 DMG，用 Homebrew 安装，或从公开源码自行编译。** 首次启动时会下载语音模型。"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
          {
            "项目": "官网",
            "链接": "[macparakeet.com](https://macparakeet.com)"
          },
          {
            "项目": "Mac 下载（DMG）",
            "链接": "[MacParakeet.dmg](https://downloads.macparakeet.com/MacParakeet.dmg)"
          },
          {
            "项目": "Homebrew",
            "链接": "[Homebrew cask](https://formulae.brew.sh/cask/macparakeet)"
          },
          {
            "项目": "源代码",
            "链接": "[MacParakeet on GitHub](https://github.com/moona3k/macparakeet)"
          },
          {
            "项目": "发布说明",
            "链接": "[MacParakeet releases](https://github.com/moona3k/macparakeet/releases)"
          },
          {
            "项目": "隐私政策",
            "链接": "[Privacy policy](https://macparakeet.com/privacy)"
          }
        ],
        note: "项目称默认的 Parakeet 模型约 465 MB，说话人检测资源约 130 MB。WhisperKit 约 632 MB，Cohere Transcribe 需单独下载，项目只建议 16 GB 及以上内存的 Mac 使用。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概览",
        columns: [
          "项目",
          "MacParakeet"
        ],
        rows: [
          {
            "项目": "版本",
            MacParakeet: "0.8.10（稳定版）"
          },
          {
            "项目": "发布日期",
            MacParakeet: "2026 年 10 月 14 日"
          },
          {
            "项目": "仓库最近工作",
            MacParakeet: "2026 年 11 月 2 日"
          },
          {
            "项目": "许可",
            MacParakeet: "GPL-3.0"
          },
          {
            "项目": "平台",
            MacParakeet: "macOS 14.2+，仅限 Apple 芯片"
          },
          {
            "项目": "处理方式",
            MacParakeet: "本地语音模型；AI 可选"
          },
          {
            "项目": "价格",
            MacParakeet: "免费"
          }
        ]
      },
      whatIs: {
        id: "what-is-macparakeet",
        title: "MacParakeet 能做什么",
        content: [
          "**MacParakeet 有三种模式：在任意应用中听写、转写文件和链接、录制会议。** 听写通过快捷键触发，默认是 Fn。",
          "文件和 URL 转写支持音视频文件，以及 yt-dlp 所支持网站的链接。会议模式同时录制系统音频和麦克风，提供实时转写、笔记和日历提醒。",
          "可选的 AI 摘要、聊天和文本转换使用你自己配置的服务商。命令行工具 macparakeet-cli 面向脚本和智能体。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "硬件要求",
        content: [
          "**据 [README](https://github.com/moona3k/macparakeet#readme)，需要 Apple 芯片（M1 或更新）的 Mac 和 macOS 14.2 或更高版本。**"
        ],
        items: [
          "默认 Parakeet 模型约 465 MB，说话人识别资源约 130 MB。",
          "WhisperKit 约 632 MB。",
          "Cohere Transcribe 需单独下载，项目建议用于 16 GB 及以上的 Mac。",
          "无需独立显卡，语音模型在 Mac 自带芯片上运行。"
        ]
      },
      details: {
        id: "engines-and-limits",
        title: "引擎与限制",
        content: [
          "**默认引擎是 Parakeet，其他本地引擎覆盖其他语言。**项目在仓库中发布了自己的基准测试。"
        ],
        columns: [
          "项目",
          "项目所述",
          "限制"
        ],
        rows: [
          {
            "项目": "Parakeet v3（默认）",
            "项目所述": "速度快；英语和 25 种欧洲语言",
            "限制": "不适用于韩语、日语、中文"
          },
          {
            "项目": "WhisperKit",
            "项目所述": "语言覆盖更广，含中日韩",
            "限制": "需单独下载模型"
          },
          {
            "项目": "Cohere Transcribe",
            "项目所述": "可选，用于对精度要求高的文件",
            "限制": "仅批处理；内存占用大"
          },
          {
            "项目": "平台",
            "项目所述": "macOS 14.2 或更高",
            "限制": "仅限 Apple 芯片"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "如何设置 MacParakeet",
        content: [
          "**步骤顺序依照 [README](https://github.com/moona3k/macparakeet#readme)。**"
        ],
        numberedItems: [
          "下载 DMG 并把应用拖入“应用程序”，或运行 `brew install --cask macparakeet`。",
          "启动应用，首次运行时下载语音模型。",
          "听写需授予麦克风和辅助功能权限；录制系统声音还需屏幕录制权限。",
          "设置听写快捷键，默认是 Fn。",
          "可选：在 Settings → AI Provider 中添加 Ollama、LM Studio 或云端服务商，用于摘要和对话。",
          "在设置中检查遥测和 Discover 开关。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**随处听写。**按住快捷键说话，文字会粘贴到当前应用。",
          "**转写链接。**粘贴 YouTube 或播客链接，导出 SRT、DOCX 或 PDF。",
          "**录制会议。**同时录系统声音和麦克风，实时转写并做笔记。",
          "**脚本调用。**`macparakeet-cli transcribe /path/to/audio.mp3` 在终端转写。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**用默认引擎处理韩语、日语或中文。**应选 WhisperKit；项目基准显示 Parakeet v3 会把这些语言写成罗马字母。",
          "**指望 Cohere 提供实时预览。**它只支持批处理，输出纯文本，没有时间戳和说话人标签。",
          "**以为关掉遥测就不联网。**Discover 内容和更新检查仍会联网。",
          "**指望录音自动停止。**需手动停止，除非启用了基于活动的自动停止。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "隐私与限制",
        content: [
          "**核心语音识别留在 Mac 上，但更新、遥测、链接下载和可选的 AI 功能会使用网络。**"
        ],
        items: [
          "隐私政策称音频在设备上处理，临时文件处理后会被删除。",
          "可选的 AI 功能只把转写文本（绝不是音频）直接发给所选服务商；使用 Ollama 时数据留在设备上。",
          "应用会向开发者自己的服务器发送匿名使用事件；据政策所述，可在设置中关闭。",
          "据 [README](https://github.com/moona3k/macparakeet#readme)，即使关闭遥测，应用启动时默认仍会向 macparakeet.com 请求 Discover 内容；关闭 “Show Discover in the sidebar” 即可停止。",
          "模型下载、更新检查和粘贴链接的下载需要联网。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "MacParakeet 与替代方案",
        content: [
          "目录中还收录了这些听写工具。"
        ],
        columns: [
          "工具",
          "适合的情况",
          "价格"
        ],
        rows: [
          {
            "工具": "MacParakeet",
            "适合的情况": "想在 Apple 芯片上用免费开源的听写加会议录音",
            "价格": "免费"
          },
          {
            "工具": "[VoiceInk](/zh/power-local-llm/voiceink-review)",
            "适合的情况": "想要一次性买断的付费 Mac 听写应用",
            "价格": "25–49 美元买断"
          },
          {
            "工具": "[Handy](/zh/power-local-llm/handy-review)",
            "适合的情况": "想要可跨多个系统使用的免费听写",
            "价格": "免费"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "MacParakeet 免费吗？",
            a: "免费。项目称它在 GPL-3.0 下免费开源，没有付费版、订阅或账号。"
          },
          {
            q: "能在 Intel Mac 上运行吗？",
            a: "不能。需要 Apple 芯片 Mac（M1 或更新）和 macOS 14.2 或更高版本。"
          },
          {
            q: "能录制会议吗？",
            a: "可以。它可同时或分别录制系统音频和麦克风，并显示实时转写。"
          },
          {
            q: "支持哪些语言？",
            a: "官网称支持 98 种语言。默认的 Parakeet 引擎覆盖英语和 25 种欧洲语言；韩语、日语和中文使用 WhisperKit 引擎。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "MacParakeet 适合想用本地引擎做免费开源听写、文件转写和会议录音的 Apple 芯片 Mac 用户。",
          "需要留意：不能在 Intel Mac 上运行，默认引擎不覆盖韩语、日语和中文，官网也没有标明公司或国家。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[GitHub](https://github.com/moona3k/macparakeet) — README、许可和 API。",
          "[Releases](https://github.com/moona3k/macparakeet/releases) — 版本 0.8.10。",
          "[Privacy policy](https://macparakeet.com/privacy) — 数据处理与遥测。",
          "[macparakeet.com](https://macparakeet.com) — 功能与下载。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[本地 LLM 语音与音频对比](/zh/power-local-llm/local-llm-voice-audio-compared) — 语音工具并排比较。",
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
    heroImage: "/images/macparakeet-review-hero-pt.webp",
    title: "Análise do MacParakeet: ditado e reuniões grátis no Mac",
    seoTitle: "Análise do MacParakeet: ditado e reuniões grátis no Mac",
    intro: "O MacParakeet é um app gratuito e de código aberto para Mac com ditado em todo o sistema, transcrição de arquivos e links e gravação de reuniões. O reconhecimento de voz roda no Mac com modelos locais em Apple Silicon. A análise cobre recursos, motores, limites de privacidade e alternativas.",
    metaDescription: "O MacParakeet é um app gratuito GPL-3.0 para Mac: ditado, transcrição de arquivos e gravação de reuniões com modelos de voz locais.",
    twitterDescription: "O MacParakeet é um app gratuito GPL-3.0 para Mac: ditado, transcrição de arquivos e gravação de reuniões com modelos de voz locais.",
    audience: "Usuários de Mac com chip Apple Silicon que querem ditado, transcrição de arquivos e gravação de reuniões grátis, com reconhecimento de voz no Mac, e saber o que ainda usa a internet.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "macparakeet review",
    targetKeywords: [
      "análise macparakeet",
      "app de ditado grátis mac",
      "gravador de reuniões local mac",
      "voz para texto parakeet mac",
      "transcrição código aberto mac"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O MacParakeet é um app gratuito e de código aberto para Mac que reúne ditado, transcrição de arquivos e links e gravação de reuniões, com reconhecimento de voz no Mac.** Funciona apenas em Apple Silicon e usa o NVIDIA Parakeet como motor padrão. O código é GPL-3.0.",
    quickAnswerTop: {
      pt: {
        question: "O MacParakeet envia meu áudio para a nuvem?",
        answer: "Não. Segundo o projeto, o reconhecimento de voz roda no Mac e o áudio não é enviado para transcrição. Os recursos de IA opcionais enviam texto transcrito a um provedor que você escolhe, e a telemetria anônima pode ser desligada.",
        bullets: [
          "Grátis, GPL-3.0, sem conta e sem plano pago, segundo o projeto.",
          "Requer macOS 14.2 ou posterior e um Mac com Apple Silicon.",
          "A versão estável 0.8.10 foi publicada em 14 de outubro de 2026."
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
        label: "Obter o MacParakeet",
        anchor: "get-it"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que faz",
        anchor: "what-is-macparakeet"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Motores e limites",
        anchor: "engines-and-limits"
      },
      {
        label: "Como configurar o MacParakeet",
        anchor: "setup"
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
        label: "Privacidade e limites",
        anchor: "privacy"
      },
      {
        label: "Alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        label: "Leituras relacionadas",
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
            text: "O MacParakeet é um app gratuito para Mac de ditado, transcrição e gravação de reuniões com modelos de voz locais."
          },
          {
            type: "plain-terms",
            text: "Você aperta um atalho e fala para digitar em qualquer app, solta um áudio ou cola um link para obter a transcrição, ou grava uma reunião com o áudio do sistema e o microfone."
          }
        ],
        items: [
          "O motor padrão é o Parakeet; WhisperKit e Cohere Transcribe são motores locais opcionais.",
          "As transcrições são exportadas em 8 formatos, incluindo SRT, DOCX e PDF.",
          "Resumos e chat por IA são opcionais e usam seu próprio provedor, inclusive Ollama ou LM Studio locais.",
          "Última versão estável: 0.8.10, publicada em 14 de outubro de 2026.",
          "Somente Apple Silicon; macOS 14.2 ou posterior."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não fez teste prático do MacParakeet. Esta análise se baseia no repositório, no site e na política de privacidade."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obter o MacParakeet",
        content: [
          "**Baixe o DMG notarizado, instale com o Homebrew ou compile a partir do código público.** O modelo de voz é baixado na primeira abertura."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[macparakeet.com](https://macparakeet.com)"
          },
          {
            Item: "Download para Mac (DMG)",
            Link: "[MacParakeet.dmg](https://downloads.macparakeet.com/MacParakeet.dmg)"
          },
          {
            Item: "Homebrew",
            Link: "[Homebrew cask](https://formulae.brew.sh/cask/macparakeet)"
          },
          {
            Item: "Código-fonte",
            Link: "[MacParakeet on GitHub](https://github.com/moona3k/macparakeet)"
          },
          {
            Item: "Notas de versão",
            Link: "[MacParakeet releases](https://github.com/moona3k/macparakeet/releases)"
          },
          {
            Item: "Política de privacidade",
            Link: "[Privacy policy](https://macparakeet.com/privacy)"
          }
        ],
        note: "O projeto informa cerca de 465 MB para o modelo Parakeet padrão, mais cerca de 130 MB de recursos de detecção de falantes. O WhisperKit precisa de cerca de 632 MB, e o Cohere Transcribe é um download à parte que o projeto recomenda só para Macs com 16 GB ou mais."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "MacParakeet"
        ],
        rows: [
          {
            Atributo: "Versão",
            MacParakeet: "0.8.10 (estável)"
          },
          {
            Atributo: "Publicada em",
            MacParakeet: "14 de outubro de 2026"
          },
          {
            Atributo: "Último trabalho no repositório",
            MacParakeet: "2 de novembro de 2026"
          },
          {
            Atributo: "Licença",
            MacParakeet: "GPL-3.0"
          },
          {
            Atributo: "Plataforma",
            MacParakeet: "macOS 14.2+, somente Apple Silicon"
          },
          {
            Atributo: "Processamento",
            MacParakeet: "Modelos de voz locais; IA opcional"
          },
          {
            Atributo: "Preço",
            MacParakeet: "Grátis"
          }
        ]
      },
      whatIs: {
        id: "what-is-macparakeet",
        title: "O que o MacParakeet faz",
        content: [
          "**O MacParakeet tem três modos: ditado em qualquer app, transcrição de arquivos e links e gravação de reuniões.** O ditado usa um atalho de teclado, por padrão Fn.",
          "A transcrição de arquivos e URLs aceita arquivos de áudio e vídeo e links de sites compatíveis com o yt-dlp. As reuniões gravam o áudio do sistema e o microfone juntos, com transcrição ao vivo, notas e lembretes de agenda.",
          "Resumos, chat e transformações de texto por IA, opcionais, usam um provedor que você configura. A ferramenta de linha de comando macparakeet-cli é voltada a scripts e agentes."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**Você precisa de um Mac com Apple Silicon (M1 ou mais novo) e macOS 14.2 ou superior, segundo o [README](https://github.com/moona3k/macparakeet#readme).**"
        ],
        items: [
          "O modelo Parakeet padrão tem cerca de 465 MB, mais cerca de 130 MB para detecção de falantes.",
          "O WhisperKit tem cerca de 632 MB.",
          "O Cohere Transcribe é baixado à parte; o projeto o recomenda para Macs com 16 GB ou mais.",
          "Não é preciso placa de vídeo separada; os modelos rodam no chip do Mac."
        ]
      },
      details: {
        id: "engines-and-limits",
        title: "Motores e limites",
        content: [
          "**O motor padrão é o Parakeet; outros motores locais cobrem outros idiomas.** O projeto publica seu próprio benchmark no repositório."
        ],
        columns: [
          "Item",
          "Segundo o projeto",
          "Limite"
        ],
        rows: [
          {
            Item: "Parakeet v3 (padrão)",
            "Segundo o projeto": "Rápido; inglês e 25 idiomas europeus",
            Limite: "Não serve para coreano, japonês, chinês"
          },
          {
            Item: "WhisperKit",
            "Segundo o projeto": "Mais idiomas, inclusive CJK",
            Limite: "Download de modelo à parte"
          },
          {
            Item: "Cohere Transcribe",
            "Segundo o projeto": "Opcional para arquivos que exigem precisão",
            Limite: "Só em lote; muita memória"
          },
          {
            Item: "Plataforma",
            "Segundo o projeto": "macOS 14.2 ou posterior",
            Limite: "Somente Apple Silicon"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Como configurar o MacParakeet",
        content: [
          "**A ordem segue o [README](https://github.com/moona3k/macparakeet#readme).**"
        ],
        numberedItems: [
          "Baixe o DMG e arraste o app para Aplicativos, ou execute `brew install --cask macparakeet`.",
          "Abra e deixe a primeira execução baixar o modelo de voz.",
          "Libere microfone e Acessibilidade para ditar; o áudio do sistema também exige gravação de tela.",
          "Defina o atalho de ditado; o padrão é Fn.",
          "Opcional: adicione Ollama, LM Studio ou um provedor na nuvem em Settings → AI Provider para resumos e chat.",
          "Confira as chaves de telemetria e Discover nos ajustes."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Ditar em qualquer lugar.** Segure o atalho, fale e o texto é colado no app ativo.",
          "**Transcrever um link.** Cole um link do YouTube ou de podcast e exporte em SRT, DOCX ou PDF.",
          "**Gravar uma reunião.** Áudio do sistema e microfone com transcrição ao vivo e notas.",
          "**Por script.** `macparakeet-cli transcribe /path/to/audio.mp3` transcreve no terminal."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Usar o motor padrão para coreano, japonês ou chinês.** Escolha o WhisperKit; o benchmark do projeto mostra o Parakeet v3 romanizando esses idiomas.",
          "**Esperar prévia ao vivo no Cohere.** Ele só processa em lote e entrega texto puro, sem marcas de tempo nem falantes.",
          "**Achar que sem telemetria não há rede.** O feed Discover e a busca de atualizações continuam conectando.",
          "**Esperar que a gravação pare sozinha.** Ela para manualmente, salvo com a parada automática por atividade."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidade e limites",
        content: [
          "**O reconhecimento de voz principal fica no Mac, mas atualizações, telemetria, downloads por link e recursos de IA opcionais usam a rede.**"
        ],
        items: [
          "A política de privacidade diz que o áudio é processado no dispositivo e que os arquivos temporários são apagados depois.",
          "Os recursos de IA opcionais enviam texto transcrito, nunca áudio, direto ao provedor escolhido; com o Ollama ele fica no dispositivo.",
          "O app envia eventos de uso anônimos ao servidor do desenvolvedor; segundo a política, dá para desligar nos Ajustes.",
          "Segundo o [README](https://github.com/moona3k/macparakeet#readme), o app também pede por padrão ao abrir um feed Discover a macparakeet.com, mesmo sem telemetria; desligar “Show Discover in the sidebar” interrompe isso.",
          "Downloads de modelos, verificações de atualização e downloads por link exigem conexão com a internet."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "MacParakeet vs. alternativas",
        content: [
          "Estas ferramentas de ditado também estão no diretório."
        ],
        columns: [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        rows: [
          {
            Ferramenta: "MacParakeet",
            "Escolha quando": "Você quer ditado grátis de código aberto e gravação de reuniões em Apple Silicon",
            "Preço": "Grátis"
          },
          {
            Ferramenta: "[VoiceInk](/pt/power-local-llm/voiceink-review)",
            "Escolha quando": "Você quer ditado no Mac como app pago de preço único",
            "Preço": "US$ 25–49 único"
          },
          {
            Ferramenta: "[Handy](/pt/power-local-llm/handy-review)",
            "Escolha quando": "Você quer ditado grátis em mais de um sistema",
            "Preço": "Grátis"
          }
        ],
        note: "Os preços no Brasil podem variar."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O MacParakeet é grátis?",
            a: "Sim. O projeto afirma que é gratuito e de código aberto sob GPL-3.0, sem plano pago, assinatura ou conta."
          },
          {
            q: "O MacParakeet funciona em Macs Intel?",
            a: "Não. Exige um Mac com Apple Silicon (M1 ou mais novo) e macOS 14.2 ou posterior."
          },
          {
            q: "O MacParakeet grava reuniões?",
            a: "Sim. Grava o áudio do sistema e o microfone juntos ou separados e mostra uma transcrição ao vivo."
          },
          {
            q: "Quais idiomas suporta?",
            a: "O site lista 98 idiomas. O motor padrão, Parakeet, cobre inglês e 25 idiomas europeus; coreano, japonês e chinês usam o motor WhisperKit."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O MacParakeet serve a usuários de Macs com Apple Silicon que querem ditado, transcrição de arquivos e gravação de reuniões grátis, de código aberto e com motores locais.",
          "As ressalvas: não roda em Macs Intel, o motor padrão não cobre coreano, japonês nem chinês, e o site não informa empresa nem país."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[GitHub](https://github.com/moona3k/macparakeet) — README, licença e API.",
          "[Releases](https://github.com/moona3k/macparakeet/releases) — versão 0.8.10.",
          "[Privacy policy](https://macparakeet.com/privacy) — tratamento de dados e telemetria.",
          "[macparakeet.com](https://macparakeet.com) — recursos e downloads."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[LLMs locais de voz e áudio comparados](/pt/power-local-llm/local-llm-voice-audio-compared) — ferramentas de voz lado a lado.",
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
    heroImage: "/images/macparakeet-review-hero-ar.webp",
    title: "مراجعة MacParakeet: إملاء مجاني ومسجّل اجتماعات لماك",
    seoTitle: "مراجعة MacParakeet: إملاء مجاني على ماك بنماذج محلية",
    intro: "MacParakeet تطبيق ماك مجاني ومفتوح المصدر للإملاء على مستوى النظام وتفريغ الملفات والروابط وتسجيل الاجتماعات. يعمل التعرف على الكلام على الجهاز بنماذج محلية على Apple Silicon. تغطي المراجعة الميزات والمحركات وحدود الخصوصية والبدائل.",
    metaDescription: "MacParakeet تطبيق ماك مجاني بترخيص GPL-3.0 للإملاء وتفريغ الملفات وتسجيل الاجتماعات بنماذج صوتية محلية على Apple Silicon.",
    twitterDescription: "MacParakeet تطبيق ماك مجاني بترخيص GPL-3.0 للإملاء وتفريغ الملفات وتسجيل الاجتماعات بنماذج صوتية محلية على Apple Silicon.",
    audience: "مستخدمو ماك بمعالج Apple Silicon الذين يريدون إملاءً وتفريغ ملفات وتسجيل اجتماعات مجانًا مع تعرف على الكلام على الجهاز، ويريدون معرفة ما يظل متصلًا بالإنترنت.",
    readTime: "قراءة 5 دقائق",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "macparakeet review",
    targetKeywords: [
      "مراجعة macparakeet",
      "تطبيق إملاء مجاني ماك",
      "مسجّل اجتماعات محلي ماك",
      "تحويل الكلام إلى نص parakeet ماك",
      "تفريغ مفتوح المصدر ماك"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**MacParakeet تطبيق ماك مجاني ومفتوح المصدر يجمع الإملاء وتفريغ الملفات والروابط وتسجيل الاجتماعات، مع تعرف على الكلام على الجهاز.** يعمل على Apple Silicon فقط ويستخدم NVIDIA Parakeet محركًا افتراضيًا. الشيفرة بترخيص GPL-3.0.",
    quickAnswerTop: {
      ar: {
        question: "هل يرسل MacParakeet صوتي إلى السحابة؟",
        answer: "لا. بحسب المشروع يعمل التعرف على الكلام على الجهاز ولا يُرسل الصوت للتفريغ. ترسل ميزات الذكاء الاصطناعي الاختيارية نص التفريغ إلى مزوّد تختاره، ويمكن إيقاف القياس عن بُعد المجهول.",
        bullets: [
          "مجاني وبترخيص GPL-3.0 دون حساب أو خطة مدفوعة، بحسب المشروع.",
          "يتطلب macOS 14.2 أو أحدث وجهاز ماك بمعالج Apple Silicon.",
          "نُشر الإصدار المستقر 0.8.10 في 14 أكتوبر 2026."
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
        label: "الحصول على MacParakeet",
        anchor: "get-it"
      },
      {
        label: "نظرة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ما يفعله",
        anchor: "what-is-macparakeet"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware-requirements"
      },
      {
        label: "المحركات والحدود",
        anchor: "engines-and-limits"
      },
      {
        label: "كيفية إعداد MacParakeet",
        anchor: "setup"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "الخصوصية والحدود",
        anchor: "privacy"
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
            text: "MacParakeet تطبيق ماك مجاني للإملاء والتفريغ وتسجيل الاجتماعات بنماذج صوتية محلية."
          },
          {
            type: "plain-terms",
            text: "تضغط اختصارًا وتتكلم للكتابة في أي تطبيق، أو تُسقط ملف صوت أو تلصق رابطًا للحصول على تفريغ، أو تسجّل اجتماعًا بصوت النظام والميكروفون."
          }
        ],
        items: [
          "المحرك الافتراضي Parakeet؛ وWhisperKit وCohere Transcribe محركان محليان اختياريان.",
          "تُصدَّر التفريغات إلى 8 صيغ منها SRT وDOCX وPDF.",
          "الملخصات والدردشة بالذكاء الاصطناعي اختيارية وتستخدم مزوّدك الخاص، بما في ذلك Ollama أو LM Studio محليًا.",
          "أحدث إصدار مستقر: 0.8.10 نُشر في 14 أكتوبر 2026.",
          "Apple Silicon فقط؛ macOS 14.2 أو أحدث."
        ],
        callouts: [
          {
            type: "note",
            text: "لم يختبر PromptQuorum تطبيق MacParakeet عمليًا. تستند المراجعة إلى المستودع والموقع وسياسة الخصوصية."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على MacParakeet",
        content: [
          "**نزّل ملف DMG الموثّق، أو ثبّته عبر Homebrew، أو ابنِه من الشيفرة العامة.** يُنزَّل النموذج الصوتي عند أول تشغيل."
        ],
        columns: [
          "البند",
          "الرابط"
        ],
        rows: [
          {
            "البند": "الموقع",
            "الرابط": "[macparakeet.com](https://macparakeet.com)"
          },
          {
            "البند": "تنزيل ماك (DMG)",
            "الرابط": "[MacParakeet.dmg](https://downloads.macparakeet.com/MacParakeet.dmg)"
          },
          {
            "البند": "Homebrew",
            "الرابط": "[Homebrew cask](https://formulae.brew.sh/cask/macparakeet)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[MacParakeet on GitHub](https://github.com/moona3k/macparakeet)"
          },
          {
            "البند": "ملاحظات الإصدار",
            "الرابط": "[MacParakeet releases](https://github.com/moona3k/macparakeet/releases)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[Privacy policy](https://macparakeet.com/privacy)"
          }
        ],
        note: "يذكر المشروع نحو 465 ميغابايت لنموذج Parakeet الافتراضي إضافةً إلى نحو 130 ميغابايت لموارد تمييز المتحدثين. يحتاج WhisperKit إلى نحو 632 ميغابايت، أما Cohere Transcribe فتنزيل منفصل يوصي به المشروع لأجهزة ماك بذاكرة 16 غيغابايت أو أكثر."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "نظرة سريعة",
        columns: [
          "البند",
          "MacParakeet"
        ],
        rows: [
          {
            "البند": "الإصدار",
            MacParakeet: "0.8.10 (مستقر)"
          },
          {
            "البند": "تاريخ النشر",
            MacParakeet: "14 أكتوبر 2026"
          },
          {
            "البند": "آخر عمل في المستودع",
            MacParakeet: "2 نوفمبر 2026"
          },
          {
            "البند": "الترخيص",
            MacParakeet: "GPL-3.0"
          },
          {
            "البند": "المنصة",
            MacParakeet: "macOS 14.2+، Apple Silicon فقط"
          },
          {
            "البند": "المعالجة",
            MacParakeet: "نماذج صوتية محلية؛ الذكاء الاصطناعي اختياري"
          },
          {
            "البند": "السعر",
            MacParakeet: "مجاني"
          }
        ]
      },
      whatIs: {
        id: "what-is-macparakeet",
        title: "ما يفعله MacParakeet",
        content: [
          "**لدى MacParakeet ثلاثة أوضاع: إملاء في أي تطبيق، وتفريغ الملفات والروابط، وتسجيل الاجتماعات.** يعمل الإملاء باختصار لوحة المفاتيح، وهو Fn افتراضيًا.",
          "يقبل تفريغ الملفات والروابط ملفات الصوت والفيديو وروابط المواقع التي يدعمها yt-dlp. تسجّل الاجتماعات صوت النظام والميكروفون معًا، مع تفريغ مباشر وملاحظات وتذكيرات من التقويم.",
          "تستخدم الملخصات والدردشة وتحويلات النص الاختيارية بالذكاء الاصطناعي مزوّدًا تضبطه بنفسك. أداة سطر الأوامر macparakeet-cli موجهة للنصوص البرمجية والوكلاء."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات العتاد",
        content: [
          "**تحتاج إلى جهاز ماك بمعالج Apple Silicon (M1 أو أحدث) وmacOS 14.2 أو أحدث وفق [README](https://github.com/moona3k/macparakeet#readme).**"
        ],
        items: [
          "حجم نموذج Parakeet الافتراضي نحو 465 MB، إضافة إلى نحو 130 MB لتمييز المتحدثين.",
          "حجم WhisperKit نحو 632 MB.",
          "يُنزَّل Cohere Transcribe منفصلًا، ويوصي به المشروع لأجهزة بذاكرة 16 GB أو أكثر.",
          "لا حاجة إلى بطاقة رسوميات منفصلة؛ تعمل النماذج على شريحة الجهاز."
        ]
      },
      details: {
        id: "engines-and-limits",
        title: "المحركات والحدود",
        content: [
          "**المحرك الافتراضي Parakeet، وتغطي محركات محلية أخرى لغات أخرى.** ينشر المشروع اختبار أداء خاصًا به في المستودع."
        ],
        columns: [
          "البند",
          "بحسب المشروع",
          "الحد"
        ],
        rows: [
          {
            "البند": "Parakeet v3 (افتراضي)",
            "بحسب المشروع": "سريع؛ الإنجليزية و25 لغة أوروبية",
            "الحد": "غير مناسب للكورية واليابانية والصينية"
          },
          {
            "البند": "WhisperKit",
            "بحسب المشروع": "تغطية لغات أوسع تشمل CJK",
            "الحد": "تنزيل نموذج منفصل"
          },
          {
            "البند": "Cohere Transcribe",
            "بحسب المشروع": "اختياري للملفات التي تتطلب دقة",
            "الحد": "دفعات فقط؛ استهلاك ذاكرة كبير"
          },
          {
            "البند": "المنصة",
            "بحسب المشروع": "macOS 14.2 أو أحدث",
            "الحد": "Apple Silicon فقط"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد MacParakeet",
        content: [
          "**يتبع الترتيب [README](https://github.com/moona3k/macparakeet#readme).**"
        ],
        numberedItems: [
          "نزّل ملف DMG واسحب التطبيق إلى التطبيقات، أو شغّل `brew install --cask macparakeet`.",
          "شغّله ودع التشغيل الأول ينزّل نموذج الكلام.",
          "امنح إذني الميكروفون وتسهيلات الاستخدام للإملاء؛ ويتطلب صوت النظام إذن تسجيل الشاشة أيضًا.",
          "حدّد اختصار الإملاء؛ الافتراضي Fn.",
          "اختياري: أضف Ollama أو LM Studio أو مزوّدًا سحابيًا في Settings → AI Provider للملخصات والمحادثة.",
          "راجع مفتاحي القياس عن بُعد وDiscover في الإعدادات."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة الاستخدام",
        items: [
          "**الإملاء في أي مكان.** اضغط مطولًا على الاختصار وتحدث فيُلصق النص في التطبيق النشط.",
          "**تفريغ رابط.** الصق رابط YouTube أو بودكاست وصدّر بصيغة SRT أو DOCX أو PDF.",
          "**تسجيل اجتماع.** صوت النظام والميكروفون مع تفريغ مباشر وملاحظات.",
          "**بالأوامر.** يفرّغ `macparakeet-cli transcribe /path/to/audio.mp3` من الطرفية."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**استخدام المحرك الافتراضي للكورية أو اليابانية أو الصينية.** اختر WhisperKit؛ يُظهر اختبار المشروع أن Parakeet v3 يكتبها بحروف لاتينية.",
          "**توقّع معاينة مباشرة من Cohere.** يعمل على دفعات فقط ويعطي نصًا عاديًا دون طوابع زمنية أو متحدثين.",
          "**الظن بأن إيقاف القياس عن بُعد يقطع الشبكة.** تبقى خلاصة Discover وفحص التحديثات متصلة.",
          "**توقّع توقف التسجيل تلقائيًا.** يتوقف يدويًا إلا إذا فعّلت الإيقاف التلقائي حسب النشاط."
        ]
      },
      privacy: {
        id: "privacy",
        title: "الخصوصية والحدود",
        content: [
          "**يبقى التعرف الأساسي على الكلام على الجهاز، لكن التحديثات والقياس عن بُعد وتنزيل الروابط وميزات الذكاء الاصطناعي الاختيارية تستخدم الشبكة.**"
        ],
        items: [
          "تقول سياسة الخصوصية إن الصوت يُعالَج على الجهاز وإن الملفات المؤقتة تُحذف بعد ذلك.",
          "ترسل ميزات الذكاء الاصطناعي الاختيارية نص التفريغ، لا الصوت أبدًا، مباشرةً إلى المزوّد المختار؛ ومع Ollama يبقى على الجهاز.",
          "يرسل التطبيق أحداث استخدام مجهولة إلى خادم المطوّر؛ وبحسب السياسة يمكن إيقاف ذلك من الإعدادات.",
          "وفق [README](https://github.com/moona3k/macparakeet#readme) يطلب التطبيق افتراضيًا عند التشغيل خلاصة Discover من macparakeet.com حتى مع إيقاف القياس عن بُعد؛ ويوقف ذلك تعطيل «Show Discover in the sidebar».",
          "تتطلب تنزيلات النماذج وفحص التحديثات وتنزيلات الروابط الملصوقة اتصالًا بالإنترنت."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "MacParakeet مقابل البدائل",
        content: [
          "هذه أدوات الإملاء موجودة أيضًا في الدليل."
        ],
        columns: [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        rows: [
          {
            "الأداة": "MacParakeet",
            "اخترها عندما": "تريد إملاءً مجانيًا مفتوح المصدر وتسجيل اجتماعات على Apple Silicon",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[VoiceInk](/ar/power-local-llm/voiceink-review)",
            "اخترها عندما": "تريد إملاءً على ماك بتطبيق مدفوع لمرة واحدة",
            "السعر": "25–49 دولارًا مرة واحدة"
          },
          {
            "الأداة": "[Handy](/ar/power-local-llm/handy-review)",
            "اخترها عندما": "تريد إملاءً مجانيًا على أكثر من نظام تشغيل",
            "السعر": "مجاني"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل MacParakeet مجاني؟",
            a: "نعم. يذكر المشروع أنه مجاني ومفتوح المصدر بترخيص GPL-3.0 دون خطة مدفوعة أو اشتراك أو حساب."
          },
          {
            q: "هل يعمل على أجهزة ماك بمعالج Intel؟",
            a: "لا. يتطلب جهاز ماك بمعالج Apple Silicon (M1 أو أحدث) ونظام macOS 14.2 أو أحدث."
          },
          {
            q: "هل يمكنه تسجيل الاجتماعات؟",
            a: "نعم. يسجّل صوت النظام والميكروفون معًا أو كلًّا على حدة ويعرض تفريغًا مباشرًا."
          },
          {
            q: "ما اللغات المدعومة؟",
            a: "يذكر الموقع 98 لغة. يغطي المحرك الافتراضي Parakeet الإنجليزية و25 لغة أوروبية؛ وتعمل الكورية واليابانية والصينية عبر محرك WhisperKit."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يناسب MacParakeet مستخدمي ماك بمعالج Apple Silicon الذين يريدون إملاءً وتفريغ ملفات وتسجيل اجتماعات مجانًا ومفتوح المصدر بمحركات محلية.",
          "التحفظات: لا يعمل على أجهزة Intel، ولا يغطي المحرك الافتراضي الكورية واليابانية والصينية، ولا يذكر الموقع شركة ولا بلدًا."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[GitHub](https://github.com/moona3k/macparakeet) — README والترخيص وAPI.",
          "[Releases](https://github.com/moona3k/macparakeet/releases) — الإصدار 0.8.10.",
          "[Privacy policy](https://macparakeet.com/privacy) — معالجة البيانات والقياس عن بُعد.",
          "[macparakeet.com](https://macparakeet.com) — الميزات والتنزيلات."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مقارنة نماذج LLM المحلية للصوت](/ar/power-local-llm/local-llm-voice-audio-compared) — أدوات الصوت جنبًا إلى جنب.",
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
    heroImage: "/images/macparakeet-review-hero-ko.webp",
    title: "MacParakeet 리뷰: 무료 Mac 받아쓰기와 회의 녹음기",
    seoTitle: "MacParakeet 리뷰: 로컬 모델 기반 무료 Mac 받아쓰기",
    intro: "MacParakeet는 시스템 전체 받아쓰기, 파일·URL 변환, 회의 녹음을 제공하는 무료 오픈소스 Mac 앱입니다. 음성 인식은 Apple Silicon의 로컬 모델로 Mac에서 실행됩니다. 기능, 엔진, 개인정보 한계, 대안을 다룹니다.",
    metaDescription: "MacParakeet는 무료 GPL-3.0 Mac 앱으로, Apple Silicon의 로컬 음성 모델로 받아쓰기, 파일 변환, 회의 녹음을 합니다.",
    twitterDescription: "MacParakeet는 무료 GPL-3.0 Mac 앱으로, Apple Silicon의 로컬 음성 모델로 받아쓰기, 파일 변환, 회의 녹음을 합니다.",
    audience: "Apple Silicon Mac에서 Mac 안에서 음성 인식을 하는 무료 받아쓰기, 파일 변환, 회의 녹음을 원하고, 그래도 무엇이 온라인으로 나가는지 알고 싶은 분을 위한 글입니다.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "macparakeet review",
    targetKeywords: [
      "macparakeet 리뷰",
      "무료 mac 받아쓰기 앱",
      "로컬 회의 녹음 mac",
      "parakeet 음성 인식 mac",
      "오픈소스 받아쓰기 mac"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**MacParakeet는 받아쓰기, 파일·URL 변환, 회의 녹음을 하나로 묶은 무료 오픈소스 Mac 앱이며, 음성 인식은 Mac에서 이루어집니다.** Apple Silicon 전용이고 기본 엔진은 NVIDIA Parakeet입니다. 소스는 GPL-3.0입니다.",
    quickAnswerTop: {
      ko: {
        question: "MacParakeet는 내 음성을 클라우드로 보내나요?",
        answer: "아니요. 프로젝트에 따르면 음성 인식은 Mac에서 실행되며 변환을 위해 음성이 전송되지 않습니다. 선택형 AI 기능은 변환된 텍스트를 직접 고른 제공업체로 보내며, 익명 원격 측정은 끌 수 있습니다.",
        bullets: [
          "프로젝트에 따르면 무료, GPL-3.0이며 계정이나 유료 요금제가 없습니다.",
          "macOS 14.2 이상과 Apple Silicon Mac이 필요합니다.",
          "안정 버전 0.8.10은 2026년 10월 14일에 공개되었습니다."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "빠른 답",
        anchor: "quick-answer"
      },
      {
        label: "MacParakeet 받기",
        anchor: "get-it"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "하는 일",
        anchor: "what-is-macparakeet"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware-requirements"
      },
      {
        label: "엔진과 한계",
        anchor: "engines-and-limits"
      },
      {
        label: "MacParakeet 설정 방법",
        anchor: "setup"
      },
      {
        label: "사용 예시",
        anchor: "usage-examples"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "개인정보와 한계",
        anchor: "privacy"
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
            text: "MacParakeet는 로컬 음성 모델로 받아쓰기, 변환, 회의 녹음을 하는 무료 Mac 앱입니다."
          },
          {
            type: "plain-terms",
            text: "단축키를 누르고 말하면 모든 앱에 입력되고, 오디오 파일을 놓거나 링크를 붙여 넣으면 변환되며, 시스템 소리와 마이크로 회의를 녹음할 수 있습니다."
          }
        ],
        items: [
          "기본 엔진은 Parakeet이며 WhisperKit과 Cohere Transcribe는 선택형 로컬 엔진입니다.",
          "변환 결과는 SRT, DOCX, PDF 등 8가지 형식으로 내보냅니다.",
          "AI 요약과 채팅은 선택 사항이며 로컬 Ollama나 LM Studio를 포함해 직접 고른 제공업체를 사용합니다.",
          "최신 안정 버전은 0.8.10으로 2026년 10월 14일에 공개되었습니다.",
          "Apple Silicon 전용, macOS 14.2 이상."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 MacParakeet를 직접 테스트하지 않았습니다. 이 리뷰는 저장소, 웹사이트, 개인정보 처리방침을 바탕으로 합니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "MacParakeet 받기",
        content: [
          "**공증된 DMG를 내려받거나, Homebrew로 설치하거나, 공개 소스로 직접 빌드합니다.** 처음 실행할 때 음성 모델을 내려받습니다."
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "링크": "[macparakeet.com](https://macparakeet.com)"
          },
          {
            "항목": "Mac 다운로드(DMG)",
            "링크": "[MacParakeet.dmg](https://downloads.macparakeet.com/MacParakeet.dmg)"
          },
          {
            "항목": "Homebrew",
            "링크": "[Homebrew cask](https://formulae.brew.sh/cask/macparakeet)"
          },
          {
            "항목": "소스 코드",
            "링크": "[MacParakeet on GitHub](https://github.com/moona3k/macparakeet)"
          },
          {
            "항목": "릴리스 노트",
            "링크": "[MacParakeet releases](https://github.com/moona3k/macparakeet/releases)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[Privacy policy](https://macparakeet.com/privacy)"
          }
        ],
        note: "프로젝트에 따르면 기본 Parakeet 모델은 약 465 MB, 화자 감지 자료는 약 130 MB입니다. WhisperKit은 약 632 MB이고, Cohere Transcribe는 별도 내려받기이며 16 GB 이상 Mac에서만 권장됩니다."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "MacParakeet"
        ],
        rows: [
          {
            "항목": "버전",
            MacParakeet: "0.8.10(안정)"
          },
          {
            "항목": "공개일",
            MacParakeet: "2026년 10월 14일"
          },
          {
            "항목": "저장소 마지막 작업",
            MacParakeet: "2026년 11월 2일"
          },
          {
            "항목": "라이선스",
            MacParakeet: "GPL-3.0"
          },
          {
            "항목": "플랫폼",
            MacParakeet: "macOS 14.2 이상, Apple Silicon 전용"
          },
          {
            "항목": "처리 방식",
            MacParakeet: "로컬 음성 모델, AI는 선택"
          },
          {
            "항목": "가격",
            MacParakeet: "무료"
          }
        ]
      },
      whatIs: {
        id: "what-is-macparakeet",
        title: "MacParakeet가 하는 일",
        content: [
          "**MacParakeet에는 모든 앱에서의 받아쓰기, 파일과 링크 변환, 회의 녹음의 세 가지 모드가 있습니다.** 받아쓰기는 단축키로 하며 기본값은 Fn입니다.",
          "파일·URL 변환은 오디오·비디오 파일과 yt-dlp가 지원하는 사이트의 링크를 받습니다. 회의에서는 시스템 소리와 마이크를 함께 녹음하며 실시간 변환, 메모, 캘린더 알림을 제공합니다.",
          "선택형 AI 요약, 채팅, 텍스트 변환은 직접 설정한 제공업체를 사용합니다. 명령줄 도구 macparakeet-cli는 스크립트와 에이전트용입니다."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "하드웨어 요구 사항",
        content: [
          "**[README](https://github.com/moona3k/macparakeet#readme)에 따르면 Apple Silicon(M1 이상) Mac과 macOS 14.2 이상이 필요합니다.**"
        ],
        items: [
          "기본 Parakeet 모델은 약 465MB이며 화자 감지 자원이 약 130MB입니다.",
          "WhisperKit은 약 632MB입니다.",
          "Cohere Transcribe는 따로 내려받으며, 프로젝트는 16GB 이상 Mac을 권장합니다.",
          "별도 그래픽 카드는 필요 없고 모델은 Mac의 칩에서 실행됩니다."
        ]
      },
      details: {
        id: "engines-and-limits",
        title: "엔진과 한계",
        content: [
          "**기본 엔진은 Parakeet이며 다른 로컬 엔진이 다른 언어를 맡습니다.** 프로젝트는 저장소에 자체 벤치마크를 공개합니다."
        ],
        columns: [
          "항목",
          "프로젝트 설명",
          "한계"
        ],
        rows: [
          {
            "항목": "Parakeet v3(기본)",
            "프로젝트 설명": "빠름, 영어와 유럽 25개 언어",
            "한계": "한국어·일본어·중국어 불가"
          },
          {
            "항목": "WhisperKit",
            "프로젝트 설명": "CJK를 포함한 더 넓은 언어",
            "한계": "모델 별도 내려받기"
          },
          {
            "항목": "Cohere Transcribe",
            "프로젝트 설명": "정확도가 중요한 파일용 선택 엔진",
            "한계": "일괄 처리만, 메모리 많이 사용"
          },
          {
            "항목": "플랫폼",
            "프로젝트 설명": "macOS 14.2 이상",
            "한계": "Apple Silicon 전용"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "MacParakeet 설정 방법",
        content: [
          "**순서는 [README](https://github.com/moona3k/macparakeet#readme)를 따릅니다.**"
        ],
        numberedItems: [
          "DMG를 받아 앱을 응용 프로그램으로 끌어 놓거나 `brew install --cask macparakeet`를 실행합니다.",
          "앱을 실행해 첫 실행 때 음성 모델을 내려받습니다.",
          "받아쓰기에는 마이크와 손쉬운 사용 권한을 허용합니다. 시스템 소리 녹음에는 화면 기록 권한도 필요합니다.",
          "받아쓰기 단축키를 정합니다. 기본은 Fn입니다.",
          "선택: Settings → AI Provider에서 Ollama, LM Studio 또는 클라우드 공급자를 추가해 요약과 채팅을 씁니다.",
          "설정에서 원격 측정과 Discover 스위치를 확인합니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**어디서나 받아쓰기.** 단축키를 누른 채 말하면 사용 중인 앱에 붙여 넣습니다.",
          "**링크 변환.** YouTube나 팟캐스트 링크를 붙여 넣고 SRT, DOCX, PDF로 내보냅니다.",
          "**회의 녹음.** 시스템 소리와 마이크를 실시간 변환과 메모와 함께 기록합니다.",
          "**스크립트.** `macparakeet-cli transcribe /path/to/audio.mp3`로 터미널에서 변환합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**한국어, 일본어, 중국어에 기본 엔진 사용.** WhisperKit을 고르세요. 프로젝트 벤치마크에서 Parakeet v3는 이 언어를 로마자로 출력합니다.",
          "**Cohere의 실시간 미리보기 기대.** 일괄 처리만 하며 타임스탬프와 화자 표시 없는 일반 텍스트를 냅니다.",
          "**원격 측정을 끄면 네트워크를 안 쓴다고 생각하기.** Discover 피드와 업데이트 확인은 계속 접속합니다.",
          "**녹음이 저절로 멈춘다고 기대.** 활동 기반 자동 중지를 켜지 않으면 직접 멈춰야 합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "개인정보와 한계",
        content: [
          "**핵심 음성 인식은 Mac에 머물지만, 업데이트, 원격 측정, 링크 내려받기, 선택형 AI 기능은 네트워크를 사용합니다.**"
        ],
        items: [
          "개인정보 처리방침에 따르면 오디오는 기기에서 처리되고 임시 파일은 이후 삭제됩니다.",
          "선택형 AI 기능은 오디오가 아닌 변환된 텍스트만 선택한 제공업체로 직접 보내며, Ollama를 쓰면 기기에 머뭅니다.",
          "앱은 익명 사용 이벤트를 개발자의 서버로 보내며, 방침에 따르면 설정에서 끌 수 있습니다.",
          "[README](https://github.com/moona3k/macparakeet#readme)에 따르면 원격 측정을 꺼도 앱은 기본적으로 시작할 때 macparakeet.com에서 Discover 피드를 요청합니다. “Show Discover in the sidebar”를 끄면 멈춥니다.",
          "모델 내려받기, 업데이트 확인, 붙여 넣은 링크 내려받기에는 인터넷 연결이 필요합니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "MacParakeet와 대안 비교",
        content: [
          "디렉터리에는 다음 받아쓰기 도구도 있습니다."
        ],
        columns: [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        rows: [
          {
            "도구": "MacParakeet",
            "이럴 때 선택": "Apple Silicon에서 무료 오픈소스 받아쓰기와 회의 녹음을 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[VoiceInk](/ko/power-local-llm/voiceink-review)",
            "이럴 때 선택": "1회 결제 유료 앱으로 Mac 받아쓰기를 원할 때",
            "가격": "25~49달러 1회"
          },
          {
            "도구": "[Handy](/ko/power-local-llm/handy-review)",
            "이럴 때 선택": "여러 운영체제에서 쓰는 무료 받아쓰기를 원할 때",
            "가격": "무료"
          }
        ],
        note: "한국에서는 가격이 다를 수 있습니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "MacParakeet는 무료인가요?",
            a: "네. 프로젝트에 따르면 GPL-3.0 오픈소스로 무료이며 유료 요금제, 구독, 계정이 없습니다."
          },
          {
            q: "Intel Mac에서 작동하나요?",
            a: "아니요. macOS 14.2 이상의 Apple Silicon Mac(M1 이상)이 필요합니다."
          },
          {
            q: "회의를 녹음할 수 있나요?",
            a: "네. 시스템 소리와 마이크를 함께 또는 따로 녹음하고 실시간 변환을 보여 줍니다."
          },
          {
            q: "어떤 언어를 지원하나요?",
            a: "웹사이트는 98개 언어라고 안내합니다. 기본 Parakeet 엔진은 영어와 유럽 25개 언어를 다루며, 한국어·일본어·중국어는 WhisperKit 엔진을 씁니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: [
          "MacParakeet는 로컬 엔진으로 무료 오픈소스 받아쓰기, 파일 변환, 회의 녹음을 원하는 Apple Silicon Mac 사용자에게 맞습니다.",
          "유의할 점은 Intel Mac에서 작동하지 않고, 기본 엔진이 한국어·일본어·중국어를 다루지 않으며, 웹사이트에 회사나 국가가 나와 있지 않다는 것입니다."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[GitHub](https://github.com/moona3k/macparakeet) — README, 라이선스, API.",
          "[Releases](https://github.com/moona3k/macparakeet/releases) — 버전 0.8.10.",
          "[Privacy policy](https://macparakeet.com/privacy) — 데이터 처리와 원격 측정.",
          "[macparakeet.com](https://macparakeet.com) — 기능과 내려받기."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[로컬 LLM 음성·오디오 비교](/ko/power-local-llm/local-llm-voice-audio-compared) — 음성 도구 나란히 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
