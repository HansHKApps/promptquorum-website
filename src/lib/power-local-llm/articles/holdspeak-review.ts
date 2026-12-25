// HoldSpeak review. Slug: holdspeak-review. Sources read 2026-12-25, no hands-on testing: holdspeak.app, privacy.html, github.com/timmal/HoldSpeak
// (README, SECURITY.md, docs/parakeet-vs-whisper.md, LICENSE), v0.6.0 release notes and GitHub API. Fact file: docs/name-search-facts/holdspeak.md.

import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://holdspeak.app",
    "nugget": {
      "angle": "what to check before you install it",
      "fact": "With a cloud engine selected, the engines also receive the terminology dictionary entries as spelling hints, along with the audio.",
      "sourceUrl": "https://github.com/timmal/HoldSpeak#readme",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "HoldSpeak: What to Check Before You Install It on Mac",
    "seoTitle": "HoldSpeak: What to Check Before You Install on Mac",
    "intro": "[HoldSpeak](https://holdspeak.app) is a free, MIT-licensed push-to-talk dictation app for the macOS menu bar, published on GitHub by the account timmal. You hold a key, speak, release, and the text is typed into the focused field. The latest version, 0.6.0, was released on 18 November 2026. This review rests on the official site, the repository and the release notes; PromptQuorum has not installed or tested the app.",
    "metaDescription": "HoldSpeak is free Mac dictation with local speech models. Before installing: it is not notarized, and cloud engines also receive your dictionary terms.",
    "twitterDescription": "HoldSpeak: free Mac push-to-talk dictation with local Parakeet or Whisper. What it needs, what leaves the Mac and what is unverified.",
    "audience": "Mac users who want hotkey dictation and need to know the requirements, permissions and data flow before installing HoldSpeak.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "HoldSpeak review",
    "targetKeywords": [
      "holdspeak",
      "hold speak",
      "holdspeak app",
      "holdspeak mac dictation",
      "holdspeak github",
      "free push to talk dictation mac",
      "offline dictation mac"
    ],
    "current_models_mentioned": [
      "Parakeet Ultra",
      "Whisper Turbo"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**HoldSpeak is free dictation for Apple Silicon Macs that transcribes on the device by default with NVIDIA Parakeet Ultra or OpenAI Whisper Turbo.** **Before installing, know that the app is self-signed rather than notarized, and that the optional cloud engines receive your audio and your dictionary terms.**",
    "quickAnswerTop": {
      "en": {
        "question": "Is HoldSpeak really local?",
        "answer": "By default, yes: the maker says the local engines keep your voice on the Mac and work offline after a one-time model download. If you choose Gemini or OpenAI with your own API key, each dictation is sent to that provider.",
        "bullets": [
          "Apple Silicon (M1 or later) with macOS 13 or later; Parakeet needs macOS 14.",
          "Free and MIT-licensed; cloud engines are billed to your own key.",
          "Languages: 25 European languages with Parakeet, 99 with Whisper.",
          "First launch: macOS blocks the app until you click Open Anyway."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is HoldSpeak?",
        "anchor": "what-is-holdspeak"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Requirements",
        "anchor": "requirements"
      },
      {
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "Limits and Open Questions",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Competitors and Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Frequently Asked Questions",
        "anchor": "faq"
      },
      {
        "label": "Verdict",
        "anchor": "verdict"
      },
      {
        "label": "Sources",
        "anchor": "sources"
      },
      {
        "label": "Related Reading",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "HoldSpeak is a free menu bar app for Mac that types what you say while you hold a key."
          },
          {
            "type": "plain-terms",
            "text": "You press and hold a key, talk, let go, and your words appear where the cursor is, processed on your Mac unless you switch on a cloud engine."
          }
        ],
        "items": [
          "Version 0.6.0, released 18 November 2026.",
          "Local engines: Parakeet Ultra (about 610 MB) or Whisper Turbo (about 1.5 GB).",
          "Optional cloud engines: Google Gemini or OpenAI with your own key.",
          "Permissions: Microphone, Accessibility and Input Monitoring.",
          "Maker: the GitHub account timmal; no company is named."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Read on 25 December 2026; PromptQuorum has not installed or tested HoldSpeak."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install HoldSpeak",
        "content": "**HoldSpeak types into other apps, so check the installer, the permissions and the engine setting first.**",
        "items": [
          "What goes to the cloud: with Gemini or OpenAI selected, the engine receives the audio and, per the [README](https://github.com/timmal/HoldSpeak#readme), your dictionary terms as spelling hints. Names or project codenames you add there go too.",
          "Installer: the DMG is self-signed, not notarized; you allow it under Privacy & Security, and with a cloud engine macOS asks for the keychain password again after each update.",
          "Speed claims: the maker measured them on speech synthesised with macOS `say` on an M2 Max and says quality conclusions need real recordings.",
          "Alternatives: [FluidVoice](/power-local-llm/fluidvoice-review), [VoiceInk](/power-local-llm/voiceink-review) or, if you also need Windows, [Handy](/power-local-llm/handy-review).",
          "What this page adds: data flow, permissions and the measurement caveat in one place."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested HoldSpeak."
      },
      "overview": {
        "id": "what-is-holdspeak",
        "title": "What Is HoldSpeak?",
        "content": [
          "**HoldSpeak is a macOS menu bar app with no Dock icon that turns held-key speech into typed text in any focused input.** By default you hold the right Option key; you can choose other modifiers, shortcuts or function keys, and presses under 150 ms are ignored.",
          "The app trims long hesitation sounds, can remove filler words (off by default), keeps a list of recent transcriptions and applies an editable terminology dictionary with built-in IT terms for English, Russian and Ukrainian. The code is on [GitHub](https://github.com/timmal/HoldSpeak), where the repository had very few stars when this page was written."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Download the DMG from the official GitHub Releases page.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Mac (Apple Silicon)",
            "How to get it": "[HoldSpeak latest release](https://github.com/timmal/HoldSpeak/releases/latest), free"
          },
          {
            "Option": "Website",
            "How to get it": "[holdspeak.app](https://holdspeak.app)"
          },
          {
            "Option": "Source code",
            "How to get it": "[timmal/HoldSpeak](https://github.com/timmal/HoldSpeak), MIT"
          },
          {
            "Option": "Build from source",
            "How to get it": "Xcode with the macOS 26 SDK and XcodeGen"
          }
        ],
        "note": "Version 0.6.0 ships as HoldSpeak-0.6.0.dmg. No Windows, Linux or iOS version is listed."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requirements",
        "itemHeadings": true,
        "content": [
          "**You need an Apple Silicon Mac and some disk space for a speech model.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Chip",
            "What the sources say": "Apple Silicon, M1 or later"
          },
          {
            "Item": "macOS",
            "What the sources say": "13 Ventura or later; Parakeet needs 14 or later"
          },
          {
            "Item": "Disk space",
            "What the sources say": "Parakeet Ultra about 610 MB, Whisper Turbo about 1.5 GB"
          },
          {
            "Item": "Permissions",
            "What the sources say": "Microphone, Accessibility, Input Monitoring; Documents folder optional"
          },
          {
            "Item": "Internet",
            "What the sources say": "Model download and update check; the cloud engines need it for every dictation"
          },
          {
            "Item": "RAM",
            "What the sources say": "No figure stated"
          }
        ],
        "note": "Existing WhisperKit models from apps such as MacWhisper can be reused, per the README."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**These features are described in the README; none was tested here.**"
        ],
        "items": [
          "**Two local engines:** Parakeet Ultra on the Neural Engine or Whisper Turbo through WhisperKit.",
          "**Typing without the clipboard:** text arrives as keyboard input and password fields are skipped.",
          "**Terminology dictionary:** replaces misheard technical terms; import and export as JSON.",
          "**Fallback (off by default):** if a cloud engine fails, another engine or your local model can take over.",
          "**HUD messages:** the overlay says why a dictation failed."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**With the local engines, the maker says audio stays on the Mac, is never written to disk and there is no telemetry, analytics or crash reporting.** The [privacy page](https://holdspeak.app/privacy.html) lists the other connections: the model download from Hugging Face, an update check against GitHub and links you open. Transcript text is stored locally in a history database that keeps the latest 100 entries.",
          "With Gemini or OpenAI, audio goes to Google or OpenAI under their terms. The README puts the price at about $0.30 per hour of speech for Gemini 3.5 Transcribe and about $0.27 for OpenAI GPT Transcribe, billed to your key. With Fallback on, a failed request can go to the other cloud provider if you saved its key."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker's statements. PromptQuorum has not inspected the app's network traffic or audited the code."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Mac users with Apple Silicon** who want free dictation that runs on the device.",
          "**Developers who dictate prompts** and mix technical English terms into Russian or Ukrainian.",
          "**People who prefer readable source** and accept granting keyboard-level permissions."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limits and Open Questions",
        "items": [
          "**Windows, Linux or Intel Mac users:** none of these is supported.",
          "**Managed company Macs:** a self-signed app that needs Accessibility may not be allowed.",
          "**Accuracy buyers:** no independent benchmark of this app was found.",
          "**Long-term dependability:** the project started in April 2026 and has one maintainer account."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competitors and Alternatives",
        "itemHeadings": true,
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[FluidVoice](/power-local-llm/fluidvoice-review)",
            "Platforms": "Mac",
            "Price / license": "Free / GPL-3.0",
            "Key difference": "Optional local text cleanup; needs macOS 15"
          },
          {
            "App": "[VoiceInk](/power-local-llm/voiceink-review)",
            "Platforms": "Mac",
            "Price / license": "One-time paid app / GPL-3.0 source",
            "Key difference": "Local models with optional cloud enhancement"
          },
          {
            "App": "[Handy](/power-local-llm/handy-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Cross-platform push-to-talk dictation"
          },
          {
            "App": "[Amical](/power-local-llm/amical-review)",
            "Platforms": "Mac, Windows",
            "Price / license": "Free, optional paid cloud / MIT",
            "Key difference": "Local Whisper dictation with cloud plan"
          }
        ],
        "note": "Check current price, license and platforms on each project's own page; none of these was tested against HoldSpeak."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does HoldSpeak work offline?",
            "a": "According to the maker, yes, with Parakeet or Whisper after the model has been downloaded once. The cloud engines need a connection."
          },
          {
            "q": "Why does macOS block HoldSpeak?",
            "a": "The app is self-signed and not notarized. The README says to open System Settings, Privacy & Security, and click Open Anyway."
          },
          {
            "q": "Is HoldSpeak free?",
            "a": "The app is free with no paid tier. Only the optional cloud engines cost money, billed by the provider to your API key."
          },
          {
            "q": "Which languages does it support?",
            "a": "The README states 25 European languages for Parakeet Ultra and 99 languages for Whisper Turbo."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "HoldSpeak is a focused, free option for Apple Silicon users who want to hold a key and dictate locally, with source code you can read and a privacy page that names each network connection. Weigh that against a self-signed installer, broad system permissions, a very young one-person project and speed figures measured on synthetic speech. If you use a cloud engine, keep confidential names out of the dictionary."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[HoldSpeak](https://holdspeak.app): product page, checked 25 December 2026.",
          "[HoldSpeak privacy page](https://holdspeak.app/privacy.html): data handling and network connections.",
          "[GitHub README](https://github.com/timmal/HoldSpeak#readme): features, install steps and engine pricing.",
          "[Parakeet vs Whisper](https://github.com/timmal/HoldSpeak/blob/main/docs/parakeet-vs-whisper.md): the maker's latency measurements and their limits.",
          "[Release v0.6.0](https://github.com/timmal/HoldSpeak/releases/tag/v0.6.0): release notes, 18 November 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[FluidVoice Review](/power-local-llm/fluidvoice-review): an open-source Mac dictation app with local cleanup.",
          "[VoiceInk Review](/power-local-llm/voiceink-review): a Mac dictation app with a one-time price.",
          "[Handy Review](/power-local-llm/handy-review): free dictation for three desktop systems.",
          "[Amical Review](/power-local-llm/amical-review): Whisper dictation for Mac and Windows.",
          "[Local AI Software Directory](/directory): the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "HoldSpeak: What to Check Before You Install It on Mac",
      "description": "HoldSpeak is free Mac dictation with local speech models. Before installing: it is not notarized, and cloud engines also receive your dictionary terms.",
      "url": "https://www.promptquorum.com/power-local-llm/holdspeak-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "Mac users evaluating local dictation apps"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "HoldSpeak"
        },
        {
          "@type": "Thing",
          "name": "Local speech-to-text"
        },
        {
          "@type": "Thing",
          "name": "macOS dictation"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/holdspeak-review"
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "HoldSpeak Review",
          "item": "https://www.promptquorum.com/power-local-llm/holdspeak-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "HoldSpeak: Was Sie vor der Installation auf dem Mac prüfen",
    "seoTitle": "HoldSpeak: Was Sie vor der Mac-Installation prüfen",
    "intro": "[HoldSpeak](https://holdspeak.app) ist eine kostenlose Diktier-App mit MIT-Lizenz für die Mac-Menüleiste, veröffentlicht vom GitHub-Konto timmal. Sie halten eine Taste, sprechen, lassen los, und der Text wird ins aktive Feld getippt. Die aktuelle Version 0.6.0 erschien am 18. November 2026. Dieser Beitrag stützt sich auf die offizielle Website, das Repository und die Release Notes; PromptQuorum hat die App weder installiert noch getestet.",
    "metaDescription": "HoldSpeak ist kostenloses Mac-Diktat mit lokalen Sprachmodellen. Vorab wissen: nicht notarisiert, und Cloud-Engines erhalten auch Ihr Wörterbuch.",
    "twitterDescription": "HoldSpeak: kostenloses Mac-Diktat mit lokalem Parakeet oder Whisper. Was es braucht, was den Mac verlässt und was unbestätigt ist.",
    "audience": "Mac-Nutzer, die per Tastendruck diktieren wollen und vor der Installation Voraussetzungen, Berechtigungen und Datenfluss kennen möchten.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "HoldSpeak Rezension",
    "targetKeywords": [
      "holdspeak",
      "hold speak",
      "holdspeak app",
      "holdspeak mac diktat",
      "holdspeak github",
      "kostenlose diktier app mac",
      "offline diktieren mac"
    ],
    "current_models_mentioned": [
      "Parakeet Ultra",
      "Whisper Turbo"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**HoldSpeak ist kostenloses Diktat für Macs mit Apple Silicon, das standardmäßig auf dem Gerät mit NVIDIA Parakeet Ultra oder OpenAI Whisper Turbo transkribiert.** **Vor der Installation sollten Sie wissen: Die App ist selbstsigniert statt notarisiert, und die optionalen Cloud-Engines erhalten Ihre Aufnahme und Ihre Wörterbuchbegriffe.**",
    "quickAnswerTop": {
      "de": {
        "question": "Arbeitet HoldSpeak wirklich lokal?",
        "answer": "Standardmäßig ja: Laut Entwickler bleibt Ihre Stimme bei den lokalen Engines auf dem Mac, nach einem einmaligen Modell-Download auch ohne Internet. Wählen Sie Gemini oder OpenAI mit eigenem API-Schlüssel, wird jedes Diktat an diesen Anbieter gesendet.",
        "bullets": [
          "Apple Silicon (M1 oder neuer) mit macOS 13 oder neuer; Parakeet braucht macOS 14.",
          "Kostenlos mit MIT-Lizenz; Cloud-Engines werden über Ihren eigenen Schlüssel abgerechnet.",
          "Sprachen: 25 europäische mit Parakeet, 99 mit Whisper.",
          "Erster Start: macOS blockiert die App, bis Sie „Trotzdem öffnen“ klicken."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist HoldSpeak?",
        "anchor": "what-is-holdspeak"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Voraussetzungen",
        "anchor": "requirements"
      },
      {
        "label": "Durch Quellen belegte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen geeignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Grenzen und offene Fragen",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Wettbewerber und Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufige Fragen",
        "anchor": "faq"
      },
      {
        "label": "Fazit",
        "anchor": "verdict"
      },
      {
        "label": "Quellen",
        "anchor": "sources"
      },
      {
        "label": "Weiterführende Artikel",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "HoldSpeak ist eine kostenlose Menüleisten-App für den Mac, die tippt, was Sie bei gedrückter Taste sagen."
          },
          {
            "type": "plain-terms",
            "text": "Sie halten eine Taste, sprechen, lassen los, und Ihre Worte erscheinen an der Cursorposition. Verarbeitet wird auf dem Mac, solange Sie keine Cloud-Engine einschalten."
          }
        ],
        "items": [
          "Version 0.6.0, erschienen am 18. November 2026.",
          "Lokale Engines: Parakeet Ultra (etwa 610 MB) oder Whisper Turbo (etwa 1,5 GB).",
          "Optionale Cloud-Engines: Google Gemini oder OpenAI mit eigenem Schlüssel.",
          "Berechtigungen: Mikrofon, Bedienungshilfen und Eingabeüberwachung.",
          "Anbieter: das GitHub-Konto timmal; ein Unternehmen wird nicht genannt."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Gelesen am 25. Dezember 2026; PromptQuorum hat HoldSpeak weder installiert noch getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie HoldSpeak installieren",
        "content": "**HoldSpeak tippt in andere Apps. Prüfen Sie daher zuerst Installer, Berechtigungen und Engine-Einstellung.**",
        "items": [
          "Was in die Cloud geht: Bei Gemini oder OpenAI erhält die Engine die Aufnahme und laut [README](https://github.com/timmal/HoldSpeak#readme) Ihre Wörterbuchbegriffe als Schreibhilfe. Dort eingetragene Namen oder Projektcodenamen gehen also mit.",
          "Installer: Das DMG ist selbstsigniert, nicht notarisiert; Sie geben es unter Datenschutz & Sicherheit frei, und bei Cloud-Engines fragt macOS nach jedem Update erneut das Schlüsselbund-Passwort ab.",
          "Tempoangaben: Der Entwickler hat sie mit per macOS `say` erzeugter Sprache auf einem M2 Max gemessen und schreibt, Qualitätsaussagen brauchten echte Aufnahmen.",
          "Alternativen: [FluidVoice](/de/power-local-llm/fluidvoice-review), [VoiceInk](/de/power-local-llm/voiceink-review) oder, falls Sie auch Windows brauchen, [Handy](/de/power-local-llm/handy-review).",
          "Was diese Seite ergänzt: Datenfluss, Berechtigungen und der Messvorbehalt an einer Stelle."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat HoldSpeak weder installiert noch getestet."
      },
      "overview": {
        "id": "what-is-holdspeak",
        "title": "Was ist HoldSpeak?",
        "content": [
          "**HoldSpeak ist eine Mac-Menüleisten-App ohne Dock-Symbol, die bei gehaltener Taste Gesprochenes in jedes aktive Eingabefeld tippt.** Voreingestellt ist die rechte Wahltaste; andere Modifikatoren, Tastenkombinationen oder Funktionstasten sind möglich, Drücke unter 150 ms werden ignoriert.",
          "Die App kürzt lange Verzögerungslaute, kann Füllwörter entfernen (standardmäßig aus), merkt sich die letzten Transkripte und wendet ein bearbeitbares Fachwörterbuch mit IT-Begriffen für Englisch, Russisch und Ukrainisch an. Der Code liegt auf [GitHub](https://github.com/timmal/HoldSpeak); das Repository hatte beim Schreiben dieser Seite sehr wenige Sterne."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Laden Sie das DMG von der offiziellen Releases-Seite auf GitHub.**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "Mac (Apple Silicon)",
            "So bekommen Sie es": "[Neuestes HoldSpeak-Release](https://github.com/timmal/HoldSpeak/releases/latest), kostenlos"
          },
          {
            "Option": "Website",
            "So bekommen Sie es": "[holdspeak.app](https://holdspeak.app)"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[timmal/HoldSpeak](https://github.com/timmal/HoldSpeak), MIT"
          },
          {
            "Option": "Selbst bauen",
            "So bekommen Sie es": "Xcode mit macOS-26-SDK und XcodeGen"
          }
        ],
        "note": "Version 0.6.0 erscheint als HoldSpeak-0.6.0.dmg. Eine Windows-, Linux- oder iOS-Version ist nicht aufgeführt."
      },
      "requirements": {
        "id": "requirements",
        "title": "Voraussetzungen",
        "itemHeadings": true,
        "content": [
          "**Sie brauchen einen Mac mit Apple Silicon und Speicherplatz für ein Sprachmodell.**"
        ],
        "columns": [
          "Punkt",
          "Angaben der Quellen"
        ],
        "rows": [
          {
            "Punkt": "Chip",
            "Angaben der Quellen": "Apple Silicon, M1 oder neuer"
          },
          {
            "Punkt": "macOS",
            "Angaben der Quellen": "13 Ventura oder neuer; Parakeet ab 14"
          },
          {
            "Punkt": "Speicherplatz",
            "Angaben der Quellen": "Parakeet Ultra etwa 610 MB, Whisper Turbo etwa 1,5 GB"
          },
          {
            "Punkt": "Berechtigungen",
            "Angaben der Quellen": "Mikrofon, Bedienungshilfen, Eingabeüberwachung; Dokumente-Ordner optional"
          },
          {
            "Punkt": "Internet",
            "Angaben der Quellen": "Modell-Download und Update-Prüfung; Cloud-Engines brauchen es für jedes Diktat"
          },
          {
            "Punkt": "RAM",
            "Angaben der Quellen": "Keine Angabe"
          }
        ],
        "note": "Vorhandene WhisperKit-Modelle etwa aus MacWhisper lassen sich laut README weiterverwenden."
      },
      "features": {
        "id": "key-features",
        "title": "Durch Quellen belegte Funktionen",
        "content": [
          "**Diese Funktionen beschreibt die README; keine wurde hier getestet.**"
        ],
        "items": [
          "**Zwei lokale Engines:** Parakeet Ultra auf der Neural Engine oder Whisper Turbo über WhisperKit.",
          "**Tippen ohne Zwischenablage:** Der Text kommt als Tastatureingabe an, Passwortfelder werden übersprungen.",
          "**Fachwörterbuch:** ersetzt falsch verstandene Begriffe; Import und Export als JSON.",
          "**Fallback (standardmäßig aus):** Fällt eine Cloud-Engine aus, kann eine andere Engine oder Ihr lokales Modell einspringen.",
          "**HUD-Meldungen:** Die Einblendung nennt den Grund, wenn ein Diktat scheitert."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Bei lokalen Engines bleibt die Aufnahme laut Entwickler auf dem Mac, wird nie auf die Festplatte geschrieben, und es gibt weder Telemetrie noch Analyse oder Absturzberichte.** Die [Datenschutzseite](https://holdspeak.app/privacy.html) nennt die übrigen Verbindungen: Modell-Download von Hugging Face, Update-Prüfung bei GitHub und Links, die Sie öffnen. Transkripttext liegt lokal in einer Verlaufsdatenbank mit den letzten 100 Einträgen.",
          "Bei Gemini oder OpenAI geht die Aufnahme an Google oder OpenAI nach deren Bedingungen. Die README nennt etwa 0,30 $ pro Stunde Sprache für Gemini 3.5 Transcribe und etwa 0,27 $ für OpenAI GPT Transcribe, abgerechnet über Ihren Schlüssel. Preise in US-Dollar; die Preise in Deutschland können abweichen. Mit aktiviertem Fallback kann eine gescheiterte Anfrage an den anderen Cloud-Anbieter gehen, wenn dessen Schlüssel gespeichert ist."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dies sind Angaben des Entwicklers. PromptQuorum hat weder den Netzwerkverkehr der App untersucht noch den Code geprüft."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Mac-Nutzer mit Apple Silicon**, die kostenlos auf dem Gerät diktieren wollen.",
          "**Entwickler, die Prompts diktieren** und englische Fachbegriffe in russische oder ukrainische Sätze mischen.",
          "**Wer lesbaren Quellcode bevorzugt** und Berechtigungen auf Tastaturebene akzeptiert."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Grenzen und offene Fragen",
        "items": [
          "**Windows-, Linux- oder Intel-Mac-Nutzer:** nichts davon wird unterstützt.",
          "**Verwaltete Firmen-Macs:** Eine selbstsignierte App mit Bedienungshilfen-Zugriff ist dort womöglich nicht erlaubt.",
          "**Wer Genauigkeit belegt haben will:** Ein unabhängiger Benchmark wurde nicht gefunden.",
          "**Langfristige Verlässlichkeit:** Das Projekt begann im April 2026 und hat ein einziges Entwicklerkonto."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Wettbewerber und Alternativen",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[FluidVoice](/de/power-local-llm/fluidvoice-review)",
            "Plattformen": "Mac",
            "Preis / Lizenz": "Kostenlos / GPL-3.0",
            "Wichtigster Unterschied": "Optionale lokale Textbereinigung; braucht macOS 15"
          },
          {
            "App": "[VoiceInk](/de/power-local-llm/voiceink-review)",
            "Plattformen": "Mac",
            "Preis / Lizenz": "Einmalkauf / Quellcode GPL-3.0",
            "Wichtigster Unterschied": "Lokale Modelle, Cloud-Verbesserung optional"
          },
          {
            "App": "[Handy](/de/power-local-llm/handy-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Plattformübergreifendes Diktat per Tastendruck"
          },
          {
            "App": "[Amical](/de/power-local-llm/amical-review)",
            "Plattformen": "Mac, Windows",
            "Preis / Lizenz": "Kostenlos, Cloud-Tarif optional / MIT",
            "Wichtigster Unterschied": "Lokales Whisper-Diktat mit Cloud-Angebot"
          }
        ],
        "note": "Prüfen Sie Preis, Lizenz und Plattformen auf der Seite des jeweiligen Projekts; keines davon wurde mit HoldSpeak verglichen getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Funktioniert HoldSpeak offline?",
            "a": "Laut Entwickler ja, mit Parakeet oder Whisper, nachdem das Modell einmal geladen wurde. Die Cloud-Engines brauchen eine Verbindung."
          },
          {
            "q": "Warum blockiert macOS HoldSpeak?",
            "a": "Die App ist selbstsigniert und nicht notarisiert. Laut README öffnen Sie Systemeinstellungen, Datenschutz & Sicherheit, und klicken auf „Trotzdem öffnen“."
          },
          {
            "q": "Ist HoldSpeak kostenlos?",
            "a": "Die App ist kostenlos und hat keine Bezahlstufe. Nur die optionalen Cloud-Engines kosten Geld, abgerechnet vom Anbieter über Ihren API-Schlüssel."
          },
          {
            "q": "Welche Sprachen werden unterstützt?",
            "a": "Die README nennt 25 europäische Sprachen für Parakeet Ultra und 99 Sprachen für Whisper Turbo."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "HoldSpeak ist eine fokussierte, kostenlose Wahl für Apple-Silicon-Nutzer, die bei gehaltener Taste lokal diktieren wollen, mit einsehbarem Quellcode und einer Datenschutzseite, die jede Netzwerkverbindung nennt. Dagegen stehen ein selbstsignierter Installer, weitreichende Systemberechtigungen, ein sehr junges Ein-Personen-Projekt und Tempowerte aus synthetischer Sprache. Bei Cloud-Engines gehören vertrauliche Namen nicht ins Wörterbuch."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[HoldSpeak](https://holdspeak.app): Produktseite, geprüft am 25. Dezember 2026.",
          "[HoldSpeak privacy page](https://holdspeak.app/privacy.html): Datenverarbeitung und Netzwerkverbindungen.",
          "[GitHub README](https://github.com/timmal/HoldSpeak#readme): Funktionen, Installation und Engine-Preise.",
          "[Parakeet vs Whisper](https://github.com/timmal/HoldSpeak/blob/main/docs/parakeet-vs-whisper.md): die Latenzmessungen des Entwicklers und ihre Grenzen.",
          "[Release v0.6.0](https://github.com/timmal/HoldSpeak/releases/tag/v0.6.0): Release Notes, 18. November 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[FluidVoice Rezension](/de/power-local-llm/fluidvoice-review): quelloffene Mac-Diktier-App mit lokaler Textbereinigung.",
          "[VoiceInk Rezension](/de/power-local-llm/voiceink-review): Mac-Diktat zum Einmalpreis.",
          "[Handy Rezension](/de/power-local-llm/handy-review): kostenloses Diktat für drei Desktop-Systeme.",
          "[Amical Rezension](/de/power-local-llm/amical-review): Whisper-Diktat für Mac und Windows.",
          "[Verzeichnis für lokale KI-Software](/de/directory): der vollständige Katalog lokaler KI-Werkzeuge."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "HoldSpeak: qué revisar antes de instalarlo en tu Mac",
    "seoTitle": "HoldSpeak: qué revisar antes de instalarlo en Mac",
    "intro": "[HoldSpeak](https://holdspeak.app) es una app de dictado gratuita con licencia MIT para la barra de menús de macOS, publicada en GitHub por la cuenta timmal. Mantienes una tecla, hablas, la sueltas y el texto se escribe en el campo activo. La versión actual, 0.6.0, se publicó el 18 de noviembre de 2026. Esta reseña se basa en el sitio oficial, el repositorio y las notas de versión; PromptQuorum no ha instalado ni probado la app.",
    "metaDescription": "HoldSpeak es dictado gratuito para Mac con modelos locales. Antes de instalar: no está notarizada y los motores en la nube reciben tu diccionario.",
    "twitterDescription": "HoldSpeak: dictado gratuito para Mac con Parakeet o Whisper local. Qué necesita, qué sale del Mac y qué no está verificado.",
    "audience": "Usuarios de Mac que quieren dictar con una tecla y conocer requisitos, permisos y flujo de datos antes de instalar HoldSpeak.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "HoldSpeak reseña",
    "targetKeywords": [
      "holdspeak",
      "hold speak",
      "holdspeak app",
      "holdspeak dictado mac",
      "holdspeak github",
      "dictado gratis mac",
      "dictado sin conexión mac"
    ],
    "current_models_mentioned": [
      "Parakeet Ultra",
      "Whisper Turbo"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**HoldSpeak es dictado gratuito para Mac con Apple Silicon que, de forma predeterminada, transcribe en el propio equipo con NVIDIA Parakeet Ultra u OpenAI Whisper Turbo.** **Antes de instalarlo conviene saber que la app está autofirmada, no notarizada, y que los motores opcionales en la nube reciben tu audio y los términos de tu diccionario.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿HoldSpeak es realmente local?",
        "answer": "Por defecto, sí: según el desarrollador, con los motores locales tu voz se queda en el Mac y funciona sin conexión tras descargar el modelo una vez. Si eliges Gemini u OpenAI con tu propia clave API, cada dictado se envía a ese proveedor.",
        "bullets": [
          "Apple Silicon (M1 o posterior) con macOS 13 o posterior; Parakeet requiere macOS 14.",
          "Gratis y con licencia MIT; los motores en la nube se cobran a tu propia clave.",
          "Idiomas: 25 europeos con Parakeet y 99 con Whisper.",
          "Primer arranque: macOS bloquea la app hasta que pulses «Abrir igualmente»."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es HoldSpeak?",
        "anchor": "what-is-holdspeak"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
      },
      {
        "label": "Límites y preguntas abiertas",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Competidores y alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Preguntas frecuentes",
        "anchor": "faq"
      },
      {
        "label": "Veredicto",
        "anchor": "verdict"
      },
      {
        "label": "Fuentes",
        "anchor": "sources"
      },
      {
        "label": "Lecturas relacionadas",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "HoldSpeak es una app gratuita de la barra de menús para Mac que escribe lo que dices mientras mantienes una tecla."
          },
          {
            "type": "plain-terms",
            "text": "Mantienes pulsada una tecla, hablas, la sueltas y tus palabras aparecen donde está el cursor, procesadas en tu Mac salvo que actives un motor en la nube."
          }
        ],
        "items": [
          "Versión 0.6.0, publicada el 18 de noviembre de 2026.",
          "Motores locales: Parakeet Ultra (unos 610 MB) o Whisper Turbo (unos 1,5 GB).",
          "Motores opcionales en la nube: Google Gemini u OpenAI con tu clave.",
          "Permisos: micrófono, accesibilidad y monitorización de entrada.",
          "Autor: la cuenta de GitHub timmal; no se nombra ninguna empresa."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado HoldSpeak."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar HoldSpeak",
        "content": "**HoldSpeak escribe en otras apps, así que revisa primero el instalador, los permisos y el motor elegido.**",
        "items": [
          "Qué va a la nube: con Gemini u OpenAI, el motor recibe el audio y, según el [README](https://github.com/timmal/HoldSpeak#readme), los términos de tu diccionario como ayuda ortográfica. Los nombres o nombres en clave que añadas ahí también se envían.",
          "Instalador: el DMG está autofirmado y no notarizado; se autoriza en Privacidad y seguridad, y con un motor en la nube macOS vuelve a pedir la contraseña del llavero tras cada actualización.",
          "Velocidad: el desarrollador la midió con voz sintetizada con `say` de macOS en un M2 Max y señala que juzgar la calidad exige grabaciones reales.",
          "Alternativas: [FluidVoice](/es/power-local-llm/fluidvoice-review), [VoiceInk](/es/power-local-llm/voiceink-review) o, si también necesitas Windows, [Handy](/es/power-local-llm/handy-review).",
          "Qué aporta esta página: el flujo de datos, los permisos y la advertencia sobre las mediciones en un solo lugar."
        ],
        "note": "Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado HoldSpeak."
      },
      "overview": {
        "id": "what-is-holdspeak",
        "title": "¿Qué es HoldSpeak?",
        "content": [
          "**HoldSpeak es una app de la barra de menús de macOS, sin icono en el Dock, que convierte en texto lo que dices mientras mantienes una tecla.** Por defecto es la tecla Opción derecha; puedes elegir otros modificadores, atajos o teclas de función, y las pulsaciones de menos de 150 ms se ignoran.",
          "La app recorta las vacilaciones largas, puede quitar muletillas (desactivado por defecto), guarda las transcripciones recientes y aplica un diccionario editable con términos informáticos para inglés, ruso y ucraniano. El código está en [GitHub](https://github.com/timmal/HoldSpeak), donde el repositorio tenía muy pocas estrellas al escribir esta página."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Descarga el DMG desde la página oficial de versiones en GitHub.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Mac (Apple Silicon)",
            "Cómo conseguirlo": "[Última versión de HoldSpeak](https://github.com/timmal/HoldSpeak/releases/latest), gratis"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[holdspeak.app](https://holdspeak.app)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[timmal/HoldSpeak](https://github.com/timmal/HoldSpeak), MIT"
          },
          {
            "Opción": "Compilar",
            "Cómo conseguirlo": "Xcode con el SDK de macOS 26 y XcodeGen"
          }
        ],
        "note": "La versión 0.6.0 se distribuye como HoldSpeak-0.6.0.dmg. No figura versión para Windows, Linux ni iOS."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "itemHeadings": true,
        "content": [
          "**Necesitas un Mac con Apple Silicon y espacio para un modelo de voz.**"
        ],
        "columns": [
          "Aspecto",
          "Qué dicen las fuentes"
        ],
        "rows": [
          {
            "Aspecto": "Chip",
            "Qué dicen las fuentes": "Apple Silicon, M1 o posterior"
          },
          {
            "Aspecto": "macOS",
            "Qué dicen las fuentes": "13 Ventura o posterior; Parakeet requiere 14"
          },
          {
            "Aspecto": "Espacio en disco",
            "Qué dicen las fuentes": "Parakeet Ultra unos 610 MB, Whisper Turbo unos 1,5 GB"
          },
          {
            "Aspecto": "Permisos",
            "Qué dicen las fuentes": "Micrófono, accesibilidad, monitorización de entrada; carpeta Documentos opcional"
          },
          {
            "Aspecto": "Internet",
            "Qué dicen las fuentes": "Descarga del modelo y búsqueda de actualizaciones; la nube lo necesita en cada dictado"
          },
          {
            "Aspecto": "RAM",
            "Qué dicen las fuentes": "Sin cifra indicada"
          }
        ],
        "note": "Según el README, se pueden reutilizar modelos WhisperKit ya descargados por apps como MacWhisper."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**El README describe estas funciones; ninguna se ha probado aquí.**"
        ],
        "items": [
          "**Dos motores locales:** Parakeet Ultra en el Neural Engine o Whisper Turbo mediante WhisperKit.",
          "**Escritura sin portapapeles:** el texto llega como entrada de teclado y se saltan los campos de contraseña.",
          "**Diccionario de términos:** corrige tecnicismos mal entendidos; importación y exportación en JSON.",
          "**Respaldo (desactivado por defecto):** si falla un motor en la nube, puede tomar el relevo otro motor o tu modelo local.",
          "**Avisos en pantalla:** la superposición explica por qué falló un dictado."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Con los motores locales, el desarrollador afirma que el audio se queda en el Mac, nunca se escribe en disco y no hay telemetría, analítica ni informes de fallos.** La [página de privacidad](https://holdspeak.app/privacy.html) enumera las demás conexiones: la descarga del modelo desde Hugging Face, la consulta de actualizaciones en GitHub y los enlaces que abras. El texto transcrito se guarda localmente en un historial con las últimas 100 entradas.",
          "Con Gemini u OpenAI, el audio va a Google u OpenAI según sus condiciones. El README cifra el coste en unos 0,30 $ por hora de voz con Gemini 3.5 Transcribe y unos 0,27 $ con OpenAI GPT Transcribe, cargados a tu clave. Los precios en tu país pueden variar según impuestos locales. Con el respaldo activado, una petición fallida puede ir al otro proveedor si guardaste su clave."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del desarrollador. PromptQuorum no ha inspeccionado el tráfico de red ni auditado el código."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Usuarios de Mac con Apple Silicon** que quieren dictado gratuito en el propio equipo.",
          "**Desarrolladores que dictan prompts** y mezclan términos técnicos en inglés con ruso o ucraniano.",
          "**Quienes prefieren código legible** y aceptan conceder permisos a nivel de teclado."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Límites y preguntas abiertas",
        "items": [
          "**Usuarios de Windows, Linux o Mac con Intel:** no hay soporte.",
          "**Mac gestionados por una empresa:** quizá no se permita una app autofirmada con acceso de accesibilidad.",
          "**Quien exige precisión demostrada:** no se encontró ningún benchmark independiente.",
          "**Fiabilidad a largo plazo:** el proyecto empezó en abril de 2026 y tiene una sola cuenta de mantenimiento."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competidores y alternativas",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[FluidVoice](/es/power-local-llm/fluidvoice-review)",
            "Plataformas": "Mac",
            "Precio / licencia": "Gratis / GPL-3.0",
            "Diferencia principal": "Limpieza de texto local opcional; requiere macOS 15"
          },
          {
            "App": "[VoiceInk](/es/power-local-llm/voiceink-review)",
            "Plataformas": "Mac",
            "Precio / licencia": "Pago único / código GPL-3.0",
            "Diferencia principal": "Modelos locales con mejora opcional en la nube"
          },
          {
            "App": "[Handy](/es/power-local-llm/handy-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Dictado multiplataforma con tecla"
          },
          {
            "App": "[Amical](/es/power-local-llm/amical-review)",
            "Plataformas": "Mac, Windows",
            "Precio / licencia": "Gratis, nube de pago opcional / MIT",
            "Diferencia principal": "Dictado local con Whisper y plan en la nube"
          }
        ],
        "note": "Comprueba el precio, la licencia y las plataformas en la página de cada proyecto; ninguno se probó frente a HoldSpeak."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿HoldSpeak funciona sin conexión?",
            "a": "Según el desarrollador, sí, con Parakeet o Whisper una vez descargado el modelo. Los motores en la nube necesitan conexión."
          },
          {
            "q": "¿Por qué macOS bloquea HoldSpeak?",
            "a": "La app está autofirmada y no notarizada. El README indica abrir Ajustes del Sistema, Privacidad y seguridad, y pulsar «Abrir igualmente»."
          },
          {
            "q": "¿HoldSpeak es gratis?",
            "a": "La app es gratuita y no tiene plan de pago. Solo cuestan dinero los motores opcionales en la nube, que cobra el proveedor a tu clave API."
          },
          {
            "q": "¿Qué idiomas admite?",
            "a": "El README indica 25 idiomas europeos para Parakeet Ultra y 99 para Whisper Turbo."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "HoldSpeak es una opción gratuita y concreta para usuarios de Apple Silicon que quieren mantener una tecla y dictar en local, con código que se puede leer y una página de privacidad que nombra cada conexión. En contra pesan el instalador autofirmado, los permisos amplios, un proyecto muy joven de una sola persona y cifras de velocidad medidas con voz sintética. Si usas la nube, no pongas nombres confidenciales en el diccionario."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[HoldSpeak](https://holdspeak.app): página del producto, consultada el 25 de diciembre de 2026.",
          "[HoldSpeak privacy page](https://holdspeak.app/privacy.html): tratamiento de datos y conexiones de red.",
          "[GitHub README](https://github.com/timmal/HoldSpeak#readme): funciones, instalación y precios de los motores.",
          "[Parakeet vs Whisper](https://github.com/timmal/HoldSpeak/blob/main/docs/parakeet-vs-whisper.md): las mediciones de latencia del desarrollador y sus límites.",
          "[Release v0.6.0](https://github.com/timmal/HoldSpeak/releases/tag/v0.6.0): notas de versión, 18 de noviembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[FluidVoice: reseña](/es/power-local-llm/fluidvoice-review): dictado de código abierto para Mac con limpieza local.",
          "[VoiceInk: reseña](/es/power-local-llm/voiceink-review): dictado para Mac con pago único.",
          "[Handy: reseña](/es/power-local-llm/handy-review): dictado gratuito para tres sistemas de escritorio.",
          "[Amical: reseña](/es/power-local-llm/amical-review): dictado con Whisper para Mac y Windows.",
          "[Directorio de software de IA local](/es/directory): el catálogo completo de herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "HoldSpeak : à vérifier avant de l'installer sur un Mac",
    "seoTitle": "HoldSpeak : à vérifier avant de l'installer sur Mac",
    "intro": "[HoldSpeak](https://holdspeak.app) est une application de dictée gratuite sous licence MIT pour la barre des menus de macOS, publiée sur GitHub par le compte timmal. Vous maintenez une touche, parlez, relâchez, et le texte est saisi dans le champ actif. La version actuelle, 0.6.0, a été publiée le 18 novembre 2026. Cet article s'appuie sur le site officiel, le dépôt et les notes de version ; PromptQuorum n'a ni installé ni testé l'application.",
    "metaDescription": "HoldSpeak : dictée Mac gratuite avec modèles locaux. À savoir avant : non notariée, et les moteurs cloud reçoivent aussi votre dictionnaire.",
    "twitterDescription": "HoldSpeak : dictée Mac gratuite avec Parakeet ou Whisper en local. Ses exigences, ce qui quitte le Mac et ce qui n'est pas vérifié.",
    "audience": "Utilisateurs de Mac qui veulent dicter avec une touche et connaître prérequis, autorisations et flux de données avant d'installer HoldSpeak.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "test HoldSpeak",
    "targetKeywords": [
      "holdspeak",
      "hold speak",
      "holdspeak app",
      "holdspeak dictée mac",
      "holdspeak github",
      "dictée gratuite mac",
      "dictée hors ligne mac"
    ],
    "current_models_mentioned": [
      "Parakeet Ultra",
      "Whisper Turbo"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**HoldSpeak est une dictée gratuite pour les Mac Apple Silicon qui, par défaut, transcrit sur l'appareil avec NVIDIA Parakeet Ultra ou OpenAI Whisper Turbo.** **Avant d'installer, sachez que l'application est autosignée et non notariée, et que les moteurs cloud facultatifs reçoivent votre audio et les termes de votre dictionnaire.**",
    "quickAnswerTop": {
      "fr": {
        "question": "HoldSpeak fonctionne-t-il vraiment en local ?",
        "answer": "Par défaut, oui : selon le développeur, avec les moteurs locaux votre voix reste sur le Mac et tout fonctionne hors ligne après un téléchargement unique du modèle. Si vous choisissez Gemini ou OpenAI avec votre clé API, chaque dictée est envoyée à ce fournisseur.",
        "bullets": [
          "Apple Silicon (M1 ou plus) avec macOS 13 ou plus ; Parakeet exige macOS 14.",
          "Gratuit, licence MIT ; les moteurs cloud sont facturés sur votre propre clé.",
          "Langues : 25 langues européennes avec Parakeet, 99 avec Whisper.",
          "Premier lancement : macOS bloque l'app jusqu'au clic sur « Ouvrir quand même »."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d'installer",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu'est-ce que HoldSpeak ?",
        "anchor": "what-is-holdspeak"
      },
      {
        "label": "Où le trouver",
        "anchor": "get-it"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Pour qui",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites et questions ouvertes",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Concurrents et alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Questions fréquentes",
        "anchor": "faq"
      },
      {
        "label": "Verdict",
        "anchor": "verdict"
      },
      {
        "label": "Sources",
        "anchor": "sources"
      },
      {
        "label": "À lire aussi",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "HoldSpeak est une application gratuite de barre des menus pour Mac qui saisit ce que vous dites tant qu'une touche est enfoncée."
          },
          {
            "type": "plain-terms",
            "text": "Vous maintenez une touche, parlez, relâchez, et vos mots apparaissent à l'emplacement du curseur, traités sur le Mac tant que vous n'activez pas un moteur cloud."
          }
        ],
        "items": [
          "Version 0.6.0, publiée le 18 novembre 2026.",
          "Moteurs locaux : Parakeet Ultra (environ 610 MB) ou Whisper Turbo (environ 1,5 GB).",
          "Moteurs cloud facultatifs : Google Gemini ou OpenAI avec votre clé.",
          "Autorisations : micro, accessibilité et surveillance de la saisie.",
          "Auteur : le compte GitHub timmal ; aucune société n'est nommée."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Lu le 25 décembre 2026 ; PromptQuorum n'a ni installé ni testé HoldSpeak."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d'installer HoldSpeak",
        "content": "**HoldSpeak écrit dans d'autres applications : vérifiez d'abord l'installeur, les autorisations et le moteur choisi.**",
        "items": [
          "Ce qui part dans le cloud : avec Gemini ou OpenAI, le moteur reçoit l'audio et, selon le [README](https://github.com/timmal/HoldSpeak#readme), les termes de votre dictionnaire comme aide orthographique. Les noms ou noms de projet que vous y ajoutez partent aussi.",
          "Installeur : le DMG est autosigné et non notarié ; on l'autorise dans Confidentialité et sécurité, et avec un moteur cloud macOS redemande le mot de passe du trousseau après chaque mise à jour.",
          "Vitesse : le développeur l'a mesurée sur une voix synthétisée par la commande `say` de macOS sur un M2 Max, et note que juger la qualité exige de vrais enregistrements.",
          "Alternatives : [FluidVoice](/fr/power-local-llm/fluidvoice-review), [VoiceInk](/fr/power-local-llm/voiceink-review) ou, si Windows est aussi nécessaire, [Handy](/fr/power-local-llm/handy-review).",
          "Ce que cette page ajoute : flux de données, autorisations et réserve sur les mesures au même endroit."
        ],
        "note": "Lu le 25 décembre 2026 ; PromptQuorum n'a ni installé ni testé HoldSpeak."
      },
      "overview": {
        "id": "what-is-holdspeak",
        "title": "Qu'est-ce que HoldSpeak ?",
        "content": [
          "**HoldSpeak est une application de barre des menus, sans icône dans le Dock, qui transforme la parole en texte tant qu'une touche est maintenue.** Par défaut, c'est la touche Option droite ; d'autres modificateurs, raccourcis ou touches de fonction sont possibles, et les appuis de moins de 150 ms sont ignorés.",
          "L'app raccourcit les hésitations, peut supprimer les mots de remplissage (désactivé par défaut), conserve les dernières transcriptions et applique un dictionnaire modifiable de termes informatiques pour l'anglais, le russe et l'ukrainien. Le code est sur [GitHub](https://github.com/timmal/HoldSpeak), où le dépôt comptait très peu d'étoiles à la rédaction de cette page."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où le trouver",
        "content": [
          "**Téléchargez le DMG depuis la page officielle des versions sur GitHub.**"
        ],
        "columns": [
          "Option",
          "Comment l'obtenir"
        ],
        "rows": [
          {
            "Option": "Mac (Apple Silicon)",
            "Comment l'obtenir": "[Dernière version de HoldSpeak](https://github.com/timmal/HoldSpeak/releases/latest), gratuite"
          },
          {
            "Option": "Site web",
            "Comment l'obtenir": "[holdspeak.app](https://holdspeak.app)"
          },
          {
            "Option": "Code source",
            "Comment l'obtenir": "[timmal/HoldSpeak](https://github.com/timmal/HoldSpeak), MIT"
          },
          {
            "Option": "Compiler",
            "Comment l'obtenir": "Xcode avec le SDK macOS 26 et XcodeGen"
          }
        ],
        "note": "La version 0.6.0 est distribuée sous le nom HoldSpeak-0.6.0.dmg. Aucune version Windows, Linux ou iOS n'est indiquée."
      },
      "requirements": {
        "id": "requirements",
        "title": "Configuration requise",
        "itemHeadings": true,
        "content": [
          "**Il faut un Mac Apple Silicon et de la place pour un modèle vocal.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "Puce",
            "Ce que disent les sources": "Apple Silicon, M1 ou plus récent"
          },
          {
            "Élément": "macOS",
            "Ce que disent les sources": "13 Ventura ou plus ; Parakeet à partir de 14"
          },
          {
            "Élément": "Espace disque",
            "Ce que disent les sources": "Parakeet Ultra environ 610 MB, Whisper Turbo environ 1,5 GB"
          },
          {
            "Élément": "Autorisations",
            "Ce que disent les sources": "Micro, accessibilité, surveillance de la saisie ; dossier Documents facultatif"
          },
          {
            "Élément": "Internet",
            "Ce que disent les sources": "Téléchargement du modèle et recherche de mises à jour ; le cloud l'exige à chaque dictée"
          },
          {
            "Élément": "RAM",
            "Ce que disent les sources": "Aucun chiffre indiqué"
          }
        ],
        "note": "D'après le README, les modèles WhisperKit déjà présents, par exemple via MacWhisper, sont réutilisables."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Ces fonctions sont décrites dans le README ; aucune n'a été testée ici.**"
        ],
        "items": [
          "**Deux moteurs locaux :** Parakeet Ultra sur le Neural Engine ou Whisper Turbo via WhisperKit.",
          "**Saisie sans presse-papiers :** le texte arrive comme une frappe clavier et les champs de mot de passe sont ignorés.",
          "**Dictionnaire de termes :** corrige le jargon mal compris ; import et export en JSON.",
          "**Repli (désactivé par défaut) :** si un moteur cloud échoue, un autre moteur ou votre modèle local peut prendre le relais.",
          "**Messages à l'écran :** la surimpression indique pourquoi une dictée a échoué."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Avec les moteurs locaux, le développeur affirme que l'audio reste sur le Mac, n'est jamais écrit sur le disque et qu'il n'y a ni télémétrie, ni analyse, ni rapport de plantage.** La [page de confidentialité](https://holdspeak.app/privacy.html) liste les autres connexions : téléchargement du modèle depuis Hugging Face, vérification des mises à jour sur GitHub et liens que vous ouvrez. Le texte transcrit est conservé localement dans un historique limité aux 100 dernières entrées.",
          "Avec Gemini ou OpenAI, l'audio va chez Google ou OpenAI selon leurs conditions. Le README indique environ 0,30 $ par heure de parole avec Gemini 3.5 Transcribe et environ 0,27 $ avec OpenAI GPT Transcribe, facturés sur votre clé. Prix en dollars US ; les prix en France peuvent varier. Avec le repli activé, une requête en échec peut partir chez l'autre fournisseur si sa clé est enregistrée."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations du développeur. PromptQuorum n'a ni inspecté le trafic réseau ni audité le code."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Utilisateurs de Mac Apple Silicon** qui veulent une dictée gratuite sur l'appareil.",
          "**Développeurs qui dictent des prompts** en mêlant des termes anglais au russe ou à l'ukrainien.",
          "**Ceux qui préfèrent un code lisible** et acceptent des autorisations au niveau du clavier."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limites et questions ouvertes",
        "items": [
          "**Utilisateurs de Windows, Linux ou Mac Intel :** aucun n'est pris en charge.",
          "**Mac d'entreprise gérés :** une app autosignée avec accès d'accessibilité peut y être interdite.",
          "**Besoin de précision prouvée :** aucun benchmark indépendant n'a été trouvé.",
          "**Pérennité :** le projet a débuté en avril 2026 et n'a qu'un compte de maintenance."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concurrents et alternatives",
        "itemHeadings": true,
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[FluidVoice](/fr/power-local-llm/fluidvoice-review)",
            "Plateformes": "Mac",
            "Prix / licence": "Gratuit / GPL-3.0",
            "Différence principale": "Nettoyage local facultatif ; exige macOS 15"
          },
          {
            "Application": "[VoiceInk](/fr/power-local-llm/voiceink-review)",
            "Plateformes": "Mac",
            "Prix / licence": "Achat unique / code GPL-3.0",
            "Différence principale": "Modèles locaux, amélioration cloud facultative"
          },
          {
            "Application": "[Handy](/fr/power-local-llm/handy-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Dictée multiplateforme à touche maintenue"
          },
          {
            "Application": "[Amical](/fr/power-local-llm/amical-review)",
            "Plateformes": "Mac, Windows",
            "Prix / licence": "Gratuit, cloud payant facultatif / MIT",
            "Différence principale": "Dictée Whisper locale avec offre cloud"
          }
        ],
        "note": "Vérifiez le prix, la licence et les plateformes sur la page de chaque projet ; aucun n'a été testé face à HoldSpeak."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "HoldSpeak fonctionne-t-il hors ligne ?",
            "a": "Selon le développeur, oui, avec Parakeet ou Whisper une fois le modèle téléchargé. Les moteurs cloud nécessitent une connexion."
          },
          {
            "q": "Pourquoi macOS bloque-t-il HoldSpeak ?",
            "a": "L'application est autosignée et non notariée. Le README indique d'ouvrir Réglages Système, Confidentialité et sécurité, puis « Ouvrir quand même »."
          },
          {
            "q": "HoldSpeak est-il gratuit ?",
            "a": "L'application est gratuite, sans formule payante. Seuls les moteurs cloud facultatifs coûtent de l'argent, facturé par le fournisseur sur votre clé API."
          },
          {
            "q": "Quelles langues sont prises en charge ?",
            "a": "Le README indique 25 langues européennes pour Parakeet Ultra et 99 pour Whisper Turbo."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "HoldSpeak est une option gratuite et ciblée pour les utilisateurs d'Apple Silicon qui veulent maintenir une touche et dicter en local, avec un code consultable et une page de confidentialité qui nomme chaque connexion. En face : un installeur autosigné, des autorisations larges, un projet très jeune porté par une personne et des vitesses mesurées sur voix synthétique. Avec le cloud, gardez les noms confidentiels hors du dictionnaire."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[HoldSpeak](https://holdspeak.app): page produit, consultée le 25 décembre 2026.",
          "[HoldSpeak privacy page](https://holdspeak.app/privacy.html): traitement des données et connexions réseau.",
          "[GitHub README](https://github.com/timmal/HoldSpeak#readme): fonctions, installation et tarifs des moteurs.",
          "[Parakeet vs Whisper](https://github.com/timmal/HoldSpeak/blob/main/docs/parakeet-vs-whisper.md): les mesures de latence du développeur et leurs limites.",
          "[Release v0.6.0](https://github.com/timmal/HoldSpeak/releases/tag/v0.6.0): notes de version, 18 novembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[FluidVoice : test](/fr/power-local-llm/fluidvoice-review): dictée open source pour Mac avec nettoyage local.",
          "[VoiceInk : test](/fr/power-local-llm/voiceink-review): dictée Mac à achat unique.",
          "[Handy : test](/fr/power-local-llm/handy-review): dictée gratuite pour trois systèmes de bureau.",
          "[Amical : test](/fr/power-local-llm/amical-review): dictée Whisper pour Mac et Windows.",
          "[Annuaire des logiciels d'IA locale](/fr/directory) : le catalogue complet des outils d'IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "HoldSpeak：Macに入れる前に確認したいこと",
    "seoTitle": "HoldSpeak：Macに入れる前に確認したい点",
    "intro": "[HoldSpeak](https://holdspeak.app)は、GitHubのtimmalアカウントが公開しているMITライセンスの無料Macメニューバー音声入力アプリです。キーを押しながら話して離すと、入力欄に文字が打ち込まれます。最新版0.6.0は2026年11月18日に公開されました。この記事は公式サイト、リポジトリ、リリースノートに基づいています。PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "HoldSpeakはローカル音声モデルで動く無料のMac音声入力です。導入前の注意点はノータリゼーション未対応と、クラウド利用時に辞書の用語も送られることです。",
    "twitterDescription": "HoldSpeak：ローカルのParakeetやWhisperで動く無料のMac音声入力。要件、外部に出るデータ、未確認の点を整理します。",
    "audience": "キー操作で音声入力したく、導入前に要件・権限・データの流れを知りたいMacユーザー。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "HoldSpeak レビュー",
    "targetKeywords": [
      "holdspeak",
      "hold speak",
      "holdspeak アプリ",
      "holdspeak mac 音声入力",
      "holdspeak github",
      "mac 無料 音声入力",
      "オフライン 音声入力 mac"
    ],
    "current_models_mentioned": [
      "Parakeet Ultra",
      "Whisper Turbo"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**HoldSpeakはApple Silicon搭載Mac向けの無料音声入力アプリで、初期設定ではNVIDIA Parakeet UltraかOpenAI Whisper Turboを使い端末上で文字起こしします。** **導入前に知っておきたいのは、自己署名でノータリゼーションされていないことと、任意のクラウドエンジンには音声と辞書の用語が送られることです。**",
    "quickAnswerTop": {
      "ja": {
        "question": "HoldSpeakは本当にローカルで動きますか？",
        "answer": "初期設定では、はい。開発者によると、ローカルエンジンなら音声はMacから出ず、モデルを一度ダウンロードすればオフラインで使えます。自分のAPIキーでGeminiやOpenAIを選ぶと、音声入力のたびにその事業者へ送信されます。",
        "bullets": [
          "Apple Silicon（M1以降）とmacOS 13以降。ParakeetはmacOS 14が必要です。",
          "無料でMITライセンス。クラウドエンジンは自分のキーに課金されます。",
          "対応言語はParakeetが欧州25言語、Whisperが99言語です。日本語入力にはWhisperを選びます。",
          "初回起動はmacOSにブロックされ、「このまま開く」が必要です。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡単な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前に確認",
        "anchor": "before-you-install"
      },
      {
        "label": "HoldSpeakとは",
        "anchor": "what-is-holdspeak"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "動作要件",
        "anchor": "requirements"
      },
      {
        "label": "出典で確認できる機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "限界と未確認の点",
        "anchor": "who-should-not-use"
      },
      {
        "label": "競合と代替",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "結論",
        "anchor": "verdict"
      },
      {
        "label": "出典",
        "anchor": "sources"
      },
      {
        "label": "関連記事",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "HoldSpeakは、キーを押している間の発話を文字入力するMac向けの無料メニューバーアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "キーを押しながら話して離すと、カーソル位置に言葉が入ります。クラウドエンジンを有効にしない限り、処理はMac内で行われます。"
          }
        ],
        "items": [
          "バージョン0.6.0（2026年11月18日公開）。",
          "ローカルエンジンはParakeet Ultra（約610 MB）かWhisper Turbo（約1.5 GB）。",
          "任意のクラウドエンジンは自分のキーで使うGoogle GeminiかOpenAI。",
          "必要な権限はマイク、アクセシビリティ、入力監視。",
          "開発者はGitHubのtimmalアカウントで、会社名の記載はありません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026年12月25日に確認した内容です。PromptQuorumはHoldSpeakをインストールもテストもしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "HoldSpeakをインストールする前に",
        "content": "**HoldSpeakは他のアプリに文字を入力するため、インストーラー、権限、エンジン設定を先に確認してください。**",
        "items": [
          "クラウドに送るもの：GeminiやOpenAIを選ぶと音声に加え、[README](https://github.com/timmal/HoldSpeak#readme)によれば辞書の用語も表記のヒントとして送られます。そこに登録した人名や開発コード名も対象です。",
          "インストーラー：DMGは自己署名でノータリゼーションされておらず、「プライバシーとセキュリティ」で許可します。クラウドエンジン利用時は更新のたびにキーチェーンのパスワードを求められます。",
          "速度の数値：開発者がM2 MaxでmacOSの`say`による合成音声を使って測定したもので、品質の判断には実録音が必要だと書かれています。",
          "代替：[FluidVoice](/ja/power-local-llm/fluidvoice-review)、[VoiceInk](/ja/power-local-llm/voiceink-review)、Windowsも必要なら[Handy](/ja/power-local-llm/handy-review)。",
          "このページの役割：データの流れ、権限、測定条件の注意を一か所にまとめています。"
        ],
        "note": "2026年12月25日に確認した内容です。PromptQuorumはHoldSpeakをインストールもテストもしていません。"
      },
      "overview": {
        "id": "what-is-holdspeak",
        "title": "HoldSpeakとは",
        "content": [
          "**HoldSpeakはDockアイコンのないmacOSメニューバーアプリで、キーを押している間の発話を入力中の欄に文字として打ち込みます。** 初期設定は右Optionキーで、他の修飾キー、ショートカット、ファンクションキーにも変更でき、150 ms未満の押下は無視されます。",
          "長い言いよどみを削り、つなぎ言葉の除去（初期設定はオフ）もでき、直近の文字起こしを保持し、英語・ロシア語・ウクライナ語のIT用語を含む編集可能な辞書を適用します。コードは[GitHub](https://github.com/timmal/HoldSpeak)にあり、執筆時点のスター数はごくわずかでした。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**DMGはGitHubの公式リリースページから入手します。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Mac（Apple Silicon）",
            "入手方法": "[HoldSpeak最新リリース](https://github.com/timmal/HoldSpeak/releases/latest)、無料"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[holdspeak.app](https://holdspeak.app)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[timmal/HoldSpeak](https://github.com/timmal/HoldSpeak)、MIT"
          },
          {
            "項目": "ソースからビルド",
            "入手方法": "macOS 26 SDKを含むXcodeとXcodeGen"
          }
        ],
        "note": "バージョン0.6.0はHoldSpeak-0.6.0.dmgとして配布されています。Windows、Linux、iOS版の記載はありません。"
      },
      "requirements": {
        "id": "requirements",
        "title": "動作要件",
        "itemHeadings": true,
        "content": [
          "**Apple Silicon搭載Macと音声モデル用の空き容量が必要です。**"
        ],
        "columns": [
          "項目",
          "出典の記載"
        ],
        "rows": [
          {
            "項目": "チップ",
            "出典の記載": "Apple Silicon、M1以降"
          },
          {
            "項目": "macOS",
            "出典の記載": "13 Ventura以降。Parakeetは14以降"
          },
          {
            "項目": "ディスク容量",
            "出典の記載": "Parakeet Ultra約610 MB、Whisper Turbo約1.5 GB"
          },
          {
            "項目": "権限",
            "出典の記載": "マイク、アクセシビリティ、入力監視。書類フォルダは任意"
          },
          {
            "項目": "インターネット",
            "出典の記載": "モデル取得と更新確認。クラウドは毎回必要"
          },
          {
            "項目": "RAM",
            "出典の記載": "記載なし"
          }
        ],
        "note": "READMEによると、MacWhisperなどで取得済みのWhisperKitモデルを再利用できます。"
      },
      "features": {
        "id": "key-features",
        "title": "出典で確認できる機能",
        "content": [
          "**以下はREADMEに記載された機能で、ここではテストしていません。**"
        ],
        "items": [
          "**2つのローカルエンジン：**Neural Engine上のParakeet UltraかWhisperKit経由のWhisper Turbo。",
          "**クリップボードを使わない入力：**キーボード入力として届き、パスワード欄は除外されます。",
          "**用語辞書：**誤認識しやすい専門用語を置き換え、JSONで読み書きできます。",
          "**フォールバック（初期設定オフ）：**クラウドエンジンが失敗したら別エンジンかローカルモデルが引き継げます。",
          "**画面表示：**失敗した理由をオーバーレイに表示します。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**ローカルエンジンでは、音声はMacに留まりディスクに書き込まれず、テレメトリー、解析、クラッシュ報告もないと開発者は述べています。**[プライバシーページ](https://holdspeak.app/privacy.html)は他の通信として、Hugging Faceからのモデル取得、GitHubへの更新確認、利用者が開くリンクを挙げています。文字起こしは直近100件を保持する端末内の履歴に保存されます。",
          "GeminiやOpenAIを使うと、音声は各社の規約のもとで送信されます。READMEは発話1時間あたりGemini 3.5 Transcribeで約$0.30、OpenAI GPT Transcribeで約$0.27としており、自分のキーに課金されます。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。フォールバックが有効で別の事業者のキーも保存していると、失敗した音声がそちらへ送られることがあります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上は開発者の説明です。PromptQuorumは通信内容の確認もコード監査もしていません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**Apple SiliconのMacユーザー**で、端末内で動く無料の音声入力が欲しい人。",
          "**プロンプトを口述する開発者**で、ロシア語やウクライナ語に英語の技術用語を混ぜる人。",
          "**読めるソースを重視し**、キーボードレベルの権限付与を受け入れられる人。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "限界と未確認の点",
        "items": [
          "**Windows、Linux、Intel Macの利用者：**いずれも非対応です。",
          "**会社管理のMac：**自己署名でアクセシビリティ権限が必要なアプリは許可されない場合があります。",
          "**精度の裏付けが必要な人：**独立したベンチマークは見つかりませんでした。",
          "**長期の安定性を重視する人：**2026年4月開始のプロジェクトで、保守アカウントは1つです。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "競合と代替",
        "itemHeadings": true,
        "columns": [
          "アプリ",
          "対応環境",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[FluidVoice](/ja/power-local-llm/fluidvoice-review)",
            "対応環境": "Mac",
            "価格・ライセンス": "無料 / GPL-3.0",
            "主な違い": "任意のローカル整形。macOS 15が必要"
          },
          {
            "アプリ": "[VoiceInk](/ja/power-local-llm/voiceink-review)",
            "対応環境": "Mac",
            "価格・ライセンス": "買い切り / ソースはGPL-3.0",
            "主な違い": "ローカルモデル中心でクラウド強化は任意"
          },
          {
            "アプリ": "[Handy](/ja/power-local-llm/handy-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格・ライセンス": "無料 / MIT",
            "主な違い": "複数OS対応のプッシュトーク入力"
          },
          {
            "アプリ": "[Amical](/ja/power-local-llm/amical-review)",
            "対応環境": "Mac、Windows",
            "価格・ライセンス": "無料、有料クラウドは任意 / MIT",
            "主な違い": "ローカルWhisper入力とクラウドプラン"
          }
        ],
        "note": "価格、ライセンス、対応環境は各プロジェクトのページで確認してください。いずれもHoldSpeakと比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "HoldSpeakはオフラインで使えますか？",
            "a": "開発者によると、モデルを一度取得すればParakeetやWhisperでオフラインでも使えます。クラウドエンジンには接続が必要です。"
          },
          {
            "q": "なぜmacOSにブロックされるのですか？",
            "a": "自己署名でノータリゼーションされていないためです。READMEは、システム設定の「プライバシーとセキュリティ」で「このまま開く」を選ぶよう案内しています。"
          },
          {
            "q": "HoldSpeakは無料ですか？",
            "a": "アプリは無料で有料プランはありません。費用がかかるのは任意のクラウドエンジンだけで、事業者が自分のAPIキーに課金します。"
          },
          {
            "q": "対応言語は？",
            "a": "READMEによると、Parakeet Ultraは欧州25言語、Whisper Turboは99言語です。Parakeetの対象は欧州言語のため、日本語で使うならWhisperを選びます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "HoldSpeakは、キーを押しながらローカルで口述したいApple Siliconユーザー向けの、用途を絞った無料の選択肢です。コードは公開され、プライバシーページは通信先を明記しています。一方で、自己署名のインストーラー、広いシステム権限、始まったばかりの個人プロジェクト、合成音声で測った速度値という点は考慮が必要です。クラウドを使う場合は、機密の名称を辞書に入れないでください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[HoldSpeak](https://holdspeak.app): 製品ページ（2026年12月25日確認）。",
          "[HoldSpeak privacy page](https://holdspeak.app/privacy.html): データの扱いと通信先。",
          "[GitHub README](https://github.com/timmal/HoldSpeak#readme): 機能、導入手順、エンジン料金。",
          "[Parakeet vs Whisper](https://github.com/timmal/HoldSpeak/blob/main/docs/parakeet-vs-whisper.md): 開発者による遅延測定とその限界。",
          "[Release v0.6.0](https://github.com/timmal/HoldSpeak/releases/tag/v0.6.0): リリースノート（2026年11月18日）。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[FluidVoiceレビュー](/ja/power-local-llm/fluidvoice-review): ローカル整形を備えたオープンソースのMac音声入力。",
          "[VoiceInkレビュー](/ja/power-local-llm/voiceink-review): 買い切り型のMac音声入力。",
          "[Handyレビュー](/ja/power-local-llm/handy-review): 3つのデスクトップOSで使える無料音声入力。",
          "[Amicalレビュー](/ja/power-local-llm/amical-review): MacとWindows向けのWhisper音声入力。",
          "[ローカルAIソフトウェア一覧](/ja/directory)：ローカルAIツールの完全なカタログです。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "HoldSpeak: o que verificar antes de instalar no seu Mac",
    "seoTitle": "HoldSpeak: o que verificar antes de instalar no Mac",
    "intro": "O [HoldSpeak](https://holdspeak.app) é um app de ditado gratuito com licença MIT para a barra de menus do macOS, publicado no GitHub pela conta timmal. Você segura uma tecla, fala, solta, e o texto é digitado no campo ativo. A versão atual, 0.6.0, saiu em 18 de novembro de 2026. Esta análise se baseia no site oficial, no repositório e nas notas de versão; o PromptQuorum não instalou nem testou o app.",
    "metaDescription": "HoldSpeak é ditado gratuito para Mac com modelos locais. Antes de instalar: ele não é notarizado e os motores em nuvem também recebem seu dicionário.",
    "twitterDescription": "HoldSpeak: ditado gratuito para Mac com Parakeet ou Whisper local. O que exige, o que sai do Mac e o que não foi verificado.",
    "audience": "Usuários de Mac que querem ditar com uma tecla e saber requisitos, permissões e fluxo de dados antes de instalar o HoldSpeak.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "HoldSpeak análise",
    "targetKeywords": [
      "holdspeak",
      "hold speak",
      "holdspeak app",
      "holdspeak ditado mac",
      "holdspeak github",
      "ditado grátis mac",
      "ditado offline mac"
    ],
    "current_models_mentioned": [
      "Parakeet Ultra",
      "Whisper Turbo"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**O HoldSpeak é um ditado gratuito para Macs com Apple Silicon que, por padrão, transcreve no próprio aparelho com NVIDIA Parakeet Ultra ou OpenAI Whisper Turbo.** **Antes de instalar, saiba que o app é autoassinado, não notarizado, e que os motores opcionais em nuvem recebem seu áudio e os termos do seu dicionário.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O HoldSpeak é mesmo local?",
        "answer": "Por padrão, sim: segundo o desenvolvedor, com os motores locais sua voz fica no Mac e funciona offline depois de baixar o modelo uma vez. Se você escolher Gemini ou OpenAI com sua própria chave de API, cada ditado é enviado a esse provedor.",
        "bullets": [
          "Apple Silicon (M1 ou mais novo) com macOS 13 ou mais novo; Parakeet exige macOS 14.",
          "Gratuito e com licença MIT; os motores em nuvem são cobrados na sua própria chave.",
          "Idiomas: 25 europeus com Parakeet e 99 com Whisper.",
          "Primeira execução: o macOS bloqueia o app até você clicar em “Abrir Mesmo Assim”."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o HoldSpeak?",
        "anchor": "what-is-holdspeak"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Para quem é",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites e questões em aberto",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Concorrentes e alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Perguntas frequentes",
        "anchor": "faq"
      },
      {
        "label": "Veredito",
        "anchor": "verdict"
      },
      {
        "label": "Fontes",
        "anchor": "sources"
      },
      {
        "label": "Leitura relacionada",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O HoldSpeak é um app gratuito da barra de menus do Mac que digita o que você diz enquanto segura uma tecla."
          },
          {
            "type": "plain-terms",
            "text": "Você segura uma tecla, fala, solta, e as palavras aparecem onde está o cursor, processadas no Mac, a menos que você ative um motor em nuvem."
          }
        ],
        "items": [
          "Versão 0.6.0, lançada em 18 de novembro de 2026.",
          "Motores locais: Parakeet Ultra (cerca de 610 MB) ou Whisper Turbo (cerca de 1,5 GB).",
          "Motores opcionais em nuvem: Google Gemini ou OpenAI com sua chave.",
          "Permissões: microfone, acessibilidade e monitoramento de entrada.",
          "Autor: a conta timmal no GitHub; nenhuma empresa é citada."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Lido em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o HoldSpeak."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o HoldSpeak",
        "content": "**O HoldSpeak digita em outros apps, então confira primeiro o instalador, as permissões e o motor escolhido.**",
        "items": [
          "O que vai para a nuvem: com Gemini ou OpenAI, o motor recebe o áudio e, segundo o [README](https://github.com/timmal/HoldSpeak#readme), os termos do seu dicionário como ajuda de grafia. Nomes ou codinomes de projeto que você cadastrar ali também vão.",
          "Instalador: o DMG é autoassinado, não notarizado; você o libera em Privacidade e Segurança, e com motor em nuvem o macOS pede a senha das chaves de novo após cada atualização.",
          "Velocidade: o desenvolvedor mediu com fala sintetizada pelo `say` do macOS em um M2 Max e afirma que avaliar qualidade exige gravações reais.",
          "Alternativas: [FluidVoice](/pt/power-local-llm/fluidvoice-review), [VoiceInk](/pt/power-local-llm/voiceink-review) ou, se você também precisa de Windows, [Handy](/pt/power-local-llm/handy-review).",
          "O que esta página acrescenta: fluxo de dados, permissões e a ressalva sobre as medições em um só lugar."
        ],
        "note": "Lido em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o HoldSpeak."
      },
      "overview": {
        "id": "what-is-holdspeak",
        "title": "O que é o HoldSpeak?",
        "content": [
          "**O HoldSpeak é um app da barra de menus do macOS, sem ícone no Dock, que transforma em texto o que você fala com a tecla pressionada.** O padrão é a tecla Option direita; você pode escolher outros modificadores, atalhos ou teclas de função, e toques com menos de 150 ms são ignorados.",
          "O app corta hesitações longas, pode remover palavras de preenchimento (desligado por padrão), guarda as transcrições recentes e aplica um dicionário editável com termos de TI em inglês, russo e ucraniano. O código está no [GitHub](https://github.com/timmal/HoldSpeak), onde o repositório tinha pouquíssimas estrelas quando esta página foi escrita."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Baixe o DMG pela página oficial de versões no GitHub.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Mac (Apple Silicon)",
            "Como obter": "[Versão mais recente do HoldSpeak](https://github.com/timmal/HoldSpeak/releases/latest), grátis"
          },
          {
            "Opção": "Site",
            "Como obter": "[holdspeak.app](https://holdspeak.app)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[timmal/HoldSpeak](https://github.com/timmal/HoldSpeak), MIT"
          },
          {
            "Opção": "Compilar",
            "Como obter": "Xcode com o SDK do macOS 26 e XcodeGen"
          }
        ],
        "note": "A versão 0.6.0 é distribuída como HoldSpeak-0.6.0.dmg. Não há versão listada para Windows, Linux ou iOS."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "itemHeadings": true,
        "content": [
          "**Você precisa de um Mac com Apple Silicon e espaço para um modelo de voz.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "Chip",
            "O que dizem as fontes": "Apple Silicon, M1 ou mais novo"
          },
          {
            "Item": "macOS",
            "O que dizem as fontes": "13 Ventura ou mais novo; Parakeet a partir do 14"
          },
          {
            "Item": "Espaço em disco",
            "O que dizem as fontes": "Parakeet Ultra cerca de 610 MB, Whisper Turbo cerca de 1,5 GB"
          },
          {
            "Item": "Permissões",
            "O que dizem as fontes": "Microfone, acessibilidade, monitoramento de entrada; pasta Documentos opcional"
          },
          {
            "Item": "Internet",
            "O que dizem as fontes": "Download do modelo e verificação de atualização; a nuvem exige a cada ditado"
          },
          {
            "Item": "RAM",
            "O que dizem as fontes": "Nenhum valor informado"
          }
        ],
        "note": "Segundo o README, modelos WhisperKit já baixados por apps como o MacWhisper podem ser reaproveitados."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**O README descreve estes recursos; nenhum foi testado aqui.**"
        ],
        "items": [
          "**Dois motores locais:** Parakeet Ultra no Neural Engine ou Whisper Turbo via WhisperKit.",
          "**Digitação sem área de transferência:** o texto chega como entrada de teclado e campos de senha são ignorados.",
          "**Dicionário de termos:** corrige jargão mal reconhecido; importação e exportação em JSON.",
          "**Reserva (desligada por padrão):** se um motor em nuvem falhar, outro motor ou seu modelo local pode assumir.",
          "**Avisos na tela:** a sobreposição explica por que um ditado falhou."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Com os motores locais, o desenvolvedor afirma que o áudio fica no Mac, nunca é gravado em disco e não há telemetria, análise nem relatório de falhas.** A [página de privacidade](https://holdspeak.app/privacy.html) lista as outras conexões: download do modelo no Hugging Face, checagem de atualização no GitHub e links que você abrir. O texto transcrito fica localmente em um histórico com as últimas 100 entradas.",
          "Com Gemini ou OpenAI, o áudio vai para o Google ou a OpenAI sob os termos deles. O README informa cerca de US$ 0,30 por hora de fala no Gemini 3.5 Transcribe e cerca de US$ 0,27 no OpenAI GPT Transcribe, cobrados na sua chave. Os preços no Brasil podem variar bastante devido a impostos de importação. Com a reserva ligada, um pedido que falha pode ir ao outro provedor se a chave dele estiver salva."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do desenvolvedor. O PromptQuorum não inspecionou o tráfego de rede nem auditou o código."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Usuários de Mac com Apple Silicon** que querem ditado gratuito no aparelho.",
          "**Desenvolvedores que ditam prompts** e misturam termos técnicos em inglês com russo ou ucraniano.",
          "**Quem prefere código legível** e aceita conceder permissões no nível do teclado."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limites e questões em aberto",
        "items": [
          "**Usuários de Windows, Linux ou Mac Intel:** não há suporte.",
          "**Macs gerenciados por empresa:** um app autoassinado com acesso de acessibilidade pode não ser permitido.",
          "**Quem exige precisão comprovada:** não foi encontrado benchmark independente.",
          "**Confiabilidade a longo prazo:** o projeto começou em abril de 2026 e tem uma única conta mantenedora."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concorrentes e alternativas",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[FluidVoice](/pt/power-local-llm/fluidvoice-review)",
            "Plataformas": "Mac",
            "Preço / licença": "Grátis / GPL-3.0",
            "Principal diferença": "Limpeza local opcional; exige macOS 15"
          },
          {
            "App": "[VoiceInk](/pt/power-local-llm/voiceink-review)",
            "Plataformas": "Mac",
            "Preço / licença": "Compra única / código GPL-3.0",
            "Principal diferença": "Modelos locais com melhoria opcional em nuvem"
          },
          {
            "App": "[Handy](/pt/power-local-llm/handy-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Ditado multiplataforma com tecla"
          },
          {
            "App": "[Amical](/pt/power-local-llm/amical-review)",
            "Plataformas": "Mac, Windows",
            "Preço / licença": "Grátis, nuvem paga opcional / MIT",
            "Principal diferença": "Ditado Whisper local com plano em nuvem"
          }
        ],
        "note": "Confira preço, licença e plataformas na página de cada projeto; nenhum foi testado contra o HoldSpeak."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O HoldSpeak funciona offline?",
            "a": "Segundo o desenvolvedor, sim, com Parakeet ou Whisper depois que o modelo é baixado. Os motores em nuvem precisam de conexão."
          },
          {
            "q": "Por que o macOS bloqueia o HoldSpeak?",
            "a": "O app é autoassinado e não notarizado. O README orienta abrir Ajustes do Sistema, Privacidade e Segurança, e clicar em “Abrir Mesmo Assim”."
          },
          {
            "q": "O HoldSpeak é gratuito?",
            "a": "O app é gratuito e não tem plano pago. Só os motores opcionais em nuvem custam dinheiro, cobrado pelo provedor na sua chave de API."
          },
          {
            "q": "Quais idiomas ele aceita?",
            "a": "O README informa 25 idiomas europeus no Parakeet Ultra e 99 no Whisper Turbo."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O HoldSpeak é uma opção gratuita e objetiva para quem usa Apple Silicon e quer segurar uma tecla e ditar localmente, com código que dá para ler e uma página de privacidade que nomeia cada conexão. Pesam contra o instalador autoassinado, as permissões amplas, um projeto muito novo de uma só pessoa e números de velocidade medidos com voz sintética. Com nuvem, deixe nomes confidenciais fora do dicionário."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[HoldSpeak](https://holdspeak.app): página do produto, consultada em 25 de dezembro de 2026.",
          "[HoldSpeak privacy page](https://holdspeak.app/privacy.html): tratamento de dados e conexões de rede.",
          "[GitHub README](https://github.com/timmal/HoldSpeak#readme): recursos, instalação e preços dos motores.",
          "[Parakeet vs Whisper](https://github.com/timmal/HoldSpeak/blob/main/docs/parakeet-vs-whisper.md): as medições de latência do desenvolvedor e seus limites.",
          "[Release v0.6.0](https://github.com/timmal/HoldSpeak/releases/tag/v0.6.0): notas de versão, 18 de novembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[FluidVoice: análise](/pt/power-local-llm/fluidvoice-review): ditado de código aberto para Mac com limpeza local.",
          "[VoiceInk: análise](/pt/power-local-llm/voiceink-review): ditado para Mac com compra única.",
          "[Handy: análise](/pt/power-local-llm/handy-review): ditado gratuito para três sistemas de desktop.",
          "[Amical: análise](/pt/power-local-llm/amical-review): ditado com Whisper para Mac e Windows.",
          "[Diretório de software de IA local](/pt/directory): o catálogo completo de ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "HoldSpeak: ما يجب التحقق منه قبل تثبيته على Mac",
    "seoTitle": "HoldSpeak: ما يجب التحقق منه قبل تثبيته على جهاز Mac",
    "intro": "[HoldSpeak](https://holdspeak.app) تطبيق إملاء مجاني برخصة MIT لشريط قوائم macOS، ينشره على GitHub الحساب timmal. تضغط مفتاحًا باستمرار وتتحدث ثم تتركه، فيُكتب النص في الحقل النشط. صدر الإصدار الحالي 0.6.0 في 18 نوفمبر 2026. تعتمد هذه المراجعة على الموقع الرسمي والمستودع وملاحظات الإصدار؛ ولم يقم PromptQuorum بتثبيت التطبيق أو اختباره.",
    "metaDescription": "HoldSpeak إملاء مجاني على Mac بنماذج صوتية محلية. قبل التثبيت: التطبيق غير موثّق من Apple، والمحركات السحابية تستلم مصطلحات قاموسك أيضًا.",
    "twitterDescription": "HoldSpeak: إملاء مجاني على Mac بمحرك Parakeet أو Whisper المحلي. المتطلبات، وما يغادر الجهاز، وما لم يُتحقق منه.",
    "audience": "مستخدمو Mac الذين يريدون الإملاء بمفتاح واحد ومعرفة المتطلبات والأذونات وتدفق البيانات قبل تثبيت HoldSpeak.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة HoldSpeak",
    "targetKeywords": [
      "holdspeak",
      "hold speak",
      "تطبيق holdspeak",
      "إملاء صوتي على mac",
      "holdspeak github",
      "إملاء مجاني على mac",
      "إملاء دون إنترنت mac"
    ],
    "current_models_mentioned": [
      "Parakeet Ultra",
      "Whisper Turbo"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**HoldSpeak إملاء مجاني لأجهزة Mac بمعالجات Apple Silicon، ويحوّل الكلام إلى نص على الجهاز افتراضيًا عبر NVIDIA Parakeet Ultra أو OpenAI Whisper Turbo.** **قبل التثبيت اعلم أن التطبيق موقّع ذاتيًا وغير موثّق من Apple، وأن المحركات السحابية الاختيارية تستلم الصوت ومصطلحات قاموسك.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل HoldSpeak محليًا فعلًا؟",
        "answer": "افتراضيًا نعم: يقول المطوّر إن صوتك يبقى على الجهاز مع المحركات المحلية، وتعمل دون إنترنت بعد تنزيل النموذج مرة واحدة. أما إذا اخترت Gemini أو OpenAI بمفتاح API خاص بك فيُرسل كل إملاء إلى ذلك المزوّد.",
        "bullets": [
          "معالج Apple Silicon (M1 أو أحدث) ونظام macOS 13 أو أحدث؛ ويحتاج Parakeet إلى macOS 14.",
          "مجاني برخصة MIT؛ وتُحتسب المحركات السحابية على مفتاحك.",
          "اللغات: 25 لغة أوروبية مع Parakeet و99 لغة مع Whisper؛ وللعربية اختر Whisper.",
          "عند أول تشغيل يحجبه macOS حتى تضغط «الفتح على أي حال»."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل التثبيت",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو HoldSpeak؟",
        "anchor": "what-is-holdspeak"
      },
      {
        "label": "كيفية الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "ميزات تؤكدها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "الحدود والأسئلة المفتوحة",
        "anchor": "who-should-not-use"
      },
      {
        "label": "المنافسون والبدائل",
        "anchor": "vs-alternatives"
      },
      {
        "label": "الأسئلة الشائعة",
        "anchor": "faq"
      },
      {
        "label": "الخلاصة",
        "anchor": "verdict"
      },
      {
        "label": "المصادر",
        "anchor": "sources"
      },
      {
        "label": "قراءات ذات صلة",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "HoldSpeak تطبيق مجاني في شريط قوائم Mac يكتب ما تقوله ما دمت تضغط مفتاحًا."
          },
          {
            "type": "plain-terms",
            "text": "تضغط مفتاحًا وتتكلم ثم تتركه، فتظهر كلماتك عند موضع المؤشر، وتُعالج على جهازك ما لم تفعّل محركًا سحابيًا."
          }
        ],
        "items": [
          "الإصدار 0.6.0 الصادر في 18 نوفمبر 2026.",
          "المحركان المحليان: Parakeet Ultra (نحو 610 MB) أو Whisper Turbo (نحو 1.5 GB).",
          "محركان سحابيان اختياريان: Google Gemini أو OpenAI بمفتاحك.",
          "الأذونات: الميكروفون وتسهيلات الاستخدام ومراقبة الإدخال.",
          "المطوّر: حساب GitHub باسم timmal؛ ولا تُذكر أي شركة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تمت القراءة في 25 ديسمبر 2026؛ لم يقم PromptQuorum بتثبيت HoldSpeak أو اختباره."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت HoldSpeak",
        "content": "**يكتب HoldSpeak داخل التطبيقات الأخرى، فتحقق أولًا من ملف التثبيت والأذونات وإعداد المحرك.**",
        "items": [
          "ما يذهب إلى السحابة: عند اختيار Gemini أو OpenAI يستلم المحرك الصوت، ووفق [README](https://github.com/timmal/HoldSpeak#readme) يستلم أيضًا مصطلحات قاموسك تلميحاتٍ للإملاء. ويشمل ذلك الأسماء وأسماء المشاريع التي تضيفها.",
          "التثبيت: ملف DMG موقّع ذاتيًا وغير موثّق؛ تسمح به من «الخصوصية والأمن»، ومع المحرك السحابي يطلب macOS كلمة مرور سلسلة المفاتيح بعد كل تحديث.",
          "أرقام السرعة: قاسها المطوّر على كلام مولَّد بأمر `say` في macOS على جهاز M2 Max، ويذكر أن الحكم على الجودة يحتاج إلى تسجيلات حقيقية.",
          "البدائل: [FluidVoice](/ar/power-local-llm/fluidvoice-review) و[VoiceInk](/ar/power-local-llm/voiceink-review)، أو [Handy](/ar/power-local-llm/handy-review) إن احتجت إلى Windows أيضًا.",
          "ما تضيفه هذه الصفحة: تدفق البيانات والأذونات والتحفظ على القياسات في مكان واحد."
        ],
        "note": "تمت القراءة في 25 ديسمبر 2026؛ لم يقم PromptQuorum بتثبيت HoldSpeak أو اختباره."
      },
      "overview": {
        "id": "what-is-holdspeak",
        "title": "ما هو HoldSpeak؟",
        "content": [
          "**HoldSpeak تطبيق في شريط قوائم macOS بلا أيقونة في Dock، يحوّل الكلام إلى نص في أي حقل نشط ما دمت تضغط المفتاح.** المفتاح الافتراضي هو Option الأيمن، ويمكن اختيار مفاتيح تعديل أو اختصارات أو مفاتيح وظيفية أخرى، وتُهمل الضغطات الأقصر من 150 ms.",
          "يقصّ التطبيق أصوات التردد الطويلة، ويمكنه حذف كلمات الحشو (معطّل افتراضيًا)، ويحتفظ بآخر النصوص، ويطبّق قاموسًا قابلًا للتعديل بمصطلحات تقنية للإنجليزية والروسية والأوكرانية. الشيفرة على [GitHub](https://github.com/timmal/HoldSpeak)، وكان عدد نجوم المستودع قليلًا جدًا عند كتابة الصفحة."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**نزّل ملف DMG من صفحة الإصدارات الرسمية على GitHub.**"
        ],
        "columns": [
          "الخيار",
          "كيفية الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "Mac (Apple Silicon)",
            "كيفية الحصول عليه": "[أحدث إصدار من HoldSpeak](https://github.com/timmal/HoldSpeak/releases/latest)، مجاني"
          },
          {
            "الخيار": "الموقع",
            "كيفية الحصول عليه": "[holdspeak.app](https://holdspeak.app)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيفية الحصول عليه": "[timmal/HoldSpeak](https://github.com/timmal/HoldSpeak)، MIT"
          },
          {
            "الخيار": "البناء من المصدر",
            "كيفية الحصول عليه": "Xcode مع macOS 26 SDK وXcodeGen"
          }
        ],
        "note": "يصدر الإصدار 0.6.0 باسم HoldSpeak-0.6.0.dmg. ولا يُذكر إصدار لنظام Windows أو Linux أو iOS."
      },
      "requirements": {
        "id": "requirements",
        "title": "المتطلبات",
        "itemHeadings": true,
        "content": [
          "**تحتاج إلى Mac بمعالج Apple Silicon ومساحة لنموذج صوتي.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "المعالج",
            "ما تقوله المصادر": "Apple Silicon، M1 أو أحدث"
          },
          {
            "البند": "macOS",
            "ما تقوله المصادر": "13 Ventura أو أحدث؛ ويحتاج Parakeet إلى 14"
          },
          {
            "البند": "مساحة القرص",
            "ما تقوله المصادر": "Parakeet Ultra نحو 610 MB وWhisper Turbo نحو 1.5 GB"
          },
          {
            "البند": "الأذونات",
            "ما تقوله المصادر": "الميكروفون وتسهيلات الاستخدام ومراقبة الإدخال؛ ومجلد المستندات اختياري"
          },
          {
            "البند": "الإنترنت",
            "ما تقوله المصادر": "لتنزيل النموذج وفحص التحديثات؛ وللمحركات السحابية في كل إملاء"
          },
          {
            "البند": "RAM",
            "ما تقوله المصادر": "لم يُذكر رقم"
          }
        ],
        "note": "يذكر README إمكانية إعادة استخدام نماذج WhisperKit المنزّلة من تطبيقات مثل MacWhisper."
      },
      "features": {
        "id": "key-features",
        "title": "ميزات تؤكدها المصادر",
        "content": [
          "**هذه الميزات موصوفة في README؛ ولم تُختبر أي منها هنا.**"
        ],
        "items": [
          "**محركان محليان:** Parakeet Ultra على Neural Engine أو Whisper Turbo عبر WhisperKit.",
          "**الكتابة دون الحافظة:** يصل النص كإدخال من لوحة المفاتيح وتُتجاوز حقول كلمات المرور.",
          "**قاموس المصطلحات:** يصحح المصطلحات المسموعة خطأً، مع استيراد وتصدير بصيغة JSON.",
          "**المحرك البديل (معطّل افتراضيًا):** إذا فشل محرك سحابي يتولى محرك آخر أو نموذجك المحلي.",
          "**رسائل على الشاشة:** توضح سبب فشل الإملاء."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**يقول المطوّر إن الصوت مع المحركات المحلية يبقى على الجهاز ولا يُكتب على القرص، وإنه لا توجد قياسات عن بُعد ولا تحليلات ولا تقارير أعطال.** وتسرد [صفحة الخصوصية](https://holdspeak.app/privacy.html) الاتصالات الأخرى: تنزيل النموذج من Hugging Face، وفحص التحديثات على GitHub، والروابط التي تفتحها. ويُحفظ النص محليًا في سجل يضم آخر 100 مدخل.",
          "مع Gemini أو OpenAI يذهب الصوت إلى Google أو OpenAI وفق شروطهما. ويذكر README نحو $0.30 لكل ساعة كلام مع Gemini 3.5 Transcribe ونحو $0.27 مع OpenAI GPT Transcribe على مفتاحك. وإذا فعّلت المحرك البديل وحفظت مفتاح المزوّد الآخر فقد يذهب الطلب الفاشل إليه."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المطوّر. لم يفحص PromptQuorum حركة الشبكة للتطبيق ولم يدقق شيفرته."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مستخدمو Mac بمعالج Apple Silicon** الذين يريدون إملاءً مجانيًا على الجهاز.",
          "**المطوّرون الذين يملون الأوامر** ويخلطون مصطلحات إنجليزية بالروسية أو الأوكرانية.",
          "**من يفضّلون شيفرة مقروءة** ويقبلون منح أذونات على مستوى لوحة المفاتيح."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "الحدود والأسئلة المفتوحة",
        "items": [
          "**مستخدمو Windows أو Linux أو Mac بمعالج Intel:** لا يُدعم أي منها.",
          "**أجهزة الشركات المُدارة:** قد لا يُسمح بتطبيق موقّع ذاتيًا يطلب تسهيلات الاستخدام.",
          "**من يحتاج إلى دقة مثبتة:** لم نعثر على اختبار مستقل.",
          "**من يهمه الاستمرار الطويل:** بدأ المشروع في أبريل 2026 وله حساب صيانة واحد."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "المنافسون والبدائل",
        "itemHeadings": true,
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الرخصة",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[FluidVoice](/ar/power-local-llm/fluidvoice-review)",
            "المنصات": "Mac",
            "السعر / الرخصة": "مجاني / GPL-3.0",
            "الفرق الرئيسي": "تنقيح محلي اختياري؛ يتطلب macOS 15"
          },
          {
            "التطبيق": "[VoiceInk](/ar/power-local-llm/voiceink-review)",
            "المنصات": "Mac",
            "السعر / الرخصة": "شراء لمرة واحدة / الشيفرة GPL-3.0",
            "الفرق الرئيسي": "نماذج محلية مع تحسين سحابي اختياري"
          },
          {
            "التطبيق": "[Handy](/ar/power-local-llm/handy-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الرخصة": "مجاني / MIT",
            "الفرق الرئيسي": "إملاء بالضغط على مفتاح عبر أنظمة متعددة"
          },
          {
            "التطبيق": "[Amical](/ar/power-local-llm/amical-review)",
            "المنصات": "Mac وWindows",
            "السعر / الرخصة": "مجاني مع سحابة مدفوعة اختيارية / MIT",
            "الفرق الرئيسي": "إملاء Whisper محلي مع خطة سحابية"
          }
        ],
        "note": "تحقق من السعر والرخصة والمنصات في صفحة كل مشروع؛ لم يُختبر أيٌّ منها مقارنةً بـ HoldSpeak."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يعمل HoldSpeak دون إنترنت؟",
            "a": "وفق المطوّر نعم، مع Parakeet أو Whisper بعد تنزيل النموذج مرة واحدة. أما المحركات السحابية فتحتاج إلى اتصال."
          },
          {
            "q": "لماذا يحجب macOS تطبيق HoldSpeak؟",
            "a": "لأنه موقّع ذاتيًا وغير موثّق. يوجّه README إلى «إعدادات النظام» ثم «الخصوصية والأمن» ثم «الفتح على أي حال»."
          },
          {
            "q": "هل HoldSpeak مجاني؟",
            "a": "التطبيق مجاني بلا خطة مدفوعة. ولا تُكلّف سوى المحركات السحابية الاختيارية التي يحتسبها المزوّد على مفتاحك."
          },
          {
            "q": "ما اللغات المدعومة؟",
            "a": "يذكر README 25 لغة أوروبية مع Parakeet Ultra و99 لغة مع Whisper Turbo. ولأن العربية ليست لغة أوروبية فاختر Whisper لها."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "HoldSpeak خيار مجاني ومركّز لمستخدمي Apple Silicon الذين يريدون الضغط على مفتاح والإملاء محليًا، بشيفرة يمكن قراءتها وصفحة خصوصية تذكر كل اتصال. في المقابل هناك ملف تثبيت موقّع ذاتيًا، وأذونات واسعة، ومشروع حديث جدًا لشخص واحد، وأرقام سرعة قيست على كلام مولَّد. إذا استخدمت محركًا سحابيًا فلا تضع أسماءً سرية في القاموس."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[HoldSpeak](https://holdspeak.app): صفحة المنتج، اطُّلع عليها في 25 ديسمبر 2026.",
          "[HoldSpeak privacy page](https://holdspeak.app/privacy.html): معالجة البيانات والاتصالات.",
          "[GitHub README](https://github.com/timmal/HoldSpeak#readme): الميزات وخطوات التثبيت وأسعار المحركات.",
          "[Parakeet vs Whisper](https://github.com/timmal/HoldSpeak/blob/main/docs/parakeet-vs-whisper.md): قياسات المطوّر لزمن الاستجابة وحدودها.",
          "[Release v0.6.0](https://github.com/timmal/HoldSpeak/releases/tag/v0.6.0): ملاحظات الإصدار، 18 نوفمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[FluidVoice: مراجعة](/ar/power-local-llm/fluidvoice-review): إملاء مفتوح المصدر على Mac مع تنقيح محلي.",
          "[VoiceInk: مراجعة](/ar/power-local-llm/voiceink-review): إملاء على Mac بدفعة واحدة.",
          "[Handy: مراجعة](/ar/power-local-llm/handy-review): إملاء مجاني لثلاثة أنظمة مكتبية.",
          "[Amical: مراجعة](/ar/power-local-llm/amical-review): إملاء Whisper على Mac وWindows.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "HoldSpeak：在 Mac 上安装前需要确认什么",
    "seoTitle": "HoldSpeak：在 Mac 上安装前要确认什么",
    "intro": "[HoldSpeak](https://holdspeak.app) 是一款免费、MIT 许可的 macOS 菜单栏按键听写应用，由 GitHub 账号 timmal 发布。按住按键说话，松开后文字就输入到当前输入框。最新版本 0.6.0 于 2026年11月18日发布。本文依据官网、代码仓库和发布说明撰写；PromptQuorum 未安装或测试过该应用。",
    "metaDescription": "HoldSpeak 是使用本地语音模型的免费 Mac 听写工具。安装前请注意：它未经过公证，使用云端引擎时，词典里的术语也会随音频一起发送给 Google 或 OpenAI。",
    "twitterDescription": "HoldSpeak：用本地 Parakeet 或 Whisper 的免费 Mac 听写。运行要求、哪些数据会离开电脑、哪些尚未核实。",
    "audience": "想用快捷键听写、并在安装前了解要求、权限和数据流向的 Mac 用户。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "HoldSpeak 评测",
    "targetKeywords": [
      "holdspeak",
      "hold speak",
      "holdspeak 应用",
      "holdspeak mac 听写",
      "holdspeak github",
      "mac 免费听写",
      "mac 离线听写"
    ],
    "current_models_mentioned": [
      "Parakeet Ultra",
      "Whisper Turbo"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**HoldSpeak 是面向 Apple Silicon Mac 的免费听写工具，默认用 NVIDIA Parakeet Ultra 或 OpenAI Whisper Turbo 在本机转写。** **安装前要知道：应用为自签名、未经公证；可选的云端引擎会收到你的音频和词典术语。**",
    "quickAnswerTop": {
      "zh": {
        "question": "HoldSpeak 真的在本地运行吗？",
        "answer": "默认是的。开发者称，使用本地引擎时语音不离开 Mac，模型下载一次后即可离线使用。如果用自己的 API 密钥选择 Gemini 或 OpenAI，每次听写都会发送给相应服务商。",
        "bullets": [
          "需要 Apple Silicon（M1 或更新）和 macOS 13 及以上；Parakeet 需要 macOS 14。",
          "免费、MIT 许可；云端引擎按你自己的密钥计费。",
          "语言：Parakeet 支持 25 种欧洲语言，Whisper 支持 99 种。",
          "首次启动会被 macOS 拦截，需点击“仍要打开”。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装前须知",
        "anchor": "before-you-install"
      },
      {
        "label": "HoldSpeak是什么？",
        "anchor": "what-is-holdspeak"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "运行要求",
        "anchor": "requirements"
      },
      {
        "label": "资料来源确认的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "局限与未确认事项",
        "anchor": "who-should-not-use"
      },
      {
        "label": "竞品与替代方案",
        "anchor": "vs-alternatives"
      },
      {
        "label": "常见问题",
        "anchor": "faq"
      },
      {
        "label": "结论",
        "anchor": "verdict"
      },
      {
        "label": "资料来源",
        "anchor": "sources"
      },
      {
        "label": "相关阅读",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "HoldSpeak 是一款免费的 Mac 菜单栏应用，按住按键时把你说的话打成文字。"
          },
          {
            "type": "plain-terms",
            "text": "按住按键说话，松开后文字出现在光标处；只要不开启云端引擎，处理都在本机完成。"
          }
        ],
        "items": [
          "版本 0.6.0，发布于 2026年11月18日。",
          "本地引擎：Parakeet Ultra（约 610 MB）或 Whisper Turbo（约 1.5 GB）。",
          "可选云端引擎：用自己的密钥接入 Google Gemini 或 OpenAI。",
          "所需权限：麦克风、辅助功能和输入监控。",
          "开发者为 GitHub 账号 timmal，未注明公司。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "内容读取于 2026年12月25日；PromptQuorum 未安装或测试过 HoldSpeak。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 HoldSpeak 之前",
        "content": "**HoldSpeak 会向其他应用输入文字，请先确认安装包、权限和引擎设置。**",
        "items": [
          "哪些内容会上云：选择 Gemini 或 OpenAI 时，引擎会收到音频；据 [README](https://github.com/timmal/HoldSpeak#readme)，词典术语也会作为拼写提示一起发送，你添加的人名或项目代号也不例外。",
          "安装包：DMG 为自签名、未公证，需在“隐私与安全性”中放行；使用云端引擎时，每次更新后 macOS 会再次要求输入钥匙串密码。",
          "速度数据：开发者在 M2 Max 上用 macOS `say` 合成语音测得，并说明质量结论需要用真实录音验证。",
          "替代方案：[FluidVoice](/zh/power-local-llm/fluidvoice-review)、[VoiceInk](/zh/power-local-llm/voiceink-review)；如还需要 Windows，可看 [Handy](/zh/power-local-llm/handy-review)。",
          "本页补充的内容：把数据流向、权限和测量条件的提醒放在一处。"
        ],
        "note": "内容读取于 2026年12月25日；PromptQuorum 未安装或测试过 HoldSpeak。"
      },
      "overview": {
        "id": "what-is-holdspeak",
        "title": "HoldSpeak是什么？",
        "content": [
          "**HoldSpeak 是没有程序坞图标的 macOS 菜单栏应用，按住按键时把语音输入到任意当前输入框。** 默认按键是右 Option，可改为其他修饰键、组合键或功能键，短于 150 ms 的按压会被忽略。",
          "它会裁掉较长的迟疑音，可删除口头禅（默认关闭），保留最近的转写记录，并应用可编辑的术语词典，内置英语、俄语和乌克兰语的 IT 术语。代码在 [GitHub](https://github.com/timmal/HoldSpeak)，撰写本页时仓库星标数很少。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**请从 GitHub 官方发布页下载 DMG。**"
        ],
        "columns": [
          "选项",
          "获取方式"
        ],
        "rows": [
          {
            "选项": "Mac（Apple Silicon）",
            "获取方式": "[HoldSpeak 最新版本](https://github.com/timmal/HoldSpeak/releases/latest)，免费"
          },
          {
            "选项": "官网",
            "获取方式": "[holdspeak.app](https://holdspeak.app)"
          },
          {
            "选项": "源代码",
            "获取方式": "[timmal/HoldSpeak](https://github.com/timmal/HoldSpeak)，MIT"
          },
          {
            "选项": "从源码构建",
            "获取方式": "带 macOS 26 SDK 的 Xcode 和 XcodeGen"
          }
        ],
        "note": "0.6.0 版本以 HoldSpeak-0.6.0.dmg 发布。未列出 Windows、Linux 或 iOS 版本。"
      },
      "requirements": {
        "id": "requirements",
        "title": "运行要求",
        "itemHeadings": true,
        "content": [
          "**需要 Apple Silicon Mac 和存放语音模型的磁盘空间。**"
        ],
        "columns": [
          "项目",
          "资料来源的说法"
        ],
        "rows": [
          {
            "项目": "芯片",
            "资料来源的说法": "Apple Silicon，M1 或更新"
          },
          {
            "项目": "macOS",
            "资料来源的说法": "13 Ventura 及以上；Parakeet 需 14 及以上"
          },
          {
            "项目": "磁盘空间",
            "资料来源的说法": "Parakeet Ultra 约 610 MB，Whisper Turbo 约 1.5 GB"
          },
          {
            "项目": "权限",
            "资料来源的说法": "麦克风、辅助功能、输入监控；“文稿”文件夹可选"
          },
          {
            "项目": "网络",
            "资料来源的说法": "下载模型和检查更新；云端引擎每次听写都需要"
          },
          {
            "项目": "内存",
            "资料来源的说法": "未给出数值"
          }
        ],
        "note": "据 README，可复用 MacWhisper 等应用已下载的 WhisperKit 模型。"
      },
      "features": {
        "id": "key-features",
        "title": "资料来源确认的功能",
        "content": [
          "**以下功能来自 README，本站均未测试。**"
        ],
        "items": [
          "**两个本地引擎：**Neural Engine 上的 Parakeet Ultra，或经 WhisperKit 的 Whisper Turbo。",
          "**不经剪贴板输入：**文字以键盘输入方式写入，跳过密码框。",
          "**术语词典：**替换听错的专业词汇，支持 JSON 导入导出。",
          "**备用引擎（默认关闭）：**云端引擎失败时，可由另一引擎或本地模型接手。",
          "**屏幕提示：**浮层会说明听写失败的原因。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**开发者称，使用本地引擎时音频留在 Mac 上、从不写入磁盘，也没有遥测、统计或崩溃上报。**[隐私页面](https://holdspeak.app/privacy.html)列出其他网络连接：从 Hugging Face 下载模型、向 GitHub 检查更新，以及你自己打开的链接。转写文字保存在本机历史数据库中，保留最近 100 条。",
          "使用 Gemini 或 OpenAI 时，音频按对方条款发送。README 给出的费用是：Gemini 3.5 Transcribe 每小时语音约 $0.30，OpenAI GPT Transcribe 约 $0.27，从你的密钥扣费。若开启备用引擎且保存了另一家的密钥，失败的请求可能发往另一家云服务商。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为开发者的说法。PromptQuorum 未检查该应用的网络流量，也未审计代码。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**使用 Apple Silicon Mac**、想要免费本机听写的用户。",
          "**口述提示词的开发者**，尤其是在俄语或乌克兰语中夹杂英语术语的人。",
          "**看重可读源码**、愿意授予键盘级权限的用户。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "局限与未确认事项",
        "items": [
          "**Windows、Linux 或 Intel Mac 用户：**均不支持。",
          "**公司统一管理的 Mac：**需要辅助功能权限的自签名应用可能不被允许。",
          "**需要可证实准确率的人：**未找到独立基准测试。",
          "**看重长期稳定性的人：**项目始于 2026年4月，只有一个维护账号。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "竞品与替代方案",
        "itemHeadings": true,
        "columns": [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[FluidVoice](/zh/power-local-llm/fluidvoice-review)",
            "平台": "Mac",
            "价格 / 许可证": "免费 / GPL-3.0",
            "主要区别": "可选本地文本整理；需 macOS 15"
          },
          {
            "应用": "[VoiceInk](/zh/power-local-llm/voiceink-review)",
            "平台": "Mac",
            "价格 / 许可证": "一次性付费 / 源码 GPL-3.0",
            "主要区别": "以本地模型为主，云端增强可选"
          },
          {
            "应用": "[Handy](/zh/power-local-llm/handy-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "跨平台按键听写"
          },
          {
            "应用": "[Amical](/zh/power-local-llm/amical-review)",
            "平台": "Mac、Windows",
            "价格 / 许可证": "免费，付费云端可选 / MIT",
            "主要区别": "本地 Whisper 听写并提供云端套餐"
          }
        ],
        "note": "价格、许可证和平台请以各项目页面为准；上述工具均未与 HoldSpeak 做过对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "HoldSpeak 能离线使用吗？",
            "a": "开发者称，模型下载一次后，使用 Parakeet 或 Whisper 即可离线。云端引擎需要联网。"
          },
          {
            "q": "为什么 macOS 会拦截 HoldSpeak？",
            "a": "应用为自签名且未经公证。README 提示在系统设置的“隐私与安全性”中点击“仍要打开”。"
          },
          {
            "q": "HoldSpeak 免费吗？",
            "a": "应用免费，没有付费档位。只有可选的云端引擎会产生费用，由服务商从你的 API 密钥扣费。"
          },
          {
            "q": "支持哪些语言？",
            "a": "README 称 Parakeet Ultra 支持 25 种欧洲语言，Whisper Turbo 支持 99 种语言。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "对于想按住按键、在本机听写的 Apple Silicon 用户，HoldSpeak 是一个专注的免费选择，代码可查看，隐私页面写明了每一项网络连接。需要权衡的是：自签名安装包、较大的系统权限、非常年轻的单人项目，以及用合成语音测得的速度数据。使用云端引擎时，不要把机密名称写进词典。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[HoldSpeak](https://holdspeak.app): 产品页面，2026年12月25日查阅。",
          "[HoldSpeak privacy page](https://holdspeak.app/privacy.html): 数据处理与网络连接。",
          "[GitHub README](https://github.com/timmal/HoldSpeak#readme): 功能、安装步骤和引擎价格。",
          "[Parakeet vs Whisper](https://github.com/timmal/HoldSpeak/blob/main/docs/parakeet-vs-whisper.md): 开发者的延迟测量及其局限。",
          "[Release v0.6.0](https://github.com/timmal/HoldSpeak/releases/tag/v0.6.0): 发布说明，2026年11月18日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[FluidVoice 评测](/zh/power-local-llm/fluidvoice-review): 带本地整理功能的开源 Mac 听写应用。",
          "[VoiceInk 评测](/zh/power-local-llm/voiceink-review): 一次性付费的 Mac 听写应用。",
          "[Handy 评测](/zh/power-local-llm/handy-review): 支持三种桌面系统的免费听写工具。",
          "[Amical 评测](/zh/power-local-llm/amical-review): 面向 Mac 和 Windows 的 Whisper 听写。",
          "[本地 AI 软件目录](/zh/directory)：本地 AI 工具完整目录。"
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "HoldSpeak: Mac에 설치하기 전에 확인할 점",
    "seoTitle": "HoldSpeak: Mac에 설치하기 전에 확인할 점 정리",
    "intro": "[HoldSpeak](https://holdspeak.app)는 GitHub 계정 timmal이 공개한 MIT 라이선스의 무료 macOS 메뉴 막대 받아쓰기 앱입니다. 키를 누른 채 말하고 떼면 활성 입력창에 글이 입력됩니다. 최신 버전 0.6.0은 2026년 11월 18일에 나왔습니다. 이 글은 공식 사이트, 저장소, 릴리스 노트를 바탕으로 했으며 PromptQuorum은 앱을 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "HoldSpeak는 로컬 음성 모델을 쓰는 무료 Mac 받아쓰기 앱입니다. 설치 전에 알 점은 공증되지 않았고 클라우드 사용 시 사전 용어도 전송된다는 것입니다.",
    "twitterDescription": "HoldSpeak: 로컬 Parakeet 또는 Whisper를 쓰는 무료 Mac 받아쓰기. 요구 사항, 외부로 나가는 데이터, 미확인 사항을 정리했습니다.",
    "audience": "단축키 받아쓰기를 원하고 설치 전에 요구 사항, 권한, 데이터 흐름을 알고 싶은 Mac 사용자.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "HoldSpeak 리뷰",
    "targetKeywords": [
      "holdspeak",
      "hold speak",
      "holdspeak 앱",
      "holdspeak 맥 받아쓰기",
      "holdspeak github",
      "맥 무료 받아쓰기",
      "맥 오프라인 음성 입력"
    ],
    "current_models_mentioned": [
      "Parakeet Ultra",
      "Whisper Turbo"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**HoldSpeak는 Apple Silicon Mac용 무료 받아쓰기 앱으로, 기본 설정에서는 NVIDIA Parakeet Ultra나 OpenAI Whisper Turbo로 기기에서 음성을 글로 바꿉니다.** **설치 전에 알아야 할 점은 앱이 자체 서명 상태로 공증되지 않았고, 선택형 클라우드 엔진에는 음성과 사전 용어가 전송된다는 것입니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "HoldSpeak는 정말 로컬로 동작합니까?",
        "answer": "기본 설정에서는 그렇습니다. 개발자에 따르면 로컬 엔진을 쓰면 음성이 Mac을 벗어나지 않고 모델을 한 번 내려받으면 오프라인으로 동작합니다. 본인 API 키로 Gemini나 OpenAI를 선택하면 받아쓰기마다 해당 업체로 전송됩니다.",
        "bullets": [
          "Apple Silicon(M1 이상)과 macOS 13 이상이 필요하며 Parakeet은 macOS 14가 필요합니다.",
          "무료이며 MIT 라이선스입니다. 클라우드 엔진 요금은 본인 키에 청구됩니다.",
          "언어는 Parakeet이 유럽 25개, Whisper가 99개입니다. 한국어는 Whisper로 확인해야 합니다.",
          "첫 실행은 macOS가 차단하며 “그래도 열기”가 필요합니다."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "설치하기 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "HoldSpeak란?",
        "anchor": "what-is-holdspeak"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "출처로 확인한 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "추천 대상",
        "anchor": "who-should-use"
      },
      {
        "label": "한계와 미확인 사항",
        "anchor": "who-should-not-use"
      },
      {
        "label": "경쟁 제품과 대안",
        "anchor": "vs-alternatives"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "faq"
      },
      {
        "label": "결론",
        "anchor": "verdict"
      },
      {
        "label": "출처",
        "anchor": "sources"
      },
      {
        "label": "관련 글",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "HoldSpeak는 키를 누르고 있는 동안 말한 내용을 입력해 주는 Mac용 무료 메뉴 막대 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "키를 누른 채 말하고 떼면 커서 위치에 글이 나타납니다. 클라우드 엔진을 켜지 않는 한 Mac 안에서 처리됩니다."
          }
        ],
        "items": [
          "버전 0.6.0, 2026년 11월 18일 출시.",
          "로컬 엔진: Parakeet Ultra(약 610 MB) 또는 Whisper Turbo(약 1.5 GB).",
          "선택형 클라우드 엔진: 본인 키로 쓰는 Google Gemini 또는 OpenAI.",
          "필요 권한: 마이크, 손쉬운 사용, 입력 모니터링.",
          "개발자: GitHub 계정 timmal이며 회사명은 표기되어 있지 않습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026년 12월 25일에 확인한 내용입니다. PromptQuorum은 HoldSpeak을 설치하거나 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "HoldSpeak 설치 전에 확인할 점",
        "content": "**HoldSpeak는 다른 앱에 글을 입력하므로 설치 파일, 권한, 엔진 설정을 먼저 확인하십시오.**",
        "items": [
          "클라우드로 가는 것: Gemini나 OpenAI를 선택하면 음성이 전송되고, [README](https://github.com/timmal/HoldSpeak#readme)에 따르면 사전 용어도 표기 힌트로 함께 전송됩니다. 여기에 넣은 이름이나 프로젝트 코드명도 포함됩니다.",
          "설치 파일: DMG는 자체 서명이며 공증되지 않았습니다. 개인정보 보호 및 보안에서 허용해야 하고, 클라우드 엔진을 쓰면 업데이트 때마다 키체인 암호를 다시 묻습니다.",
          "속도 수치: 개발자가 M2 Max에서 macOS `say`로 합성한 음성으로 측정했으며, 품질 판단에는 실제 녹음이 필요하다고 밝혔습니다.",
          "대안: [FluidVoice](/ko/power-local-llm/fluidvoice-review), [VoiceInk](/ko/power-local-llm/voiceink-review), Windows도 필요하면 [Handy](/ko/power-local-llm/handy-review).",
          "이 페이지가 더하는 것: 데이터 흐름, 권한, 측정 조건의 한계를 한곳에 모았습니다."
        ],
        "note": "2026년 12월 25일에 확인한 내용입니다. PromptQuorum은 HoldSpeak을 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-holdspeak",
        "title": "HoldSpeak란?",
        "content": [
          "**HoldSpeak는 Dock 아이콘이 없는 macOS 메뉴 막대 앱으로, 키를 누르고 있는 동안 말한 내용을 활성 입력창에 입력합니다.** 기본 키는 오른쪽 Option이며 다른 보조 키, 단축키, 기능 키로 바꿀 수 있고 150 ms 미만의 입력은 무시합니다.",
          "긴 머뭇거림을 잘라 내고 군말 제거(기본 꺼짐)를 지원하며, 최근 받아쓰기 기록을 보관하고 영어·러시아어·우크라이나어 IT 용어가 담긴 편집 가능한 사전을 적용합니다. 코드는 [GitHub](https://github.com/timmal/HoldSpeak)에 있으며 작성 시점에 저장소의 별 수는 매우 적었습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**DMG는 GitHub의 공식 릴리스 페이지에서 내려받습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Mac(Apple Silicon)",
            "받는 방법": "[HoldSpeak 최신 릴리스](https://github.com/timmal/HoldSpeak/releases/latest), 무료"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[holdspeak.app](https://holdspeak.app)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[timmal/HoldSpeak](https://github.com/timmal/HoldSpeak), MIT"
          },
          {
            "항목": "소스 빌드",
            "받는 방법": "macOS 26 SDK가 포함된 Xcode와 XcodeGen"
          }
        ],
        "note": "버전 0.6.0은 HoldSpeak-0.6.0.dmg로 배포됩니다. Windows, Linux, iOS 버전은 안내되어 있지 않습니다."
      },
      "requirements": {
        "id": "requirements",
        "title": "요구 사항",
        "itemHeadings": true,
        "content": [
          "**Apple Silicon Mac과 음성 모델을 저장할 공간이 필요합니다.**"
        ],
        "columns": [
          "항목",
          "출처의 설명"
        ],
        "rows": [
          {
            "항목": "칩",
            "출처의 설명": "Apple Silicon, M1 이상"
          },
          {
            "항목": "macOS",
            "출처의 설명": "13 Ventura 이상, Parakeet은 14 이상"
          },
          {
            "항목": "디스크 공간",
            "출처의 설명": "Parakeet Ultra 약 610 MB, Whisper Turbo 약 1.5 GB"
          },
          {
            "항목": "권한",
            "출처의 설명": "마이크, 손쉬운 사용, 입력 모니터링, 문서 폴더는 선택"
          },
          {
            "항목": "인터넷",
            "출처의 설명": "모델 다운로드와 업데이트 확인, 클라우드는 매번 필요"
          },
          {
            "항목": "RAM",
            "출처의 설명": "명시된 수치 없음"
          }
        ],
        "note": "README에 따르면 MacWhisper 같은 앱이 받아 둔 WhisperKit 모델을 재사용할 수 있습니다."
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인한 기능",
        "content": [
          "**아래 기능은 README에 설명된 것이며 여기서는 테스트하지 않았습니다.**"
        ],
        "items": [
          "**로컬 엔진 두 가지:** Neural Engine의 Parakeet Ultra 또는 WhisperKit의 Whisper Turbo.",
          "**클립보드 없이 입력:** 키보드 입력으로 전달되며 암호 칸은 건너뜁니다.",
          "**용어 사전:** 잘못 들은 전문 용어를 바꿔 주며 JSON으로 가져오고 내보냅니다.",
          "**대체 엔진(기본 꺼짐):** 클라우드 엔진이 실패하면 다른 엔진이나 로컬 모델이 이어받습니다.",
          "**화면 알림:** 받아쓰기가 실패한 이유를 표시합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**개발자는 로컬 엔진을 쓰면 음성이 Mac에 남고 디스크에 기록되지 않으며 원격 측정, 분석, 충돌 보고도 없다고 설명합니다.** [개인정보 페이지](https://holdspeak.app/privacy.html)는 그 밖의 연결로 Hugging Face 모델 다운로드, GitHub 업데이트 확인, 사용자가 여는 링크를 듭니다. 받아쓴 글은 최근 100건을 보관하는 로컬 기록 데이터베이스에 저장됩니다.",
          "Gemini나 OpenAI를 쓰면 음성이 해당 업체의 약관에 따라 전송됩니다. README는 음성 1시간당 Gemini 3.5 Transcribe 약 $0.30, OpenAI GPT Transcribe 약 $0.27로 안내하며 본인 키에 청구됩니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다. 대체 기능을 켜고 다른 업체의 키도 저장해 두면 실패한 요청이 그쪽으로 갈 수 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 개발자의 설명입니다. PromptQuorum은 앱의 네트워크 통신을 확인하거나 코드를 감사하지 않았습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "추천 대상",
        "items": [
          "**Apple Silicon Mac 사용자** 중 기기에서 동작하는 무료 받아쓰기를 원하는 분.",
          "**프롬프트를 말로 입력하는 개발자**, 특히 러시아어나 우크라이나어에 영어 기술 용어를 섞는 분.",
          "**읽을 수 있는 소스를 선호하고** 키보드 수준 권한 부여를 받아들일 수 있는 분."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "한계와 미확인 사항",
        "items": [
          "**Windows, Linux, Intel Mac 사용자:** 지원하지 않습니다.",
          "**회사가 관리하는 Mac:** 손쉬운 사용 권한이 필요한 자체 서명 앱은 허용되지 않을 수 있습니다.",
          "**정확도 근거가 필요한 분:** 독립 벤치마크를 찾지 못했습니다.",
          "**장기 안정성을 중시하는 분:** 2026년 4월에 시작했고 관리 계정이 하나입니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "경쟁 제품과 대안",
        "itemHeadings": true,
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[FluidVoice](/ko/power-local-llm/fluidvoice-review)",
            "플랫폼": "Mac",
            "가격 / 라이선스": "무료 / GPL-3.0",
            "주요 차이": "선택형 로컬 텍스트 정리, macOS 15 필요"
          },
          {
            "앱": "[VoiceInk](/ko/power-local-llm/voiceink-review)",
            "플랫폼": "Mac",
            "가격 / 라이선스": "일회성 유료 / 소스 GPL-3.0",
            "주요 차이": "로컬 모델 중심, 클라우드 보정은 선택"
          },
          {
            "앱": "[Handy](/ko/power-local-llm/handy-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "여러 OS를 지원하는 키 입력 받아쓰기"
          },
          {
            "앱": "[Amical](/ko/power-local-llm/amical-review)",
            "플랫폼": "Mac, Windows",
            "가격 / 라이선스": "무료, 유료 클라우드 선택 / MIT",
            "주요 차이": "로컬 Whisper 받아쓰기와 클라우드 요금제"
          }
        ],
        "note": "가격, 라이선스, 플랫폼은 각 프로젝트 페이지에서 확인하십시오. 어느 것도 HoldSpeak과 비교 테스트하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "HoldSpeak는 오프라인에서 동작합니까?",
            "a": "개발자에 따르면 모델을 한 번 내려받으면 Parakeet이나 Whisper로 오프라인에서 동작합니다. 클라우드 엔진은 연결이 필요합니다."
          },
          {
            "q": "macOS가 왜 HoldSpeak를 차단합니까?",
            "a": "자체 서명 앱이며 공증되지 않았기 때문입니다. README는 시스템 설정의 개인정보 보호 및 보안에서 “그래도 열기”를 누르라고 안내합니다."
          },
          {
            "q": "HoldSpeak는 무료입니까?",
            "a": "앱은 무료이며 유료 요금제가 없습니다. 선택형 클라우드 엔진만 비용이 들고 업체가 본인 API 키에 청구합니다."
          },
          {
            "q": "어떤 언어를 지원합니까?",
            "a": "README는 Parakeet Ultra가 유럽 25개 언어, Whisper Turbo가 99개 언어를 지원한다고 밝힙니다. Parakeet 목록은 유럽 언어이므로 한국어 입력에는 Whisper를 선택해야 합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "HoldSpeak는 키를 누른 채 로컬에서 받아쓰려는 Apple Silicon 사용자에게 맞는 무료 선택지이며, 코드를 읽을 수 있고 개인정보 페이지가 연결 대상을 하나씩 밝힙니다. 반면 자체 서명 설치 파일, 폭넓은 시스템 권한, 갓 시작한 1인 프로젝트, 합성 음성으로 측정한 속도 수치는 감안해야 합니다. 클라우드를 쓴다면 기밀 이름은 사전에 넣지 마십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[HoldSpeak](https://holdspeak.app): 제품 페이지, 2026년 12월 25일 확인.",
          "[HoldSpeak privacy page](https://holdspeak.app/privacy.html): 데이터 처리와 네트워크 연결.",
          "[GitHub README](https://github.com/timmal/HoldSpeak#readme): 기능, 설치 절차, 엔진 요금.",
          "[Parakeet vs Whisper](https://github.com/timmal/HoldSpeak/blob/main/docs/parakeet-vs-whisper.md): 개발자의 지연 시간 측정과 그 한계.",
          "[Release v0.6.0](https://github.com/timmal/HoldSpeak/releases/tag/v0.6.0): 릴리스 노트, 2026년 11월 18일."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[FluidVoice 리뷰](/ko/power-local-llm/fluidvoice-review): 로컬 정리 기능이 있는 오픈소스 Mac 받아쓰기.",
          "[VoiceInk 리뷰](/ko/power-local-llm/voiceink-review): 일회성 결제 방식의 Mac 받아쓰기.",
          "[Handy 리뷰](/ko/power-local-llm/handy-review): 세 가지 데스크톱 OS용 무료 받아쓰기.",
          "[Amical 리뷰](/ko/power-local-llm/amical-review): Mac과 Windows용 Whisper 받아쓰기.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  },
}
