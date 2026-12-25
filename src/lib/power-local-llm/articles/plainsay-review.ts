// Plainsay Review (conrader/plainsay) — slug plainsay-review
// Sources read 2026-12-25, no hands-on testing: plainsay.app (home, privacy, terms; robots.txt allows all), github.com/conrader/plainsay (README, COMPATIBILITY.md,
// release v0.2.41 of 2026-12-11, commits to 2026-12-12). Maker DMT sp. z o.o., Poland (privacy policy + terms). Only US-dollar price is the vendor-billed Cloud plan,
// so de/fr/es/ja/pt/ko carry the canonical fallback note. No founder badge, no pictures.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://plainsay.app",
    "nugget": {
      "angle": "the 16 MB figure covers the app only",
      "fact": "The 16 MB DMG holds the app only; the default Parakeet Ultra speech model is a separate 632.2 MB download, and the optional Cohere Transcribe 2.0 Full model is 4.26 GB.",
      "sourceUrl": "https://github.com/conrader/plainsay#install",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Plainsay Review: 16 MB App, 632 MB Model Download",
    "seoTitle": "Plainsay Review: 16 MB App, 632 MB Model Download",
    "intro": "[Plainsay](https://plainsay.app) is a dictation app for Apple-silicon Macs with a free Local mode; its Mac client is MIT-licensed, and it is made by DMT sp. z o.o. in Poland. You hold a key, speak, and the text appears at your cursor; speech recognition can run on the Mac itself. This review is based on the website, README, privacy policy and terms, read on 25 December 2026; PromptQuorum has not installed or tested Plainsay.",
    "metaDescription": "Plainsay review: free Mac dictation with local Parakeet, Cohere or Whisper models. The 16 MB app needs a separate 632 MB model. Setup, privacy and limits.",
    "twitterDescription": "Plainsay review: a free Mac dictation app whose 16 MB download needs a separate 632 MB speech model. Permissions, privacy and limits.",
    "audience": "Mac owners comparing local dictation apps who want the real download size, the permissions and what leaves the machine.",
    "readTime": "6 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "plainsay review",
    "targetKeywords": [
      "plainsay review",
      "plainsay mac dictation",
      "plainsay parakeet",
      "plainsay vs superwhisper",
      "free wispr flow alternative mac",
      "offline dictation mac apple silicon",
      "plainsay privacy"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Apple silicon",
      "MacBook"
    ],
    "leadAnswerBlock": "**Plainsay is a Mac dictation app that turns speech into text at your cursor, with speech recognition that can run entirely on your Mac.** **The 16 MB download holds the app only: the default Parakeet Ultra speech model is a separate 632.2 MB download, and the optional Cohere Transcribe 2.0 Full model is 4.26 GB.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Plainsay work without internet?",
        "answer": "According to the maker, yes in Local mode: recognition works offline after the one-time model download, with no account. The network is still used for that download and for update checks, which you can switch off.",
        "bullets": [
          "Needs macOS 14 or newer on an Apple-silicon Mac.",
          "Free Local mode; optional Cloud plan for US$4 a month.",
          "Dictation only: there is no audio file import."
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
        "label": "Before You Install Plainsay",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Plainsay?",
        "anchor": "what-is-plainsay"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features in the Project’s Documentation",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Permissions",
        "anchor": "privacy"
      },
      {
        "label": "What We Could Not Verify",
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
            "text": "Plainsay is a Mac app with a free Local mode that dictates into any text field using speech models that run on the Mac."
          },
          {
            "type": "plain-terms",
            "text": "You download a small app, then a speech model, hold a key to talk, and the text is pasted where your cursor is."
          }
        ],
        "items": [
          "Maintenance: version 0.2.41 was released on 11 December 2026 and the last code fix was committed on 12 December 2026, so no stale-project warning applies.",
          "License: the Mac client is MIT-licensed; Plainsay Cloud is a separate hosted service that is not open source.",
          "Price: Local mode is free; the optional Cloud plan costs US$4 a month, VAT included, per the website.",
          "Maker: DMT sp. z o.o., registered in Poland."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the website, README, privacy policy and terms, read on 25 December 2026. PromptQuorum has not installed, run or benchmarked Plainsay; speed and accuracy figures are the maker’s."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Plainsay",
        "content": "**The 16 MB figure covers the app only, so budget for the model and for three system permissions.**",
        "items": [
          "Per the [README](https://github.com/conrader/plainsay#install), the DMG is about 16 MB and the recommended multilingual models are separate one-time downloads of about 475 to 632 MB; English-only options start at about 150 MB.",
          "Setup asks for Microphone, Accessibility and Input Monitoring permissions; the [README](https://github.com/conrader/plainsay#first-dictation) says Input Monitoring only detects your shortcut and never records what you type.",
          "Local mode still uses the network for the model download and a default update check to `api.plainsay.app`, which can be turned off; hosted Polishing, Cloud and your own speech providers send audio or text off the Mac, per the [README](https://github.com/conrader/plainsay#what-leaves-your-mac).",
          "Broader AI rewrites and selected-text Voice Edit need your own provider such as Gemini, Anthropic, OpenAI or OpenRouter; a Cloud subscription alone does not enable them, says the [website](https://plainsay.app).",
          "Text is inserted by pasting through the clipboard, and the [website](https://plainsay.app) notes that some fields do not support reliable insertion."
        ],
        "note": "Read on 25 December 2026; none of this was tested by PromptQuorum."
      },
      "overview": {
        "id": "what-is-plainsay",
        "title": "What Is Plainsay?",
        "content": [
          "**Plainsay is a menu-bar dictation app for macOS: hold a key, speak, release, and the text is pasted at your cursor or left on the clipboard.** The [website](https://plainsay.app) calls the Local tier free, with unlimited local dictation and no account.",
          "It offers on-device speech models (Parakeet Ultra by default, optional Cohere Transcribe 2.0, or Whisper), optional Polishing that cleans up fillers and punctuation, and a paid Cloud tier for hosted transcription. The maker is DMT sp. z o.o., registered in Poland, according to its [privacy policy](https://plainsay.app/privacy/)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Plainsay is a free download for Apple-silicon Macs; the README and the latest release list no Windows, Linux, iOS or Android build.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Mac download",
            "How to get it": "[Notarized DMG](https://api.plainsay.app/releases/Plainsay-latest.dmg), about 16 MB, macOS 14 or newer"
          },
          {
            "Option": "Homebrew",
            "How to get it": "`brew install --cask conrader/plainsay/plainsay`"
          },
          {
            "Option": "Price",
            "How to get it": "Local: free. Cloud: US$4 a month, VAT included"
          },
          {
            "Option": "Website",
            "How to get it": "[plainsay.app](https://plainsay.app)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[plainsay.app/privacy](https://plainsay.app/privacy/)"
          },
          {
            "Option": "Terms",
            "How to get it": "[plainsay.app/terms](https://plainsay.app/terms/)"
          },
          {
            "Option": "Source code",
            "How to get it": "[conrader/plainsay](https://github.com/conrader/plainsay), MIT (Mac client)"
          }
        ],
        "note": "Version 0.2.41, released on 11 December 2026 and last changed in code on 12 December 2026. Cloud includes 900 transcription minutes per rolling 30 days, per the website."
      },
      "features": {
        "id": "key-features",
        "title": "Features in the Project’s Documentation",
        "content": [
          "**Each point comes from the website or the README; none was tested.**"
        ],
        "items": [
          "**Dictation.** Hold-to-talk or tap-to-start with a key you choose; text is inserted at the cursor, or stays on the clipboard if an app will not accept it.",
          "**Local speech models.** Parakeet Ultra by default for 25 European languages, optional Cohere Transcribe 2.0, or Whisper for wider language coverage.",
          "**Polishing.** Optional clean-up of fillers and punctuation, run on a compatible local endpoint, your own provider or Cloud.",
          "**Voice Edit.** Say “change Tuesday to Thursday” to correct the last dictation; simple replace and undo run locally, broader rewrites use your own provider.",
          "**History and vocabulary.** Transcripts stay on the Mac for 30 days by default (7 to 365 days selectable), and a custom vocabulary covers names and terms."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Permissions",
        "content": [
          "**In Local mode, with Polishing off or running on your Mac, audio and transcript text stay on the Mac, according to the README.** The [privacy policy](https://plainsay.app/privacy/) says Cloud sends audio to a Plainsay-operated node or to the speech provider deAPI, and that Cloud Polishing forwards text through OpenRouter to a Google Gemini endpoint.",
          "The same policy says the Cloud database stores account, subscription and usage records but not audio or transcript text, that usage statistics are off by default, and that the optional Voice Filter is best effort, so hosted speech modes may receive unfiltered audio."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker’s statements. PromptQuorum did not inspect the app’s network traffic."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Accuracy and speed.** The benchmark on the website and in the repository used 150 clips on one Apple M4; PromptQuorum ran no tests.",
          "**Offline behavior.** The README says it has not checked whether the speech libraries make network calls while transcribing, beyond Plainsay’s own code.",
          "**Intel Macs.** The website and README require Apple silicon, yet the README also recommends Whisper Large v3 Turbo “on Intel”, so Intel support is unclear.",
          "**Dictation languages.** The website lists no supported dictation languages beyond a Polish benchmark; the README names 25 European languages for Parakeet Ultra and 14 for the Cohere models.",
          "**Field compatibility.** The [compatibility notes](https://github.com/conrader/plainsay/blob/main/COMPATIBILITY.md) come from one MacBook Air and may not match your Mac or apps."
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
            "App": "[VoiceInk](/power-local-llm/voiceink-review)",
            "Platforms": "Mac",
            "Price / license": "Paid, one-time / GPL-3.0 source",
            "Key difference": "Local Whisper and Parakeet models, source available, compiled app under a paid license"
          },
          {
            "App": "[Superwhisper](/power-local-llm/superwhisper-review)",
            "Platforms": "Mac, Windows, Linux, iPhone, Android",
            "Price / license": "Freemium / proprietary",
            "Key difference": "On-device models plus optional cloud models, on more platforms"
          },
          {
            "App": "[MacWhisper](/power-local-llm/macwhisper-review)",
            "Platforms": "Mac, iPhone",
            "Price / license": "Freemium / proprietary",
            "Key difference": "Transcribes audio files, which Plainsay’s README says it does not"
          }
        ],
        "note": "Check current price and license on each app’s own page; none was tested against Plainsay."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can Plainsay transcribe audio files?",
            "a": "No. The README says it only dictates and has no file import, and it points to MacWhisper for recordings."
          },
          {
            "q": "Does Plainsay run on Windows?",
            "a": "Only a Mac build is listed in the README and in the latest release. The repository has a separate windows folder, but no Windows download is offered."
          },
          {
            "q": "Do I need the Cloud plan?",
            "a": "No. Local mode is free with no account; Cloud adds hosted transcription, auto-translate and email formatting, per the website."
          },
          {
            "q": "How do I contact the maker?",
            "a": "The website lists [hi@plainsay.app](mailto:hi@plainsay.app)."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Plainsay is worth a look if you own an Apple-silicon Mac and want dictation with a free Local mode that can run on the device, with an open-source client and a clear table of what leaves the Mac. Plan for the separate model download, three system permissions and the fact that AI rewrites need your own provider. PromptQuorum has not tested its accuracy or speed."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Plainsay website](https://plainsay.app) — product description, price and requirements, read 25 December 2026.",
          "[README](https://github.com/conrader/plainsay) — install, data flow and benchmarks, read 25 December 2026.",
          "[Privacy policy](https://plainsay.app/privacy/) — controller, recipients and retention, read 25 December 2026.",
          "[Terms](https://plainsay.app/terms/) — provider details and Cloud allowance, read 25 December 2026.",
          "[Release 0.2.41](https://github.com/conrader/plainsay/releases/tag/v0.2.41) — release date and files, read 25 December 2026.",
          "[Commit history](https://github.com/conrader/plainsay/commits/main) — last code change, read 25 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[VoiceInk Review](/power-local-llm/voiceink-review) — a Mac dictation app with local models and a one-time price.",
          "[Superwhisper Review](/power-local-llm/superwhisper-review) — dictation with on-device and cloud models on several platforms.",
          "[MacWhisper Review](/power-local-llm/macwhisper-review) — local transcription of audio files.",
          "[Local LLM Software Directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Plainsay Review: 16 MB App, 632 MB Model Download",
      "description": "Plainsay review: free Mac dictation with local Parakeet, Cohere or Whisper models. The 16 MB app needs a separate 632 MB model. Setup, privacy and limits.",
      "url": "https://www.promptquorum.com/power-local-llm/plainsay-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Plainsay"
        },
        {
          "@type": "Thing",
          "name": "Local AI"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/plainsay-review"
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
          "name": "Plainsay Review",
          "item": "https://www.promptquorum.com/power-local-llm/plainsay-review"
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
    "title": "Plainsay: 16-MB-App, Sprachmodell mit 632 MB kommt extra",
    "seoTitle": "Plainsay: 16-MB-App, Sprachmodell mit 632 MB kommt extra",
    "intro": "[Plainsay](https://plainsay.app) ist eine Diktier-App für Macs mit Apple Silicon mit kostenlosem Lokal-Modus; ihr Mac-Client steht unter MIT-Lizenz, Hersteller ist die DMT sp. z o.o. in Polen. Sie halten eine Taste, sprechen, und der Text erscheint am Cursor; die Spracherkennung kann direkt auf dem Mac laufen. Diese Übersicht stützt sich auf Website, README, Datenschutzerklärung und Nutzungsbedingungen, gelesen am 25. Dezember 2026; PromptQuorum hat Plainsay weder installiert noch getestet.",
    "metaDescription": "Plainsay im Überblick: kostenloses Mac-Diktat mit lokalen Parakeet-, Cohere- oder Whisper-Modellen. 16-MB-App plus 632-MB-Modell. Setup und Grenzen.",
    "twitterDescription": "Plainsay: eine kostenlose Diktier-App für den Mac, deren 16-MB-Download ein separates 632-MB-Sprachmodell braucht. Rechte, Datenschutz, Grenzen.",
    "audience": "Mac-Nutzer, die lokale Diktier-Apps vergleichen und die tatsächliche Downloadgröße, die Berechtigungen und den Datenabfluss kennen wollen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "plainsay review deutsch",
    "targetKeywords": [
      "plainsay deutsch",
      "plainsay review",
      "plainsay mac diktieren",
      "plainsay vs superwhisper",
      "kostenlose wispr flow alternative mac",
      "offline diktieren mac apple silicon",
      "plainsay datenschutz"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Apple silicon",
      "MacBook"
    ],
    "leadAnswerBlock": "**Plainsay ist eine Diktier-App für den Mac, die Sprache am Cursor in Text verwandelt; die Spracherkennung kann vollständig auf Ihrem Mac laufen.** **Die 16 MB große Datei enthält nur die App: Das Standardmodell Parakeet Ultra ist ein separater Download von 632,2 MB, das optionale Cohere Transcribe 2.0 Full hat 4,26 GB.**",
    "quickAnswerTop": {
      "de": {
        "question": "Funktioniert Plainsay ohne Internet?",
        "answer": "Laut Hersteller ja, im Lokal-Modus: Die Erkennung läuft nach dem einmaligen Modell-Download offline und ohne Konto. Das Netz wird weiterhin für diesen Download und für Update-Prüfungen genutzt, die sich abschalten lassen.",
        "bullets": [
          "Braucht macOS 14 oder neuer auf einem Mac mit Apple Silicon.",
          "Kostenloser Lokal-Modus; optionaler Cloud-Tarif für 4 US-Dollar im Monat.",
          "Nur Diktat: Audiodateien lassen sich nicht importieren."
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
        "label": "Vor der Installation von Plainsay",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Plainsay?",
        "anchor": "what-is-plainsay"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen laut Projektdokumentation",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Berechtigungen",
        "anchor": "privacy"
      },
      {
        "label": "Was wir nicht überprüfen konnten",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Wettbewerber und Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufig gestellte Fragen",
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
            "text": "Plainsay ist eine Mac-App mit kostenlosem Lokal-Modus, die in jedes Textfeld diktiert und dafür Sprachmodelle nutzt, die auf dem Mac laufen."
          },
          {
            "type": "plain-terms",
            "text": "Sie laden eine kleine App und dann ein Sprachmodell, halten zum Sprechen eine Taste, und der Text wird dort eingefügt, wo Ihr Cursor steht."
          }
        ],
        "items": [
          "Pflege: Version 0.2.41 erschien am 11. Dezember 2026, die letzte Code-Korrektur folgte am 12. Dezember 2026; ein Veraltet-Hinweis entfällt.",
          "Lizenz: Der Mac-Client steht unter MIT-Lizenz; Plainsay Cloud ist ein separater gehosteter Dienst und nicht quelloffen.",
          "Preis: Der Lokal-Modus ist kostenlos; der optionale Cloud-Tarif kostet laut Website 4 US-Dollar im Monat inklusive Mehrwertsteuer.",
          "Hersteller: DMT sp. z o.o., eingetragen in Polen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Auf Basis von Website, README, Datenschutzerklärung und Nutzungsbedingungen, gelesen am 25. Dezember 2026. PromptQuorum hat Plainsay weder installiert noch ausgeführt oder gemessen; Geschwindigkeits- und Genauigkeitswerte stammen vom Hersteller."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Plainsay",
        "content": "**Die 16 MB gelten nur für die App; planen Sie das Modell und drei Systemberechtigungen mit ein.**",
        "items": [
          "Laut [README](https://github.com/conrader/plainsay#install) ist das DMG etwa 16 MB groß; die empfohlenen mehrsprachigen Modelle sind separate, einmalige Downloads von etwa 475 bis 632 MB, rein englische Optionen beginnen bei etwa 150 MB.",
          "Die Einrichtung verlangt die Rechte Mikrofon, Bedienungshilfen und Eingabeüberwachung; laut [README](https://github.com/conrader/plainsay#first-dictation) erkennt die Eingabeüberwachung nur Ihr Tastenkürzel und zeichnet nie auf, was Sie tippen.",
          "Auch der Lokal-Modus nutzt das Netz für den Modell-Download und eine standardmäßige Update-Prüfung bei `api.plainsay.app`, die sich abschalten lässt; gehostetes Polishing, Cloud und eigene Sprachanbieter senden laut [README](https://github.com/conrader/plainsay#what-leaves-your-mac) Audio oder Text vom Mac weg.",
          "Umfangreichere KI-Umformulierungen und das Voice-Edit für markierten Text brauchen einen eigenen Anbieter wie Gemini, Anthropic, OpenAI oder OpenRouter; ein Cloud-Abo allein schaltet sie laut [Website](https://plainsay.app) nicht frei.",
          "Der Text wird per Einfügen über die Zwischenablage eingesetzt, und die [Website](https://plainsay.app) weist darauf hin, dass manche Felder kein zuverlässiges Einfügen unterstützen."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat nichts davon getestet."
      },
      "overview": {
        "id": "what-is-plainsay",
        "title": "Was ist Plainsay?",
        "content": [
          "**Plainsay ist eine Diktier-App für die macOS-Menüleiste: Taste halten, sprechen, loslassen, und der Text wird am Cursor eingefügt oder bleibt in der Zwischenablage.** Die [Website](https://plainsay.app) nennt die Lokal-Stufe kostenlos, mit unbegrenztem lokalem Diktat und ohne Konto.",
          "Sie bietet Sprachmodelle auf dem Gerät (standardmäßig Parakeet Ultra, optional Cohere Transcribe 2.0 oder Whisper), optionales Polishing, das Füllwörter und Zeichensetzung bereinigt, und eine kostenpflichtige Cloud-Stufe für gehostete Transkription. Hersteller ist laut [Datenschutzerklärung](https://plainsay.app/privacy/) die DMT sp. z o.o., eingetragen in Polen."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Plainsay ist ein kostenloser Download für Macs mit Apple Silicon; README und aktuelle Veröffentlichung nennen keine Version für Windows, Linux, iOS oder Android.**"
        ],
        "columns": [
          "Option",
          "Bezug"
        ],
        "rows": [
          {
            "Option": "Mac-Download",
            "Bezug": "[Notarisiertes DMG](https://api.plainsay.app/releases/Plainsay-latest.dmg), etwa 16 MB, macOS 14 oder neuer"
          },
          {
            "Option": "Homebrew",
            "Bezug": "`brew install --cask conrader/plainsay/plainsay`"
          },
          {
            "Option": "Preis",
            "Bezug": "Lokal: kostenlos. Cloud: 4 US-Dollar im Monat inklusive Mehrwertsteuer"
          },
          {
            "Option": "Website",
            "Bezug": "[plainsay.app](https://plainsay.app)"
          },
          {
            "Option": "Datenschutzerklärung",
            "Bezug": "[plainsay.app/privacy](https://plainsay.app/privacy/)"
          },
          {
            "Option": "Nutzungsbedingungen",
            "Bezug": "[plainsay.app/terms](https://plainsay.app/terms/)"
          },
          {
            "Option": "Quellcode",
            "Bezug": "[conrader/plainsay](https://github.com/conrader/plainsay), MIT (Mac-Client)"
          }
        ],
        "note": "Version 0.2.41, veröffentlicht am 11. Dezember 2026, zuletzt am 12. Dezember 2026 im Code geändert. Cloud enthält laut Website 900 Transkriptionsminuten pro gleitenden 30 Tagen. Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut Projektdokumentation",
        "content": [
          "**Jeder Punkt stammt aus Website oder README; nichts wurde getestet.**"
        ],
        "items": [
          "**Diktat.** Halten zum Sprechen oder Tippen zum Starten, mit frei wählbarer Taste; der Text wird am Cursor eingefügt oder bleibt in der Zwischenablage, wenn eine App ihn nicht annimmt.",
          "**Lokale Sprachmodelle.** Standardmäßig Parakeet Ultra für 25 europäische Sprachen, optional Cohere Transcribe 2.0 oder Whisper für breitere Sprachabdeckung.",
          "**Polishing.** Optionale Bereinigung von Füllwörtern und Zeichensetzung über einen kompatiblen lokalen Endpunkt, Ihren eigenen Anbieter oder Cloud.",
          "**Voice Edit.** Mit „change Tuesday to Thursday“ korrigieren Sie das letzte Diktat; einfaches Ersetzen und Rückgängigmachen laufen lokal, umfangreichere Umformulierungen nutzen Ihren eigenen Anbieter.",
          "**Verlauf und Vokabular.** Transkripte bleiben standardmäßig 30 Tage auf dem Mac (wählbar von 7 bis 365 Tagen), ein eigenes Vokabular deckt Namen und Fachbegriffe ab."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Berechtigungen",
        "content": [
          "**Im Lokal-Modus bleiben Audio und Transkripttext laut README auf dem Mac, wenn Polishing aus ist oder auf Ihrem Mac läuft.** Die [Datenschutzerklärung](https://plainsay.app/privacy/) sagt, dass Cloud Audio an einen von Plainsay betriebenen Knoten oder an den Sprachanbieter deAPI sendet und dass Cloud-Polishing Text über OpenRouter an einen Google-Gemini-Endpunkt weiterleitet.",
          "Dieselbe Erklärung nennt, dass die Cloud-Datenbank Konto-, Abo- und Nutzungsdaten speichert, aber weder Audio noch Transkripttext, dass Nutzungsstatistiken standardmäßig aus sind und dass der optionale Stimmenfilter nur nach bestem Bemühen arbeitet, sodass gehostete Sprachmodi ungefiltertes Audio erhalten können."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Herstellers. PromptQuorum hat den Netzwerkverkehr der App nicht geprüft."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht überprüfen konnten",
        "items": [
          "**Genauigkeit und Tempo.** Der Benchmark auf der Website und im Repository nutzte 150 Clips auf einem Apple M4; PromptQuorum hat nichts gemessen.",
          "**Offline-Verhalten.** Laut README ist nicht geprüft, ob die Sprachbibliotheken beim Transkribieren Netzwerkaufrufe machen, über den eigenen Plainsay-Code hinaus.",
          "**Intel-Macs.** Website und README verlangen Apple Silicon, doch das README empfiehlt auch Whisper Large v3 Turbo „auf Intel“; die Intel-Unterstützung ist daher unklar.",
          "**Diktiersprachen.** Die Website nennt keine unterstützten Diktiersprachen außer einem polnischen Benchmark; das README nennt 25 europäische Sprachen für Parakeet Ultra und 14 für die Cohere-Modelle.",
          "**Feld-Kompatibilität.** Die [Kompatibilitätshinweise](https://github.com/conrader/plainsay/blob/main/COMPATIBILITY.md) stammen von einem MacBook Air und passen womöglich nicht zu Ihrem Mac oder Ihren Apps."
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
            "App": "[VoiceInk](/de/power-local-llm/voiceink-review)",
            "Plattformen": "Mac",
            "Preis / Lizenz": "Kostenpflichtig, einmalig / Quellcode GPL-3.0",
            "Wichtigster Unterschied": "Lokale Whisper- und Parakeet-Modelle, Quellcode einsehbar, kompilierte App unter kostenpflichtiger Lizenz"
          },
          {
            "App": "[Superwhisper](/de/power-local-llm/superwhisper-review)",
            "Plattformen": "Mac, Windows, Linux, iPhone, Android",
            "Preis / Lizenz": "Freemium / proprietär",
            "Wichtigster Unterschied": "Modelle auf dem Gerät plus optionale Cloud-Modelle, auf mehr Plattformen"
          },
          {
            "App": "[MacWhisper](/de/power-local-llm/macwhisper-review)",
            "Plattformen": "Mac, iPhone",
            "Preis / Lizenz": "Freemium / proprietär",
            "Wichtigster Unterschied": "Transkribiert Audiodateien, was Plainsay laut eigenem README nicht kann"
          }
        ],
        "note": "Prüfen Sie Preis und Lizenz auf der Seite der jeweiligen App; keine wurde im direkten Vergleich mit Plainsay getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Kann Plainsay Audiodateien transkribieren?",
            "a": "Nein. Laut README diktiert es nur und hat keinen Dateiimport; für Aufnahmen verweist es auf MacWhisper."
          },
          {
            "q": "Läuft Plainsay unter Windows?",
            "a": "README und aktuelle Veröffentlichung nennen nur einen Mac-Build. Das Repository enthält zwar einen eigenen Ordner „windows“, ein Windows-Download wird aber nicht angeboten."
          },
          {
            "q": "Brauche ich den Cloud-Tarif?",
            "a": "Nein. Der Lokal-Modus ist kostenlos und ohne Konto; Cloud ergänzt laut Website gehostete Transkription, Auto-Übersetzung und E-Mail-Formatierung."
          },
          {
            "q": "Wie erreiche ich den Hersteller?",
            "a": "Die Website nennt [hi@plainsay.app](mailto:hi@plainsay.app)."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Plainsay lohnt den Blick, wenn Sie einen Mac mit Apple Silicon besitzen und Diktieren mit kostenlosem Lokal-Modus möchten, das auf dem Gerät laufen kann, mit quelloffenem Client und einer klaren Tabelle dazu, was den Mac verlässt. Rechnen Sie mit dem separaten Modell-Download, drei Systemberechtigungen und damit, dass KI-Umformulierungen einen eigenen Anbieter brauchen. PromptQuorum hat Genauigkeit und Tempo nicht getestet."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Plainsay website](https://plainsay.app) — Produktbeschreibung, Preis und Voraussetzungen, gelesen am 25. Dezember 2026.",
          "[README](https://github.com/conrader/plainsay) — Installation, Datenfluss und Benchmarks, gelesen am 25. Dezember 2026.",
          "[Datenschutzerklärung](https://plainsay.app/privacy/) — Verantwortlicher, Empfänger und Speicherdauer, gelesen am 25. Dezember 2026.",
          "[Nutzungsbedingungen](https://plainsay.app/terms/) — Anbieterangaben und Cloud-Kontingent, gelesen am 25. Dezember 2026.",
          "[Release 0.2.41](https://github.com/conrader/plainsay/releases/tag/v0.2.41) — Veröffentlichungsdatum und Dateien, gelesen am 25. Dezember 2026.",
          "[Commit-Verlauf](https://github.com/conrader/plainsay/commits/main) — letzte Code-Änderung, gelesen am 25. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[VoiceInk Review](/de/power-local-llm/voiceink-review) — eine Mac-Diktier-App mit lokalen Modellen und Einmalpreis.",
          "[Superwhisper Review](/de/power-local-llm/superwhisper-review) — Diktat mit Modellen auf dem Gerät und in der Cloud auf mehreren Plattformen.",
          "[MacWhisper Review](/de/power-local-llm/macwhisper-review) — lokale Transkription von Audiodateien.",
          "[Verzeichnis lokaler LLM-Software](/de/directory)"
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
    "title": "Plainsay : appli de 16 Mo, modèle de 632 Mo à part",
    "seoTitle": "Plainsay : appli de 16 Mo, modèle de 632 Mo à part",
    "intro": "[Plainsay](https://plainsay.app) est une appli de dictée pour les Mac Apple Silicon, avec un mode Local gratuit ; son client Mac est sous licence MIT et elle est éditée par DMT sp. z o.o., en Pologne. Vous maintenez une touche, vous parlez, et le texte apparaît au curseur ; la reconnaissance vocale peut tourner sur le Mac lui-même. Cette présentation s’appuie sur le site, le README, la politique de confidentialité et les conditions d’utilisation, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Plainsay.",
    "metaDescription": "Plainsay : dictée gratuite sur Mac avec modèles locaux Parakeet, Cohere ou Whisper. L’appli de 16 Mo exige un modèle de 632 Mo à part. Limites.",
    "twitterDescription": "Plainsay : une appli de dictée gratuite pour Mac dont les 16 Mo exigent un modèle vocal de 632 Mo à part. Autorisations, vie privée, limites.",
    "audience": "Les utilisateurs de Mac qui comparent des applis de dictée locales et veulent connaître la taille réelle, les autorisations et ce qui quitte la machine.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "plainsay avis",
    "targetKeywords": [
      "plainsay avis",
      "plainsay dictée mac",
      "plainsay parakeet",
      "plainsay vs superwhisper",
      "alternative gratuite à wispr flow mac",
      "dictée hors ligne mac apple silicon",
      "plainsay confidentialité"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Apple silicon",
      "MacBook"
    ],
    "leadAnswerBlock": "**Plainsay est une appli de dictée pour Mac qui transforme la voix en texte au curseur, avec une reconnaissance vocale qui peut tourner entièrement sur votre Mac.** **Le téléchargement de 16 Mo ne contient que l’appli : le modèle par défaut Parakeet Ultra est un téléchargement séparé de 632,2 Mo, et le modèle optionnel Cohere Transcribe 2.0 Full pèse 4,26 Go.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Plainsay fonctionne-t-il sans internet ?",
        "answer": "Selon l’éditeur, oui en mode Local : la reconnaissance fonctionne hors ligne après le téléchargement unique du modèle, sans compte. Le réseau sert encore à ce téléchargement et aux mises à jour, qu’on peut désactiver.",
        "bullets": [
          "Exige macOS 14 ou plus récent sur un Mac Apple Silicon.",
          "Mode Local gratuit ; formule Cloud facultative à 4 dollars US par mois.",
          "Dictée seulement : pas d’import de fichiers audio."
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
        "label": "Avant d’installer Plainsay",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Plainsay ?",
        "anchor": "what-is-plainsay"
      },
      {
        "label": "Obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions décrites dans la documentation",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et autorisations",
        "anchor": "privacy"
      },
      {
        "label": "Ce que nous n’avons pas pu vérifier",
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
            "text": "Plainsay est une appli Mac avec un mode Local gratuit qui dicte dans n’importe quel champ de texte avec des modèles vocaux exécutés sur le Mac."
          },
          {
            "type": "plain-terms",
            "text": "Vous téléchargez une petite appli, puis un modèle vocal, vous maintenez une touche pour parler, et le texte est collé à l’endroit du curseur."
          }
        ],
        "items": [
          "Maintenance : la version 0.2.41 est sortie le 11 décembre 2026 et la dernière correction de code date du 12 décembre 2026 ; aucun avertissement d’abandon ne s’applique.",
          "Licence : le client Mac est sous licence MIT ; Plainsay Cloud est un service hébergé distinct, non open source.",
          "Prix : le mode Local est gratuit ; la formule Cloud facultative coûte 4 dollars US par mois, TVA comprise, selon le site.",
          "Éditeur : DMT sp. z o.o., immatriculée en Pologne."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le site, le README, la politique de confidentialité et les conditions, consultés le 25 décembre 2026. PromptQuorum n’a ni installé, ni exécuté, ni mesuré Plainsay ; les chiffres de vitesse et de précision viennent de l’éditeur."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Plainsay",
        "content": "**Les 16 Mo ne couvrent que l’appli : prévoyez le modèle et trois autorisations système.**",
        "items": [
          "Selon le [README](https://github.com/conrader/plainsay#install), le DMG pèse environ 16 Mo ; les modèles multilingues recommandés sont des téléchargements séparés, uniques, d’environ 475 à 632 Mo, et les options en anglais seul commencent vers 150 Mo.",
          "La configuration demande les autorisations Microphone, Accessibilité et Surveillance de l’entrée ; selon le [README](https://github.com/conrader/plainsay#first-dictation), cette dernière ne sert qu’à détecter votre raccourci et n’enregistre jamais ce que vous tapez.",
          "Même en mode Local, le réseau sert au téléchargement du modèle et à une vérification de mise à jour vers `api.plainsay.app`, désactivable ; le polissage hébergé, le Cloud et vos propres services vocaux envoient de l’audio ou du texte hors du Mac, d’après le [README](https://github.com/conrader/plainsay#what-leaves-your-mac).",
          "Les réécritures par IA plus larges et le Voice Edit sur texte sélectionné exigent votre propre fournisseur (Gemini, Anthropic, OpenAI ou OpenRouter) ; un abonnement Cloud seul ne les active pas, d’après le [site](https://plainsay.app).",
          "Le texte est inséré par collage via le presse-papiers, et le [site](https://plainsay.app) signale que certains champs ne permettent pas une insertion fiable."
        ],
        "note": "Consulté le 25 décembre 2026 ; PromptQuorum n’a rien testé de tout cela."
      },
      "overview": {
        "id": "what-is-plainsay",
        "title": "Qu’est-ce que Plainsay ?",
        "content": [
          "**Plainsay est une appli de dictée de la barre des menus macOS : on maintient une touche, on parle, on relâche, et le texte est collé au curseur ou laissé dans le presse-papiers.** Le [site](https://plainsay.app) décrit le niveau Local comme gratuit, avec dictée locale illimitée et sans compte.",
          "Elle propose des modèles vocaux sur l’appareil (Parakeet Ultra par défaut, Cohere Transcribe 2.0 ou Whisper en option), un polissage facultatif qui nettoie les hésitations et la ponctuation, et un niveau Cloud payant pour la transcription hébergée. L’éditeur est DMT sp. z o.o., immatriculée en Pologne, selon sa [politique de confidentialité](https://plainsay.app/privacy/)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir",
        "content": [
          "**Plainsay se télécharge gratuitement pour les Mac Apple Silicon ; le README et la dernière version ne listent aucune version Windows, Linux, iOS ou Android.**"
        ],
        "columns": [
          "Option",
          "Accès"
        ],
        "rows": [
          {
            "Option": "Téléchargement Mac",
            "Accès": "[DMG notarisé](https://api.plainsay.app/releases/Plainsay-latest.dmg), environ 16 Mo, macOS 14 ou plus récent"
          },
          {
            "Option": "Homebrew",
            "Accès": "`brew install --cask conrader/plainsay/plainsay`"
          },
          {
            "Option": "Prix",
            "Accès": "Local : gratuit. Cloud : 4 dollars US par mois, TVA comprise"
          },
          {
            "Option": "Site web",
            "Accès": "[plainsay.app](https://plainsay.app)"
          },
          {
            "Option": "Politique de confidentialité",
            "Accès": "[plainsay.app/privacy](https://plainsay.app/privacy/)"
          },
          {
            "Option": "Conditions",
            "Accès": "[plainsay.app/terms](https://plainsay.app/terms/)"
          },
          {
            "Option": "Code source",
            "Accès": "[conrader/plainsay](https://github.com/conrader/plainsay), MIT (client Mac)"
          }
        ],
        "note": "Version 0.2.41, publiée le 11 décembre 2026, dernière modification du code le 12 décembre 2026. Le Cloud inclut 900 minutes de transcription par période glissante de 30 jours, selon le site. Prix en dollars US ; les prix en France peuvent varier."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions décrites dans la documentation",
        "content": [
          "**Chaque point vient du site ou du README ; rien n’a été testé.**"
        ],
        "items": [
          "**Dictée.** Maintien pour parler ou appui pour démarrer, avec la touche de votre choix ; le texte est inséré au curseur, ou reste dans le presse-papiers si une appli le refuse.",
          "**Modèles vocaux locaux.** Parakeet Ultra par défaut pour 25 langues européennes, Cohere Transcribe 2.0 en option, ou Whisper pour une couverture plus large.",
          "**Polissage.** Nettoyage facultatif des hésitations et de la ponctuation, via un point d’accès local compatible, votre propre fournisseur ou le Cloud.",
          "**Voice Edit.** Dites « change Tuesday to Thursday » pour corriger la dernière dictée ; remplacer et annuler simplement se fait en local, les réécritures plus larges passent par votre fournisseur.",
          "**Historique et vocabulaire.** Les transcriptions restent 30 jours sur le Mac par défaut (7 à 365 jours au choix), et un vocabulaire personnalisé couvre noms et termes."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et autorisations",
        "content": [
          "**En mode Local, avec le polissage désactivé ou exécuté sur votre Mac, l’audio et le texte transcrit restent sur le Mac, selon le README.** La [politique de confidentialité](https://plainsay.app/privacy/) indique que le Cloud envoie l’audio à un nœud exploité par Plainsay ou au fournisseur vocal deAPI, et que le polissage Cloud transmet le texte via OpenRouter à un point d’accès Google Gemini.",
          "La même politique précise que la base Cloud conserve les données de compte, d’abonnement et d’usage mais ni audio ni texte transcrit, que les statistiques d’usage sont désactivées par défaut et que le filtre vocal facultatif agit au mieux, si bien que les modes vocaux hébergés peuvent recevoir un audio non filtré."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont des déclarations de l’éditeur. PromptQuorum n’a pas inspecté le trafic réseau de l’appli."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Précision et vitesse.** Le test de performance du site et du dépôt porte sur 150 extraits et un seul Apple M4 ; PromptQuorum n’a rien mesuré.",
          "**Comportement hors ligne.** Le README dit ne pas avoir vérifié si les bibliothèques vocales font des appels réseau pendant la transcription, au-delà du code propre à Plainsay.",
          "**Mac Intel.** Le site et le README exigent Apple Silicon, mais le README recommande aussi Whisper Large v3 Turbo « sur Intel » ; la prise en charge d’Intel reste floue.",
          "**Langues de dictée.** Le site ne liste aucune langue de dictée prise en charge hors d’un test en polonais ; le README cite 25 langues européennes pour Parakeet Ultra et 14 pour les modèles Cohere.",
          "**Compatibilité des champs.** Les [notes de compatibilité](https://github.com/conrader/plainsay/blob/main/COMPATIBILITY.md) viennent d’un seul MacBook Air et peuvent ne pas correspondre à votre Mac ou à vos applis."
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
            "Application": "[VoiceInk](/fr/power-local-llm/voiceink-review)",
            "Plateformes": "Mac",
            "Prix / licence": "Payant, achat unique / source GPL-3.0",
            "Différence principale": "Modèles locaux Whisper et Parakeet, code source disponible, appli compilée sous licence payante"
          },
          {
            "Application": "[Superwhisper](/fr/power-local-llm/superwhisper-review)",
            "Plateformes": "Mac, Windows, Linux, iPhone, Android",
            "Prix / licence": "Freemium / propriétaire",
            "Différence principale": "Modèles sur l’appareil et modèles cloud facultatifs, sur plus de plateformes"
          },
          {
            "Application": "[MacWhisper](/fr/power-local-llm/macwhisper-review)",
            "Plateformes": "Mac, iPhone",
            "Prix / licence": "Freemium / propriétaire",
            "Différence principale": "Transcrit des fichiers audio, ce que le README de Plainsay dit ne pas faire"
          }
        ],
        "note": "Vérifiez prix et licence sur la page de chaque appli ; aucune n’a été testée face à Plainsay."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Plainsay peut-il transcrire des fichiers audio ?",
            "a": "Non. Le README dit qu’il ne fait que dicter, sans import de fichiers, et renvoie vers MacWhisper pour les enregistrements."
          },
          {
            "q": "Plainsay fonctionne-t-il sous Windows ?",
            "a": "Seule une version Mac figure dans le README et dans la dernière version. Le dépôt contient un dossier « windows » distinct, mais aucun téléchargement Windows n’est proposé."
          },
          {
            "q": "Faut-il la formule Cloud ?",
            "a": "Non. Le mode Local est gratuit et sans compte ; le Cloud ajoute transcription hébergée, traduction automatique et mise en forme d’e-mails, selon le site."
          },
          {
            "q": "Comment joindre l’éditeur ?",
            "a": "Le site indique [hi@plainsay.app](mailto:hi@plainsay.app)."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Plainsay mérite un coup d’œil si vous avez un Mac Apple Silicon et voulez une dictée avec mode Local gratuit qui peut tourner sur l’appareil, avec un client open source et un tableau clair de ce qui quitte le Mac. Comptez le téléchargement séparé du modèle, trois autorisations système et le fait que les réécritures par IA exigent votre propre fournisseur. PromptQuorum n’a pas testé sa précision ni sa vitesse."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Plainsay website](https://plainsay.app) — description du produit, prix et prérequis, consulté le 25 décembre 2026.",
          "[README](https://github.com/conrader/plainsay) — installation, flux de données et tests de performance, consulté le 25 décembre 2026.",
          "[Politique de confidentialité](https://plainsay.app/privacy/) — responsable, destinataires et durées de conservation, consultée le 25 décembre 2026.",
          "[Conditions](https://plainsay.app/terms/) — identité de l’éditeur et quota Cloud, consultées le 25 décembre 2026.",
          "[Version 0.2.41](https://github.com/conrader/plainsay/releases/tag/v0.2.41) — date de sortie et fichiers, consultée le 25 décembre 2026.",
          "[Historique des commits](https://github.com/conrader/plainsay/commits/main) — dernière modification du code, consulté le 25 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[VoiceInk Review](/fr/power-local-llm/voiceink-review) — une appli de dictée Mac avec modèles locaux et prix unique.",
          "[Superwhisper Review](/fr/power-local-llm/superwhisper-review) — dictée avec modèles sur l’appareil et dans le cloud, sur plusieurs plateformes.",
          "[MacWhisper Review](/fr/power-local-llm/macwhisper-review) — transcription locale de fichiers audio.",
          "[Annuaire des logiciels LLM locaux](/fr/directory)"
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
    "title": "Plainsay: app de 16 MB y modelo de 632 MB aparte",
    "seoTitle": "Plainsay: app de 16 MB y modelo de 632 MB aparte",
    "intro": "[Plainsay](https://plainsay.app) es una app de dictado para Mac con Apple Silicon y un modo Local gratuito; su cliente para Mac tiene licencia MIT y la hace DMT sp. z o.o., en Polonia. Mantienes una tecla, hablas y el texto aparece en el cursor; el reconocimiento de voz puede ejecutarse en el propio Mac. Esta reseña se basa en el sitio web, el README, la política de privacidad y los términos, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Plainsay.",
    "metaDescription": "Plainsay: dictado gratis en Mac con modelos locales Parakeet, Cohere o Whisper. La app de 16 MB necesita un modelo de 632 MB aparte. Instalación y límites.",
    "twitterDescription": "Plainsay: una app de dictado gratuita para Mac cuya descarga de 16 MB necesita un modelo de voz de 632 MB aparte. Permisos, privacidad y límites.",
    "audience": "Usuarios de Mac que comparan apps de dictado locales y quieren saber el tamaño real de la descarga, los permisos y qué sale del equipo.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "plainsay opinión",
    "targetKeywords": [
      "plainsay reseña",
      "plainsay dictado mac",
      "plainsay parakeet",
      "plainsay vs superwhisper",
      "alternativa gratuita a wispr flow mac",
      "dictado sin conexión mac apple silicon",
      "plainsay privacidad"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Apple silicon",
      "MacBook"
    ],
    "leadAnswerBlock": "**Plainsay es una app de dictado para Mac que convierte la voz en texto en el cursor, con un reconocimiento de voz que puede ejecutarse por completo en tu Mac.** **La descarga de 16 MB contiene solo la app: el modelo predeterminado Parakeet Ultra se descarga aparte (632,2 MB) y el opcional Cohere Transcribe 2.0 Full ocupa 4,26 GB.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funciona Plainsay sin internet?",
        "answer": "Según el fabricante, sí en modo Local: el reconocimiento funciona sin conexión tras la descarga única del modelo, sin cuenta. La red se sigue usando para esa descarga y para buscar actualizaciones, que puedes desactivar.",
        "bullets": [
          "Requiere macOS 14 o posterior en un Mac con Apple Silicon.",
          "Modo Local gratuito; plan Cloud opcional por 4 dólares al mes.",
          "Solo dictado: no se pueden importar archivos de audio."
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
        "label": "Antes de instalar Plainsay",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Plainsay?",
        "anchor": "what-is-plainsay"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones según la documentación",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y permisos",
        "anchor": "privacy"
      },
      {
        "label": "Lo que no pudimos verificar",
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
            "text": "Plainsay es una app para Mac con modo Local gratuito que dicta en cualquier campo de texto con modelos de voz que se ejecutan en el Mac."
          },
          {
            "type": "plain-terms",
            "text": "Descargas una app pequeña y luego un modelo de voz, mantienes una tecla para hablar y el texto se pega donde está el cursor."
          }
        ],
        "items": [
          "Mantenimiento: la versión 0.2.41 salió el 11 de diciembre de 2026 y la última corrección de código es del 12 de diciembre de 2026; no se aplica aviso de proyecto abandonado.",
          "Licencia: el cliente para Mac tiene licencia MIT; Plainsay Cloud es un servicio alojado aparte y no es de código abierto.",
          "Precio: el modo Local es gratuito; el plan Cloud opcional cuesta 4 dólares al mes, IVA incluido, según el sitio web.",
          "Fabricante: DMT sp. z o.o., registrada en Polonia."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el sitio web, el README, la política de privacidad y los términos, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido Plainsay; las cifras de velocidad y precisión son del fabricante."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Plainsay",
        "content": "**Los 16 MB cubren solo la app, así que cuenta con el modelo y con tres permisos del sistema.**",
        "items": [
          "Según el [README](https://github.com/conrader/plainsay#install), el DMG pesa unos 16 MB; los modelos multilingües recomendados son descargas únicas aparte de unos 475 a 632 MB, y las opciones solo en inglés empiezan en unos 150 MB.",
          "La configuración pide permisos de Micrófono, Accesibilidad y Monitorización de entrada; según el [README](https://github.com/conrader/plainsay#first-dictation), esta última solo detecta tu atajo y nunca registra lo que escribes.",
          "Incluso el modo Local usa la red para descargar el modelo y para una comprobación de actualizaciones a `api.plainsay.app`, que se puede desactivar; el pulido alojado, Cloud y tus propios proveedores de voz envían audio o texto fuera del Mac, según el [README](https://github.com/conrader/plainsay#what-leaves-your-mac).",
          "Las reescrituras de IA más amplias y Voice Edit sobre texto seleccionado necesitan tu propio proveedor (Gemini, Anthropic, OpenAI u OpenRouter); una suscripción Cloud por sí sola no las activa, según el [sitio web](https://plainsay.app).",
          "El texto se inserta pegándolo desde el portapapeles, y el [sitio web](https://plainsay.app) advierte de que algunos campos no admiten una inserción fiable."
        ],
        "note": "Leído el 25 de diciembre de 2026; PromptQuorum no probó nada de esto."
      },
      "overview": {
        "id": "what-is-plainsay",
        "title": "¿Qué es Plainsay?",
        "content": [
          "**Plainsay es una app de dictado para la barra de menús de macOS: mantienes una tecla, hablas, sueltas, y el texto se pega en el cursor o queda en el portapapeles.** El [sitio web](https://plainsay.app) describe el nivel Local como gratuito, con dictado local ilimitado y sin cuenta.",
          "Ofrece modelos de voz en el dispositivo (Parakeet Ultra por defecto, Cohere Transcribe 2.0 o Whisper como opción), un pulido opcional que limpia muletillas y puntuación, y un nivel Cloud de pago para transcripción alojada. El fabricante es DMT sp. z o.o., registrada en Polonia, según su [política de privacidad](https://plainsay.app/privacy/)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Plainsay es una descarga gratuita para Mac con Apple Silicon; el README y la última versión no listan ninguna compilación para Windows, Linux, iOS ni Android.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Descarga para Mac",
            "Cómo obtenerlo": "[DMG notarizado](https://api.plainsay.app/releases/Plainsay-latest.dmg), unos 16 MB, macOS 14 o posterior"
          },
          {
            "Opción": "Homebrew",
            "Cómo obtenerlo": "`brew install --cask conrader/plainsay/plainsay`"
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "Local: gratis. Cloud: 4 dólares al mes, IVA incluido"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[plainsay.app](https://plainsay.app)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "[plainsay.app/privacy](https://plainsay.app/privacy/)"
          },
          {
            "Opción": "Términos",
            "Cómo obtenerlo": "[plainsay.app/terms](https://plainsay.app/terms/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[conrader/plainsay](https://github.com/conrader/plainsay), MIT (cliente para Mac)"
          }
        ],
        "note": "Versión 0.2.41, publicada el 11 de diciembre de 2026 y modificada por última vez en el código el 12 de diciembre de 2026. Cloud incluye 900 minutos de transcripción por periodo móvil de 30 días, según el sitio web. Los precios en tu país pueden variar según impuestos locales."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones según la documentación",
        "content": [
          "**Cada punto procede del sitio web o del README; nada se probó.**"
        ],
        "items": [
          "**Dictado.** Mantener para hablar o pulsar para empezar, con la tecla que elijas; el texto se inserta en el cursor o queda en el portapapeles si una app no lo acepta.",
          "**Modelos de voz locales.** Parakeet Ultra por defecto para 25 idiomas europeos, Cohere Transcribe 2.0 como opción, o Whisper para una cobertura de idiomas más amplia.",
          "**Pulido.** Limpieza opcional de muletillas y puntuación, con un endpoint local compatible, tu propio proveedor o Cloud.",
          "**Voice Edit.** Di «change Tuesday to Thursday» para corregir el último dictado; reemplazar y deshacer de forma simple se hace en local, las reescrituras más amplias usan tu proveedor.",
          "**Historial y vocabulario.** Las transcripciones se guardan 30 días en el Mac por defecto (de 7 a 365 días a elegir), y un vocabulario propio cubre nombres y términos."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y permisos",
        "content": [
          "**En modo Local, con el pulido desactivado o ejecutándose en tu Mac, el audio y el texto transcrito se quedan en el Mac, según el README.** La [política de privacidad](https://plainsay.app/privacy/) indica que Cloud envía el audio a un nodo operado por Plainsay o al proveedor de voz deAPI, y que el pulido Cloud reenvía el texto a través de OpenRouter a un endpoint de Google Gemini.",
          "La misma política dice que la base de datos de Cloud guarda registros de cuenta, suscripción y uso, pero no audio ni texto transcrito, que las estadísticas de uso están desactivadas por defecto y que el filtro de voz opcional es de mejor esfuerzo, por lo que los modos de voz alojados pueden recibir audio sin filtrar."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del fabricante. PromptQuorum no inspeccionó el tráfico de red de la app."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Precisión y velocidad.** La prueba de rendimiento del sitio y del repositorio usó 150 clips en un solo Apple M4; PromptQuorum no midió nada.",
          "**Comportamiento sin conexión.** El README dice que no se ha comprobado si las bibliotecas de voz hacen llamadas de red al transcribir, más allá del código propio de Plainsay.",
          "**Mac con Intel.** El sitio y el README exigen Apple Silicon, pero el README también recomienda Whisper Large v3 Turbo «en Intel», así que la compatibilidad con Intel no está clara.",
          "**Idiomas de dictado.** El sitio no lista idiomas de dictado compatibles aparte de una prueba en polaco; el README cita 25 idiomas europeos para Parakeet Ultra y 14 para los modelos de Cohere.",
          "**Compatibilidad de campos.** Las [notas de compatibilidad](https://github.com/conrader/plainsay/blob/main/COMPATIBILITY.md) proceden de un solo MacBook Air y pueden no coincidir con tu Mac o tus apps."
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
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "[VoiceInk](/es/power-local-llm/voiceink-review)",
            "Plataformas": "Mac",
            "Precio / licencia": "De pago, pago único / código GPL-3.0",
            "Diferencia clave": "Modelos locales Whisper y Parakeet, código disponible, app compilada con licencia de pago"
          },
          {
            "App": "[Superwhisper](/es/power-local-llm/superwhisper-review)",
            "Plataformas": "Mac, Windows, Linux, iPhone, Android",
            "Precio / licencia": "Freemium / propietaria",
            "Diferencia clave": "Modelos en el dispositivo y modelos cloud opcionales, en más plataformas"
          },
          {
            "App": "[MacWhisper](/es/power-local-llm/macwhisper-review)",
            "Plataformas": "Mac, iPhone",
            "Precio / licencia": "Freemium / propietaria",
            "Diferencia clave": "Transcribe archivos de audio, algo que el README de Plainsay dice que no hace"
          }
        ],
        "note": "Comprueba precio y licencia en la página de cada app; ninguna se probó frente a Plainsay."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Puede Plainsay transcribir archivos de audio?",
            "a": "No. El README dice que solo dicta, sin importar archivos, y remite a MacWhisper para grabaciones."
          },
          {
            "q": "¿Funciona Plainsay en Windows?",
            "a": "Solo se lista una compilación para Mac en el README y en la última versión. El repositorio tiene una carpeta «windows» aparte, pero no se ofrece ninguna descarga para Windows."
          },
          {
            "q": "¿Necesito el plan Cloud?",
            "a": "No. El modo Local es gratuito y sin cuenta; Cloud añade transcripción alojada, traducción automática y formato de correo, según el sitio web."
          },
          {
            "q": "¿Cómo contacto con el fabricante?",
            "a": "El sitio web indica [hi@plainsay.app](mailto:hi@plainsay.app)."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Plainsay merece una mirada si tienes un Mac con Apple Silicon y quieres dictado con modo Local gratuito que pueda ejecutarse en el dispositivo, con cliente de código abierto y una tabla clara de lo que sale del Mac. Cuenta con la descarga aparte del modelo, tres permisos del sistema y que las reescrituras de IA requieren tu propio proveedor. PromptQuorum no ha probado su precisión ni su velocidad."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Plainsay website](https://plainsay.app) — descripción del producto, precio y requisitos, leído el 25 de diciembre de 2026.",
          "[README](https://github.com/conrader/plainsay) — instalación, flujo de datos y pruebas de rendimiento, leído el 25 de diciembre de 2026.",
          "[Política de privacidad](https://plainsay.app/privacy/) — responsable, destinatarios y conservación, leída el 25 de diciembre de 2026.",
          "[Términos](https://plainsay.app/terms/) — datos del proveedor y cuota de Cloud, leídos el 25 de diciembre de 2026.",
          "[Versión 0.2.41](https://github.com/conrader/plainsay/releases/tag/v0.2.41) — fecha de publicación y archivos, leída el 25 de diciembre de 2026.",
          "[Historial de commits](https://github.com/conrader/plainsay/commits/main) — último cambio de código, leído el 25 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[VoiceInk Review](/es/power-local-llm/voiceink-review) — una app de dictado para Mac con modelos locales y pago único.",
          "[Superwhisper Review](/es/power-local-llm/superwhisper-review) — dictado con modelos en el dispositivo y en la nube en varias plataformas.",
          "[MacWhisper Review](/es/power-local-llm/macwhisper-review) — transcripción local de archivos de audio.",
          "[Directorio de software LLM local](/es/directory)"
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
    "title": "Plainsay: app de 16 MB e modelo de 632 MB à parte",
    "seoTitle": "Plainsay: app de 16 MB e modelo de 632 MB à parte",
    "intro": "O [Plainsay](https://plainsay.app) é um app de ditado para Macs com Apple Silicon e modo Local gratuito; o cliente para Mac tem licença MIT e o app é feito pela DMT sp. z o.o., na Polônia. Você segura uma tecla, fala e o texto aparece no cursor; o reconhecimento de voz pode rodar no próprio Mac. Esta análise se baseia no site, no README, na política de privacidade e nos termos, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Plainsay.",
    "metaDescription": "Plainsay: ditado grátis no Mac com modelos locais Parakeet, Cohere ou Whisper. O app de 16 MB precisa de um modelo de 632 MB à parte. Instalação e limites.",
    "twitterDescription": "Plainsay: um app de ditado gratuito para Mac cujo download de 16 MB precisa de um modelo de voz de 632 MB à parte. Permissões, privacidade e limites.",
    "audience": "Usuários de Mac que comparam apps de ditado locais e querem saber o tamanho real do download, as permissões e o que sai do computador.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "plainsay análise",
    "targetKeywords": [
      "plainsay análise",
      "plainsay ditado mac",
      "plainsay parakeet",
      "plainsay vs superwhisper",
      "alternativa gratuita ao wispr flow mac",
      "ditado offline mac apple silicon",
      "plainsay privacidade"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Apple silicon",
      "MacBook"
    ],
    "leadAnswerBlock": "**O Plainsay é um app de ditado para Mac que transforma fala em texto no cursor, com um reconhecimento de voz que pode rodar inteiramente no seu Mac.** **O download de 16 MB traz só o app: o modelo padrão Parakeet Ultra é um download separado de 632,2 MB, e o opcional Cohere Transcribe 2.0 Full tem 4,26 GB.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Plainsay funciona sem internet?",
        "answer": "Segundo o fabricante, sim no modo Local: o reconhecimento funciona offline depois do download único do modelo, sem conta. A rede ainda é usada para esse download e para verificar atualizações, que você pode desativar.",
        "bullets": [
          "Exige macOS 14 ou mais novo em um Mac com Apple Silicon.",
          "Modo Local gratuito; plano Cloud opcional por 4 dólares por mês.",
          "Só ditado: não importa arquivos de áudio."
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
        "label": "Antes de instalar o Plainsay",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Plainsay?",
        "anchor": "what-is-plainsay"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos segundo a documentação",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e permissões",
        "anchor": "privacy"
      },
      {
        "label": "O que não conseguimos verificar",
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
        "label": "Leituras relacionadas",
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
            "text": "O Plainsay é um app para Mac com modo Local gratuito que dita em qualquer campo de texto usando modelos de voz que rodam no Mac."
          },
          {
            "type": "plain-terms",
            "text": "Você baixa um app pequeno e depois um modelo de voz, segura uma tecla para falar e o texto é colado onde está o cursor."
          }
        ],
        "items": [
          "Manutenção: a versão 0.2.41 saiu em 11 de dezembro de 2026 e a última correção de código foi feita em 12 de dezembro de 2026; não se aplica aviso de projeto abandonado.",
          "Licença: o cliente para Mac tem licença MIT; o Plainsay Cloud é um serviço hospedado separado e não é de código aberto.",
          "Preço: o modo Local é gratuito; o plano Cloud opcional custa 4 dólares por mês, com impostos incluídos, segundo o site.",
          "Fabricante: DMT sp. z o.o., registrada na Polônia."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no site, no README, na política de privacidade e nos termos, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou, executou nem mediu o Plainsay; os números de velocidade e precisão são do fabricante."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Plainsay",
        "content": "**Os 16 MB valem só para o app; conte com o modelo e com três permissões do sistema.**",
        "items": [
          "Segundo o [README](https://github.com/conrader/plainsay#install), o DMG tem cerca de 16 MB; os modelos multilíngues recomendados são downloads únicos separados de cerca de 475 a 632 MB, e as opções só em inglês começam em cerca de 150 MB.",
          "A configuração pede as permissões Microfone, Acessibilidade e Monitoramento de Entrada; segundo o [README](https://github.com/conrader/plainsay#first-dictation), esta só detecta o seu atalho e nunca registra o que você digita.",
          "Mesmo o modo Local usa a rede para baixar o modelo e para uma verificação de atualização em `api.plainsay.app`, que pode ser desligada; o polimento hospedado, o Cloud e seus próprios provedores de voz enviam áudio ou texto para fora do Mac, conforme o [README](https://github.com/conrader/plainsay#what-leaves-your-mac).",
          "Reescritas de IA mais amplas e o Voice Edit em texto selecionado exigem o seu próprio provedor (Gemini, Anthropic, OpenAI ou OpenRouter); uma assinatura Cloud sozinha não os ativa, diz o [site](https://plainsay.app).",
          "O texto é inserido por colagem pela área de transferência, e o [site](https://plainsay.app) avisa que alguns campos não permitem inserção confiável."
        ],
        "note": "Lido em 25 de dezembro de 2026; a PromptQuorum não testou nada disso."
      },
      "overview": {
        "id": "what-is-plainsay",
        "title": "O que é o Plainsay?",
        "content": [
          "**O Plainsay é um app de ditado para a barra de menus do macOS: você segura uma tecla, fala, solta, e o texto é colado no cursor ou fica na área de transferência.** O [site](https://plainsay.app) descreve o nível Local como gratuito, com ditado local ilimitado e sem conta.",
          "Ele oferece modelos de voz no dispositivo (Parakeet Ultra por padrão, Cohere Transcribe 2.0 ou Whisper como opção), um polimento opcional que limpa vícios de fala e pontuação, e um nível Cloud pago para transcrição hospedada. O fabricante é a DMT sp. z o.o., registrada na Polônia, conforme sua [política de privacidade](https://plainsay.app/privacy/)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O Plainsay é um download gratuito para Macs com Apple Silicon; o README e a última versão não listam build para Windows, Linux, iOS ou Android.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Download para Mac",
            "Como obter": "[DMG notarizado](https://api.plainsay.app/releases/Plainsay-latest.dmg), cerca de 16 MB, macOS 14 ou mais novo"
          },
          {
            "Opção": "Homebrew",
            "Como obter": "`brew install --cask conrader/plainsay/plainsay`"
          },
          {
            "Opção": "Preço",
            "Como obter": "Local: grátis. Cloud: 4 dólares por mês, impostos incluídos"
          },
          {
            "Opção": "Site",
            "Como obter": "[plainsay.app](https://plainsay.app)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[plainsay.app/privacy](https://plainsay.app/privacy/)"
          },
          {
            "Opção": "Termos",
            "Como obter": "[plainsay.app/terms](https://plainsay.app/terms/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[conrader/plainsay](https://github.com/conrader/plainsay), MIT (cliente para Mac)"
          }
        ],
        "note": "Versão 0.2.41, publicada em 11 de dezembro de 2026 e alterada no código pela última vez em 12 de dezembro de 2026. O Cloud inclui 900 minutos de transcrição por período móvel de 30 dias, segundo o site. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos segundo a documentação",
        "content": [
          "**Cada ponto vem do site ou do README; nada foi testado.**"
        ],
        "items": [
          "**Ditado.** Segurar para falar ou tocar para começar, com a tecla que você escolher; o texto é inserido no cursor ou fica na área de transferência se um app não o aceitar.",
          "**Modelos de voz locais.** Parakeet Ultra por padrão para 25 idiomas europeus, Cohere Transcribe 2.0 como opção, ou Whisper para uma cobertura de idiomas maior.",
          "**Polimento.** Limpeza opcional de vícios de fala e pontuação, com um endpoint local compatível, seu próprio provedor ou o Cloud.",
          "**Voice Edit.** Diga “change Tuesday to Thursday” para corrigir o último ditado; substituir e desfazer de forma simples roda localmente, reescritas mais amplas usam o seu provedor.",
          "**Histórico e vocabulário.** As transcrições ficam 30 dias no Mac por padrão (de 7 a 365 dias à escolha), e um vocabulário próprio cobre nomes e termos."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e permissões",
        "content": [
          "**No modo Local, com o polimento desligado ou rodando no seu Mac, o áudio e o texto transcrito ficam no Mac, segundo o README.** A [política de privacidade](https://plainsay.app/privacy/) diz que o Cloud envia o áudio a um nó operado pelo Plainsay ou ao provedor de voz deAPI, e que o polimento Cloud repassa o texto via OpenRouter a um endpoint do Google Gemini.",
          "A mesma política diz que o banco de dados do Cloud guarda registros de conta, assinatura e uso, mas não áudio nem texto transcrito, que as estatísticas de uso vêm desativadas por padrão e que o filtro de voz opcional funciona com o melhor esforço, então os modos de voz hospedados podem receber áudio sem filtro."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do fabricante. A PromptQuorum não inspecionou o tráfego de rede do app."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Precisão e velocidade.** O benchmark do site e do repositório usou 150 trechos em um único Apple M4; a PromptQuorum não mediu nada.",
          "**Comportamento offline.** O README diz que não verificou se as bibliotecas de voz fazem chamadas de rede ao transcrever, além do código do próprio Plainsay.",
          "**Macs Intel.** O site e o README exigem Apple Silicon, mas o README também recomenda o Whisper Large v3 Turbo “no Intel”, então o suporte a Intel não está claro.",
          "**Idiomas de ditado.** O site não lista idiomas de ditado compatíveis além de um benchmark em polonês; o README cita 25 idiomas europeus para o Parakeet Ultra e 14 para os modelos Cohere.",
          "**Compatibilidade de campos.** As [notas de compatibilidade](https://github.com/conrader/plainsay/blob/main/COMPATIBILITY.md) vêm de um único MacBook Air e podem não valer para o seu Mac ou seus apps."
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
            "App": "[VoiceInk](/pt/power-local-llm/voiceink-review)",
            "Plataformas": "Mac",
            "Preço / licença": "Pago, compra única / código GPL-3.0",
            "Principal diferença": "Modelos locais Whisper e Parakeet, código disponível, app compilado sob licença paga"
          },
          {
            "App": "[Superwhisper](/pt/power-local-llm/superwhisper-review)",
            "Plataformas": "Mac, Windows, Linux, iPhone, Android",
            "Preço / licença": "Freemium / proprietário",
            "Principal diferença": "Modelos no dispositivo e modelos em nuvem opcionais, em mais plataformas"
          },
          {
            "App": "[MacWhisper](/pt/power-local-llm/macwhisper-review)",
            "Plataformas": "Mac, iPhone",
            "Preço / licença": "Freemium / proprietário",
            "Principal diferença": "Transcreve arquivos de áudio, o que o README do Plainsay diz que ele não faz"
          }
        ],
        "note": "Confira preço e licença na página de cada app; nenhum foi testado contra o Plainsay."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Plainsay transcreve arquivos de áudio?",
            "a": "Não. O README diz que ele só dita, sem importação de arquivos, e indica o MacWhisper para gravações."
          },
          {
            "q": "O Plainsay roda no Windows?",
            "a": "Só um build para Mac consta no README e na última versão. O repositório tem uma pasta “windows” à parte, mas nenhum download para Windows é oferecido."
          },
          {
            "q": "Preciso do plano Cloud?",
            "a": "Não. O modo Local é gratuito e sem conta; o Cloud acrescenta transcrição hospedada, tradução automática e formatação de e-mail, segundo o site."
          },
          {
            "q": "Como falo com o fabricante?",
            "a": "O site informa [hi@plainsay.app](mailto:hi@plainsay.app)."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Plainsay vale uma olhada se você tem um Mac com Apple Silicon e quer ditado com modo Local gratuito que possa rodar no dispositivo, com cliente de código aberto e uma tabela clara do que sai do Mac. Conte com o download separado do modelo, três permissões do sistema e o fato de que reescritas de IA exigem o seu próprio provedor. A PromptQuorum não testou a precisão nem a velocidade."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Plainsay website](https://plainsay.app) — descrição do produto, preço e requisitos, lido em 25 de dezembro de 2026.",
          "[README](https://github.com/conrader/plainsay) — instalação, fluxo de dados e benchmarks, lido em 25 de dezembro de 2026.",
          "[Política de privacidade](https://plainsay.app/privacy/) — responsável, destinatários e retenção, lida em 25 de dezembro de 2026.",
          "[Termos](https://plainsay.app/terms/) — dados do provedor e franquia do Cloud, lidos em 25 de dezembro de 2026.",
          "[Versão 0.2.41](https://github.com/conrader/plainsay/releases/tag/v0.2.41) — data de lançamento e arquivos, lida em 25 de dezembro de 2026.",
          "[Histórico de commits](https://github.com/conrader/plainsay/commits/main) — última alteração de código, lido em 25 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[VoiceInk Review](/pt/power-local-llm/voiceink-review) — um app de ditado para Mac com modelos locais e preço único.",
          "[Superwhisper Review](/pt/power-local-llm/superwhisper-review) — ditado com modelos no dispositivo e na nuvem em várias plataformas.",
          "[MacWhisper Review](/pt/power-local-llm/macwhisper-review) — transcrição local de arquivos de áudio.",
          "[Diretório de software LLM local](/pt/directory)"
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
    "title": "Plainsay：16MBのアプリ、632MBのモデルは別ダウンロード",
    "seoTitle": "Plainsay：16MBのアプリ、632MBのモデルは別ダウンロード",
    "intro": "[Plainsay](https://plainsay.app)は、Apple Silicon搭載Mac向けのディクテーションアプリで、ローカルモードは無料です。Mac用クライアントはMITライセンスです。開発元はポーランドのDMT sp. z o.o.です。キーを押しながら話すとカーソル位置にテキストが入り、音声認識はMac上で動かせます。この記事は公式サイト、README、プライバシーポリシー、利用規約（2026年12月25日確認）に基づいており、PromptQuorumはPlainsayをインストールも検証もしていません。",
    "metaDescription": "Plainsayのレビュー。Parakeet、Cohere、Whisperをローカルで使う無料のMac用ディクテーション。16MBのアプリに加え632MBのモデルが別途必要です。権限、プライバシー、制限を解説。",
    "twitterDescription": "Plainsay：16MBのダウンロードに632MBの音声モデルが別途必要な、無料のMac用ディクテーションアプリ。権限、プライバシー、制限。",
    "audience": "ローカルで動くディクテーションアプリを比較し、実際のダウンロード容量、必要な権限、外部に送られるデータを知りたいMacユーザー向けです。",
    "readTime": "6分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "plainsay レビュー",
    "targetKeywords": [
      "plainsay レビュー",
      "plainsay mac ディクテーション",
      "plainsay parakeet",
      "plainsay superwhisper 比較",
      "wispr flow 無料 代替 mac",
      "mac オフライン 音声入力 apple silicon",
      "plainsay プライバシー"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Apple silicon",
      "MacBook"
    ],
    "leadAnswerBlock": "**Plainsayは、話した内容をカーソル位置のテキストに変えるMac用ディクテーションアプリで、音声認識をMac上だけで動かせます。** **16MBのダウンロードはアプリ本体のみで、標準のParakeet Ultraモデルは632.2MBの別ダウンロード、任意のCohere Transcribe 2.0 Fullは4.26GBです。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Plainsayはインターネットなしで使えますか？",
        "answer": "開発元によれば、ローカルモードではモデルを一度ダウンロードした後、アカウントなしでオフライン認識が使えます。ただしそのダウンロードとアップデート確認ではネットワークを使い、アップデート確認はオフにできます。",
        "bullets": [
          "Apple Silicon搭載Macとの組み合わせでmacOS 14以降が必要です。",
          "ローカルモードは無料。任意のCloudプランは月額4米ドルです。",
          "対応するのはディクテーションのみで、音声ファイルの読み込みはありません。"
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
        "label": "Plainsayを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Plainsayとは",
        "anchor": "what-is-plainsay"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "公式ドキュメントに記載の機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れと権限",
        "anchor": "privacy"
      },
      {
        "label": "確認できなかった点",
        "anchor": "who-should-not-use"
      },
      {
        "label": "競合と代替候補",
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
            "text": "Plainsayは、無料のローカルモードを備え、Mac上で動く音声モデルであらゆるテキスト欄に音声入力できるMacアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "小さなアプリと音声モデルをダウンロードし、キーを押しながら話すと、カーソルのある場所にテキストが貼り付けられます。"
          }
        ],
        "items": [
          "メンテナンス：バージョン0.2.41は2026年12月11日に公開され、最新のコード修正は2026年12月12日です。開発停止の警告は付きません。",
          "ライセンス：Mac用クライアントはMITライセンスです。Plainsay Cloudは別のホスト型サービスで、オープンソースではありません。",
          "価格：ローカルモードは無料で、任意のCloudプランは公式サイトによると月額4米ドル（VAT込み）です。",
          "開発元：ポーランド登記のDMT sp. z o.o.です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "公式サイト、README、プライバシーポリシー、利用規約（2026年12月25日確認）に基づきます。PromptQuorumはPlainsayをインストール、実行、計測していません。速度と精度の数値は開発元によるものです。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Plainsayを導入する前に",
        "content": "**16MBというサイズはアプリ本体だけです。モデルと3つのシステム権限も見込んでください。**",
        "items": [
          "[README](https://github.com/conrader/plainsay#install)によると、DMGは約16MBで、推奨される多言語モデルは約475〜632MBの別ダウンロード（初回のみ）です。英語専用モデルは約150MBからです。",
          "セットアップではマイク、アクセシビリティ、入力監視の権限が求められます。[README](https://github.com/conrader/plainsay#first-dictation)によれば、入力監視はショートカットの検知にだけ使われ、入力内容は記録されません。",
          "ローカルモードでも、モデルのダウンロードと、`api.plainsay.app`へのアップデート確認（オフに可能）でネットワークを使います。[README](https://github.com/conrader/plainsay#what-leaves-your-mac)によると、ホスト型のPolishing、Cloud、独自の音声プロバイダーを使うと、音声やテキストがMacの外へ送られます。",
          "広範なAIによる書き換えや選択テキストのVoice Editには、Gemini、Anthropic、OpenAI、OpenRouterなど独自のプロバイダーが必要で、Cloud契約だけでは有効になりません（[公式サイト](https://plainsay.app)）。",
          "テキストはクリップボード経由の貼り付けで挿入され、[公式サイト](https://plainsay.app)は、入力欄によっては確実に挿入できない場合があると述べています。"
        ],
        "note": "2026年12月25日に確認しました。これらをPromptQuorumが検証したわけではありません。"
      },
      "overview": {
        "id": "what-is-plainsay",
        "title": "Plainsayとは",
        "content": [
          "**Plainsayは、macOSのメニューバーで動くディクテーションアプリです。キーを押しながら話して離すと、カーソル位置にテキストが貼り付けられ、貼り付けできない場合はクリップボードに残ります。** [公式サイト](https://plainsay.app)は、Localプランを無制限のローカル音声入力が使える無料プランで、アカウントも不要としています。",
          "端末上で動く音声モデル（標準はParakeet Ultra、任意でCohere Transcribe 2.0またはWhisper）、言いよどみや句読点を整える任意のPolishing、ホスト型文字起こしの有料Cloudプランがあります。開発元は、[プライバシーポリシー](https://plainsay.app/privacy/)によるとポーランド登記のDMT sp. z o.o.です。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**PlainsayはApple Silicon搭載Mac向けの無料ダウンロードで、READMEと最新リリースにはWindows、Linux、iOS、Android版の記載がありません。**"
        ],
        "columns": [
          "項目",
          "入手先"
        ],
        "rows": [
          {
            "項目": "Macダウンロード",
            "入手先": "[公証済みDMG](https://api.plainsay.app/releases/Plainsay-latest.dmg)、約16MB、macOS 14以降"
          },
          {
            "項目": "Homebrew",
            "入手先": "`brew install --cask conrader/plainsay/plainsay`"
          },
          {
            "項目": "価格",
            "入手先": "Local：無料。Cloud：月額4米ドル（VAT込み）"
          },
          {
            "項目": "公式サイト",
            "入手先": "[plainsay.app](https://plainsay.app)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手先": "[plainsay.app/privacy](https://plainsay.app/privacy/)"
          },
          {
            "項目": "利用規約",
            "入手先": "[plainsay.app/terms](https://plainsay.app/terms/)"
          },
          {
            "項目": "ソースコード",
            "入手先": "[conrader/plainsay](https://github.com/conrader/plainsay)、MIT（Macクライアント）"
          }
        ],
        "note": "バージョン0.2.41は2026年12月11日に公開され、コードの最終更新は2026年12月12日です。公式サイトによると、Cloudには30日間の期間あたり900分の文字起こしが含まれます。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      "features": {
        "id": "key-features",
        "title": "公式ドキュメントに記載の機能",
        "content": [
          "**以下は公式サイトまたはREADMEの記載に基づく内容で、いずれも検証していません。**"
        ],
        "items": [
          "**ディクテーション。** 好きなキーを押している間だけ話す方式と、押して開始・停止する方式があります。テキストはカーソル位置に挿入され、アプリが受け付けない場合はクリップボードに残ります。",
          "**ローカル音声モデル。** 標準はヨーロッパの25言語に対応するParakeet Ultraで、任意でCohere Transcribe 2.0、より幅広い言語にはWhisperを選べます。",
          "**Polishing。** 言いよどみや句読点を整える任意の機能で、互換性のあるローカルエンドポイント、独自のプロバイダー、Cloudのいずれかで動きます。",
          "**Voice Edit。** 「change Tuesday to Thursday」のように話すと直前のディクテーションを修正できます。単純な置換と取り消しはローカルで動き、広範な書き換えは独自のプロバイダーを使います。",
          "**履歴と用語集。** 文字起こしは標準でMac上に30日間保存され（7〜365日から選択）、名前や用語を登録できます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れと権限",
        "content": [
          "**READMEによると、ローカルモードでPolishingをオフにするかMac上で動かす場合、音声と文字起こしテキストはMacの外に出ません。** [プライバシーポリシー](https://plainsay.app/privacy/)は、Cloudが音声をPlainsay運営のノードまたは音声プロバイダーのdeAPIへ送り、CloudのPolishingがテキストをOpenRouter経由でGoogle Geminiのエンドポイントへ転送すると説明しています。",
          "同ポリシーによれば、Cloudのデータベースはアカウント、契約、利用の記録を保存しますが、音声や文字起こしテキストは保存しません。利用統計は標準でオフで、任意のVoice Filterはベストエフォートのため、ホスト型の音声モードはフィルターされていない音声を受け取る可能性があります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらは開発元の説明です。PromptQuorumはアプリの通信を検査していません。"
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかった点",
        "items": [
          "**精度と速度。** サイトとリポジトリのベンチマークは、1台のApple M4で150クリップを使ったもので、PromptQuorumは計測していません。",
          "**オフライン時の挙動。** READMEは、音声ライブラリが文字起こし中にネットワーク通信を行うかどうかを、Plainsay自身のコード以外については確認していないと述べています。",
          "**Intel Mac。** サイトとREADMEはApple Siliconを要件としていますが、READMEには「Intel」にはWhisper Large v3 Turboを勧める記述もあり、Intel対応は不明です。",
          "**対応言語。** サイトにはポーランド語のベンチマーク以外に対応するディクテーション言語の一覧がありません。READMEはParakeet Ultraが25のヨーロッパ言語、Cohereモデルが14言語に対応するとしています。",
          "**入力欄との互換性。** [互換性メモ](https://github.com/conrader/plainsay/blob/main/COMPATIBILITY.md)は1台のMacBook Airでの観察に基づくため、お使いのMacやアプリでは異なる場合があります。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替候補",
        "columns": [
          "アプリ",
          "対応OS",
          "価格 / ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[VoiceInk](/ja/power-local-llm/voiceink-review)",
            "対応OS": "Mac",
            "価格 / ライセンス": "有料・買い切り / ソースはGPL-3.0",
            "主な違い": "WhisperとParakeetをローカルで利用。ソース公開、コンパイル版は有料ライセンス"
          },
          {
            "アプリ": "[Superwhisper](/ja/power-local-llm/superwhisper-review)",
            "対応OS": "Mac, Windows, Linux, iPhone, Android",
            "価格 / ライセンス": "フリーミアム / プロプライエタリ",
            "主な違い": "端末上のモデルに加え任意のクラウドモデル。対応プラットフォームが多い"
          },
          {
            "アプリ": "[MacWhisper](/ja/power-local-llm/macwhisper-review)",
            "対応OS": "Mac, iPhone",
            "価格 / ライセンス": "フリーミアム / プロプライエタリ",
            "主な違い": "音声ファイルを文字起こしできる（PlainsayのREADMEはこれを行わないとしている）"
          }
        ],
        "note": "価格とライセンスは各アプリの公式ページで確認してください。Plainsayとの直接比較は行っていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Plainsayで音声ファイルを文字起こしできますか？",
            "a": "できません。READMEによればディクテーション専用でファイル読み込みはなく、録音の文字起こしにはMacWhisperを案内しています。"
          },
          {
            "q": "PlainsayはWindowsで動きますか？",
            "a": "READMEと最新リリースに記載があるのはMac版のみです。リポジトリには別のwindowsフォルダーがありますが、Windows版のダウンロードは提供されていません。"
          },
          {
            "q": "Cloudプランは必要ですか？",
            "a": "必要ありません。ローカルモードは無料でアカウント不要です。公式サイトによると、Cloudではホスト型の文字起こし、自動翻訳、メール形式の整形が加わります。"
          },
          {
            "q": "開発元への連絡先は？",
            "a": "公式サイトには[hi@plainsay.app](mailto:hi@plainsay.app)が記載されています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Apple Silicon搭載Macをお持ちで、端末上で動かせる、無料のローカルモード付きディクテーションを探しているなら、Plainsayは試す価値があります。クライアントはオープンソースで、何がMacの外に出るかも表で示されています。モデルの別ダウンロード、3つのシステム権限、AIによる書き換えには独自のプロバイダーが必要な点は見込んでおいてください。PromptQuorumは精度と速度を検証していません。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Plainsay website](https://plainsay.app) — 製品説明、価格、要件（2026年12月25日確認）。",
          "[README](https://github.com/conrader/plainsay) — インストール、データの流れ、ベンチマーク（2026年12月25日確認）。",
          "[プライバシーポリシー](https://plainsay.app/privacy/) — 管理者、提供先、保存期間（2026年12月25日確認）。",
          "[利用規約](https://plainsay.app/terms/) — 事業者情報とCloudの利用枠（2026年12月25日確認）。",
          "[リリース0.2.41](https://github.com/conrader/plainsay/releases/tag/v0.2.41) — 公開日とファイル（2026年12月25日確認）。",
          "[コミット履歴](https://github.com/conrader/plainsay/commits/main) — 最後のコード変更（2026年12月25日確認）。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[VoiceInk Review](/ja/power-local-llm/voiceink-review) — ローカルモデルと買い切り価格のMac用ディクテーションアプリ。",
          "[Superwhisper Review](/ja/power-local-llm/superwhisper-review) — 端末上とクラウドのモデルを複数のプラットフォームで使えるディクテーション。",
          "[MacWhisper Review](/ja/power-local-llm/macwhisper-review) — 音声ファイルのローカル文字起こし。",
          "[ローカルLLMソフトウェア一覧](/ja/directory)"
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
    "title": "Plainsay：16 MB 应用，632 MB 模型需另下载",
    "seoTitle": "Plainsay：16 MB 应用，632 MB 模型需另下载",
    "intro": "[Plainsay](https://plainsay.app) 是一款面向 Apple Silicon Mac 的听写应用，本地模式免费，Mac 客户端采用 MIT 许可证，开发方是波兰的 DMT sp. z o.o.。按住按键说话，文字就会出现在光标处，语音识别可以直接在 Mac 上运行。本文依据官网、README、隐私政策和服务条款（2026 年 12 月 25 日查阅）撰写；PromptQuorum 没有安装或测试过 Plainsay。",
    "metaDescription": "Plainsay 评测：免费 Mac 听写，可用本地 Parakeet、Cohere 或 Whisper 模型。16 MB 的应用另需 632 MB 模型下载。权限、隐私与限制一文说清。",
    "twitterDescription": "Plainsay：免费的 Mac 听写应用，16 MB 下载之外还需另下载 632 MB 语音模型。权限、隐私与限制。",
    "audience": "正在比较本地听写应用的 Mac 用户，想了解真实下载体积、所需权限以及哪些数据会离开电脑。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "plainsay 评测",
    "targetKeywords": [
      "plainsay 评测",
      "plainsay mac 听写",
      "plainsay parakeet",
      "plainsay 对比 superwhisper",
      "wispr flow 免费替代 mac",
      "mac 离线听写 apple silicon",
      "plainsay 隐私"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Apple silicon",
      "MacBook"
    ],
    "leadAnswerBlock": "**Plainsay 是一款 Mac 听写应用，把语音转成光标处的文字，语音识别可以完全在你的 Mac 上运行。** **16 MB 的下载只包含应用本身：默认的 Parakeet Ultra 模型需另外下载 632.2 MB，可选的 Cohere Transcribe 2.0 Full 模型为 4.26 GB。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Plainsay 不联网也能用吗？",
        "answer": "据开发方称，本地模式下可以：一次性下载模型后，无需账号即可离线识别。下载模型和检查更新仍会用到网络，检查更新可以关闭。",
        "bullets": [
          "需要 Apple Silicon Mac，系统为 macOS 14 或更新版本。",
          "本地模式免费；可选的 Cloud 套餐为每月 4 美元。",
          "只支持听写，不能导入音频文件。"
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
        "label": "安装 Plainsay 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Plainsay 是什么？",
        "anchor": "what-is-plainsay"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "官方文档列出的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流与权限",
        "anchor": "privacy"
      },
      {
        "label": "我们无法核实的内容",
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
            "text": "Plainsay 是一款带免费本地模式的 Mac 应用，用在 Mac 上运行的语音模型向任意文本框听写。"
          },
          {
            "type": "plain-terms",
            "text": "先下载一个小应用，再下载语音模型，按住按键说话，文字就会粘贴到光标所在的位置。"
          }
        ],
        "items": [
          "维护情况：0.2.41 版于 2026 年 12 月 11 日发布，最近一次代码修复提交于 2026 年 12 月 12 日，因此不适用停止维护警告。",
          "许可证：Mac 客户端采用 MIT 许可证；Plainsay Cloud 是独立的托管服务，不是开源的。",
          "价格：本地模式免费；据官网，可选的 Cloud 套餐为每月 4 美元（含增值税）。",
          "开发方：在波兰注册的 DMT sp. z o.o.。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据官网、README、隐私政策和服务条款（2026 年 12 月 25 日查阅）。PromptQuorum 没有安装、运行或测量过 Plainsay；速度和准确率数据来自开发方。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Plainsay 之前",
        "content": "**16 MB 只是应用本身的大小，请把模型和三项系统权限也算进去。**",
        "items": [
          "据 [README](https://github.com/conrader/plainsay#install)，DMG 约 16 MB；推荐的多语言模型是单独的一次性下载，约 475 到 632 MB，仅英语的选项约 150 MB 起。",
          "设置时会要求麦克风、辅助功能和输入监控权限；[README](https://github.com/conrader/plainsay#first-dictation) 称输入监控只用于检测你的快捷键，从不记录你输入的内容。",
          "即使在本地模式下，下载模型和向 `api.plainsay.app` 检查更新（可关闭）也会用到网络；据 [README](https://github.com/conrader/plainsay#what-leaves-your-mac)，托管的 Polishing、Cloud 以及你自己的语音服务商会把音频或文字发出 Mac。",
          "更广泛的 AI 改写和选中文字的 Voice Edit 需要你自己的服务商，如 Gemini、Anthropic、OpenAI 或 OpenRouter；官网称仅订阅 Cloud 并不能启用它们（见[官网](https://plainsay.app)）。",
          "文字通过剪贴板粘贴的方式插入，[官网](https://plainsay.app)提示部分输入框无法可靠地插入文字。"
        ],
        "note": "2026 年 12 月 25 日查阅；以上内容 PromptQuorum 均未测试。"
      },
      "overview": {
        "id": "what-is-plainsay",
        "title": "Plainsay 是什么？",
        "content": [
          "**Plainsay 是一款 macOS 菜单栏听写应用：按住按键说话，松开后文字粘贴到光标处，或留在剪贴板中。** [官网](https://plainsay.app)称 Local 档免费，可无限次本地听写，且无需账号。",
          "它提供在设备上运行的语音模型（默认 Parakeet Ultra，可选 Cohere Transcribe 2.0 或 Whisper）、可选的 Polishing（清理口头语和标点），以及提供托管转写的付费 Cloud 档。据其[隐私政策](https://plainsay.app/privacy/)，开发方是在波兰注册的 DMT sp. z o.o.。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Plainsay 可免费下载，面向 Apple Silicon Mac；README 和最新版本都没有列出 Windows、Linux、iOS 或 Android 版本。**"
        ],
        "columns": [
          "项目",
          "获取途径"
        ],
        "rows": [
          {
            "项目": "Mac 下载",
            "获取途径": "[已公证的 DMG](https://api.plainsay.app/releases/Plainsay-latest.dmg)，约 16 MB，需 macOS 14 或更新版本"
          },
          {
            "项目": "Homebrew",
            "获取途径": "`brew install --cask conrader/plainsay/plainsay`"
          },
          {
            "项目": "价格",
            "获取途径": "Local：免费。Cloud：每月 4 美元，含增值税"
          },
          {
            "项目": "官网",
            "获取途径": "[plainsay.app](https://plainsay.app)"
          },
          {
            "项目": "隐私政策",
            "获取途径": "[plainsay.app/privacy](https://plainsay.app/privacy/)"
          },
          {
            "项目": "服务条款",
            "获取途径": "[plainsay.app/terms](https://plainsay.app/terms/)"
          },
          {
            "项目": "源代码",
            "获取途径": "[conrader/plainsay](https://github.com/conrader/plainsay)，MIT（Mac 客户端）"
          }
        ],
        "note": "0.2.41 版于 2026 年 12 月 11 日发布，代码最近一次修改在 2026 年 12 月 12 日。据官网，Cloud 在每个滚动 30 天内包含 900 分钟转写。"
      },
      "features": {
        "id": "key-features",
        "title": "官方文档列出的功能",
        "content": [
          "**以下各点来自官网或 README，均未经过测试。**"
        ],
        "items": [
          "**听写。** 可选择按住说话或按一下开始、再按一下停止，按键自选；文字插入光标处，应用不接受时则留在剪贴板。",
          "**本地语音模型。** 默认 Parakeet Ultra，支持 25 种欧洲语言；可选 Cohere Transcribe 2.0，或语言覆盖更广的 Whisper。",
          "**Polishing。** 可选的口头语和标点清理，可使用兼容的本地端点、你自己的服务商或 Cloud。",
          "**Voice Edit。** 说出“change Tuesday to Thursday”即可修改上一次听写；简单的替换和撤销在本地运行，更广泛的改写使用你自己的服务商。",
          "**历史与词汇表。** 转写记录默认在 Mac 上保存 30 天（可选 7 到 365 天），自定义词汇表可收录人名和术语。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流与权限",
        "content": [
          "**据 README，在本地模式下，只要 Polishing 关闭或在你的 Mac 上运行，音频和转写文字就留在 Mac 上。** [隐私政策](https://plainsay.app/privacy/)称，Cloud 会把音频发送到 Plainsay 运营的节点或语音服务商 deAPI，Cloud Polishing 则通过 OpenRouter 把文字转给 Google Gemini 端点。",
          "同一政策还称，Cloud 数据库保存账号、订阅和使用记录，但不保存音频或转写文字；使用统计默认关闭；可选的 Voice Filter 只是尽力而为，因此托管语音模式可能收到未过滤的音频。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上是开发方的说法。PromptQuorum 没有检查该应用的网络流量。"
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法核实的内容",
        "items": [
          "**准确率与速度。** 官网和代码仓库中的基准测试在一台 Apple M4 上用了 150 个片段；PromptQuorum 没有做任何测量。",
          "**离线行为。** README 称，除 Plainsay 自己的代码外，并未核实语音库在转写时是否发起网络请求。",
          "**Intel Mac。** 官网和 README 都要求 Apple Silicon，但 README 也建议在“Intel”上使用 Whisper Large v3 Turbo，因此对 Intel 的支持并不明确。",
          "**听写语言。** 官网除一项波兰语基准外，没有列出支持的听写语言；README 称 Parakeet Ultra 支持 25 种欧洲语言，Cohere 模型支持 14 种。",
          "**输入框兼容性。** [兼容性说明](https://github.com/conrader/plainsay/blob/main/COMPATIBILITY.md)只来自一台 MacBook Air，可能与你的 Mac 或应用不一致。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[VoiceInk](/zh/power-local-llm/voiceink-review)",
            "平台": "Mac",
            "价格 / 许可证": "付费，一次性买断 / 源码 GPL-3.0",
            "主要区别": "本地 Whisper 和 Parakeet 模型，源码可见，编译版为付费授权"
          },
          {
            "应用": "[Superwhisper](/zh/power-local-llm/superwhisper-review)",
            "平台": "Mac, Windows, Linux, iPhone, Android",
            "价格 / 许可证": "免费增值 / 专有",
            "主要区别": "设备端模型加可选云端模型，平台更多"
          },
          {
            "应用": "[MacWhisper](/zh/power-local-llm/macwhisper-review)",
            "平台": "Mac, iPhone",
            "价格 / 许可证": "免费增值 / 专有",
            "主要区别": "可转写音频文件，而 Plainsay 的 README 称自己不能"
          }
        ],
        "note": "价格和许可证请以各应用自己的页面为准；均未与 Plainsay 进行对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Plainsay 能转写音频文件吗？",
            "a": "不能。README 称它只做听写，没有文件导入功能，并建议用 MacWhisper 处理录音。"
          },
          {
            "q": "Plainsay 能在 Windows 上运行吗？",
            "a": "README 和最新版本只列出 Mac 版本。仓库里有单独的 windows 文件夹，但没有提供 Windows 下载。"
          },
          {
            "q": "需要 Cloud 套餐吗？",
            "a": "不需要。本地模式免费且无需账号；据官网，Cloud 增加托管转写、自动翻译和邮件格式化。"
          },
          {
            "q": "如何联系开发方？",
            "a": "官网列出了 [hi@plainsay.app](mailto:hi@plainsay.app)。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你有 Apple Silicon Mac，想要带免费本地模式、可在设备上运行的听写，Plainsay 值得一试：客户端开源，并用表格清楚列出哪些数据会离开 Mac。请预留单独的模型下载、三项系统权限，并注意 AI 改写需要你自己的服务商。PromptQuorum 没有测试其准确率和速度。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Plainsay website](https://plainsay.app) — 产品说明、价格和要求（2026 年 12 月 25 日查阅）。",
          "[README](https://github.com/conrader/plainsay) — 安装、数据流和基准测试（2026 年 12 月 25 日查阅）。",
          "[隐私政策](https://plainsay.app/privacy/) — 数据控制者、接收方和保存期限（2026 年 12 月 25 日查阅）。",
          "[服务条款](https://plainsay.app/terms/) — 提供方信息和 Cloud 额度（2026 年 12 月 25 日查阅）。",
          "[0.2.41 版本](https://github.com/conrader/plainsay/releases/tag/v0.2.41) — 发布日期和文件（2026 年 12 月 25 日查阅）。",
          "[提交历史](https://github.com/conrader/plainsay/commits/main) — 最近一次代码变更（2026 年 12 月 25 日查阅）。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[VoiceInk Review](/zh/power-local-llm/voiceink-review) — 使用本地模型、一次性付费的 Mac 听写应用。",
          "[Superwhisper Review](/zh/power-local-llm/superwhisper-review) — 在多个平台上使用设备端和云端模型的听写应用。",
          "[MacWhisper Review](/zh/power-local-llm/macwhisper-review) — 音频文件的本地转写。",
          "[本地 LLM 软件目录](/zh/directory)"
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
    "title": "Plainsay: تطبيق 16 ميغابايت ونموذج 632 ميغابايت منفصل",
    "seoTitle": "Plainsay: تطبيق 16 ميغابايت ونموذج 632 ميغابايت منفصل",
    "intro": "[Plainsay](https://plainsay.app) تطبيق إملاء لأجهزة ماك المزوّدة بشريحة Apple Silicon بوضع محلي مجاني، وعميل ماك فيه مرخّص بترخيص MIT، وتصنعه شركة DMT sp. z o.o. في بولندا. تضغط على مفتاح وتتكلم فيظهر النص عند المؤشر، ويمكن تشغيل التعرّف على الكلام على جهاز ماك نفسه. تستند هذه المراجعة إلى الموقع الرسمي وملف README وسياسة الخصوصية وشروط الاستخدام التي قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق Plainsay ولم تختبره.",
    "metaDescription": "مراجعة Plainsay: إملاء مجاني على ماك بنماذج محلية. التطبيق 16 ميغابايت ويحتاج نموذجًا منفصلًا 632 ميغابايت. الأذونات والخصوصية والحدود.",
    "twitterDescription": "Plainsay: تطبيق إملاء مجاني لنظام ماك، تحميله 16 ميغابايت ويحتاج نموذج كلام منفصلًا بحجم 632 ميغابايت. الأذونات والخصوصية والحدود.",
    "audience": "مستخدمو ماك الذين يقارنون تطبيقات الإملاء المحلية ويريدون معرفة حجم التحميل الفعلي والأذونات وما يغادر الجهاز.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة plainsay",
    "targetKeywords": [
      "مراجعة plainsay",
      "plainsay إملاء ماك",
      "plainsay parakeet",
      "plainsay مقابل superwhisper",
      "بديل مجاني لـ wispr flow على ماك",
      "إملاء بدون إنترنت ماك apple silicon",
      "خصوصية plainsay"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Apple silicon",
      "MacBook"
    ],
    "leadAnswerBlock": "**Plainsay تطبيق إملاء لنظام ماك يحوّل الكلام إلى نص عند المؤشر، ويمكن تشغيل التعرّف على الكلام بالكامل على جهازك.** **ملف التحميل البالغ 16 ميغابايت يحتوي على التطبيق فقط: نموذج Parakeet Ultra الافتراضي تحميل منفصل بحجم 632.2 ميغابايت، ونموذج Cohere Transcribe 2.0 Full الاختياري بحجم 4.26 غيغابايت.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Plainsay بدون إنترنت؟",
        "answer": "بحسب الجهة المطوّرة، نعم في الوضع المحلي: يعمل التعرّف دون اتصال بعد تحميل النموذج مرة واحدة ودون حساب. لكن الشبكة تُستخدم لهذا التحميل ولفحص التحديثات، ويمكن إيقاف فحص التحديثات.",
        "bullets": [
          "يتطلب macOS 14 أو أحدث على جهاز ماك بشريحة Apple Silicon.",
          "الوضع المحلي مجاني، وخطة Cloud الاختيارية بسعر 4 دولارات أمريكية شهريًا.",
          "للإملاء فقط: لا يستورد ملفات صوتية."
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
        "label": "قبل تثبيت Plainsay",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Plainsay؟",
        "anchor": "what-is-plainsay"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات بحسب توثيق المشروع",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والأذونات",
        "anchor": "privacy"
      },
      {
        "label": "ما لم نتمكن من التحقق منه",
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
        "label": "مقالات ذات صلة",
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
            "text": "Plainsay تطبيق ماك بوضع محلي مجاني يُملي في أي حقل نصي باستخدام نماذج كلام تعمل على الجهاز."
          },
          {
            "type": "plain-terms",
            "text": "تحمّل تطبيقًا صغيرًا ثم نموذج كلام، وتضغط مفتاحًا للتحدث، فيُلصق النص حيث يوجد المؤشر."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 0.2.41 في 11 ديسمبر 2026، وآخر إصلاح برمجي كان في 12 ديسمبر 2026، فلا ينطبق تحذير توقف المشروع.",
          "الترخيص: عميل ماك مرخّص بترخيص MIT، أما Plainsay Cloud فخدمة مستضافة منفصلة وليست مفتوحة المصدر.",
          "السعر: الوضع المحلي مجاني، وخطة Cloud الاختيارية تكلّف 4 دولارات أمريكية شهريًا شاملة ضريبة القيمة المضافة بحسب الموقع.",
          "الجهة المطوّرة: DMT sp. z o.o. المسجّلة في بولندا."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى الموقع وREADME وسياسة الخصوصية وشروط الاستخدام التي قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum تطبيق Plainsay ولم تشغّله ولم تقِس أداءه؛ وأرقام السرعة والدقة من الجهة المطوّرة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Plainsay",
        "content": "**رقم 16 ميغابايت يخص التطبيق وحده، فاحسب حساب النموذج وثلاثة أذونات للنظام.**",
        "items": [
          "بحسب [README](https://github.com/conrader/plainsay#install) حجم ملف DMG نحو 16 ميغابايت، والنماذج متعددة اللغات الموصى بها تحميلات منفصلة لمرة واحدة بحجم نحو 475 إلى 632 ميغابايت، وتبدأ الخيارات الإنجليزية فقط من نحو 150 ميغابايت.",
          "يطلب الإعداد أذونات الميكروفون وإمكانية الوصول ومراقبة الإدخال؛ ويذكر [README](https://github.com/conrader/plainsay#first-dictation) أن مراقبة الإدخال تكتشف اختصارك فقط ولا تسجّل ما تكتبه.",
          "حتى الوضع المحلي يستخدم الشبكة لتحميل النموذج ولفحص التحديثات عبر `api.plainsay.app` (ويمكن إيقافه)؛ أما التحسين المستضاف وCloud ومزوّدو الكلام الذين تضبطهم بنفسك فيرسلون الصوت أو النص خارج الجهاز، بحسب [README](https://github.com/conrader/plainsay#what-leaves-your-mac).",
          "إعادة الصياغة الأوسع بالذكاء الاصطناعي وتحرير الصوت للنص المحدد يحتاجان مزوّدًا تضبطه بنفسك مثل Gemini أو Anthropic أو OpenAI أو OpenRouter، ولا يكفي اشتراك Cloud وحده لتفعيلهما، بحسب [الموقع](https://plainsay.app).",
          "يُدرج النص بلصقه عبر الحافظة، وينبّه [الموقع](https://plainsay.app) إلى أن بعض الحقول لا تدعم الإدراج الموثوق."
        ],
        "note": "قُرئ في 25 ديسمبر 2026؛ ولم تختبر PromptQuorum أيًّا من ذلك."
      },
      "overview": {
        "id": "what-is-plainsay",
        "title": "ما هو Plainsay؟",
        "content": [
          "**Plainsay تطبيق إملاء في شريط قوائم macOS: تضغط مفتاحًا وتتكلم ثم تتركه، فيُلصق النص عند المؤشر أو يبقى في الحافظة.** يصف [الموقع](https://plainsay.app) المستوى المحلي بأنه مجاني، مع إملاء محلي غير محدود ودون حساب.",
          "يقدّم نماذج كلام على الجهاز (Parakeet Ultra افتراضيًا، وCohere Transcribe 2.0 أو Whisper اختياريًا)، وتحسينًا اختياريًا ينظّف الحشو وعلامات الترقيم، ومستوى Cloud مدفوعًا للتفريغ النصي المستضاف. والجهة المطوّرة هي DMT sp. z o.o. المسجّلة في بولندا بحسب [سياسة الخصوصية](https://plainsay.app/privacy/)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**Plainsay تحميل مجاني لأجهزة ماك بشريحة Apple Silicon؛ ولا يذكر README ولا آخر إصدار نسخة لـ Windows أو Linux أو iOS أو Android.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "تحميل ماك",
            "طريقة الحصول": "[ملف DMG موثّق](https://api.plainsay.app/releases/Plainsay-latest.dmg)، نحو 16 ميغابايت، macOS 14 أو أحدث"
          },
          {
            "الخيار": "Homebrew",
            "طريقة الحصول": "`brew install --cask conrader/plainsay/plainsay`"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول": "المحلي: مجاني. Cloud: 4 دولارات أمريكية شهريًا شاملة ضريبة القيمة المضافة"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[plainsay.app](https://plainsay.app)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[plainsay.app/privacy](https://plainsay.app/privacy/)"
          },
          {
            "الخيار": "شروط الاستخدام",
            "طريقة الحصول": "[plainsay.app/terms](https://plainsay.app/terms/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[conrader/plainsay](https://github.com/conrader/plainsay)، MIT (عميل ماك)"
          }
        ],
        "note": "الإصدار 0.2.41 صدر في 11 ديسمبر 2026 وآخر تعديل برمجي كان في 12 ديسمبر 2026. يتضمن Cloud بحسب الموقع 900 دقيقة تفريغ لكل 30 يومًا متحركة."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات بحسب توثيق المشروع",
        "content": [
          "**كل نقطة أدناه مأخوذة من الموقع أو README؛ ولم يُختبر أي منها.**"
        ],
        "items": [
          "**الإملاء.** الضغط المستمر للتحدث أو الضغط للبدء والإيقاف بمفتاح تختاره؛ يُدرج النص عند المؤشر أو يبقى في الحافظة إذا رفضه التطبيق.",
          "**نماذج الكلام المحلية.** Parakeet Ultra افتراضيًا لـ 25 لغة أوروبية، وCohere Transcribe 2.0 اختياريًا، أو Whisper لتغطية لغات أوسع.",
          "**التحسين (Polishing).** تنظيف اختياري للحشو وعلامات الترقيم عبر نقطة نهاية محلية متوافقة أو مزوّدك الخاص أو Cloud.",
          "**تحرير الصوت (Voice Edit).** قل «change Tuesday to Thursday» لتصحيح آخر إملاء؛ الاستبدال البسيط والتراجع يعملان محليًا، وإعادة الصياغة الأوسع تستخدم مزوّدك.",
          "**السجل والمفردات.** تبقى التفريغات النصية على الجهاز 30 يومًا افتراضيًا (يمكن اختيار 7 إلى 365 يومًا)، ويغطي قاموس مفردات خاص الأسماء والمصطلحات."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والأذونات",
        "content": [
          "**في الوضع المحلي، مع إيقاف التحسين أو تشغيله على جهازك، يبقى الصوت ونص التفريغ على الجهاز بحسب README.** تذكر [سياسة الخصوصية](https://plainsay.app/privacy/) أن Cloud يرسل الصوت إلى عقدة تشغّلها Plainsay أو إلى مزوّد الكلام deAPI، وأن تحسين Cloud يمرّر النص عبر OpenRouter إلى نقطة نهاية Google Gemini.",
          "وتقول السياسة نفسها إن قاعدة بيانات Cloud تخزّن سجلات الحساب والاشتراك والاستخدام لا الصوت ولا نص التفريغ، وإن إحصاءات الاستخدام متوقفة افتراضيًا، وإن مرشّح الصوت الاختياري يعمل بأقصى جهد دون ضمان، لذا قد تتلقى أوضاع الكلام المستضافة صوتًا غير مفلتر."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات الجهة المطوّرة. لم تفحص PromptQuorum حركة الشبكة الخاصة بالتطبيق."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**الدقة والسرعة.** استخدم الاختبار المنشور في الموقع والمستودع 150 مقطعًا على جهاز Apple M4 واحد؛ ولم تقِس PromptQuorum شيئًا.",
          "**السلوك دون اتصال.** يذكر README أنه لم يتحقق مما إذا كانت مكتبات الكلام تجري اتصالات شبكية أثناء التفريغ، خارج شيفرة Plainsay نفسها.",
          "**أجهزة ماك بمعالج Intel.** يشترط الموقع وREADME شريحة Apple Silicon، لكن README يوصي أيضًا بـ Whisper Large v3 Turbo «على Intel»، فدعم Intel غير واضح.",
          "**لغات الإملاء.** لا يعرض الموقع قائمة بلغات الإملاء المدعومة سوى اختبار بالبولندية؛ ويذكر README 25 لغة أوروبية لـ Parakeet Ultra و14 لغة لنماذج Cohere.",
          "**توافق الحقول.** [ملاحظات التوافق](https://github.com/conrader/plainsay/blob/main/COMPATIBILITY.md) مأخوذة من جهاز MacBook Air واحد وقد لا تنطبق على جهازك أو تطبيقاتك."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الرخصة",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[VoiceInk](/ar/power-local-llm/voiceink-review)",
            "المنصات": "Mac",
            "السعر / الرخصة": "مدفوع، دفعة واحدة / شيفرة GPL-3.0",
            "الفرق الرئيسي": "نماذج Whisper وParakeet محلية، والشيفرة متاحة، والتطبيق المترجم بترخيص مدفوع"
          },
          {
            "التطبيق": "[Superwhisper](/ar/power-local-llm/superwhisper-review)",
            "المنصات": "Mac, Windows, Linux, iPhone, Android",
            "السعر / الرخصة": "مجاني جزئيًا / مغلق",
            "الفرق الرئيسي": "نماذج على الجهاز مع نماذج سحابية اختيارية، على منصات أكثر"
          },
          {
            "التطبيق": "[MacWhisper](/ar/power-local-llm/macwhisper-review)",
            "المنصات": "Mac, iPhone",
            "السعر / الرخصة": "مجاني جزئيًا / مغلق",
            "الفرق الرئيسي": "يفرّغ الملفات الصوتية، وهو ما يقول README الخاص بـ Plainsay إنه لا يفعله"
          }
        ],
        "note": "تحقق من السعر والترخيص في صفحة كل تطبيق؛ ولم يُختبر أي منها مقابل Plainsay."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يفرّغ Plainsay الملفات الصوتية؟",
            "a": "لا. يذكر README أنه للإملاء فقط وبلا استيراد للملفات، ويحيل إلى MacWhisper للتسجيلات."
          },
          {
            "q": "هل يعمل Plainsay على Windows؟",
            "a": "لا يُدرج README وآخر إصدار سوى نسخة ماك. في المستودع مجلد windows منفصل لكن لا يُعرض تحميل لنظام Windows."
          },
          {
            "q": "هل أحتاج إلى خطة Cloud؟",
            "a": "لا. الوضع المحلي مجاني ودون حساب؛ ويضيف Cloud تفريغًا مستضافًا وترجمة تلقائية وتنسيق البريد الإلكتروني بحسب الموقع."
          },
          {
            "q": "كيف أتواصل مع الجهة المطوّرة؟",
            "a": "يذكر الموقع [hi@plainsay.app](mailto:hi@plainsay.app)."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يستحق Plainsay النظر إذا كان لديك جهاز ماك بشريحة Apple Silicon وتريد إملاءً بوضع محلي مجاني يمكن تشغيله على الجهاز، مع عميل مفتوح المصدر وجدول واضح بما يغادر الجهاز. احسب حساب تحميل النموذج المنفصل وثلاثة أذونات للنظام وأن إعادة الصياغة بالذكاء الاصطناعي تتطلب مزوّدك الخاص. لم تختبر PromptQuorum دقته ولا سرعته."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[Plainsay website](https://plainsay.app) — وصف المنتج والسعر والمتطلبات، قُرئ في 25 ديسمبر 2026.",
          "[README](https://github.com/conrader/plainsay) — التثبيت وتدفق البيانات واختبارات الأداء، قُرئ في 25 ديسمبر 2026.",
          "[سياسة الخصوصية](https://plainsay.app/privacy/) — المسؤول عن البيانات والمستلمون ومدد الاحتفاظ، قُرئت في 25 ديسمبر 2026.",
          "[شروط الاستخدام](https://plainsay.app/terms/) — بيانات مقدّم الخدمة وحصة Cloud، قُرئت في 25 ديسمبر 2026.",
          "[الإصدار 0.2.41](https://github.com/conrader/plainsay/releases/tag/v0.2.41) — تاريخ الإصدار والملفات، قُرئ في 25 ديسمبر 2026.",
          "[سجل الإيداعات](https://github.com/conrader/plainsay/commits/main) — آخر تغيير برمجي، قُرئ في 25 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "مقالات ذات صلة",
        "items": [
          "[VoiceInk Review](/ar/power-local-llm/voiceink-review) — تطبيق إملاء لماك بنماذج محلية وسعر لمرة واحدة.",
          "[Superwhisper Review](/ar/power-local-llm/superwhisper-review) — إملاء بنماذج على الجهاز وسحابية على عدة منصات.",
          "[MacWhisper Review](/ar/power-local-llm/macwhisper-review) — تفريغ محلي للملفات الصوتية.",
          "[دليل برمجيات LLM المحلية](/ar/directory)"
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
    "title": "Plainsay: 16MB 앱, 632MB 모델은 별도 다운로드",
    "seoTitle": "Plainsay: 16MB 앱, 632MB 모델은 별도 다운로드",
    "intro": "[Plainsay](https://plainsay.app)는 Apple Silicon Mac용 받아쓰기 앱으로 로컬 모드는 무료이며, Mac 클라이언트는 MIT 라이선스입니다. 개발사는 폴란드의 DMT sp. z o.o.입니다. 키를 누른 채 말하면 커서 위치에 텍스트가 들어가며, 음성 인식은 Mac에서 직접 실행할 수 있습니다. 이 글은 공식 웹사이트, README, 개인정보 처리방침, 이용약관(2026년 12월 25일 확인)을 바탕으로 하며, PromptQuorum은 Plainsay를 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Plainsay 리뷰: 로컬 Parakeet, Cohere, Whisper 모델을 쓰는 무료 Mac 받아쓰기. 16MB 앱에 632MB 모델은 별도입니다. 권한, 개인정보, 한계.",
    "twitterDescription": "Plainsay: 16MB 다운로드와 별도로 632MB 음성 모델이 필요한 무료 Mac 받아쓰기 앱. 권한, 개인정보, 한계.",
    "audience": "로컬 받아쓰기 앱을 비교하며 실제 다운로드 크기, 필요한 권한, 외부로 나가는 데이터를 알고 싶은 Mac 사용자를 위한 글입니다.",
    "readTime": "6분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "plainsay 리뷰",
    "targetKeywords": [
      "plainsay 리뷰",
      "plainsay mac 받아쓰기",
      "plainsay parakeet",
      "plainsay superwhisper 비교",
      "wispr flow 무료 대안 mac",
      "mac 오프라인 받아쓰기 apple silicon",
      "plainsay 개인정보"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Apple silicon",
      "MacBook"
    ],
    "leadAnswerBlock": "**Plainsay는 음성을 커서 위치의 텍스트로 바꿔 주는 Mac용 받아쓰기 앱이며, 음성 인식을 Mac에서만 실행할 수 있습니다.** **16MB 다운로드에는 앱만 들어 있습니다. 기본 Parakeet Ultra 모델은 632.2MB를 따로 받아야 하고, 선택 사항인 Cohere Transcribe 2.0 Full은 4.26GB입니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Plainsay는 인터넷 없이 작동하나요?",
        "answer": "개발사에 따르면 로컬 모드에서는 모델을 한 번 내려받은 뒤 계정 없이 오프라인으로 인식합니다. 다만 그 다운로드와 업데이트 확인에는 네트워크를 쓰며, 업데이트 확인은 끌 수 있습니다.",
        "bullets": [
          "Apple Silicon Mac에서 macOS 14 이상이 필요합니다.",
          "로컬 모드는 무료이고, 선택 사항인 Cloud 요금제는 월 4달러입니다.",
          "받아쓰기 전용이며 오디오 파일 가져오기는 없습니다."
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
        "label": "Plainsay 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Plainsay란?",
        "anchor": "what-is-plainsay"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "공식 문서에 나온 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 권한",
        "anchor": "privacy"
      },
      {
        "label": "확인하지 못한 사항",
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
            "text": "Plainsay는 무료 로컬 모드를 갖추고, Mac에서 실행되는 음성 모델로 모든 텍스트 입력란에 받아쓰기를 해 주는 Mac 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "작은 앱과 음성 모델을 내려받고, 키를 누른 채 말하면 커서가 있는 곳에 텍스트가 붙여 넣어집니다."
          }
        ],
        "items": [
          "유지보수: 0.2.41 버전은 2026년 12월 11일에 공개되었고 마지막 코드 수정은 2026년 12월 12일에 커밋되어, 개발 중단 경고는 해당되지 않습니다.",
          "라이선스: Mac 클라이언트는 MIT 라이선스이며, Plainsay Cloud는 별도의 호스팅 서비스로 오픈 소스가 아닙니다.",
          "가격: 로컬 모드는 무료이고, 선택 사항인 Cloud 요금제는 웹사이트에 따르면 월 4달러(부가세 포함)입니다.",
          "개발사: 폴란드에 등록된 DMT sp. z o.o.입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "공식 웹사이트, README, 개인정보 처리방침, 이용약관(2026년 12월 25일 확인)을 바탕으로 합니다. PromptQuorum은 Plainsay를 설치, 실행, 측정하지 않았으며 속도와 정확도 수치는 개발사의 것입니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Plainsay 설치 전에",
        "content": "**16MB는 앱 자체의 크기일 뿐이므로 모델과 시스템 권한 세 가지도 감안하세요.**",
        "items": [
          "[README](https://github.com/conrader/plainsay#install)에 따르면 DMG는 약 16MB이고, 권장 다국어 모델은 약 475~632MB를 한 번 따로 내려받아야 합니다. 영어 전용 모델은 약 150MB부터입니다.",
          "설정 중 마이크, 손쉬운 사용, 입력 모니터링 권한을 요청합니다. [README](https://github.com/conrader/plainsay#first-dictation)는 입력 모니터링이 단축키 감지에만 쓰이고 입력 내용을 기록하지 않는다고 밝힙니다.",
          "로컬 모드에서도 모델 다운로드와 `api.plainsay.app`로의 업데이트 확인(끌 수 있음)에 네트워크를 씁니다. [README](https://github.com/conrader/plainsay#what-leaves-your-mac)에 따르면 호스팅 Polishing, Cloud, 직접 지정한 음성 제공업체를 쓰면 오디오나 텍스트가 Mac 밖으로 나갑니다.",
          "더 폭넓은 AI 다시 쓰기와 선택한 텍스트용 Voice Edit에는 Gemini, Anthropic, OpenAI, OpenRouter 같은 본인의 제공업체가 필요하며, Cloud 구독만으로는 켜지지 않는다고 [웹사이트](https://plainsay.app)는 설명합니다.",
          "텍스트는 클립보드 붙여넣기로 삽입되며, [웹사이트](https://plainsay.app)는 일부 입력란에서는 안정적인 삽입이 되지 않는다고 안내합니다."
        ],
        "note": "2026년 12월 25일에 확인했으며, PromptQuorum이 이 내용을 테스트한 것은 아닙니다."
      },
      "overview": {
        "id": "what-is-plainsay",
        "title": "Plainsay란?",
        "content": [
          "**Plainsay는 macOS 메뉴 막대에서 쓰는 받아쓰기 앱입니다. 키를 누른 채 말하고 놓으면 커서 위치에 텍스트가 붙여 넣어지거나 클립보드에 남습니다.** [웹사이트](https://plainsay.app)는 Local 등급이 무료이며 로컬 받아쓰기에 제한이 없고 계정도 필요 없다고 설명합니다.",
          "기기에서 실행되는 음성 모델(기본 Parakeet Ultra, 선택 사항으로 Cohere Transcribe 2.0 또는 Whisper), 군더더기 말과 문장 부호를 정리하는 선택형 Polishing, 호스팅 전사를 제공하는 유료 Cloud 등급이 있습니다. [개인정보 처리방침](https://plainsay.app/privacy/)에 따르면 개발사는 폴란드에 등록된 DMT sp. z o.o.입니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**Plainsay는 Apple Silicon Mac용 무료 다운로드이며, README와 최신 릴리스에는 Windows, Linux, iOS, Android 빌드가 없습니다.**"
        ],
        "columns": [
          "항목",
          "방법"
        ],
        "rows": [
          {
            "항목": "Mac 다운로드",
            "방법": "[공증된 DMG](https://api.plainsay.app/releases/Plainsay-latest.dmg), 약 16MB, macOS 14 이상"
          },
          {
            "항목": "Homebrew",
            "방법": "`brew install --cask conrader/plainsay/plainsay`"
          },
          {
            "항목": "가격",
            "방법": "Local: 무료. Cloud: 월 4달러, 부가세 포함"
          },
          {
            "항목": "웹사이트",
            "방법": "[plainsay.app](https://plainsay.app)"
          },
          {
            "항목": "개인정보 처리방침",
            "방법": "[plainsay.app/privacy](https://plainsay.app/privacy/)"
          },
          {
            "항목": "이용약관",
            "방법": "[plainsay.app/terms](https://plainsay.app/terms/)"
          },
          {
            "항목": "소스 코드",
            "방법": "[conrader/plainsay](https://github.com/conrader/plainsay), MIT (Mac 클라이언트)"
          }
        ],
        "note": "버전 0.2.41은 2026년 12월 11일에 공개되었고 코드는 2026년 12월 12일에 마지막으로 바뀌었습니다. 웹사이트에 따르면 Cloud에는 30일 단위로 900분의 전사가 포함됩니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      "features": {
        "id": "key-features",
        "title": "공식 문서에 나온 기능",
        "content": [
          "**아래 내용은 모두 웹사이트나 README에 적힌 것이며 테스트하지 않았습니다.**"
        ],
        "items": [
          "**받아쓰기.** 원하는 키를 누르고 있는 동안 말하거나, 한 번 눌러 시작하고 다시 눌러 멈출 수 있습니다. 텍스트는 커서 위치에 삽입되고, 앱이 받지 않으면 클립보드에 남습니다.",
          "**로컬 음성 모델.** 기본은 유럽 25개 언어를 지원하는 Parakeet Ultra이고, 선택 사항으로 Cohere Transcribe 2.0, 더 넓은 언어 범위가 필요하면 Whisper를 쓸 수 있습니다.",
          "**Polishing.** 군더더기 말과 문장 부호를 정리하는 선택 기능으로, 호환되는 로컬 엔드포인트, 본인의 제공업체, Cloud에서 실행됩니다.",
          "**Voice Edit.** “change Tuesday to Thursday”처럼 말해 직전 받아쓰기를 고칠 수 있습니다. 단순 교체와 되돌리기는 로컬에서 실행되고, 폭넓은 다시 쓰기는 본인의 제공업체를 씁니다.",
          "**기록과 어휘.** 전사 기록은 기본적으로 Mac에 30일간 보관되며(7~365일 선택), 사용자 어휘로 이름과 용어를 등록할 수 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 권한",
        "content": [
          "**README에 따르면 로컬 모드에서 Polishing을 끄거나 Mac에서 실행하면 오디오와 전사 텍스트는 Mac 밖으로 나가지 않습니다.** [개인정보 처리방침](https://plainsay.app/privacy/)은 Cloud가 오디오를 Plainsay가 운영하는 노드나 음성 제공업체 deAPI로 보내고, Cloud Polishing은 텍스트를 OpenRouter를 거쳐 Google Gemini 엔드포인트로 전달한다고 밝힙니다.",
          "같은 방침에 따르면 Cloud 데이터베이스는 계정, 구독, 사용 기록을 저장하지만 오디오나 전사 텍스트는 저장하지 않습니다. 사용 통계는 기본적으로 꺼져 있으며, 선택형 Voice Filter는 최선을 다하는 방식이라 호스팅 음성 모드는 필터링되지 않은 오디오를 받을 수 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 개발사의 설명입니다. PromptQuorum은 앱의 네트워크 트래픽을 검사하지 않았습니다."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 사항",
        "items": [
          "**정확도와 속도.** 웹사이트와 저장소의 벤치마크는 Apple M4 한 대에서 150개 클립으로 측정한 것이며, PromptQuorum은 측정하지 않았습니다.",
          "**오프라인 동작.** README는 음성 라이브러리가 전사 중 네트워크 호출을 하는지 Plainsay 자체 코드 외에는 확인하지 않았다고 밝힙니다.",
          "**Intel Mac.** 웹사이트와 README는 Apple Silicon을 요구하지만, README는 “Intel”에서 Whisper Large v3 Turbo를 권하는 문장도 있어 Intel 지원 여부가 불분명합니다.",
          "**받아쓰기 언어.** 웹사이트에는 폴란드어 벤치마크 외에 지원 언어 목록이 없습니다. README는 Parakeet Ultra가 유럽 25개 언어, Cohere 모델이 14개 언어를 지원한다고 적습니다.",
          "**입력란 호환성.** [호환성 메모](https://github.com/conrader/plainsay/blob/main/COMPATIBILITY.md)는 MacBook Air 한 대에서 관찰한 내용이라 사용 중인 Mac이나 앱과 다를 수 있습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[VoiceInk](/ko/power-local-llm/voiceink-review)",
            "플랫폼": "Mac",
            "가격 / 라이선스": "유료, 1회 결제 / 소스 GPL-3.0",
            "주요 차이": "로컬 Whisper·Parakeet 모델, 소스 공개, 컴파일된 앱은 유료 라이선스"
          },
          {
            "앱": "[Superwhisper](/ko/power-local-llm/superwhisper-review)",
            "플랫폼": "Mac, Windows, Linux, iPhone, Android",
            "가격 / 라이선스": "프리미엄 / 독점",
            "주요 차이": "기기 내 모델과 선택형 클라우드 모델, 더 많은 플랫폼"
          },
          {
            "앱": "[MacWhisper](/ko/power-local-llm/macwhisper-review)",
            "플랫폼": "Mac, iPhone",
            "가격 / 라이선스": "프리미엄 / 독점",
            "주요 차이": "오디오 파일을 전사하며, Plainsay README는 이 기능이 없다고 밝힘"
          }
        ],
        "note": "가격과 라이선스는 각 앱의 공식 페이지에서 확인하세요. Plainsay와 직접 비교 테스트한 것은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Plainsay로 오디오 파일을 전사할 수 있나요?",
            "a": "아니요. README에 따르면 받아쓰기만 하고 파일 가져오기는 없으며, 녹음 파일에는 MacWhisper를 안내합니다."
          },
          {
            "q": "Plainsay는 Windows에서 실행되나요?",
            "a": "README와 최신 릴리스에는 Mac 빌드만 있습니다. 저장소에 별도의 windows 폴더가 있지만 Windows 다운로드는 제공되지 않습니다."
          },
          {
            "q": "Cloud 요금제가 꼭 필요한가요?",
            "a": "아니요. 로컬 모드는 무료이며 계정이 필요 없습니다. 웹사이트에 따르면 Cloud는 호스팅 전사, 자동 번역, 이메일 서식 기능을 더합니다."
          },
          {
            "q": "개발사에 어떻게 연락하나요?",
            "a": "웹사이트에 [hi@plainsay.app](mailto:hi@plainsay.app)이 안내되어 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Apple Silicon Mac이 있고 기기에서 실행할 수 있고 무료 로컬 모드가 있는 받아쓰기를 찾는다면 Plainsay를 살펴볼 만합니다. 클라이언트는 오픈 소스이며 Mac 밖으로 나가는 데이터도 표로 정리되어 있습니다. 모델을 따로 내려받아야 하고, 시스템 권한 세 가지가 필요하며, AI 다시 쓰기에는 본인의 제공업체가 필요하다는 점을 감안하세요. PromptQuorum은 정확도와 속도를 테스트하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Plainsay website](https://plainsay.app) — 제품 설명, 가격, 요구 사항(2026년 12월 25일 확인).",
          "[README](https://github.com/conrader/plainsay) — 설치, 데이터 흐름, 벤치마크(2026년 12월 25일 확인).",
          "[개인정보 처리방침](https://plainsay.app/privacy/) — 개인정보 처리자, 수신자, 보관 기간(2026년 12월 25일 확인).",
          "[이용약관](https://plainsay.app/terms/) — 사업자 정보와 Cloud 이용량(2026년 12월 25일 확인).",
          "[릴리스 0.2.41](https://github.com/conrader/plainsay/releases/tag/v0.2.41) — 공개일과 파일(2026년 12월 25일 확인).",
          "[커밋 기록](https://github.com/conrader/plainsay/commits/main) — 마지막 코드 변경(2026년 12월 25일 확인)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[VoiceInk Review](/ko/power-local-llm/voiceink-review) — 로컬 모델과 1회 결제 가격의 Mac 받아쓰기 앱.",
          "[Superwhisper Review](/ko/power-local-llm/superwhisper-review) — 여러 플랫폼에서 기기 내 모델과 클라우드 모델을 쓰는 받아쓰기 앱.",
          "[MacWhisper Review](/ko/power-local-llm/macwhisper-review) — 오디오 파일의 로컬 전사.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  },
}
