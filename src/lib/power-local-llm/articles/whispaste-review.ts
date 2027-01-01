// WhisPaste Review: Local Dictation, Stats On by Default
// Slug: whispaste-review
// Sources (all read 2026-12-25, no hands-on testing): whispaste.de (home, download, engines, privacy, impressum), GitHub whispaste/whispaste (README, NETWORK.md, LICENSE, releases), Mac App Store listing. Facts: docs/name-search-facts/whispaste.md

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
    originalSource: "https://whispaste.de",
    nugget: {
      angle: "load your own speech models",
      fact: "WhisPaste loads speech models from Hugging Face, a web address or files on your computer, next to its built-in Whisper and Parakeet engines.",
      sourceUrl: "https://github.com/whispaste/whispaste",
      readDate: "2027-01-01"
    },
    title: "WhisPaste Review: Local Dictation With Your Own Models",
    seoTitle: "WhisPaste Review: Dictation With Your Own Models",
    intro: "WhisPaste is an MIT-licensed dictation app: you press a hotkey, speak and the text is pasted into the app you are using. This review covers setup, hardware, local models, usage, common problems, store prices, privacy and alternatives, based on the website, the GitHub project and the store listings read on 1 January 2027.",
    metaDescription: "WhisPaste review: free MIT dictation for Windows, Mac and Linux with Whisper, Parakeet or your own models. Setup, store prices, privacy and limits.",
    twitterDescription: "WhisPaste review: free MIT dictation for Windows, Mac and Linux with Whisper, Parakeet or your own models. Setup, store prices, privacy and limits.",
    audience: "People who type a lot and want to dictate into any app with speech recognition on their own computer.",
    readTime: "5 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "WhisPaste review",
    targetKeywords: [
      "WhisPaste review",
      "whispaste app",
      "local dictation app",
      "offline voice typing",
      "Whisper Parakeet dictation"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**WhisPaste pastes what you say at your cursor, transcribed on your own computer by Whisper or Parakeet, and it can load speech models you bring yourself.** It is free on GitHub under the MIT license; version 1.5.8 is dated 12 December 2026. Usage statistics and crash reports are on by default and can be switched off under Settings, Privacy.",
    quickAnswerTop: {
      en: {
        question: "Does WhisPaste send my recordings anywhere?",
        answer: "Not with a local engine: per the maker, audio and text then stay on your device.",
        bullets: [
          "Local Whisper and NVIDIA Parakeet engines, plus your own models.",
          "Optional cloud engines receive your audio.",
          "Statistics and crash reports, without audio or text, are on until you switch them off."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install WhisPaste",
        anchor: "before-you-install"
      },
      {
        label: "What Is WhisPaste?",
        anchor: "what-is-whispaste"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Install and Set Up WhisPaste",
        anchor: "setup"
      },
      {
        label: "Hardware and System Requirements",
        anchor: "requirements"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "What It Does",
        anchor: "key-features"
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
            text: "WhisPaste turns speech into text with a hotkey and pastes it wherever you are typing."
          },
          {
            type: "plain-terms",
            text: "You hold or press the shortcut, speak a sentence, and a moment later the written text appears in your email, chat or document."
          }
        ],
        items: [
          "Standout: load your own speech models from Hugging Face, a web address or files.",
          "Runs on Windows 10 or later, macOS 13 or later on Apple Silicon and Ubuntu 26.04 or later.",
          "Local engines: Whisper (99 languages) and Parakeet (about 25).",
          "Source code under MIT, by Silvio Lindstedt and Maik Gräfendorf GbR in Stendal, Germany.",
          "Maintenance: version 1.5.8 of 12 December 2026; Mac App Store update of 13 December 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Not hands-on tested: PromptQuorum has not installed or run WhisPaste. Accuracy, speed and privacy statements are the maker’s."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install WhisPaste",
        content: "**Check the privacy settings before you dictate: statistics and crash reports are on unless you turn them off.**",
        items: [
          "The [network notes](https://github.com/whispaste/whispaste/blob/main/NETWORK.md) say audio and text are never part of them and that no statistics or crash reports are sent before the privacy step on first run.",
          "The Windows files on GitHub are not code-signed, so SmartScreen may warn; the Microsoft Store version is signed.",
          "The Mac build needs Apple Silicon and current Linux builds need Ubuntu 26.04 or later.",
          "With a cloud engine your audio goes to that provider; read its terms before dictating confidential text.",
          "Alternatives: [Handy](/power-local-llm/handy-review), [AudioBud](/power-local-llm/audiobud-review) or Vibe below."
        ],
        note: "Sources read on 1 January 2027."
      },
      overview: {
        id: "what-is-whispaste",
        title: "What Is WhisPaste?",
        content: [
          "**WhisPaste is a desktop dictation tool with a history of what you said.** According to the [official site](https://whispaste.de/en/), you can also import audio and video files, keep notes, snippets and a personal dictionary, and export TXT, Markdown, CSV, JSON or DOCX.",
          "An optional Smart Mode rewrites text with a local model on macOS and Windows (experimental on Linux) and is off by default. It needs about 3 GB for an extra model."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**WhisPaste is free from GitHub and package managers and costs a one-time fee in two app stores.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "GitHub, Homebrew, Scoop, Snap",
            "How to get it": "Free; the maker says buying a store copy unlocks nothing ([download](https://github.com/whispaste/whispaste/releases/latest))"
          },
          {
            Option: "Mac App Store",
            "How to get it": "US $2.99 one-time ([listing](https://apps.apple.com/app/id6795319409))"
          },
          {
            Option: "Microsoft Store",
            "How to get it": "One-time purchase; the Store shows the price ([listing](https://apps.microsoft.com/detail/9p22jvkrq2v0))"
          },
          {
            Option: "Website",
            "How to get it": "[download page](https://whispaste.de/en/download/)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[whispaste.de](https://whispaste.de/en/privacy/)"
          },
          {
            Option: "Source code",
            "How to get it": "[whispaste/whispaste](https://github.com/whispaste/whispaste), MIT"
          },
          {
            Option: "All releases",
            "How to get it": "[releases page](https://github.com/whispaste/whispaste/releases/latest)"
          }
        ],
        note: "Latest release: 1.5.8 of 12 December 2026 on GitHub; the Mac App Store update is dated 13 December 2026. Prices read on 1 January 2027."
      },
      setup: {
        id: "setup",
        title: "Install and Set Up WhisPaste",
        content: "**Install from a store, a package manager or GitHub, then pick a speech model.**",
        numberedItems: [
          "Download from the [releases page](https://github.com/whispaste/whispaste/releases/latest), the [Microsoft Store](https://apps.microsoft.com/detail/9p22jvkrq2v0) or the [Mac App Store](https://apps.apple.com/app/id6795319409).",
          "Or use a package manager: `brew install --cask whispaste/tap/whispaste` on macOS, `scoop bucket add whispaste https://github.com/whispaste/scoop-bucket`, `scoop install whispaste` on Windows.",
          "Linux Snap: `sudo snap install whispaste`, `sudo snap connect whispaste:audio-record`, `sudo snap connect whispaste:uinput`.",
          "On the welcome page, pressing start downloads the shown speech model from Hugging Face.",
          "On the privacy step, decide about usage statistics and crash reports.",
          "Press Ctrl+Shift+D (Shift+Command+D on macOS), speak and release or press again."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Hardware and System Requirements",
        content: "**At least 8 GB of RAM is recommended; a graphics card is optional.**",
        items: [
          "Windows 10 or later (x64), macOS 13 or later on Apple Silicon, or Linux x86_64 with Ubuntu 26.04 or newer.",
          "Intel Macs, macOS 12 and older Linux systems stay on version 1.4.2.",
          "Only Ubuntu is verified by the maker on Linux.",
          "Disk space for the speech models; the optional Smart Mode model needs about 3 GB more.",
          "An optional CUDA pack for NVIDIA cards exists in the GitHub builds for Windows and Linux."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: "**Speech recognition runs on your computer by default.**",
        items: [
          "**Whisper:** 99 languages, GPU acceleration through Vulkan.",
          "**Parakeet:** about 25 languages; the maker calls it several times faster.",
          "**Your own models:** from Hugging Face (opt-in search), a web address or files on your computer.",
          "**Own server:** an OpenAI-compatible endpoint such as LM Studio or Ollama for speech or Smart Mode.",
          "**Offline:** once the model is downloaded, local transcription needs no network."
        ]
      },
      features: {
        id: "key-features",
        title: "What It Does",
        content: [
          "**The features below come from the website and GitHub.**"
        ],
        items: [
          "**Hotkey.** Ctrl+Shift+D (Shift+Command+D on macOS), push to talk or toggle, with automatic paste.",
          "**Local engines.** Whisper and NVIDIA Parakeet; a graphics card is optional.",
          "**Optional cloud.** OpenAI or Deepgram with your own key, your own OpenAI-compatible endpoint such as LM Studio or Ollama, or the paid WhisPaste Cloud.",
          "**Files.** Transcribe imported audio and video.",
          "**Automation.** A local API that is off by default."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        items: [
          "**Email and chat:** press the hotkey, speak a sentence, and it appears at the cursor.",
          "**Files:** add an audio or video file to transcribe it, or run `whispaste --transcribe memo.mp3`.",
          "**Snippets:** say a trigger word to expand a saved block of text.",
          "**Smart Mode:** turn on to clean up, shorten or translate on your device.",
          "**Scripts:** `whispaste --toggle` starts or stops a dictation from your own shortcut."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Snap without connections:** without `audio-record` there is no microphone; without `uinput` text is only copied.",
          "**Wayland hotkey not bound:** GNOME and KDE must bind it; Settings shows the reason, or set a system shortcut to `whispaste --toggle`.",
          "**Mixed-language dictation:** pick favorite languages; the maker added this after a user report ([issue #161](https://github.com/whispaste/whispaste/issues/161)).",
          "**“No audio detected” on 1.5.1:** a slow microphone caused it; update to 1.5.2 or later ([issue #163](https://github.com/whispaste/whispaste/issues/163)).",
          "**SmartScreen warning:** on GitHub builds choose “More info”, then “Run anyway”, or use the Store version."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**With a local engine, the maker says audio stays on your computer.** The history is stored locally.",
          "Statistics go to the maker’s own Matomo server and crash reports to Sentry in the EU unless disabled; update checks are also on by default. The [privacy policy](https://whispaste.de/en/privacy/) also describes an optional WhisPaste Cloud subscription that sends audio to Soniox in the EU, or to ElevenLabs in the US during an outage."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "[Handy](/power-local-llm/handy-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Free dictation app with local Whisper or Parakeet models"
          },
          {
            App: "[AudioBud](/power-local-llm/audiobud-review)",
            Platforms: "Windows",
            "Price / license": "Free / MIT",
            "Key difference": "Windows-only dictation app, a fork of Handy"
          },
          {
            App: "[Vibe](/power-local-llm/vibe-transcribe-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Transcribes audio and video files rather than dictating into apps"
          }
        ],
        note: "Check each app’s own page before choosing."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is WhisPaste free?",
            a: "Yes, from GitHub, Homebrew, Scoop and Snap. The Microsoft Store and Mac App Store versions are a one-time purchase, and the cloud subscription is separate."
          },
          {
            q: "Which computers are supported?",
            a: "Windows 10 or later (x64), Apple Silicon Macs with macOS 13 or later and x86_64 Linux with Ubuntu 26.04 or later."
          },
          {
            q: "How much memory does it need?",
            a: "The maker recommends at least 8 GB of RAM; a graphics card is optional."
          },
          {
            q: "Can I use my own speech model?",
            a: "Yes. WhisPaste loads models from Hugging Face, a web address or files on your computer, and can use an OpenAI-compatible server."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "WhisPaste suits people who want hotkey dictation on their own computer, with their own models and extras such as history, snippets and file import. Switch off statistics and crash reports if you do not want them, and expect an unsigned warning with the GitHub files on Windows."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[WhisPaste website](https://whispaste.de/en/): features, downloads and store versions.",
          "[WhisPaste on GitHub](https://github.com/whispaste/whispaste): README, requirements, license and releases.",
          "[Network notes](https://github.com/whispaste/whispaste/blob/main/NETWORK.md): every connection the app makes.",
          "[Privacy policy](https://whispaste.de/en/privacy/): statistics, crash reports and cloud services.",
          "[Mac App Store listing](https://apps.apple.com/app/id6795319409): price and version date.",
          "All read on 1 January 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Handy Review](/power-local-llm/handy-review)",
          "[Local voice and audio tools compared](/power-local-llm/local-llm-voice-audio-compared): the comparison guide for this category.",
          "[Local LLM Software Directory](/directory): the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      author: authorRef(),
      headline: "WhisPaste Review: Local Dictation With Your Own Models",
      description: "WhisPaste review: free MIT dictation for Windows, Mac and Linux with Whisper, Parakeet or your own models. Setup, store prices, privacy and limits.",
      url: "https://www.promptquorum.com/power-local-llm/whispaste-review",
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
        audienceType: "People who want to dictate into other applications with local speech recognition"
      },
      about: [
        {
          "@type": "Thing",
          name: "WhisPaste"
        },
        {
          "@type": "Thing",
          name: "Dictation"
        },
        {
          "@type": "Thing",
          name: "Speech recognition"
        },
        {
          "@type": "Thing",
          name: "Voice typing"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/whispaste-review"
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
          name: "WhisPaste Review",
          item: "https://www.promptquorum.com/power-local-llm/whispaste-review"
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
    title: "WhisPaste-Rezension: Lokales Diktieren mit eigenen Modellen",
    seoTitle: "WhisPaste-Rezension: Diktieren mit eigenen Modellen",
    intro: "WhisPaste ist eine Diktier-App unter MIT-Lizenz: Tastenkürzel drücken, sprechen, und der Text landet in der genutzten Anwendung. Diese Rezension behandelt Einrichtung, Hardware, lokale Modelle, Nutzung, häufige Probleme, Store-Preise, Datenschutz und Alternativen anhand von Website, GitHub-Projekt und Store-Einträgen, gelesen am 1. Januar 2027.",
    metaDescription: "WhisPaste-Rezension: kostenloses MIT-Diktat für Windows, Mac und Linux mit Whisper, Parakeet oder eigenen Modellen. Einrichtung, Preise, Datenschutz.",
    twitterDescription: "WhisPaste-Rezension: kostenloses MIT-Diktat für Windows, Mac und Linux mit Whisper, Parakeet oder eigenen Modellen. Einrichtung, Preise, Datenschutz.",
    audience: "Menschen, die viel schreiben und mit Spracherkennung auf dem eigenen Rechner in jede App diktieren wollen.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "WhisPaste Rezension",
    targetKeywords: [
      "WhisPaste Rezension",
      "whispaste app",
      "lokale Diktier-App",
      "Offline Spracheingabe",
      "Whisper Parakeet Diktat"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**WhisPaste fügt das Gesprochene am Cursor ein, erkannt auf Ihrem eigenen Rechner mit Whisper oder Parakeet, und lädt auch Sprachmodelle, die Sie selbst mitbringen.** Auf GitHub ist die App unter MIT-Lizenz kostenlos; Version 1.5.8 stammt vom 12. Dezember 2026. Nutzungsstatistik und Absturzberichte sind standardmäßig an und unter Einstellungen, Datenschutz abschaltbar.",
    quickAnswerTop: {
      de: {
        question: "Sendet WhisPaste meine Aufnahmen irgendwohin?",
        answer: "Nicht mit lokaler Engine: Laut Hersteller bleiben Audio und Text dann auf Ihrem Gerät.",
        bullets: [
          "Lokale Engines Whisper und NVIDIA Parakeet, dazu eigene Modelle.",
          "Optionale Cloud-Engines erhalten Ihr Audio.",
          "Statistik und Absturzberichte, ohne Audio oder Text, sind an, bis Sie sie abschalten."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurze Antwort",
        anchor: "quick-answer"
      },
      {
        label: "Bevor Sie WhisPaste installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist WhisPaste?",
        anchor: "what-is-whispaste"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "WhisPaste installieren und einrichten",
        anchor: "setup"
      },
      {
        label: "Hardware- und Systemanforderungen",
        anchor: "requirements"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-models"
      },
      {
        label: "Was die App kann",
        anchor: "key-features"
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
        label: "Wettbewerber und Alternativen",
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
            text: "WhisPaste macht per Tastenkombination aus Sprache Text und fügt ihn dort ein, wo Sie gerade schreiben."
          },
          {
            type: "plain-terms",
            text: "Sie halten oder drücken die Tastenkombination, sprechen einen Satz, und kurz darauf steht der Text in Mail, Chat oder Dokument."
          }
        ],
        items: [
          "Besonderheit: eigene Sprachmodelle von Hugging Face, einer Webadresse oder aus Dateien laden.",
          "Läuft unter Windows 10 oder neuer, macOS 13 oder neuer auf Apple Silicon und Ubuntu 26.04 oder neuer.",
          "Lokale Engines: Whisper (99 Sprachen) und Parakeet (etwa 25).",
          "Quellcode unter MIT, von Silvio Lindstedt und Maik Gräfendorf GbR aus Stendal.",
          "Pflege: Version 1.5.8 vom 12. Dezember 2026; Update im Mac App Store vom 13. Dezember 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Nicht selbst getestet: PromptQuorum hat WhisPaste weder installiert noch ausgeführt. Angaben zu Genauigkeit, Tempo und Datenschutz stammen vom Hersteller."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie WhisPaste installieren",
        content: "**Prüfen Sie vor dem Diktieren die Datenschutzeinstellungen: Statistik und Absturzberichte sind an, bis Sie sie abschalten.**",
        items: [
          "Laut [Netzwerkhinweisen](https://github.com/whispaste/whispaste/blob/main/NETWORK.md) gehören Audio und Text nie dazu, und vor dem Datenschutzschritt beim ersten Start werden weder Statistik noch Absturzberichte gesendet.",
          "Die Windows-Dateien auf GitHub sind nicht signiert, SmartScreen kann warnen; die Version im Microsoft Store ist signiert.",
          "Die Mac-Version braucht Apple Silicon, aktuelle Linux-Builds Ubuntu 26.04 oder neuer.",
          "Mit einer Cloud-Engine geht Ihr Audio an den Anbieter; lesen Sie dessen Bedingungen vor vertraulichen Diktaten.",
          "Alternativen: [Handy](/de/power-local-llm/handy-review), [AudioBud](/de/power-local-llm/audiobud-review) oder Vibe (unten)."
        ],
        note: "Quellen gelesen am 1. Januar 2027."
      },
      overview: {
        id: "what-is-whispaste",
        title: "Was ist WhisPaste?",
        content: [
          "**WhisPaste ist ein Diktierwerkzeug für den Desktop mit Verlauf des Gesagten.** Laut [offizieller Website](https://whispaste.de/) können Sie auch Audio- und Videodateien importieren, Notizen, Textbausteine und ein eigenes Wörterbuch pflegen und als TXT, Markdown, CSV, JSON oder DOCX exportieren.",
          "Ein optionaler Smart-Modus formuliert Text mit einem lokalen Modell auf macOS und Windows um (unter Linux experimentell) und ist standardmäßig aus. Er benötigt rund 3 GB für ein weiteres Modell."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**WhisPaste ist über GitHub und Paketmanager kostenlos und kostet in zwei App-Stores einmalig.**"
        ],
        columns: [
          "Option",
          "So bekommen Sie es"
        ],
        rows: [
          {
            Option: "GitHub, Homebrew, Scoop, Snap",
            "So bekommen Sie es": "Kostenlos; laut Hersteller schaltet der Kauf im Store nichts frei ([Download](https://github.com/whispaste/whispaste/releases/latest))"
          },
          {
            Option: "Mac App Store",
            "So bekommen Sie es": "2,99 € einmalig ([Eintrag](https://apps.apple.com/app/id6795319409))"
          },
          {
            Option: "Microsoft Store",
            "So bekommen Sie es": "Einmalkauf; der Store zeigt den Preis ([Eintrag](https://apps.microsoft.com/detail/9p22jvkrq2v0))"
          },
          {
            Option: "Website",
            "So bekommen Sie es": "[Download-Seite](https://whispaste.de/download/)"
          },
          {
            Option: "Datenschutzerklärung",
            "So bekommen Sie es": "[whispaste.de](https://whispaste.de/datenschutz/)"
          },
          {
            Option: "Quellcode",
            "So bekommen Sie es": "[whispaste/whispaste](https://github.com/whispaste/whispaste), MIT"
          },
          {
            Option: "Alle Versionen",
            "So bekommen Sie es": "[Releases-Seite](https://github.com/whispaste/whispaste/releases/latest)"
          }
        ],
        note: "Neuestes Release: 1.5.8 vom 12. Dezember 2026 auf GitHub; das Update im Mac App Store ist auf den 13. Dezember 2026 datiert. Preise gelesen am 1. Januar 2027."
      },
      setup: {
        id: "setup",
        title: "WhisPaste installieren und einrichten",
        content: "**Installieren Sie aus einem Store, per Paketmanager oder von GitHub und wählen Sie ein Sprachmodell.**",
        numberedItems: [
          "Laden Sie von der [Release-Seite](https://github.com/whispaste/whispaste/releases/latest), aus dem [Microsoft Store](https://apps.microsoft.com/detail/9p22jvkrq2v0) oder dem [Mac App Store](https://apps.apple.com/app/id6795319409).",
          "Oder per Paketmanager: `brew install --cask whispaste/tap/whispaste` unter macOS, `scoop bucket add whispaste https://github.com/whispaste/scoop-bucket`, `scoop install whispaste` unter Windows.",
          "Linux-Snap: `sudo snap install whispaste`, `sudo snap connect whispaste:audio-record`, `sudo snap connect whispaste:uinput`.",
          "Auf der Willkommensseite lädt „Start“ das angezeigte Sprachmodell von Hugging Face.",
          "Im Datenschutzschritt über Statistik und Absturzberichte entscheiden.",
          "Strg+Umschalt+D (unter macOS Umschalt+Befehl+D) drücken, sprechen, loslassen oder erneut drücken."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Hardware- und Systemanforderungen",
        content: "**Empfohlen sind mindestens 8 GB RAM; eine Grafikkarte ist optional.**",
        items: [
          "Windows 10 oder neuer (x64), macOS 13 oder neuer auf Apple Silicon oder Linux x86_64 mit Ubuntu 26.04 oder neuer.",
          "Intel-Macs, macOS 12 und ältere Linux-Systeme bleiben bei Version 1.4.2.",
          "Unter Linux ist laut Hersteller nur Ubuntu geprüft.",
          "Speicherplatz für die Sprachmodelle; das optionale Smart-Mode-Modell braucht etwa 3 GB mehr.",
          "Für NVIDIA-Karten gibt es in den GitHub-Builds für Windows und Linux ein optionales CUDA-Paket."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: "**Die Spracherkennung läuft standardmäßig auf Ihrem Rechner.**",
        items: [
          "**Whisper:** 99 Sprachen, GPU-Beschleunigung über Vulkan.",
          "**Parakeet:** etwa 25 Sprachen; laut Hersteller um ein Mehrfaches schneller.",
          "**Eigene Modelle:** von Hugging Face (Suche nach Zustimmung), einer Webadresse oder aus Dateien.",
          "**Eigener Server:** ein OpenAI-kompatibler Endpunkt wie LM Studio oder Ollama für Sprache oder Smart Mode.",
          "**Offline:** Nach dem Modell-Download braucht die lokale Erkennung kein Netz."
        ]
      },
      features: {
        id: "key-features",
        title: "Was die App kann",
        content: [
          "**Die folgenden Funktionen stammen von der Website und von GitHub.**"
        ],
        items: [
          "**Tastenkombination.** Strg+Umschalt+D (Umschalt+Befehl+D unter macOS), Gedrückthalten oder Umschalten, mit automatischem Einfügen.",
          "**Lokale Engines.** Whisper und NVIDIA Parakeet; eine Grafikkarte ist optional.",
          "**Optionale Cloud.** OpenAI oder Deepgram mit eigenem Schlüssel, ein eigener OpenAI-kompatibler Endpunkt wie LM Studio oder Ollama oder die kostenpflichtige WhisPaste Cloud.",
          "**Dateien.** Transkription importierter Audio- und Videodateien.",
          "**Automatisierung.** Eine lokale API, standardmäßig abgeschaltet."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        items: [
          "**E-Mail und Chat:** Kürzel drücken, Satz sprechen, er erscheint am Cursor.",
          "**Dateien:** Audio- oder Videodatei zum Transkribieren hinzufügen oder `whispaste --transcribe memo.mp3` ausführen.",
          "**Textbausteine:** ein Auslösewort sprechen, um einen gespeicherten Text einzufügen.",
          "**Smart Mode:** einschalten, um auf dem Gerät zu bereinigen, zu kürzen oder zu übersetzen.",
          "**Skripte:** `whispaste --toggle` startet oder stoppt ein Diktat über ein eigenes Kürzel."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Snap ohne Verbindungen:** Ohne `audio-record` gibt es kein Mikrofon, ohne `uinput` wird Text nur kopiert.",
          "**Wayland-Kürzel nicht gebunden:** GNOME und KDE müssen es binden; die Einstellungen zeigen den Grund, oder Sie legen ein Systemkürzel für `whispaste --toggle` an.",
          "**Diktat in mehreren Sprachen:** Lieblingssprachen wählen; der Hersteller ergänzte das nach einer Nutzermeldung ([Issue #161](https://github.com/whispaste/whispaste/issues/161)).",
          "**„Kein Audio erkannt“ in 1.5.1:** Ursache war ein träges Mikrofon; auf 1.5.2 oder neuer aktualisieren ([Issue #163](https://github.com/whispaste/whispaste/issues/163)).",
          "**SmartScreen-Warnung:** bei GitHub-Builds „Weitere Informationen“ und „Trotzdem ausführen“ wählen oder die Store-Version nutzen."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Mit einer lokalen Engine bleibt Audio laut Hersteller auf Ihrem Rechner.** Der Verlauf wird lokal gespeichert.",
          "Statistik geht, sofern nicht abgeschaltet, an den eigenen Matomo-Server des Herstellers und Absturzberichte an Sentry in der EU; auch die Update-Prüfung ist standardmäßig an. Die [Datenschutzerklärung](https://whispaste.de/en/privacy/) beschreibt zudem ein optionales Abo WhisPaste Cloud, das Audio an Soniox in der EU sendet, bei Ausfall an ElevenLabs in den USA."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wettbewerber und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[Handy](/de/power-local-llm/handy-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Kostenlose Diktier-App mit lokalen Whisper- oder Parakeet-Modellen"
          },
          {
            App: "[AudioBud](/de/power-local-llm/audiobud-review)",
            Plattformen: "Windows",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Diktier-App nur für Windows, ein Ableger von Handy"
          },
          {
            App: "[Vibe](/de/power-local-llm/vibe-transcribe-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Transkribiert Audio- und Videodateien, statt in Apps zu diktieren"
          }
        ],
        note: "Prüfen Sie vor der Wahl die Seite der jeweiligen App."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist WhisPaste kostenlos?",
            a: "Ja, über GitHub, Homebrew, Scoop und Snap. Die Versionen im Microsoft Store und Mac App Store sind ein Einmalkauf, das Cloud-Abo ist separat."
          },
          {
            q: "Welche Computer werden unterstützt?",
            a: "Windows 10 oder neuer (x64), Apple-Silicon-Macs mit macOS 13 oder neuer und x86_64-Linux mit Ubuntu 26.04 oder neuer."
          },
          {
            q: "Wie viel Arbeitsspeicher braucht es?",
            a: "Der Hersteller empfiehlt mindestens 8 GB RAM; eine Grafikkarte ist optional."
          },
          {
            q: "Kann ich ein eigenes Sprachmodell nutzen?",
            a: "Ja. WhisPaste lädt Modelle von Hugging Face, einer Webadresse oder aus Dateien und kann einen OpenAI-kompatiblen Server nutzen."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "WhisPaste passt zu allen, die per Tastenkürzel auf dem eigenen Rechner diktieren möchten, mit eigenen Modellen und Extras wie Verlauf, Textbausteinen und Dateiimport. Schalten Sie Statistik und Absturzberichte ab, wenn Sie sie nicht wollen, und rechnen Sie unter Windows bei den GitHub-Dateien mit einer Signaturwarnung."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Website von WhisPaste](https://whispaste.de/en/): Funktionen, Downloads und Store-Versionen.",
          "[WhisPaste auf GitHub](https://github.com/whispaste/whispaste): README, Anforderungen, Lizenz und Releases.",
          "[Netzwerkhinweise](https://github.com/whispaste/whispaste/blob/main/NETWORK.md): alle Verbindungen der App.",
          "[Datenschutzerklärung](https://whispaste.de/en/privacy/): Statistik, Absturzberichte und Cloud-Dienste.",
          "[Eintrag im Mac App Store](https://apps.apple.com/app/id6795319409): Preis und Versionsdatum.",
          "Alle gelesen am 1. Januar 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Handy-Rezension](/de/power-local-llm/handy-review)",
          "[Lokale Sprach- und Audio-Tools im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared): der Vergleich für diese Kategorie.",
          "[Verzeichnis für lokale LLM-Software](/de/directory): der vollständige Katalog lokaler KI-Werkzeuge."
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
    title: "Avis WhisPaste : dictée locale avec vos propres modèles",
    seoTitle: "Avis WhisPaste : dictée avec vos propres modèles",
    intro: "WhisPaste est une application de dictée sous licence MIT : un raccourci, vous parlez et le texte est collé dans l’application utilisée. Cet avis couvre l’installation, le matériel, les modèles locaux, l’usage, les problèmes courants, les prix en boutique, la confidentialité et les alternatives, d’après le site, le projet GitHub et les fiches lus le 1er janvier 2027.",
    metaDescription: "Avis WhisPaste : dictée gratuite sous MIT pour Windows, Mac et Linux avec Whisper, Parakeet ou vos modèles. Installation, prix et confidentialité.",
    twitterDescription: "Avis WhisPaste : dictée gratuite sous MIT pour Windows, Mac et Linux avec Whisper, Parakeet ou vos modèles. Installation, prix et confidentialité.",
    audience: "Les personnes qui écrivent beaucoup et veulent dicter dans n’importe quelle application avec une reconnaissance sur leur ordinateur.",
    readTime: "5 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "avis WhisPaste",
    targetKeywords: [
      "avis WhisPaste",
      "whispaste application",
      "application de dictée locale",
      "saisie vocale hors ligne",
      "dictée Whisper Parakeet"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**WhisPaste colle ce que vous dites à l’emplacement du curseur, transcrit sur votre ordinateur par Whisper ou Parakeet, et charge aussi vos propres modèles vocaux.** L’application est gratuite sur GitHub sous licence MIT ; la version 1.5.8 date du 12 décembre 2026. Les statistiques d’usage et rapports de plantage sont activés par défaut et se coupent dans Réglages, Confidentialité.",
    quickAnswerTop: {
      fr: {
        question: "WhisPaste envoie-t-il mes enregistrements quelque part ?",
        answer: "Pas avec un moteur local : selon l’éditeur, l’audio et le texte restent alors sur votre appareil.",
        bullets: [
          "Moteurs locaux Whisper et NVIDIA Parakeet, plus vos propres modèles.",
          "Les moteurs cloud optionnels reçoivent votre audio.",
          "Statistiques et rapports de plantage, sans audio ni texte, actifs jusqu’à désactivation."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d’installer WhisPaste",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que WhisPaste ?",
        anchor: "what-is-whispaste"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer et configurer WhisPaste",
        anchor: "setup"
      },
      {
        label: "Matériel et configuration requise",
        anchor: "requirements"
      },
      {
        label: "Prise en charge des modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Ce que fait l’application",
        anchor: "key-features"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
      },
      {
        label: "Erreurs courantes",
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
            text: "WhisPaste transforme la voix en texte par raccourci et le colle là où vous écrivez."
          },
          {
            type: "plain-terms",
            text: "Vous maintenez ou pressez le raccourci, dites une phrase, et le texte apparaît dans votre courriel, votre messagerie ou votre document."
          }
        ],
        items: [
          "Point fort : charger vos propres modèles vocaux depuis Hugging Face, une adresse web ou des fichiers.",
          "Windows 10 ou plus, macOS 13 ou plus sur Apple Silicon et Ubuntu 26.04 ou plus.",
          "Moteurs locaux : Whisper (99 langues) et Parakeet (environ 25).",
          "Code sous MIT, par Silvio Lindstedt et Maik Gräfendorf GbR à Stendal, en Allemagne.",
          "Entretien : version 1.5.8 du 12 décembre 2026 ; mise à jour Mac App Store du 13 décembre 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Non testé par nous : PromptQuorum n’a ni installé ni exécuté WhisPaste. Les affirmations sur la précision, la vitesse et la confidentialité sont celles de l’éditeur."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer WhisPaste",
        content: "**Vérifiez les réglages de confidentialité avant de dicter : statistiques et rapports de plantage sont actifs tant que vous ne les coupez pas.**",
        items: [
          "Selon les [notes réseau](https://github.com/whispaste/whispaste/blob/main/NETWORK.md), l’audio et le texte n’en font jamais partie et aucune statistique ni rapport de plantage n’est envoyé avant l’étape de confidentialité du premier lancement.",
          "Les fichiers Windows de GitHub ne sont pas signés, SmartScreen peut alerter ; la version Microsoft Store est signée.",
          "La version Mac exige Apple Silicon et les builds Linux actuels, Ubuntu 26.04 ou plus.",
          "Avec un moteur cloud, votre audio part chez ce fournisseur ; lisez ses conditions avant toute dictée confidentielle.",
          "Alternatives : [Handy](/fr/power-local-llm/handy-review), [AudioBud](/fr/power-local-llm/audiobud-review) ou Vibe (ci-dessous)."
        ],
        note: "Sources lues le 1er janvier 2027."
      },
      overview: {
        id: "what-is-whispaste",
        title: "Qu’est-ce que WhisPaste ?",
        content: [
          "**WhisPaste est un outil de dictée de bureau avec historique.** D’après le [site officiel](https://whispaste.de/fr/), il importe aussi des fichiers audio et vidéo, gère notes, extraits et dictionnaire personnel, et exporte en TXT, Markdown, CSV, JSON ou DOCX.",
          "Un mode intelligent facultatif reformule le texte avec un modèle local sur macOS et Windows (expérimental sous Linux) ; il est désactivé par défaut et demande environ 3 Go pour un modèle supplémentaire."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**WhisPaste est gratuit via GitHub et les gestionnaires de paquets, et payant une fois dans deux magasins.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "GitHub, Homebrew, Scoop, Snap",
            "Comment l’obtenir": "Gratuit ; selon l’éditeur, l’achat en magasin ne débloque rien ([télécharger](https://github.com/whispaste/whispaste/releases/latest))"
          },
          {
            Option: "Mac App Store",
            "Comment l’obtenir": "2,99 € en une fois ([fiche](https://apps.apple.com/app/id6795319409))"
          },
          {
            Option: "Microsoft Store",
            "Comment l’obtenir": "Achat unique ; la boutique affiche le prix ([fiche](https://apps.microsoft.com/detail/9p22jvkrq2v0))"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[page de téléchargement](https://whispaste.de/fr/download/)"
          },
          {
            Option: "Politique de confidentialité",
            "Comment l’obtenir": "[whispaste.de](https://whispaste.de/fr/privacy/)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[whispaste/whispaste](https://github.com/whispaste/whispaste), MIT"
          },
          {
            Option: "Toutes les versions",
            "Comment l’obtenir": "[page des versions](https://github.com/whispaste/whispaste/releases/latest)"
          }
        ],
        note: "Dernière version : 1.5.8 du 12 décembre 2026 sur GitHub ; la mise à jour Mac App Store est datée du 13 décembre 2026. Prix relevés le 1er janvier 2027."
      },
      setup: {
        id: "setup",
        title: "Installer et configurer WhisPaste",
        content: "**Installez depuis une boutique, un gestionnaire de paquets ou GitHub, puis choisissez un modèle vocal.**",
        numberedItems: [
          "Téléchargez depuis la [page des versions](https://github.com/whispaste/whispaste/releases/latest), le [Microsoft Store](https://apps.microsoft.com/detail/9p22jvkrq2v0) ou le [Mac App Store](https://apps.apple.com/app/id6795319409).",
          "Ou via un gestionnaire de paquets : `brew install --cask whispaste/tap/whispaste` sous macOS, `scoop bucket add whispaste https://github.com/whispaste/scoop-bucket`, `scoop install whispaste` sous Windows.",
          "Snap Linux : `sudo snap install whispaste`, `sudo snap connect whispaste:audio-record`, `sudo snap connect whispaste:uinput`.",
          "Sur la page d’accueil, le bouton de démarrage télécharge le modèle affiché depuis Hugging Face.",
          "À l’étape de confidentialité, décidez des statistiques et rapports de plantage.",
          "Appuyez sur Ctrl+Maj+D (Maj+Cmd+D sous macOS), parlez, puis relâchez ou appuyez à nouveau."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Matériel et configuration requise",
        content: "**Au moins 8 Go de RAM sont recommandés ; la carte graphique est facultative.**",
        items: [
          "Windows 10 ou plus (x64), macOS 13 ou plus sur Apple Silicon, ou Linux x86_64 avec Ubuntu 26.04 ou plus.",
          "Les Mac Intel, macOS 12 et les Linux plus anciens restent en version 1.4.2.",
          "Sous Linux, seul Ubuntu est vérifié par l’éditeur.",
          "De l’espace disque pour les modèles ; le modèle Smart Mode optionnel demande environ 3 Go de plus.",
          "Un pack CUDA optionnel pour cartes NVIDIA existe dans les builds GitHub Windows et Linux."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        content: "**La reconnaissance vocale tourne par défaut sur votre ordinateur.**",
        items: [
          "**Whisper :** 99 langues, accélération GPU via Vulkan.",
          "**Parakeet :** environ 25 langues ; l’éditeur le dit plusieurs fois plus rapide.",
          "**Vos modèles :** depuis Hugging Face (recherche sur accord), une adresse web ou des fichiers.",
          "**Votre serveur :** un point d’accès compatible OpenAI comme LM Studio ou Ollama pour la voix ou Smart Mode.",
          "**Hors ligne :** une fois le modèle téléchargé, la transcription locale n’a pas besoin du réseau."
        ]
      },
      features: {
        id: "key-features",
        title: "Ce que fait l’application",
        content: [
          "**Les fonctions suivantes viennent du site et de GitHub.**"
        ],
        items: [
          "**Raccourci.** Ctrl+Maj+D (Maj+Commande+D sur macOS), maintien ou bascule, avec collage automatique.",
          "**Moteurs locaux.** Whisper et NVIDIA Parakeet ; la carte graphique est facultative.",
          "**Cloud facultatif.** OpenAI ou Deepgram avec votre clé, votre point d’accès compatible OpenAI comme LM Studio ou Ollama, ou l’offre payante WhisPaste Cloud.",
          "**Fichiers.** Transcription de fichiers audio et vidéo importés.",
          "**Automatisation.** Une API locale désactivée par défaut."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        items: [
          "**E-mail et messagerie :** raccourci, une phrase, elle apparaît au curseur.",
          "**Fichiers :** ajoutez un fichier audio ou vidéo à transcrire, ou lancez `whispaste --transcribe memo.mp3`.",
          "**Extraits :** dites un mot déclencheur pour insérer un texte enregistré.",
          "**Smart Mode :** activez-le pour nettoyer, raccourcir ou traduire sur l’appareil.",
          "**Scripts :** `whispaste --toggle` démarre ou arrête une dictée depuis votre raccourci."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes",
        items: [
          "**Snap sans connexions :** sans `audio-record`, pas de micro ; sans `uinput`, le texte est seulement copié.",
          "**Raccourci Wayland non lié :** GNOME et KDE doivent le lier ; les réglages en donnent la raison, ou créez un raccourci système vers `whispaste --toggle`.",
          "**Dictée en plusieurs langues :** choisissez des langues favorites ; l’éditeur l’a ajouté après un signalement d’utilisateur ([issue #161](https://github.com/whispaste/whispaste/issues/161)).",
          "**« Aucun audio détecté » en 1.5.1 :** un micro lent à démarrer en était la cause ; passez en 1.5.2 ou plus ([issue #163](https://github.com/whispaste/whispaste/issues/163)).",
          "**Alerte SmartScreen :** pour les builds GitHub, « Informations complémentaires » puis « Exécuter quand même », ou la version boutique."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Avec un moteur local, l’éditeur indique que l’audio reste sur votre ordinateur.** L’historique est stocké localement.",
          "Les statistiques vont, sauf désactivation, au serveur Matomo de l’éditeur et les rapports de plantage à Sentry dans l’UE ; la vérification des mises à jour est aussi active par défaut. La [politique de confidentialité](https://whispaste.de/en/privacy/) décrit en outre un abonnement optionnel WhisPaste Cloud, qui envoie l’audio à Soniox dans l’UE, ou à ElevenLabs aux États-Unis en cas de panne."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        rows: [
          {
            Application: "[Handy](/fr/power-local-llm/handy-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Application de dictée gratuite avec modèles Whisper ou Parakeet locaux"
          },
          {
            Application: "[AudioBud](/fr/power-local-llm/audiobud-review)",
            Plateformes: "Windows",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Dictée réservée à Windows, dérivée de Handy"
          },
          {
            Application: "[Vibe](/fr/power-local-llm/vibe-transcribe-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Transcrit des fichiers audio et vidéo au lieu de dicter dans des applications"
          }
        ],
        note: "Consultez la page de chaque application avant de choisir."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "WhisPaste est-il gratuit ?",
            a: "Oui, via GitHub, Homebrew, Scoop et Snap. Les versions Microsoft Store et Mac App Store sont un achat unique, et l’abonnement cloud est à part."
          },
          {
            q: "Quels ordinateurs sont pris en charge ?",
            a: "Windows 10 ou plus (x64), Mac Apple Silicon avec macOS 13 ou plus et Linux x86_64 avec Ubuntu 26.04 ou plus."
          },
          {
            q: "Combien de mémoire faut-il ?",
            a: "L’éditeur recommande au moins 8 Go de RAM ; la carte graphique est facultative."
          },
          {
            q: "Puis-je utiliser mon propre modèle vocal ?",
            a: "Oui. WhisPaste charge des modèles depuis Hugging Face, une adresse web ou des fichiers, et peut utiliser un serveur compatible OpenAI."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "WhisPaste convient à qui veut dicter au raccourci sur son ordinateur, avec ses propres modèles et des extras comme l’historique, les extraits et l’import de fichiers. Coupez statistiques et rapports de plantage si vous n’en voulez pas, et attendez-vous à une alerte de signature avec les fichiers GitHub sous Windows."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site de WhisPaste](https://whispaste.de/en/) : fonctions, téléchargements et versions boutique.",
          "[WhisPaste sur GitHub](https://github.com/whispaste/whispaste) : README, configuration, licence et versions.",
          "[Notes réseau](https://github.com/whispaste/whispaste/blob/main/NETWORK.md) : toutes les connexions de l’app.",
          "[Politique de confidentialité](https://whispaste.de/en/privacy/) : statistiques, plantages et services cloud.",
          "[Fiche Mac App Store](https://apps.apple.com/app/id6795319409) : prix et date de version.",
          "Toutes lues le 1er janvier 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis sur Handy](/fr/power-local-llm/handy-review)",
          "[Outils vocaux et audio locaux comparés](/fr/power-local-llm/local-llm-voice-audio-compared) : le guide comparatif de cette catégorie.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) : le catalogue complet des outils d’IA locale."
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
    title: "Reseña de WhisPaste: dictado local con tus propios modelos",
    seoTitle: "Reseña de WhisPaste: dictado con tus propios modelos",
    intro: "WhisPaste es una app de dictado con licencia MIT: pulsas un atajo, hablas y el texto se pega en la app que usas. Esta reseña cubre instalación, hardware, modelos locales, uso, problemas frecuentes, precios en tiendas, privacidad y alternativas, a partir de la web, el proyecto en GitHub y las fichas leídas el 1 de enero de 2027.",
    metaDescription: "Reseña de WhisPaste: dictado gratis con licencia MIT para Windows, Mac y Linux con Whisper, Parakeet o tus modelos. Instalación, precios y privacidad.",
    twitterDescription: "Reseña de WhisPaste: dictado gratis con licencia MIT para Windows, Mac y Linux con Whisper, Parakeet o tus modelos. Instalación, precios y privacidad.",
    audience: "Quien escribe mucho y quiere dictar en cualquier app con reconocimiento de voz en su propio equipo.",
    readTime: "5 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "reseña WhisPaste",
    targetKeywords: [
      "reseña WhisPaste",
      "whispaste app",
      "app de dictado local",
      "escritura por voz sin conexión",
      "dictado Whisper Parakeet"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**WhisPaste pega lo que dices donde está el cursor, transcrito en tu propio ordenador con Whisper o Parakeet, y además carga modelos de voz que tú le des.** Es gratis en GitHub con licencia MIT; la versión 1.5.8 es del 12 de diciembre de 2026. Las estadísticas de uso y los informes de fallos vienen activados y se desactivan en Ajustes, Privacidad.",
    quickAnswerTop: {
      es: {
        question: "¿WhisPaste envía mis grabaciones a algún sitio?",
        answer: "No con un motor local: según el creador, el audio y el texto se quedan entonces en tu equipo.",
        bullets: [
          "Motores locales Whisper y NVIDIA Parakeet, más tus propios modelos.",
          "Los motores en la nube opcionales reciben tu audio.",
          "Estadísticas e informes de fallos, sin audio ni texto, activos hasta que los desactives."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar WhisPaste",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es WhisPaste?",
        anchor: "what-is-whispaste"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Instalar y configurar WhisPaste",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware y sistema",
        anchor: "requirements"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-models"
      },
      {
        label: "Qué hace",
        anchor: "key-features"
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
            text: "WhisPaste convierte la voz en texto con un atajo y lo pega donde estés escribiendo."
          },
          {
            type: "plain-terms",
            text: "Mantienes o pulsas el atajo, dices una frase y poco después el texto aparece en tu correo, chat o documento."
          }
        ],
        items: [
          "Lo destacado: carga tus modelos de voz desde Hugging Face, una dirección web o archivos.",
          "Windows 10 o posterior, macOS 13 o posterior en Apple Silicon y Ubuntu 26.04 o posterior.",
          "Motores locales: Whisper (99 idiomas) y Parakeet (unos 25).",
          "Código bajo MIT, de Silvio Lindstedt y Maik Gräfendorf GbR, en Stendal (Alemania).",
          "Mantenimiento: versión 1.5.8 del 12 de diciembre de 2026; actualización en la Mac App Store del 13 de diciembre de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Sin prueba propia: PromptQuorum no ha instalado ni ejecutado WhisPaste. Lo dicho sobre precisión, velocidad y privacidad es afirmación del creador."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar WhisPaste",
        content: "**Revisa la privacidad antes de dictar: estadísticas e informes de fallos están activos hasta que los apagues.**",
        items: [
          "Según las [notas de red](https://github.com/whispaste/whispaste/blob/main/NETWORK.md), el audio y el texto nunca van incluidos y no se envían estadísticas ni informes de fallos antes del paso de privacidad del primer inicio.",
          "Los archivos de Windows en GitHub no están firmados, así que SmartScreen puede avisar; la versión de Microsoft Store sí está firmada.",
          "La versión para Mac exige Apple Silicon y las compilaciones actuales de Linux, Ubuntu 26.04 o posterior.",
          "Con un motor en la nube tu audio va a ese proveedor; lee sus condiciones antes de dictar algo confidencial.",
          "Alternativas: [Handy](/es/power-local-llm/handy-review), [AudioBud](/es/power-local-llm/audiobud-review) o Vibe (abajo)."
        ],
        note: "Fuentes leídas el 1 de enero de 2027."
      },
      overview: {
        id: "what-is-whispaste",
        title: "¿Qué es WhisPaste?",
        content: [
          "**WhisPaste es una herramienta de dictado de escritorio con historial de lo dicho.** Según el [sitio oficial](https://whispaste.de/es/), también importa archivos de audio y vídeo, guarda notas, fragmentos y un diccionario personal, y exporta a TXT, Markdown, CSV, JSON o DOCX.",
          "Un modo inteligente opcional reescribe el texto con un modelo local en macOS y Windows (experimental en Linux); está desactivado por defecto y necesita unos 3 GB para un modelo extra."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**WhisPaste es gratis desde GitHub y gestores de paquetes y se paga una vez en dos tiendas.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "GitHub, Homebrew, Scoop, Snap",
            "Cómo obtenerlo": "Gratis; según el desarrollador, comprarlo en la tienda no desbloquea nada ([descargar](https://github.com/whispaste/whispaste/releases/latest))"
          },
          {
            "Opción": "Mac App Store",
            "Cómo obtenerlo": "2,99 € pago único ([ficha](https://apps.apple.com/app/id6795319409))"
          },
          {
            "Opción": "Microsoft Store",
            "Cómo obtenerlo": "Pago único; la tienda muestra el precio ([ficha](https://apps.microsoft.com/detail/9p22jvkrq2v0))"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[página de descarga](https://whispaste.de/es/download/)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "[whispaste.de](https://whispaste.de/es/privacy/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[whispaste/whispaste](https://github.com/whispaste/whispaste), MIT"
          },
          {
            "Opción": "Todas las versiones",
            "Cómo obtenerlo": "[página de versiones](https://github.com/whispaste/whispaste/releases/latest)"
          }
        ],
        note: "Última versión: 1.5.8, del 12 de diciembre de 2026, en GitHub; la actualización de la Mac App Store es del 13 de diciembre de 2026. Precios consultados el 1 de enero de 2027."
      },
      setup: {
        id: "setup",
        title: "Instalar y configurar WhisPaste",
        content: "**Instala desde una tienda, un gestor de paquetes o GitHub y elige un modelo de voz.**",
        numberedItems: [
          "Descarga desde la [página de versiones](https://github.com/whispaste/whispaste/releases/latest), la [Microsoft Store](https://apps.microsoft.com/detail/9p22jvkrq2v0) o la [Mac App Store](https://apps.apple.com/app/id6795319409).",
          "O con un gestor de paquetes: `brew install --cask whispaste/tap/whispaste` en macOS, `scoop bucket add whispaste https://github.com/whispaste/scoop-bucket`, `scoop install whispaste` en Windows.",
          "Snap en Linux: `sudo snap install whispaste`, `sudo snap connect whispaste:audio-record`, `sudo snap connect whispaste:uinput`.",
          "En la pantalla de bienvenida, el botón de inicio descarga el modelo mostrado desde Hugging Face.",
          "En el paso de privacidad decide sobre estadísticas e informes de fallos.",
          "Pulsa Ctrl+Mayús+D (Mayús+Cmd+D en macOS), habla y suelta o vuelve a pulsar."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos de hardware y sistema",
        content: "**Se recomiendan al menos 8 GB de RAM; la tarjeta gráfica es opcional.**",
        items: [
          "Windows 10 o posterior (x64), macOS 13 o posterior en Apple Silicon, o Linux x86_64 con Ubuntu 26.04 o posterior.",
          "Los Mac con Intel, macOS 12 y Linux antiguos se quedan en la versión 1.4.2.",
          "En Linux el creador solo ha verificado Ubuntu.",
          "Espacio en disco para los modelos; el modelo opcional de Smart Mode necesita unos 3 GB más.",
          "Hay un paquete CUDA opcional para NVIDIA en las compilaciones de GitHub para Windows y Linux."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        content: "**El reconocimiento de voz se ejecuta por defecto en tu ordenador.**",
        items: [
          "**Whisper:** 99 idiomas, aceleración por GPU con Vulkan.",
          "**Parakeet:** unos 25 idiomas; el creador dice que es varias veces más rápido.",
          "**Tus modelos:** desde Hugging Face (búsqueda con tu permiso), una dirección web o archivos.",
          "**Tu servidor:** un endpoint compatible con OpenAI como LM Studio u Ollama para voz o Smart Mode.",
          "**Sin conexión:** descargado el modelo, la transcripción local no necesita red."
        ]
      },
      features: {
        id: "key-features",
        title: "Qué hace",
        content: [
          "**Las funciones siguientes provienen del sitio y de GitHub.**"
        ],
        items: [
          "**Atajo.** Ctrl+Mayús+D (Mayús+Comando+D en macOS), mantener o alternar, con pegado automático.",
          "**Motores locales.** Whisper y NVIDIA Parakeet; la tarjeta gráfica es opcional.",
          "**Nube opcional.** OpenAI o Deepgram con tu clave, tu propio punto compatible con OpenAI como LM Studio u Ollama, o el servicio de pago WhisPaste Cloud.",
          "**Archivos.** Transcribe audio y vídeo importados.",
          "**Automatización.** Una API local desactivada por defecto."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        items: [
          "**Correo y chat:** pulsa el atajo, di una frase y aparece en el cursor.",
          "**Archivos:** añade un audio o vídeo para transcribirlo, o ejecuta `whispaste --transcribe memo.mp3`.",
          "**Fragmentos:** di una palabra clave para insertar un texto guardado.",
          "**Smart Mode:** actívalo para limpiar, acortar o traducir en el equipo.",
          "**Scripts:** `whispaste --toggle` inicia o detiene un dictado desde tu propio atajo."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Snap sin conexiones:** sin `audio-record` no hay micrófono; sin `uinput` el texto solo se copia.",
          "**Atajo en Wayland sin asignar:** GNOME y KDE deben asignarlo; Ajustes explica el motivo, o crea un atajo del sistema para `whispaste --toggle`.",
          "**Dictado en varios idiomas:** elige idiomas favoritos; el creador lo añadió tras un aviso de un usuario ([issue #161](https://github.com/whispaste/whispaste/issues/161)).",
          "**«No se detectó audio» en 1.5.1:** lo causaba un micrófono lento al arrancar; actualiza a 1.5.2 o posterior ([issue #163](https://github.com/whispaste/whispaste/issues/163)).",
          "**Aviso de SmartScreen:** en las compilaciones de GitHub, «Más información» y «Ejecutar de todas formas», o usa la versión de la tienda."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Con un motor local, el creador afirma que el audio se queda en tu ordenador.** El historial se guarda en local.",
          "Salvo que las desactives, las estadísticas van al servidor Matomo del creador y los informes de fallos a Sentry en la UE; la búsqueda de actualizaciones también viene activa. La [política de privacidad](https://whispaste.de/en/privacy/) describe además una suscripción opcional, WhisPaste Cloud, que envía el audio a Soniox en la UE, o a ElevenLabs en EE. UU. si hay una caída."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            App: "[Handy](/es/power-local-llm/handy-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "App de dictado gratuita con modelos locales Whisper o Parakeet"
          },
          {
            App: "[AudioBud](/es/power-local-llm/audiobud-review)",
            Plataformas: "Windows",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Dictado solo para Windows, derivado de Handy"
          },
          {
            App: "[Vibe](/es/power-local-llm/vibe-transcribe-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Transcribe archivos de audio y vídeo en lugar de dictar en apps"
          }
        ],
        note: "Consulta la página de cada app antes de elegir."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿WhisPaste es gratis?",
            a: "Sí, desde GitHub, Homebrew, Scoop y Snap. Las versiones de Microsoft Store y Mac App Store son de pago único, y la suscripción a la nube va aparte."
          },
          {
            q: "¿Qué ordenadores admite?",
            a: "Windows 10 o posterior (x64), Mac con Apple Silicon y macOS 13 o posterior, y Linux x86_64 con Ubuntu 26.04 o posterior."
          },
          {
            q: "¿Cuánta memoria necesita?",
            a: "El creador recomienda al menos 8 GB de RAM; la tarjeta gráfica es opcional."
          },
          {
            q: "¿Puedo usar mi propio modelo de voz?",
            a: "Sí. WhisPaste carga modelos desde Hugging Face, una dirección web o archivos, y puede usar un servidor compatible con OpenAI."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "WhisPaste encaja con quien quiere dictar con un atajo en su propio ordenador, con sus modelos y extras como historial, fragmentos e importación de archivos. Desactiva estadísticas e informes de fallos si no los quieres y cuenta con un aviso de firma con los archivos de GitHub en Windows."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Web de WhisPaste](https://whispaste.de/en/): funciones, descargas y versiones de tienda.",
          "[WhisPaste en GitHub](https://github.com/whispaste/whispaste): README, requisitos, licencia y versiones.",
          "[Notas de red](https://github.com/whispaste/whispaste/blob/main/NETWORK.md): todas las conexiones de la app.",
          "[Política de privacidad](https://whispaste.de/en/privacy/): estadísticas, fallos y servicios en la nube.",
          "[Ficha de la Mac App Store](https://apps.apple.com/app/id6795319409): precio y fecha de versión.",
          "Todas leídas el 1 de enero de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Handy](/es/power-local-llm/handy-review)",
          "[Comparativa de herramientas locales de voz y audio](/es/power-local-llm/local-llm-voice-audio-compared): la guía comparativa de esta categoría.",
          "[Directorio de software LLM local](/es/directory): el catálogo completo de herramientas de IA local."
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
    title: "Análise do WhisPaste: ditado local com seus modelos",
    seoTitle: "Análise do WhisPaste: ditado com seus modelos",
    intro: "O WhisPaste é um app de ditado sob licença MIT: você aperta um atalho, fala e o texto é colado no aplicativo em uso. Esta análise cobre instalação, hardware, modelos locais, uso, problemas comuns, preços nas lojas, privacidade e alternativas, com base no site, no projeto no GitHub e nas páginas das lojas lidos em 1º de janeiro de 2027.",
    metaDescription: "Análise do WhisPaste: ditado grátis sob licença MIT para Windows, Mac e Linux com Whisper, Parakeet ou seus modelos. Instalação, preços e privacidade.",
    twitterDescription: "Análise do WhisPaste: ditado grátis sob licença MIT para Windows, Mac e Linux com Whisper, Parakeet ou seus modelos. Instalação, preços e privacidade.",
    audience: "Quem escreve muito e quer ditar em qualquer app com reconhecimento de voz no próprio computador.",
    readTime: "5 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "análise WhisPaste",
    targetKeywords: [
      "análise WhisPaste",
      "whispaste app",
      "app de ditado local",
      "digitação por voz offline",
      "ditado Whisper Parakeet"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**O WhisPaste cola o que você diz onde está o cursor, transcrito no seu próprio computador com Whisper ou Parakeet, e ainda carrega modelos de voz que você fornece.** É grátis no GitHub sob licença MIT; a versão 1.5.8 é de 12 de dezembro de 2026. Estatísticas de uso e relatórios de falha vêm ativados e podem ser desligados em Configurações, Privacidade.",
    quickAnswerTop: {
      pt: {
        question: "O WhisPaste envia minhas gravações para algum lugar?",
        answer: "Não com um motor local: segundo o fabricante, áudio e texto ficam então no seu aparelho.",
        bullets: [
          "Motores locais Whisper e NVIDIA Parakeet, além dos seus modelos.",
          "Motores de nuvem opcionais recebem seu áudio.",
          "Estatísticas e relatórios de falha, sem áudio nem texto, ficam ativos até você desligar."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar o WhisPaste",
        anchor: "before-you-install"
      },
      {
        label: "O que é o WhisPaste?",
        anchor: "what-is-whispaste"
      },
      {
        label: "Onde obter",
        anchor: "get-it"
      },
      {
        label: "Instalar e configurar o WhisPaste",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware e sistema",
        anchor: "requirements"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-models"
      },
      {
        label: "O que ele faz",
        anchor: "key-features"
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
        label: "Leitura relacionada",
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
            text: "O WhisPaste transforma fala em texto com um atalho e o cola onde você está escrevendo."
          },
          {
            type: "plain-terms",
            text: "Você segura ou pressiona o atalho, diz uma frase e logo o texto aparece no e-mail, no chat ou no documento."
          }
        ],
        items: [
          "Destaque: carregue seus modelos de voz do Hugging Face, de um endereço web ou de arquivos.",
          "Windows 10 ou superior, macOS 13 ou superior em Apple Silicon e Ubuntu 26.04 ou superior.",
          "Motores locais: Whisper (99 idiomas) e Parakeet (cerca de 25).",
          "Código sob MIT, de Silvio Lindstedt e Maik Gräfendorf GbR, em Stendal, Alemanha.",
          "Manutenção: versão 1.5.8 de 12 de dezembro de 2026; atualização na Mac App Store de 13 de dezembro de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Sem teste próprio: a PromptQuorum não instalou nem executou o WhisPaste. As informações sobre precisão, velocidade e privacidade são do fabricante."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o WhisPaste",
        content: "**Confira a privacidade antes de ditar: estatísticas e relatórios de falha ficam ativos até você desligar.**",
        items: [
          "Segundo as [notas de rede](https://github.com/whispaste/whispaste/blob/main/NETWORK.md), áudio e texto nunca fazem parte deles e nenhuma estatística ou relatório de falha é enviado antes da etapa de privacidade do primeiro uso.",
          "Os arquivos de Windows no GitHub não são assinados, então o SmartScreen pode avisar; a versão da Microsoft Store é assinada.",
          "A versão para Mac exige Apple Silicon e as builds atuais de Linux, Ubuntu 26.04 ou superior.",
          "Com um motor de nuvem, o áudio vai para o provedor; leia os termos antes de ditar algo confidencial.",
          "Alternativas: [Handy](/pt/power-local-llm/handy-review), [AudioBud](/pt/power-local-llm/audiobud-review) ou Vibe (abaixo)."
        ],
        note: "Fontes lidas em 1º de janeiro de 2027."
      },
      overview: {
        id: "what-is-whispaste",
        title: "O que é o WhisPaste?",
        content: [
          "**O WhisPaste é uma ferramenta de ditado de desktop com histórico do que foi dito.** Segundo o [site oficial](https://whispaste.de/pt/), ele também importa arquivos de áudio e vídeo, guarda notas, trechos e um dicionário pessoal e exporta em TXT, Markdown, CSV, JSON ou DOCX.",
          "Um modo inteligente opcional reescreve o texto com um modelo local no macOS e no Windows (experimental no Linux); vem desligado e precisa de cerca de 3 GB para um modelo extra."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Onde obter",
        content: [
          "**O WhisPaste é grátis pelo GitHub e por gerenciadores de pacotes e pago uma única vez em duas lojas.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "GitHub, Homebrew, Scoop, Snap",
            "Como obter": "Grátis; segundo o desenvolvedor, comprar na loja não libera nada ([baixar](https://github.com/whispaste/whispaste/releases/latest))"
          },
          {
            "Opção": "Mac App Store",
            "Como obter": "R$ 19,90 uma vez ([página](https://apps.apple.com/app/id6795319409))"
          },
          {
            "Opção": "Microsoft Store",
            "Como obter": "Compra única; a loja mostra o preço ([página](https://apps.microsoft.com/detail/9p22jvkrq2v0))"
          },
          {
            "Opção": "Site",
            "Como obter": "[página de download](https://whispaste.de/pt/download/)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[whispaste.de](https://whispaste.de/pt/privacy/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[whispaste/whispaste](https://github.com/whispaste/whispaste), MIT"
          },
          {
            "Opção": "Todas as versões",
            "Como obter": "[página de releases](https://github.com/whispaste/whispaste/releases/latest)"
          }
        ],
        note: "Versão mais recente: 1.5.8, de 12 de dezembro de 2026, no GitHub; a atualização na Mac App Store é de 13 de dezembro de 2026. Preços lidos em 1º de janeiro de 2027."
      },
      setup: {
        id: "setup",
        title: "Instalar e configurar o WhisPaste",
        content: "**Instale por uma loja, um gerenciador de pacotes ou pelo GitHub e escolha um modelo de voz.**",
        numberedItems: [
          "Baixe pela [página de versões](https://github.com/whispaste/whispaste/releases/latest), pela [Microsoft Store](https://apps.microsoft.com/detail/9p22jvkrq2v0) ou pela [Mac App Store](https://apps.apple.com/app/id6795319409).",
          "Ou por gerenciador de pacotes: `brew install --cask whispaste/tap/whispaste` no macOS, `scoop bucket add whispaste https://github.com/whispaste/scoop-bucket`, `scoop install whispaste` no Windows.",
          "Snap no Linux: `sudo snap install whispaste`, `sudo snap connect whispaste:audio-record`, `sudo snap connect whispaste:uinput`.",
          "Na tela de boas-vindas, o botão de iniciar baixa o modelo mostrado do Hugging Face.",
          "Na etapa de privacidade, decida sobre estatísticas e relatórios de falha.",
          "Aperte Ctrl+Shift+D (Shift+Command+D no macOS), fale e solte ou aperte de novo."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos de hardware e sistema",
        content: "**Recomendam-se pelo menos 8 GB de RAM; placa de vídeo é opcional.**",
        items: [
          "Windows 10 ou superior (x64), macOS 13 ou superior em Apple Silicon, ou Linux x86_64 com Ubuntu 26.04 ou superior.",
          "Macs Intel, macOS 12 e Linux mais antigos ficam na versão 1.4.2.",
          "No Linux, o fabricante verificou apenas o Ubuntu.",
          "Espaço em disco para os modelos; o modelo opcional do Smart Mode pede cerca de 3 GB a mais.",
          "Há um pacote CUDA opcional para NVIDIA nas builds do GitHub para Windows e Linux."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        content: "**O reconhecimento de fala roda por padrão no seu computador.**",
        items: [
          "**Whisper:** 99 idiomas, aceleração de GPU via Vulkan.",
          "**Parakeet:** cerca de 25 idiomas; o fabricante diz ser várias vezes mais rápido.",
          "**Seus modelos:** do Hugging Face (busca com sua permissão), de um endereço web ou de arquivos.",
          "**Seu servidor:** um endpoint compatível com OpenAI, como LM Studio ou Ollama, para voz ou Smart Mode.",
          "**Offline:** com o modelo baixado, a transcrição local não precisa de rede."
        ]
      },
      features: {
        id: "key-features",
        title: "O que ele faz",
        content: [
          "**Os recursos a seguir vêm do site e do GitHub.**"
        ],
        items: [
          "**Atalho.** Ctrl+Shift+D (Shift+Command+D no macOS), segurar ou alternar, com colagem automática.",
          "**Motores locais.** Whisper e NVIDIA Parakeet; placa de vídeo é opcional.",
          "**Nuvem opcional.** OpenAI ou Deepgram com sua chave, um endpoint compatível com OpenAI como LM Studio ou Ollama, ou o pago WhisPaste Cloud.",
          "**Arquivos.** Transcreve áudio e vídeo importados.",
          "**Automação.** Uma API local desligada por padrão."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        items: [
          "**E-mail e chat:** aperte o atalho, diga uma frase e ela aparece no cursor.",
          "**Arquivos:** adicione um áudio ou vídeo para transcrever, ou rode `whispaste --transcribe memo.mp3`.",
          "**Trechos:** diga uma palavra-gatilho para inserir um texto salvo.",
          "**Smart Mode:** ligue para limpar, encurtar ou traduzir no aparelho.",
          "**Scripts:** `whispaste --toggle` inicia ou para um ditado pelo seu atalho."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Snap sem conexões:** sem `audio-record` não há microfone; sem `uinput` o texto só é copiado.",
          "**Atalho no Wayland não vinculado:** GNOME e KDE precisam vinculá-lo; as configurações mostram o motivo, ou crie um atalho do sistema para `whispaste --toggle`.",
          "**Ditado em vários idiomas:** escolha idiomas favoritos; o fabricante acrescentou isso após o relato de um usuário ([issue #161](https://github.com/whispaste/whispaste/issues/161)).",
          "**“Nenhum áudio detectado” na 1.5.1:** um microfone lento para acordar causava isso; atualize para 1.5.2 ou superior ([issue #163](https://github.com/whispaste/whispaste/issues/163)).",
          "**Aviso do SmartScreen:** nas builds do GitHub, “Mais informações” e “Executar assim mesmo”, ou use a versão da loja."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Com um motor local, o fabricante diz que o áudio fica no seu computador.** O histórico é guardado localmente.",
          "Se não forem desligadas, as estatísticas vão para o servidor Matomo do fabricante e os relatórios de falha para a Sentry na UE; a busca por atualizações também vem ligada. A [política de privacidade](https://whispaste.de/en/privacy/) descreve ainda uma assinatura opcional, WhisPaste Cloud, que envia o áudio à Soniox na UE, ou à ElevenLabs nos EUA em caso de falha."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        rows: [
          {
            App: "[Handy](/pt/power-local-llm/handy-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "App de ditado grátis com modelos locais Whisper ou Parakeet"
          },
          {
            App: "[AudioBud](/pt/power-local-llm/audiobud-review)",
            Plataformas: "Windows",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Ditado só para Windows, derivado do Handy"
          },
          {
            App: "[Vibe](/pt/power-local-llm/vibe-transcribe-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Transcreve arquivos de áudio e vídeo em vez de ditar em apps"
          }
        ],
        note: "Confira a página de cada app antes de escolher."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O WhisPaste é grátis?",
            a: "Sim, pelo GitHub, Homebrew, Scoop e Snap. As versões da Microsoft Store e da Mac App Store são compra única, e a assinatura de nuvem é à parte."
          },
          {
            q: "Quais computadores são compatíveis?",
            a: "Windows 10 ou superior (x64), Macs Apple Silicon com macOS 13 ou superior e Linux x86_64 com Ubuntu 26.04 ou superior."
          },
          {
            q: "Quanta memória é necessária?",
            a: "O fabricante recomenda pelo menos 8 GB de RAM; placa de vídeo é opcional."
          },
          {
            q: "Posso usar meu próprio modelo de voz?",
            a: "Sim. O WhisPaste carrega modelos do Hugging Face, de um endereço web ou de arquivos e pode usar um servidor compatível com OpenAI."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O WhisPaste serve a quem quer ditar por atalho no próprio computador, com seus modelos e extras como histórico, trechos e importação de arquivos. Desligue estatísticas e relatórios de falha se não os quiser e espere um aviso de assinatura com os arquivos do GitHub no Windows."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do WhisPaste](https://whispaste.de/en/): recursos, downloads e versões de loja.",
          "[WhisPaste no GitHub](https://github.com/whispaste/whispaste): README, requisitos, licença e versões.",
          "[Notas de rede](https://github.com/whispaste/whispaste/blob/main/NETWORK.md): todas as conexões do app.",
          "[Política de privacidade](https://whispaste.de/en/privacy/): estatísticas, falhas e serviços de nuvem.",
          "[Página na Mac App Store](https://apps.apple.com/app/id6795319409): preço e data da versão.",
          "Todas lidas em 1º de janeiro de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Análise do Handy](/pt/power-local-llm/handy-review)",
          "[Comparativo de ferramentas locais de voz e áudio](/pt/power-local-llm/local-llm-voice-audio-compared): o guia comparativo desta categoria.",
          "[Diretório de software LLM local](/pt/directory): o catálogo completo de ferramentas de IA local."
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
    title: "WhisPasteレビュー：自分のモデルでローカル音声入力",
    seoTitle: "WhisPasteレビュー：自分のモデルで音声入力",
    intro: "WhisPasteはMITライセンスの音声入力アプリです。ホットキーを押して話すと、使用中のアプリに文字が貼り付けられます。本レビューでは、2027年1月1日に確認した公式サイト、GitHub、ストア掲載情報をもとに、導入、必要な環境、ローカルモデル、使い方、よくある問題、価格、プライバシー、代替を扱います。",
    metaDescription: "WhisPasteレビュー。Windows、Mac、Linux向けのMITライセンス音声入力アプリ。WhisperやParakeet、自分のモデルが使えます。導入手順、ストア価格、プライバシーを解説します。",
    twitterDescription: "WhisPasteレビュー。Windows、Mac、Linux向けのMITライセンス音声入力アプリ。WhisperやParakeet、自分のモデルが使えます。導入手順、ストア価格、プライバシーを解説します。",
    audience: "文章をよく書き、手元のパソコンの音声認識でどのアプリにも入力したい人向け。",
    readTime: "5分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "WhisPaste レビュー",
    targetKeywords: [
      "WhisPaste レビュー",
      "whispaste アプリ",
      "ローカル 音声入力",
      "オフライン 音声入力",
      "Whisper Parakeet 音声入力"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**WhisPasteは、話した内容を自分のPC上のWhisperやParakeetで文字にしてカーソル位置に貼り付け、持ち込みの音声モデルも読み込めます。** GitHub版はMITライセンスで無料、バージョン1.5.8は2026年12月12日付です。利用統計とクラッシュレポートは初期設定でオンで、設定のプライバシーからオフにできます。",
    quickAnswerTop: {
      ja: {
        question: "WhisPasteは録音をどこかに送りますか？",
        answer: "ローカルエンジンなら送りません。メーカーによれば、音声と文字は端末内に残ります。",
        bullets: [
          "ローカルエンジンはWhisperとNVIDIA Parakeet。自分のモデルも使えます。",
          "任意のクラウドエンジンには音声が送られます。",
          "音声や文字を含まない統計とクラッシュレポートは、オフにするまで有効です。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "すぐわかる回答",
        anchor: "quick-answer"
      },
      {
        label: "WhisPasteをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "WhisPasteとは",
        anchor: "what-is-whispaste"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "WhisPasteのインストールと設定",
        anchor: "setup"
      },
      {
        label: "ハードウェアとシステム要件",
        anchor: "requirements"
      },
      {
        label: "ローカルモデルの対応",
        anchor: "local-models"
      },
      {
        label: "主な機能",
        anchor: "key-features"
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
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "WhisPasteはショートカットで音声を文章にし、入力中の場所に貼り付けます。"
          },
          {
            type: "plain-terms",
            text: "ショートカットを押して一文を話すと、少し後にメールやチャット、文書に文章が入ります。"
          }
        ],
        items: [
          "特長：Hugging Face、ウェブアドレス、ファイルから自分の音声モデルを読み込めます。",
          "Windows 10以降、Apple SiliconのmacOS 13以降、Ubuntu 26.04以降で動作します。",
          "ローカルエンジン：Whisper（99言語）とParakeet（約25言語）。",
          "ソースコードはMIT。開発はドイツ・シュテンダールのSilvio Lindstedt and Maik Gräfendorf GbR。",
          "更新状況：2026年12月12日のバージョン1.5.8。Mac App Storeは2026年12月13日に更新。"
        ],
        callouts: [
          {
            type: "note",
            text: "実機テストは行っていません。PromptQuorumはWhisPasteをインストールも実行もしていません。精度、速度、プライバシーの説明はメーカーの主張です。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "WhisPasteをインストールする前に",
        content: "**話し始める前にプライバシー設定を確認してください。統計とクラッシュレポートは、オフにするまで有効です。**",
        items: [
          "[ネットワーク説明](https://github.com/whispaste/whispaste/blob/main/NETWORK.md)によれば、音声や文字は含まれず、初回起動のプライバシー画面より前に、統計やクラッシュレポートは送信されません。",
          "GitHubのWindows版は署名がなく、SmartScreenの警告が出ることがあります。Microsoft Store版は署名されています。",
          "Mac版はApple Silicon、現行のLinux版はUbuntu 26.04以降が必要です。",
          "クラウドエンジンでは音声が提供元に送られます。機密の内容は規約を確認してから話してください。",
          "代替：[Handy](/ja/power-local-llm/handy-review)、[AudioBud](/ja/power-local-llm/audiobud-review)、下の表のVibe。"
        ],
        note: "情報の確認日：2027年1月1日。"
      },
      overview: {
        id: "what-is-whispaste",
        title: "WhisPasteとは",
        content: [
          "**WhisPasteは、話した内容の履歴を残せるデスクトップ用の音声入力ツールです。** [公式サイト](https://whispaste.de/en/)によると、音声・動画ファイルの読み込み、メモ、定型文、個人辞書にも対応し、TXT、Markdown、CSV、JSON、DOCXで書き出せます。",
          "任意のスマートモードはローカルモデルで文章を整えます（macOSとWindows、Linuxは実験的）。初期設定はオフで、追加モデルに約3 GBが必要です。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**GitHubやパッケージ管理では無料で、2つのアプリストアでは買い切りです。**"
        ],
        columns: [
          "項目",
          "入手先・内容"
        ],
        rows: [
          {
            "項目": "GitHub、Homebrew、Scoop、Snap",
            "入手先・内容": "無料。開発者によると、ストアで購入しても機能は増えません ([ダウンロード](https://github.com/whispaste/whispaste/releases/latest))"
          },
          {
            "項目": "Mac App Store",
            "入手先・内容": "¥500（買い切り、[掲載ページ](https://apps.apple.com/app/id6795319409)）"
          },
          {
            "項目": "Microsoft Store",
            "入手先・内容": "買い切り。価格はストアに表示されます（[掲載ページ](https://apps.microsoft.com/detail/9p22jvkrq2v0)）"
          },
          {
            "項目": "公式サイト",
            "入手先・内容": "[ダウンロードページ](https://whispaste.de/en/download/)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手先・内容": "[whispaste.de](https://whispaste.de/en/privacy/)"
          },
          {
            "項目": "ソースコード",
            "入手先・内容": "[whispaste/whispaste](https://github.com/whispaste/whispaste)、MIT"
          },
          {
            "項目": "全リリース",
            "入手先・内容": "[リリースページ](https://github.com/whispaste/whispaste/releases/latest)"
          }
        ],
        note: "最新リリースはGitHubの1.5.8（2026年12月12日）で、Mac App Storeの更新は2026年12月13日付です。価格は2027年1月1日に確認しました。"
      },
      setup: {
        id: "setup",
        title: "WhisPasteのインストールと設定",
        content: "**ストア、パッケージ管理ツール、GitHubのいずれかから入れ、音声モデルを選びます。**",
        numberedItems: [
          "[リリースページ](https://github.com/whispaste/whispaste/releases/latest)、[Microsoft Store](https://apps.microsoft.com/detail/9p22jvkrq2v0)、[Mac App Store](https://apps.apple.com/app/id6795319409)のいずれかから入手します。",
          "パッケージ管理ツールも使えます。macOSは`brew install --cask whispaste/tap/whispaste`、Windowsは`scoop bucket add whispaste https://github.com/whispaste/scoop-bucket`, `scoop install whispaste`。",
          "LinuxのSnap：`sudo snap install whispaste`, `sudo snap connect whispaste:audio-record`, `sudo snap connect whispaste:uinput`。",
          "ようこそ画面の開始ボタンを押すと、表示されている音声モデルがHugging Faceからダウンロードされます。",
          "プライバシー画面で統計とクラッシュレポートの扱いを決めます。",
          "Ctrl+Shift+D（macOSはShift+Command+D）を押して話し、離すか、もう一度押します。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "ハードウェアとシステム要件",
        content: "**RAMは8GB以上が推奨です。グラフィックボードは必須ではありません。**",
        items: [
          "Windows 10以降（x64）、Apple SiliconのmacOS 13以降、またはUbuntu 26.04以降のLinux x86_64。",
          "Intel Mac、macOS 12、古いLinuxはバージョン1.4.2のままです。",
          "Linuxでメーカーが確認しているのはUbuntuのみです。",
          "音声モデル分の空き容量が必要です。任意のSmart Mode用モデルは約3GB追加です。",
          "GitHub版のWindowsとLinuxには、NVIDIA向けの任意のCUDAパックがあります。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデルの対応",
        content: "**音声認識は初期状態で自分のPC上で動きます。**",
        items: [
          "**Whisper：** 99言語。VulkanによるGPU高速化。",
          "**Parakeet：** 約25言語。メーカーは数倍速いと説明しています。",
          "**自分のモデル：** Hugging Face（検索は同意後）、ウェブアドレス、ファイルから読み込めます。",
          "**自分のサーバー：** LM StudioやOllamaなどOpenAI互換の接続先を音声認識やSmart Modeに使えます。",
          "**オフライン：** モデル取得後のローカル認識にネットワークは不要です。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: [
          "**以下は公式サイトとGitHubに記載の機能です。**"
        ],
        items: [
          "**ショートカット。** Ctrl+Shift+D（macOSはShift+Command+D）。押し続けるか切り替え式で、自動で貼り付けます。",
          "**ローカルエンジン。** WhisperとNVIDIA Parakeet。GPUは任意です。",
          "**任意のクラウド。** 自分のキーでOpenAIやDeepgram、LM StudioやOllamaなどのOpenAI互換の接続先、または有料のWhisPaste Cloud。",
          "**ファイル。** 読み込んだ音声・動画の文字起こし。",
          "**自動化。** 初期設定で無効のローカルAPI。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用例",
        items: [
          "**メールとチャット：** ホットキーを押して話すと、カーソル位置に入力されます。",
          "**ファイル：** 音声や動画を追加して文字起こしするか、`whispaste --transcribe memo.mp3`を実行します。",
          "**定型文：** トリガーの言葉で保存した文章を展開します。",
          "**Smart Mode：** 端末内で整形、短縮、翻訳をしたいときにオンにします。",
          "**スクリプト：** `whispaste --toggle`で自分のショートカットから開始・停止できます。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるミス",
        items: [
          "**Snapの接続忘れ：** `audio-record`がないとマイクが使えず、`uinput`がないと文字はコピーされるだけです。",
          "**Waylandでホットキー未登録：** GNOMEやKDEで登録が必要です。設定に理由が表示されます。または`whispaste --toggle`をシステムのショートカットにします。",
          "**複数言語の音声入力：** お気に入り言語を指定します。利用者の報告を受けてメーカーが追加しました（[issue #161](https://github.com/whispaste/whispaste/issues/161)）。",
          "**1.5.1の「No audio detected」：** マイクの起動の遅さが原因でした。1.5.2以降に更新します（[issue #163](https://github.com/whispaste/whispaste/issues/163)）。",
          "**SmartScreenの警告：** GitHub版は「詳細情報」から「実行」を選ぶか、ストア版を使います。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**ローカルエンジンでは、メーカーによれば音声はPC内にとどまります。** 履歴もローカルに保存されます。",
          "オフにしない限り、統計はメーカーのMatomoサーバーへ、クラッシュレポートはEUのSentryへ送られます。更新確認も初期状態でオンです。[プライバシーポリシー](https://whispaste.de/en/privacy/)には任意のWhisPaste Cloud定期購入の記載もあり、音声はEUのSoniox、障害時は米国のElevenLabsに送られます。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "アプリ",
          "対応OS",
          "価格・ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Handy](/ja/power-local-llm/handy-review)",
            "対応OS": "Mac, Windows, Linux",
            "価格・ライセンス": "無料 / MIT",
            "主な違い": "ローカルのWhisperやParakeetを使う無料の音声入力アプリ"
          },
          {
            "アプリ": "[AudioBud](/ja/power-local-llm/audiobud-review)",
            "対応OS": "Windows",
            "価格・ライセンス": "無料 / MIT",
            "主な違い": "Handyから派生したWindows専用の音声入力アプリ"
          },
          {
            "アプリ": "[Vibe](/ja/power-local-llm/vibe-transcribe-review)",
            "対応OS": "Mac, Windows, Linux",
            "価格・ライセンス": "無料 / MIT",
            "主な違い": "アプリへの入力ではなく音声・動画ファイルを文字起こしするツール"
          }
        ],
        note: "選ぶ前に各アプリのページを確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "WhisPasteは無料ですか？",
            a: "はい。GitHub、Homebrew、Scoop、Snapから無料で使えます。Microsoft StoreとMac App Store版は買い切りで、クラウドの定期購入は別です。"
          },
          {
            q: "対応するコンピューターは？",
            a: "Windows 10以降（x64）、macOS 13以降のApple Silicon Mac、Ubuntu 26.04以降のx86_64 Linuxです。"
          },
          {
            q: "必要なメモリは？",
            a: "メーカーは8GB以上を推奨しています。グラフィックボードは任意です。"
          },
          {
            q: "自分の音声モデルは使えますか？",
            a: "はい。Hugging Face、ウェブアドレス、ファイルから読み込めるほか、OpenAI互換サーバーも使えます。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "自分のPCでホットキー音声入力をしたい人で、自分のモデルや履歴、定型文、ファイル取り込みも欲しい人にWhisPasteは合います。不要なら統計とクラッシュレポートをオフにしてください。WindowsのGitHub版では署名に関する警告が出ます。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[WhisPaste公式サイト](https://whispaste.de/en/)：機能、ダウンロード、ストア版。",
          "[GitHubのWhisPaste](https://github.com/whispaste/whispaste)：README、要件、ライセンス、リリース。",
          "[ネットワーク説明](https://github.com/whispaste/whispaste/blob/main/NETWORK.md)：アプリの全通信先。",
          "[プライバシーポリシー](https://whispaste.de/en/privacy/)：統計、クラッシュレポート、クラウドサービス。",
          "[Mac App Storeの掲載ページ](https://apps.apple.com/app/id6795319409)：価格と更新日。",
          "いずれも2027年1月1日に確認。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Handyレビュー](/ja/power-local-llm/handy-review)",
          "[ローカル音声・オーディオツール比較](/ja/power-local-llm/local-llm-voice-audio-compared)：このカテゴリの比較ガイドです。",
          "[ローカルLLMソフトウェア一覧](/ja/directory)：ローカルAIツールの総合カタログです。"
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
    title: "WhisPaste 评测：用自己的模型做本地语音输入",
    seoTitle: "WhisPaste 评测：支持自带模型的语音输入",
    intro: "WhisPaste 是一款采用 MIT 许可的语音输入应用：按下快捷键说话，文字会粘贴到当前应用。本评测依据 2027 年 1 月 1 日查阅的官网、GitHub 项目和商店页面，介绍安装、硬件要求、本地模型、用法、常见问题、价格、隐私和替代应用。",
    metaDescription: "WhisPaste 评测：适用于 Windows、Mac、Linux 的 MIT 许可语音输入应用，支持 Whisper、Parakeet 和自带模型。本文介绍安装步骤、商店价格与隐私设置。",
    twitterDescription: "WhisPaste 评测：适用于 Windows、Mac、Linux 的 MIT 许可语音输入应用，支持 Whisper、Parakeet 和自带模型。本文介绍安装步骤、商店价格与隐私设置。",
    audience: "经常打字、想用本机语音识别在任意应用里口述的用户。",
    readTime: "阅读约5分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "WhisPaste 评测",
    targetKeywords: [
      "WhisPaste 评测",
      "whispaste 应用",
      "本地语音输入",
      "离线语音打字",
      "Whisper Parakeet 听写"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**WhisPaste 用你电脑上的 Whisper 或 Parakeet 把说的话转成文字并粘贴到光标处，还能加载你自己提供的语音模型。** GitHub 版本按 MIT 许可免费提供；1.5.8 版发布于 2026 年 12 月 12 日。使用统计和崩溃报告默认开启，可在“设置”的隐私部分关闭。",
    quickAnswerTop: {
      zh: {
        question: "WhisPaste 会把录音发到别处吗？",
        answer: "使用本地引擎时不会：据开发者称，音频和文字都留在你的设备上。",
        bullets: [
          "本地引擎为 Whisper 和 NVIDIA Parakeet，也可用自己的模型。",
          "可选的云端引擎会收到你的音频。",
          "不含音频和文字的统计与崩溃报告在关闭前一直开启。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装 WhisPaste 之前",
        anchor: "before-you-install"
      },
      {
        label: "WhisPaste 是什么？",
        anchor: "what-is-whispaste"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "安装与设置 WhisPaste",
        anchor: "setup"
      },
      {
        label: "硬件与系统要求",
        anchor: "requirements"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "功能",
        anchor: "key-features"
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
        label: "竞品与替代方案",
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
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "WhisPaste 用快捷键把语音变成文字，并粘贴到你正在输入的位置。"
          },
          {
            type: "plain-terms",
            text: "按住或按下快捷键说一句话，稍后文字就出现在邮件、聊天或文档里。"
          }
        ],
        items: [
          "亮点：可从 Hugging Face、网址或本地文件加载自己的语音模型。",
          "支持 Windows 10 及以上、Apple Silicon 上的 macOS 13 及以上、Ubuntu 26.04 及以上。",
          "本地引擎：Whisper（99 种语言）和 Parakeet（约 25 种）。",
          "源代码采用 MIT 许可，开发者为德国施滕达尔的 Silvio Lindstedt and Maik Gräfendorf GbR。",
          "维护：2026 年 12 月 12 日的 1.5.8 版；Mac App Store 于 2026 年 12 月 13 日更新。"
        ],
        callouts: [
          {
            type: "note",
            text: "未经实测：PromptQuorum 没有安装或运行过 WhisPaste。关于准确度、速度和隐私的说法均来自开发者。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 WhisPaste 之前",
        content: "**听写前请先检查隐私设置：统计和崩溃报告在你关闭前一直开启。**",
        items: [
          "据[网络说明](https://github.com/whispaste/whispaste/blob/main/NETWORK.md)，其中从不包含音频和文字，首次启动的隐私步骤之前不会发送统计或崩溃报告。",
          "GitHub 上的 Windows 文件没有代码签名，SmartScreen 可能提示警告；Microsoft Store 版本已签名。",
          "Mac 版需要 Apple Silicon，当前 Linux 版需要 Ubuntu 26.04 或更高。",
          "使用云端引擎时音频会发给该服务商；听写机密内容前请阅读其条款。",
          "替代应用：[Handy](/zh/power-local-llm/handy-review)、[AudioBud](/zh/power-local-llm/audiobud-review)，以及下表中的 Vibe。"
        ],
        note: "资料查阅日期：2027 年 1 月 1 日。"
      },
      overview: {
        id: "what-is-whispaste",
        title: "WhisPaste 是什么？",
        content: [
          "**WhisPaste 是带口述历史记录的桌面语音输入工具。** [官网](https://whispaste.de/zh/)称还可导入音视频文件，管理笔记、常用片段和个人词典，并导出 TXT、Markdown、CSV、JSON 或 DOCX。",
          "可选的智能模式用本地模型改写文字（macOS 和 Windows，Linux 为实验性），默认关闭，额外模型约需 3 GB。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**WhisPaste 经 GitHub 和包管理器免费提供，在两个应用商店为一次性付费。**"
        ],
        columns: [
          "项目",
          "获取方式"
        ],
        rows: [
          {
            "项目": "GitHub、Homebrew、Scoop、Snap",
            "获取方式": "免费；开发者称在商店购买不会解锁任何功能 ([下载](https://github.com/whispaste/whispaste/releases/latest))"
          },
          {
            "项目": "Mac App Store",
            "获取方式": "一次性 US $2.99（[商店页面](https://apps.apple.com/app/id6795319409)）"
          },
          {
            "项目": "Microsoft Store",
            "获取方式": "一次性购买，价格以商店显示为准（[商店页面](https://apps.microsoft.com/detail/9p22jvkrq2v0)）"
          },
          {
            "项目": "官网",
            "获取方式": "[下载页面](https://whispaste.de/zh/download/)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[whispaste.de](https://whispaste.de/zh/privacy/)"
          },
          {
            "项目": "源代码",
            "获取方式": "[whispaste/whispaste](https://github.com/whispaste/whispaste)，MIT"
          },
          {
            "项目": "全部版本",
            "获取方式": "[发布页面](https://github.com/whispaste/whispaste/releases/latest)"
          }
        ],
        note: "最新版本为 GitHub 上 2026 年 12 月 12 日的 1.5.8；Mac App Store 更新日期为 2026 年 12 月 13 日。价格于 2027 年 1 月 1 日查阅。"
      },
      setup: {
        id: "setup",
        title: "安装与设置 WhisPaste",
        content: "**从应用商店、包管理器或 GitHub 安装，然后选择语音模型。**",
        numberedItems: [
          "从[发布页面](https://github.com/whispaste/whispaste/releases/latest)、[Microsoft Store](https://apps.microsoft.com/detail/9p22jvkrq2v0) 或 [Mac App Store](https://apps.apple.com/app/id6795319409) 获取。",
          "也可用包管理器：macOS 用 `brew install --cask whispaste/tap/whispaste`，Windows 用 `scoop bucket add whispaste https://github.com/whispaste/scoop-bucket`, `scoop install whispaste`。",
          "Linux Snap：`sudo snap install whispaste`, `sudo snap connect whispaste:audio-record`, `sudo snap connect whispaste:uinput`。",
          "在欢迎页点击开始后，会从 Hugging Face 下载页面所示的语音模型。",
          "在隐私步骤中决定是否发送统计和崩溃报告。",
          "按 Ctrl+Shift+D（macOS 为 Shift+Command+D），说话后松开或再按一次。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "硬件与系统要求",
        content: "**建议至少 8 GB 内存；显卡不是必需的。**",
        items: [
          "Windows 10 及以上（x64）、Apple Silicon 上的 macOS 13 及以上，或 Ubuntu 26.04 及以上的 Linux x86_64。",
          "Intel Mac、macOS 12 和较旧的 Linux 停留在 1.4.2 版。",
          "Linux 上开发者只验证过 Ubuntu。",
          "语音模型需要磁盘空间；可选的 Smart Mode 模型另需约 3 GB。",
          "GitHub 版（Windows 和 Linux）提供面向 NVIDIA 显卡的可选 CUDA 包。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: "**语音识别默认在你自己的电脑上运行。**",
        items: [
          "**Whisper：** 99 种语言，通过 Vulkan 使用 GPU 加速。",
          "**Parakeet：** 约 25 种语言；开发者称速度快数倍。",
          "**自带模型：** 从 Hugging Face（同意后可搜索）、网址或本地文件加载。",
          "**自有服务器：** 语音识别或 Smart Mode 可连接 LM Studio、Ollama 等 OpenAI 兼容接口。",
          "**离线：** 模型下载完成后，本地转写无需网络。"
        ]
      },
      features: {
        id: "key-features",
        title: "功能",
        content: [
          "**以下功能来自官网和 GitHub。**"
        ],
        items: [
          "**快捷键。** Ctrl+Shift+D（macOS 为 Shift+Command+D），按住说话或开关模式，自动粘贴。",
          "**本地引擎。** Whisper 与 NVIDIA Parakeet；独立显卡可选。",
          "**可选云端。** 使用自己的密钥接入 OpenAI 或 Deepgram，自建 OpenAI 兼容端点（如 LM Studio、Ollama），或付费的 WhisPaste Cloud。",
          "**文件。** 转写导入的音视频。",
          "**自动化。** 默认关闭的本地 API。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "**邮件和聊天：** 按快捷键说一句话，文字出现在光标处。",
          "**文件：** 添加音频或视频进行转写，或运行 `whispaste --transcribe memo.mp3`。",
          "**短语片段：** 说出触发词展开已保存的文字。",
          "**Smart Mode：** 需要在本机整理、缩短或翻译时开启。",
          "**脚本：** 用 `whispaste --toggle` 通过自定义快捷键开始或停止听写。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**Snap 未连接权限：** 没有 `audio-record` 就没有麦克风；没有 `uinput` 文字只会被复制。",
          "**Wayland 快捷键未绑定：** GNOME 和 KDE 需要先绑定；设置中会说明原因，或为 `whispaste --toggle` 设置系统快捷键。",
          "**多语言听写：** 设置常用语言；开发者在用户反馈后增加了此功能（[issue #161](https://github.com/whispaste/whispaste/issues/161)）。",
          "**1.5.1 的“No audio detected”：** 原因是麦克风唤醒较慢；请升级到 1.5.2 或更高（[issue #163](https://github.com/whispaste/whispaste/issues/163)）。",
          "**SmartScreen 警告：** GitHub 版可选“更多信息”再点“仍要运行”，或改用商店版。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**使用本地引擎时，开发者称音频保留在你的电脑上。** 历史记录保存在本地。",
          "除非关闭，统计会发往开发者自己的 Matomo 服务器，崩溃报告发往欧盟的 Sentry；更新检查也默认开启。[隐私政策](https://whispaste.de/en/privacy/)还介绍了可选订阅 WhisPaste Cloud，音频发送到欧盟的 Soniox，故障时发送到美国的 ElevenLabs。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "支持平台",
          "价格 / 许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Handy](/zh/power-local-llm/handy-review)",
            "支持平台": "Mac, Windows, Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "使用本地 Whisper 或 Parakeet 模型的免费语音输入应用"
          },
          {
            "应用": "[AudioBud](/zh/power-local-llm/audiobud-review)",
            "支持平台": "Windows",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "仅限 Windows 的语音输入应用，为 Handy 分支"
          },
          {
            "应用": "[Vibe](/zh/power-local-llm/vibe-transcribe-review)",
            "支持平台": "Mac, Windows, Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "转写音视频文件而非向应用口述"
          }
        ],
        note: "选择前请查看各应用的页面。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "WhisPaste 免费吗？",
            a: "是的，通过 GitHub、Homebrew、Scoop 和 Snap 免费。Microsoft Store 和 Mac App Store 版本为一次性购买，云订阅另计。"
          },
          {
            q: "支持哪些电脑？",
            a: "Windows 10 及以上（x64）、macOS 13 及以上的 Apple Silicon Mac、Ubuntu 26.04 及以上的 x86_64 Linux。"
          },
          {
            q: "需要多少内存？",
            a: "开发者建议至少 8 GB 内存；显卡可选。"
          },
          {
            q: "可以使用自己的语音模型吗？",
            a: "可以。能从 Hugging Face、网址或本地文件加载模型，也能使用 OpenAI 兼容服务器。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "如果你想在自己的电脑上按快捷键听写，并使用自带模型以及历史记录、短语片段和文件导入等功能，WhisPaste 很合适。不需要统计和崩溃报告就关掉它们；在 Windows 上使用 GitHub 文件会看到签名警告。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[WhisPaste 官网](https://whispaste.de/en/)：功能、下载和商店版本。",
          "[GitHub 上的 WhisPaste](https://github.com/whispaste/whispaste)：README、系统要求、许可和版本。",
          "[网络说明](https://github.com/whispaste/whispaste/blob/main/NETWORK.md)：应用的全部连接。",
          "[隐私政策](https://whispaste.de/en/privacy/)：统计、崩溃报告和云服务。",
          "[Mac App Store 页面](https://apps.apple.com/app/id6795319409)：价格和版本日期。",
          "以上均于 2027 年 1 月 1 日查阅。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Handy 评测](/zh/power-local-llm/handy-review)",
          "[本地语音与音频工具对比](/zh/power-local-llm/local-llm-voice-audio-compared)：本类别的对比指南。",
          "[本地 LLM 软件目录](/zh/directory)：本地 AI 工具完整目录。"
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
    title: "مراجعة WhisPaste: إملاء محلي بنماذجك الخاصة",
    seoTitle: "مراجعة WhisPaste: إملاء محلي بنماذج من اختيارك",
    intro: "WhisPaste تطبيق إملاء برخصة MIT: تضغط اختصارًا وتتكلم فيُلصق النص في التطبيق الذي تستخدمه. تغطي هذه المراجعة التثبيت والعتاد والنماذج المحلية والاستخدام والمشكلات الشائعة وأسعار المتاجر والخصوصية والبدائل، استنادًا إلى الموقع ومشروع GitHub وصفحات المتاجر المقروءة في 1 يناير 2027.",
    metaDescription: "مراجعة WhisPaste: تطبيق إملاء مجاني برخصة MIT على Windows وMac وLinux يدعم Whisper وParakeet ونماذجك. خطوات التثبيت وأسعار المتاجر والخصوصية.",
    twitterDescription: "مراجعة WhisPaste: تطبيق إملاء مجاني برخصة MIT على Windows وMac وLinux يدعم Whisper وParakeet ونماذجك. خطوات التثبيت وأسعار المتاجر والخصوصية.",
    audience: "من يكتب كثيرًا ويريد الإملاء في أي تطبيق بتعرّف على الكلام على حاسوبه.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة WhisPaste",
    targetKeywords: [
      "مراجعة WhisPaste",
      "تطبيق whispaste",
      "تطبيق إملاء محلي",
      "الكتابة بالصوت دون إنترنت",
      "إملاء Whisper Parakeet"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**يلصق WhisPaste ما تقوله عند المؤشر بعد تحويله على حاسوبك بنموذج Whisper أو Parakeet، ويستطيع تحميل نماذج صوتية تأتي بها أنت.** النسخة على GitHub مجانية برخصة MIT، والإصدار 1.5.8 بتاريخ 12 ديسمبر 2026. إحصاءات الاستخدام وتقارير الأعطال مفعّلة افتراضيًا ويمكن إيقافها من الإعدادات، الخصوصية.",
    quickAnswerTop: {
      ar: {
        question: "هل يرسل WhisPaste تسجيلاتي إلى أي مكان؟",
        answer: "لا مع المحرك المحلي: بحسب صانعه يبقى الصوت والنص حينها على جهازك.",
        bullets: [
          "محركا Whisper وNVIDIA Parakeet المحليان، إضافة إلى نماذجك.",
          "المحركات السحابية الاختيارية تستقبل صوتك.",
          "الإحصاءات وتقارير الأعطال، دون صوت أو نص، تبقى مفعّلة حتى توقفها."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل تثبيت WhisPaste",
        anchor: "before-you-install"
      },
      {
        label: "ما هو WhisPaste؟",
        anchor: "what-is-whispaste"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "تثبيت WhisPaste وإعداده",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد والنظام",
        anchor: "requirements"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "ماذا يفعل",
        anchor: "key-features"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "تدفّق البيانات والخصوصية",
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
            text: "يحوّل WhisPaste الكلام إلى نص باختصار ويلصقه حيث تكتب."
          },
          {
            type: "plain-terms",
            text: "تضغط الاختصار وتقول جملة فيظهر النص بعد لحظة في بريدك أو محادثتك أو مستندك."
          }
        ],
        items: [
          "الميزة الأبرز: تحميل نماذجك الصوتية من Hugging Face أو من عنوان ويب أو من ملفات.",
          "يعمل على Windows 10 أو أحدث، وmacOS 13 أو أحدث على Apple Silicon، وUbuntu 26.04 أو أحدث.",
          "المحركان المحليان: Whisper (99 لغة) وParakeet (نحو 25).",
          "الشيفرة برخصة MIT من Silvio Lindstedt and Maik Gräfendorf GbR في شتندال بألمانيا.",
          "الصيانة: الإصدار 1.5.8 بتاريخ 12 ديسمبر 2026، وتحديث Mac App Store في 13 ديسمبر 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "لم نختبره عمليًا: لم تثبّت PromptQuorum تطبيق WhisPaste ولم تشغّله. ما يرد عن الدقة والسرعة والخصوصية هو كلام الصانع."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت WhisPaste",
        content: "**راجع إعدادات الخصوصية قبل الإملاء: الإحصاءات وتقارير الأعطال مفعّلة ما لم توقفها.**",
        items: [
          "بحسب [ملاحظات الشبكة](https://github.com/whispaste/whispaste/blob/main/NETWORK.md) لا تتضمن صوتًا ولا نصًا، ولا تُرسل إحصاءات أو تقارير أعطال قبل خطوة الخصوصية عند أول تشغيل.",
          "ملفات Windows على GitHub غير موقّعة رقميًا فقد يحذّر SmartScreen؛ أما نسخة Microsoft Store فموقّعة.",
          "نسخة Mac تتطلب Apple Silicon، وإصدارات Linux الحالية تتطلب Ubuntu 26.04 أو أحدث.",
          "مع المحرك السحابي يذهب صوتك إلى المزوّد؛ اقرأ شروطه قبل إملاء نص سري.",
          "البدائل: [Handy](/ar/power-local-llm/handy-review)، [AudioBud](/ar/power-local-llm/audiobud-review)، أو Vibe في الجدول أدناه."
        ],
        note: "قُرئت المصادر في 1 يناير 2027."
      },
      overview: {
        id: "what-is-whispaste",
        title: "ما هو WhisPaste؟",
        content: [
          "**WhisPaste أداة إملاء مكتبية تحفظ سجل ما قلته.** وبحسب [الموقع الرسمي](https://whispaste.de/en/) تستورد أيضًا ملفات الصوت والفيديو وتدير الملاحظات والمقتطفات وقاموسًا شخصيًا وتصدّر بصيغ TXT وMarkdown وCSV وJSON وDOCX.",
          "يعيد وضع ذكي اختياري صياغة النص بنموذج محلي على macOS وWindows (تجريبي على Linux)، وهو متوقف افتراضيًا ويحتاج نحو 3 غيغابايت لنموذج إضافي."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**WhisPaste مجاني عبر GitHub ومديري الحزم، ومدفوع مرة واحدة في متجرين.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "GitHub وHomebrew وScoop وSnap",
            "طريقة الحصول": "مجاني، ويقول المطوّر إن الشراء من المتجر لا يفتح أي ميزة ([تنزيل](https://github.com/whispaste/whispaste/releases/latest))"
          },
          {
            "الخيار": "Mac App Store",
            "طريقة الحصول": "2.99 دولار أمريكي مرة واحدة ([الصفحة](https://apps.apple.com/app/id6795319409))"
          },
          {
            "الخيار": "Microsoft Store",
            "طريقة الحصول": "شراء مرة واحدة، ويعرض المتجر السعر ([الصفحة](https://apps.microsoft.com/detail/9p22jvkrq2v0))"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[صفحة التنزيل](https://whispaste.de/en/download/)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[whispaste.de](https://whispaste.de/en/privacy/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[whispaste/whispaste](https://github.com/whispaste/whispaste)، MIT"
          },
          {
            "الخيار": "كل الإصدارات",
            "طريقة الحصول": "[صفحة الإصدارات](https://github.com/whispaste/whispaste/releases/latest)"
          }
        ],
        note: "أحدث إصدار: 1.5.8 على GitHub بتاريخ 12 ديسمبر 2026، وتحديث Mac App Store بتاريخ 13 ديسمبر 2026. قُرئت الأسعار في 1 يناير 2027."
      },
      setup: {
        id: "setup",
        title: "تثبيت WhisPaste وإعداده",
        content: "**ثبّته من متجر أو مدير حزم أو GitHub ثم اختر نموذجًا صوتيًا.**",
        numberedItems: [
          "نزّله من [صفحة الإصدارات](https://github.com/whispaste/whispaste/releases/latest) أو [Microsoft Store](https://apps.microsoft.com/detail/9p22jvkrq2v0) أو [Mac App Store](https://apps.apple.com/app/id6795319409).",
          "أو بمدير حزم: `brew install --cask whispaste/tap/whispaste` على macOS و`scoop bucket add whispaste https://github.com/whispaste/scoop-bucket`, `scoop install whispaste` على Windows.",
          "Snap على Linux: `sudo snap install whispaste`, `sudo snap connect whispaste:audio-record`, `sudo snap connect whispaste:uinput`.",
          "في صفحة الترحيب يؤدي زر البدء إلى تنزيل النموذج المعروض من Hugging Face.",
          "في خطوة الخصوصية قرّر بشأن الإحصاءات وتقارير الأعطال.",
          "اضغط Ctrl+Shift+D (على macOS: Shift+Command+D) وتكلّم ثم أفلت أو اضغط مجددًا."
        ]
      },
      requirements: {
        id: "requirements",
        title: "متطلبات العتاد والنظام",
        content: "**يُنصح بذاكرة 8 غيغابايت على الأقل، وبطاقة الرسوم اختيارية.**",
        items: [
          "Windows 10 أو أحدث (x64)، أو macOS 13 أو أحدث على Apple Silicon، أو Linux x86_64 مع Ubuntu 26.04 أو أحدث.",
          "أجهزة Mac بمعالج Intel وmacOS 12 وتوزيعات Linux الأقدم تبقى على الإصدار 1.4.2.",
          "لم يتحقق الصانع على Linux إلا من Ubuntu.",
          "تلزم مساحة للنماذج الصوتية؛ ونموذج Smart Mode الاختياري يحتاج نحو 3 غيغابايت إضافية.",
          "تتوفر حزمة CUDA اختيارية لبطاقات NVIDIA في نسخ GitHub لنظامي Windows وLinux."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: "**يعمل التعرّف على الكلام افتراضيًا على حاسوبك.**",
        items: [
          "**Whisper:** 99 لغة مع تسريع GPU عبر Vulkan.",
          "**Parakeet:** نحو 25 لغة؛ ويقول الصانع إنه أسرع بعدة مرات.",
          "**نماذجك:** من Hugging Face (البحث بعد موافقتك) أو عنوان ويب أو ملفات.",
          "**خادمك:** واجهة متوافقة مع OpenAI مثل LM Studio أو Ollama للكلام أو Smart Mode.",
          "**دون اتصال:** بعد تنزيل النموذج لا يحتاج التحويل المحلي إلى شبكة."
        ]
      },
      features: {
        id: "key-features",
        title: "ماذا يفعل",
        content: [
          "**الميزات التالية مأخوذة من الموقع وGitHub.**"
        ],
        items: [
          "**الاختصار.** Ctrl+Shift+D (وShift+Command+D على macOS)، بالضغط المستمر أو التبديل، مع لصق تلقائي.",
          "**المحركات المحلية.** Whisper وNVIDIA Parakeet، وبطاقة الرسوميات اختيارية.",
          "**السحابة الاختيارية.** OpenAI أو Deepgram بمفتاحك، أو نقطة متوافقة مع OpenAI مثل LM Studio أو Ollama، أو WhisPaste Cloud المدفوعة.",
          "**الملفات.** تفريغ ملفات الصوت والفيديو المستوردة.",
          "**الأتمتة.** واجهة محلية متوقفة افتراضيًا."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        items: [
          "**البريد والمحادثة:** اضغط الاختصار وقل جملة فتظهر عند المؤشر.",
          "**الملفات:** أضف ملفًا صوتيًا أو مرئيًا لتفريغه، أو نفّذ `whispaste --transcribe memo.mp3`.",
          "**المقاطع النصية:** انطق كلمة مفتاحية لإدراج نص محفوظ.",
          "**Smart Mode:** فعّله للتنقيح أو الاختصار أو الترجمة على الجهاز.",
          "**النصوص البرمجية:** يبدأ `whispaste --toggle` الإملاء أو يوقفه من اختصارك."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**Snap دون ربط الصلاحيات:** بلا `audio-record` لا يعمل الميكروفون، وبلا `uinput` يُنسخ النص فقط.",
          "**اختصار Wayland غير مربوط:** يجب أن يربطه GNOME أو KDE؛ تعرض الإعدادات السبب، أو اجعل `whispaste --toggle` اختصارًا للنظام.",
          "**الإملاء بعدة لغات:** حدّد لغاتك المفضلة؛ أضافها الصانع بعد بلاغ مستخدم ([issue #161](https://github.com/whispaste/whispaste/issues/161)).",
          "**رسالة «No audio detected» في 1.5.1:** سببها بطء استيقاظ الميكروفون؛ حدّث إلى 1.5.2 أو أحدث ([issue #163](https://github.com/whispaste/whispaste/issues/163)).",
          "**تحذير SmartScreen:** في نسخ GitHub اختر «مزيد من المعلومات» ثم «التشغيل على أي حال»، أو استخدم نسخة المتجر."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفّق البيانات والخصوصية",
        content: [
          "**مع المحرك المحلي يقول الصانع إن الصوت يبقى على حاسوبك.** ويُحفظ السجل محليًا.",
          "ما لم تُوقف، تُرسل الإحصاءات إلى خادم Matomo الخاص بالصانع وتقارير الأعطال إلى Sentry في الاتحاد الأوروبي، كما أن فحص التحديثات مفعّل افتراضيًا. وتصف [سياسة الخصوصية](https://whispaste.de/en/privacy/) أيضًا اشتراكًا اختياريًا باسم WhisPaste Cloud يرسل الصوت إلى Soniox في الاتحاد الأوروبي، أو إلى ElevenLabs في الولايات المتحدة عند العطل."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        rows: [
          {
            "التطبيق": "[Handy](/ar/power-local-llm/handy-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "تطبيق إملاء مجاني بنماذج Whisper أو Parakeet محلية"
          },
          {
            "التطبيق": "[AudioBud](/ar/power-local-llm/audiobud-review)",
            "المنصات": "Windows",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "تطبيق إملاء لـ Windows فقط مشتق من Handy"
          },
          {
            "التطبيق": "[Vibe](/ar/power-local-llm/vibe-transcribe-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "يفرّغ ملفات الصوت والفيديو بدل الإملاء داخل التطبيقات"
          }
        ],
        note: "راجع صفحة كل تطبيق قبل الاختيار."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل WhisPaste مجاني؟",
            a: "نعم عبر GitHub وHomebrew وScoop وSnap. أما نسختا Microsoft Store وMac App Store فتُشتريان مرة واحدة، والاشتراك السحابي منفصل."
          },
          {
            q: "ما الحواسيب المدعومة؟",
            a: "Windows 10 أو أحدث (x64)، وأجهزة Apple Silicon مع macOS 13 أو أحدث، وLinux x86_64 مع Ubuntu 26.04 أو أحدث."
          },
          {
            q: "كم يحتاج من الذاكرة؟",
            a: "يوصي الصانع بـ8 غيغابايت على الأقل، وبطاقة الرسوم اختيارية."
          },
          {
            q: "هل يمكنني استخدام نموذجي الصوتي؟",
            a: "نعم. يحمّل WhisPaste النماذج من Hugging Face أو عنوان ويب أو ملفات، ويمكنه استخدام خادم متوافق مع OpenAI."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب WhisPaste من يريد الإملاء باختصار على حاسوبه بنماذجه الخاصة مع إضافات مثل السجل والمقاطع النصية واستيراد الملفات. أوقف الإحصاءات وتقارير الأعطال إن لم تردها، وتوقّع تحذير التوقيع مع ملفات GitHub على Windows."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع WhisPaste](https://whispaste.de/en/): الميزات والتنزيلات ونسخ المتاجر.",
          "[WhisPaste على GitHub](https://github.com/whispaste/whispaste): ملف README والمتطلبات والترخيص والإصدارات.",
          "[ملاحظات الشبكة](https://github.com/whispaste/whispaste/blob/main/NETWORK.md): كل اتصالات التطبيق.",
          "[سياسة الخصوصية](https://whispaste.de/en/privacy/): الإحصاءات وتقارير الأعطال والخدمات السحابية.",
          "[صفحة Mac App Store](https://apps.apple.com/app/id6795319409): السعر وتاريخ الإصدار.",
          "قُرئت كلها في 1 يناير 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Handy](/ar/power-local-llm/handy-review)",
          "[مقارنة أدوات الصوت المحلية](/ar/power-local-llm/local-llm-voice-audio-compared): دليل المقارنة لهذه الفئة.",
          "[دليل برامج LLM المحلية](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    title: "WhisPaste 리뷰: 내 모델로 쓰는 로컬 음성 입력",
    seoTitle: "WhisPaste 리뷰: 내 모델을 쓰는 음성 입력 앱",
    intro: "WhisPaste는 MIT 라이선스의 음성 입력 앱입니다. 단축키를 누르고 말하면 사용 중인 앱에 글자가 붙여넣어집니다. 이 리뷰는 2027년 1월 1일에 확인한 웹사이트, GitHub 프로젝트, 스토어 정보를 바탕으로 설치, 사양, 로컬 모델, 사용법, 흔한 문제, 가격, 개인정보, 대안을 다룹니다.",
    metaDescription: "WhisPaste 리뷰: Windows, Mac, Linux용 MIT 라이선스 음성 입력 앱으로 Whisper, Parakeet, 내 모델을 지원합니다. 설치, 가격, 개인정보 설정.",
    twitterDescription: "WhisPaste 리뷰: Windows, Mac, Linux용 MIT 라이선스 음성 입력 앱으로 Whisper, Parakeet, 내 모델을 지원합니다. 설치, 가격, 개인정보 설정.",
    audience: "글을 많이 쓰고 내 컴퓨터의 음성 인식으로 어느 앱에든 받아쓰게 하려는 분.",
    readTime: "5분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "WhisPaste 리뷰",
    targetKeywords: [
      "WhisPaste 리뷰",
      "whispaste 앱",
      "로컬 음성 입력",
      "오프라인 음성 타이핑",
      "Whisper Parakeet 받아쓰기"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**WhisPaste는 말한 내용을 내 컴퓨터의 Whisper나 Parakeet로 받아 적어 커서 위치에 붙여넣으며, 직접 가져온 음성 모델도 불러옵니다.** GitHub 버전은 MIT 라이선스로 무료이고, 1.5.8 버전은 2026년 12월 12일자입니다. 사용 통계와 오류 보고는 기본으로 켜져 있으며 설정의 개인정보에서 끌 수 있습니다.",
    quickAnswerTop: {
      ko: {
        question: "WhisPaste는 녹음을 어딘가로 보냅니까?",
        answer: "로컬 엔진을 쓰면 보내지 않습니다. 제작사에 따르면 음성과 글자는 기기에 남습니다.",
        bullets: [
          "로컬 엔진은 Whisper와 NVIDIA Parakeet이며 내 모델도 쓸 수 있습니다.",
          "선택 사항인 클라우드 엔진은 음성을 전달받습니다.",
          "음성과 글자가 빠진 통계·오류 보고는 끄기 전까지 켜져 있습니다."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "WhisPaste 설치 전 확인 사항",
        anchor: "before-you-install"
      },
      {
        label: "WhisPaste란 무엇입니까?",
        anchor: "what-is-whispaste"
      },
      {
        label: "설치 방법",
        anchor: "get-it"
      },
      {
        label: "WhisPaste 설치와 설정",
        anchor: "setup"
      },
      {
        label: "하드웨어 및 시스템 요구 사항",
        anchor: "requirements"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "주요 기능",
        anchor: "key-features"
      },
      {
        label: "사용 예시",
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
        label: "경쟁 도구와 대안",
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
            text: "WhisPaste는 단축키로 음성을 글로 바꿔 지금 입력 중인 곳에 붙여 넣습니다."
          },
          {
            type: "plain-terms",
            text: "단축키를 누르고 한 문장을 말하면 잠시 후 메일, 채팅, 문서에 글이 나타납니다."
          }
        ],
        items: [
          "강점: Hugging Face, 웹 주소, 파일에서 내 음성 모델을 불러올 수 있습니다.",
          "Windows 10 이상, Apple Silicon의 macOS 13 이상, Ubuntu 26.04 이상에서 실행됩니다.",
          "로컬 엔진: Whisper(99개 언어)와 Parakeet(약 25개).",
          "MIT 라이선스 소스 코드이며, 독일 슈텐달의 Silvio Lindstedt and Maik Gräfendorf GbR가 만듭니다.",
          "유지 관리: 2026년 12월 12일의 1.5.8, Mac App Store는 2026년 12월 13일 업데이트."
        ],
        callouts: [
          {
            type: "note",
            text: "직접 테스트하지 않았습니다. PromptQuorum은 WhisPaste를 설치하거나 실행하지 않았습니다. 정확도, 속도, 개인정보에 관한 설명은 제작사의 주장입니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "WhisPaste 설치 전 확인 사항",
        content: "**받아쓰기 전에 개인정보 설정을 확인하십시오. 통계와 오류 보고는 끄기 전까지 켜져 있습니다.**",
        items: [
          "[네트워크 안내](https://github.com/whispaste/whispaste/blob/main/NETWORK.md)에 따르면 음성과 글자는 포함되지 않으며, 첫 실행의 개인정보 단계 전에는 통계나 오류 보고를 보내지 않습니다.",
          "GitHub의 Windows 파일은 코드 서명이 없어 SmartScreen 경고가 뜰 수 있고, Microsoft Store 버전은 서명되어 있습니다.",
          "Mac 버전은 Apple Silicon, 현재 Linux 빌드는 Ubuntu 26.04 이상이 필요합니다.",
          "클라우드 엔진을 쓰면 음성이 해당 업체로 갑니다. 기밀 내용은 약관을 읽은 뒤 말하십시오.",
          "대안: [Handy](/ko/power-local-llm/handy-review), [AudioBud](/ko/power-local-llm/audiobud-review), 아래 표의 Vibe."
        ],
        note: "자료 확인일: 2027년 1월 1일."
      },
      overview: {
        id: "what-is-whispaste",
        title: "WhisPaste란 무엇입니까?",
        content: [
          "**WhisPaste는 말한 내용의 기록이 남는 데스크톱 음성 입력 도구입니다.** [공식 웹사이트](https://whispaste.de/en/)에 따르면 음성·영상 파일 가져오기, 메모, 상용구, 개인 사전도 지원하며 TXT, Markdown, CSV, JSON, DOCX로 내보냅니다.",
          "선택형 스마트 모드는 로컬 모델로 글을 다듬습니다(macOS와 Windows, Linux는 실험적). 기본으로 꺼져 있고 추가 모델에 약 3 GB가 필요합니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "설치 방법",
        content: [
          "**WhisPaste는 GitHub와 패키지 관리자에서는 무료이고 두 앱 스토어에서는 한 번 결제합니다.**"
        ],
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
          {
            "항목": "GitHub, Homebrew, Scoop, Snap",
            "받는 방법": "무료. 개발자는 스토어에서 사도 추가로 열리는 기능이 없다고 밝힘 ([다운로드](https://github.com/whispaste/whispaste/releases/latest))"
          },
          {
            "항목": "Mac App Store",
            "받는 방법": "₩4,400 한 번 결제([스토어](https://apps.apple.com/app/id6795319409))"
          },
          {
            "항목": "Microsoft Store",
            "받는 방법": "한 번 결제이며 가격은 스토어에 표시됩니다([스토어](https://apps.microsoft.com/detail/9p22jvkrq2v0))"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[다운로드 페이지](https://whispaste.de/en/download/)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[whispaste.de](https://whispaste.de/en/privacy/)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[whispaste/whispaste](https://github.com/whispaste/whispaste), MIT"
          },
          {
            "항목": "전체 릴리스",
            "받는 방법": "[릴리스 페이지](https://github.com/whispaste/whispaste/releases/latest)"
          }
        ],
        note: "최신 릴리스는 GitHub의 1.5.8(2026년 12월 12일)이며, Mac App Store 업데이트는 2026년 12월 13일자입니다. 가격은 2027년 1월 1일에 확인했습니다."
      },
      setup: {
        id: "setup",
        title: "WhisPaste 설치와 설정",
        content: "**스토어, 패키지 관리자, GitHub 중 하나로 설치한 뒤 음성 모델을 고릅니다.**",
        numberedItems: [
          "[릴리스 페이지](https://github.com/whispaste/whispaste/releases/latest), [Microsoft Store](https://apps.microsoft.com/detail/9p22jvkrq2v0), [Mac App Store](https://apps.apple.com/app/id6795319409) 중에서 받습니다.",
          "패키지 관리자도 됩니다. macOS는 `brew install --cask whispaste/tap/whispaste`, Windows는 `scoop bucket add whispaste https://github.com/whispaste/scoop-bucket`, `scoop install whispaste`.",
          "Linux Snap: `sudo snap install whispaste`, `sudo snap connect whispaste:audio-record`, `sudo snap connect whispaste:uinput`.",
          "환영 화면에서 시작을 누르면 표시된 음성 모델을 Hugging Face에서 내려받습니다.",
          "개인정보 단계에서 통계와 오류 보고 여부를 정합니다.",
          "Ctrl+Shift+D(macOS는 Shift+Command+D)를 누르고 말한 뒤 떼거나 다시 누릅니다."
        ]
      },
      requirements: {
        id: "requirements",
        title: "하드웨어 및 시스템 요구 사항",
        content: "**RAM 8GB 이상을 권장하며 그래픽 카드는 필수가 아닙니다.**",
        items: [
          "Windows 10 이상(x64), Apple Silicon의 macOS 13 이상, 또는 Ubuntu 26.04 이상의 Linux x86_64.",
          "Intel Mac, macOS 12, 오래된 Linux는 1.4.2 버전에 머뭅니다.",
          "Linux에서 제작사가 확인한 배포판은 Ubuntu뿐입니다.",
          "음성 모델용 저장 공간이 필요하며, 선택 사항인 Smart Mode 모델은 약 3GB가 더 듭니다.",
          "Windows와 Linux의 GitHub 빌드에는 NVIDIA용 선택 CUDA 팩이 있습니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: "**음성 인식은 기본적으로 내 컴퓨터에서 실행됩니다.**",
        items: [
          "**Whisper:** 99개 언어, Vulkan을 통한 GPU 가속.",
          "**Parakeet:** 약 25개 언어. 제작사는 몇 배 빠르다고 설명합니다.",
          "**내 모델:** Hugging Face(동의 후 검색), 웹 주소, 파일에서 불러옵니다.",
          "**내 서버:** LM Studio나 Ollama 같은 OpenAI 호환 주소를 음성 인식이나 Smart Mode에 쓸 수 있습니다.",
          "**오프라인:** 모델을 받은 뒤 로컬 변환에는 네트워크가 필요 없습니다."
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: [
          "**다음 기능은 웹사이트와 GitHub에서 확인한 것입니다.**"
        ],
        items: [
          "**단축키.** Ctrl+Shift+D(macOS는 Shift+Command+D), 누르고 말하기 또는 전환 방식이며 자동으로 붙여 넣습니다.",
          "**로컬 엔진.** Whisper와 NVIDIA Parakeet. 그래픽 카드는 선택 사항입니다.",
          "**선택형 클라우드.** 자신의 키로 OpenAI나 Deepgram, LM Studio나 Ollama 같은 OpenAI 호환 엔드포인트 또는 유료 WhisPaste Cloud.",
          "**파일.** 가져온 음성·영상 받아쓰기.",
          "**자동화.** 기본으로 꺼진 로컬 API."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예시",
        items: [
          "**메일과 채팅:** 단축키를 누르고 한 문장을 말하면 커서 위치에 입력됩니다.",
          "**파일:** 음성·영상 파일을 추가해 변환하거나 `whispaste --transcribe memo.mp3`를 실행합니다.",
          "**상용구:** 호출어를 말하면 저장한 문장이 펼쳐집니다.",
          "**Smart Mode:** 기기 안에서 다듬기, 줄이기, 번역이 필요할 때 켭니다.",
          "**스크립트:** `whispaste --toggle`로 내 단축키에서 시작하고 멈춥니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**Snap 권한 연결 누락:** `audio-record`가 없으면 마이크가 안 되고, `uinput`이 없으면 글자가 복사만 됩니다.",
          "**Wayland 단축키 미등록:** GNOME과 KDE에서 등록해야 합니다. 설정에 이유가 표시되며, `whispaste --toggle`을 시스템 단축키로 지정해도 됩니다.",
          "**여러 언어 받아쓰기:** 자주 쓰는 언어를 지정하십시오. 사용자 제보 후 제작사가 추가한 기능입니다([issue #161](https://github.com/whispaste/whispaste/issues/161)).",
          "**1.5.1의 “No audio detected”:** 마이크가 늦게 깨어나는 것이 원인이었습니다. 1.5.2 이상으로 업데이트하십시오([issue #163](https://github.com/whispaste/whispaste/issues/163)).",
          "**SmartScreen 경고:** GitHub 빌드는 “추가 정보” 후 “실행”을 고르거나 스토어 버전을 쓰십시오."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**로컬 엔진을 쓰면 제작사에 따르면 음성은 컴퓨터에 남습니다.** 기록도 로컬에 저장됩니다.",
          "끄지 않으면 통계는 제작사의 Matomo 서버로, 오류 보고는 EU의 Sentry로 전송되며 업데이트 확인도 기본으로 켜져 있습니다. [개인정보 처리방침](https://whispaste.de/en/privacy/)에는 선택형 구독 WhisPaste Cloud도 설명되어 있으며, 음성은 EU의 Soniox로, 장애 시에는 미국의 ElevenLabs로 보내집니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 도구와 대안",
        columns: [
          "앱",
          "지원 플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[Handy](/ko/power-local-llm/handy-review)",
            "지원 플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "로컬 Whisper나 Parakeet 모델을 쓰는 무료 음성 입력 앱"
          },
          {
            "앱": "[AudioBud](/ko/power-local-llm/audiobud-review)",
            "지원 플랫폼": "Windows",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "Handy에서 파생된 Windows 전용 음성 입력 앱"
          },
          {
            "앱": "[Vibe](/ko/power-local-llm/vibe-transcribe-review)",
            "지원 플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "앱에 입력하는 대신 음성·영상 파일을 받아쓰는 도구"
          }
        ],
        note: "선택하기 전에 각 앱의 페이지를 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "WhisPaste는 무료입니까?",
            a: "네, GitHub, Homebrew, Scoop, Snap에서는 무료입니다. Microsoft Store와 Mac App Store 버전은 한 번 결제이며 클라우드 구독은 별도입니다."
          },
          {
            q: "어떤 컴퓨터를 지원합니까?",
            a: "Windows 10 이상(x64), macOS 13 이상의 Apple Silicon Mac, Ubuntu 26.04 이상의 x86_64 Linux입니다."
          },
          {
            q: "메모리는 얼마나 필요합니까?",
            a: "제작사는 8GB 이상을 권장하며 그래픽 카드는 선택입니다."
          },
          {
            q: "내 음성 모델을 쓸 수 있습니까?",
            a: "네. Hugging Face, 웹 주소, 파일에서 모델을 불러오고 OpenAI 호환 서버도 쓸 수 있습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "내 컴퓨터에서 단축키로 받아쓰고, 내 모델과 기록·상용구·파일 가져오기 기능까지 원한다면 WhisPaste가 맞습니다. 원하지 않으면 통계와 오류 보고를 끄십시오. Windows에서 GitHub 파일은 서명 경고가 나타납니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[WhisPaste 웹사이트](https://whispaste.de/en/): 기능, 다운로드, 스토어 버전.",
          "[GitHub의 WhisPaste](https://github.com/whispaste/whispaste): README, 요구 사항, 라이선스, 릴리스.",
          "[네트워크 안내](https://github.com/whispaste/whispaste/blob/main/NETWORK.md): 앱의 모든 연결.",
          "[개인정보 처리방침](https://whispaste.de/en/privacy/): 통계, 오류 보고, 클라우드 서비스.",
          "[Mac App Store 페이지](https://apps.apple.com/app/id6795319409): 가격과 버전 날짜.",
          "모두 2027년 1월 1일에 확인."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Handy 리뷰](/ko/power-local-llm/handy-review)",
          "[로컬 음성·오디오 도구 비교](/ko/power-local-llm/local-llm-voice-audio-compared): 이 분야의 비교 가이드입니다.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  }
}
