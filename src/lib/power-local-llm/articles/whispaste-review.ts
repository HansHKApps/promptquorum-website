// WhisPaste Review: Local Dictation, Stats On by Default
// Slug: whispaste-review
// Sources (all read 2026-12-25, no hands-on testing): whispaste.de (home, download, engines, privacy, impressum), GitHub whispaste/whispaste (README, NETWORK.md, LICENSE, releases), Mac App Store listing. Facts: docs/name-search-facts/whispaste.md

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://whispaste.de",
    "nugget": {
      "angle": "usage statistics and crash reports are on by default",
      "fact": "WhisPaste sends usage statistics and crash reports unless you switch them off under Settings, Privacy; the maker says audio and text are never included.",
      "sourceUrl": "https://github.com/whispaste/whispaste/blob/main/NETWORK.md",
      "readDate": "2026-12-25"
    },
    "title": "WhisPaste Review: Local Dictation, Stats On by Default",
    "seoTitle": "WhisPaste Review: Local Dictation, Stats On by Default",
    "intro": "WhisPaste is an MIT-licensed dictation app: you press a hotkey, speak and the text is pasted into the app you are using. It runs on Windows, Apple Silicon Macs and Linux. The version reviewed is 1.5.8 (GitHub release 12 December 2026); the newest dated update is the Mac App Store version of 13 December 2026. This review is based on whispaste.de, the GitHub project and the store listing, read on 25 December 2026; PromptQuorum has not installed or tested WhisPaste.",
    "metaDescription": "WhisPaste review: local voice dictation for Windows, Mac and Linux. Free and paid builds, telemetry defaults, optional cloud engines and limits.",
    "twitterDescription": "WhisPaste review: local voice dictation for Windows, Mac and Linux. Free and paid builds, telemetry defaults, optional cloud engines and limits.",
    "audience": "People who type a lot and want to dictate into any app with speech recognition on their own computer.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "WhisPaste review",
    "targetKeywords": [
      "WhisPaste review",
      "whispaste app",
      "local dictation app",
      "offline voice typing",
      "Whisper Parakeet dictation"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Parakeet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**WhisPaste is a hotkey dictation app that transcribes on your computer with Whisper or Parakeet and pastes the text.** **Usage statistics and crash reports are switched on by default and can be turned off.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does WhisPaste send my recordings anywhere?",
        "answer": "According to the maker, not with a local engine. Optional cloud engines receive the audio, and statistics and crash reports, without audio or text, are on unless you disable them.",
        "bullets": [
          "Local Whisper and NVIDIA Parakeet engines.",
          "Free from GitHub and package managers; paid in the Microsoft and Mac app stores.",
          "Statistics and crash reports are on by default."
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
        "label": "Before You Install WhisPaste",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is WhisPaste?",
        "anchor": "what-is-whispaste"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "What It Does",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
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
            "text": "WhisPaste turns speech into text with a hotkey and pastes it wherever you are typing."
          },
          {
            "type": "plain-terms",
            "text": "You hold or press the shortcut, speak a sentence, and a moment later the written text appears in your email, chat or document."
          }
        ],
        "items": [
          "Source code under MIT, made by Silvio Lindstedt and Maik Gräfendorf GbR in Stendal, Germany.",
          "Runs on Windows 10 or later, macOS 13 or later on Apple Silicon and Ubuntu 26.04 or later.",
          "Local engines: Whisper (99 languages) and Parakeet (about 25).",
          "Cloud engines and a paid cloud subscription are optional.",
          "Last update found: 13 December 2026, so no stale-project warning applies."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Claims on this page come from the maker. PromptQuorum ran no accuracy or speed tests."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install WhisPaste",
        "content": "**Check the privacy settings before you dictate: statistics and crash reports are on unless you turn them off.** The [network notes](https://github.com/whispaste/whispaste/blob/main/NETWORK.md) say audio and text are never part of them and nothing is sent before the privacy step on first run.",
        "items": [
          "Not up front: the GitHub installers for Windows are not code-signed, so SmartScreen may warn and Smart App Control may block them.",
          "Limit: the Mac build needs Apple Silicon, and current Linux builds need Ubuntu 26.04 or later.",
          "Be careful: with a cloud engine, your audio goes to that provider. Read its terms before dictating confidential text.",
          "Alternatives: [Handy](/power-local-llm/handy-review) for a free MIT dictation app, [AudioBud](/power-local-llm/audiobud-review) for a Windows fork of it.",
          "What this page adds: price by channel and network behaviour in one place."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed WhisPaste."
      },
      "overview": {
        "id": "what-is-whispaste",
        "title": "What Is WhisPaste?",
        "content": [
          "**WhisPaste is a desktop dictation tool with a history of what you said.** According to the [official site](https://whispaste.de/en/), you can also import audio and video files, keep notes, snippets and a personal dictionary, and export TXT, Markdown, CSV, JSON or DOCX.",
          "An optional Smart Mode rewrites text with a local model on macOS and Windows (experimental on Linux) and is off by default. It needs about 3 GB for an extra model."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**WhisPaste is free from GitHub and package managers and costs a one-time fee in two app stores.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "GitHub, Homebrew, Scoop, Snap",
            "How to get it": "Free; the maker says buying a store copy unlocks nothing ([download](https://github.com/whispaste/whispaste/releases/latest))"
          },
          {
            "Option": "Mac App Store",
            "How to get it": "US $2.99 one-time ([listing](https://apps.apple.com/app/id6795319409))"
          },
          {
            "Option": "Microsoft Store",
            "How to get it": "Paid one-time; we did not read the price ([download](https://apps.microsoft.com/detail/9p22jvkrq2v0))"
          },
          {
            "Option": "Website",
            "How to get it": "[download page](https://whispaste.de/en/download/)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[whispaste.de](https://whispaste.de/en/privacy/)"
          },
          {
            "Option": "Source code",
            "How to get it": "[whispaste/whispaste](https://github.com/whispaste/whispaste), MIT"
          },
          {
            "Option": "All releases",
            "How to get it": "[releases page](https://github.com/whispaste/whispaste/releases/latest)"
          }
        ],
        "note": "The optional WhisPaste Cloud subscription is separate; we found no price for it on the home page."
      },
      "features": {
        "id": "key-features",
        "title": "What It Does",
        "content": [
          "**The features below come from the website and GitHub.**"
        ],
        "items": [
          "**Hotkey.** Ctrl+Shift+D (Shift+Command+D on macOS), push to talk or toggle, with automatic paste.",
          "**Local engines.** Whisper and NVIDIA Parakeet; a graphics card is optional.",
          "**Optional cloud.** OpenAI or Deepgram with your own key, your own OpenAI-compatible endpoint such as LM Studio or Ollama, or the paid WhisPaste Cloud.",
          "**Files.** Transcribe imported audio and video.",
          "**Automation.** A local API that is off by default."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**With a local engine, the maker says audio stays on your computer.** The history is stored locally.",
          "Statistics go to the maker’s own Matomo server and crash reports to Sentry in the EU, both unless disabled; update checks are also on by default. The [privacy policy](https://whispaste.de/en/privacy/) and network notes describe this. PromptQuorum did not inspect the traffic."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Handy](/power-local-llm/handy-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Free dictation app with local Whisper or Parakeet models"
          },
          {
            "App": "[AudioBud](/power-local-llm/audiobud-review)",
            "Platforms": "Windows",
            "Price / license": "Free / MIT",
            "Key difference": "Windows-only dictation app, a fork of Handy"
          },
          {
            "App": "[Vibe](/power-local-llm/vibe-transcribe-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Transcribes audio and video files rather than dictating into apps"
          }
        ],
        "note": "Check each app's own page before choosing; PromptQuorum did not test these apps against each other."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is WhisPaste free?",
            "a": "The GitHub, Homebrew, Scoop and Snap builds are free. The Microsoft Store and Mac App Store versions are paid once, and the cloud subscription is separate."
          },
          {
            "q": "Which computers are supported?",
            "a": "Windows 10 or later (64-bit), Apple Silicon Macs with macOS 13 or later and x86_64 Linux with Ubuntu 26.04 or later, per the maker."
          },
          {
            "q": "How much memory does it need?",
            "a": "The maker recommends 8 GB of RAM; a graphics card is optional."
          },
          {
            "q": "How accurate is it?",
            "a": "That depends on the model, microphone and language. PromptQuorum did not test accuracy."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "WhisPaste suits people who want hotkey dictation on their own computer with extras such as history, snippets and file import. Turn off statistics and crash reports if you do not want them, and expect unsigned Windows files from GitHub. Accuracy and speed were not tested here."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[WhisPaste website](https://whispaste.de/en/): features, engines, download and privacy, read 25 December 2026.",
          "[WhisPaste on GitHub](https://github.com/whispaste/whispaste): README, network notes, license and releases, read 25 December 2026.",
          "[Mac App Store listing](https://apps.apple.com/app/id6795319409): price and version date, read 25 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Handy Review](/power-local-llm/handy-review)",
          "[Local voice and audio tools compared](/power-local-llm/local-llm-voice-audio-compared): the comparison guide for this category.",
          "[Local LLM Software Directory](/directory): the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle","author":authorRef(),
      "headline": "WhisPaste Review: Local Dictation, Stats On by Default",
      "description": "WhisPaste review: local voice dictation for Windows, Mac and Linux. Free and paid builds, telemetry defaults, optional cloud engines and limits.",
      "url": "https://www.promptquorum.com/power-local-llm/whispaste-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "People who want to dictate into other applications with local speech recognition"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "WhisPaste"
        },
        {
          "@type": "Thing",
          "name": "Dictation"
        },
        {
          "@type": "Thing",
          "name": "Speech recognition"
        },
        {
          "@type": "Thing",
          "name": "Voice typing"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/whispaste-review"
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
          "name": "WhisPaste Review",
          "item": "https://www.promptquorum.com/power-local-llm/whispaste-review"
        }
      ]
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "WhisPaste: lokal diktieren, Statistik ist voreingestellt",
    "seoTitle": "WhisPaste: lokal diktieren, Statistik ist voreingestellt",
    "intro": "WhisPaste ist eine Diktier-App unter MIT-Lizenz: Sie drücken eine Tastenkombination, sprechen, und der Text wird in die gerade genutzte App eingefügt. Sie läuft unter Windows, auf Macs mit Apple Silicon und unter Linux. Geprüft wurde Version 1.5.8 (GitHub-Release vom 12. Dezember 2026); die neueste datierte Aktualisierung ist die Mac-App-Store-Version vom 13. Dezember 2026. Diese Rezension stützt sich auf whispaste.de, das GitHub-Projekt und den Store-Eintrag, gelesen am 25. Dezember 2026; PromptQuorum hat WhisPaste weder installiert noch getestet.",
    "metaDescription": "WhisPaste-Rezension: lokales Diktieren für Windows, Mac und Linux. Kostenlose und bezahlte Versionen, Telemetrie, optionale Cloud und Grenzen.",
    "twitterDescription": "WhisPaste-Rezension: lokales Diktieren für Windows, Mac und Linux. Kostenlose und bezahlte Versionen, Telemetrie, optionale Cloud und Grenzen.",
    "audience": "Menschen, die viel schreiben und mit Spracherkennung auf dem eigenen Rechner in jede App diktieren wollen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "WhisPaste Rezension",
    "targetKeywords": [
      "WhisPaste Rezension",
      "whispaste app",
      "lokale Diktier-App",
      "Offline Spracheingabe",
      "Whisper Parakeet Diktat"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Parakeet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**WhisPaste ist eine Diktier-App per Tastenkombination, die mit Whisper oder Parakeet auf Ihrem Rechner transkribiert und den Text einfügt.** **Nutzungsstatistik und Absturzberichte sind voreingestellt aktiv und lassen sich abschalten.**",
    "quickAnswerTop": {
      "de": {
        "question": "Sendet WhisPaste meine Aufnahmen irgendwohin?",
        "answer": "Laut Hersteller nicht mit einer lokalen Engine. Optionale Cloud-Engines erhalten den Ton, und Statistik sowie Absturzberichte ohne Ton und Text sind aktiv, bis Sie sie abschalten.",
        "bullets": [
          "Lokale Engines Whisper und NVIDIA Parakeet.",
          "Kostenlos über GitHub und Paketmanager; kostenpflichtig im Microsoft Store und Mac App Store.",
          "Statistik und Absturzberichte sind voreingestellt aktiv."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Bevor Sie WhisPaste installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist WhisPaste?",
        "anchor": "what-is-whispaste"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Was die App kann",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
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
        "label": "Weiterlesen",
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
            "text": "WhisPaste macht per Tastenkombination aus Sprache Text und fügt ihn dort ein, wo Sie gerade schreiben."
          },
          {
            "type": "plain-terms",
            "text": "Sie halten oder drücken die Tastenkombination, sprechen einen Satz, und kurz darauf steht der Text in Mail, Chat oder Dokument."
          }
        ],
        "items": [
          "Quellcode unter MIT, von der Silvio Lindstedt und Maik Gräfendorf GbR in Stendal.",
          "Läuft unter Windows ab 10, macOS ab 13 auf Apple Silicon und Ubuntu ab 26.04.",
          "Lokale Engines: Whisper (99 Sprachen) und Parakeet (rund 25).",
          "Cloud-Engines und ein kostenpflichtiges Cloud-Abo sind optional.",
          "Letzte gefundene Aktualisierung: 13. Dezember 2026, daher kein Veraltet-Hinweis."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Die Angaben auf dieser Seite stammen vom Hersteller. PromptQuorum hat keine Genauigkeits- oder Tempotests durchgeführt."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie WhisPaste installieren",
        "content": "**Prüfen Sie vor dem Diktieren die Datenschutzeinstellungen: Statistik und Absturzberichte sind aktiv, bis Sie sie abschalten.** Laut [Netzwerk-Dokument](https://github.com/whispaste/whispaste/blob/main/NETWORK.md) enthalten sie nie Ton oder Text, und vor dem Datenschutz-Schritt beim ersten Start wird nichts gesendet.",
        "items": [
          "Nicht auf den ersten Blick: Die Windows-Installer von GitHub sind nicht signiert, SmartScreen kann warnen, und Smart App Control kann sie blockieren.",
          "Grenze: Die Mac-Version braucht Apple Silicon, aktuelle Linux-Versionen brauchen Ubuntu 26.04 oder neuer.",
          "Vorsicht: Mit einer Cloud-Engine geht Ihr Ton an den Anbieter. Lesen Sie dessen Bedingungen, bevor Sie Vertrauliches diktieren.",
          "Alternativen: [Handy](/de/power-local-llm/handy-review) als kostenlose MIT-Diktier-App, [AudioBud](/de/power-local-llm/audiobud-review) als Windows-Ableger davon.",
          "Was diese Seite ergänzt: Preise je Bezugsweg und Netzwerkverhalten an einer Stelle."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat WhisPaste nicht installiert."
      },
      "overview": {
        "id": "what-is-whispaste",
        "title": "Was ist WhisPaste?",
        "content": [
          "**WhisPaste ist ein Diktierwerkzeug für den Desktop mit Verlauf des Gesagten.** Laut [offizieller Website](https://whispaste.de/) können Sie auch Audio- und Videodateien importieren, Notizen, Textbausteine und ein eigenes Wörterbuch pflegen und als TXT, Markdown, CSV, JSON oder DOCX exportieren.",
          "Ein optionaler Smart-Modus formuliert Text mit einem lokalen Modell auf macOS und Windows um (unter Linux experimentell) und ist standardmäßig aus. Er benötigt rund 3 GB für ein weiteres Modell."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**WhisPaste ist über GitHub und Paketmanager kostenlos und kostet in zwei App-Stores einmalig.**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "GitHub, Homebrew, Scoop, Snap",
            "So bekommen Sie es": "Kostenlos; laut Hersteller schaltet der Kauf im Store nichts frei ([Download](https://github.com/whispaste/whispaste/releases/latest))"
          },
          {
            "Option": "Mac App Store",
            "So bekommen Sie es": "Einmalig 2,99 € ([Eintrag](https://apps.apple.com/app/id6795319409))"
          },
          {
            "Option": "Microsoft Store",
            "So bekommen Sie es": "Einmalig kostenpflichtig; den Preis haben wir nicht ausgelesen ([Download](https://apps.microsoft.com/detail/9p22jvkrq2v0))"
          },
          {
            "Option": "Website",
            "So bekommen Sie es": "[Download-Seite](https://whispaste.de/download/)"
          },
          {
            "Option": "Datenschutzerklärung",
            "So bekommen Sie es": "[whispaste.de](https://whispaste.de/datenschutz/)"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[whispaste/whispaste](https://github.com/whispaste/whispaste), MIT"
          },
          {
            "Option": "Alle Versionen",
            "So bekommen Sie es": "[Releases-Seite](https://github.com/whispaste/whispaste/releases/latest)"
          }
        ],
        "note": "Das optionale Abo WhisPaste Cloud ist separat; auf der Startseite haben wir dafür keinen Preis gefunden."
      },
      "features": {
        "id": "key-features",
        "title": "Was die App kann",
        "content": [
          "**Die folgenden Funktionen stammen von der Website und von GitHub.**"
        ],
        "items": [
          "**Tastenkombination.** Strg+Umschalt+D (Umschalt+Befehl+D unter macOS), Gedrückthalten oder Umschalten, mit automatischem Einfügen.",
          "**Lokale Engines.** Whisper und NVIDIA Parakeet; eine Grafikkarte ist optional.",
          "**Optionale Cloud.** OpenAI oder Deepgram mit eigenem Schlüssel, ein eigener OpenAI-kompatibler Endpunkt wie LM Studio oder Ollama oder die kostenpflichtige WhisPaste Cloud.",
          "**Dateien.** Transkription importierter Audio- und Videodateien.",
          "**Automatisierung.** Eine lokale API, standardmäßig abgeschaltet."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Mit einer lokalen Engine bleibt der Ton laut Hersteller auf Ihrem Rechner.** Der Verlauf wird lokal gespeichert.",
          "Statistik geht an den eigenen Matomo-Server des Herstellers, Absturzberichte an Sentry in der EU, beides bis zum Abschalten; die Update-Prüfung ist ebenfalls voreingestellt. Das beschreiben die [Datenschutzerklärung](https://whispaste.de/datenschutz/) und das Netzwerk-Dokument. PromptQuorum hat den Datenverkehr nicht untersucht."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Handy](/de/power-local-llm/handy-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Kostenlose Diktier-App mit lokalen Whisper- oder Parakeet-Modellen"
          },
          {
            "App": "[AudioBud](/de/power-local-llm/audiobud-review)",
            "Plattformen": "Windows",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Diktier-App nur für Windows, ein Ableger von Handy"
          },
          {
            "App": "[Vibe](/de/power-local-llm/vibe-transcribe-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Transkribiert Audio- und Videodateien, statt in Apps zu diktieren"
          }
        ],
        "note": "Prüfen Sie vor der Wahl die Seite der jeweiligen App; PromptQuorum hat diese Apps nicht gegeneinander getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist WhisPaste kostenlos?",
            "a": "Die Versionen über GitHub, Homebrew, Scoop und Snap sind kostenlos. Im Microsoft Store und Mac App Store zahlt man einmalig, und das Cloud-Abo ist separat."
          },
          {
            "q": "Welche Rechner werden unterstützt?",
            "a": "Laut Hersteller Windows ab 10 (64 Bit), Macs mit Apple Silicon ab macOS 13 und x86_64-Linux ab Ubuntu 26.04."
          },
          {
            "q": "Wie viel Arbeitsspeicher braucht es?",
            "a": "Der Hersteller empfiehlt 8 GB RAM; eine Grafikkarte ist optional."
          },
          {
            "q": "Wie genau ist es?",
            "a": "Das hängt von Modell, Mikrofon und Sprache ab. PromptQuorum hat die Genauigkeit nicht getestet."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "WhisPaste passt zu Menschen, die per Tastenkombination auf dem eigenen Rechner diktieren wollen und Verlauf, Textbausteine und Dateiimport schätzen. Schalten Sie Statistik und Absturzberichte ab, wenn Sie sie nicht wünschen, und rechnen Sie mit unsignierten Windows-Dateien von GitHub. Genauigkeit und Tempo wurden hier nicht getestet."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[WhisPaste-Website](https://whispaste.de/): Funktionen, Engines, Download und Datenschutz, gelesen am 25. Dezember 2026.",
          "[WhisPaste auf GitHub](https://github.com/whispaste/whispaste): README, Netzwerk-Dokument, Lizenz und Releases, gelesen am 25. Dezember 2026.",
          "[Eintrag im Mac App Store](https://apps.apple.com/app/id6795319409): Preis und Versionsdatum, gelesen am 25. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Handy-Rezension](/de/power-local-llm/handy-review)",
          "[Lokale Sprach- und Audio-Tools im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared): der Vergleich für diese Kategorie.",
          "[Verzeichnis für lokale LLM-Software](/de/directory): der vollständige Katalog lokaler KI-Werkzeuge."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "WhisPaste : dictée locale, statistiques par défaut",
    "seoTitle": "WhisPaste : dictée locale, statistiques par défaut",
    "intro": "WhisPaste est une application de dictée sous licence MIT : vous appuyez sur un raccourci, parlez, et le texte est collé dans l’application utilisée. Elle fonctionne sous Windows, sur les Mac Apple Silicon et sous Linux. La version examinée est la 1.5.8 (version GitHub du 12 décembre 2026) ; la mise à jour datée la plus récente est la version du Mac App Store du 13 décembre 2026. Cet avis s’appuie sur whispaste.de, le projet GitHub et la fiche du magasin, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé WhisPaste.",
    "metaDescription": "Avis WhisPaste : dictée locale pour Windows, Mac et Linux. Versions gratuites et payantes, télémétrie par défaut, cloud facultatif et limites.",
    "twitterDescription": "Avis WhisPaste : dictée locale pour Windows, Mac et Linux. Versions gratuites et payantes, télémétrie par défaut, cloud facultatif et limites.",
    "audience": "Les personnes qui écrivent beaucoup et veulent dicter dans n’importe quelle application avec une reconnaissance sur leur ordinateur.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis WhisPaste",
    "targetKeywords": [
      "avis WhisPaste",
      "whispaste application",
      "application de dictée locale",
      "saisie vocale hors ligne",
      "dictée Whisper Parakeet"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Parakeet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**WhisPaste est une application de dictée par raccourci qui transcrit sur votre ordinateur avec Whisper ou Parakeet et colle le texte.** **Les statistiques d’usage et les rapports de plantage sont activés par défaut et peuvent être désactivés.**",
    "quickAnswerTop": {
      "fr": {
        "question": "WhisPaste envoie-t-il mes enregistrements quelque part ?",
        "answer": "Selon l’éditeur, pas avec un moteur local. Les moteurs cloud facultatifs reçoivent le son, et les statistiques et rapports de plantage, sans son ni texte, restent actifs tant que vous ne les coupez pas.",
        "bullets": [
          "Moteurs locaux Whisper et NVIDIA Parakeet.",
          "Gratuit via GitHub et les gestionnaires de paquets ; payant dans le Microsoft Store et le Mac App Store.",
          "Statistiques et rapports de plantage actifs par défaut."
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
        "label": "Avant d’installer WhisPaste",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que WhisPaste ?",
        "anchor": "what-is-whispaste"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Ce que fait l’application",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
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
            "text": "WhisPaste transforme la voix en texte par raccourci et le colle là où vous écrivez."
          },
          {
            "type": "plain-terms",
            "text": "Vous maintenez ou pressez le raccourci, dites une phrase, et le texte apparaît dans votre courriel, votre messagerie ou votre document."
          }
        ],
        "items": [
          "Code source sous MIT, de Silvio Lindstedt et Maik Gräfendorf GbR à Stendal, en Allemagne.",
          "Fonctionne sous Windows 10 ou plus récent, macOS 13 ou plus récent sur Apple Silicon et Ubuntu 26.04 ou plus récent.",
          "Moteurs locaux : Whisper (99 langues) et Parakeet (environ 25).",
          "Les moteurs cloud et un abonnement cloud payant sont facultatifs.",
          "Dernière mise à jour trouvée : 13 décembre 2026, donc aucun avertissement d’abandon."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Les affirmations de cette page viennent de l’éditeur. PromptQuorum n’a mené aucun test de précision ou de vitesse."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer WhisPaste",
        "content": "**Vérifiez les réglages de confidentialité avant de dicter : statistiques et rapports de plantage sont actifs tant que vous ne les coupez pas.** Les [notes réseau](https://github.com/whispaste/whispaste/blob/main/NETWORK.md) indiquent qu’ils ne contiennent ni son ni texte et que rien n’est envoyé avant l’étape de confidentialité du premier lancement.",
        "items": [
          "Peu mis en avant : les installateurs Windows de GitHub ne sont pas signés, SmartScreen peut avertir et Smart App Control peut les bloquer.",
          "Limite : la version Mac exige Apple Silicon et les versions Linux actuelles Ubuntu 26.04 ou plus récent.",
          "Prudence : avec un moteur cloud, votre voix part chez le fournisseur. Lisez ses conditions avant de dicter des données confidentielles.",
          "Alternatives : [Handy](/fr/power-local-llm/handy-review), dictée gratuite sous MIT, et [AudioBud](/fr/power-local-llm/audiobud-review), sa variante Windows.",
          "Ce que cette page ajoute : les prix par canal et le comportement réseau réunis."
        ],
        "note": "Consulté le 25 décembre 2026 ; PromptQuorum n’a pas installé WhisPaste."
      },
      "overview": {
        "id": "what-is-whispaste",
        "title": "Qu’est-ce que WhisPaste ?",
        "content": [
          "**WhisPaste est un outil de dictée de bureau avec historique.** D’après le [site officiel](https://whispaste.de/fr/), il importe aussi des fichiers audio et vidéo, gère notes, extraits et dictionnaire personnel, et exporte en TXT, Markdown, CSV, JSON ou DOCX.",
          "Un mode intelligent facultatif reformule le texte avec un modèle local sur macOS et Windows (expérimental sous Linux) ; il est désactivé par défaut et demande environ 3 Go pour un modèle supplémentaire."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**WhisPaste est gratuit via GitHub et les gestionnaires de paquets, et payant une fois dans deux magasins.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "GitHub, Homebrew, Scoop, Snap",
            "Comment l’obtenir": "Gratuit ; selon l’éditeur, l’achat en magasin ne débloque rien ([télécharger](https://github.com/whispaste/whispaste/releases/latest))"
          },
          {
            "Option": "Mac App Store",
            "Comment l’obtenir": "2,99 € en achat unique ([fiche](https://apps.apple.com/app/id6795319409))"
          },
          {
            "Option": "Microsoft Store",
            "Comment l’obtenir": "Achat unique payant ; nous n’avons pas relevé le prix ([télécharger](https://apps.microsoft.com/detail/9p22jvkrq2v0))"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[page de téléchargement](https://whispaste.de/fr/download/)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[whispaste.de](https://whispaste.de/fr/privacy/)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[whispaste/whispaste](https://github.com/whispaste/whispaste), MIT"
          },
          {
            "Option": "Toutes les versions",
            "Comment l’obtenir": "[page des versions](https://github.com/whispaste/whispaste/releases/latest)"
          }
        ],
        "note": "L’abonnement facultatif WhisPaste Cloud est distinct ; nous n’avons pas trouvé son prix sur la page d’accueil."
      },
      "features": {
        "id": "key-features",
        "title": "Ce que fait l’application",
        "content": [
          "**Les fonctions suivantes viennent du site et de GitHub.**"
        ],
        "items": [
          "**Raccourci.** Ctrl+Maj+D (Maj+Commande+D sur macOS), maintien ou bascule, avec collage automatique.",
          "**Moteurs locaux.** Whisper et NVIDIA Parakeet ; la carte graphique est facultative.",
          "**Cloud facultatif.** OpenAI ou Deepgram avec votre clé, votre point d’accès compatible OpenAI comme LM Studio ou Ollama, ou l’offre payante WhisPaste Cloud.",
          "**Fichiers.** Transcription de fichiers audio et vidéo importés.",
          "**Automatisation.** Une API locale désactivée par défaut."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Avec un moteur local, l’éditeur affirme que le son reste sur votre ordinateur.** L’historique est stocké localement.",
          "Les statistiques vont vers le serveur Matomo de l’éditeur et les rapports de plantage vers Sentry dans l’UE, tant que vous ne les désactivez pas ; la vérification de mise à jour est aussi active par défaut. La [politique de confidentialité](https://whispaste.de/fr/privacy/) et les notes réseau le décrivent. PromptQuorum n’a pas inspecté le trafic."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Handy](/fr/power-local-llm/handy-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Application de dictée gratuite avec modèles Whisper ou Parakeet locaux"
          },
          {
            "Application": "[AudioBud](/fr/power-local-llm/audiobud-review)",
            "Plateformes": "Windows",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Dictée réservée à Windows, dérivée de Handy"
          },
          {
            "Application": "[Vibe](/fr/power-local-llm/vibe-transcribe-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Transcrit des fichiers audio et vidéo au lieu de dicter dans des applications"
          }
        ],
        "note": "Vérifiez la page de chaque application avant de choisir ; PromptQuorum ne les a pas testées les unes contre les autres."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "WhisPaste est-il gratuit ?",
            "a": "Les versions GitHub, Homebrew, Scoop et Snap sont gratuites. Le Microsoft Store et le Mac App Store demandent un paiement unique, et l’abonnement cloud est distinct."
          },
          {
            "q": "Quels ordinateurs sont pris en charge ?",
            "a": "Selon l’éditeur : Windows 10 ou plus récent (64 bits), Mac Apple Silicon sous macOS 13 ou plus et Linux x86_64 sous Ubuntu 26.04 ou plus."
          },
          {
            "q": "Quelle mémoire faut-il ?",
            "a": "L’éditeur recommande 8 Go de RAM ; la carte graphique est facultative."
          },
          {
            "q": "Quelle est sa précision ?",
            "a": "Elle dépend du modèle, du micro et de la langue. PromptQuorum ne l’a pas testée."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "WhisPaste convient à qui veut dicter par raccourci sur son ordinateur, avec historique, extraits et import de fichiers. Désactivez statistiques et rapports de plantage si vous n’en voulez pas, et attendez-vous à des fichiers Windows non signés depuis GitHub. La précision et la vitesse n’ont pas été testées ici."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de WhisPaste](https://whispaste.de/fr/) : fonctions, moteurs, téléchargement et confidentialité, consulté le 25 décembre 2026.",
          "[WhisPaste sur GitHub](https://github.com/whispaste/whispaste) : README, notes réseau, licence et versions, consulté le 25 décembre 2026.",
          "[Fiche du Mac App Store](https://apps.apple.com/app/id6795319409) : prix et date de version, consulté le 25 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur Handy](/fr/power-local-llm/handy-review)",
          "[Outils vocaux et audio locaux comparés](/fr/power-local-llm/local-llm-voice-audio-compared) : le guide comparatif de cette catégorie.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) : le catalogue complet des outils d’IA locale."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "WhisPaste: dictado local, estadísticas activadas",
    "seoTitle": "WhisPaste: dictado local, estadísticas activadas",
    "intro": "WhisPaste es una app de dictado con licencia MIT: pulsas un atajo, hablas y el texto se pega en la app que estés usando. Funciona en Windows, en Mac con Apple Silicon y en Linux. La versión revisada es la 1.5.8 (versión de GitHub del 12 de diciembre de 2026); la actualización fechada más reciente es la del Mac App Store del 13 de diciembre de 2026. Esta reseña se basa en whispaste.de, el proyecto en GitHub y la ficha de la tienda, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado WhisPaste.",
    "metaDescription": "Reseña de WhisPaste: dictado local para Windows, Mac y Linux. Versiones gratis y de pago, telemetría por defecto, nube opcional y limitaciones.",
    "twitterDescription": "Reseña de WhisPaste: dictado local para Windows, Mac y Linux. Versiones gratis y de pago, telemetría por defecto, nube opcional y limitaciones.",
    "audience": "Quien escribe mucho y quiere dictar en cualquier app con reconocimiento de voz en su propio equipo.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña WhisPaste",
    "targetKeywords": [
      "reseña WhisPaste",
      "whispaste app",
      "app de dictado local",
      "escritura por voz sin conexión",
      "dictado Whisper Parakeet"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Parakeet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**WhisPaste es una app de dictado por atajo que transcribe en tu equipo con Whisper o Parakeet y pega el texto.** **Las estadísticas de uso y los informes de fallos vienen activados por defecto y se pueden desactivar.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿WhisPaste envía mis grabaciones a algún sitio?",
        "answer": "Según el desarrollador, no con un motor local. Los motores en la nube opcionales reciben el audio, y las estadísticas e informes de fallos, sin audio ni texto, siguen activos hasta que los desactives.",
        "bullets": [
          "Motores locales Whisper y NVIDIA Parakeet.",
          "Gratis desde GitHub y gestores de paquetes; de pago en Microsoft Store y Mac App Store.",
          "Estadísticas e informes de fallos activados por defecto."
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
        "label": "Antes de instalar WhisPaste",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es WhisPaste?",
        "anchor": "what-is-whispaste"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Qué hace",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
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
            "text": "WhisPaste convierte la voz en texto con un atajo y lo pega donde estés escribiendo."
          },
          {
            "type": "plain-terms",
            "text": "Mantienes o pulsas el atajo, dices una frase y poco después el texto aparece en tu correo, chat o documento."
          }
        ],
        "items": [
          "Código fuente con licencia MIT, de Silvio Lindstedt y Maik Gräfendorf GbR, en Stendal (Alemania).",
          "Funciona en Windows 10 o posterior, macOS 13 o posterior con Apple Silicon y Ubuntu 26.04 o posterior.",
          "Motores locales: Whisper (99 idiomas) y Parakeet (unos 25).",
          "Los motores en la nube y una suscripción de pago en la nube son opcionales.",
          "Última actualización encontrada: 13 de diciembre de 2026, así que no hay aviso de abandono."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Las afirmaciones de esta página son del desarrollador. PromptQuorum no hizo pruebas de precisión ni velocidad."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar WhisPaste",
        "content": "**Revisa los ajustes de privacidad antes de dictar: las estadísticas y los informes de fallos están activos hasta que los desactives.** Las [notas de red](https://github.com/whispaste/whispaste/blob/main/NETWORK.md) dicen que no incluyen audio ni texto y que no se envía nada antes del paso de privacidad del primer arranque.",
        "items": [
          "Poco destacado: los instaladores de Windows de GitHub no están firmados, SmartScreen puede avisar y Smart App Control puede bloquearlos.",
          "Límite: la versión de Mac requiere Apple Silicon y las versiones actuales de Linux, Ubuntu 26.04 o posterior.",
          "Precaución: con un motor en la nube, tu audio va a ese proveedor. Lee sus condiciones antes de dictar datos confidenciales.",
          "Alternativas: [Handy](/es/power-local-llm/handy-review), dictado gratuito con MIT, y [AudioBud](/es/power-local-llm/audiobud-review), su variante para Windows.",
          "Qué aporta esta página: precios por canal y comportamiento de red en un solo sitio."
        ],
        "note": "Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado WhisPaste."
      },
      "overview": {
        "id": "what-is-whispaste",
        "title": "¿Qué es WhisPaste?",
        "content": [
          "**WhisPaste es una herramienta de dictado de escritorio con historial de lo dicho.** Según el [sitio oficial](https://whispaste.de/es/), también importa archivos de audio y vídeo, guarda notas, fragmentos y un diccionario personal, y exporta a TXT, Markdown, CSV, JSON o DOCX.",
          "Un modo inteligente opcional reescribe el texto con un modelo local en macOS y Windows (experimental en Linux); está desactivado por defecto y necesita unos 3 GB para un modelo extra."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**WhisPaste es gratis desde GitHub y gestores de paquetes y se paga una vez en dos tiendas.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "GitHub, Homebrew, Scoop, Snap",
            "Cómo obtenerlo": "Gratis; según el desarrollador, comprarlo en la tienda no desbloquea nada ([descargar](https://github.com/whispaste/whispaste/releases/latest))"
          },
          {
            "Opción": "Mac App Store",
            "Cómo obtenerlo": "2,99 € en pago único ([ficha](https://apps.apple.com/app/id6795319409)); los precios en tu país pueden variar según impuestos locales"
          },
          {
            "Opción": "Microsoft Store",
            "Cómo obtenerlo": "Pago único; no consultamos el precio ([descargar](https://apps.microsoft.com/detail/9p22jvkrq2v0))"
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
        "note": "La suscripción opcional WhisPaste Cloud es aparte; no encontramos su precio en la página principal."
      },
      "features": {
        "id": "key-features",
        "title": "Qué hace",
        "content": [
          "**Las funciones siguientes provienen del sitio y de GitHub.**"
        ],
        "items": [
          "**Atajo.** Ctrl+Mayús+D (Mayús+Comando+D en macOS), mantener o alternar, con pegado automático.",
          "**Motores locales.** Whisper y NVIDIA Parakeet; la tarjeta gráfica es opcional.",
          "**Nube opcional.** OpenAI o Deepgram con tu clave, tu propio punto compatible con OpenAI como LM Studio u Ollama, o el servicio de pago WhisPaste Cloud.",
          "**Archivos.** Transcribe audio y vídeo importados.",
          "**Automatización.** Una API local desactivada por defecto."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Con un motor local, el desarrollador afirma que el audio se queda en tu equipo.** El historial se guarda localmente.",
          "Las estadísticas van a un servidor Matomo propio y los informes de fallos a Sentry en la UE, hasta que los desactives; la búsqueda de actualizaciones también está activada. La [política de privacidad](https://whispaste.de/es/privacy/) y las notas de red lo describen. PromptQuorum no inspeccionó el tráfico."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[Handy](/es/power-local-llm/handy-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "App de dictado gratuita con modelos locales Whisper o Parakeet"
          },
          {
            "App": "[AudioBud](/es/power-local-llm/audiobud-review)",
            "Plataformas": "Windows",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Dictado solo para Windows, derivado de Handy"
          },
          {
            "App": "[Vibe](/es/power-local-llm/vibe-transcribe-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Transcribe archivos de audio y vídeo en lugar de dictar en apps"
          }
        ],
        "note": "Revisa la página de cada app antes de elegir; PromptQuorum no las ha probado entre sí."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿WhisPaste es gratis?",
            "a": "Las versiones de GitHub, Homebrew, Scoop y Snap son gratuitas. En Microsoft Store y Mac App Store se paga una vez, y la suscripción en la nube es aparte."
          },
          {
            "q": "¿Qué equipos admite?",
            "a": "Según el desarrollador: Windows 10 o posterior (64 bits), Mac con Apple Silicon y macOS 13 o posterior, y Linux x86_64 con Ubuntu 26.04 o posterior."
          },
          {
            "q": "¿Cuánta memoria necesita?",
            "a": "El desarrollador recomienda 8 GB de RAM; la tarjeta gráfica es opcional."
          },
          {
            "q": "¿Qué precisión tiene?",
            "a": "Depende del modelo, el micrófono y el idioma. PromptQuorum no la probó."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "WhisPaste encaja con quien quiera dictar con un atajo en su equipo y valore el historial, los fragmentos y la importación de archivos. Desactiva estadísticas e informes de fallos si no los quieres y cuenta con archivos de Windows sin firma desde GitHub. La precisión y la velocidad no se probaron aquí."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio de WhisPaste](https://whispaste.de/es/): funciones, motores, descarga y privacidad, leído el 25 de diciembre de 2026.",
          "[WhisPaste en GitHub](https://github.com/whispaste/whispaste): README, notas de red, licencia y versiones, leído el 25 de diciembre de 2026.",
          "[Ficha del Mac App Store](https://apps.apple.com/app/id6795319409): precio y fecha de versión, leído el 25 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Handy](/es/power-local-llm/handy-review)",
          "[Comparativa de herramientas locales de voz y audio](/es/power-local-llm/local-llm-voice-audio-compared): la guía comparativa de esta categoría.",
          "[Directorio de software LLM local](/es/directory): el catálogo completo de herramientas de IA local."
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "WhisPaste: ditado local, estatísticas ligadas por padrão",
    "seoTitle": "WhisPaste: ditado local, estatísticas ligadas por padrão",
    "intro": "O WhisPaste é um app de ditado com licença MIT: você pressiona um atalho, fala e o texto é colado no app em uso. Funciona no Windows, em Macs com Apple Silicon e no Linux. A versão analisada é a 1.5.8 (release do GitHub de 12 de dezembro de 2026); a atualização datada mais recente é a da Mac App Store de 13 de dezembro de 2026. Esta análise se baseia em whispaste.de, no projeto no GitHub e na página da loja, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o WhisPaste.",
    "metaDescription": "Análise do WhisPaste: ditado local para Windows, Mac e Linux. Versões grátis e pagas, telemetria por padrão, nuvem opcional e suas limitações.",
    "twitterDescription": "Análise do WhisPaste: ditado local para Windows, Mac e Linux. Versões grátis e pagas, telemetria por padrão, nuvem opcional e suas limitações.",
    "audience": "Quem escreve muito e quer ditar em qualquer app com reconhecimento de voz no próprio computador.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise WhisPaste",
    "targetKeywords": [
      "análise WhisPaste",
      "whispaste app",
      "app de ditado local",
      "digitação por voz offline",
      "ditado Whisper Parakeet"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Parakeet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**O WhisPaste é um app de ditado por atalho que transcreve no seu computador com Whisper ou Parakeet e cola o texto.** **Estatísticas de uso e relatórios de falha vêm ligados por padrão e podem ser desligados.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O WhisPaste envia minhas gravações para algum lugar?",
        "answer": "Segundo o desenvolvedor, não com um motor local. Motores na nuvem opcionais recebem o áudio, e estatísticas e relatórios de falha, sem áudio nem texto, ficam ativos até você desligá-los.",
        "bullets": [
          "Motores locais Whisper e NVIDIA Parakeet.",
          "Grátis pelo GitHub e gerenciadores de pacotes; pago na Microsoft Store e na Mac App Store.",
          "Estatísticas e relatórios de falha ligados por padrão."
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
        "label": "Antes de instalar o WhisPaste",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o WhisPaste?",
        "anchor": "what-is-whispaste"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "O que ele faz",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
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
            "text": "O WhisPaste transforma fala em texto com um atalho e o cola onde você está escrevendo."
          },
          {
            "type": "plain-terms",
            "text": "Você segura ou pressiona o atalho, diz uma frase e logo o texto aparece no e-mail, no chat ou no documento."
          }
        ],
        "items": [
          "Código-fonte sob MIT, de Silvio Lindstedt e Maik Gräfendorf GbR, em Stendal (Alemanha).",
          "Roda no Windows 10 ou superior, no macOS 13 ou superior com Apple Silicon e no Ubuntu 26.04 ou superior.",
          "Motores locais: Whisper (99 idiomas) e Parakeet (cerca de 25).",
          "Motores na nuvem e uma assinatura paga na nuvem são opcionais.",
          "Última atualização encontrada: 13 de dezembro de 2026, portanto sem alerta de abandono."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "As afirmações desta página vêm do desenvolvedor. A PromptQuorum não fez testes de precisão ou velocidade."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o WhisPaste",
        "content": "**Confira as configurações de privacidade antes de ditar: estatísticas e relatórios de falha ficam ativos até você desligá-los.** As [notas de rede](https://github.com/whispaste/whispaste/blob/main/NETWORK.md) dizem que não incluem áudio nem texto e que nada é enviado antes da etapa de privacidade da primeira execução.",
        "items": [
          "Pouco destacado: os instaladores do Windows no GitHub não são assinados, o SmartScreen pode avisar e o Smart App Control pode bloqueá-los.",
          "Limite: a versão para Mac exige Apple Silicon e as versões atuais para Linux, Ubuntu 26.04 ou superior.",
          "Cuidado: com um motor na nuvem, seu áudio vai para o provedor. Leia os termos antes de ditar dados confidenciais.",
          "Alternativas: [Handy](/pt/power-local-llm/handy-review), ditado grátis sob MIT, e [AudioBud](/pt/power-local-llm/audiobud-review), sua variante para Windows.",
          "O que esta página acrescenta: preços por canal e comportamento de rede em um só lugar."
        ],
        "note": "Lido em 25 de dezembro de 2026; a PromptQuorum não instalou o WhisPaste."
      },
      "overview": {
        "id": "what-is-whispaste",
        "title": "O que é o WhisPaste?",
        "content": [
          "**O WhisPaste é uma ferramenta de ditado de desktop com histórico do que foi dito.** Segundo o [site oficial](https://whispaste.de/pt/), ele também importa arquivos de áudio e vídeo, guarda notas, trechos e um dicionário pessoal e exporta em TXT, Markdown, CSV, JSON ou DOCX.",
          "Um modo inteligente opcional reescreve o texto com um modelo local no macOS e no Windows (experimental no Linux); vem desligado e precisa de cerca de 3 GB para um modelo extra."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O WhisPaste é grátis pelo GitHub e por gerenciadores de pacotes e pago uma única vez em duas lojas.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "GitHub, Homebrew, Scoop, Snap",
            "Como obter": "Grátis; segundo o desenvolvedor, comprar na loja não libera nada ([baixar](https://github.com/whispaste/whispaste/releases/latest))"
          },
          {
            "Opção": "Mac App Store",
            "Como obter": "R$ 19,90 em pagamento único ([página](https://apps.apple.com/app/id6795319409))"
          },
          {
            "Opção": "Microsoft Store",
            "Como obter": "Pagamento único; não consultamos o preço ([baixar](https://apps.microsoft.com/detail/9p22jvkrq2v0))"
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
        "note": "A assinatura opcional WhisPaste Cloud é separada; não encontramos o preço na página inicial."
      },
      "features": {
        "id": "key-features",
        "title": "O que ele faz",
        "content": [
          "**Os recursos a seguir vêm do site e do GitHub.**"
        ],
        "items": [
          "**Atalho.** Ctrl+Shift+D (Shift+Command+D no macOS), segurar ou alternar, com colagem automática.",
          "**Motores locais.** Whisper e NVIDIA Parakeet; placa de vídeo é opcional.",
          "**Nuvem opcional.** OpenAI ou Deepgram com sua chave, um endpoint compatível com OpenAI como LM Studio ou Ollama, ou o pago WhisPaste Cloud.",
          "**Arquivos.** Transcreve áudio e vídeo importados.",
          "**Automação.** Uma API local desligada por padrão."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Com um motor local, o desenvolvedor afirma que o áudio fica no seu computador.** O histórico é salvo localmente.",
          "As estatísticas vão para um servidor Matomo próprio e os relatórios de falha para o Sentry na UE, até você desligá-los; a verificação de atualização também vem ligada. A [política de privacidade](https://whispaste.de/pt/privacy/) e as notas de rede descrevem isso. A PromptQuorum não inspecionou o tráfego."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[Handy](/pt/power-local-llm/handy-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "App de ditado grátis com modelos locais Whisper ou Parakeet"
          },
          {
            "App": "[AudioBud](/pt/power-local-llm/audiobud-review)",
            "Plataformas": "Windows",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Ditado só para Windows, derivado do Handy"
          },
          {
            "App": "[Vibe](/pt/power-local-llm/vibe-transcribe-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Transcreve arquivos de áudio e vídeo em vez de ditar em apps"
          }
        ],
        "note": "Confira a página de cada app antes de escolher; a PromptQuorum não testou esses apps entre si."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O WhisPaste é grátis?",
            "a": "As versões do GitHub, Homebrew, Scoop e Snap são gratuitas. Na Microsoft Store e na Mac App Store paga-se uma vez, e a assinatura na nuvem é separada."
          },
          {
            "q": "Quais computadores são compatíveis?",
            "a": "Segundo o desenvolvedor: Windows 10 ou superior (64 bits), Macs com Apple Silicon e macOS 13 ou superior e Linux x86_64 com Ubuntu 26.04 ou superior."
          },
          {
            "q": "De quanta memória precisa?",
            "a": "O desenvolvedor recomenda 8 GB de RAM; placa de vídeo é opcional."
          },
          {
            "q": "Qual é a precisão?",
            "a": "Depende do modelo, do microfone e do idioma. A PromptQuorum não testou."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O WhisPaste serve para quem quer ditar por atalho no próprio computador e valoriza histórico, trechos e importação de arquivos. Desligue estatísticas e relatórios de falha se não quiser enviá-los e conte com arquivos do Windows sem assinatura no GitHub. Precisão e velocidade não foram testadas aqui."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do WhisPaste](https://whispaste.de/pt/): recursos, motores, download e privacidade, lido em 25 de dezembro de 2026.",
          "[WhisPaste no GitHub](https://github.com/whispaste/whispaste): README, notas de rede, licença e releases, lido em 25 de dezembro de 2026.",
          "[Página na Mac App Store](https://apps.apple.com/app/id6795319409): preço e data da versão, lido em 25 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Handy](/pt/power-local-llm/handy-review)",
          "[Comparativo de ferramentas locais de voz e áudio](/pt/power-local-llm/local-llm-voice-audio-compared): o guia comparativo desta categoria.",
          "[Diretório de software LLM local](/pt/directory): o catálogo completo de ferramentas de IA local."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "WhisPasteレビュー：ローカル音声入力、統計は既定オン",
    "seoTitle": "WhisPasteレビュー：ローカル音声入力、統計は既定オン",
    "intro": "WhisPasteは、ショートカットを押して話すと、使用中のアプリに文章が貼り付けられる、MITライセンスの音声入力アプリです。Windows、Apple SiliconのMac、Linuxで動きます。確認したバージョンは1.5.8（GitHubで2026年12月12日公開）で、日付のある最新の更新はMac App Store版の2026年12月13日です。本レビューはwhispaste.de、GitHub、ストアの掲載内容を2026年12月25日に読んだ情報に基づきます。PromptQuorumはWhisPasteをインストールもテストもしていません。",
    "metaDescription": "WhisPasteレビュー：Windows、Mac、Linux対応のローカル音声入力アプリ。無料版と有料版、既定で有効な統計送信、任意のクラウド機能と制限を整理します。",
    "twitterDescription": "WhisPasteレビュー：Windows、Mac、Linux対応のローカル音声入力アプリ。無料版と有料版、既定で有効な統計送信、任意のクラウド機能と制限を整理します。",
    "audience": "文章をよく書き、手元のパソコンの音声認識でどのアプリにも入力したい人向け。",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "WhisPaste レビュー",
    "targetKeywords": [
      "WhisPaste レビュー",
      "whispaste アプリ",
      "ローカル 音声入力",
      "オフライン 音声入力",
      "Whisper Parakeet 音声入力"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Parakeet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**WhisPasteは、WhisperかParakeetを使ってパソコン内で文字起こしし、貼り付ける、ショートカット式の音声入力アプリです。** **利用統計とクラッシュ報告は初期設定でオンで、オフにできます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "WhisPasteは録音をどこかに送りますか。",
        "answer": "開発者によると、ローカルエンジンでは送りません。任意のクラウドエンジンには音声が送られ、統計とクラッシュ報告（音声と文章は含まない）はオフにするまで有効です。",
        "bullets": [
          "ローカルのWhisperとNVIDIA Parakeet。",
          "GitHubやパッケージ管理では無料、Microsoft StoreとMac App Storeでは有料。",
          "統計とクラッシュ報告は初期設定でオン。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "すぐわかる回答",
        "anchor": "quick-answer"
      },
      {
        "label": "WhisPasteをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "WhisPasteとは",
        "anchor": "what-is-whispaste"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "主な機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "競合と代替ツール",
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
            "text": "WhisPasteはショートカットで音声を文章にし、入力中の場所に貼り付けます。"
          },
          {
            "type": "plain-terms",
            "text": "ショートカットを押して一文を話すと、少し後にメールやチャット、文書に文章が入ります。"
          }
        ],
        "items": [
          "ソースコードはMIT。ドイツ・シュテンダールのSilvio Lindstedt und Maik Gräfendorf GbRが開発。",
          "Windows 10以降、Apple SiliconのmacOS 13以降、Ubuntu 26.04以降で動作。",
          "ローカルエンジン：Whisper（99言語）とParakeet（約25言語）。",
          "クラウドエンジンと有料のクラウド契約は任意。",
          "確認できた最新更新は2026年12月13日のため、更新停止の警告はありません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本ページの内容は開発者の説明です。PromptQuorumは精度や速度のテストをしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "WhisPasteをインストールする前に",
        "content": "**音声入力の前にプライバシー設定を確認してください。統計とクラッシュ報告は、オフにするまで有効です。** [通信の説明](https://github.com/whispaste/whispaste/blob/main/NETWORK.md)では、音声や文章は含まれず、初回起動のプライバシー画面より前には何も送らないとしています。",
        "items": [
          "目立たない点：GitHubのWindows用インストーラーは未署名で、SmartScreenが警告したり、スマートアプリコントロールが止めたりすることがあります。",
          "制限：Mac版はApple Siliconが必要で、現行のLinux版はUbuntu 26.04以降が必要です。",
          "注意：クラウドエンジンでは音声が事業者に送られます。機密内容を話す前に規約を確認してください。",
          "代替：無料のMITライセンス音声入力なら[Handy](/ja/power-local-llm/handy-review)、そのWindows向け派生なら[AudioBud](/ja/power-local-llm/audiobud-review)。",
          "本ページの追加情報：入手経路ごとの価格と通信の挙動をまとめています。"
        ],
        "note": "2026年12月25日に確認。PromptQuorumはWhisPasteをインストールしていません。"
      },
      "overview": {
        "id": "what-is-whispaste",
        "title": "WhisPasteとは",
        "content": [
          "**WhisPasteは、話した内容の履歴を残せるデスクトップ用の音声入力ツールです。** [公式サイト](https://whispaste.de/en/)によると、音声・動画ファイルの読み込み、メモ、定型文、個人辞書にも対応し、TXT、Markdown、CSV、JSON、DOCXで書き出せます。",
          "任意のスマートモードはローカルモデルで文章を整えます（macOSとWindows、Linuxは実験的）。初期設定はオフで、追加モデルに約3 GBが必要です。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**GitHubやパッケージ管理では無料で、2つのアプリストアでは買い切りです。**"
        ],
        "columns": [
          "項目",
          "入手先・内容"
        ],
        "rows": [
          {
            "項目": "GitHub、Homebrew、Scoop、Snap",
            "入手先・内容": "無料。開発者によると、ストアで購入しても機能は増えません ([ダウンロード](https://github.com/whispaste/whispaste/releases/latest))"
          },
          {
            "項目": "Mac App Store",
            "入手先・内容": "¥500の買い切り（[掲載ページ](https://apps.apple.com/app/id6795319409)）"
          },
          {
            "項目": "Microsoft Store",
            "入手先・内容": "買い切りの有料版。価格は確認していません ([ダウンロード](https://apps.microsoft.com/detail/9p22jvkrq2v0))"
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
        "note": "任意のWhisPaste Cloud（定期契約）は別料金で、トップページでは価格を確認できませんでした。"
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "content": [
          "**以下は公式サイトとGitHubに記載の機能です。**"
        ],
        "items": [
          "**ショートカット。** Ctrl+Shift+D（macOSはShift+Command+D）。押し続けるか切り替え式で、自動で貼り付けます。",
          "**ローカルエンジン。** WhisperとNVIDIA Parakeet。GPUは任意です。",
          "**任意のクラウド。** 自分のキーでOpenAIやDeepgram、LM StudioやOllamaなどのOpenAI互換の接続先、または有料のWhisPaste Cloud。",
          "**ファイル。** 読み込んだ音声・動画の文字起こし。",
          "**自動化。** 初期設定で無効のローカルAPI。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**ローカルエンジンなら音声はパソコン内にとどまると開発者は説明しています。** 履歴はローカルに保存されます。",
          "統計は開発者自身のMatomoサーバーへ、クラッシュ報告はEUのSentryへ送られ、いずれもオフにするまで有効です。更新確認も初期設定で有効です。詳しくは[プライバシーポリシー](https://whispaste.de/en/privacy/)と通信の説明にあります。PromptQuorumは通信を調べていません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応OS",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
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
        "note": "選ぶ前に各アプリの公式ページをご確認ください。PromptQuorumはこれらのアプリを比較テストしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "WhisPasteは無料ですか。",
            "a": "GitHub、Homebrew、Scoop、Snap版は無料です。Microsoft StoreとMac App Storeは買い切りで、クラウド契約は別です。"
          },
          {
            "q": "対応するパソコンは何ですか。",
            "a": "開発者によると、Windows 10以降（64ビット）、macOS 13以降のApple Silicon Mac、Ubuntu 26.04以降のx86_64 Linuxです。"
          },
          {
            "q": "必要なメモリはどのくらいですか。",
            "a": "開発者は8 GBのRAMを推奨しています。GPUは任意です。"
          },
          {
            "q": "精度はどのくらいですか。",
            "a": "モデル、マイク、言語で変わります。PromptQuorumは精度を測定していません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "WhisPasteは、手元のパソコンでショートカット音声入力をしたく、履歴や定型文、ファイル読み込みも使いたい人に向きます。不要なら統計とクラッシュ報告をオフにし、GitHubのWindows用ファイルが未署名である点を見込んでください。精度と速度は本ページでは検証していません。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[WhisPaste公式サイト](https://whispaste.de/en/)：機能、エンジン、ダウンロード、プライバシー（2026年12月25日確認）。",
          "[GitHubのWhisPaste](https://github.com/whispaste/whispaste)：README、通信の説明、ライセンス、リリース（2026年12月25日確認）。",
          "[Mac App Storeの掲載ページ](https://apps.apple.com/app/id6795319409)：価格と版の日付（2026年12月25日確認）。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Handyレビュー](/ja/power-local-llm/handy-review)",
          "[ローカル音声・オーディオツール比較](/ja/power-local-llm/local-llm-voice-audio-compared)：このカテゴリの比較ガイドです。",
          "[ローカルLLMソフトウェア一覧](/ja/directory)：ローカルAIツールの総合カタログです。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "WhisPaste 评测：本地语音输入，统计默认开启",
    "seoTitle": "WhisPaste 评测：本地语音输入，统计默认开启",
    "intro": "WhisPaste 是一款 MIT 许可的语音输入应用：按下快捷键说话，文字就粘贴到正在使用的应用中。支持 Windows、Apple Silicon Mac 和 Linux。本次查看的版本是 1.5.8（GitHub 2026年12月12日发布），最新的有日期更新是 Mac App Store 版本（2026年12月13日）。本评测依据 whispaste.de、GitHub 项目和应用商店页面（2026年12月25日读取）撰写，PromptQuorum 未安装或测试过 WhisPaste。",
    "metaDescription": "WhisPaste 评测：支持 Windows、Mac、Linux 的本地语音输入应用。梳理免费版与付费版、默认开启的统计上报、可选云端引擎以及使用限制。",
    "twitterDescription": "WhisPaste 评测：支持 Windows、Mac、Linux 的本地语音输入应用。梳理免费版与付费版、默认开启的统计上报、可选云端引擎以及使用限制。",
    "audience": "经常打字、想用本机语音识别在任意应用里口述的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "WhisPaste 评测",
    "targetKeywords": [
      "WhisPaste 评测",
      "whispaste 应用",
      "本地语音输入",
      "离线语音打字",
      "Whisper Parakeet 听写"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Parakeet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**WhisPaste 是一款快捷键语音输入应用，用 Whisper 或 Parakeet 在本机转写并粘贴文字。** **使用统计和崩溃报告默认开启，可以关闭。**",
    "quickAnswerTop": {
      "zh": {
        "question": "WhisPaste 会把我的录音发到别处吗？",
        "answer": "开发者称使用本地引擎时不会。可选云端引擎会收到音频；不含音频和文字的统计与崩溃报告在你关闭前一直启用。",
        "bullets": [
          "本地 Whisper 与 NVIDIA Parakeet 引擎。",
          "GitHub 和包管理器免费，Microsoft Store 与 Mac App Store 收费。",
          "统计和崩溃报告默认开启。"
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
        "label": "安装 WhisPaste 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "WhisPaste 是什么？",
        "anchor": "what-is-whispaste"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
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
        "label": "来源",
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
            "text": "WhisPaste 用快捷键把语音变成文字，并粘贴到你正在输入的位置。"
          },
          {
            "type": "plain-terms",
            "text": "按住或按下快捷键说一句话，稍后文字就出现在邮件、聊天或文档里。"
          }
        ],
        "items": [
          "源代码采用 MIT 许可，由德国 Stendal 的 Silvio Lindstedt und Maik Gräfendorf GbR 开发。",
          "支持 Windows 10 及以上、Apple Silicon 上的 macOS 13 及以上、Ubuntu 26.04 及以上。",
          "本地引擎：Whisper（99 种语言）和 Parakeet（约 25 种）。",
          "云端引擎和付费云订阅均为可选。",
          "查到的最新更新为2026年12月13日，因此无停更警告。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本页说法来自开发者。PromptQuorum 未做任何准确率或速度测试。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 WhisPaste 之前",
        "content": "**开始口述前请检查隐私设置：统计和崩溃报告在你关闭前一直开启。** [网络说明](https://github.com/whispaste/whispaste/blob/main/NETWORK.md)称其中不含音频和文字，首次启动的隐私步骤之前不发送任何内容。",
        "items": [
          "容易忽略：GitHub 上的 Windows 安装包未做代码签名，SmartScreen 可能警告，智能应用控制可能拦截。",
          "限制：Mac 版需要 Apple Silicon，当前 Linux 版需要 Ubuntu 26.04 或更新版本。",
          "注意：使用云端引擎时音频会发给服务商。口述机密内容前请阅读其条款。",
          "替代方案：免费 MIT 语音输入可选 [Handy](/zh/power-local-llm/handy-review)，其 Windows 分支是 [AudioBud](/zh/power-local-llm/audiobud-review)。",
          "本页补充：把各渠道价格和联网行为放在一处。"
        ],
        "note": "2026年12月25日读取；PromptQuorum 未安装 WhisPaste。"
      },
      "overview": {
        "id": "what-is-whispaste",
        "title": "WhisPaste 是什么？",
        "content": [
          "**WhisPaste 是带口述历史记录的桌面语音输入工具。** [官网](https://whispaste.de/zh/)称还可导入音视频文件，管理笔记、常用片段和个人词典，并导出 TXT、Markdown、CSV、JSON 或 DOCX。",
          "可选的智能模式用本地模型改写文字（macOS 和 Windows，Linux 为实验性），默认关闭，额外模型约需 3 GB。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**WhisPaste 经 GitHub 和包管理器免费提供，在两个应用商店为一次性付费。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "GitHub、Homebrew、Scoop、Snap",
            "获取方式": "免费；开发者称在商店购买不会解锁任何功能 ([下载](https://github.com/whispaste/whispaste/releases/latest))"
          },
          {
            "项目": "Mac App Store",
            "获取方式": "一次性 $2.99（美区，[页面](https://apps.apple.com/app/id6795319409)）"
          },
          {
            "项目": "Microsoft Store",
            "获取方式": "一次性付费；我们未读取价格 ([下载](https://apps.microsoft.com/detail/9p22jvkrq2v0))"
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
        "note": "可选的 WhisPaste Cloud 订阅另行收费；首页上未找到价格。"
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": [
          "**以下功能来自官网和 GitHub。**"
        ],
        "items": [
          "**快捷键。** Ctrl+Shift+D（macOS 为 Shift+Command+D），按住说话或开关模式，自动粘贴。",
          "**本地引擎。** Whisper 与 NVIDIA Parakeet；独立显卡可选。",
          "**可选云端。** 使用自己的密钥接入 OpenAI 或 Deepgram，自建 OpenAI 兼容端点（如 LM Studio、Ollama），或付费的 WhisPaste Cloud。",
          "**文件。** 转写导入的音视频。",
          "**自动化。** 默认关闭的本地 API。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**开发者称使用本地引擎时音频留在本机。** 历史记录保存在本地。",
          "统计发送到开发者自己的 Matomo 服务器，崩溃报告发到欧盟区 Sentry，关闭前均启用；检查更新也默认开启。详见[隐私政策](https://whispaste.de/zh/privacy/)和网络说明。PromptQuorum 未检查网络流量。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "支持平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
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
        "note": "选择前请查看各应用的官方页面；PromptQuorum 未对这些应用做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "WhisPaste 免费吗？",
            "a": "GitHub、Homebrew、Scoop、Snap 版本免费。Microsoft Store 和 Mac App Store 为一次性付费，云订阅另计。"
          },
          {
            "q": "支持哪些电脑？",
            "a": "开发者称支持 Windows 10 及以上（64 位）、macOS 13 及以上的 Apple Silicon Mac、Ubuntu 26.04 及以上的 x86_64 Linux。"
          },
          {
            "q": "需要多少内存？",
            "a": "开发者建议 8 GB 内存，独立显卡可选。"
          },
          {
            "q": "准确率如何？",
            "a": "取决于模型、麦克风和语言。PromptQuorum 未测试。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "想在本机用快捷键口述，并需要历史记录、常用片段和文件导入的用户适合 WhisPaste。不想上报就关闭统计和崩溃报告，并留意 GitHub 上的 Windows 文件未签名。本页没有测试准确率和速度。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[WhisPaste 官网](https://whispaste.de/zh/)：功能、引擎、下载与隐私，2026年12月25日读取。",
          "[GitHub 上的 WhisPaste](https://github.com/whispaste/whispaste)：README、网络说明、许可证与版本，2026年12月25日读取。",
          "[Mac App Store 页面](https://apps.apple.com/app/id6795319409)：价格与版本日期，2026年12月25日读取。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Handy 评测](/zh/power-local-llm/handy-review)",
          "[本地语音与音频工具对比](/zh/power-local-llm/local-llm-voice-audio-compared)：本类别的对比指南。",
          "[本地 LLM 软件目录](/zh/directory)：本地 AI 工具完整目录。"
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "مراجعة WhisPaste: إملاء محلي وإحصاءات مفعّلة افتراضيًا",
    "seoTitle": "مراجعة WhisPaste: إملاء محلي وإحصاءات مفعّلة افتراضيًا",
    "intro": "WhisPaste تطبيق إملاء بترخيص MIT: تضغط اختصارًا وتتكلم فيُلصق النص في التطبيق الذي تستخدمه. يعمل على Windows وأجهزة Mac بمعالج Apple Silicon وLinux. الإصدار الذي راجعناه 1.5.8 (إصدار GitHub في 12 ديسمبر 2026)، وأحدث تحديث مؤرخ هو إصدار Mac App Store في 13 ديسمبر 2026. تعتمد المراجعة على whispaste.de ومشروع GitHub وصفحة المتجر التي قُرئت في 25 ديسمبر 2026، ولم تثبّت PromptQuorum التطبيق ولم تختبره.",
    "metaDescription": "مراجعة WhisPaste: إملاء صوتي محلي لأنظمة Windows وMac وLinux، مع النسخ المجانية والمدفوعة والإحصاءات الافتراضية والقيود.",
    "twitterDescription": "مراجعة WhisPaste: إملاء صوتي محلي لأنظمة Windows وMac وLinux، مع النسخ المجانية والمدفوعة والإحصاءات الافتراضية والقيود.",
    "audience": "من يكتب كثيرًا ويريد الإملاء في أي تطبيق بتعرّف على الكلام على حاسوبه.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة WhisPaste",
    "targetKeywords": [
      "مراجعة WhisPaste",
      "تطبيق whispaste",
      "تطبيق إملاء محلي",
      "الكتابة بالصوت دون إنترنت",
      "إملاء Whisper Parakeet"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Parakeet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**WhisPaste تطبيق إملاء باختصار لوحة المفاتيح يفرّغ الكلام على حاسوبك بنموذج Whisper أو Parakeet ويلصق النص.** **إحصاءات الاستخدام وتقارير الأعطال مفعّلة افتراضيًا ويمكن إيقافها.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يرسل WhisPaste تسجيلاتي إلى أي مكان؟",
        "answer": "بحسب المطوّر لا مع المحرك المحلي. تستلم المحركات السحابية الاختيارية الصوت، وتبقى الإحصاءات وتقارير الأعطال (دون صوت أو نص) مفعّلة حتى توقفها.",
        "bullets": [
          "محركا Whisper وNVIDIA Parakeet محليان.",
          "مجاني عبر GitHub ومديري الحزم، ومدفوع في Microsoft Store وMac App Store.",
          "الإحصاءات وتقارير الأعطال مفعّلة افتراضيًا."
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
        "label": "قبل تثبيت WhisPaste",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو WhisPaste؟",
        "anchor": "what-is-whispaste"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "key-features"
      },
      {
        "label": "تدفّق البيانات والخصوصية",
        "anchor": "privacy"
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
            "text": "يحوّل WhisPaste الكلام إلى نص باختصار ويلصقه حيث تكتب."
          },
          {
            "type": "plain-terms",
            "text": "تضغط الاختصار وتقول جملة فيظهر النص بعد لحظة في بريدك أو محادثتك أو مستندك."
          }
        ],
        "items": [
          "الشيفرة بترخيص MIT، من Silvio Lindstedt und Maik Gräfendorf GbR في Stendal بألمانيا.",
          "يعمل على Windows 10 فأحدث وmacOS 13 فأحدث بمعالج Apple Silicon وUbuntu 26.04 فأحدث.",
          "المحركات المحلية: Whisper (99 لغة) وParakeet (نحو 25).",
          "المحركات السحابية والاشتراك السحابي المدفوع اختياريان.",
          "آخر تحديث وجدناه في 13 ديسمبر 2026، لذا لا ينطبق تحذير توقف المشروع."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "ما ورد هنا هو كلام المطوّر، ولم تجرِ PromptQuorum أي اختبار للدقة أو السرعة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت WhisPaste",
        "content": "**راجع إعدادات الخصوصية قبل الإملاء: الإحصاءات وتقارير الأعطال مفعّلة حتى توقفها.** تقول [ملاحظات الشبكة](https://github.com/whispaste/whispaste/blob/main/NETWORK.md) إنها لا تتضمن صوتًا ولا نصًا ولا يُرسل شيء قبل خطوة الخصوصية عند أول تشغيل.",
        "items": [
          "غير بارز: مثبّتات Windows على GitHub غير موقّعة، فقد يحذّر SmartScreen وقد يحظرها Smart App Control.",
          "قيد: يتطلب إصدار Mac معالج Apple Silicon، وتتطلب إصدارات Linux الحالية Ubuntu 26.04 فأحدث.",
          "تنبيه: مع المحرك السحابي يذهب صوتك إلى المزوّد. اقرأ شروطه قبل إملاء بيانات سرية.",
          "البدائل: [Handy](/ar/power-local-llm/handy-review) إملاء مجاني بترخيص MIT، و[AudioBud](/ar/power-local-llm/audiobud-review) نسخته الخاصة بـ Windows.",
          "ما تضيفه الصفحة: الأسعار حسب قناة الحصول وسلوك الشبكة في مكان واحد."
        ],
        "note": "قُرئ في 25 ديسمبر 2026، ولم تثبّت PromptQuorum تطبيق WhisPaste."
      },
      "overview": {
        "id": "what-is-whispaste",
        "title": "ما هو WhisPaste؟",
        "content": [
          "**WhisPaste أداة إملاء مكتبية تحفظ سجل ما قلته.** وبحسب [الموقع الرسمي](https://whispaste.de/en/) تستورد أيضًا ملفات الصوت والفيديو وتدير الملاحظات والمقتطفات وقاموسًا شخصيًا وتصدّر بصيغ TXT وMarkdown وCSV وJSON وDOCX.",
          "يعيد وضع ذكي اختياري صياغة النص بنموذج محلي على macOS وWindows (تجريبي على Linux)، وهو متوقف افتراضيًا ويحتاج نحو 3 غيغابايت لنموذج إضافي."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**WhisPaste مجاني عبر GitHub ومديري الحزم، ومدفوع مرة واحدة في متجرين.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "GitHub وHomebrew وScoop وSnap",
            "طريقة الحصول": "مجاني، ويقول المطوّر إن الشراء من المتجر لا يفتح أي ميزة ([تنزيل](https://github.com/whispaste/whispaste/releases/latest))"
          },
          {
            "الخيار": "Mac App Store",
            "طريقة الحصول": "2.99 دولار دفعة واحدة (سعر المتجر الأمريكي، [الصفحة](https://apps.apple.com/app/id6795319409))"
          },
          {
            "الخيار": "Microsoft Store",
            "طريقة الحصول": "دفعة واحدة، ولم نقرأ السعر ([تنزيل](https://apps.microsoft.com/detail/9p22jvkrq2v0))"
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
        "note": "اشتراك WhisPaste Cloud الاختياري منفصل، ولم نجد سعره في الصفحة الرئيسية."
      },
      "features": {
        "id": "key-features",
        "title": "ماذا يفعل",
        "content": [
          "**الميزات التالية مأخوذة من الموقع وGitHub.**"
        ],
        "items": [
          "**الاختصار.** Ctrl+Shift+D (وShift+Command+D على macOS)، بالضغط المستمر أو التبديل، مع لصق تلقائي.",
          "**المحركات المحلية.** Whisper وNVIDIA Parakeet، وبطاقة الرسوميات اختيارية.",
          "**السحابة الاختيارية.** OpenAI أو Deepgram بمفتاحك، أو نقطة متوافقة مع OpenAI مثل LM Studio أو Ollama، أو WhisPaste Cloud المدفوعة.",
          "**الملفات.** تفريغ ملفات الصوت والفيديو المستوردة.",
          "**الأتمتة.** واجهة محلية متوقفة افتراضيًا."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفّق البيانات والخصوصية",
        "content": [
          "**مع المحرك المحلي يقول المطوّر إن الصوت يبقى على حاسوبك.** ويُحفظ السجل محليًا.",
          "تُرسل الإحصاءات إلى خادم Matomo الخاص بالمطوّر وتقارير الأعطال إلى Sentry في الاتحاد الأوروبي حتى توقفها، كما أن التحقق من التحديثات مفعّل افتراضيًا. تشرح ذلك [سياسة الخصوصية](https://whispaste.de/en/privacy/) وملاحظات الشبكة. ولم تفحص PromptQuorum حركة البيانات."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        "rows": [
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
        "note": "راجع صفحة كل تطبيق قبل الاختيار؛ لم تختبر PromptQuorum هذه التطبيقات مقارنةً ببعضها."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل WhisPaste مجاني؟",
            "a": "نسخ GitHub وHomebrew وScoop وSnap مجانية. وفي Microsoft Store وMac App Store تدفع مرة واحدة، والاشتراك السحابي منفصل."
          },
          {
            "q": "ما الحواسيب المدعومة؟",
            "a": "بحسب المطوّر: Windows 10 فأحدث (64 بت)، وMac بمعالج Apple Silicon بنظام macOS 13 فأحدث، وLinux x86_64 بنظام Ubuntu 26.04 فأحدث."
          },
          {
            "q": "كم يحتاج من الذاكرة؟",
            "a": "يوصي المطوّر بذاكرة 8 غيغابايت، وبطاقة الرسوميات اختيارية."
          },
          {
            "q": "ما مدى دقته؟",
            "a": "يعتمد ذلك على النموذج والميكروفون واللغة، ولم تختبره PromptQuorum."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب WhisPaste من يريد الإملاء باختصار على حاسوبه مع سجل ومقتطفات واستيراد ملفات. أوقف الإحصاءات وتقارير الأعطال إن لم ترغب بها، وتوقّع ملفات Windows غير موقّعة من GitHub. ولم تُختبر الدقة والسرعة هنا."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع WhisPaste](https://whispaste.de/en/): الميزات والمحركات والتنزيل والخصوصية، قُرئ في 25 ديسمبر 2026.",
          "[WhisPaste على GitHub](https://github.com/whispaste/whispaste): README وملاحظات الشبكة والترخيص والإصدارات، قُرئ في 25 ديسمبر 2026.",
          "[صفحة Mac App Store](https://apps.apple.com/app/id6795319409): السعر وتاريخ الإصدار، قُرئ في 25 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Handy](/ar/power-local-llm/handy-review)",
          "[مقارنة أدوات الصوت المحلية](/ar/power-local-llm/local-llm-voice-audio-compared): دليل المقارنة لهذه الفئة.",
          "[دليل برامج LLM المحلية](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "WhisPaste 리뷰: 로컬 음성 입력, 통계는 기본 켜짐",
    "seoTitle": "WhisPaste 리뷰: 로컬 음성 입력, 통계는 기본 켜짐",
    "intro": "WhisPaste는 단축키를 누르고 말하면 사용 중인 앱에 글이 붙여지는 MIT 라이선스 음성 입력 앱입니다. Windows, Apple Silicon Mac, Linux에서 실행됩니다. 확인한 버전은 1.5.8(GitHub 릴리스 2026년 12월 12일)이며, 날짜가 있는 가장 최근 업데이트는 2026년 12월 13일 Mac App Store 버전입니다. 이 리뷰는 2026년 12월 25일에 읽은 whispaste.de, GitHub 프로젝트, 스토어 정보를 바탕으로 하며 PromptQuorum은 WhisPaste를 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "WhisPaste 리뷰: Windows, Mac, Linux용 로컬 음성 입력 앱. 무료판과 유료판, 기본으로 켜진 통계 전송, 선택형 클라우드 기능과 제한을 정리합니다.",
    "twitterDescription": "WhisPaste 리뷰: Windows, Mac, Linux용 로컬 음성 입력 앱. 무료판과 유료판, 기본으로 켜진 통계 전송, 선택형 클라우드 기능과 제한을 정리합니다.",
    "audience": "글을 많이 쓰고 내 컴퓨터의 음성 인식으로 어느 앱에든 받아쓰게 하려는 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "WhisPaste 리뷰",
    "targetKeywords": [
      "WhisPaste 리뷰",
      "whispaste 앱",
      "로컬 음성 입력",
      "오프라인 음성 타이핑",
      "Whisper Parakeet 받아쓰기"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Parakeet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**WhisPaste는 Whisper나 Parakeet으로 내 컴퓨터에서 받아쓰고 글을 붙여 넣는 단축키 음성 입력 앱입니다.** **사용 통계와 충돌 보고는 기본으로 켜져 있으며 끌 수 있습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "WhisPaste는 내 녹음을 어딘가로 보냅니까?",
        "answer": "개발자에 따르면 로컬 엔진에서는 보내지 않습니다. 선택형 클라우드 엔진은 음성을 받고, 음성과 글이 없는 통계와 충돌 보고는 끄기 전까지 켜져 있습니다.",
        "bullets": [
          "로컬 Whisper와 NVIDIA Parakeet 엔진.",
          "GitHub와 패키지 관리자는 무료, Microsoft Store와 Mac App Store는 유료.",
          "통계와 충돌 보고는 기본으로 켜짐."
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
        "label": "WhisPaste 설치 전 확인 사항",
        "anchor": "before-you-install"
      },
      {
        "label": "WhisPaste란 무엇입니까?",
        "anchor": "what-is-whispaste"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "주요 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "경쟁 도구와 대안",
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
            "text": "WhisPaste는 단축키로 음성을 글로 바꿔 지금 입력 중인 곳에 붙여 넣습니다."
          },
          {
            "type": "plain-terms",
            "text": "단축키를 누르고 한 문장을 말하면 잠시 후 메일, 채팅, 문서에 글이 나타납니다."
          }
        ],
        "items": [
          "소스 코드는 MIT이며 독일 Stendal의 Silvio Lindstedt und Maik Gräfendorf GbR이 만듭니다.",
          "Windows 10 이상, Apple Silicon의 macOS 13 이상, Ubuntu 26.04 이상에서 실행됩니다.",
          "로컬 엔진은 Whisper(99개 언어)와 Parakeet(약 25개)입니다.",
          "클라우드 엔진과 유료 클라우드 구독은 선택 사항입니다.",
          "확인한 최신 업데이트는 2026년 12월 13일이므로 방치 경고는 없습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 페이지의 내용은 개발자의 설명입니다. PromptQuorum은 정확도나 속도 테스트를 하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "WhisPaste 설치 전 확인 사항",
        "content": "**받아쓰기 전에 개인정보 설정을 확인하십시오. 통계와 충돌 보고는 끄기 전까지 켜져 있습니다.** [네트워크 안내](https://github.com/whispaste/whispaste/blob/main/NETWORK.md)에 따르면 음성과 글은 포함되지 않으며 첫 실행의 개인정보 단계 전에는 아무것도 보내지 않습니다.",
        "items": [
          "눈에 잘 띄지 않는 점: GitHub의 Windows 설치 파일은 코드 서명이 없어 SmartScreen이 경고할 수 있고 스마트 앱 컨트롤이 차단할 수 있습니다.",
          "제한: Mac 버전은 Apple Silicon이 필요하고 현재 Linux 버전은 Ubuntu 26.04 이상이 필요합니다.",
          "주의: 클라우드 엔진을 쓰면 음성이 해당 업체로 갑니다. 기밀 내용을 말하기 전에 약관을 확인하십시오.",
          "대안: 무료 MIT 음성 입력은 [Handy](/ko/power-local-llm/handy-review), Windows용 파생판은 [AudioBud](/ko/power-local-llm/audiobud-review).",
          "이 페이지가 더하는 내용: 경로별 가격과 네트워크 동작을 한곳에 정리했습니다."
        ],
        "note": "2026년 12월 25일 확인. PromptQuorum은 WhisPaste를 설치하지 않았습니다."
      },
      "overview": {
        "id": "what-is-whispaste",
        "title": "WhisPaste란 무엇입니까?",
        "content": [
          "**WhisPaste는 말한 내용의 기록이 남는 데스크톱 음성 입력 도구입니다.** [공식 웹사이트](https://whispaste.de/en/)에 따르면 음성·영상 파일 가져오기, 메모, 상용구, 개인 사전도 지원하며 TXT, Markdown, CSV, JSON, DOCX로 내보냅니다.",
          "선택형 스마트 모드는 로컬 모델로 글을 다듬습니다(macOS와 Windows, Linux는 실험적). 기본으로 꺼져 있고 추가 모델에 약 3 GB가 필요합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "content": [
          "**WhisPaste는 GitHub와 패키지 관리자에서는 무료이고 두 앱 스토어에서는 한 번 결제합니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "GitHub, Homebrew, Scoop, Snap",
            "받는 방법": "무료. 개발자는 스토어에서 사도 추가로 열리는 기능이 없다고 밝힘 ([다운로드](https://github.com/whispaste/whispaste/releases/latest))"
          },
          {
            "항목": "Mac App Store",
            "받는 방법": "₩4,400 일회 결제([스토어 페이지](https://apps.apple.com/app/id6795319409))"
          },
          {
            "항목": "Microsoft Store",
            "받는 방법": "일회 유료 결제. 가격은 확인하지 않았습니다 ([다운로드](https://apps.microsoft.com/detail/9p22jvkrq2v0))"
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
        "note": "선택형 WhisPaste Cloud 구독은 별도이며 첫 화면에서는 가격을 찾지 못했습니다."
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "content": [
          "**다음 기능은 웹사이트와 GitHub에서 확인한 것입니다.**"
        ],
        "items": [
          "**단축키.** Ctrl+Shift+D(macOS는 Shift+Command+D), 누르고 말하기 또는 전환 방식이며 자동으로 붙여 넣습니다.",
          "**로컬 엔진.** Whisper와 NVIDIA Parakeet. 그래픽 카드는 선택 사항입니다.",
          "**선택형 클라우드.** 자신의 키로 OpenAI나 Deepgram, LM Studio나 Ollama 같은 OpenAI 호환 엔드포인트 또는 유료 WhisPaste Cloud.",
          "**파일.** 가져온 음성·영상 받아쓰기.",
          "**자동화.** 기본으로 꺼진 로컬 API."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**개발자는 로컬 엔진을 쓰면 음성이 컴퓨터에 남는다고 설명합니다.** 기록은 로컬에 저장됩니다.",
          "통계는 개발자의 Matomo 서버로, 충돌 보고는 EU의 Sentry로 전송되며 끄기 전까지 켜져 있고 업데이트 확인도 기본으로 켜져 있습니다. 자세한 내용은 [개인정보 처리방침](https://whispaste.de/en/privacy/)과 네트워크 안내에 있습니다. PromptQuorum은 트래픽을 확인하지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "앱",
          "지원 플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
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
        "note": "선택하기 전에 각 앱의 공식 페이지를 확인하시기 바랍니다. PromptQuorum은 이 앱들을 서로 비교 테스트하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "WhisPaste는 무료입니까?",
            "a": "GitHub, Homebrew, Scoop, Snap 버전은 무료입니다. Microsoft Store와 Mac App Store는 한 번 결제하며 클라우드 구독은 별도입니다."
          },
          {
            "q": "어떤 컴퓨터를 지원합니까?",
            "a": "개발자에 따르면 Windows 10 이상(64비트), macOS 13 이상의 Apple Silicon Mac, Ubuntu 26.04 이상의 x86_64 Linux입니다."
          },
          {
            "q": "메모리는 얼마나 필요합니까?",
            "a": "개발자는 8 GB RAM을 권장하며 그래픽 카드는 선택 사항입니다."
          },
          {
            "q": "정확도는 어느 정도입니까?",
            "a": "모델, 마이크, 언어에 따라 다릅니다. PromptQuorum은 테스트하지 않았습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "WhisPaste는 내 컴퓨터에서 단축키로 받아쓰고 기록, 상용구, 파일 가져오기를 원하는 분께 적합합니다. 원치 않으면 통계와 충돌 보고를 끄고, GitHub의 Windows 파일에는 서명이 없다는 점을 감안하십시오. 정확도와 속도는 여기서 테스트하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[WhisPaste 웹사이트](https://whispaste.de/en/): 기능, 엔진, 다운로드, 개인정보, 2026년 12월 25일 확인.",
          "[GitHub의 WhisPaste](https://github.com/whispaste/whispaste): README, 네트워크 안내, 라이선스, 릴리스, 2026년 12월 25일 확인.",
          "[Mac App Store 페이지](https://apps.apple.com/app/id6795319409): 가격과 버전 날짜, 2026년 12월 25일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Handy 리뷰](/ko/power-local-llm/handy-review)",
          "[로컬 음성·오디오 도구 비교](/ko/power-local-llm/local-llm-voice-audio-compared): 이 분야의 비교 가이드입니다.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  }
}
