// FreeFlow Review: open-source Mac dictation app by Zach Latta
// Slug: freeflow-review
// Sources read 2026-12-25 (no hands-on testing): freeflow.zachlatta.com (and /llms.txt), github.com/zachlatta/freeflow (README, CHANGELOG/release v1.4.0,
// source at tag v1.4.0: SettingsView.swift, AppState.swift, AppContextService.swift, KeychainStorage.swift, Info.plist; issues #317, #318, #377).
// No privacy policy or impressum page on the site. No pictures (owner rule 2026-12-25).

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
    originalSource: "https://freeflow.zachlatta.com/",
    nugget: {
      angle: "free Mac dictation that reads app context to spell names",
      fact: "The README says FreeFlow can read nearby app context so names, terms and phrases are spelled correctly when dictating into email, terminals, docs and other apps; it is free and MIT-licensed.",
      sourceUrl: "https://github.com/zachlatta/freeflow#readme",
      readDate: "2027-01-01"
    },
    title: "FreeFlow Review: Free Context-Aware Dictation for Mac",
    seoTitle: "FreeFlow Review: Free Context-Aware Dictation for Mac",
    intro: "FreeFlow is a free, MIT-licensed Mac dictation app: hold Fn, talk, and the text is pasted where you are typing. Its README says it reads nearby app context so names and terms are spelled correctly. The [project site](https://freeflow.zachlatta.com/) says only API calls to your configured providers leave your Mac. What those calls contain matters: in version 1.4.0, window context is on by default, so a screenshot goes to the context provider, Groq unless you change it. Based on the site, the repository and the version 1.4.0 source code.",
    metaDescription: "FreeFlow review: free MIT Mac dictation that reads app context to spell names right. Groq by default, local servers optional. Setup and privacy.",
    twitterDescription: "FreeFlow review: free Mac dictation with context-aware spelling of names. Setup, local model option, hardware and privacy defaults.",
    audience: "Mac users who want free dictation and need to know what is sent to which provider, how API keys are stored and what it takes to run FreeFlow with local models.",
    readTime: "4 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "FreeFlow review",
    targetKeywords: [
      "freeflow review",
      "freeflow dictation mac",
      "freeflow app",
      "free wispr flow alternative",
      "freeflow local model",
      "freeflow privacy"
    ],
    current_models_mentioned: [
      "Whisper",
      "Qwen"
    ],
    current_hardware_mentioned: [
      "Mac",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**FreeFlow is free, open-source Mac dictation that reads the app you are typing in so names and terms are spelled correctly, according to its [README](https://github.com/zachlatta/freeflow#readme).** **By default it is a cloud tool: it uses Groq with your API key and sends a window screenshot for context unless you turn that off.**",
    quickAnswerTop: {
      en: {
        question: "Is FreeFlow a local dictation app?",
        answer: "FreeFlow is free Mac dictation whose context-aware cleanup is built to spell names and terms correctly, per the README. It is not local by default: transcription and cleanup start on Groq. You can point it at OpenAI-compatible local or self-hosted servers instead, including a separate transcription address.",
        bullets: [
          "Free, with no FreeFlow subscription; you bring the provider.",
          "Version 1.4.0 was published on 17 December 2026.",
          "Universal build; the source sets macOS 13 as the minimum."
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
        label: "Before You Install",
        anchor: "before-you-install"
      },
      {
        label: "What Is FreeFlow?",
        anchor: "what-is-freeflow"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up FreeFlow",
        anchor: "setup"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware-requirements"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "Features",
        anchor: "key-features"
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
        label: "Data Flow and Privacy",
        anchor: "privacy"
      },
      {
        label: "Who Should Use It",
        anchor: "who-should-use"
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
            text: "FreeFlow is a free Mac app that turns held-key speech into cleaned-up text using a transcription and language model provider."
          },
          {
            type: "plain-terms",
            text: "There is no FreeFlow server, but your audio, and by default a picture of your window, go to whichever provider you configure."
          }
        ],
        items: [
          "Version: 1.4.0 (17 December 2026); the main branch had commits on 18 December 2026.",
          "Default provider: Groq, which needs an API key you create.",
          "Context: active-window screenshots and the full-desktop fallback are on unless you switch them off.",
          "Local use: possible through compatible servers; the maker says local models are often slower."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the project site, the README and the version 1.4.0 source code. PromptQuorum has not installed or tested FreeFlow."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install FreeFlow",
        content: "**Open the context settings before you dictate next to anything confidential.**",
        items: [
          "Window capture: the [settings code](https://github.com/zachlatta/freeflow/blob/v1.4.0/Sources/SettingsView.swift) says that if window capture fails, FreeFlow can capture the full desktop, including other apps, and send it to the context provider.",
          "Known limit: an [open issue](https://github.com/zachlatta/freeflow/issues/317) reports that a failed or cancelled transcription deletes the recording.",
          "Be careful: version 1.4.0 [stores API keys](https://github.com/zachlatta/freeflow/blob/v1.4.0/Sources/KeychainStorage.swift) in a settings file readable only by your user account, not in the macOS Keychain.",
          "Alternatives: [FluidVoice](/power-local-llm/fluidvoice-review) for on-device recognition, [VoiceInk](/power-local-llm/voiceink-review) for a paid app with local models."
        ],
        note: "Issue reports come from users."
      },
      overview: {
        id: "what-is-freeflow",
        title: "What Is FreeFlow?",
        content: [
          "**FreeFlow records while you hold a shortcut, sends the audio for transcription, lets a language model clean it up and pastes the result.** An optional Edit Mode rewrites selected text from a spoken instruction.",
          "It is published under the MIT licence at [zachlatta/freeflow](https://github.com/zachlatta/freeflow) and is written for macOS only. The README credits a second maintainer and compares it with Wispr Flow, Superwhisper and Monologue."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Download the .dmg from the [1.4.0 release](https://github.com/zachlatta/freeflow/releases/tag/v1.4.0).**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "macOS",
            "How to get it": ".dmg, universal (Apple silicon and Intel)"
          },
          {
            Option: "Requirements",
            "How to get it": "macOS 13 or newer per the app's property list"
          },
          {
            Option: "Provider",
            "How to get it": "Groq API key, or your own compatible endpoint"
          },
          {
            Option: "Website",
            "How to get it": "[freeflow.zachlatta.com](https://freeflow.zachlatta.com/)"
          },
          {
            Option: "Source code",
            "How to get it": "[GitHub](https://github.com/zachlatta/freeflow) (MIT)"
          }
        ],
        note: "The app is free. A cloud provider may apply its own limits or charges."
      },
      setup: {
        id: "setup",
        title: "How to Set Up FreeFlow",
        content: [
          "**The order follows the README quick start.**"
        ],
        numberedItems: [
          "Download [FreeFlow.dmg](https://github.com/zachlatta/freeflow/releases/latest/download/FreeFlow.dmg) and install it.",
          "Get a free Groq API key from [groq.com](https://groq.com/) and enter it.",
          "Hold Fn to talk, or tap Command-Fn to start and stop; the text is pasted into the current field.",
          "Open settings and decide whether active window context stays on."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware Requirements",
        content: [
          "**The app runs on Apple silicon and Intel Macs.**"
        ],
        items: [
          "**Mac:** universal build; the app’s property list sets macOS 13 as the minimum.",
          "**Cloud use:** the speech work runs at the provider, so you need an internet connection.",
          "**Local use:** needs depend on the server and models you run; the README says local models are often slower, especially on cold start, long recordings or busy hardware.",
          "**AirPods option:** “Keep AirPods mic ready” needs macOS 26 or later and can increase battery use."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: [
          "**The [README](https://github.com/zachlatta/freeflow#using-a-local-model) names Ollama, LM Studio and other OpenAI-compatible servers.**"
        ],
        items: [
          "Set the API base URL and model IDs for the language model in settings.",
          "Set the transcription API URL separately if speech recognition runs on another endpoint.",
          "Raise the 20-second default timeouts with the three `defaults write com.zachlatta.freeflow …_timeout_seconds` commands in the README.",
          "Point context capture at a local provider or switch it off, or screenshots still leave the Mac."
        ]
      },
      features: {
        id: "key-features",
        title: "Features",
        content: [
          "**Features per the [README](https://github.com/zachlatta/freeflow#readme) and [release notes](https://github.com/zachlatta/freeflow/releases/tag/v1.4.0).**"
        ],
        items: [
          "**Two shortcuts.** Hold to talk or tap to start and stop, both customizable.",
          "**Exact or cleaned.** Each shortcut can keep your wording or clean it up.",
          "**Vocabulary and voice macros.** Names to preserve and spoken commands that paste set text.",
          "**Original field.** Optionally sends text back to where you started."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Quick message.** Hold Fn, say the sentence, release, and the cleaned text appears in the field.",
          "**Edit Mode.** Enable it, highlight text and say “make this shorter” or “turn this into bullets”.",
          "**Exact wording.** Set one shortcut to keep your words and another to clean them up.",
          "**Project names.** Add names and jargon to the custom vocabulary."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Keeping the 20-second limit with local models.** Users report timeouts ([issue 318](https://github.com/zachlatta/freeflow/issues/318)).",
          "**Expecting failed recordings to be kept.** A user reports that a failed or cancelled transcription deletes the recording ([issue 317](https://github.com/zachlatta/freeflow/issues/317)).",
          "**Fn or Globe key shortcuts.** A user reports that hold-to-talk on Fn swallows the macOS input-source switch ([issue 303](https://github.com/zachlatta/freeflow/issues/303)).",
          "**Assuming it is offline.** With default settings, audio and context go to Groq."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Audio goes to the transcription provider, text and context to the language model provider.** The README says there is no FreeFlow server and nothing is retained by the project. The settings state that the 20 most recent runs are kept on your Mac. The app also contacts GitHub to check for updates."
        ],
        callouts: [
          {
            type: "note",
            text: "What a provider keeps is set by its own terms. Turning off active window context in settings stops new screenshots and context requests; the [release notes](https://github.com/zachlatta/freeflow/releases/tag/v1.4.0) added this switch in 1.4.0."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Mac users who want free dictation** and are fine with a Groq account.",
          "**People who run their own compatible servers** and will adjust timeouts.",
          "**Developers** who want a small MIT app they can read and change."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "Price / licence",
          "Key difference"
        ],
        rows: [
          {
            App: "[FluidVoice](/power-local-llm/fluidvoice-review)",
            Platforms: "Mac",
            "Price / licence": "Free / GPL-3.0",
            "Key difference": "Speech models and optional text cleanup on the Mac"
          },
          {
            App: "[VoiceInk](/power-local-llm/voiceink-review)",
            Platforms: "Mac",
            "Price / licence": "Paid, one-time / GPL-3.0 source",
            "Key difference": "Local speech models, cloud is opt-in"
          },
          {
            App: "[Handy](/power-local-llm/handy-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / licence": "Free / MIT",
            "Key difference": "Local Whisper or Parakeet models, pastes into any app"
          }
        ],
        note: "Check current platforms, price and licence on each project’s own page."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Does FreeFlow work offline?",
            a: "Only if both transcription and cleanup point to servers on your own machine and context capture uses a local provider or is off. The default setup needs the internet."
          },
          {
            q: "Can I use Ollama with FreeFlow?",
            a: "The README names Ollama and LM Studio as compatible language model providers. Transcription needs a compatible speech endpoint, which you can set separately."
          },
          {
            q: "Why do local requests time out?",
            a: "The default network timeout is 20 seconds. The README shows terminal commands to raise it for slow local models."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "FreeFlow is a small, readable and free dictation app that makes sense if you accept a cloud provider or run your own. Do not treat it as local out of the box: check the context switches and provider addresses first. If on-device recognition is the point, compare FluidVoice or Handy."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[FreeFlow website](https://freeflow.zachlatta.com/)",
          "[README](https://github.com/zachlatta/freeflow#readme)",
          "[Release 1.4.0](https://github.com/zachlatta/freeflow/releases/tag/v1.4.0)",
          "[Settings source, tag v1.4.0](https://github.com/zachlatta/freeflow/blob/v1.4.0/Sources/SettingsView.swift)",
          "[Key storage source, tag v1.4.0](https://github.com/zachlatta/freeflow/blob/v1.4.0/Sources/KeychainStorage.swift)",
          "[Issue 317: deleted recordings](https://github.com/zachlatta/freeflow/issues/317)",
          "[Issue 318](https://github.com/zachlatta/freeflow/issues/318)",
          "[Issue 303](https://github.com/zachlatta/freeflow/issues/303)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[FluidVoice](/power-local-llm/fluidvoice-review) — on-device dictation for Mac.",
          "[VoiceInk](/power-local-llm/voiceink-review) — a paid Mac app with local models.",
          "[Handy](/power-local-llm/handy-review) — free cross-platform local dictation.",
          "[Local AI Software Directory](/directory) — the catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "FreeFlow Review: Free Context-Aware Dictation for Mac",
      description: "FreeFlow review: free MIT Mac dictation that reads app context to spell names right. Groq by default, local servers optional. Setup and privacy.",
      url: "https://www.promptquorum.com/power-local-llm/freeflow-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Beginner",
      proficiencyLevel: "Beginner",
      about: [
        {
          "@type": "Thing",
          name: "FreeFlow"
        },
        {
          "@type": "Thing",
          name: "Dictation"
        },
        {
          "@type": "Thing",
          name: "macOS"
        },
        {
          "@type": "Thing",
          name: "Speech-to-text"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/freeflow-review"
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
          name: "FreeFlow Review",
          item: "https://www.promptquorum.com/power-local-llm/freeflow-review"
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
    title: "FreeFlow Review: Gratis-Diktat mit Kontext für den Mac",
    seoTitle: "FreeFlow Review: Gratis-Diktat mit Kontext für den Mac",
    intro: "FreeFlow ist eine kostenlose Diktier-App für den Mac unter MIT-Lizenz: Fn halten, sprechen, und der Text wird dort eingefügt, wo Sie gerade schreiben. Laut README liest die App den Kontext der genutzten Anwendung, damit Namen und Begriffe richtig geschrieben werden. Laut [Projektseite](https://freeflow.zachlatta.com/) verlassen nur API-Aufrufe an Ihre eingestellten Anbieter den Mac. Was darin steckt, ist entscheidend: In Version 1.4.0 ist der Fensterkontext ab Werk an, ein Bildschirmfoto geht also an den Kontextanbieter, ohne Änderung Groq. Grundlage sind Website, Repository und Quellcode der Version 1.4.0.",
    metaDescription: "FreeFlow Review: kostenloses Mac-Diktat unter MIT, das Namen per App-Kontext richtig schreibt. Ab Werk Groq, lokal möglich. Einrichtung und Datenschutz.",
    twitterDescription: "FreeFlow Review: kostenloses Mac-Diktat mit kontextbezogener Schreibweise von Namen. Einrichtung, lokale Modelle und Datenschutz.",
    audience: "Mac-Nutzer, die kostenlos diktieren und wissen wollen, was an wen gesendet wird, wie API-Schlüssel gespeichert werden und wie FreeFlow mit lokalen Modellen läuft.",
    readTime: "4 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "FreeFlow Review",
    targetKeywords: [
      "freeflow review",
      "freeflow diktat mac",
      "freeflow app",
      "kostenlose wispr flow alternative",
      "freeflow lokales modell",
      "freeflow datenschutz"
    ],
    current_models_mentioned: [
      "Whisper",
      "Qwen"
    ],
    current_hardware_mentioned: [
      "Mac",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**FreeFlow ist ein kostenloses Open-Source-Diktat für den Mac, das laut [README](https://github.com/zachlatta/freeflow#readme) die genutzte App mitliest, damit Namen und Begriffe richtig geschrieben werden.** **Ab Werk ist es ein Cloud-Werkzeug: Es nutzt Groq mit Ihrem API-Schlüssel und sendet ein Fensterfoto als Kontext, bis Sie das abschalten.**",
    quickAnswerTop: {
      de: {
        question: "Ist FreeFlow eine lokale Diktier-App?",
        answer: "FreeFlow ist ein kostenloses Mac-Diktat, dessen kontextbezogene Bereinigung laut README Namen und Begriffe richtig schreiben soll. Lokal ist es ab Werk nicht: Transkription und Bereinigung laufen zunächst über Groq. Sie können stattdessen OpenAI-kompatible lokale oder selbst gehostete Server eintragen, auch mit eigener Adresse für die Transkription.",
        bullets: [
          "Kostenlos, ohne FreeFlow-Abo; den Anbieter stellen Sie.",
          "Version 1.4.0 erschien am 17. Dezember 2026.",
          "Universal-Build; der Quellcode setzt macOS 13 als Minimum."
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
        label: "Vor der Installation",
        anchor: "before-you-install"
      },
      {
        label: "Was ist FreeFlow?",
        anchor: "what-is-freeflow"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "FreeFlow einrichten",
        anchor: "setup"
      },
      {
        label: "Hardwareanforderungen",
        anchor: "hardware-requirements"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-models"
      },
      {
        label: "Funktionen",
        anchor: "key-features"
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
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Für wen es passt",
        anchor: "who-should-use"
      },
      {
        label: "Alternativen im Vergleich",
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
            text: "FreeFlow ist eine kostenlose Mac-App, die bei gehaltener Taste Gesprochenes über Transkriptions- und Sprachmodellanbieter in bereinigten Text verwandelt."
          },
          {
            type: "plain-terms",
            text: "Es gibt keinen FreeFlow-Server, doch Ihr Audio und ab Werk ein Bild Ihres Fensters gehen an den eingestellten Anbieter."
          }
        ],
        items: [
          "Version: 1.4.0 (17. Dezember 2026); im Hauptzweig gab es am 18. Dezember 2026 Commits.",
          "Standardanbieter: Groq, mit selbst erzeugtem API-Schlüssel.",
          "Kontext: Fensterfotos und der Rückfall auf den ganzen Desktop sind an, bis Sie sie abschalten.",
          "Lokal: über kompatible Server möglich; laut Hersteller sind lokale Modelle oft langsamer."
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage sind Projektseite, README und Quellcode der Version 1.4.0. PromptQuorum hat FreeFlow nicht installiert oder getestet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie FreeFlow installieren",
        content: "**Öffnen Sie die Kontexteinstellungen, bevor Sie neben Vertraulichem diktieren.**",
        items: [
          "Fensteraufnahme: Laut [Einstellungscode](https://github.com/zachlatta/freeflow/blob/v1.4.0/Sources/SettingsView.swift) kann FreeFlow bei fehlgeschlagener Fensteraufnahme den ganzen Desktop samt anderer Apps erfassen und an den Kontextanbieter senden.",
          "Bekannte Grenze: Ein [offenes Issue](https://github.com/zachlatta/freeflow/issues/317) berichtet, dass eine fehlgeschlagene oder abgebrochene Transkription die Aufnahme löscht.",
          "Vorsicht: Version 1.4.0 [speichert API-Schlüssel](https://github.com/zachlatta/freeflow/blob/v1.4.0/Sources/KeychainStorage.swift) in einer nur für Ihr Benutzerkonto lesbaren Einstellungsdatei, nicht im macOS-Schlüsselbund.",
          "Alternativen: [FluidVoice](/de/power-local-llm/fluidvoice-review) für Erkennung auf dem Gerät, [VoiceInk](/de/power-local-llm/voiceink-review) als Kauf-App mit lokalen Modellen."
        ],
        note: "Issue-Meldungen stammen von Nutzern."
      },
      overview: {
        id: "what-is-freeflow",
        title: "Was ist FreeFlow?",
        content: [
          "**FreeFlow nimmt bei gehaltenem Kürzel auf, schickt das Audio zur Transkription, lässt ein Sprachmodell den Text bereinigen und fügt ihn ein.** Ein optionaler Edit Mode schreibt markierten Text auf gesprochene Anweisung um.",
          "Die App steht unter MIT-Lizenz bei [zachlatta/freeflow](https://github.com/zachlatta/freeflow) und läuft nur unter macOS. Die README nennt einen weiteren Maintainer und vergleicht sie mit Wispr Flow, Superwhisper und Monologue."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Die .dmg-Datei liegt im [Release 1.4.0](https://github.com/zachlatta/freeflow/releases/tag/v1.4.0).**"
        ],
        columns: [
          "Option",
          "So bekommen Sie es"
        ],
        rows: [
          {
            Option: "macOS",
            "So bekommen Sie es": ".dmg, universal (Apple Silicon und Intel)"
          },
          {
            Option: "Voraussetzung",
            "So bekommen Sie es": "macOS 13 oder neuer laut Property-List der App"
          },
          {
            Option: "Anbieter",
            "So bekommen Sie es": "Groq-API-Schlüssel oder eigener kompatibler Endpunkt"
          },
          {
            Option: "Website",
            "So bekommen Sie es": "[freeflow.zachlatta.com](https://freeflow.zachlatta.com/)"
          },
          {
            Option: "Quellcode",
            "So bekommen Sie es": "[GitHub](https://github.com/zachlatta/freeflow) (MIT)"
          }
        ],
        note: "Die App ist kostenlos. Ein Cloud-Anbieter kann eigene Limits oder Gebühren ansetzen."
      },
      setup: {
        id: "setup",
        title: "FreeFlow einrichten",
        content: [
          "**Die Reihenfolge folgt dem Schnellstart der README.**"
        ],
        numberedItems: [
          "[FreeFlow.dmg](https://github.com/zachlatta/freeflow/releases/latest/download/FreeFlow.dmg) herunterladen und installieren.",
          "Einen kostenlosen Groq-API-Schlüssel bei [groq.com](https://groq.com/) holen und eintragen.",
          "Fn halten und sprechen, oder Befehl-Fn antippen zum Starten und Stoppen; der Text landet im aktuellen Feld.",
          "In den Einstellungen entscheiden, ob der aktive Fensterkontext an bleibt."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardwareanforderungen",
        content: [
          "**Die App läuft auf Macs mit Apple Silicon und Intel.**"
        ],
        items: [
          "**Mac:** Universal-Build; laut Property-List der App mindestens macOS 13.",
          "**Cloud-Nutzung:** Die Spracharbeit läuft beim Anbieter, Sie brauchen also Internet.",
          "**Lokale Nutzung:** Der Bedarf hängt von Server und Modellen ab; laut README sind lokale Modelle oft langsamer, besonders beim Kaltstart, bei langen Aufnahmen oder ausgelasteter Hardware.",
          "**AirPods-Option:** „Keep AirPods mic ready“ braucht macOS 26 oder neuer und kann den Akkuverbrauch erhöhen."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: [
          "**Die [README](https://github.com/zachlatta/freeflow#using-a-local-model) nennt Ollama, LM Studio und andere OpenAI-kompatible Server.**"
        ],
        items: [
          "API-Basis-URL und Modell-IDs für das Sprachmodell in den Einstellungen eintragen.",
          "Die Transkriptions-API-URL separat setzen, wenn die Spracherkennung an anderer Stelle läuft.",
          "Das Standardlimit von 20 Sekunden mit den drei Befehlen `defaults write com.zachlatta.freeflow …_timeout_seconds` aus der README erhöhen.",
          "Die Kontexterfassung auf einen lokalen Anbieter richten oder abschalten, sonst verlassen weiter Bildschirmfotos den Mac."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen",
        content: [
          "**Funktionen laut [README](https://github.com/zachlatta/freeflow#readme) und [Release Notes](https://github.com/zachlatta/freeflow/releases/tag/v1.4.0).**"
        ],
        items: [
          "**Zwei Kürzel.** Halten zum Sprechen oder Tippen zum Starten und Stoppen, beide anpassbar.",
          "**Wörtlich oder bereinigt.** Jedes Kürzel kann Ihren Wortlaut behalten oder glätten.",
          "**Wortschatz und Sprachmakros.** Namen erhalten und feste Texte per Sprachbefehl einfügen.",
          "**Ursprungsfeld.** Auf Wunsch geht der Text dorthin zurück, wo Sie begonnen haben."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Kurze Nachricht.** Fn halten, den Satz sprechen, loslassen, der bereinigte Text erscheint im Feld.",
          "**Edit Mode.** Aktivieren, Text markieren und etwa „make this shorter“ oder „turn this into bullets“ sagen.",
          "**Wörtlicher Wortlaut.** Ein Kürzel behält Ihre Worte, ein anderes glättet sie.",
          "**Projektnamen.** Namen und Fachbegriffe in den eigenen Wortschatz eintragen."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Das 20-Sekunden-Limit bei lokalen Modellen lassen.** Nutzer melden Zeitüberschreitungen ([Issue 318](https://github.com/zachlatta/freeflow/issues/318)).",
          "**Erwarten, dass fehlgeschlagene Aufnahmen bleiben.** Ein Nutzer berichtet, dass eine fehlgeschlagene oder abgebrochene Transkription die Aufnahme löscht ([Issue 317](https://github.com/zachlatta/freeflow/issues/317)).",
          "**Kürzel auf Fn oder Globus-Taste.** Ein Nutzer berichtet, dass Halten auf Fn den Wechsel der macOS-Eingabequelle verschluckt ([Issue 303](https://github.com/zachlatta/freeflow/issues/303)).",
          "**Annehmen, es sei offline.** Mit Standardeinstellungen gehen Audio und Kontext an Groq."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Audio geht an den Transkriptionsanbieter, Text und Kontext an den Anbieter des Sprachmodells.** Laut README gibt es keinen FreeFlow-Server, und das Projekt speichert nichts. Laut Einstellungen bleiben die 20 letzten Durchläufe auf dem Mac. Zur Update-Prüfung kontaktiert die App GitHub."
        ],
        callouts: [
          {
            type: "note",
            text: "Was ein Anbieter speichert, regeln dessen Bedingungen. Das Abschalten des aktiven Fensterkontexts stoppt neue Fotos und Kontextanfragen; laut [Release Notes](https://github.com/zachlatta/freeflow/releases/tag/v1.4.0) kam der Schalter mit 1.4.0."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen es passt",
        items: [
          "**Mac-Nutzer, die kostenlos diktieren wollen** und ein Groq-Konto akzeptieren.",
          "**Wer eigene kompatible Server betreibt** und Zeitlimits anpasst.",
          "**Entwickler**, die eine kleine MIT-App lesen und ändern möchten."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativen im Vergleich",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[FluidVoice](/de/power-local-llm/fluidvoice-review)",
            Plattformen: "Mac",
            "Preis / Lizenz": "Kostenlos / GPL-3.0",
            "Wichtigster Unterschied": "Sprachmodelle und optionale Textbereinigung auf dem Mac"
          },
          {
            App: "[VoiceInk](/de/power-local-llm/voiceink-review)",
            Plattformen: "Mac",
            "Preis / Lizenz": "Einmalzahlung / GPL-3.0-Quellcode",
            "Wichtigster Unterschied": "Lokale Sprachmodelle, Cloud nur auf Wunsch"
          },
          {
            App: "[Handy](/de/power-local-llm/handy-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Lokale Whisper- oder Parakeet-Modelle, fügt in jede App ein"
          }
        ],
        note: "Prüfen Sie Plattformen, Preis und Lizenz auf den Projektseiten."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Funktioniert FreeFlow offline?",
            a: "Nur wenn Transkription und Bereinigung auf Server auf Ihrem Rechner zeigen und die Kontexterfassung lokal läuft oder aus ist. Die Standardeinrichtung braucht Internet."
          },
          {
            q: "Kann ich Ollama nutzen?",
            a: "Die README nennt Ollama und LM Studio als kompatible Sprachmodellanbieter. Für die Transkription braucht es einen kompatiblen Sprachendpunkt, separat einstellbar."
          },
          {
            q: "Warum laufen lokale Anfragen in Zeitüberschreitungen?",
            a: "Das Standardlimit beträgt 20 Sekunden. Die README zeigt Terminalbefehle, um es für langsame lokale Modelle zu erhöhen."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "FreeFlow ist eine kleine, lesbare und kostenlose Diktier-App, sinnvoll, wenn Sie einen Cloud-Anbieter akzeptieren oder eigene Server betreiben. Lokal ist sie ab Werk nicht: Prüfen Sie zuerst Kontextschalter und Anbieteradressen. Geht es um Erkennung auf dem Gerät, vergleichen Sie FluidVoice oder Handy."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Website von FreeFlow](https://freeflow.zachlatta.com/)",
          "[README](https://github.com/zachlatta/freeflow#readme)",
          "[Release 1.4.0](https://github.com/zachlatta/freeflow/releases/tag/v1.4.0)",
          "[Quellcode Einstellungen, Tag v1.4.0](https://github.com/zachlatta/freeflow/blob/v1.4.0/Sources/SettingsView.swift)",
          "[Quellcode Schlüsselablage, Tag v1.4.0](https://github.com/zachlatta/freeflow/blob/v1.4.0/Sources/KeychainStorage.swift)",
          "[Issue 317: gelöschte Aufnahmen](https://github.com/zachlatta/freeflow/issues/317)",
          "[Issue 318](https://github.com/zachlatta/freeflow/issues/318)",
          "[Issue 303](https://github.com/zachlatta/freeflow/issues/303)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[FluidVoice](/de/power-local-llm/fluidvoice-review) — Diktat auf dem Gerät für Mac.",
          "[VoiceInk](/de/power-local-llm/voiceink-review) — Kauf-App mit lokalen Modellen.",
          "[Handy](/de/power-local-llm/handy-review) — kostenloses lokales Diktat für mehrere Plattformen.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — der Katalog lokaler KI-Werkzeuge."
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
    title: "FreeFlow Avis : dictée Mac gratuite qui lit le contexte",
    seoTitle: "FreeFlow Avis : dictée Mac gratuite qui lit le contexte",
    intro: "FreeFlow est une application de dictée Mac gratuite sous licence MIT : maintenez Fn, parlez, et le texte est collé là où vous écrivez. Selon le README, elle lit le contexte de l’application utilisée pour bien orthographier noms et termes. Selon le [site du projet](https://freeflow.zachlatta.com/), seuls les appels API vers les fournisseurs configurés quittent le Mac. Leur contenu compte : en version 1.4.0, le contexte de fenêtre est activé par défaut, une capture d’écran part donc vers le fournisseur de contexte, Groq sauf changement. Sources : le site, le dépôt et le code de la version 1.4.0.",
    metaDescription: "FreeFlow, avis : dictée Mac gratuite sous MIT qui lit le contexte pour bien écrire les noms. Groq par défaut, local possible. Installation, données.",
    twitterDescription: "FreeFlow, avis : dictée Mac gratuite qui orthographie les noms selon le contexte. Installation, modèles locaux et confidentialité.",
    audience: "Utilisateurs de Mac qui veulent dicter gratuitement et savoir ce qui est envoyé à qui, comment les clés d’API sont stockées et comment utiliser des modèles locaux.",
    readTime: "4 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "avis FreeFlow",
    targetKeywords: [
      "avis freeflow",
      "dictée freeflow mac",
      "application freeflow",
      "alternative gratuite à wispr flow",
      "freeflow modèle local",
      "freeflow confidentialité"
    ],
    current_models_mentioned: [
      "Whisper",
      "Qwen"
    ],
    current_hardware_mentioned: [
      "Mac",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**FreeFlow est une dictée Mac gratuite et open source qui, selon son [README](https://github.com/zachlatta/freeflow#readme), lit l’application où vous écrivez pour bien orthographier noms et termes.** **Par défaut c’est un outil cloud : il utilise Groq avec votre clé API et envoie une capture de fenêtre comme contexte, sauf si vous la désactivez.**",
    quickAnswerTop: {
      fr: {
        question: "FreeFlow est-il une application de dictée locale ?",
        answer: "FreeFlow est une dictée Mac gratuite dont le nettoyage tenant compte du contexte vise, selon le README, à bien écrire noms et termes. Elle n’est pas locale par défaut : transcription et nettoyage passent d’abord par Groq. Vous pouvez indiquer à la place des serveurs locaux ou auto-hébergés compatibles OpenAI, avec une adresse de transcription distincte.",
        bullets: [
          "Gratuit, sans abonnement FreeFlow ; le fournisseur est le vôtre.",
          "La version 1.4.0 a été publiée le 17 décembre 2026.",
          "Version universelle ; le code fixe macOS 13 au minimum."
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
        label: "Avant d’installer",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que FreeFlow ?",
        anchor: "what-is-freeflow"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer FreeFlow",
        anchor: "setup"
      },
      {
        label: "Configuration matérielle",
        anchor: "hardware-requirements"
      },
      {
        label: "Prise en charge des modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Fonctions",
        anchor: "key-features"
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
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "À qui il convient",
        anchor: "who-should-use"
      },
      {
        label: "Alternatives",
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
            text: "FreeFlow est une application Mac gratuite qui transforme la parole, touche maintenue, en texte nettoyé via des fournisseurs de transcription et de modèle."
          },
          {
            type: "plain-terms",
            text: "Il n’existe pas de serveur FreeFlow, mais votre audio, et par défaut une image de votre fenêtre, partent vers le fournisseur choisi."
          }
        ],
        items: [
          "Version : 1.4.0 (17 décembre 2026) ; la branche principale a reçu des commits le 18 décembre 2026.",
          "Fournisseur par défaut : Groq, avec une clé d’API à créer.",
          "Contexte : captures de fenêtre et repli sur le bureau entier sont actifs tant que vous ne les coupez pas.",
          "Local : possible avec des serveurs compatibles ; l’éditeur dit les modèles locaux souvent plus lents."
        ],
        callouts: [
          {
            type: "note",
            text: "D’après le site, le README et le code source de la 1.4.0. PromptQuorum n’a ni installé ni testé FreeFlow."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer FreeFlow",
        content: "**Ouvrez les réglages de contexte avant de dicter à côté de documents confidentiels.**",
        items: [
          "Capture de fenêtre : selon le [code des réglages](https://github.com/zachlatta/freeflow/blob/v1.4.0/Sources/SettingsView.swift), si la capture de fenêtre échoue, FreeFlow peut capturer tout le bureau, autres applications comprises, et l’envoyer au fournisseur de contexte.",
          "Limite connue : un [ticket ouvert](https://github.com/zachlatta/freeflow/issues/317) signale qu’une transcription échouée ou annulée supprime l’enregistrement.",
          "Prudence : la 1.4.0 [enregistre les clés d’API](https://github.com/zachlatta/freeflow/blob/v1.4.0/Sources/KeychainStorage.swift) dans un fichier de réglages lisible par votre seul compte, et non dans le trousseau macOS.",
          "Alternatives : [FluidVoice](/fr/power-local-llm/fluidvoice-review) pour la reconnaissance sur l’appareil, [VoiceInk](/fr/power-local-llm/voiceink-review) en application payante à modèles locaux."
        ],
        note: "Les signalements d’issues viennent d’utilisateurs."
      },
      overview: {
        id: "what-is-freeflow",
        title: "Qu’est-ce que FreeFlow ?",
        content: [
          "**FreeFlow enregistre pendant que vous tenez un raccourci, envoie l’audio à la transcription, fait nettoyer le texte par un modèle de langue puis le colle.** Un Edit Mode facultatif réécrit une sélection sur instruction orale.",
          "L’application est publiée sous licence MIT sur [zachlatta/freeflow](https://github.com/zachlatta/freeflow) et ne vise que macOS. Le README cite un second mainteneur et la compare à Wispr Flow, Superwhisper et Monologue."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**Le fichier .dmg se trouve dans la [version 1.4.0](https://github.com/zachlatta/freeflow/releases/tag/v1.4.0).**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "macOS",
            "Comment l’obtenir": ".dmg universel (Apple silicon et Intel)"
          },
          {
            Option: "Prérequis",
            "Comment l’obtenir": "macOS 13 ou plus selon la liste de propriétés"
          },
          {
            Option: "Fournisseur",
            "Comment l’obtenir": "Clé Groq ou votre propre point d’accès compatible"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[freeflow.zachlatta.com](https://freeflow.zachlatta.com/)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/zachlatta/freeflow) (MIT)"
          }
        ],
        note: "L’application est gratuite. Un fournisseur cloud peut appliquer ses limites ou tarifs."
      },
      setup: {
        id: "setup",
        title: "Installer FreeFlow",
        content: [
          "**L’ordre suit le démarrage rapide du README.**"
        ],
        numberedItems: [
          "Téléchargez [FreeFlow.dmg](https://github.com/zachlatta/freeflow/releases/latest/download/FreeFlow.dmg) et installez-le.",
          "Créez une clé API Groq gratuite sur [groq.com](https://groq.com/) et saisissez-la.",
          "Maintenez Fn pour parler, ou tapez Commande-Fn pour démarrer et arrêter ; le texte est collé dans le champ actif.",
          "Dans les réglages, décidez si le contexte de la fenêtre active reste activé."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Configuration matérielle",
        content: [
          "**L’application fonctionne sur les Mac Apple silicon et Intel.**"
        ],
        items: [
          "**Mac :** version universelle ; la liste de propriétés fixe macOS 13 au minimum.",
          "**Usage cloud :** le traitement vocal a lieu chez le fournisseur, il faut donc Internet.",
          "**Usage local :** les besoins dépendent du serveur et des modèles ; le README indique que les modèles locaux sont souvent plus lents, surtout au démarrage à froid, sur de longs enregistrements ou une machine chargée.",
          "**Option AirPods :** « Keep AirPods mic ready » demande macOS 26 ou plus et peut consommer plus de batterie."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        content: [
          "**Le [README](https://github.com/zachlatta/freeflow#using-a-local-model) cite Ollama, LM Studio et d’autres serveurs compatibles OpenAI.**"
        ],
        items: [
          "Renseignez l’URL de base de l’API et les identifiants du modèle de langage dans les réglages.",
          "Définissez à part l’URL de l’API de transcription si la reconnaissance vocale est ailleurs.",
          "Augmentez les délais par défaut de 20 secondes avec les trois commandes `defaults write com.zachlatta.freeflow …_timeout_seconds` du README.",
          "Dirigez la capture de contexte vers un fournisseur local ou désactivez-la, sinon des captures quittent toujours le Mac."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions",
        content: [
          "**Fonctions d’après le [README](https://github.com/zachlatta/freeflow#readme) et les [notes de version](https://github.com/zachlatta/freeflow/releases/tag/v1.4.0).**"
        ],
        items: [
          "**Deux raccourcis.** Maintenir pour parler ou appuyer pour démarrer et arrêter, tous deux modifiables.",
          "**Mot à mot ou nettoyé.** Chaque raccourci garde vos mots ou les met au propre.",
          "**Vocabulaire et macros vocales.** Noms préservés et textes fixes collés à la voix.",
          "**Champ d’origine.** En option, le texte revient là où vous avez commencé."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Message rapide.** Maintenez Fn, dites la phrase, relâchez : le texte nettoyé apparaît dans le champ.",
          "**Edit Mode.** Activez-le, surlignez du texte et dites « make this shorter » ou « turn this into bullets ».",
          "**Mots exacts.** Un raccourci garde vos mots, un autre les nettoie.",
          "**Noms de projet.** Ajoutez noms et jargon au vocabulaire personnalisé."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Garder la limite de 20 secondes avec des modèles locaux.** Des utilisateurs signalent des dépassements de délai ([issue 318](https://github.com/zachlatta/freeflow/issues/318)).",
          "**Croire que les enregistrements en échec sont conservés.** Un utilisateur signale qu’une transcription échouée ou annulée supprime l’enregistrement ([issue 317](https://github.com/zachlatta/freeflow/issues/317)).",
          "**Raccourci sur Fn ou Globe.** Un utilisateur signale que le maintien sur Fn absorbe le changement de source de saisie de macOS ([issue 303](https://github.com/zachlatta/freeflow/issues/303)).",
          "**Penser qu’il est hors ligne.** Avec les réglages par défaut, l’audio et le contexte vont chez Groq."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**L’audio va au service de transcription, le texte et le contexte au service du modèle de langue.** Le README indique qu’il n’y a pas de serveur FreeFlow et que le projet ne conserve rien. Les réglages précisent que les 20 derniers essais restent sur le Mac. L’application contacte aussi GitHub pour les mises à jour."
        ],
        callouts: [
          {
            type: "note",
            text: "La conservation par un fournisseur dépend de ses conditions. Couper le contexte de fenêtre arrête les nouvelles captures et requêtes ; les [notes de version](https://github.com/zachlatta/freeflow/releases/tag/v1.4.0) indiquent que ce réglage est arrivé avec la 1.4.0."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui il convient",
        items: [
          "**Ceux qui veulent dicter gratuitement sur Mac** avec un compte Groq.",
          "**Ceux qui exploitent leurs serveurs compatibles** et ajusteront les délais.",
          "**Les développeurs** qui veulent une petite application MIT à lire et modifier."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternatives",
        columns: [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        rows: [
          {
            Application: "[FluidVoice](/fr/power-local-llm/fluidvoice-review)",
            Plateformes: "Mac",
            "Prix / licence": "Gratuit / GPL-3.0",
            "Différence principale": "Modèles vocaux et nettoyage facultatif sur le Mac"
          },
          {
            Application: "[VoiceInk](/fr/power-local-llm/voiceink-review)",
            Plateformes: "Mac",
            "Prix / licence": "Achat unique / source GPL-3.0",
            "Différence principale": "Modèles vocaux locaux, cloud sur activation"
          },
          {
            Application: "[Handy](/fr/power-local-llm/handy-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Modèles Whisper ou Parakeet locaux, collage dans toute application"
          }
        ],
        note: "Vérifiez plateformes, prix et licence sur la page de chaque projet."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "FreeFlow fonctionne-t-il hors ligne ?",
            a: "Seulement si transcription et nettoyage visent des serveurs sur votre machine et si le contexte est local ou coupé. La configuration par défaut exige Internet."
          },
          {
            q: "Peut-on utiliser Ollama ?",
            a: "Le README cite Ollama et LM Studio comme fournisseurs compatibles de modèles de langue. La transcription demande un point d’accès vocal compatible, réglable à part."
          },
          {
            q: "Pourquoi les requêtes locales expirent-elles ?",
            a: "Le délai par défaut est de 20 secondes. Le README donne des commandes pour l’allonger avec des modèles lents."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "FreeFlow est une petite application gratuite et lisible, pertinente si vous acceptez un fournisseur cloud ou hébergez le vôtre. Ne la croyez pas locale d’emblée : vérifiez d’abord les réglages de contexte et les adresses. Pour une reconnaissance sur l’appareil, comparez FluidVoice ou Handy."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site de FreeFlow](https://freeflow.zachlatta.com/)",
          "[README](https://github.com/zachlatta/freeflow#readme)",
          "[Version 1.4.0](https://github.com/zachlatta/freeflow/releases/tag/v1.4.0)",
          "[Code des réglages, tag v1.4.0](https://github.com/zachlatta/freeflow/blob/v1.4.0/Sources/SettingsView.swift)",
          "[Code du stockage des clés, tag v1.4.0](https://github.com/zachlatta/freeflow/blob/v1.4.0/Sources/KeychainStorage.swift)",
          "[Ticket 317 : enregistrements supprimés](https://github.com/zachlatta/freeflow/issues/317)",
          "[Issue 318](https://github.com/zachlatta/freeflow/issues/318)",
          "[Issue 303](https://github.com/zachlatta/freeflow/issues/303)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[FluidVoice](/fr/power-local-llm/fluidvoice-review) — dictée sur l’appareil pour Mac.",
          "[VoiceInk](/fr/power-local-llm/voiceink-review) — application payante à modèles locaux.",
          "[Handy](/fr/power-local-llm/handy-review) — dictée locale gratuite multiplateforme.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue des outils d’IA locale."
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
    title: "FreeFlow Reseña: dictado gratis en Mac con contexto",
    seoTitle: "FreeFlow Reseña: dictado gratis en Mac con contexto",
    intro: "FreeFlow es una app de dictado para Mac gratuita con licencia MIT: mantén Fn, habla y el texto se pega donde estás escribiendo. Según el README, lee el contexto de la app en uso para escribir correctamente nombres y términos. El [sitio del proyecto](https://freeflow.zachlatta.com/) dice que solo salen del Mac las llamadas API a los proveedores que configures. Importa lo que contienen: en la versión 1.4.0 el contexto de ventana está activado de fábrica, así que una captura va al proveedor de contexto, Groq salvo que lo cambies. Fuentes: el sitio, el repositorio y el código de la versión 1.4.0.",
    metaDescription: "Reseña de FreeFlow: dictado gratis para Mac con licencia MIT que lee el contexto para escribir bien los nombres. Groq por defecto, local opcional.",
    twitterDescription: "Reseña de FreeFlow: dictado gratis para Mac que escribe bien los nombres según el contexto. Instalación, modelos locales y privacidad.",
    audience: "Usuarios de Mac que quieren dictar gratis y saber qué se envía a quién, cómo se guardan las claves de API y cómo usar modelos locales.",
    readTime: "4 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "reseña de FreeFlow",
    targetKeywords: [
      "reseña freeflow",
      "dictado freeflow mac",
      "app freeflow",
      "alternativa gratis a wispr flow",
      "freeflow modelo local",
      "freeflow privacidad"
    ],
    current_models_mentioned: [
      "Whisper",
      "Qwen"
    ],
    current_hardware_mentioned: [
      "Mac",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**FreeFlow es un dictado para Mac gratuito y de código abierto que, según su [README](https://github.com/zachlatta/freeflow#readme), lee la app donde escribes para poner bien nombres y términos.** **De fábrica es una herramienta en la nube: usa Groq con tu clave API y envía una captura de la ventana como contexto salvo que lo desactives.**",
    quickAnswerTop: {
      es: {
        question: "¿Es FreeFlow una app de dictado local?",
        answer: "FreeFlow es dictado gratis para Mac cuya limpieza según el contexto busca, según el README, escribir bien nombres y términos. No es local de fábrica: la transcripción y la limpieza empiezan en Groq. Puedes indicar en su lugar servidores locales o autoalojados compatibles con OpenAI, con una dirección de transcripción aparte.",
        bullets: [
          "Gratis, sin suscripción de FreeFlow; el proveedor lo pones tú.",
          "La versión 1.4.0 se publicó el 17 de diciembre de 2026.",
          "Compilación universal; el código fija macOS 13 como mínimo."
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
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es FreeFlow?",
        anchor: "what-is-freeflow"
      },
      {
        label: "Dónde conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo configurar FreeFlow",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-models"
      },
      {
        label: "Funciones",
        anchor: "key-features"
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
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Para quién es",
        anchor: "who-should-use"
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
        id: "tldr",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "FreeFlow es una app de Mac gratuita que convierte lo que dices, con una tecla pulsada, en texto limpio mediante proveedores de transcripción y de modelos."
          },
          {
            type: "plain-terms",
            text: "No hay servidor de FreeFlow, pero tu audio y, por defecto, una imagen de tu ventana van al proveedor configurado."
          }
        ],
        items: [
          "Versión: 1.4.0 (17 de diciembre de 2026); la rama principal tuvo cambios el 18 de diciembre de 2026.",
          "Proveedor por defecto: Groq, con una clave de API que creas tú.",
          "Contexto: las capturas de ventana y el recurso al escritorio completo siguen activos hasta que los apagas.",
          "En local: posible con servidores compatibles; el autor dice que los modelos locales suelen ser más lentos."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en el sitio, el README y el código de la 1.4.0. PromptQuorum no ha instalado ni probado FreeFlow."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar FreeFlow",
        content: "**Abre los ajustes de contexto antes de dictar junto a material confidencial.**",
        items: [
          "Captura de ventana: según el [código de ajustes](https://github.com/zachlatta/freeflow/blob/v1.4.0/Sources/SettingsView.swift), si falla la captura de la ventana, FreeFlow puede capturar todo el escritorio, incluidas otras apps, y enviarlo al proveedor de contexto.",
          "Límite conocido: una [incidencia abierta](https://github.com/zachlatta/freeflow/issues/317) indica que una transcripción fallida o cancelada borra la grabación.",
          "Precaución: la 1.4.0 [guarda las claves de API](https://github.com/zachlatta/freeflow/blob/v1.4.0/Sources/KeychainStorage.swift) en un archivo de ajustes legible solo por tu usuario, no en el llavero de macOS.",
          "Alternativas: [FluidVoice](/es/power-local-llm/fluidvoice-review) para reconocimiento en el dispositivo, [VoiceInk](/es/power-local-llm/voiceink-review) como app de pago con modelos locales."
        ],
        note: "Los informes de issues provienen de usuarios."
      },
      overview: {
        id: "what-is-freeflow",
        title: "¿Qué es FreeFlow?",
        content: [
          "**FreeFlow graba mientras mantienes un atajo, envía el audio a transcribir, deja que un modelo de lenguaje limpie el texto y lo pega.** Un Edit Mode opcional reescribe el texto seleccionado según una orden hablada.",
          "Se publica con licencia MIT en [zachlatta/freeflow](https://github.com/zachlatta/freeflow) y es solo para macOS. El README menciona a un segundo responsable y la compara con Wispr Flow, Superwhisper y Monologue."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Dónde conseguirlo",
        content: [
          "**El archivo .dmg está en la [versión 1.4.0](https://github.com/zachlatta/freeflow/releases/tag/v1.4.0).**"
        ],
        columns: [
          "Opción",
          "Cómo conseguirlo"
        ],
        rows: [
          {
            "Opción": "macOS",
            "Cómo conseguirlo": ".dmg universal (Apple silicon e Intel)"
          },
          {
            "Opción": "Requisitos",
            "Cómo conseguirlo": "macOS 13 o posterior según la lista de propiedades"
          },
          {
            "Opción": "Proveedor",
            "Cómo conseguirlo": "Clave de Groq o tu propio punto compatible"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[freeflow.zachlatta.com](https://freeflow.zachlatta.com/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[GitHub](https://github.com/zachlatta/freeflow) (MIT)"
          }
        ],
        note: "La app es gratuita. Un proveedor en la nube puede aplicar sus límites o cargos."
      },
      setup: {
        id: "setup",
        title: "Cómo configurar FreeFlow",
        content: [
          "**El orden sigue el inicio rápido del README.**"
        ],
        numberedItems: [
          "Descarga [FreeFlow.dmg](https://github.com/zachlatta/freeflow/releases/latest/download/FreeFlow.dmg) e instálalo.",
          "Consigue una clave API gratuita de Groq en [groq.com](https://groq.com/) e introdúcela.",
          "Mantén Fn para hablar, o pulsa Comando-Fn para empezar y parar; el texto se pega en el campo actual.",
          "En los ajustes, decide si el contexto de la ventana activa queda activado."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**La app funciona en Mac con Apple silicon e Intel.**"
        ],
        items: [
          "**Mac:** compilación universal; la lista de propiedades fija macOS 13 como mínimo.",
          "**Uso en la nube:** el trabajo de voz se hace en el proveedor, así que necesitas internet.",
          "**Uso local:** depende del servidor y los modelos; el README dice que los modelos locales suelen ser más lentos, sobre todo en frío, con grabaciones largas o equipos cargados.",
          "**Opción AirPods:** «Keep AirPods mic ready» requiere macOS 26 o posterior y puede gastar más batería."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        content: [
          "**El [README](https://github.com/zachlatta/freeflow#using-a-local-model) nombra Ollama, LM Studio y otros servidores compatibles con OpenAI.**"
        ],
        items: [
          "Configura en ajustes la URL base de la API y los ID del modelo de lenguaje.",
          "Define aparte la URL de la API de transcripción si el reconocimiento está en otro punto.",
          "Sube los tiempos de espera de 20 segundos con los tres comandos `defaults write com.zachlatta.freeflow …_timeout_seconds` del README.",
          "Dirige la captura de contexto a un proveedor local o desactívala; si no, las capturas siguen saliendo del Mac."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones",
        content: [
          "**Funciones según el [README](https://github.com/zachlatta/freeflow#readme) y las [notas de versión](https://github.com/zachlatta/freeflow/releases/tag/v1.4.0).**"
        ],
        items: [
          "**Dos atajos.** Mantener para hablar o pulsar para empezar y parar, ambos configurables.",
          "**Literal o pulido.** Cada atajo puede respetar tus palabras o limpiarlas.",
          "**Vocabulario y macros de voz.** Nombres que se conservan y textos fijos que se pegan al decirlos.",
          "**Campo original.** Opcionalmente devuelve el texto adonde empezaste."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Mensaje rápido.** Mantén Fn, di la frase, suelta y el texto limpio aparece en el campo.",
          "**Edit Mode.** Actívalo, selecciona texto y di «make this shorter» o «turn this into bullets».",
          "**Palabras exactas.** Un atajo conserva tus palabras y otro las limpia.",
          "**Nombres de proyectos.** Añade nombres y jerga al vocabulario propio."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Dejar el límite de 20 segundos con modelos locales.** Hay usuarios que informan de tiempos agotados ([issue 318](https://github.com/zachlatta/freeflow/issues/318)).",
          "**Esperar que se conserven las grabaciones fallidas.** Un usuario informa de que una transcripción fallida o cancelada borra la grabación ([issue 317](https://github.com/zachlatta/freeflow/issues/317)).",
          "**Atajo en Fn o tecla Globo.** Un usuario informa de que mantener Fn absorbe el cambio de fuente de entrada de macOS ([issue 303](https://github.com/zachlatta/freeflow/issues/303)).",
          "**Suponer que funciona sin conexión.** Con los ajustes por defecto, el audio y el contexto van a Groq."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**El audio va al proveedor de transcripción; el texto y el contexto, al del modelo de lenguaje.** El README dice que no hay servidor de FreeFlow y que el proyecto no conserva nada. Los ajustes indican que las 20 últimas ejecuciones quedan en tu Mac. La app también consulta GitHub para actualizaciones."
        ],
        callouts: [
          {
            type: "note",
            text: "Lo que conserve un proveedor depende de sus condiciones. Apagar el contexto de ventana detiene nuevas capturas y peticiones; según las [notas de versión](https://github.com/zachlatta/freeflow/releases/tag/v1.4.0), el interruptor llegó con la 1.4.0."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Usuarios de Mac que quieren dictar gratis** y aceptan una cuenta de Groq.",
          "**Quien tenga sus propios servidores compatibles** y ajuste los tiempos de espera.",
          "**Desarrolladores** que quieran una app MIT pequeña para leer y modificar."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativas",
        columns: [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            App: "[FluidVoice](/es/power-local-llm/fluidvoice-review)",
            Plataformas: "Mac",
            "Precio / licencia": "Gratis / GPL-3.0",
            "Diferencia principal": "Modelos de voz y limpieza opcional en el Mac"
          },
          {
            App: "[VoiceInk](/es/power-local-llm/voiceink-review)",
            Plataformas: "Mac",
            "Precio / licencia": "Pago único / código GPL-3.0",
            "Diferencia principal": "Modelos de voz locales, nube solo si la activas"
          },
          {
            App: "[Handy](/es/power-local-llm/handy-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Modelos Whisper o Parakeet locales, pega en cualquier app"
          }
        ],
        note: "Comprueba plataformas, precio y licencia en la página de cada proyecto."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Funciona FreeFlow sin conexión?",
            a: "Solo si la transcripción y la limpieza apuntan a servidores de tu equipo y el contexto es local o está apagado. La configuración inicial necesita Internet."
          },
          {
            q: "¿Puedo usar Ollama?",
            a: "El README cita Ollama y LM Studio como proveedores compatibles de modelos de lenguaje. La transcripción necesita un punto de voz compatible, que se configura aparte."
          },
          {
            q: "¿Por qué caducan las peticiones locales?",
            a: "El límite por defecto es de 20 segundos. El README muestra comandos para ampliarlo con modelos lentos."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "FreeFlow es una app de dictado pequeña, legible y gratuita, adecuada si aceptas un proveedor en la nube o tienes el tuyo. No la des por local: revisa antes los interruptores de contexto y las direcciones. Si buscas reconocimiento en el dispositivo, compara FluidVoice o Handy."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Sitio de FreeFlow](https://freeflow.zachlatta.com/)",
          "[README](https://github.com/zachlatta/freeflow#readme)",
          "[Versión 1.4.0](https://github.com/zachlatta/freeflow/releases/tag/v1.4.0)",
          "[Código de ajustes, etiqueta v1.4.0](https://github.com/zachlatta/freeflow/blob/v1.4.0/Sources/SettingsView.swift)",
          "[Código de guardado de claves, etiqueta v1.4.0](https://github.com/zachlatta/freeflow/blob/v1.4.0/Sources/KeychainStorage.swift)",
          "[Incidencia 317: grabaciones borradas](https://github.com/zachlatta/freeflow/issues/317)",
          "[Issue 318](https://github.com/zachlatta/freeflow/issues/318)",
          "[Issue 303](https://github.com/zachlatta/freeflow/issues/303)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[FluidVoice](/es/power-local-llm/fluidvoice-review) — dictado en el dispositivo para Mac.",
          "[VoiceInk](/es/power-local-llm/voiceink-review) — app de pago con modelos locales.",
          "[Handy](/es/power-local-llm/handy-review) — dictado local gratuito multiplataforma.",
          "[Directorio de software de IA local](/es/directory) — el catálogo de herramientas de IA local."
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
    title: "FreeFlow Análise: ditado grátis no Mac com contexto",
    seoTitle: "FreeFlow Análise: ditado grátis no Mac com contexto",
    intro: "O FreeFlow é um app de ditado para Mac gratuito com licença MIT: segure Fn, fale e o texto é colado onde você está digitando. Segundo o README, ele lê o contexto do app em uso para escrever nomes e termos corretamente. O [site do projeto](https://freeflow.zachlatta.com/) diz que só saem do Mac as chamadas de API aos provedores configurados. O conteúdo delas importa: na versão 1.4.0 o contexto de janela vem ligado, então uma captura vai ao provedor de contexto, o Groq se você não mudar. Fontes: o site, o repositório e o código da versão 1.4.0.",
    metaDescription: "Análise do FreeFlow: ditado grátis para Mac com licença MIT que lê o contexto para acertar nomes. Groq por padrão, local opcional. Instalação.",
    twitterDescription: "Análise do FreeFlow: ditado grátis para Mac que acerta nomes pelo contexto. Instalação, modelos locais e privacidade.",
    audience: "Usuários de Mac que querem ditar de graça e saber o que é enviado a quem, como as chaves de API são guardadas e como usar modelos locais.",
    readTime: "4 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "análise do FreeFlow",
    targetKeywords: [
      "freeflow análise",
      "ditado freeflow mac",
      "app freeflow",
      "alternativa gratuita ao wispr flow",
      "freeflow modelo local",
      "freeflow privacidade"
    ],
    current_models_mentioned: [
      "Whisper",
      "Qwen"
    ],
    current_hardware_mentioned: [
      "Mac",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**O FreeFlow é um ditado para Mac gratuito e de código aberto que, segundo o [README](https://github.com/zachlatta/freeflow#readme), lê o app em que você digita para acertar nomes e termos.** **Por padrão é uma ferramenta em nuvem: usa o Groq com a sua chave de API e envia uma captura da janela como contexto, a menos que você desligue.**",
    quickAnswerTop: {
      pt: {
        question: "O FreeFlow é um app de ditado local?",
        answer: "O FreeFlow é um ditado grátis para Mac cuja limpeza sensível ao contexto, segundo o README, busca escrever nomes e termos corretamente. Ele não é local por padrão: transcrição e limpeza começam no Groq. Você pode apontar para servidores locais ou auto-hospedados compatíveis com OpenAI, com um endereço de transcrição separado.",
        bullets: [
          "Gratuito, sem assinatura do FreeFlow; o provedor é seu.",
          "A versão 1.4.0 saiu em 17 de dezembro de 2026.",
          "Versão universal; o código define macOS 13 como mínimo."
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
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "O que é o FreeFlow?",
        anchor: "what-is-freeflow"
      },
      {
        label: "Onde obter",
        anchor: "get-it"
      },
      {
        label: "Como configurar o FreeFlow",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-models"
      },
      {
        label: "Recursos",
        anchor: "key-features"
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
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
      },
      {
        label: "Para quem serve",
        anchor: "who-should-use"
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
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O FreeFlow é um app gratuito para Mac que transforma a fala, com a tecla pressionada, em texto limpo por meio de provedores de transcrição e de modelo."
          },
          {
            type: "plain-terms",
            text: "Não existe servidor do FreeFlow, mas o seu áudio e, por padrão, uma imagem da sua janela vão para o provedor configurado."
          }
        ],
        items: [
          "Versão: 1.4.0 (17 de dezembro de 2026); o ramo principal teve commits em 18 de dezembro de 2026.",
          "Provedor padrão: Groq, com uma chave de API criada por você.",
          "Contexto: capturas de janela e o recurso à área de trabalho inteira ficam ligados até você desligar.",
          "Local: possível com servidores compatíveis; o autor diz que modelos locais costumam ser mais lentos."
        ],
        callouts: [
          {
            type: "note",
            text: "Baseado no site, no README e no código da 1.4.0. A PromptQuorum não instalou nem testou o FreeFlow."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o FreeFlow",
        content: "**Abra as configurações de contexto antes de ditar perto de material confidencial.**",
        items: [
          "Captura de janela: segundo o [código das configurações](https://github.com/zachlatta/freeflow/blob/v1.4.0/Sources/SettingsView.swift), se a captura da janela falhar, o FreeFlow pode capturar a área de trabalho inteira, com outros apps, e enviá-la ao provedor de contexto.",
          "Limite conhecido: uma [issue aberta](https://github.com/zachlatta/freeflow/issues/317) relata que uma transcrição com falha ou cancelada apaga a gravação.",
          "Atenção: a 1.4.0 [guarda as chaves de API](https://github.com/zachlatta/freeflow/blob/v1.4.0/Sources/KeychainStorage.swift) em um arquivo de configurações legível só pelo seu usuário, não no Chaveiro do macOS.",
          "Alternativas: [FluidVoice](/pt/power-local-llm/fluidvoice-review) para reconhecimento no aparelho, [VoiceInk](/pt/power-local-llm/voiceink-review) como app pago com modelos locais."
        ],
        note: "Os relatos em issues vêm de usuários."
      },
      overview: {
        id: "what-is-freeflow",
        title: "O que é o FreeFlow?",
        content: [
          "**O FreeFlow grava enquanto você segura um atalho, envia o áudio para transcrição, deixa um modelo de linguagem limpar o texto e cola o resultado.** Um Edit Mode opcional reescreve o texto selecionado a partir de uma instrução falada.",
          "É publicado sob licença MIT em [zachlatta/freeflow](https://github.com/zachlatta/freeflow) e roda só no macOS. O README cita um segundo mantenedor e o compara a Wispr Flow, Superwhisper e Monologue."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Onde obter",
        content: [
          "**O arquivo .dmg está na [versão 1.4.0](https://github.com/zachlatta/freeflow/releases/tag/v1.4.0).**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "macOS",
            "Como obter": ".dmg universal (Apple silicon e Intel)"
          },
          {
            "Opção": "Requisitos",
            "Como obter": "macOS 13 ou superior segundo a lista de propriedades"
          },
          {
            "Opção": "Provedor",
            "Como obter": "Chave do Groq ou seu próprio ponto compatível"
          },
          {
            "Opção": "Site",
            "Como obter": "[freeflow.zachlatta.com](https://freeflow.zachlatta.com/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/zachlatta/freeflow) (MIT)"
          }
        ],
        note: "O app é gratuito. Um provedor de nuvem pode aplicar limites ou cobranças próprias."
      },
      setup: {
        id: "setup",
        title: "Como configurar o FreeFlow",
        content: [
          "**A ordem segue o início rápido do README.**"
        ],
        numberedItems: [
          "Baixe o [FreeFlow.dmg](https://github.com/zachlatta/freeflow/releases/latest/download/FreeFlow.dmg) e instale.",
          "Crie uma chave de API gratuita do Groq em [groq.com](https://groq.com/) e insira-a.",
          "Segure Fn para falar, ou toque Command-Fn para iniciar e parar; o texto é colado no campo atual.",
          "Nas configurações, decida se o contexto da janela ativa fica ligado."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**O app roda em Macs com Apple silicon e Intel.**"
        ],
        items: [
          "**Mac:** versão universal; a lista de propriedades define macOS 13 como mínimo.",
          "**Uso em nuvem:** o processamento de voz é no provedor, então é preciso internet.",
          "**Uso local:** depende do servidor e dos modelos; o README diz que modelos locais costumam ser mais lentos, sobretudo na partida a frio, em gravações longas ou com o computador ocupado.",
          "**Opção AirPods:** “Keep AirPods mic ready” exige macOS 26 ou mais recente e pode gastar mais bateria."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        content: [
          "**O [README](https://github.com/zachlatta/freeflow#using-a-local-model) cita Ollama, LM Studio e outros servidores compatíveis com OpenAI.**"
        ],
        items: [
          "Informe nas configurações a URL base da API e os IDs do modelo de linguagem.",
          "Defina à parte a URL da API de transcrição se o reconhecimento estiver em outro endereço.",
          "Aumente os limites de 20 segundos com os três comandos `defaults write com.zachlatta.freeflow …_timeout_seconds` do README.",
          "Aponte a captura de contexto para um provedor local ou desligue-a; senão as capturas continuam saindo do Mac."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos",
        content: [
          "**Funções segundo o [README](https://github.com/zachlatta/freeflow#readme) e as [notas de versão](https://github.com/zachlatta/freeflow/releases/tag/v1.4.0).**"
        ],
        items: [
          "**Dois atalhos.** Segurar para falar ou tocar para iniciar e parar, ambos configuráveis.",
          "**Literal ou revisado.** Cada atalho mantém suas palavras ou as limpa.",
          "**Vocabulário e macros de voz.** Nomes preservados e textos fixos colados por comando.",
          "**Campo original.** Opcionalmente devolve o texto onde você começou."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Mensagem rápida.** Segure Fn, diga a frase, solte e o texto limpo aparece no campo.",
          "**Edit Mode.** Ative, selecione um texto e diga “make this shorter” ou “turn this into bullets”.",
          "**Palavras exatas.** Um atalho mantém suas palavras e outro as limpa.",
          "**Nomes de projeto.** Adicione nomes e jargões ao vocabulário próprio."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Manter o limite de 20 segundos com modelos locais.** Usuários relatam estouros de tempo ([issue 318](https://github.com/zachlatta/freeflow/issues/318)).",
          "**Esperar que gravações com falha fiquem salvas.** Um usuário relata que uma transcrição com falha ou cancelada apaga a gravação ([issue 317](https://github.com/zachlatta/freeflow/issues/317)).",
          "**Atalho em Fn ou tecla Globo.** Um usuário relata que segurar Fn engole a troca de fonte de entrada do macOS ([issue 303](https://github.com/zachlatta/freeflow/issues/303)).",
          "**Supor que funciona offline.** Com as configurações padrão, áudio e contexto vão para o Groq."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**O áudio vai ao provedor de transcrição; texto e contexto, ao provedor do modelo de linguagem.** O README diz que não há servidor do FreeFlow e que o projeto não retém nada. As configurações informam que as 20 execuções mais recentes ficam no Mac. O app também consulta o GitHub para atualizações."
        ],
        callouts: [
          {
            type: "note",
            text: "O que um provedor guarda depende dos termos dele. Desligar o contexto de janela interrompe novas capturas e pedidos; segundo as [notas de versão](https://github.com/zachlatta/freeflow/releases/tag/v1.4.0), a opção chegou na 1.4.0."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Usuários de Mac que querem ditar de graça** e aceitam uma conta no Groq.",
          "**Quem mantém servidores compatíveis próprios** e ajusta os tempos limite.",
          "**Desenvolvedores** que querem um app MIT pequeno para ler e alterar."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativas",
        columns: [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        rows: [
          {
            App: "[FluidVoice](/pt/power-local-llm/fluidvoice-review)",
            Plataformas: "Mac",
            "Preço / licença": "Grátis / GPL-3.0",
            "Principal diferença": "Modelos de voz e limpeza opcional no Mac"
          },
          {
            App: "[VoiceInk](/pt/power-local-llm/voiceink-review)",
            Plataformas: "Mac",
            "Preço / licença": "Compra única / código GPL-3.0",
            "Principal diferença": "Modelos de voz locais, nuvem só se ativada"
          },
          {
            App: "[Handy](/pt/power-local-llm/handy-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Modelos Whisper ou Parakeet locais, cola em qualquer app"
          }
        ],
        note: "Confira plataformas, preço e licença na página de cada projeto."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O FreeFlow funciona offline?",
            a: "Só se transcrição e limpeza apontarem para servidores na sua máquina e o contexto for local ou estiver desligado. A configuração inicial precisa de internet."
          },
          {
            q: "Posso usar o Ollama?",
            a: "O README cita Ollama e LM Studio como provedores compatíveis de modelos de linguagem. A transcrição precisa de um ponto de voz compatível, configurado à parte."
          },
          {
            q: "Por que pedidos locais expiram?",
            a: "O limite padrão é de 20 segundos. O README mostra comandos para aumentá-lo com modelos lentos."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O FreeFlow é um app de ditado pequeno, legível e gratuito, que faz sentido se você aceita um provedor de nuvem ou tem o seu. Não presuma que é local: confira antes as opções de contexto e os endereços. Se quer reconhecimento no aparelho, compare FluidVoice ou Handy."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do FreeFlow](https://freeflow.zachlatta.com/)",
          "[README](https://github.com/zachlatta/freeflow#readme)",
          "[Versão 1.4.0](https://github.com/zachlatta/freeflow/releases/tag/v1.4.0)",
          "[Código das configurações, tag v1.4.0](https://github.com/zachlatta/freeflow/blob/v1.4.0/Sources/SettingsView.swift)",
          "[Código da guarda de chaves, tag v1.4.0](https://github.com/zachlatta/freeflow/blob/v1.4.0/Sources/KeychainStorage.swift)",
          "[Issue 317: gravações apagadas](https://github.com/zachlatta/freeflow/issues/317)",
          "[Issue 318](https://github.com/zachlatta/freeflow/issues/318)",
          "[Issue 303](https://github.com/zachlatta/freeflow/issues/303)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[FluidVoice](/pt/power-local-llm/fluidvoice-review) — ditado no aparelho para Mac.",
          "[VoiceInk](/pt/power-local-llm/voiceink-review) — app pago com modelos locais.",
          "[Handy](/pt/power-local-llm/handy-review) — ditado local gratuito multiplataforma.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo de ferramentas de IA local."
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
    title: "FreeFlowレビュー：文脈を読むMac向け無料音声入力",
    seoTitle: "FreeFlowレビュー：文脈を読むMac向け無料音声入力",
    intro: "FreeFlowはMITライセンスの無料Mac音声入力アプリです。Fnを押したまま話すと、入力中の場所にテキストが貼り付けられます。READMEによると、使用中のアプリの文脈を読み、固有名詞や用語を正しく表記します。[プロジェクトサイト](https://freeflow.zachlatta.com/)は、Macから出るのは設定した提供元へのAPI呼び出しだけだとしています。中身が重要です。バージョン1.4.0ではウィンドウの文脈取得が初期状態で有効なため、画面キャプチャが文脈の提供元（変更しなければGroq）に送られます。サイト、リポジトリ、1.4.0のソースコードに基づきます。",
    metaDescription: "FreeFlowレビュー：アプリの文脈を読み固有名詞を正しく書くMIT無料のMac音声入力。標準はGroq、ローカルも可。設定とプライバシー。",
    twitterDescription: "FreeFlowレビュー：文脈で固有名詞を正しく書くMac向け無料音声入力。設定、ローカルモデル、プライバシー。",
    audience: "無料で音声入力を使いたく、何がどこに送られるか、APIキーの保存方法、ローカルモデルの使い方を知りたいMac利用者向けです。",
    readTime: "4分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "FreeFlow レビュー",
    targetKeywords: [
      "freeflow レビュー",
      "freeflow 音声入力 mac",
      "freeflow アプリ",
      "wispr flow 無料 代替",
      "freeflow ローカルモデル",
      "freeflow プライバシー"
    ],
    current_models_mentioned: [
      "Whisper",
      "Qwen"
    ],
    current_hardware_mentioned: [
      "Mac",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**FreeFlowは無料でオープンソースのMac音声入力アプリで、[README](https://github.com/zachlatta/freeflow#readme)によると、入力先のアプリを読んで固有名詞や用語を正しく表記します。** **初期状態ではクラウド型です。あなたのAPIキーでGroqを使い、無効にしない限り文脈としてウィンドウの画像を送ります。**",
    quickAnswerTop: {
      ja: {
        question: "FreeFlowはローカル音声入力アプリですか？",
        answer: "FreeFlowは無料のMac音声入力で、READMEによれば、文脈を考慮した整形で固有名詞や用語を正しく書くことを狙っています。初期状態ではローカルではなく、文字起こしと整形はGroqで始まります。代わりにOpenAI互換のローカルまたは自己ホストのサーバーを指定でき、文字起こし用のアドレスも別に設定できます。",
        bullets: [
          "無料でFreeFlowの月額料金はありません。提供元は自分で用意します。",
          "バージョン1.4.0は2026年12月17日に公開されました。",
          "ユニバーサル版で、ソース上の最低要件はmacOS 13です。"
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
        label: "インストール前の確認",
        anchor: "before-you-install"
      },
      {
        label: "FreeFlowとは",
        anchor: "what-is-freeflow"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "FreeFlowの設定手順",
        anchor: "setup"
      },
      {
        label: "ハードウェア要件",
        anchor: "hardware-requirements"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-models"
      },
      {
        label: "機能",
        anchor: "key-features"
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
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "向いている人",
        anchor: "who-should-use"
      },
      {
        label: "代替アプリ",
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
            text: "FreeFlowは、キーを押して話した内容を書き起こしと言語モデルの提供元で整える無料のMacアプリです。"
          },
          {
            type: "plain-terms",
            text: "FreeFlowのサーバーはありませんが、音声と、初期状態ではウィンドウの画像が設定した提供元に送られます。"
          }
        ],
        items: [
          "バージョン：1.4.0（2026年12月17日）。メインブランチは2026年12月18日も更新されました。",
          "標準の提供元：Groq。APIキーは自分で作成します。",
          "文脈：ウィンドウ画像の取得とデスクトップ全体への切り替えは、停止するまで有効です。",
          "ローカル利用：互換サーバーで可能。開発者はローカルモデルは遅くなりがちとしています。"
        ],
        callouts: [
          {
            type: "note",
            text: "公式サイト、README、1.4.0のソースコードに基づきます。PromptQuorumはインストールもテストもしていません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "FreeFlowをインストールする前に",
        content: "**機密資料のそばで話す前に、文脈の設定を確認してください。**",
        items: [
          "ウィンドウ取得：[設定コード](https://github.com/zachlatta/freeflow/blob/v1.4.0/Sources/SettingsView.swift)によると、ウィンドウの取得に失敗した場合、FreeFlowは他のアプリを含むデスクトップ全体を取得して文脈の提供元に送ることがあります。",
          "既知の制限：書き起こしの失敗や中止で録音が削除されるという[未解決のIssue](https://github.com/zachlatta/freeflow/issues/317)があります。",
          "注意：1.4.0は[APIキー](https://github.com/zachlatta/freeflow/blob/v1.4.0/Sources/KeychainStorage.swift)をmacOSキーチェーンではなく、自分のユーザーだけが読める設定ファイルに保存します。",
          "代替：端末内認識なら[FluidVoice](/ja/power-local-llm/fluidvoice-review)、ローカルモデル対応の有料アプリなら[VoiceInk](/ja/power-local-llm/voiceink-review)。"
        ],
        note: "Issueの報告はユーザーによるものです。"
      },
      overview: {
        id: "what-is-freeflow",
        title: "FreeFlowとは",
        content: [
          "**FreeFlowはショートカットを押す間だけ録音し、音声を書き起こし、言語モデルで整えて貼り付けます。** 任意のEdit Modeでは、選択した文章を音声の指示で書き換えます。",
          "MITライセンスで[zachlatta/freeflow](https://github.com/zachlatta/freeflow)に公開され、macOS専用です。READMEは別のメンテナーに言及し、Wispr Flow、Superwhisper、Monologueと比較しています。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**.dmgは[リリース1.4.0](https://github.com/zachlatta/freeflow/releases/tag/v1.4.0)にあります。**"
        ],
        columns: [
          "項目",
          "入手方法"
        ],
        rows: [
          {
            "項目": "macOS",
            "入手方法": "ユニバーサル版.dmg（AppleシリコンとIntel）"
          },
          {
            "項目": "要件",
            "入手方法": "アプリの定義ではmacOS 13以降"
          },
          {
            "項目": "提供元",
            "入手方法": "GroqのAPIキーか自分の互換エンドポイント"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[freeflow.zachlatta.com](https://freeflow.zachlatta.com/)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHub](https://github.com/zachlatta/freeflow)（MIT）"
          }
        ],
        note: "アプリは無料です。クラウド事業者が独自の上限や料金を設ける場合があります。"
      },
      setup: {
        id: "setup",
        title: "FreeFlowの設定手順",
        content: [
          "**順序はREADMEのクイックスタートに沿っています。**"
        ],
        numberedItems: [
          "[FreeFlow.dmg](https://github.com/zachlatta/freeflow/releases/latest/download/FreeFlow.dmg)をダウンロードしてインストールします。",
          "[groq.com](https://groq.com/)で無料のGroq APIキーを取得して入力します。",
          "Fnを押したまま話すか、Command-Fnで開始と停止を切り替えます。テキストは現在の入力欄に貼り付けられます。",
          "設定で、アクティブウィンドウの文脈取得を有効のままにするか決めます。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "ハードウェア要件",
        content: [
          "**Apple siliconとIntelのMacで動きます。**"
        ],
        items: [
          "**Mac：** ユニバーサル版。アプリのプロパティリストでは最低macOS 13です。",
          "**クラウド利用：** 音声処理は提供元で行うためインターネットが必要です。",
          "**ローカル利用：** 必要な性能はサーバーとモデル次第です。READMEは、特に初回起動時、長い録音、負荷の高い機器ではローカルモデルが遅くなりがちだとしています。",
          "**AirPodsオプション：** 「Keep AirPods mic ready」はmacOS 26以降が必要で、電池消費が増えることがあります。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        content: [
          "**[README](https://github.com/zachlatta/freeflow#using-a-local-model)はOllama、LM Studio、その他のOpenAI互換サーバーを挙げています。**"
        ],
        items: [
          "設定で言語モデルのAPIベースURLとモデルIDを指定します。",
          "音声認識が別の場所にある場合は、文字起こしAPIのURLを別に設定します。",
          "READMEの`defaults write com.zachlatta.freeflow …_timeout_seconds`の3コマンドで、初期値20秒のタイムアウトを延ばします。",
          "文脈取得もローカルの提供元に向けるか無効にします。そうしないと画面キャプチャは引き続きMacの外に出ます。"
        ]
      },
      features: {
        id: "key-features",
        title: "機能",
        content: [
          "**以下は[README](https://github.com/zachlatta/freeflow#readme)と[リリースノート](https://github.com/zachlatta/freeflow/releases/tag/v1.4.0)に基づく機能です。**"
        ],
        items: [
          "**2つのショートカット。** 押している間の録音と、押して開始・停止。どちらも変更できます。",
          "**原文か整文。** ショートカットごとに言い回しを残すか整えるかを選べます。",
          "**語彙と音声マクロ。** 固有名詞の保持と、合言葉での定型文貼り付け。",
          "**元の入力欄。** 任意で、話し始めた欄に文章を戻します。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使い方の例",
        items: [
          "**短いメッセージ。** Fnを押して一文を話し、離すと整形済みの文が入力欄に入ります。",
          "**Edit Mode。** 有効にして文章を選択し、「make this shorter」や「turn this into bullets」と話します。",
          "**言葉どおり。** 一方のショートカットは発言のまま、もう一方は整形にできます。",
          "**プロジェクト名。** 固有名詞や専門用語をカスタム語彙に追加します。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**ローカルモデルで20秒の制限のまま使う。** タイムアウトの報告があります（[issue 318](https://github.com/zachlatta/freeflow/issues/318)）。",
          "**失敗した録音が残ると思い込む。** 文字起こしの失敗や中止で録音が消えるという報告があります（[issue 317](https://github.com/zachlatta/freeflow/issues/317)）。",
          "**FnやGlobeキーのショートカット。** Fnの長押しがmacOSの入力ソース切り替えを奪うという報告があります（[issue 303](https://github.com/zachlatta/freeflow/issues/303)）。",
          "**オフラインだと思い込む。** 初期設定では音声と文脈がGroqに送られます。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**音声は書き起こしの提供元へ、文章と文脈は言語モデルの提供元へ送られます。** READMEはFreeFlowのサーバーはなく、プロジェクトは何も保持しないと説明しています。設定画面によると直近20回分はMacに保存されます。更新確認のためGitHubにも接続します。"
        ],
        callouts: [
          {
            type: "note",
            text: "提供元が何を保持するかはその規約によります。アクティブウィンドウの文脈をオフにすると新たな画像取得と文脈の要求が止まります。[リリースノート](https://github.com/zachlatta/freeflow/releases/tag/v1.4.0)によればこの切り替えは1.4.0で追加されました。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**無料の音声入力がほしく**、Groqのアカウントで構わないMac利用者。",
          "**互換サーバーを自分で運用し**、待ち時間を調整できる方。",
          "**小さなMITアプリを読んで改造したい開発者。**"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "代替アプリ",
        columns: [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[FluidVoice](/ja/power-local-llm/fluidvoice-review)",
            "対応OS": "Mac",
            "価格／ライセンス": "無料／GPL-3.0",
            "主な違い": "音声モデルと任意の整文をMac上で実行"
          },
          {
            "アプリ": "[VoiceInk](/ja/power-local-llm/voiceink-review)",
            "対応OS": "Mac",
            "価格／ライセンス": "買い切り／ソースはGPL-3.0",
            "主な違い": "ローカル音声モデル、クラウドは任意"
          },
          {
            "アプリ": "[Handy](/ja/power-local-llm/handy-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "ローカルのWhisperやParakeetで任意のアプリに貼り付け"
          }
        ],
        note: "対応環境、価格、ライセンスは各プロジェクトのページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "FreeFlowはオフラインで使えますか？",
            a: "書き起こしと整文を自分の端末のサーバーに向け、文脈取得もローカルかオフにした場合だけです。初期設定はインターネットが必要です。"
          },
          {
            q: "Ollamaは使えますか？",
            a: "READMEはOllamaとLM Studioを互換の言語モデル提供元として挙げています。書き起こしには別途、互換の音声エンドポイントが必要です。"
          },
          {
            q: "ローカルの要求が時間切れになるのはなぜですか？",
            a: "標準の待ち時間は20秒です。READMEに、遅いモデル向けに延ばすコマンドがあります。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "FreeFlowは小さく読みやすい無料の音声入力アプリで、クラウド提供元を受け入れるか自前で運用する方に向きます。初期状態はローカルではないため、まず文脈の設定と接続先を確認してください。端末内認識を重視するなら、FluidVoiceやHandyと比べてください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[FreeFlow公式サイト](https://freeflow.zachlatta.com/)",
          "[README](https://github.com/zachlatta/freeflow#readme)",
          "[リリース1.4.0](https://github.com/zachlatta/freeflow/releases/tag/v1.4.0)",
          "[設定のソースコード（v1.4.0）](https://github.com/zachlatta/freeflow/blob/v1.4.0/Sources/SettingsView.swift)",
          "[キー保存のソースコード（v1.4.0）](https://github.com/zachlatta/freeflow/blob/v1.4.0/Sources/KeychainStorage.swift)",
          "[Issue 317：録音の削除](https://github.com/zachlatta/freeflow/issues/317)",
          "[Issue 318](https://github.com/zachlatta/freeflow/issues/318)",
          "[Issue 303](https://github.com/zachlatta/freeflow/issues/303)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[FluidVoice](/ja/power-local-llm/fluidvoice-review) — Mac上で完結する音声入力。",
          "[VoiceInk](/ja/power-local-llm/voiceink-review) — ローカルモデル対応の有料アプリ。",
          "[Handy](/ja/power-local-llm/handy-review) — 無料のマルチプラットフォーム版ローカル音声入力。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールのカタログです。"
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
    title: "FreeFlow评测：读取上下文的 Mac 免费语音输入",
    seoTitle: "FreeFlow评测：读取上下文的 Mac 免费语音输入",
    intro: "FreeFlow 是 MIT 许可的免费 Mac 听写应用：按住 Fn 说话，文字会粘贴到你正在输入的位置。README 称它会读取当前应用的上下文，从而正确书写人名和术语。[项目网站](https://freeflow.zachlatta.com/)称只有发往你所配置服务商的 API 调用会离开 Mac。关键在于调用内容：1.4.0 版默认开启窗口上下文，因此截图会发给上下文服务商，未更改时即 Groq。依据为网站、代码仓库和 1.4.0 版源代码。",
    metaDescription: "FreeFlow评测：MIT 免费 Mac 听写应用，读取应用上下文以写对人名术语。默认用 Groq，可接本地服务器。另含安装步骤、硬件要求与隐私说明。",
    twitterDescription: "FreeFlow评测：按上下文写对人名的 Mac 免费听写。安装步骤、本地模型与隐私默认设置。",
    audience: "想免费听写，并需要知道哪些内容发给谁、API 密钥如何保存、怎样使用本地模型的 Mac 用户。",
    readTime: "阅读约4分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "FreeFlow 评测",
    targetKeywords: [
      "freeflow 评测",
      "freeflow mac 听写",
      "freeflow 应用",
      "wispr flow 免费替代",
      "freeflow 本地模型",
      "freeflow 隐私"
    ],
    current_models_mentioned: [
      "Whisper",
      "Qwen"
    ],
    current_hardware_mentioned: [
      "Mac",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**FreeFlow 是免费开源的 Mac 听写应用，据其 [README](https://github.com/zachlatta/freeflow#readme)，它会读取你正在输入的应用，以正确书写人名和术语。** **默认它是云端工具：使用你的 API 密钥调用 Groq，除非关闭，否则会发送窗口截图作为上下文。**",
    quickAnswerTop: {
      zh: {
        question: "FreeFlow 是本地听写应用吗？",
        answer: "FreeFlow 是免费的 Mac 听写工具，README 称其结合上下文的整理可正确书写人名和术语。它默认并非本地运行：转录和整理从 Groq 开始。你可以改用兼容 OpenAI 的本地或自托管服务器，并单独设置转录地址。",
        bullets: [
          "免费，没有 FreeFlow 订阅费；服务商由你提供。",
          "1.4.0 版发布于 2026 年 12 月 17 日。",
          "通用版本；源代码将最低系统定为 macOS 13。"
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
        label: "安装前须知",
        anchor: "before-you-install"
      },
      {
        label: "什么是 FreeFlow？",
        anchor: "what-is-freeflow"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何设置 FreeFlow",
        anchor: "setup"
      },
      {
        label: "硬件要求",
        anchor: "hardware-requirements"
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
        anchor: "usage-examples"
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
        label: "适合谁",
        anchor: "who-should-use"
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
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "FreeFlow 是免费的 Mac 应用，按住按键说话，经转写和语言模型服务商整理成干净文字。"
          },
          {
            type: "plain-terms",
            text: "没有 FreeFlow 服务器，但你的音频以及默认情况下的窗口画面会发给所配置的服务商。"
          }
        ],
        items: [
          "版本：1.4.0（2026 年 12 月 17 日）；主分支在 2026 年 12 月 18 日仍有提交。",
          "默认服务商：Groq，需自行创建 API 密钥。",
          "上下文：窗口截图和整个桌面的后备截图在关闭前一直开启。",
          "本地使用：可通过兼容服务器实现；开发者称本地模型通常更慢。"
        ],
        callouts: [
          {
            type: "note",
            text: "依据项目网站、README 和 1.4.0 源代码。PromptQuorum 未安装也未测试过 FreeFlow。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 FreeFlow 之前",
        content: "**在机密内容旁听写之前，先检查上下文设置。**",
        items: [
          "窗口截图：据[设置代码](https://github.com/zachlatta/freeflow/blob/v1.4.0/Sources/SettingsView.swift)，窗口截图失败时，FreeFlow 可能截取包含其他应用在内的整个桌面并发给上下文服务商。",
          "已知限制：一个[未关闭的问题](https://github.com/zachlatta/freeflow/issues/317)称转写失败或取消会删除录音。",
          "注意：1.4.0 把 [API 密钥](https://github.com/zachlatta/freeflow/blob/v1.4.0/Sources/KeychainStorage.swift)存在仅本用户可读的设置文件中，而不是 macOS 钥匙串。",
          "替代方案：设备端识别看 [FluidVoice](/zh/power-local-llm/fluidvoice-review)，支持本地模型的付费应用看 [VoiceInk](/zh/power-local-llm/voiceink-review)。"
        ],
        note: "Issue 反馈来自用户。"
      },
      overview: {
        id: "what-is-freeflow",
        title: "什么是 FreeFlow？",
        content: [
          "**FreeFlow 在按住快捷键时录音，发送音频转写，由语言模型整理后粘贴。** 可选的 Edit Mode 按口述指令改写选中文字。",
          "以 MIT 许可发布在 [zachlatta/freeflow](https://github.com/zachlatta/freeflow)，仅支持 macOS。README 提到另一位维护者，并与 Wispr Flow、Superwhisper 和 Monologue 作比较。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**.dmg 文件在 [1.4.0 版本](https://github.com/zachlatta/freeflow/releases/tag/v1.4.0)中。**"
        ],
        columns: [
          "项目",
          "获取方式"
        ],
        rows: [
          {
            "项目": "macOS",
            "获取方式": "通用 .dmg（Apple 芯片和 Intel）"
          },
          {
            "项目": "系统要求",
            "获取方式": "按应用属性列表为 macOS 13 及以上"
          },
          {
            "项目": "服务商",
            "获取方式": "Groq API 密钥或自己的兼容接口"
          },
          {
            "项目": "官网",
            "获取方式": "[freeflow.zachlatta.com](https://freeflow.zachlatta.com/)"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub](https://github.com/zachlatta/freeflow)（MIT）"
          }
        ],
        note: "应用免费。云服务商可能有自己的限额或收费。"
      },
      setup: {
        id: "setup",
        title: "如何设置 FreeFlow",
        content: [
          "**步骤顺序依照 README 的快速开始。**"
        ],
        numberedItems: [
          "下载 [FreeFlow.dmg](https://github.com/zachlatta/freeflow/releases/latest/download/FreeFlow.dmg) 并安装。",
          "在 [groq.com](https://groq.com/) 获取免费的 Groq API 密钥并填入。",
          "按住 Fn 说话，或按 Command-Fn 开始和停止；文字粘贴到当前输入框。",
          "在设置中决定是否保持开启活动窗口上下文。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "硬件要求",
        content: [
          "**可运行于 Apple 芯片和 Intel 的 Mac。**"
        ],
        items: [
          "**Mac：**通用版本；应用属性列表设定最低 macOS 13。",
          "**云端使用：**语音处理在服务商端完成，需要联网。",
          "**本地使用：**取决于所运行的服务器和模型；README 称本地模型往往更慢，尤其在冷启动、长录音或设备繁忙时。",
          "**AirPods 选项：**“Keep AirPods mic ready” 需要 macOS 26 或更高版本，可能增加耗电。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: [
          "**[README](https://github.com/zachlatta/freeflow#using-a-local-model) 列出 Ollama、LM Studio 及其他兼容 OpenAI 的服务器。**"
        ],
        items: [
          "在设置中填写语言模型的 API 基础地址和模型 ID。",
          "若语音识别在另一端点，请单独设置转录 API 地址。",
          "用 README 中三条 `defaults write com.zachlatta.freeflow …_timeout_seconds` 命令调高默认 20 秒超时。",
          "把上下文功能指向本地服务商或关闭它，否则截图仍会离开 Mac。"
        ]
      },
      features: {
        id: "key-features",
        title: "功能",
        content: [
          "**功能依据 [README](https://github.com/zachlatta/freeflow#readme) 和[发布说明](https://github.com/zachlatta/freeflow/releases/tag/v1.4.0)。**"
        ],
        items: [
          "**两种快捷键。** 按住说话或点按开始与停止，均可自定义。",
          "**原话或润色。** 每个快捷键可保留原话或整理文字。",
          "**词汇与语音宏。** 保留专有名词，按口令粘贴固定文本。",
          "**原输入框。** 可选择把文字送回开始听写的位置。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**快速消息。**按住 Fn 说一句话，松开后整理好的文字出现在输入框。",
          "**Edit Mode。**开启后选中文字，说 “make this shorter” 或 “turn this into bullets”。",
          "**保留原话。**一个快捷键保留原话，另一个进行整理。",
          "**项目名称。**把人名和行话加入自定义词汇。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**本地模型沿用 20 秒限制。**有用户反馈超时（[issue 318](https://github.com/zachlatta/freeflow/issues/318)）。",
          "**以为失败的录音会保留。**有用户反馈转录失败或取消会删除录音（[issue 317](https://github.com/zachlatta/freeflow/issues/317)）。",
          "**使用 Fn 或地球键快捷键。**有用户反馈按住 Fn 会拦截 macOS 切换输入源（[issue 303](https://github.com/zachlatta/freeflow/issues/303)）。",
          "**以为可以离线。**默认设置下，音频和上下文发往 Groq。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**音频发给转写服务商，文字和上下文发给语言模型服务商。** README 称没有 FreeFlow 服务器，项目不保留任何数据。设置页说明最近 20 次记录保存在本机。应用还会连接 GitHub 检查更新。"
        ],
        callouts: [
          {
            type: "note",
            text: "服务商保留什么由其条款决定。关闭活动窗口上下文后，不再产生新的截图和上下文请求；据[发布说明](https://github.com/zachlatta/freeflow/releases/tag/v1.4.0)，该开关在 1.4.0 加入。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "**想免费听写、接受 Groq 账号**的 Mac 用户。",
          "**自己运行兼容服务器**并愿意调整超时的人。",
          "**想阅读和修改小型 MIT 应用**的开发者。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "替代方案",
        columns: [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[FluidVoice](/zh/power-local-llm/fluidvoice-review)",
            "平台": "Mac",
            "价格／许可证": "免费／GPL-3.0",
            "主要区别": "语音模型和可选润色均在 Mac 上"
          },
          {
            "应用": "[VoiceInk](/zh/power-local-llm/voiceink-review)",
            "平台": "Mac",
            "价格／许可证": "一次性付费／源码 GPL-3.0",
            "主要区别": "本地语音模型，云端需手动开启"
          },
          {
            "应用": "[Handy](/zh/power-local-llm/handy-review)",
            "平台": "Mac、Windows、Linux",
            "价格／许可证": "免费／MIT",
            "主要区别": "本地 Whisper 或 Parakeet 模型，粘贴到任意应用"
          }
        ],
        note: "请在各项目页面核对当前平台、价格和许可证。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "FreeFlow 能离线使用吗？",
            a: "只有当转写和润色都指向本机服务器，且上下文采集为本地或关闭时才行。默认配置需要联网。"
          },
          {
            q: "能配合 Ollama 吗？",
            a: "README 把 Ollama 和 LM Studio 列为兼容的语言模型服务商。转写还需要单独设置的兼容语音接口。"
          },
          {
            q: "为什么本地请求会超时？",
            a: "默认网络超时为 20 秒。README 提供了为慢速本地模型延长超时的命令。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "FreeFlow 是小巧、代码可读的免费听写应用，适合能接受云服务商或自建服务的人。不要以为它开箱即本地：先检查上下文开关和服务地址。若重视设备端识别，请比较 FluidVoice 或 Handy。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[FreeFlow 官网](https://freeflow.zachlatta.com/)",
          "[README](https://github.com/zachlatta/freeflow#readme)",
          "[1.4.0 版本](https://github.com/zachlatta/freeflow/releases/tag/v1.4.0)",
          "[设置源代码（v1.4.0）](https://github.com/zachlatta/freeflow/blob/v1.4.0/Sources/SettingsView.swift)",
          "[密钥存储源代码（v1.4.0）](https://github.com/zachlatta/freeflow/blob/v1.4.0/Sources/KeychainStorage.swift)",
          "[问题 317：录音被删除](https://github.com/zachlatta/freeflow/issues/317)",
          "[Issue 318](https://github.com/zachlatta/freeflow/issues/318)",
          "[Issue 303](https://github.com/zachlatta/freeflow/issues/303)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[FluidVoice](/zh/power-local-llm/fluidvoice-review) — Mac 上的设备端听写。",
          "[VoiceInk](/zh/power-local-llm/voiceink-review) — 支持本地模型的付费应用。",
          "[Handy](/zh/power-local-llm/handy-review) — 免费的跨平台本地听写。",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具汇总。"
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
    title: "مراجعة FreeFlow: إملاء مجاني لـMac يقرأ السياق",
    seoTitle: "مراجعة FreeFlow: إملاء مجاني لـMac يقرأ السياق",
    intro: "FreeFlow تطبيق إملاء مجاني لـMac برخصة MIT: اضغط Fn مطولًا وتحدث فيُلصق النص حيث تكتب. ووفق ملف README يقرأ سياق التطبيق المستخدم ليكتب الأسماء والمصطلحات بشكل صحيح. ويقول [موقع المشروع](https://freeflow.zachlatta.com/) إن ما يغادر جهازك هو فقط طلبات API إلى المزوّدين الذين تضبطهم. المهم هو محتواها: في الإصدار 1.4.0 سياق النافذة مفعّل افتراضيًا، فتُرسل لقطة شاشة إلى مزوّد السياق، وهو Groq ما لم تغيّره. المصادر: الموقع والمستودع وشيفرة الإصدار 1.4.0.",
    metaDescription: "مراجعة FreeFlow: إملاء مجاني لـMac برخصة MIT يقرأ سياق التطبيق ليكتب الأسماء صحيحة. Groq افتراضيًا ويمكن محليًا. الإعداد والخصوصية.",
    twitterDescription: "مراجعة FreeFlow: إملاء مجاني لـMac يكتب الأسماء وفق السياق. الإعداد والنماذج المحلية والخصوصية.",
    audience: "مستخدمو Mac الذين يريدون إملاءً مجانيًا ومعرفة ما يُرسل وإلى من، وكيف تُحفظ مفاتيح API، وكيف يعمل مع نماذج محلية.",
    readTime: "4 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة FreeFlow",
    targetKeywords: [
      "مراجعة freeflow",
      "إملاء freeflow على mac",
      "تطبيق freeflow",
      "بديل مجاني لـ wispr flow",
      "freeflow نموذج محلي",
      "خصوصية freeflow"
    ],
    current_models_mentioned: [
      "Whisper",
      "Qwen"
    ],
    current_hardware_mentioned: [
      "Mac",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**FreeFlow إملاء مجاني ومفتوح المصدر لـMac يقرأ، وفق [README](https://github.com/zachlatta/freeflow#readme)، التطبيق الذي تكتب فيه ليكتب الأسماء والمصطلحات صحيحة.** **هو افتراضيًا أداة سحابية: يستخدم Groq بمفتاح API الخاص بك ويرسل لقطة للنافذة كسياق ما لم توقف ذلك.**",
    quickAnswerTop: {
      ar: {
        question: "هل FreeFlow تطبيق إملاء محلي؟",
        answer: "FreeFlow إملاء مجاني لـMac، ويهدف تنقيحه المراعي للسياق، وفق README، إلى كتابة الأسماء والمصطلحات صحيحة. وهو ليس محليًا افتراضيًا: يبدأ النسخ والتنقيح على Groq. يمكنك توجيهه إلى خوادم محلية أو مستضافة ذاتيًا متوافقة مع OpenAI، مع عنوان منفصل للنسخ.",
        bullets: [
          "مجاني دون اشتراك FreeFlow، وأنت من يوفّر المزوّد.",
          "صدر الإصدار 1.4.0 في 17 ديسمبر 2026.",
          "نسخة شاملة، وتحدد الشيفرة macOS 13 حدًا أدنى."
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
        label: "قبل التثبيت",
        anchor: "before-you-install"
      },
      {
        label: "ما هو FreeFlow؟",
        anchor: "what-is-freeflow"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "كيفية إعداد FreeFlow",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware-requirements"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "الميزات",
        anchor: "key-features"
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
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "لمن يناسب",
        anchor: "who-should-use"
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
        label: "قراءة ذات صلة",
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
            text: "FreeFlow تطبيق Mac مجاني يحوّل كلامك أثناء الضغط على مفتاح إلى نص منقّح عبر مزوّدي تفريغ ونماذج لغوية."
          },
          {
            type: "plain-terms",
            text: "لا يوجد خادم لـFreeFlow، لكن صوتك، وصورة من نافذتك افتراضيًا، يذهبان إلى المزوّد المحدد."
          }
        ],
        items: [
          "الإصدار: 1.4.0 (17 ديسمبر 2026)، وشهد الفرع الرئيسي تعديلات في 18 ديسمبر 2026.",
          "المزوّد الافتراضي: Groq بمفتاح API تنشئه بنفسك.",
          "السياق: لقطات النافذة والرجوع إلى سطح المكتب كاملًا مفعّلان حتى توقفهما.",
          "العمل المحلي: ممكن عبر خوادم متوافقة، ويقول المطوّر إن النماذج المحلية أبطأ غالبًا."
        ],
        callouts: [
          {
            type: "note",
            text: "استنادًا إلى موقع المشروع وREADME وشيفرة الإصدار 1.4.0. لم تثبّت PromptQuorum تطبيق FreeFlow ولم تختبره."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت FreeFlow",
        content: "**افتح إعدادات السياق قبل الإملاء بجوار مواد سرية.**",
        items: [
          "التقاط النافذة: وفق [شيفرة الإعدادات](https://github.com/zachlatta/freeflow/blob/v1.4.0/Sources/SettingsView.swift)، إذا فشل التقاط النافذة فقد يلتقط FreeFlow سطح المكتب كله، بما فيه التطبيقات الأخرى، ويرسله إلى مزوّد السياق.",
          "قيد معروف: [بلاغ مفتوح](https://github.com/zachlatta/freeflow/issues/317) يفيد بأن فشل التفريغ أو إلغاءه يحذف التسجيل.",
          "احذر: يحفظ 1.4.0 [مفاتيح API](https://github.com/zachlatta/freeflow/blob/v1.4.0/Sources/KeychainStorage.swift) في ملف إعدادات لا يقرؤه إلا حسابك، لا في سلسلة مفاتيح macOS.",
          "البدائل: [FluidVoice](/ar/power-local-llm/fluidvoice-review) للتعرف على الجهاز، و[VoiceInk](/ar/power-local-llm/voiceink-review) تطبيقًا مدفوعًا بنماذج محلية."
        ],
        note: "بلاغات Issues مصدرها المستخدمون."
      },
      overview: {
        id: "what-is-freeflow",
        title: "ما هو FreeFlow؟",
        content: [
          "**يسجّل FreeFlow أثناء ضغطك على الاختصار، ويرسل الصوت للتفريغ، وينقّح نموذج لغوي النص ثم يلصقه.** ويتيح Edit Mode الاختياري إعادة كتابة نص محدد بأمر صوتي.",
          "منشور برخصة MIT في [zachlatta/freeflow](https://github.com/zachlatta/freeflow) ولنظام macOS فقط. يذكر README مشرفًا ثانيًا ويقارنه بـWispr Flow وSuperwhisper وMonologue."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**ملف ‎.dmg في [الإصدار 1.4.0](https://github.com/zachlatta/freeflow/releases/tag/v1.4.0).**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        rows: [
          {
            "الخيار": "macOS",
            "طريقة الحصول عليه": "ملف ‎.dmg شامل (Apple وIntel)"
          },
          {
            "الخيار": "المتطلبات",
            "طريقة الحصول عليه": "macOS 13 أو أحدث وفق قائمة خصائص التطبيق"
          },
          {
            "الخيار": "المزوّد",
            "طريقة الحصول عليه": "مفتاح Groq أو نقطة وصول متوافقة خاصة بك"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول عليه": "[freeflow.zachlatta.com](https://freeflow.zachlatta.com/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[GitHub](https://github.com/zachlatta/freeflow) (MIT)"
          }
        ],
        note: "التطبيق مجاني، وقد يفرض المزوّد السحابي حدودًا أو رسومًا خاصة به."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد FreeFlow",
        content: [
          "**يتبع الترتيب قسم البدء السريع في README.**"
        ],
        numberedItems: [
          "نزّل [FreeFlow.dmg](https://github.com/zachlatta/freeflow/releases/latest/download/FreeFlow.dmg) وثبّته.",
          "احصل على مفتاح Groq API مجاني من [groq.com](https://groq.com/) وأدخله.",
          "اضغط Fn مطولًا للتحدث، أو انقر Command-Fn للبدء والإيقاف؛ يُلصق النص في الحقل الحالي.",
          "قرّر في الإعدادات هل يبقى سياق النافذة النشطة مفعّلًا."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات العتاد",
        content: [
          "**يعمل التطبيق على أجهزة Mac بمعالجات Apple silicon وIntel.**"
        ],
        items: [
          "**Mac:** نسخة شاملة؛ وتحدد قائمة خصائص التطبيق macOS 13 حدًا أدنى.",
          "**الاستخدام السحابي:** تتم معالجة الصوت لدى المزوّد، لذا تحتاج إلى الإنترنت.",
          "**الاستخدام المحلي:** يعتمد على الخادم والنماذج؛ ويقول README إن النماذج المحلية أبطأ غالبًا، خصوصًا عند التشغيل البارد أو التسجيلات الطويلة أو انشغال الجهاز.",
          "**خيار AirPods:** يتطلب «Keep AirPods mic ready» نظام macOS 26 أو أحدث وقد يزيد استهلاك البطارية."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: [
          "**يذكر [README](https://github.com/zachlatta/freeflow#using-a-local-model) Ollama وLM Studio وخوادم أخرى متوافقة مع OpenAI.**"
        ],
        items: [
          "أدخل في الإعدادات عنوان API الأساسي ومعرّفات نموذج اللغة.",
          "حدّد عنوان API للنسخ منفصلًا إن كان التعرّف على الكلام على نقطة أخرى.",
          "ارفع مهلة 20 ثانية الافتراضية بأوامر `defaults write com.zachlatta.freeflow …_timeout_seconds` الثلاثة في README.",
          "وجّه التقاط السياق إلى مزوّد محلي أو أوقفه، وإلا ظلت اللقطات تغادر جهازك."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات",
        content: [
          "**المزايا وفق [README](https://github.com/zachlatta/freeflow#readme) و[ملاحظات الإصدار](https://github.com/zachlatta/freeflow/releases/tag/v1.4.0).**"
        ],
        items: [
          "**اختصاران.** الضغط المطول للتحدث أو النقر للبدء والإيقاف، وكلاهما قابل للتخصيص.",
          "**حرفي أو منقّح.** يحتفظ كل اختصار بصياغتك أو ينقّحها.",
          "**المفردات والماكرو الصوتي.** حفظ الأسماء ولصق نصوص ثابتة بأمر منطوق.",
          "**الحقل الأصلي.** خيار لإرجاع النص إلى حيث بدأت."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة الاستخدام",
        items: [
          "**رسالة سريعة.** اضغط Fn، قل الجملة، ثم اتركه فيظهر النص المنقّح في الحقل.",
          "**Edit Mode.** فعّله وحدد نصًا وقل «make this shorter» أو «turn this into bullets».",
          "**الكلمات كما هي.** اختصار يحفظ كلماتك وآخر ينقّحها.",
          "**أسماء المشاريع.** أضف الأسماء والمصطلحات إلى المفردات المخصصة."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**إبقاء مهلة 20 ثانية مع النماذج المحلية.** يبلّغ مستخدمون عن انتهاء المهلة ([issue 318](https://github.com/zachlatta/freeflow/issues/318)).",
          "**توقّع بقاء التسجيلات الفاشلة.** يبلّغ مستخدم أن النسخ الفاشل أو الملغى يحذف التسجيل ([issue 317](https://github.com/zachlatta/freeflow/issues/317)).",
          "**اختصار على مفتاح Fn أو الكرة الأرضية.** يبلّغ مستخدم أن الضغط المطوّل على Fn يبتلع تبديل مصدر الإدخال في macOS ([issue 303](https://github.com/zachlatta/freeflow/issues/303)).",
          "**افتراض أنه يعمل دون اتصال.** بالإعدادات الافتراضية يذهب الصوت والسياق إلى Groq."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**يذهب الصوت إلى مزوّد التفريغ، والنص والسياق إلى مزوّد النموذج اللغوي.** يقول README إنه لا يوجد خادم FreeFlow وإن المشروع لا يحتفظ بشيء. وتذكر الإعدادات أن آخر 20 عملية تُحفظ على جهازك. ويتصل التطبيق بـGitHub أيضًا للتحقق من التحديثات."
        ],
        callouts: [
          {
            type: "note",
            text: "ما يحتفظ به المزوّد تحدده شروطه. إيقاف سياق النافذة النشطة يمنع لقطات وطلبات سياق جديدة، وتذكر [ملاحظات الإصدار](https://github.com/zachlatta/freeflow/releases/tag/v1.4.0) أن هذا الخيار أُضيف في 1.4.0."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**مستخدمو Mac الراغبون في إملاء مجاني** ولا يمانعون حساب Groq.",
          "**من يشغّل خوادم متوافقة خاصة** ويضبط مهل الانتظار.",
          "**المطوّرون** الذين يريدون تطبيق MIT صغيرًا يقرؤونه ويعدّلونه."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "البدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "أبرز فرق"
        ],
        rows: [
          {
            "التطبيق": "[FluidVoice](/ar/power-local-llm/fluidvoice-review)",
            "المنصات": "Mac",
            "السعر / الترخيص": "مجاني / GPL-3.0",
            "أبرز فرق": "نماذج صوت وتنقيح اختياري على الجهاز"
          },
          {
            "التطبيق": "[VoiceInk](/ar/power-local-llm/voiceink-review)",
            "المنصات": "Mac",
            "السعر / الترخيص": "دفعة واحدة / مصدر GPL-3.0",
            "أبرز فرق": "نماذج صوت محلية والسحابة اختيارية"
          },
          {
            "التطبيق": "[Handy](/ar/power-local-llm/handy-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "أبرز فرق": "نماذج Whisper أو Parakeet محلية ولصق في أي تطبيق"
          }
        ],
        note: "تحقّق من المنصات والسعر والرخصة في صفحة كل مشروع."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يعمل FreeFlow دون اتصال؟",
            a: "فقط إذا وُجّه التفريغ والتنقيح إلى خوادم على جهازك وكان السياق محليًا أو متوقفًا. الإعداد الافتراضي يحتاج إلى الإنترنت."
          },
          {
            q: "هل يمكن استخدام Ollama؟",
            a: "يذكر README أن Ollama وLM Studio مزوّدان متوافقان للنماذج اللغوية، ويحتاج التفريغ إلى نقطة صوت متوافقة تُضبط منفصلة."
          },
          {
            q: "لماذا تنتهي مهلة الطلبات المحلية؟",
            a: "المهلة الافتراضية 20 ثانية، ويعرض README أوامر لزيادتها مع النماذج البطيئة."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "FreeFlow تطبيق إملاء صغير مجاني وشيفرته مقروءة، ويناسب من يقبل مزوّدًا سحابيًا أو يشغّل خادمه. لا تفترض أنه محلي منذ البداية: راجع خيارات السياق وعناوين المزوّدين أولًا. وإن كان التعرف على الجهاز هو هدفك فقارن FluidVoice أو Handy."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع FreeFlow](https://freeflow.zachlatta.com/)",
          "[README](https://github.com/zachlatta/freeflow#readme)",
          "[الإصدار 1.4.0](https://github.com/zachlatta/freeflow/releases/tag/v1.4.0)",
          "[شيفرة الإعدادات، الوسم v1.4.0](https://github.com/zachlatta/freeflow/blob/v1.4.0/Sources/SettingsView.swift)",
          "[شيفرة حفظ المفاتيح، الوسم v1.4.0](https://github.com/zachlatta/freeflow/blob/v1.4.0/Sources/KeychainStorage.swift)",
          "[البلاغ 317: حذف التسجيلات](https://github.com/zachlatta/freeflow/issues/317)",
          "[Issue 318](https://github.com/zachlatta/freeflow/issues/318)",
          "[Issue 303](https://github.com/zachlatta/freeflow/issues/303)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءة ذات صلة",
        items: [
          "[FluidVoice](/ar/power-local-llm/fluidvoice-review) — إملاء على الجهاز لأجهزة Mac.",
          "[VoiceInk](/ar/power-local-llm/voiceink-review) — تطبيق مدفوع بنماذج محلية.",
          "[Handy](/ar/power-local-llm/handy-review) — إملاء محلي مجاني متعدد المنصات.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — فهرس أدوات الذكاء الاصطناعي المحلي."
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
    title: "FreeFlow 리뷰: 문맥을 읽는 Mac 무료 받아쓰기",
    seoTitle: "FreeFlow 리뷰: 문맥을 읽는 Mac 무료 받아쓰기",
    intro: "FreeFlow는 MIT 라이선스의 무료 Mac 받아쓰기 앱입니다. Fn을 누른 채 말하면 입력 중인 위치에 텍스트가 붙여넣어집니다. README에 따르면 사용 중인 앱의 문맥을 읽어 이름과 용어를 정확히 표기합니다. [프로젝트 사이트](https://freeflow.zachlatta.com/)는 설정한 제공업체로의 API 호출만 Mac을 벗어난다고 설명합니다. 중요한 것은 호출에 담긴 내용입니다. 1.4.0 버전은 창 문맥이 기본으로 켜져 있어, 스크린샷이 문맥 제공업체(바꾸지 않으면 Groq)로 전송됩니다. 사이트, 저장소, 1.4.0 소스 코드를 바탕으로 합니다.",
    metaDescription: "FreeFlow 리뷰: 앱 문맥을 읽어 이름을 정확히 쓰는 MIT 무료 Mac 받아쓰기. 기본은 Groq, 로컬 서버 선택 가능. 설치와 개인정보.",
    twitterDescription: "FreeFlow 리뷰: 문맥으로 이름을 정확히 쓰는 Mac 무료 받아쓰기. 설치, 로컬 모델, 개인정보.",
    audience: "무료 받아쓰기를 원하며 무엇이 누구에게 전송되는지, API 키 저장 방식, 로컬 모델 사용법을 알아야 하는 Mac 사용자를 위한 글입니다.",
    readTime: "4분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "FreeFlow 리뷰",
    targetKeywords: [
      "freeflow 리뷰",
      "freeflow mac 받아쓰기",
      "freeflow 앱",
      "wispr flow 무료 대안",
      "freeflow 로컬 모델",
      "freeflow 개인정보"
    ],
    current_models_mentioned: [
      "Whisper",
      "Qwen"
    ],
    current_hardware_mentioned: [
      "Mac",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**FreeFlow는 무료 오픈소스 Mac 받아쓰기 앱으로, [README](https://github.com/zachlatta/freeflow#readme)에 따르면 입력 중인 앱을 읽어 이름과 용어를 정확히 표기합니다.** **기본값은 클라우드 도구입니다. 사용자의 API 키로 Groq를 사용하며, 끄지 않으면 창 스크린샷을 문맥으로 전송합니다.**",
    quickAnswerTop: {
      ko: {
        question: "FreeFlow는 로컬 받아쓰기 앱입니까?",
        answer: "FreeFlow는 무료 Mac 받아쓰기이며, README에 따르면 문맥을 고려한 정리로 이름과 용어를 정확히 쓰는 것을 목표로 합니다. 기본값은 로컬이 아니며 전사와 정리는 Groq에서 시작합니다. 대신 OpenAI 호환 로컬 또는 자체 호스팅 서버를 지정할 수 있고 전사 주소도 따로 설정할 수 있습니다.",
        bullets: [
          "무료이며 FreeFlow 구독이 없습니다. 제공업체는 직접 준비합니다.",
          "1.4.0은 2026년 12월 17일에 공개됐습니다.",
          "유니버설 빌드이며 소스 코드상 최소 사양은 macOS 13입니다."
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
        label: "설치 전 확인",
        anchor: "before-you-install"
      },
      {
        label: "FreeFlow란?",
        anchor: "what-is-freeflow"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "FreeFlow 설정 방법",
        anchor: "setup"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware-requirements"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "기능",
        anchor: "key-features"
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
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "적합한 사용자",
        anchor: "who-should-use"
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
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "FreeFlow는 키를 누른 채 한 말을 변환·언어 모델 제공업체를 거쳐 정리해 주는 무료 Mac 앱입니다."
          },
          {
            type: "plain-terms",
            text: "FreeFlow 서버는 없지만 음성과, 기본 설정에서는 창 이미지가 설정한 제공업체로 전송됩니다."
          }
        ],
        items: [
          "버전: 1.4.0(2026년 12월 17일). 메인 브랜치에는 2026년 12월 18일에도 커밋이 있었습니다.",
          "기본 제공업체: Groq이며 API 키를 직접 만들어야 합니다.",
          "문맥: 창 스크린샷과 전체 데스크톱 대체 캡처는 끄기 전까지 켜져 있습니다.",
          "로컬 사용: 호환 서버로 가능하며, 개발자는 로컬 모델이 대체로 느리다고 말합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "웹사이트, README, 1.4.0 소스 코드를 바탕으로 합니다. PromptQuorum은 설치하거나 테스트하지 않았습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "FreeFlow 설치 전에 확인할 것",
        content: "**기밀 자료 옆에서 받아쓰기 전에 문맥 설정을 확인하십시오.**",
        items: [
          "창 캡처: [설정 코드](https://github.com/zachlatta/freeflow/blob/v1.4.0/Sources/SettingsView.swift)에 따르면 창 캡처가 실패하면 FreeFlow가 다른 앱을 포함한 전체 데스크톱을 캡처해 문맥 제공업체에 보낼 수 있습니다.",
          "알려진 제한: 변환이 실패하거나 취소되면 녹음이 삭제된다는 [열린 이슈](https://github.com/zachlatta/freeflow/issues/317)가 있습니다.",
          "주의: 1.4.0은 [API 키](https://github.com/zachlatta/freeflow/blob/v1.4.0/Sources/KeychainStorage.swift)를 macOS 키체인이 아니라 내 계정만 읽을 수 있는 설정 파일에 저장합니다.",
          "대안: 기기 내 인식은 [FluidVoice](/ko/power-local-llm/fluidvoice-review), 로컬 모델을 쓰는 유료 앱은 [VoiceInk](/ko/power-local-llm/voiceink-review)."
        ],
        note: "이슈 보고는 사용자가 남긴 것입니다."
      },
      overview: {
        id: "what-is-freeflow",
        title: "FreeFlow란?",
        content: [
          "**FreeFlow는 단축키를 누른 동안 녹음하고, 음성을 변환한 뒤 언어 모델이 정리해 붙여 넣습니다.** 선택 기능인 Edit Mode는 선택한 글을 말로 지시해 고칩니다.",
          "MIT 라이선스로 [zachlatta/freeflow](https://github.com/zachlatta/freeflow)에 공개돼 있으며 macOS 전용입니다. README는 또 다른 관리자를 언급하고 Wispr Flow, Superwhisper, Monologue와 비교합니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**.dmg 파일은 [1.4.0 릴리스](https://github.com/zachlatta/freeflow/releases/tag/v1.4.0)에 있습니다.**"
        ],
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
          {
            "항목": "macOS",
            "받는 방법": "유니버설 .dmg (Apple 실리콘·Intel)"
          },
          {
            "항목": "요구 사항",
            "받는 방법": "앱 속성 목록 기준 macOS 13 이상"
          },
          {
            "항목": "제공업체",
            "받는 방법": "Groq API 키 또는 자체 호환 엔드포인트"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[freeflow.zachlatta.com](https://freeflow.zachlatta.com/)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GitHub](https://github.com/zachlatta/freeflow) (MIT)"
          }
        ],
        note: "앱은 무료입니다. 클라우드 업체는 자체 한도나 요금을 적용할 수 있습니다."
      },
      setup: {
        id: "setup",
        title: "FreeFlow 설정 방법",
        content: [
          "**순서는 README의 빠른 시작을 따릅니다.**"
        ],
        numberedItems: [
          "[FreeFlow.dmg](https://github.com/zachlatta/freeflow/releases/latest/download/FreeFlow.dmg)를 내려받아 설치합니다.",
          "[groq.com](https://groq.com/)에서 무료 Groq API 키를 받아 입력합니다.",
          "Fn을 누른 채 말하거나 Command-Fn으로 시작과 중지를 합니다. 텍스트는 현재 입력란에 붙습니다.",
          "설정에서 활성 창 문맥을 켠 채 둘지 정합니다."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "하드웨어 요구 사항",
        content: [
          "**Apple silicon과 Intel Mac에서 실행됩니다.**"
        ],
        items: [
          "**Mac:** 유니버설 빌드이며, 앱 속성 목록상 최소 macOS 13입니다.",
          "**클라우드 사용:** 음성 처리가 제공업체에서 이루어지므로 인터넷이 필요합니다.",
          "**로컬 사용:** 필요한 사양은 서버와 모델에 따라 다릅니다. README는 특히 콜드 스타트, 긴 녹음, 바쁜 기기에서 로컬 모델이 더 느린 경우가 많다고 설명합니다.",
          "**AirPods 옵션:** “Keep AirPods mic ready”는 macOS 26 이상이 필요하며 배터리 사용이 늘 수 있습니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: [
          "**[README](https://github.com/zachlatta/freeflow#using-a-local-model)는 Ollama, LM Studio 및 다른 OpenAI 호환 서버를 언급합니다.**"
        ],
        items: [
          "설정에서 언어 모델의 API 기본 URL과 모델 ID를 지정합니다.",
          "음성 인식이 다른 엔드포인트라면 전사 API URL을 따로 설정합니다.",
          "README의 `defaults write com.zachlatta.freeflow …_timeout_seconds` 명령 세 개로 기본 20초 제한을 늘립니다.",
          "문맥 수집도 로컬 제공업체로 돌리거나 끄세요. 그러지 않으면 스크린샷이 계속 Mac 밖으로 나갑니다."
        ]
      },
      features: {
        id: "key-features",
        title: "기능",
        content: [
          "**[README](https://github.com/zachlatta/freeflow#readme)와 [릴리스 노트](https://github.com/zachlatta/freeflow/releases/tag/v1.4.0) 기준 기능입니다.**"
        ],
        items: [
          "**두 가지 단축키.** 누른 채 말하기와 눌러서 시작·정지, 둘 다 바꿀 수 있습니다.",
          "**원문 또는 정리.** 단축키마다 말투를 유지하거나 다듬습니다.",
          "**어휘와 음성 매크로.** 이름을 보존하고 말로 정해 둔 문구를 붙여 넣습니다.",
          "**원래 입력란.** 선택하면 시작한 위치로 텍스트를 돌려보냅니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**짧은 메시지.** Fn을 누르고 한 문장을 말한 뒤 놓으면 정리된 텍스트가 입력란에 나타납니다.",
          "**Edit Mode.** 켠 뒤 텍스트를 선택하고 “make this shorter” 또는 “turn this into bullets”라고 말합니다.",
          "**말 그대로.** 한 단축키는 원문을 유지하고 다른 단축키는 정리하도록 설정합니다.",
          "**프로젝트 이름.** 이름과 전문 용어를 사용자 어휘에 추가합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**로컬 모델에 20초 제한을 그대로 두기.** 시간 초과를 보고한 사용자가 있습니다([이슈 318](https://github.com/zachlatta/freeflow/issues/318)).",
          "**실패한 녹음이 남는다고 생각하기.** 전사가 실패하거나 취소되면 녹음이 삭제된다는 보고가 있습니다([이슈 317](https://github.com/zachlatta/freeflow/issues/317)).",
          "**Fn 또는 지구본 키 단축키.** Fn 길게 누르기가 macOS 입력 소스 전환을 가로챈다는 보고가 있습니다([이슈 303](https://github.com/zachlatta/freeflow/issues/303)).",
          "**오프라인이라고 생각하기.** 기본 설정에서는 오디오와 문맥이 Groq로 갑니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**음성은 변환 업체로, 텍스트와 문맥은 언어 모델 업체로 갑니다.** README는 FreeFlow 서버가 없고 프로젝트는 아무것도 보관하지 않는다고 설명합니다. 설정 화면에 따르면 최근 20건이 Mac에 저장됩니다. 업데이트 확인을 위해 GitHub에도 접속합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "업체가 무엇을 보관하는지는 해당 약관에 따릅니다. 활성 창 문맥을 끄면 새 스크린샷과 문맥 요청이 멈춥니다. [릴리스 노트](https://github.com/zachlatta/freeflow/releases/tag/v1.4.0)에 따르면 이 설정은 1.4.0에서 추가됐습니다."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "적합한 사용자",
        items: [
          "**무료 받아쓰기를 원하고** Groq 계정을 만들 수 있는 Mac 사용자.",
          "**호환 서버를 직접 운영하며** 시간 제한을 조정할 수 있는 분.",
          "**작은 MIT 앱을 읽고 고치려는 개발자.**"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "대안",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[FluidVoice](/ko/power-local-llm/fluidvoice-review)",
            "플랫폼": "Mac",
            "가격 / 라이선스": "무료 / GPL-3.0",
            "주요 차이": "음성 모델과 선택형 문장 정리를 Mac에서 처리"
          },
          {
            "앱": "[VoiceInk](/ko/power-local-llm/voiceink-review)",
            "플랫폼": "Mac",
            "가격 / 라이선스": "일회성 구매 / GPL-3.0 소스",
            "주요 차이": "로컬 음성 모델, 클라우드는 선택"
          },
          {
            "앱": "[Handy](/ko/power-local-llm/handy-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "로컬 Whisper·Parakeet 모델로 어느 앱에나 붙여넣기"
          }
        ],
        note: "현재 플랫폼, 가격, 라이선스는 각 프로젝트 페이지에서 확인하세요."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "FreeFlow는 오프라인에서 작동합니까?",
            a: "변환과 정리가 모두 내 컴퓨터의 서버를 가리키고 문맥 수집이 로컬이거나 꺼져 있을 때만 가능합니다. 기본 설정은 인터넷이 필요합니다."
          },
          {
            q: "Ollama를 쓸 수 있습니까?",
            a: "README는 Ollama와 LM Studio를 호환 언어 모델 제공자로 듭니다. 변환에는 따로 설정하는 호환 음성 엔드포인트가 필요합니다."
          },
          {
            q: "로컬 요청이 시간 초과되는 이유는 무엇입니까?",
            a: "기본 제한이 20초입니다. README에 느린 로컬 모델용으로 늘리는 명령이 있습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "FreeFlow는 작고 코드가 읽기 쉬운 무료 받아쓰기 앱으로, 클라우드 업체를 받아들이거나 직접 서버를 운영하는 분에게 맞습니다. 처음부터 로컬이라고 여기지 말고 문맥 설정과 주소를 먼저 확인하십시오. 기기 내 인식이 목적이라면 FluidVoice나 Handy를 비교하십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[FreeFlow 웹사이트](https://freeflow.zachlatta.com/)",
          "[README](https://github.com/zachlatta/freeflow#readme)",
          "[1.4.0 릴리스](https://github.com/zachlatta/freeflow/releases/tag/v1.4.0)",
          "[설정 소스 코드(v1.4.0)](https://github.com/zachlatta/freeflow/blob/v1.4.0/Sources/SettingsView.swift)",
          "[키 저장 소스 코드(v1.4.0)](https://github.com/zachlatta/freeflow/blob/v1.4.0/Sources/KeychainStorage.swift)",
          "[이슈 317: 녹음 삭제](https://github.com/zachlatta/freeflow/issues/317)",
          "[Issue 318](https://github.com/zachlatta/freeflow/issues/318)",
          "[Issue 303](https://github.com/zachlatta/freeflow/issues/303)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[FluidVoice](/ko/power-local-llm/fluidvoice-review) — Mac 기기 내 받아쓰기.",
          "[VoiceInk](/ko/power-local-llm/voiceink-review) — 로컬 모델을 쓰는 유료 앱.",
          "[Handy](/ko/power-local-llm/handy-review) — 무료 크로스 플랫폼 로컬 받아쓰기.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 목록입니다."
        ]
      }
    }
  }
}
