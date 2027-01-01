// FUTO Voice Input Review: Android speech-to-text app / voice keyboard add-on (maker says on-device processing), source-available under the FUTO Source First License 1.0
// Slug: futo-voice-input-review
// Facts read 2026-12-24 from voiceinput.futo.tech (site), the privacy policy (voiceinput.futo.org/VoiceInput/PrivacyPolicy, dated 2024-06-19, valid as of v1.3.4), the GitHub source mirror futo-org/voice-input
// (README, LICENSE.md, GitHub API, tags, app/build.gradle), the Google Play listing org.futo.voiceinput, pay2.futo.org, keyboard.futo.tech and futo.tech. Not hands-on tested, no network capture.
// Stale-project warning is OFF (last repository push 2026-11-19, tag v2.1 2026-11-12, Google Play update 2026-11-16).
// Local-example (R3): ja and ko FAQ/details notes name Japanese and Korean from the README language list (source: github.com/futo-org/voice-input README, 2026-12-24).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/futo-voice-input-review-hero-en.webp",
    "title": "FUTO Voice Input Review: Voice Typing for Your Keyboard",
    "seoTitle": "FUTO Voice Input Review: Voice Typing for Your Keyboard",
    "intro": "FUTO Voice Input is an Android app that adds speech-to-text to keyboards and apps that support Android voice input. According to the maker, it runs speech models entirely on the phone. This review covers features, licence, price and limits.",
    "metaDescription": "Keep your Android keyboard and add voice typing that, per the maker, runs on the phone. Setup, supported keyboards, models, price and licence.",
    "twitterDescription": "FUTO Voice Input: add on-phone voice typing to HeliBoard and other keyboards, per the maker. Setup and limits.",
    "audience": "Android users who want voice typing in their keyboard or apps, and who want to know what the maker says stays on the phone, what the licence allows and which keyboards work.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "futo voice input review",
    "targetKeywords": [
      "futo voice input review",
      "futo voice input offline",
      "android offline speech to text",
      "whisper voice typing android",
      "futo keyboard voice input"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**FUTO Voice Input lets you keep keyboards such as HeliBoard, FlorisBoard or AnySoftKeyboard and add voice typing that, according to the maker, runs entirely on your phone.** It is an Android app that plugs in through Android's voice input interfaces and supports Whisper, Parakeet and asr4all models. The code is published under the FUTO Source First License 1.0, which limits use to non-commercial purposes.",
    "quickAnswerTop": {
      "en": {
        "question": "Can I add private voice typing to the keyboard I already use?",
        "answer": "Yes, if it is one of the supported ones. FUTO Voice Input works with keyboards such as HeliBoard and FUTO Keyboard, and the maker says all processing is done on the device and recordings are never saved or sent anywhere. The privacy policy lists other network uses: update checks, model downloads, payment and crash reports. Gboard and Samsung Keyboard are not supported.",
        "bullets": [
          "The maker offers the app for download and asks for an optional one-time licence, listed at $7 on FUTO Pay and also valid for FUTO Keyboard.",
          "Android only; the README lists FUTO Keyboard and HeliBoard as supported and Gboard and Samsung Keyboard as not supported.",
          "Latest version read: v2.1; last repository update on 19 November 2026."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get FUTO Voice Input",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-futo-voice-input"
      },
      {
        "label": "Setup",
        "anchor": "setup"
      },
      {
        "label": "Models and Limits",
        "anchor": "model-and-limits"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Licence and Price",
        "anchor": "plans"
      },
      {
        "label": "Privacy and Limits",
        "anchor": "privacy"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "FUTO Voice Input is an Android speech-to-text app that, according to its maker, runs speech models entirely on the phone and plugs into other keyboards and apps."
          },
          {
            "type": "plain-terms",
            "text": "You install the app, download a speech model and choose it as the voice input of your keyboard; the spoken words are typed where your cursor is. According to the maker, the audio stays on the phone."
          }
        ],
        "items": [
          "Android only; the README lists keyboards that can use it, such as FUTO Keyboard and HeliBoard.",
          "Models: Whisper, Parakeet and asr4all, according to the README; the maker's keyboard page also names Nemotron.",
          "Licence: FUTO Source First License 1.0, source-available with non-commercial limits.",
          "Price: the maker offers an optional one-time licence, listed at $7 on FUTO Pay.",
          "Latest version read: v2.1; last repository update on 19 November 2026.",
          "The README says development has largely shifted to FUTO Keyboard, which has voice input built in."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the maker's website, privacy policy, store listing and repository. PromptQuorum has not installed or tested FUTO Voice Input."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get FUTO Voice Input",
        "content": [
          "**Install FUTO Voice Input from Google Play, from the maker's F-Droid repository or as a standalone APK; all three are linked from the official website.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[voiceinput.futo.tech](https://voiceinput.futo.tech/)"
          },
          {
            "Item": "Google Play",
            "Link": "[FUTO Voice Input on Google Play](https://play.google.com/store/apps/details?id=org.futo.voiceinput)"
          },
          {
            "Item": "Standalone APK",
            "Link": "[Standalone APK (about 70 MB)](https://voiceinput.futo.org/VoiceInput/standalone.apk)"
          },
          {
            "Item": "F-Droid repository",
            "Link": "[FUTO F-Droid repository](https://app.futo.org/fdroid/repo/)"
          },
          {
            "Item": "Source code",
            "Link": "[Source mirror on GitHub](https://github.com/futo-org/voice-input)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Privacy policy](https://voiceinput.futo.org/VoiceInput/PrivacyPolicy)"
          },
          {
            "Item": "Licence",
            "Link": "[FUTO Source First License 1.0](https://github.com/futo-org/voice-input/blob/master/LICENSE.md)"
          }
        ],
        "note": "The build file in the repository sets Android 7.0 (API level 24) as the minimum. The README describes four build variants: Play Store, standalone with auto-update, F-Droid and development. The privacy policy says the Google Play build does not check for updates itself."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "FUTO Voice Input"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "FUTO Voice Input": "v2.1 (website)"
          },
          {
            "Attribute": "Last repository update",
            "FUTO Voice Input": "19 November 2026 (GitHub)"
          },
          {
            "Attribute": "Licence",
            "FUTO Voice Input": "FUTO Source First License 1.0"
          },
          {
            "Attribute": "Platform",
            "FUTO Voice Input": "Android 7.0 or later (build file)"
          },
          {
            "Attribute": "Processing",
            "FUTO Voice Input": "On the phone, per the maker"
          },
          {
            "Attribute": "Price",
            "FUTO Voice Input": "Optional licence, $7 (FUTO Pay)"
          },
          {
            "Attribute": "Maker",
            "FUTO Voice Input": "FUTO Holdings, Inc. (licence file)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-futo-voice-input",
        "title": "What FUTO Voice Input Does",
        "content": [
          "**FUTO Voice Input adds speech-to-text to Android: you speak, and the text is typed into the app or keyboard you are using.** According to the README, it supports Android's speech-recognition intent, which some apps and keyboards use, and a voice input method that keyboards can open in place of the keyboard.",
          "The README lists keyboards that work with it: FUTO Keyboard, HeliBoard, FlorisBoard on newer releases, AnySoftKeyboard, Unexpected Keyboard (version 1.23 and later) and the AOSP keyboard. Grammarly Keyboard and Microsoft SwiftKey are listed as supported, and the README adds that users reported text sometimes not being inserted on SwiftKey. Gboard and Samsung Keyboard are listed as incompatible, and the SpeechRecognizer API is not supported yet.",
          "The maker's keyboard page says FUTO Keyboard has Whisper models built in, but asr4all and Nemotron currently need the separate FUTO Voice Input app. The README adds that development has largely shifted to FUTO Keyboard and that FUTO Voice Input stays available for use with other keyboards."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up FUTO Voice Input",
        "content": [
          "**Install the app, pick a supported keyboard and use its voice button.**"
        ],
        "numberedItems": [
          "Install the app from Google Play, the maker's F-Droid repository or the standalone APK on the [website](https://voiceinput.futo.tech/).",
          "Use a supported keyboard, for example HeliBoard, FUTO Keyboard or AnySoftKeyboard; the app's Help section touches on keyboard support.",
          "Let the app download a speech model when you choose one.",
          "Tap the voice button on your keyboard; the voice panel opens in place of the keyboard.",
          "With FUTO Keyboard, switch off its built-in voice input in its settings if you want it to use this app instead."
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "Models and Limits",
        "content": [
          "**FUTO Voice Input runs Whisper, Parakeet and asr4all speech models and downloads them on demand, according to the README.** The README credits OpenAI Whisper and the whisper.cpp project."
        ],
        "columns": [
          "Item",
          "What the project says",
          "Limit"
        ],
        "rows": [
          {
            "Item": "Models",
            "What the project says": "Whisper, Parakeet, asr4all",
            "Limit": "Downloaded on demand"
          },
          {
            "Item": "Languages",
            "What the project says": "17 listed for Whisper (README)",
            "Limit": "README: smaller models weaker on rarer languages"
          },
          {
            "Item": "Hardware",
            "What the project says": "No RAM figure stated",
            "Limit": "–"
          },
          {
            "Item": "Android",
            "What the project says": "Android 7.0 or later (build file)",
            "Limit": "No iPhone version"
          },
          {
            "Item": "Keyboards",
            "What the project says": "FUTO Keyboard, HeliBoard and others",
            "Limit": "Gboard, Samsung Keyboard not supported"
          }
        ],
        "note": "The README lists these languages for the Whisper models: English, Chinese, German, Spanish, Russian, French, Portuguese, Korean, Japanese, Turkish, Polish, Italian, Swedish, Dutch, Catalan, Finnish and Indonesian. It says only languages with more than 1,000 training hours are offered, and that Chinese output can mix traditional and simplified characters."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Dictate a message.** Tap the voice button on a supported keyboard and speak; the text is typed where the cursor is.",
          "**Speak inside apps.** Apps that use Android's speech recognition intent open a floating voice window.",
          "**Use other models.** asr4all is available through this app; the maker says FUTO Keyboard needs this app for asr4all and Nemotron.",
          "**Dictate in another language.** The README lists 17 languages for the Whisper models."
        ]
      },
      "pricing": {
        "id": "plans",
        "title": "Licence and Price",
        "content": [
          "**The code is published under the FUTO Source First License 1.0, and the maker offers the app for download with an optional one-time payment.** The licence text allows use and modification only for non-commercial purposes, so PromptQuorum lists it as source-available with non-commercial limits."
        ],
        "columns": [
          "Item",
          "What the maker says"
        ],
        "rows": [
          {
            "Item": "Licence",
            "What the maker says": "FUTO Source First License 1.0"
          },
          {
            "Item": "Use and changes",
            "What the maker says": "Non-commercial purposes only (licence text)"
          },
          {
            "Item": "Sharing",
            "What the maker says": "Only free of charge and non-commercial"
          },
          {
            "Item": "Payment code",
            "What the maker says": "Must stay in copies you share"
          },
          {
            "Item": "Optional licence",
            "What the maker says": "$7 on FUTO Pay; also valid for FUTO Keyboard"
          }
        ],
        "note": "The privacy policy says you may choose to pay if you find the app useful, and the website asks for a one-time payment under \"Help Us Keep Running\". The pages PromptQuorum read do not describe a feature that is locked without payment, and the Google Play listing shows in-app purchases. The price comes from pay2.futo.org, read on 24 December 2026."
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**According to the maker, microphone data is processed on the phone; the network is used for update checks, model downloads, payment and crash reports.**"
        ],
        "items": [
          "The Google Play listing says all processing is done completely offline on the device, that recordings are never saved or sent anywhere and that the app uses the internet only when you choose to download optional models.",
          "The privacy policy says microphone data is always processed on the device and never transmitted elsewhere.",
          "The policy lists external requests: update checks every two days (not on the Google Play build), model downloads at your choice, payment at your choice and crash reports at your choice. It says your IP address may be processed by service providers during these requests.",
          "According to the policy, payments on the standalone build are processed by Stripe, and the Google Play build includes Google's billing library.",
          "If you accept a crash report, device information and crash details are sent to the maker, according to the policy.",
          "The Google Play data safety section, filled in by the developer, says no data is collected and no data is shared with third parties.",
          "The privacy policy is dated 19 June 2024 and says it is valid as of version 1.3.4; the version read is 2.1.",
          "A voice input hears whatever you say, and the text goes to the app you type into, which has its own policy. If you record other people, check which consent rules apply to you. This is general information, not legal advice."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Expecting it in Gboard or Samsung Keyboard.** Both are hardcoded to their own voice input, per the README.",
          "**FUTO Keyboard ignores the app.** Its built-in voice input is used until you disable it in the keyboard settings.",
          "**User report, SwiftKey.** The README says users reported text sometimes not being inserted.",
          "**An app with no response.** The SpeechRecognizer API is not supported yet, per the README.",
          "**Rare languages on small models.** The README says accuracy is weaker where there was less training data."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "FUTO Voice Input vs. Alternatives",
        "content": [
          "These dictation tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "FUTO Voice Input",
            "Pick it when": "You want Android voice typing for your keyboard",
            "Price": "Optional $7 licence"
          },
          {
            "Tool": "[Superwhisper](/power-local-llm/superwhisper-review)",
            "Pick it when": "You want dictation on Android and desktop, local or cloud",
            "Price": "Free / Pro"
          },
          {
            "Tool": "[Notely Voice](/power-local-llm/notely-voice-review)",
            "Pick it when": "You want voice notes on Android and iPhone",
            "Price": "See review"
          },
          {
            "Tool": "[Handy](/power-local-llm/handy-review)",
            "Pick it when": "You want free open-source dictation on a desktop",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is FUTO Voice Input free?",
            "a": "According to the maker's pages, the app can be downloaded without payment, and the maker asks for an optional one-time licence, listed at $7 on FUTO Pay and also valid for FUTO Keyboard. The Google Play listing shows in-app purchases."
          },
          {
            "q": "Does FUTO Voice Input work offline?",
            "a": "According to the maker, yes: the Google Play listing says all processing is done offline on the device and that the app uses the internet only to download optional models. The privacy policy also lists update checks, payment and crash reports as network uses."
          },
          {
            "q": "Which keyboards work with it?",
            "a": "The README lists FUTO Keyboard, HeliBoard, FlorisBoard on newer releases, AnySoftKeyboard, Unexpected Keyboard (1.23 and later) and the AOSP keyboard as supported, plus Grammarly Keyboard and Microsoft SwiftKey. It lists Gboard and Samsung Keyboard as incompatible."
          },
          {
            "q": "Is FUTO Voice Input open source?",
            "a": "The code is public under the FUTO Source First License 1.0. According to the licence text, use and modification are allowed only for non-commercial purposes, so PromptQuorum lists it as source-available with non-commercial limits."
          },
          {
            "q": "Is FUTO Voice Input still maintained?",
            "a": "The repository was last updated on 19 November 2026 and the website lists version v2.1. The README says development has largely shifted to FUTO Keyboard, which has voice input built in, and that FUTO Voice Input will remain available."
          },
          {
            "q": "Which languages does it support?",
            "a": "The README lists 17 languages for the Whisper models, including English, German, French, Spanish, Japanese, Korean and Chinese, and says smaller models do worse on languages with fewer training hours."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "FUTO Voice Input suits Android users who want speech-to-text that, according to the maker, runs on the phone and plugs into a keyboard such as FUTO Keyboard or HeliBoard.",
          "The reservations: it is Android only, Gboard and Samsung Keyboard are not supported, the README says development has largely shifted to FUTO Keyboard, the privacy policy is dated 2024, the licence limits use to non-commercial purposes."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Official website](https://voiceinput.futo.tech/) — downloads, version v2.1 and licence offer.",
          "[Privacy policy](https://voiceinput.futo.org/VoiceInput/PrivacyPolicy) — data handling, dated 19 June 2024.",
          "[GitHub repository](https://github.com/futo-org/voice-input) — README, supported keyboards, models and languages.",
          "[Licence file](https://github.com/futo-org/voice-input/blob/master/LICENSE.md) — FUTO Source First License 1.0.",
          "[Google Play listing](https://play.google.com/store/apps/details?id=org.futo.voiceinput) — description, data safety section.",
          "[FUTO Pay](https://pay2.futo.org/) — price of the optional licence.",
          "[FUTO Keyboard](https://keyboard.futo.org/) — Whisper models, asr4all and Nemotron note.",
          "[FUTO](https://futo.tech/) — maker's website and address."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local LLM Voice and Audio Compared](/power-local-llm/local-llm-voice-audio-compared) — speech tools side by side.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "nugget": {
      "angle": "voice typing for the keyboard you keep",
      "fact": "The app plugs into third-party keyboards such as HeliBoard, FlorisBoard and AnySoftKeyboard and, per the maker, runs speech models on the phone.",
      "sourceUrl": "https://github.com/futo-org/voice-input#readme",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/futo-voice-input-review-hero-de.webp",
    "title": "FUTO Voice Input Review: Diktieren in Ihrer Tastatur",
    "seoTitle": "FUTO Voice Input Review: Diktieren in Ihrer Tastatur",
    "intro": "FUTO Voice Input ist eine Android-App, die Tastaturen und Apps mit Android-Spracheingabe um Sprache-zu-Text erweitert. Laut Hersteller laufen die Sprachmodelle vollständig auf dem Handy. Diese Rezension behandelt Funktionen, Lizenz, Preis und Grenzen.",
    "metaDescription": "Behalten Sie Ihre Android-Tastatur und ergänzen Sie Spracheingabe, die laut Anbieter auf dem Handy läuft. Einrichtung, Tastaturen, Preis und Lizenz.",
    "twitterDescription": "FUTO Voice Input: Spracheingabe auf dem Handy für HeliBoard und andere Tastaturen, laut Anbieter. Einrichtung und Grenzen.",
    "audience": "Android-Nutzer, die per Sprache in ihrer Tastatur oder in Apps tippen möchten und wissen wollen, was laut Hersteller auf dem Handy bleibt, was die Lizenz erlaubt und welche Tastaturen funktionieren.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "futo voice input review",
    "targetKeywords": [
      "futo voice input test",
      "futo voice input offline",
      "android offline spracheingabe",
      "whisper spracheingabe android",
      "futo keyboard spracheingabe"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Mit FUTO Voice Input behalten Sie Tastaturen wie HeliBoard, FlorisBoard oder AnySoftKeyboard und ergänzen eine Spracheingabe, die laut Anbieter vollständig auf Ihrem Handy läuft.** Die Android-App nutzt die Spracheingabe-Schnittstellen von Android und unterstützt Whisper-, Parakeet- und asr4all-Modelle. Der Code steht unter der FUTO Source First License 1.0, die die Nutzung auf nichtkommerzielle Zwecke beschränkt.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann ich meiner Tastatur eine private Spracheingabe hinzufügen?",
        "answer": "Ja, wenn sie unterstützt wird. FUTO Voice Input arbeitet mit Tastaturen wie HeliBoard und FUTO Keyboard, und laut Anbieter wird alles auf dem Gerät verarbeitet, Aufnahmen werden weder gespeichert noch versendet. Die Datenschutzerklärung nennt weitere Netzzugriffe: Update-Prüfung, Modell-Downloads, Zahlung und Absturzberichte. Gboard und Samsung-Tastatur werden nicht unterstützt.",
        "bullets": [
          "Der Hersteller bietet die App zum Download an und bittet um eine optionale einmalige Lizenz, bei FUTO Pay mit 7 $ gelistet und auch für FUTO Keyboard gültig.",
          "Nur Android; laut README werden FUTO Keyboard und HeliBoard unterstützt, Gboard und die Samsung-Tastatur nicht.",
          "Gelesene aktuelle Version: v2.1; letzte Repository-Aktualisierung am 19. November 2026."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "FUTO Voice Input holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-futo-voice-input"
      },
      {
        "label": "Einrichtung",
        "anchor": "setup"
      },
      {
        "label": "Modelle und Grenzen",
        "anchor": "model-and-limits"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Lizenz und Preis",
        "anchor": "plans"
      },
      {
        "label": "Datenschutz und Grenzen",
        "anchor": "privacy"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "FUTO Voice Input ist eine Android-App für Sprache-zu-Text, die laut Hersteller Sprachmodelle vollständig auf dem Handy ausführt und sich in andere Tastaturen und Apps einklinkt."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren die App, laden ein Sprachmodell herunter und wählen sie als Spracheingabe Ihrer Tastatur; das Gesprochene wird dort getippt, wo Ihr Cursor steht. Laut Hersteller bleibt das Audio auf dem Handy."
          }
        ],
        "items": [
          "Nur Android; die README nennt Tastaturen, die sie nutzen können, etwa FUTO Keyboard und HeliBoard.",
          "Modelle: Whisper, Parakeet und asr4all laut README; die Tastaturseite des Herstellers nennt außerdem Nemotron.",
          "Lizenz: FUTO Source First License 1.0, Quellcode einsehbar, aber mit nichtkommerziellen Grenzen.",
          "Preis: Der Hersteller bietet eine optionale einmalige Lizenz an, bei FUTO Pay mit 7 $ gelistet.",
          "Gelesene aktuelle Version: v2.1; letzte Repository-Aktualisierung am 19. November 2026.",
          "Laut README hat sich die Entwicklung weitgehend zu FUTO Keyboard verlagert, das Spracheingabe eingebaut hat."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Website, Datenschutzerklärung, Store-Eintrag und Repository des Anbieters. PromptQuorum hat FUTO Voice Input weder installiert noch getestet."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "FUTO Voice Input holen",
        "content": [
          "**Installieren Sie FUTO Voice Input über Google Play, über das F-Droid-Repository des Herstellers oder als eigenständige APK; alle drei Wege sind auf der offiziellen Website verlinkt.**"
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[voiceinput.futo.tech](https://voiceinput.futo.tech/)"
          },
          {
            "Angebot": "Google Play",
            "Link": "[FUTO Voice Input bei Google Play](https://play.google.com/store/apps/details?id=org.futo.voiceinput)"
          },
          {
            "Angebot": "Eigenständige APK",
            "Link": "[Eigenständige APK (etwa 70 MB)](https://voiceinput.futo.org/VoiceInput/standalone.apk)"
          },
          {
            "Angebot": "F-Droid-Repository",
            "Link": "[FUTO-F-Droid-Repository](https://app.futo.org/fdroid/repo/)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Quellcode-Spiegel auf GitHub](https://github.com/futo-org/voice-input)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung](https://voiceinput.futo.org/VoiceInput/PrivacyPolicy)"
          },
          {
            "Angebot": "Lizenz",
            "Link": "[FUTO Source First License 1.0](https://github.com/futo-org/voice-input/blob/master/LICENSE.md)"
          }
        ],
        "note": "Die Build-Datei im Repository setzt Android 7.0 (API-Level 24) als Minimum. Die README beschreibt vier Build-Varianten: Play Store, eigenständig mit automatischem Update, F-Droid und Entwicklung. Laut Datenschutzerklärung prüft die Google-Play-Version nicht selbst auf Updates."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "FUTO Voice Input"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "FUTO Voice Input": "v2.1 (Website)"
          },
          {
            "Merkmal": "Letzte Repository-Änderung",
            "FUTO Voice Input": "19. November 2026 (GitHub)"
          },
          {
            "Merkmal": "Lizenz",
            "FUTO Voice Input": "FUTO Source First License 1.0"
          },
          {
            "Merkmal": "Plattform",
            "FUTO Voice Input": "Android 7.0 oder neuer (Build-Datei)"
          },
          {
            "Merkmal": "Verarbeitung",
            "FUTO Voice Input": "Auf dem Handy, laut Hersteller"
          },
          {
            "Merkmal": "Preis",
            "FUTO Voice Input": "Optionale Lizenz, 7 $ (FUTO Pay)"
          },
          {
            "Merkmal": "Hersteller",
            "FUTO Voice Input": "FUTO Holdings, Inc. (Lizenzdatei)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-futo-voice-input",
        "title": "Was FUTO Voice Input kann",
        "content": [
          "**FUTO Voice Input ergänzt Android um Sprache-zu-Text: Sie sprechen, und der Text wird in die App oder Tastatur getippt, die Sie gerade nutzen.** Laut README unterstützt die App den Spracherkennungs-Intent von Android, den manche Apps und Tastaturen verwenden, sowie eine Spracheingabemethode, die Tastaturen anstelle der Tastatur öffnen können.",
          "Die README nennt Tastaturen, die damit funktionieren: FUTO Keyboard, HeliBoard, FlorisBoard in neueren Versionen, AnySoftKeyboard, Unexpected Keyboard (ab Version 1.23) und die AOSP-Tastatur. Grammarly Keyboard und Microsoft SwiftKey sind als unterstützt aufgeführt, und die README ergänzt, Nutzer hätten berichtet, dass bei SwiftKey Text manchmal nicht eingefügt werde. Gboard und die Samsung-Tastatur führt die README als inkompatibel auf, und die SpeechRecognizer-API wird noch nicht unterstützt.",
          "Laut der Tastaturseite des Herstellers hat FUTO Keyboard Whisper-Modelle eingebaut, asr4all und Nemotron brauchen aber derzeit die separate App FUTO Voice Input. Die README ergänzt, die Entwicklung habe sich weitgehend zu FUTO Keyboard verlagert, FUTO Voice Input bleibe für die Nutzung mit anderen Tastaturen verfügbar."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "FUTO Voice Input einrichten",
        "content": [
          "**App installieren, eine unterstützte Tastatur wählen und deren Mikrofontaste nutzen.**"
        ],
        "numberedItems": [
          "Installieren Sie die App über Google Play, das F-Droid-Repository des Anbieters oder die eigenständige APK auf der [Website](https://voiceinput.futo.tech/).",
          "Nutzen Sie eine unterstützte Tastatur, etwa HeliBoard, FUTO Keyboard oder AnySoftKeyboard; der Hilfebereich der App geht auf Tastaturen ein.",
          "Lassen Sie die App ein Sprachmodell herunterladen, wenn Sie eines wählen.",
          "Tippen Sie auf die Sprachtaste Ihrer Tastatur; das Sprachfeld öffnet sich anstelle der Tastatur.",
          "Bei FUTO Keyboard schalten Sie dessen eingebaute Spracheingabe in den Einstellungen ab, wenn es diese App nutzen soll."
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "Modelle und Grenzen",
        "content": [
          "**FUTO Voice Input führt laut README die Sprachmodelle Whisper, Parakeet und asr4all aus und lädt sie bei Bedarf herunter.** Die README nennt OpenAI Whisper und das Projekt whisper.cpp als Grundlage."
        ],
        "columns": [
          "Punkt",
          "Laut Projekt",
          "Grenze"
        ],
        "rows": [
          {
            "Punkt": "Modelle",
            "Laut Projekt": "Whisper, Parakeet, asr4all",
            "Grenze": "Download nach Bedarf"
          },
          {
            "Punkt": "Sprachen",
            "Laut Projekt": "17 für Whisper gelistet (README)",
            "Grenze": "README: kleine Modelle schwächer bei seltenen Sprachen"
          },
          {
            "Punkt": "Hardware",
            "Laut Projekt": "Kein RAM-Wert angegeben",
            "Grenze": "–"
          },
          {
            "Punkt": "Android",
            "Laut Projekt": "Android 7.0 oder neuer (Build-Datei)",
            "Grenze": "Keine iPhone-Version"
          },
          {
            "Punkt": "Tastaturen",
            "Laut Projekt": "FUTO Keyboard, HeliBoard und weitere",
            "Grenze": "Gboard, Samsung-Tastatur nicht unterstützt"
          }
        ],
        "note": "Die README nennt für die Whisper-Modelle diese Sprachen: Englisch, Chinesisch, Deutsch, Spanisch, Russisch, Französisch, Portugiesisch, Koreanisch, Japanisch, Türkisch, Polnisch, Italienisch, Schwedisch, Niederländisch, Katalanisch, Finnisch und Indonesisch. Es würden nur Sprachen mit mehr als 1.000 Trainingsstunden angeboten, und die chinesische Ausgabe könne traditionelle und vereinfachte Schriftzeichen mischen."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Nachricht diktieren.** Sprachtaste einer unterstützten Tastatur antippen und sprechen; der Text erscheint am Cursor.",
          "**In Apps sprechen.** Apps, die Androids Spracherkennungs-Intent nutzen, öffnen ein schwebendes Sprachfenster.",
          "**Weitere Modelle.** asr4all läuft über diese App; laut Anbieter braucht FUTO Keyboard sie für asr4all und Nemotron.",
          "**In anderen Sprachen diktieren.** Das README nennt 17 Sprachen für die Whisper-Modelle."
        ]
      },
      "pricing": {
        "id": "plans",
        "title": "Lizenz und Preis",
        "content": [
          "**Der Code steht unter der FUTO Source First License 1.0, und der Hersteller bietet die App zum Download mit einer optionalen einmaligen Zahlung an.** Laut Lizenztext sind Nutzung und Änderung nur zu nichtkommerziellen Zwecken erlaubt; PromptQuorum führt sie deshalb als „Source-available“ (Quellcode einsehbar) mit nichtkommerziellen Grenzen."
        ],
        "columns": [
          "Punkt",
          "Laut Hersteller"
        ],
        "rows": [
          {
            "Punkt": "Lizenz",
            "Laut Hersteller": "FUTO Source First License 1.0"
          },
          {
            "Punkt": "Nutzung und Änderung",
            "Laut Hersteller": "Nur nichtkommerziell (Lizenztext)"
          },
          {
            "Punkt": "Weitergabe",
            "Laut Hersteller": "Nur kostenlos und nichtkommerziell"
          },
          {
            "Punkt": "Zahlungsfunktion",
            "Laut Hersteller": "Muss in weitergegebenen Kopien bleiben"
          },
          {
            "Punkt": "Optionale Lizenz",
            "Laut Hersteller": "7 $ bei FUTO Pay; auch für FUTO Keyboard"
          }
        ],
        "note": "Laut Datenschutzerklärung können Sie sich für eine Zahlung entscheiden, wenn Sie die App nützlich finden, und die Website bittet unter „Help Us Keep Running“ um eine Einmalzahlung. Die von PromptQuorum gelesenen Seiten beschreiben keine Funktion, die ohne Zahlung gesperrt ist; der Google-Play-Eintrag zeigt In-App-Käufe. Der Preis stammt von pay2.futo.org, gelesen am 24. Dezember 2026."
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Hersteller werden Mikrofondaten auf dem Handy verarbeitet; das Netz dient für Update-Prüfung, Modell-Downloads, Zahlung und Absturzberichte.**"
        ],
        "items": [
          "Der Google-Play-Eintrag sagt, die gesamte Verarbeitung erfolge vollständig offline auf dem Gerät, Aufnahmen würden nie gespeichert oder irgendwohin gesendet, und die App nutze das Internet nur, wenn Sie optionale Modelle herunterladen.",
          "Die Datenschutzerklärung sagt, Mikrofondaten würden immer auf dem Gerät verarbeitet und nie anderswohin übertragen.",
          "Die Erklärung nennt externe Anfragen: Update-Prüfung alle zwei Tage (nicht in der Google-Play-Version), Modell-Downloads nach Ihrer Wahl, Zahlung nach Ihrer Wahl und Absturzberichte nach Ihrer Wahl. Ihre IP-Adresse könne dabei von Dienstleistern verarbeitet werden.",
          "Laut Erklärung wickelt Stripe Zahlungen in der eigenständigen Version ab, und die Google-Play-Version enthält die Abrechnungsbibliothek von Google.",
          "Wenn Sie einen Absturzbericht bestätigen, gehen Geräteinformationen und Absturzdetails an den Hersteller, so die Erklärung.",
          "Der Abschnitt „Datensicherheit“ bei Google Play, vom Entwickler ausgefüllt, sagt, es würden keine Daten erhoben und keine Daten an Dritte weitergegeben.",
          "Die Datenschutzerklärung ist auf den 19. Juni 2024 datiert und gilt laut eigener Angabe ab Version 1.3.4; gelesen wurde Version 2.1.",
          "Eine Spracheingabe hört alles, was Sie sagen, und der Text geht an die App, in die Sie tippen, für die eine eigene Datenschutzerklärung gilt. Wenn Sie andere Personen aufnehmen, prüfen Sie, welche Einwilligungsregeln für Sie gelten. Das ist eine allgemeine Information, keine Rechtsberatung."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Gboard oder Samsung-Tastatur erwarten.** Beide sind laut README fest an ihre eigene Spracheingabe gebunden.",
          "**FUTO Keyboard ignoriert die App.** Es nutzt die eingebaute Spracheingabe, bis Sie diese in den Tastatureinstellungen abschalten.",
          "**Nutzerbericht, SwiftKey.** Laut README wurde Text manchmal nicht eingefügt.",
          "**Eine App reagiert nicht.** Die SpeechRecognizer-API wird laut README noch nicht unterstützt.",
          "**Seltene Sprachen mit kleinen Modellen.** Laut README ist die Genauigkeit bei weniger Trainingsdaten schwächer."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "FUTO Voice Input im Vergleich",
        "content": [
          "Diese Diktier-Tools stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "FUTO Voice Input",
            "Wählen, wenn": "Sie Android-Spracheingabe für Ihre Tastatur wollen",
            "Preis": "Optionale Lizenz, 7 $"
          },
          {
            "Tool": "[Superwhisper](/de/power-local-llm/superwhisper-review)",
            "Wählen, wenn": "Sie Diktat auf Android und Desktop wollen, lokal oder Cloud",
            "Preis": "Gratis / Pro"
          },
          {
            "Tool": "[Notely Voice](/de/power-local-llm/notely-voice-review)",
            "Wählen, wenn": "Sie Sprachnotizen auf Android und iPhone wollen",
            "Preis": "Siehe Rezension"
          },
          {
            "Tool": "[Handy](/de/power-local-llm/handy-review)",
            "Wählen, wenn": "Sie kostenloses Open-Source-Diktat am Desktop wollen",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist FUTO Voice Input kostenlos?",
            "a": "Laut den Seiten des Herstellers lässt sich die App ohne Zahlung herunterladen, und der Hersteller bittet um eine optionale einmalige Lizenz, bei FUTO Pay mit 7 $ gelistet und auch für FUTO Keyboard gültig. Der Google-Play-Eintrag zeigt In-App-Käufe."
          },
          {
            "q": "Funktioniert FUTO Voice Input offline?",
            "a": "Laut Hersteller ja: Der Google-Play-Eintrag sagt, die gesamte Verarbeitung erfolge offline auf dem Gerät, und die App nutze das Internet nur zum Herunterladen optionaler Modelle. Die Datenschutzerklärung nennt außerdem Update-Prüfung, Zahlung und Absturzberichte als Netzwerknutzung."
          },
          {
            "q": "Mit welchen Tastaturen funktioniert die App?",
            "a": "Die README nennt FUTO Keyboard, HeliBoard, FlorisBoard in neueren Versionen, AnySoftKeyboard, Unexpected Keyboard (ab 1.23) und die AOSP-Tastatur als unterstützt, dazu Grammarly Keyboard und Microsoft SwiftKey. Gboard und die Samsung-Tastatur führt sie als inkompatibel auf."
          },
          {
            "q": "Ist FUTO Voice Input Open Source?",
            "a": "Der Code ist öffentlich unter der FUTO Source First License 1.0. Laut Lizenztext sind Nutzung und Änderung nur zu nichtkommerziellen Zwecken erlaubt; PromptQuorum führt sie daher als „Source-available“ (Quellcode einsehbar) mit nichtkommerziellen Grenzen."
          },
          {
            "q": "Wird FUTO Voice Input noch gepflegt?",
            "a": "Das Repository wurde zuletzt am 19. November 2026 aktualisiert, und die Website nennt Version v2.1. Laut README hat sich die Entwicklung weitgehend zu FUTO Keyboard verlagert, das Spracheingabe eingebaut hat; FUTO Voice Input bleibe verfügbar."
          },
          {
            "q": "Welche Sprachen unterstützt die App?",
            "a": "Die README nennt 17 Sprachen für die Whisper-Modelle, darunter Englisch, Deutsch, Französisch, Spanisch, Japanisch, Koreanisch und Chinesisch, und sagt, kleinere Modelle schnitten bei Sprachen mit weniger Trainingsstunden schlechter ab."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "FUTO Voice Input passt zu Android-Nutzern, die Sprache-zu-Text wollen, das laut Hersteller auf dem Handy läuft und sich in eine Tastatur wie FUTO Keyboard oder HeliBoard einklinkt.",
          "Die Vorbehalte: Es gibt die App nur für Android, Gboard und die Samsung-Tastatur werden nicht unterstützt, laut README hat sich die Entwicklung weitgehend zu FUTO Keyboard verlagert, die Datenschutzerklärung stammt von 2024, die Lizenz beschränkt die Nutzung auf nichtkommerzielle Zwecke."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Offizielle Website](https://voiceinput.futo.tech/) — Downloads, Version v2.1 und Lizenzangebot.",
          "[Datenschutzerklärung](https://voiceinput.futo.org/VoiceInput/PrivacyPolicy) — Datenverarbeitung, datiert auf den 19. Juni 2024.",
          "[GitHub-Repository](https://github.com/futo-org/voice-input) — README, unterstützte Tastaturen, Modelle und Sprachen.",
          "[Lizenzdatei](https://github.com/futo-org/voice-input/blob/master/LICENSE.md) — FUTO Source First License 1.0.",
          "[Google-Play-Eintrag](https://play.google.com/store/apps/details?id=org.futo.voiceinput) — Beschreibung, Abschnitt Datensicherheit.",
          "[FUTO Pay](https://pay2.futo.org/) — Preis der optionalen Lizenz.",
          "[FUTO Keyboard](https://keyboard.futo.org/) — Whisper-Modelle, Hinweis zu asr4all und Nemotron.",
          "[FUTO](https://futo.tech/) — Website und Adresse des Herstellers."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Lokale LLMs für Sprache und Audio im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared) — Sprach-Tools nebeneinander.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Tools."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/futo-voice-input-review-hero-es.webp",
    "title": "FUTO Voice Input reseña: dictado en tu teclado",
    "seoTitle": "FUTO Voice Input reseña: dictado en tu teclado",
    "intro": "FUTO Voice Input es una app de Android que añade voz a texto a teclados y apps compatibles con la entrada de voz de Android. Según el fabricante, ejecuta los modelos de voz por completo en el teléfono. Esta reseña cubre funciones, licencia, precio y límites.",
    "metaDescription": "Conserva tu teclado Android y añade dictado que, según el fabricante, funciona en el teléfono. Instalación, teclados, modelos, precio y licencia.",
    "twitterDescription": "FUTO Voice Input: dictado en el teléfono para HeliBoard y otros teclados, según el fabricante. Instalación y límites.",
    "audience": "Usuarios de Android que quieren dictar en su teclado o en sus apps y quieren saber qué dice el fabricante que se queda en el teléfono, qué permite la licencia y qué teclados funcionan.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "futo voice input review",
    "targetKeywords": [
      "reseña futo voice input",
      "futo voice input sin conexión",
      "voz a texto offline android",
      "dictado whisper android",
      "futo keyboard entrada de voz"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Con FUTO Voice Input conservas teclados como HeliBoard, FlorisBoard o AnySoftKeyboard y añades un dictado que, según el fabricante, funciona por completo en tu teléfono.** Es una app Android que se conecta mediante las interfaces de entrada de voz de Android y admite modelos Whisper, Parakeet y asr4all. El código se publica bajo la FUTO Source First License 1.0, que limita el uso a fines no comerciales.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puedo añadir dictado privado al teclado que ya uso?",
        "answer": "Sí, si es uno de los compatibles. FUTO Voice Input funciona con teclados como HeliBoard y FUTO Keyboard, y el fabricante dice que todo se procesa en el dispositivo y que las grabaciones no se guardan ni se envían. La política de privacidad enumera otros usos de red: actualizaciones, modelos, pagos e informes de fallos. Gboard y el teclado de Samsung no son compatibles.",
        "bullets": [
          "El fabricante ofrece la app para descargar y pide una licencia opcional de pago único, listada a 7 $ en FUTO Pay y válida también para FUTO Keyboard.",
          "Solo Android; el README indica que FUTO Keyboard y HeliBoard son compatibles y que Gboard y el teclado de Samsung no.",
          "Última versión leída: v2.1; última actualización del repositorio el 19 de noviembre de 2026."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtener FUTO Voice Input",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-futo-voice-input"
      },
      {
        "label": "Instalación",
        "anchor": "setup"
      },
      {
        "label": "Modelos y límites",
        "anchor": "model-and-limits"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Licencia y precio",
        "anchor": "plans"
      },
      {
        "label": "Privacidad y límites",
        "anchor": "privacy"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "FUTO Voice Input es una app de voz a texto para Android que, según su fabricante, ejecuta los modelos de voz por completo en el teléfono y se integra con otros teclados y apps."
          },
          {
            "type": "plain-terms",
            "text": "Instalas la app, descargas un modelo de voz y lo eliges como entrada de voz de tu teclado; las palabras dichas se escriben donde está el cursor. Según el fabricante, el audio se queda en el teléfono."
          }
        ],
        "items": [
          "Solo Android; el README enumera teclados que pueden usarla, como FUTO Keyboard y HeliBoard.",
          "Modelos: Whisper, Parakeet y asr4all según el README; la página del teclado del fabricante nombra además Nemotron.",
          "Licencia: FUTO Source First License 1.0, código fuente disponible con límites no comerciales.",
          "Precio: el fabricante ofrece una licencia opcional de pago único, listada a 7 $ en FUTO Pay.",
          "Última versión leída: v2.1; última actualización del repositorio el 19 de noviembre de 2026.",
          "El README dice que el desarrollo se ha desplazado en gran parte a FUTO Keyboard, que incluye entrada de voz."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el sitio web, la política de privacidad, la ficha de la tienda y el repositorio del fabricante. PromptQuorum no ha instalado ni probado FUTO Voice Input."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener FUTO Voice Input",
        "content": [
          "**Instala FUTO Voice Input desde Google Play, desde el repositorio F-Droid del fabricante o como APK independiente; los tres enlaces están en el sitio web oficial.**"
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[voiceinput.futo.tech](https://voiceinput.futo.tech/)"
          },
          {
            "Elemento": "Google Play",
            "Enlace": "[FUTO Voice Input en Google Play](https://play.google.com/store/apps/details?id=org.futo.voiceinput)"
          },
          {
            "Elemento": "APK independiente",
            "Enlace": "[APK independiente (unos 70 MB)](https://voiceinput.futo.org/VoiceInput/standalone.apk)"
          },
          {
            "Elemento": "Repositorio F-Droid",
            "Enlace": "[Repositorio F-Droid de FUTO](https://app.futo.org/fdroid/repo/)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Espejo del código en GitHub](https://github.com/futo-org/voice-input)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad](https://voiceinput.futo.org/VoiceInput/PrivacyPolicy)"
          },
          {
            "Elemento": "Licencia",
            "Enlace": "[FUTO Source First License 1.0](https://github.com/futo-org/voice-input/blob/master/LICENSE.md)"
          }
        ],
        "note": "El archivo de compilación del repositorio fija Android 7.0 (nivel de API 24) como mínimo. El README describe cuatro variantes de compilación: Play Store, independiente con actualización automática, F-Droid y desarrollo. Según la política de privacidad, la versión de Google Play no comprueba las actualizaciones por sí misma."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "FUTO Voice Input"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "FUTO Voice Input": "v2.1 (sitio web)"
          },
          {
            "Atributo": "Última actualización del repositorio",
            "FUTO Voice Input": "19 de noviembre de 2026 (GitHub)"
          },
          {
            "Atributo": "Licencia",
            "FUTO Voice Input": "FUTO Source First License 1.0"
          },
          {
            "Atributo": "Plataforma",
            "FUTO Voice Input": "Android 7.0 o posterior (compilación)"
          },
          {
            "Atributo": "Procesamiento",
            "FUTO Voice Input": "En el teléfono, según el fabricante"
          },
          {
            "Atributo": "Precio",
            "FUTO Voice Input": "Licencia opcional, 7 $ (FUTO Pay)"
          },
          {
            "Atributo": "Fabricante",
            "FUTO Voice Input": "FUTO Holdings, Inc. (licencia)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-futo-voice-input",
        "title": "Qué hace FUTO Voice Input",
        "content": [
          "**FUTO Voice Input añade voz a texto a Android: hablas y el texto se escribe en la app o el teclado que estés usando.** Según el README, admite el intent de reconocimiento de voz de Android, que usan algunas apps y teclados, y un método de entrada de voz que los teclados pueden abrir en lugar del teclado.",
          "El README enumera los teclados que funcionan con ella: FUTO Keyboard, HeliBoard, FlorisBoard en versiones recientes, AnySoftKeyboard, Unexpected Keyboard (desde la versión 1.23) y el teclado AOSP. Grammarly Keyboard y Microsoft SwiftKey figuran como compatibles, y el README añade que los usuarios informaron de que a veces el texto no se inserta en SwiftKey. Gboard y el teclado de Samsung figuran como incompatibles, y la API SpeechRecognizer aún no es compatible.",
          "La página del teclado del fabricante dice que FUTO Keyboard trae modelos Whisper integrados, pero asr4all y Nemotron necesitan por ahora la app independiente FUTO Voice Input. El README añade que el desarrollo se ha desplazado en gran parte a FUTO Keyboard y que FUTO Voice Input seguirá disponible para usarla con otros teclados."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar FUTO Voice Input",
        "content": [
          "**Instala la app, elige un teclado compatible y usa su botón de voz.**"
        ],
        "numberedItems": [
          "Instala la app desde Google Play, el repositorio F-Droid del fabricante o el APK independiente de la [web](https://voiceinput.futo.tech/).",
          "Usa un teclado compatible, por ejemplo HeliBoard, FUTO Keyboard o AnySoftKeyboard; la ayuda de la app trata los teclados.",
          "Deja que la app descargue un modelo de voz cuando elijas uno.",
          "Toca el botón de voz del teclado: el panel de voz se abre en su lugar.",
          "Con FUTO Keyboard, desactiva su dictado integrado en los ajustes si quieres que use esta app."
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "Modelos y límites",
        "content": [
          "**FUTO Voice Input ejecuta los modelos de voz Whisper, Parakeet y asr4all y los descarga bajo demanda, según el README.** El README cita a OpenAI Whisper y al proyecto whisper.cpp."
        ],
        "columns": [
          "Elemento",
          "Según el proyecto",
          "Límite"
        ],
        "rows": [
          {
            "Elemento": "Modelos",
            "Según el proyecto": "Whisper, Parakeet, asr4all",
            "Límite": "Se descargan a demanda"
          },
          {
            "Elemento": "Idiomas",
            "Según el proyecto": "17 listados para Whisper (README)",
            "Límite": "README: modelos pequeños peores en idiomas raros"
          },
          {
            "Elemento": "Hardware",
            "Según el proyecto": "Sin cifra de RAM indicada",
            "Límite": "–"
          },
          {
            "Elemento": "Android",
            "Según el proyecto": "Android 7.0 o posterior (compilación)",
            "Límite": "Sin versión para iPhone"
          },
          {
            "Elemento": "Teclados",
            "Según el proyecto": "FUTO Keyboard, HeliBoard y otros",
            "Límite": "Gboard y teclado de Samsung no compatibles"
          }
        ],
        "note": "El README enumera estos idiomas para los modelos Whisper: inglés, chino, alemán, español, ruso, francés, portugués, coreano, japonés, turco, polaco, italiano, sueco, neerlandés, catalán, finés e indonesio. Dice que solo se ofrecen idiomas con más de 1.000 horas de entrenamiento y que la salida en chino puede mezclar caracteres tradicionales y simplificados."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Dictar un mensaje.** Toca el botón de voz de un teclado compatible y habla; el texto aparece en el cursor.",
          "**Hablar dentro de apps.** Las que usan el intent de reconocimiento de voz de Android abren una ventana flotante.",
          "**Otros modelos.** asr4all se usa mediante esta app; el fabricante dice que FUTO Keyboard la necesita para asr4all y Nemotron.",
          "**Dictar en otro idioma.** El README enumera 17 idiomas para los modelos Whisper."
        ]
      },
      "pricing": {
        "id": "plans",
        "title": "Licencia y precio",
        "content": [
          "**El código se publica bajo la FUTO Source First License 1.0 y el fabricante ofrece la app para descargar con un pago único opcional.** Según el texto de la licencia, el uso y la modificación solo se permiten con fines no comerciales, por lo que PromptQuorum la lista como código fuente disponible con límites no comerciales."
        ],
        "columns": [
          "Elemento",
          "Según el fabricante"
        ],
        "rows": [
          {
            "Elemento": "Licencia",
            "Según el fabricante": "FUTO Source First License 1.0"
          },
          {
            "Elemento": "Uso y cambios",
            "Según el fabricante": "Solo no comercial (texto de la licencia)"
          },
          {
            "Elemento": "Distribución",
            "Según el fabricante": "Solo gratis y no comercial"
          },
          {
            "Elemento": "Código de pago",
            "Según el fabricante": "Debe mantenerse en las copias que compartas"
          },
          {
            "Elemento": "Licencia opcional",
            "Según el fabricante": "7 $ en FUTO Pay; válida también para FUTO Keyboard"
          }
        ],
        "note": "La política de privacidad dice que puedes elegir pagar si te resulta útil, y el sitio web pide un pago único en «Help Us Keep Running». Las páginas que leyó PromptQuorum no describen ninguna función bloqueada sin pago, y la ficha de Google Play muestra compras dentro de la app. El precio procede de pay2.futo.org, leído el 24 de diciembre de 2026. Los precios en tu país pueden variar según impuestos locales."
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según el fabricante, los datos del micrófono se procesan en el teléfono; la red se usa para comprobar actualizaciones, descargar modelos, pagar y enviar informes de fallos.**"
        ],
        "items": [
          "La ficha de Google Play dice que todo el procesamiento se hace por completo sin conexión en el dispositivo, que las grabaciones nunca se guardan ni se envían a ningún sitio y que la app usa internet solo cuando eliges descargar modelos opcionales.",
          "La política de privacidad dice que los datos del micrófono siempre se procesan en el dispositivo y nunca se transmiten a otro lugar.",
          "La política enumera solicitudes externas: comprobación de actualizaciones cada dos días (no en la versión de Google Play), descarga de modelos a tu elección, pago a tu elección e informes de fallos a tu elección. Dice que tu dirección IP puede ser procesada por proveedores de servicios durante esas solicitudes.",
          "Según la política, los pagos en la versión independiente los procesa Stripe, y la versión de Google Play incluye la biblioteca de facturación de Google.",
          "Si aceptas enviar un informe de fallo, se envían al fabricante información del dispositivo y detalles del fallo, según la política.",
          "La sección de seguridad de los datos de Google Play, rellenada por el desarrollador, dice que no se recopilan datos y que no se comparten datos con terceros.",
          "La política de privacidad está fechada el 19 de junio de 2024 y dice que es válida desde la versión 1.3.4; la versión leída es la 2.1.",
          "Una entrada de voz oye todo lo que dices, y el texto va a la app en la que escribes, que tiene su propia política. Si grabas a otras personas, comprueba qué normas de consentimiento se aplican en tu caso. Es información general, no asesoramiento jurídico."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Esperarlo en Gboard o en el teclado Samsung.** Según el README, ambos usan solo su propia entrada de voz.",
          "**FUTO Keyboard ignora la app.** Usa su dictado integrado hasta que lo desactives en los ajustes del teclado.",
          "**Informe de usuarios, SwiftKey.** El README indica que a veces el texto no se inserta.",
          "**Una app que no responde.** La API SpeechRecognizer aún no se admite, según el README.",
          "**Idiomas poco frecuentes con modelos pequeños.** Según el README, la precisión baja con menos datos de entrenamiento."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "FUTO Voice Input frente a alternativas",
        "content": [
          "Estas herramientas de dictado también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela cuando",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "FUTO Voice Input",
            "Elígela cuando": "Quieres dictar en Android con tu teclado",
            "Precio": "Licencia opcional, 7 $"
          },
          {
            "Herramienta": "[Superwhisper](/es/power-local-llm/superwhisper-review)",
            "Elígela cuando": "Quieres dictar en Android y escritorio, local o nube",
            "Precio": "Gratis / Pro"
          },
          {
            "Herramienta": "[Notely Voice](/es/power-local-llm/notely-voice-review)",
            "Elígela cuando": "Quieres notas de voz en Android y iPhone",
            "Precio": "Ver reseña"
          },
          {
            "Herramienta": "[Handy](/es/power-local-llm/handy-review)",
            "Elígela cuando": "Quieres dictado gratuito de código abierto en escritorio",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿FUTO Voice Input es gratis?",
            "a": "Según las páginas del fabricante, la app se puede descargar sin pagar y el fabricante pide una licencia opcional de pago único, listada a 7 $ en FUTO Pay y válida también para FUTO Keyboard. La ficha de Google Play muestra compras dentro de la app."
          },
          {
            "q": "¿FUTO Voice Input funciona sin conexión?",
            "a": "Según el fabricante, sí: la ficha de Google Play dice que todo el procesamiento se hace sin conexión en el dispositivo y que la app usa internet solo para descargar modelos opcionales. La política de privacidad enumera además la comprobación de actualizaciones, el pago y los informes de fallos como usos de la red."
          },
          {
            "q": "¿Con qué teclados funciona?",
            "a": "El README indica como compatibles FUTO Keyboard, HeliBoard, FlorisBoard en versiones recientes, AnySoftKeyboard, Unexpected Keyboard (1.23 o posterior) y el teclado AOSP, además de Grammarly Keyboard y Microsoft SwiftKey. Indica que Gboard y el teclado de Samsung son incompatibles."
          },
          {
            "q": "¿FUTO Voice Input es de código abierto?",
            "a": "El código es público bajo la FUTO Source First License 1.0. Según el texto de la licencia, el uso y la modificación solo se permiten con fines no comerciales, por lo que PromptQuorum la lista como código fuente disponible con límites no comerciales."
          },
          {
            "q": "¿FUTO Voice Input sigue en desarrollo?",
            "a": "El repositorio se actualizó por última vez el 19 de noviembre de 2026 y el sitio web indica la versión v2.1. El README dice que el desarrollo se ha desplazado en gran parte a FUTO Keyboard, que incluye entrada de voz, y que FUTO Voice Input seguirá disponible."
          },
          {
            "q": "¿Qué idiomas admite?",
            "a": "El README enumera 17 idiomas para los modelos Whisper, entre ellos inglés, alemán, francés, español, japonés, coreano y chino, y dice que los modelos pequeños rinden peor en idiomas con menos horas de entrenamiento."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "FUTO Voice Input encaja con usuarios de Android que quieren voz a texto que, según el fabricante, se ejecuta en el teléfono y se integra con un teclado como FUTO Keyboard o HeliBoard.",
          "Las reservas: solo existe para Android, Gboard y el teclado de Samsung no son compatibles, el README dice que el desarrollo se ha desplazado en gran parte a FUTO Keyboard, la política de privacidad es de 2024, la licencia limita el uso a fines no comerciales."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web oficial](https://voiceinput.futo.tech/) — descargas, versión v2.1 y oferta de licencia.",
          "[Política de privacidad](https://voiceinput.futo.org/VoiceInput/PrivacyPolicy) — tratamiento de datos, fechada el 19 de junio de 2024.",
          "[Repositorio de GitHub](https://github.com/futo-org/voice-input) — README, teclados compatibles, modelos e idiomas.",
          "[Archivo de licencia](https://github.com/futo-org/voice-input/blob/master/LICENSE.md) — FUTO Source First License 1.0.",
          "[Ficha de Google Play](https://play.google.com/store/apps/details?id=org.futo.voiceinput) — descripción y sección de seguridad de los datos.",
          "[FUTO Pay](https://pay2.futo.org/) — precio de la licencia opcional.",
          "[FUTO Keyboard](https://keyboard.futo.org/) — modelos Whisper y nota sobre asr4all y Nemotron.",
          "[FUTO](https://futo.tech/) — sitio web y dirección del fabricante."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[LLM locales de voz y audio: comparativa](/es/power-local-llm/local-llm-voice-audio-compared) — herramientas de voz lado a lado.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/futo-voice-input-review-hero-fr.webp",
    "title": "Avis FUTO Voice Input : la dictée dans votre clavier",
    "seoTitle": "Avis FUTO Voice Input : la dictée dans votre clavier",
    "intro": "FUTO Voice Input est une appli Android qui ajoute la reconnaissance vocale aux claviers et applis compatibles avec la saisie vocale d’Android. Selon l’éditeur, elle exécute les modèles vocaux entièrement sur le téléphone. Cet article couvre les fonctions, la licence, le prix et les limites.",
    "metaDescription": "Gardez votre clavier Android et ajoutez une dictée qui, selon l’éditeur, tourne sur le téléphone. Installation, claviers, modèles, prix et licence.",
    "twitterDescription": "FUTO Voice Input : la dictée sur le téléphone pour HeliBoard et d’autres claviers, selon l’éditeur. Installation et limites.",
    "audience": "Utilisateurs d’Android qui veulent dicter dans leur clavier ou leurs applis et savoir ce qui, selon l’éditeur, reste sur le téléphone, ce que permet la licence et quels claviers fonctionnent.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "futo voice input review",
    "targetKeywords": [
      "test futo voice input",
      "futo voice input hors ligne",
      "saisie vocale hors ligne android",
      "dictée whisper android",
      "futo keyboard saisie vocale"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Avec FUTO Voice Input, vous gardez un clavier comme HeliBoard, FlorisBoard ou AnySoftKeyboard et ajoutez une saisie vocale qui, selon l’éditeur, tourne entièrement sur votre téléphone.** Cette application Android passe par les interfaces de saisie vocale d’Android et prend en charge les modèles Whisper, Parakeet et asr4all. Le code est publié sous FUTO Source First License 1.0, qui limite l’usage à des fins non commerciales.",
    "quickAnswerTop": {
      "fr": {
        "question": "Puis-je ajouter une dictée privée à mon clavier ?",
        "answer": "Oui, s’il est pris en charge. FUTO Voice Input fonctionne avec des claviers comme HeliBoard et FUTO Keyboard, et l’éditeur indique que tout est traité sur l’appareil et que les enregistrements ne sont ni conservés ni envoyés. La politique de confidentialité cite d’autres usages du réseau : mises à jour, modèles, paiement et rapports de plantage. Gboard et le clavier Samsung ne sont pas pris en charge.",
        "bullets": [
          "L’éditeur propose l’appli en téléchargement et demande une licence facultative à paiement unique, affichée à 7 $ sur FUTO Pay et valable aussi pour FUTO Keyboard.",
          "Android uniquement ; le README indique que FUTO Keyboard et HeliBoard sont pris en charge, mais pas Gboard ni le clavier Samsung.",
          "Dernière version lue : v2.1 ; dernière mise à jour du dépôt le 19 novembre 2026."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir FUTO Voice Input",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait l’appli",
        "anchor": "what-is-futo-voice-input"
      },
      {
        "label": "Installation",
        "anchor": "setup"
      },
      {
        "label": "Modèles et limites",
        "anchor": "model-and-limits"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Licence et prix",
        "anchor": "plans"
      },
      {
        "label": "Confidentialité et limites",
        "anchor": "privacy"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "label": "Lectures associées",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "FUTO Voice Input est une appli Android de reconnaissance vocale qui, selon son éditeur, exécute les modèles vocaux entièrement sur le téléphone et s’intègre à d’autres claviers et applis."
          },
          {
            "type": "plain-terms",
            "text": "Vous installez l’appli, téléchargez un modèle vocal et le choisissez comme saisie vocale de votre clavier ; les mots prononcés sont saisis là où se trouve le curseur. Selon l’éditeur, l’audio reste sur le téléphone."
          }
        ],
        "items": [
          "Android uniquement ; le README cite des claviers compatibles, comme FUTO Keyboard et HeliBoard.",
          "Modèles : Whisper, Parakeet et asr4all d’après le README ; la page clavier de l’éditeur cite aussi Nemotron.",
          "Licence : FUTO Source First License 1.0, code source consultable avec des limites non commerciales.",
          "Prix : l’éditeur propose une licence facultative à paiement unique, affichée à 7 $ sur FUTO Pay.",
          "Dernière version lue : v2.1 ; dernière mise à jour du dépôt le 19 novembre 2026.",
          "Le README indique que le développement s’est surtout déplacé vers FUTO Keyboard, qui intègre la saisie vocale."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Fondé sur le site, la politique de confidentialité, la fiche de la boutique et le dépôt de l’éditeur. PromptQuorum n’a ni installé ni testé FUTO Voice Input."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir FUTO Voice Input",
        "content": [
          "**Installez FUTO Voice Input depuis Google Play, depuis le dépôt F-Droid de l’éditeur ou en APK autonome ; les trois sont liés depuis le site officiel.**"
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[voiceinput.futo.tech](https://voiceinput.futo.tech/)"
          },
          {
            "Élément": "Google Play",
            "Lien": "[FUTO Voice Input sur Google Play](https://play.google.com/store/apps/details?id=org.futo.voiceinput)"
          },
          {
            "Élément": "APK autonome",
            "Lien": "[APK autonome (environ 70 Mo)](https://voiceinput.futo.org/VoiceInput/standalone.apk)"
          },
          {
            "Élément": "Dépôt F-Droid",
            "Lien": "[Dépôt F-Droid de FUTO](https://app.futo.org/fdroid/repo/)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Miroir du code sur GitHub](https://github.com/futo-org/voice-input)"
          },
          {
            "Élément": "Confidentialité",
            "Lien": "[Politique de confidentialité](https://voiceinput.futo.org/VoiceInput/PrivacyPolicy)"
          },
          {
            "Élément": "Licence",
            "Lien": "[FUTO Source First License 1.0](https://github.com/futo-org/voice-input/blob/master/LICENSE.md)"
          }
        ],
        "note": "Le fichier de compilation du dépôt fixe Android 7.0 (niveau d’API 24) comme minimum. Le README décrit quatre variantes de compilation : Play Store, autonome avec mise à jour automatique, F-Droid et développement. Selon la politique de confidentialité, la version Google Play ne vérifie pas elle-même les mises à jour."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "FUTO Voice Input"
        ],
        "rows": [
          {
            "Critère": "Version",
            "FUTO Voice Input": "v2.1 (site web)"
          },
          {
            "Critère": "Dernière mise à jour du dépôt",
            "FUTO Voice Input": "19 novembre 2026 (GitHub)"
          },
          {
            "Critère": "Licence",
            "FUTO Voice Input": "FUTO Source First License 1.0"
          },
          {
            "Critère": "Plateforme",
            "FUTO Voice Input": "Android 7.0 ou plus (compilation)"
          },
          {
            "Critère": "Traitement",
            "FUTO Voice Input": "Sur le téléphone, selon l’éditeur"
          },
          {
            "Critère": "Prix",
            "FUTO Voice Input": "Licence facultative, 7 $ (FUTO Pay)"
          },
          {
            "Critère": "Éditeur",
            "FUTO Voice Input": "FUTO Holdings, Inc. (licence)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-futo-voice-input",
        "title": "Ce que fait FUTO Voice Input",
        "content": [
          "**FUTO Voice Input ajoute la reconnaissance vocale à Android : vous parlez, et le texte est saisi dans l’appli ou le clavier que vous utilisez.** Selon le README, elle prend en charge l’intent de reconnaissance vocale d’Android, utilisé par certaines applis et certains claviers, ainsi qu’une méthode de saisie vocale que les claviers peuvent ouvrir à la place du clavier.",
          "Le README cite les claviers compatibles : FUTO Keyboard, HeliBoard, FlorisBoard dans ses versions récentes, AnySoftKeyboard, Unexpected Keyboard (à partir de la version 1.23) et le clavier AOSP. Grammarly Keyboard et Microsoft SwiftKey sont indiqués comme pris en charge, et le README ajoute que des utilisateurs ont signalé que le texte n’est parfois pas inséré sur SwiftKey. Gboard et le clavier Samsung sont indiqués comme incompatibles, et l’API SpeechRecognizer n’est pas encore prise en charge.",
          "La page clavier de l’éditeur indique que FUTO Keyboard intègre des modèles Whisper, mais qu’asr4all et Nemotron exigent pour l’instant l’appli séparée FUTO Voice Input. Le README ajoute que le développement s’est surtout déplacé vers FUTO Keyboard et que FUTO Voice Input reste disponible pour une utilisation avec d’autres claviers."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer FUTO Voice Input",
        "content": [
          "**Installez l’application, choisissez un clavier compatible et utilisez sa touche vocale.**"
        ],
        "numberedItems": [
          "Installez l’application depuis Google Play, le dépôt F-Droid de l’éditeur ou l’APK autonome du [site](https://voiceinput.futo.tech/).",
          "Utilisez un clavier compatible, par exemple HeliBoard, FUTO Keyboard ou AnySoftKeyboard ; la section d’aide de l’application aborde les claviers.",
          "Laissez l’application télécharger un modèle vocal quand vous en choisissez un.",
          "Touchez la touche vocale du clavier : le panneau vocal s’ouvre à la place du clavier.",
          "Avec FUTO Keyboard, désactivez sa dictée intégrée dans ses réglages s’il doit utiliser cette application."
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "Modèles et limites",
        "content": [
          "**FUTO Voice Input exécute les modèles vocaux Whisper, Parakeet et asr4all et les télécharge à la demande, d’après le README.** Le README cite OpenAI Whisper et le projet whisper.cpp."
        ],
        "columns": [
          "Élément",
          "Selon le projet",
          "Limite"
        ],
        "rows": [
          {
            "Élément": "Modèles",
            "Selon le projet": "Whisper, Parakeet, asr4all",
            "Limite": "Téléchargés à la demande"
          },
          {
            "Élément": "Langues",
            "Selon le projet": "17 listées pour Whisper (README)",
            "Limite": "README : petits modèles plus faibles, langues rares"
          },
          {
            "Élément": "Matériel",
            "Selon le projet": "Aucune valeur de RAM indiquée",
            "Limite": "–"
          },
          {
            "Élément": "Android",
            "Selon le projet": "Android 7.0 ou plus (compilation)",
            "Limite": "Pas de version iPhone"
          },
          {
            "Élément": "Claviers",
            "Selon le projet": "FUTO Keyboard, HeliBoard et autres",
            "Limite": "Gboard, clavier Samsung non pris en charge"
          }
        ],
        "note": "Le README liste ces langues pour les modèles Whisper : anglais, chinois, allemand, espagnol, russe, français, portugais, coréen, japonais, turc, polonais, italien, suédois, néerlandais, catalan, finnois et indonésien. Il précise que seules les langues de plus de 1 000 heures d’entraînement sont proposées et que la sortie en chinois peut mélanger caractères traditionnels et simplifiés."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Dicter un message.** Touchez la touche vocale d’un clavier compatible et parlez ; le texte s’écrit au curseur.",
          "**Parler dans les applications.** Celles qui utilisent l’intent de reconnaissance vocale d’Android ouvrent une fenêtre flottante.",
          "**Autres modèles.** asr4all passe par cette application ; l’éditeur indique que FUTO Keyboard en a besoin pour asr4all et Nemotron.",
          "**Dicter dans une autre langue.** Le README liste 17 langues pour les modèles Whisper."
        ]
      },
      "pricing": {
        "id": "plans",
        "title": "Licence et prix",
        "content": [
          "**Le code est publié sous la FUTO Source First License 1.0, et l’éditeur propose l’appli en téléchargement avec un paiement unique facultatif.** Selon le texte de la licence, l’usage et la modification ne sont permis qu’à des fins non commerciales ; PromptQuorum la classe donc comme code source consultable avec des limites non commerciales."
        ],
        "columns": [
          "Élément",
          "Selon l’éditeur"
        ],
        "rows": [
          {
            "Élément": "Licence",
            "Selon l’éditeur": "FUTO Source First License 1.0"
          },
          {
            "Élément": "Usage et modifications",
            "Selon l’éditeur": "Non commercial uniquement (licence)"
          },
          {
            "Élément": "Redistribution",
            "Selon l’éditeur": "Gratuite et non commerciale seulement"
          },
          {
            "Élément": "Code de paiement",
            "Selon l’éditeur": "À conserver dans les copies partagées"
          },
          {
            "Élément": "Licence facultative",
            "Selon l’éditeur": "7 $ sur FUTO Pay ; valable pour FUTO Keyboard"
          }
        ],
        "note": "La politique de confidentialité indique que vous pouvez choisir de payer si l’appli vous est utile, et le site demande un paiement unique sous « Help Us Keep Running ». Les pages lues par PromptQuorum ne décrivent aucune fonction verrouillée sans paiement, et la fiche Google Play affiche des achats intégrés. Le prix provient de pay2.futo.org, lu le 24 décembre 2026. Prix en dollars US ; les prix en France peuvent varier."
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon l’éditeur, les données du microphone sont traitées sur le téléphone ; le réseau sert à vérifier les mises à jour, télécharger des modèles, payer et envoyer des rapports de plantage.**"
        ],
        "items": [
          "La fiche Google Play indique que tout le traitement se fait entièrement hors ligne sur l’appareil, que les enregistrements ne sont jamais conservés ni envoyés ailleurs et que l’appli n’utilise internet que lorsque vous choisissez de télécharger des modèles facultatifs.",
          "La politique de confidentialité indique que les données du microphone sont toujours traitées sur l’appareil et jamais transmises ailleurs.",
          "La politique cite des requêtes externes : vérification des mises à jour tous les deux jours (pas dans la version Google Play), téléchargement de modèles à votre choix, paiement à votre choix et rapports de plantage à votre choix. Elle précise que votre adresse IP peut être traitée par des prestataires lors de ces requêtes.",
          "Selon la politique, les paiements de la version autonome sont traités par Stripe, et la version Google Play inclut la bibliothèque de facturation de Google.",
          "Si vous acceptez d’envoyer un rapport de plantage, des informations sur l’appareil et les détails du plantage sont transmis à l’éditeur, d’après la politique.",
          "La section sur la sécurité des données de Google Play, remplie par le développeur, indique qu’aucune donnée n’est collectée et qu’aucune donnée n’est partagée avec des tiers.",
          "La politique de confidentialité est datée du 19 juin 2024 et se dit valable à partir de la version 1.3.4 ; la version lue est la 2.1.",
          "Une saisie vocale entend tout ce que vous dites, et le texte part vers l’appli dans laquelle vous écrivez, qui a sa propre politique. Si vous enregistrez d’autres personnes, vérifiez quelles règles de consentement s’appliquent à vous. Il s’agit d’une information générale, pas d’un conseil juridique."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**L’attendre dans Gboard ou le clavier Samsung.** Selon le README, ils sont liés à leur propre saisie vocale.",
          "**FUTO Keyboard ignore l’application.** Sa dictée intégrée est utilisée tant que vous ne la désactivez pas dans ses réglages.",
          "**Signalement d’utilisateurs, SwiftKey.** Le README indique que le texte n’est parfois pas inséré.",
          "**Une application sans réaction.** L’API SpeechRecognizer n’est pas encore prise en charge, selon le README.",
          "**Langues rares avec petits modèles.** Selon le README, la précision baisse quand il y a moins de données d’entraînement."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "FUTO Voice Input face aux alternatives",
        "content": [
          "Ces outils de dictée figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "FUTO Voice Input",
            "À choisir si": "Vous voulez dicter sur Android avec votre clavier",
            "Prix": "Licence facultative, 7 $"
          },
          {
            "Outil": "[Superwhisper](/fr/power-local-llm/superwhisper-review)",
            "À choisir si": "Vous voulez dicter sur Android et PC, en local ou cloud",
            "Prix": "Gratuit / Pro"
          },
          {
            "Outil": "[Notely Voice](/fr/power-local-llm/notely-voice-review)",
            "À choisir si": "Vous voulez des notes vocales sur Android et iPhone",
            "Prix": "Voir l’avis"
          },
          {
            "Outil": "[Handy](/fr/power-local-llm/handy-review)",
            "À choisir si": "Vous voulez une dictée libre et gratuite sur ordinateur",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "FUTO Voice Input est-elle gratuite ?",
            "a": "Selon les pages de l’éditeur, l’appli peut être téléchargée sans paiement, et l’éditeur demande une licence facultative à paiement unique, affichée à 7 $ sur FUTO Pay et valable aussi pour FUTO Keyboard. La fiche Google Play affiche des achats intégrés."
          },
          {
            "q": "FUTO Voice Input fonctionne-t-elle hors ligne ?",
            "a": "Selon l’éditeur, oui : la fiche Google Play indique que tout le traitement se fait hors ligne sur l’appareil et que l’appli n’utilise internet que pour télécharger des modèles facultatifs. La politique de confidentialité cite aussi la vérification des mises à jour, le paiement et les rapports de plantage comme usages du réseau."
          },
          {
            "q": "Avec quels claviers fonctionne-t-elle ?",
            "a": "Le README indique comme pris en charge FUTO Keyboard, HeliBoard, FlorisBoard dans ses versions récentes, AnySoftKeyboard, Unexpected Keyboard (1.23 ou plus) et le clavier AOSP, ainsi que Grammarly Keyboard et Microsoft SwiftKey. Il indique que Gboard et le clavier Samsung sont incompatibles."
          },
          {
            "q": "FUTO Voice Input est-elle open source ?",
            "a": "Le code est public sous la FUTO Source First License 1.0. Selon le texte de la licence, l’usage et la modification ne sont permis qu’à des fins non commerciales ; PromptQuorum la classe donc comme code source consultable avec des limites non commerciales."
          },
          {
            "q": "FUTO Voice Input est-elle encore maintenue ?",
            "a": "Le dépôt a été mis à jour pour la dernière fois le 19 novembre 2026 et le site indique la version v2.1. Le README indique que le développement s’est surtout déplacé vers FUTO Keyboard, qui intègre la saisie vocale, et que FUTO Voice Input restera disponible."
          },
          {
            "q": "Quelles langues prend-elle en charge ?",
            "a": "Le README liste 17 langues pour les modèles Whisper, dont l’anglais, l’allemand, le français, l’espagnol, le japonais, le coréen et le chinois, et indique que les petits modèles sont moins bons dans les langues peu représentées à l’entraînement."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "FUTO Voice Input convient aux utilisateurs d’Android qui veulent une reconnaissance vocale qui, selon l’éditeur, s’exécute sur le téléphone et s’intègre à un clavier comme FUTO Keyboard ou HeliBoard.",
          "Les réserves : l’appli n’existe que pour Android, Gboard et le clavier Samsung ne sont pas pris en charge, le README indique que le développement s’est surtout déplacé vers FUTO Keyboard, la politique de confidentialité date de 2024, la licence limite l’usage à des fins non commerciales."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site officiel](https://voiceinput.futo.tech/) — téléchargements, version v2.1 et offre de licence.",
          "[Politique de confidentialité](https://voiceinput.futo.org/VoiceInput/PrivacyPolicy) — traitement des données, datée du 19 juin 2024.",
          "[Dépôt GitHub](https://github.com/futo-org/voice-input) — README, claviers pris en charge, modèles et langues.",
          "[Fichier de licence](https://github.com/futo-org/voice-input/blob/master/LICENSE.md) — FUTO Source First License 1.0.",
          "[Fiche Google Play](https://play.google.com/store/apps/details?id=org.futo.voiceinput) — description et section sur la sécurité des données.",
          "[FUTO Pay](https://pay2.futo.org/) — prix de la licence facultative.",
          "[FUTO Keyboard](https://keyboard.futo.org/) — modèles Whisper, note sur asr4all et Nemotron.",
          "[FUTO](https://futo.tech/) — site et adresse de l’éditeur."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[LLM locaux pour la voix et l’audio : comparatif](/fr/power-local-llm/local-llm-voice-audio-compared) — les outils vocaux côte à côte.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/futo-voice-input-review-hero-ja.webp",
    "title": "FUTO Voice Inputレビュー：音声入力を追加",
    "seoTitle": "FUTO Voice Inputレビュー：音声入力を追加",
    "intro": "FUTO Voice Inputは、Androidの音声入力に対応したキーボードやアプリに音声認識を追加するAndroidアプリです。開発元によると、音声モデルはすべて端末上で動作します。このレビューでは機能、ライセンス、価格、限界を取り上げます。",
    "metaDescription": "いつものAndroidキーボードに、開発元によると端末内で動く音声入力を追加できます。導入手順、対応キーボード、モデル、価格、ライセンスを解説します。",
    "twitterDescription": "FUTO Voice Input：HeliBoardなどに端末内の音声入力を追加（開発元の説明）。導入手順と制限。",
    "audience": "キーボードやアプリで音声入力を使いたいAndroidユーザーで、開発元の説明では何が端末内にとどまるのか、ライセンスで何が許されるのか、どのキーボードが使えるのかを知りたい方。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "futo voice input review",
    "targetKeywords": [
      "futo voice input レビュー",
      "futo voice input オフライン",
      "android オフライン 音声入力",
      "whisper 音声入力 android",
      "futo keyboard 音声入力"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**FUTO Voice Inputを使うと、HeliBoard、FlorisBoard、AnySoftKeyboardなどのキーボードはそのままに、開発元によるとすべて端末内で動く音声入力を追加できます。** Androidの音声入力インターフェースで連携するアプリで、Whisper、Parakeet、asr4allのモデルに対応します。コードはFUTO Source First License 1.0で公開され、利用は非商用目的に限られます。",
    "quickAnswerTop": {
      "ja": {
        "question": "今のキーボードにプライバシー重視の音声入力を追加できますか？",
        "answer": "対応キーボードなら可能です。HeliBoardやFUTO Keyboardなどで使え、開発元は処理がすべて端末上で行われ、録音は保存も送信もされないと説明しています。プライバシーポリシーには更新確認、モデル取得、支払い、クラッシュレポートの通信も挙げられています。GboardとSamsungキーボードは非対応です。",
        "bullets": [
          "開発元はアプリをダウンロード提供しており、任意の買い切りライセンスを案内しています。FUTO Payでは7ドルで、FUTO Keyboardにも有効です。",
          "Android専用です。READMEではFUTO KeyboardとHeliBoardが対応、GboardとSamsungキーボードは非対応とされています。",
          "確認した最新バージョンはv2.1で、リポジトリの最終更新は2026年11月19日です。"
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "FUTO Voice Inputの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-futo-voice-input"
      },
      {
        "label": "導入手順",
        "anchor": "setup"
      },
      {
        "label": "モデルと限界",
        "anchor": "model-and-limits"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "ライセンスと価格",
        "anchor": "plans"
      },
      {
        "label": "プライバシーと限界",
        "anchor": "privacy"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
      },
      {
        "label": "代替候補",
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
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "FUTO Voice Inputは、開発元によると音声モデルをすべて端末上で実行し、他のキーボードやアプリと連携するAndroid用の音声認識アプリです。"
          },
          {
            "type": "plain-terms",
            "text": "アプリをインストールして音声モデルをダウンロードし、キーボードの音声入力として選ぶと、話した内容がカーソル位置に入力されます。開発元によると、音声は端末内にとどまります。"
          }
        ],
        "items": [
          "Android専用です。READMEには、FUTO KeyboardやHeliBoardなど利用できるキーボードが挙げられています。",
          "モデルはREADMEによるとWhisper、Parakeet、asr4allで、開発元のキーボードのページではNemotronにも触れています。",
          "ライセンスはFUTO Source First License 1.0で、ソースは閲覧できますが、非商用という制限があります。",
          "価格：開発元は任意の買い切りライセンスを案内しており、FUTO Payでは7ドルです。",
          "確認した最新バージョンはv2.1で、リポジトリの最終更新は2026年11月19日です。",
          "READMEによると、開発の中心は音声入力を内蔵するFUTO Keyboardに移っています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "開発元のWebサイト、プライバシーポリシー、ストア情報、リポジトリに基づきます。PromptQuorumはFUTO Voice Inputをインストールもテストもしていません。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "FUTO Voice Inputを入手する",
        "content": [
          "**FUTO Voice Inputは、Google Play、開発元のF-Droidリポジトリ、単体のAPKのいずれかで入手できます。3つとも公式サイトからリンクされています。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "Webサイト",
            "リンク": "[voiceinput.futo.tech](https://voiceinput.futo.tech/)"
          },
          {
            "項目": "Google Play",
            "リンク": "[Google PlayのFUTO Voice Input](https://play.google.com/store/apps/details?id=org.futo.voiceinput)"
          },
          {
            "項目": "単体APK",
            "リンク": "[単体APK（約70 MB）](https://voiceinput.futo.org/VoiceInput/standalone.apk)"
          },
          {
            "項目": "F-Droidリポジトリ",
            "リンク": "[FUTOのF-Droidリポジトリ](https://app.futo.org/fdroid/repo/)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHub上のソースミラー](https://github.com/futo-org/voice-input)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[プライバシーポリシー](https://voiceinput.futo.org/VoiceInput/PrivacyPolicy)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[FUTO Source First License 1.0](https://github.com/futo-org/voice-input/blob/master/LICENSE.md)"
          }
        ],
        "note": "リポジトリのビルドファイルでは、最低要件はAndroid 7.0（APIレベル24）です。READMEにはPlayストア版、自動更新つきの単体版、F-Droid版、開発版の4つのビルドが記されています。プライバシーポリシーによると、Google Play版は自分では更新を確認しません。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "FUTO Voice Input"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "FUTO Voice Input": "v2.1（Webサイト）"
          },
          {
            "項目": "リポジトリ最終更新",
            "FUTO Voice Input": "2026年11月19日（GitHub）"
          },
          {
            "項目": "ライセンス",
            "FUTO Voice Input": "FUTO Source First License 1.0"
          },
          {
            "項目": "対応環境",
            "FUTO Voice Input": "Android 7.0以降（ビルドファイル）"
          },
          {
            "項目": "処理",
            "FUTO Voice Input": "端末内（開発元の説明）"
          },
          {
            "項目": "価格",
            "FUTO Voice Input": "任意ライセンス7ドル（FUTO Pay）"
          },
          {
            "項目": "開発元",
            "FUTO Voice Input": "FUTO Holdings, Inc.（ライセンス）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-futo-voice-input",
        "title": "FUTO Voice Inputでできること",
        "content": [
          "**FUTO Voice InputはAndroidに音声認識を追加します。話すと、使っているアプリやキーボードにテキストが入力されます。** READMEによると、一部のアプリやキーボードが使うAndroidの音声認識インテントと、キーボードがキーボードの代わりに開ける音声入力メソッドに対応しています。",
          "READMEには、利用できるキーボードとしてFUTO Keyboard、HeliBoard、新しいリリースのFlorisBoard、AnySoftKeyboard、Unexpected Keyboard（バージョン1.23以降）、AOSPキーボードが挙げられています。Grammarly KeyboardとMicrosoft SwiftKeyも対応とされており、READMEは、SwiftKeyではテキストが入力されないことがあるとユーザーから報告されていると補足しています。GboardとSamsungキーボードは非対応で、SpeechRecognizer APIにはまだ対応していません。",
          "開発元のキーボードのページによると、FUTO KeyboardはWhisperモデルを内蔵していますが、asr4allとNemotronは現時点では別アプリのFUTO Voice Inputが必要です。READMEは、開発の中心がFUTO Keyboardに移った一方で、他のキーボードで使いたい人向けにFUTO Voice Inputは引き続き提供されると補足しています。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "FUTO Voice Inputの導入手順",
        "content": [
          "**アプリを入れ、対応キーボードを選び、音声ボタンを使います。**"
        ],
        "numberedItems": [
          "Google Play、開発元のF-Droidリポジトリ、または[公式サイト](https://voiceinput.futo.tech/)の単体APKからインストールします。",
          "HeliBoard、FUTO Keyboard、AnySoftKeyboardなどの対応キーボードを使います。アプリのヘルプでもキーボード対応に触れています。",
          "音声モデルを選んだら、アプリにダウンロードさせます。",
          "キーボードの音声ボタンを押すと、キーボードの代わりに音声パネルが開きます。",
          "FUTO Keyboardでこのアプリを使う場合は、設定で内蔵の音声入力をオフにします。"
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "モデルと限界",
        "content": [
          "**READMEによると、FUTO Voice InputはWhisper、Parakeet、asr4allの音声モデルを実行し、必要に応じてダウンロードします。** READMEはOpenAI Whisperとwhisper.cppプロジェクトに謝辞を記しています。"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明",
          "限界"
        ],
        "rows": [
          {
            "項目": "モデル",
            "プロジェクトの説明": "Whisper、Parakeet、asr4all",
            "限界": "必要時にダウンロード"
          },
          {
            "項目": "言語",
            "プロジェクトの説明": "Whisper向けに17言語（README）",
            "限界": "README：小型モデルは少数言語に弱い"
          },
          {
            "項目": "ハードウェア",
            "プロジェクトの説明": "RAMの目安は記載なし",
            "限界": "–"
          },
          {
            "項目": "Android",
            "プロジェクトの説明": "Android 7.0以降（ビルドファイル）",
            "限界": "iPhone版はなし"
          },
          {
            "項目": "キーボード",
            "プロジェクトの説明": "FUTO Keyboard、HeliBoardなど",
            "限界": "Gboard・Samsungキーボードは非対応"
          }
        ],
        "note": "READMEはWhisperモデル向けに次の言語を挙げています：英語、中国語、ドイツ語、スペイン語、ロシア語、フランス語、ポルトガル語、韓国語、日本語、トルコ語、ポーランド語、イタリア語、スウェーデン語、オランダ語、カタルーニャ語、フィンランド語、インドネシア語。学習データが1,000時間を超える言語だけを提供しているとあり、中国語の出力では繁体字と簡体字が混ざることがあるとされています。日本語も一覧に含まれています。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**メッセージを口述する。** 対応キーボードの音声ボタンを押して話すと、カーソル位置に入力されます。",
          "**アプリ内で話す。** Androidの音声認識インテントを使うアプリでは、浮かぶウィンドウが開きます。",
          "**他のモデルを使う。** asr4allはこのアプリ経由です。開発元は、FUTO Keyboardでasr4allとNemotronを使うにはこのアプリが必要としています。",
          "**他の言語で入力する。** READMEはWhisperモデル向けに17言語を挙げています。"
        ]
      },
      "pricing": {
        "id": "plans",
        "title": "ライセンスと価格",
        "content": [
          "**コードはFUTO Source First License 1.0で公開されており、開発元はアプリをダウンロード提供しつつ、任意の買い切り支払いを案内しています。** ライセンス文では利用と改変は非商用目的に限られるため、PromptQuorumでは非商用の制限つきでソースが閲覧できるものとして掲載しています。"
        ],
        "columns": [
          "項目",
          "開発元の説明"
        ],
        "rows": [
          {
            "項目": "ライセンス",
            "開発元の説明": "FUTO Source First License 1.0"
          },
          {
            "項目": "利用と改変",
            "開発元の説明": "非商用のみ（ライセンス文）"
          },
          {
            "項目": "再配布",
            "開発元の説明": "無償かつ非商用のみ"
          },
          {
            "項目": "支払い機能",
            "開発元の説明": "配布するコピーにも残す必要あり"
          },
          {
            "項目": "任意ライセンス",
            "開発元の説明": "FUTO Payで7ドル、FUTO Keyboardにも有効"
          }
        ],
        "note": "プライバシーポリシーには、役に立つと思えば支払いを選べるとあり、Webサイトの「Help Us Keep Running」でも買い切りの支払いを案内しています。PromptQuorumが読んだページには、支払わないとロックされる機能の記載はなく、Google Playの掲載情報にはアプリ内課金が表示されています。価格はpay2.futo.orgで2026年12月24日に確認したものです。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと限界",
        "content": [
          "**開発元によると、マイクのデータは端末上で処理されます。ネットワークは、更新の確認、モデルのダウンロード、支払い、クラッシュレポートに使われます。**"
        ],
        "items": [
          "Google Playの掲載情報には、処理はすべて端末上で完全にオフラインで行われ、録音は保存も送信もされず、任意のモデルをダウンロードするときだけインターネットを使うとあります。",
          "プライバシーポリシーには、マイクのデータは常に端末上で処理され、ほかへ送信されることはないとあります。",
          "ポリシーは外部への通信として、2日に1回の更新確認（Google Play版を除く）、任意のモデルのダウンロード、任意の支払い、任意のクラッシュレポートを挙げています。これらの通信ではIPアドレスがサービス事業者に処理される場合があるとしています。",
          "ポリシーによると、単体版の支払いはStripeが処理し、Google Play版にはGoogleの課金ライブラリが含まれます。",
          "ポリシーによると、クラッシュレポートの送信に同意した場合、端末情報とクラッシュの詳細が開発元に送られます。",
          "開発者が記入したGoogle Playのデータセーフティの項目には、データは収集されず、第三者とも共有されないとあります。",
          "プライバシーポリシーの日付は2024年6月19日で、バージョン1.3.4時点で有効とされています。確認したバージョンは2.1です。",
          "音声入力は話した内容をすべて聞き取り、テキストは入力先のアプリに渡されます。そのアプリには別のポリシーが適用されます。他の人の声を録音する場合は、自分に適用される同意のルールを確認してください。これは一般的な情報であり、法的助言ではありません。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**GboardやSamsungキーボードで使おうとする。** READMEによると、どちらも自社などの音声入力に固定されています。",
          "**FUTO Keyboardがアプリを使わない。** 設定で内蔵の音声入力をオフにするまで内蔵側が使われます。",
          "**利用者の報告（SwiftKey）。** READMEには、テキストが挿入されないことがあるとの報告が記されています。",
          "**アプリが反応しない。** READMEによるとSpeechRecognizer APIはまだ非対応です。",
          "**小型モデルで話者の少ない言語を使う。** READMEは学習データが少ない言語で精度が下がるとしています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "FUTO Voice Inputと代替ツールの比較",
        "content": [
          "ディレクトリには次の音声入力ツールも載っています。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "価格"
        ],
        "rows": [
          {
            "ツール": "FUTO Voice Input",
            "向いている場合": "Androidでキーボードから音声入力したい",
            "価格": "任意ライセンス7ドル"
          },
          {
            "ツール": "[Superwhisper](/ja/power-local-llm/superwhisper-review)",
            "向いている場合": "AndroidとPCで、ローカルかクラウドで使いたい",
            "価格": "無料／Pro"
          },
          {
            "ツール": "[Notely Voice](/ja/power-local-llm/notely-voice-review)",
            "向いている場合": "AndroidとiPhoneで音声メモを取りたい",
            "価格": "レビュー参照"
          },
          {
            "ツール": "[Handy](/ja/power-local-llm/handy-review)",
            "向いている場合": "PCで無料のオープンソース音声入力が欲しい",
            "価格": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "FUTO Voice Inputは無料ですか？",
            "a": "開発元のページによると、アプリは支払いなしでダウンロードでき、開発元は任意の買い切りライセンスを案内しています。FUTO Payでは7ドルで、FUTO Keyboardにも有効です。Google Playの掲載情報にはアプリ内課金が表示されています。"
          },
          {
            "q": "FUTO Voice Inputはオフラインで使えますか？",
            "a": "開発元によると、使えます。Google Playの掲載情報には、処理はすべて端末上でオフラインで行われ、インターネットは任意のモデルのダウンロードにだけ使うとあります。プライバシーポリシーは、更新の確認、支払い、クラッシュレポートもネットワーク利用として挙げています。"
          },
          {
            "q": "どのキーボードで使えますか？",
            "a": "READMEは、FUTO Keyboard、HeliBoard、新しいリリースのFlorisBoard、AnySoftKeyboard、Unexpected Keyboard（1.23以降）、AOSPキーボードを対応とし、Grammarly KeyboardとMicrosoft SwiftKeyも挙げています。GboardとSamsungキーボードは非対応です。"
          },
          {
            "q": "FUTO Voice Inputはオープンソースですか？",
            "a": "コードはFUTO Source First License 1.0で公開されています。ライセンス文では利用と改変は非商用目的に限られるため、PromptQuorumでは非商用の制限つきでソースが閲覧できるものとして掲載しています。"
          },
          {
            "q": "FUTO Voice Inputはまだメンテナンスされていますか？",
            "a": "リポジトリの最終更新は2026年11月19日で、Webサイトにはバージョンv2.1と表示されています。READMEは、開発の中心が音声入力を内蔵するFUTO Keyboardに移ったものの、FUTO Voice Inputは引き続き提供されるとしています。"
          },
          {
            "q": "対応言語は何ですか？",
            "a": "READMEはWhisperモデル向けに17言語を挙げており、英語、ドイツ語、フランス語、スペイン語、日本語、韓国語、中国語を含みます。学習時間が少ない言語では小型モデルの精度が下がるとも記しています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "FUTO Voice Inputは、開発元によると端末上で動き、FUTO KeyboardやHeliBoardのようなキーボードと連携する音声認識を使いたいAndroidユーザーに向いています。",
          "留意点：Android専用であること、GboardとSamsungキーボードは非対応であること、READMEによると開発の中心がFUTO Keyboardに移っていること、プライバシーポリシーが2024年のものであること、ライセンスが非商用利用に限られることです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[公式サイト](https://voiceinput.futo.tech/) — ダウンロード、バージョンv2.1、ライセンスの案内。",
          "[プライバシーポリシー](https://voiceinput.futo.org/VoiceInput/PrivacyPolicy) — データの扱い（2024年6月19日付）。",
          "[GitHubリポジトリ](https://github.com/futo-org/voice-input) — README、対応キーボード、モデル、言語。",
          "[ライセンスファイル](https://github.com/futo-org/voice-input/blob/master/LICENSE.md) — FUTO Source First License 1.0。",
          "[Google Playの掲載情報](https://play.google.com/store/apps/details?id=org.futo.voiceinput) — 説明とデータセーフティの項目。",
          "[FUTO Pay](https://pay2.futo.org/) — 任意ライセンスの価格。",
          "[FUTO Keyboard](https://keyboard.futo.org/) — Whisperモデル、asr4allとNemotronの注記。",
          "[FUTO](https://futo.tech/) — 開発元のWebサイトと住所。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルLLMの音声・オーディオ比較](/ja/power-local-llm/local-llm-voice-audio-compared) — 音声ツールの並列比較。",
          "[ローカルAIアプリ ディレクトリ](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/futo-voice-input-review-hero-zh.webp",
    "title": "FUTO Voice Input评测：给键盘加语音",
    "seoTitle": "FUTO Voice Input评测：给键盘加语音",
    "intro": "FUTO Voice Input 是一款 Android 应用，为支持 Android 语音输入的键盘和应用增加语音转文字功能。据开发方称，语音模型完全在手机上运行。本评测涵盖功能、许可、价格和限制。",
    "metaDescription": "保留你常用的安卓键盘，加上开发方称在手机上运行的语音输入。本文介绍安装步骤、支持的键盘、模型、价格和许可。",
    "twitterDescription": "FUTO Voice Input：为HeliBoard等键盘添加手机本地语音输入（开发方说明）。安装与限制。",
    "audience": "想在键盘或应用中语音输入的 Android 用户，以及想了解开发方称哪些内容留在手机上、许可允许什么、哪些键盘可用的读者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "futo voice input review",
    "targetKeywords": [
      "futo voice input 评测",
      "futo voice input 离线",
      "android 离线语音输入",
      "whisper 语音输入 android",
      "futo keyboard 语音输入"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**使用 FUTO Voice Input，你可以保留 HeliBoard、FlorisBoard 或 AnySoftKeyboard 等键盘，并加上开发方称完全在手机上运行的语音输入。** 它通过 Android 的语音输入接口工作，支持 Whisper、Parakeet 和 asr4all 模型。代码按 FUTO Source First License 1.0 发布，该许可把使用限定在非商业目的。",
    "quickAnswerTop": {
      "zh": {
        "question": "能给现在用的键盘加上注重隐私的语音输入吗？",
        "answer": "如果是受支持的键盘就可以。FUTO Voice Input 可与 HeliBoard、FUTO Keyboard 等配合，开发方称全部处理在设备上完成，录音不会保存或发送。隐私政策另列出网络用途：检查更新、下载模型、付款和崩溃报告。不支持 Gboard 和三星键盘。",
        "bullets": [
          "开发方提供应用下载，并提供可选的一次性许可，FUTO Pay 标价 7 美元，也适用于 FUTO Keyboard。",
          "仅限 Android；README 列出 FUTO Keyboard 和 HeliBoard 受支持，Gboard 和三星键盘不受支持。",
          "读取到的最新版本：v2.1；代码仓库最近更新于 2026 年 11 月 19 日。"
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 FUTO Voice Input",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "它能做什么",
        "anchor": "what-is-futo-voice-input"
      },
      {
        "label": "安装步骤",
        "anchor": "setup"
      },
      {
        "label": "模型与限制",
        "anchor": "model-and-limits"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "许可与价格",
        "anchor": "plans"
      },
      {
        "label": "隐私与限制",
        "anchor": "privacy"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "同类工具",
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
        "id": "key-takeaways",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "FUTO Voice Input 是一款 Android 语音转文字应用，据其开发方称，语音模型完全在手机上运行，并可接入其他键盘和应用。"
          },
          {
            "type": "plain-terms",
            "text": "你安装应用、下载语音模型，并把它设为键盘的语音输入；说出的话会输入到光标所在位置。据开发方称，音频留在手机上。"
          }
        ],
        "items": [
          "仅限 Android；README 列出了可使用它的键盘，如 FUTO Keyboard 和 HeliBoard。",
          "模型：据 README 为 Whisper、Parakeet 和 asr4all；开发方的键盘页面还提到 Nemotron。",
          "许可：FUTO Source First License 1.0，源代码可查看，但有非商业限制。",
          "价格：开发方提供可选的一次性许可，FUTO Pay 标价 7 美元。",
          "读取到的最新版本：v2.1；代码仓库最近更新于 2026 年 11 月 19 日。",
          "README 称开发重心已基本转向内置语音输入的 FUTO Keyboard。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据开发方网站、隐私政策、应用商店页面和代码仓库撰写。PromptQuorum 未安装或测试过 FUTO Voice Input。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 FUTO Voice Input",
        "content": [
          "**可通过 Google Play、开发方的 F-Droid 仓库或独立 APK 安装 FUTO Voice Input；三种方式都在官方网站上有链接。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "网站",
            "链接": "[voiceinput.futo.tech](https://voiceinput.futo.tech/)"
          },
          {
            "项目": "Google Play",
            "链接": "[Google Play 上的 FUTO Voice Input](https://play.google.com/store/apps/details?id=org.futo.voiceinput)"
          },
          {
            "项目": "独立 APK",
            "链接": "[独立 APK（约 70 MB）](https://voiceinput.futo.org/VoiceInput/standalone.apk)"
          },
          {
            "项目": "F-Droid 仓库",
            "链接": "[FUTO 的 F-Droid 仓库](https://app.futo.org/fdroid/repo/)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的源代码镜像](https://github.com/futo-org/voice-input)"
          },
          {
            "项目": "隐私政策",
            "链接": "[隐私政策](https://voiceinput.futo.org/VoiceInput/PrivacyPolicy)"
          },
          {
            "项目": "许可",
            "链接": "[FUTO Source First License 1.0](https://github.com/futo-org/voice-input/blob/master/LICENSE.md)"
          }
        ],
        "note": "仓库中的构建文件将 Android 7.0（API 级别 24）设为最低版本。README 描述了四种构建变体：Play 商店版、带自动更新的独立版、F-Droid 版和开发版。隐私政策称，Google Play 版本自身不检查更新。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "FUTO Voice Input"
        ],
        "rows": [
          {
            "项目": "版本",
            "FUTO Voice Input": "v2.1（网站）"
          },
          {
            "项目": "仓库最近更新",
            "FUTO Voice Input": "2026 年 11 月 19 日（GitHub）"
          },
          {
            "项目": "许可",
            "FUTO Voice Input": "FUTO Source First License 1.0"
          },
          {
            "项目": "平台",
            "FUTO Voice Input": "Android 7.0 及以上（构建文件）"
          },
          {
            "项目": "处理方式",
            "FUTO Voice Input": "在手机上（据开发方称）"
          },
          {
            "项目": "价格",
            "FUTO Voice Input": "可选许可 7 美元（FUTO Pay）"
          },
          {
            "项目": "开发方",
            "FUTO Voice Input": "FUTO Holdings, Inc.（许可文件）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-futo-voice-input",
        "title": "FUTO Voice Input 能做什么",
        "content": [
          "**FUTO Voice Input 为 Android 增加语音转文字：你说话，文字会输入到你正在使用的应用或键盘中。** 据 README，它支持部分应用和键盘使用的 Android 语音识别 intent，以及键盘可以代替键盘打开的语音输入法。",
          "README 列出了可配合使用的键盘：FUTO Keyboard、HeliBoard、较新版本的 FlorisBoard、AnySoftKeyboard、Unexpected Keyboard（1.23 及以上）和 AOSP 键盘。Grammarly Keyboard 和 Microsoft SwiftKey 被列为受支持，README 补充说有用户反映 SwiftKey 上文字有时无法输入。Gboard 和三星键盘被列为不兼容，SpeechRecognizer API 目前也不受支持。",
          "开发方的键盘页面称，FUTO Keyboard 内置了 Whisper 模型，但 asr4all 和 Nemotron 目前需要单独的 FUTO Voice Input 应用。README 补充说，开发重心已基本转向 FUTO Keyboard，而 FUTO Voice Input 仍可供搭配其他键盘使用。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "如何安装 FUTO Voice Input",
        "content": [
          "**安装应用，选用受支持的键盘，点它的语音键。**"
        ],
        "numberedItems": [
          "从 Google Play、开发方的 F-Droid 仓库或[官网](https://voiceinput.futo.tech/)的独立 APK 安装。",
          "使用受支持的键盘，例如 HeliBoard、FUTO Keyboard 或 AnySoftKeyboard；应用的帮助部分提到键盘支持。",
          "选定语音模型后，让应用下载。",
          "点击键盘上的语音键，语音面板会替代键盘打开。",
          "使用 FUTO Keyboard 时，如想改用本应用，请在键盘设置中关闭内置语音输入。"
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "模型与限制",
        "content": [
          "**据 README，FUTO Voice Input 运行 Whisper、Parakeet 和 asr4all 语音模型，并按需下载。** README 在致谢中提到 OpenAI Whisper 和 whisper.cpp 项目。"
        ],
        "columns": [
          "项目",
          "项目所述",
          "限制"
        ],
        "rows": [
          {
            "项目": "模型",
            "项目所述": "Whisper、Parakeet、asr4all",
            "限制": "按需下载"
          },
          {
            "项目": "语言",
            "项目所述": "Whisper 列出 17 种（README）",
            "限制": "README：小模型对小语种较弱"
          },
          {
            "项目": "硬件",
            "项目所述": "未给出内存数值",
            "限制": "–"
          },
          {
            "项目": "Android",
            "项目所述": "Android 7.0 及以上（构建文件）",
            "限制": "没有 iPhone 版本"
          },
          {
            "项目": "键盘",
            "项目所述": "FUTO Keyboard、HeliBoard 等",
            "限制": "Gboard、三星键盘不受支持"
          }
        ],
        "note": "README 为 Whisper 模型列出以下语言：英语、中文、德语、西班牙语、俄语、法语、葡萄牙语、韩语、日语、土耳其语、波兰语、意大利语、瑞典语、荷兰语、加泰罗尼亚语、芬兰语和印度尼西亚语。它称只提供训练时长超过 1,000 小时的语言，并且中文输出可能混用繁体和简体字符。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**口述消息。** 点受支持键盘的语音键后说话，文字会输入到光标处。",
          "**在应用内说话。** 使用 Android 语音识别意图的应用会打开悬浮窗口。",
          "**使用其他模型。** asr4all 通过本应用使用；开发方称 FUTO Keyboard 用 asr4all 和 Nemotron 需要本应用。",
          "**用其他语言输入。** README 为 Whisper 模型列出 17 种语言。"
        ]
      },
      "pricing": {
        "id": "plans",
        "title": "许可与价格",
        "content": [
          "**代码按 FUTO Source First License 1.0 发布，开发方提供应用下载，并提供可选的一次性付款。** 据许可文本，使用和修改仅限非商业目的，因此 PromptQuorum 将其列为源代码可查看但有非商业限制。"
        ],
        "columns": [
          "项目",
          "开发方所述"
        ],
        "rows": [
          {
            "项目": "许可",
            "开发方所述": "FUTO Source First License 1.0"
          },
          {
            "项目": "使用与修改",
            "开发方所述": "仅限非商业（许可文本）"
          },
          {
            "项目": "分发",
            "开发方所述": "仅限免费且非商业"
          },
          {
            "项目": "付款代码",
            "开发方所述": "分发的副本中必须保留"
          },
          {
            "项目": "可选许可",
            "开发方所述": "FUTO Pay 7 美元；也适用于 FUTO Keyboard"
          }
        ],
        "note": "隐私政策称，如果你觉得应用有用，可以选择付费；网站在“Help Us Keep Running”下请求一次性付款。PromptQuorum 读到的页面没有描述需付费才能解锁的功能，Google Play 页面显示有应用内购买。价格来自 pay2.futo.org，读取于 2026 年 12 月 24 日。"
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据开发方称，麦克风数据在手机上处理；网络用于检查更新、下载模型、付款和崩溃报告。**"
        ],
        "items": [
          "Google Play 页面称，所有处理都在设备上完全离线完成，录音不会被保存或发送到任何地方，应用仅在你选择下载可选模型时使用互联网。",
          "隐私政策称，麦克风数据始终在设备上处理，不会传输到其他地方。",
          "政策列出了外部请求：每两天检查一次更新（Google Play 版除外）、由你选择的模型下载、由你选择的付款和由你选择的崩溃报告。政策称，这些请求期间你的 IP 地址可能由服务提供商处理。",
          "据政策，独立版的付款由 Stripe 处理，Google Play 版包含 Google 的计费库。",
          "据政策，如果你同意提交崩溃报告，设备信息和崩溃详情会发送给开发方。",
          "由开发者填写的 Google Play 数据安全部分称，不收集数据，也不与第三方共享数据。",
          "隐私政策的日期为 2024 年 6 月 19 日，自称自 1.3.4 版起有效；读取到的版本为 2.1。",
          "语音输入会听到你说的所有内容，文字会交给你正在输入的应用，该应用有自己的政策。如果你录制他人的声音，请查看适用于你的同意规则。这是一般性信息，不构成法律意见。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**指望在 Gboard 或三星键盘里使用。** README 称两者固定使用各自指定的语音输入。",
          "**FUTO Keyboard 不调用本应用。** 在键盘设置中关闭内置语音输入之前，它一直用内置的。",
          "**用户反馈（SwiftKey）。** README 提到有用户反映文字有时未插入。",
          "**某个应用没有反应。** README 称尚不支持 SpeechRecognizer API。",
          "**用小模型识别训练数据少的语言。** README 称此类语言准确度较低。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "FUTO Voice Input 与替代方案",
        "content": [
          "目录中还收录了以下听写工具。"
        ],
        "columns": [
          "工具",
          "适合的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "FUTO Voice Input",
            "适合的情况": "想在 Android 键盘中语音输入",
            "价格": "可选许可 7 美元"
          },
          {
            "工具": "[Superwhisper](/zh/power-local-llm/superwhisper-review)",
            "适合的情况": "想在 Android 和桌面听写，本地或云端",
            "价格": "免费 / Pro"
          },
          {
            "工具": "[Notely Voice](/zh/power-local-llm/notely-voice-review)",
            "适合的情况": "想在 Android 和 iPhone 上做语音笔记",
            "价格": "见评测"
          },
          {
            "工具": "[Handy](/zh/power-local-llm/handy-review)",
            "适合的情况": "想在桌面使用免费开源听写",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "FUTO Voice Input 免费吗？",
            "a": "据开发方的页面，应用可以免费下载，开发方提供可选的一次性许可，FUTO Pay 标价 7 美元，也适用于 FUTO Keyboard。Google Play 页面显示有应用内购买。"
          },
          {
            "q": "FUTO Voice Input 能离线使用吗？",
            "a": "据开发方称可以：Google Play 页面称所有处理都在设备上离线完成，应用仅在下载可选模型时使用互联网。隐私政策还把检查更新、付款和崩溃报告列为网络用途。"
          },
          {
            "q": "哪些键盘可以配合使用？",
            "a": "README 列出 FUTO Keyboard、HeliBoard、较新版本的 FlorisBoard、AnySoftKeyboard、Unexpected Keyboard（1.23 及以上）和 AOSP 键盘为受支持，另有 Grammarly Keyboard 和 Microsoft SwiftKey。它把 Gboard 和三星键盘列为不兼容。"
          },
          {
            "q": "FUTO Voice Input 是开源的吗？",
            "a": "代码按 FUTO Source First License 1.0 公开。据许可文本，使用和修改仅限非商业目的，因此 PromptQuorum 将其列为源代码可查看但有非商业限制。"
          },
          {
            "q": "FUTO Voice Input 还在维护吗？",
            "a": "代码仓库最近更新于 2026 年 11 月 19 日，网站标注的版本为 v2.1。README 称开发重心已基本转向内置语音输入的 FUTO Keyboard，而 FUTO Voice Input 仍将继续提供。"
          },
          {
            "q": "它支持哪些语言？",
            "a": "README 为 Whisper 模型列出 17 种语言，包括英语、德语、法语、西班牙语、日语、韩语和中文，并称小模型在训练时长较少的语言上表现更差。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "FUTO Voice Input 适合想使用据开发方称在手机上运行、并能接入 FUTO Keyboard 或 HeliBoard 等键盘的语音转文字功能的 Android 用户。",
          "需要注意：仅限 Android；Gboard 和三星键盘不受支持；README 称开发重心已基本转向 FUTO Keyboard；隐私政策是 2024 年的；许可把使用限定在非商业目的。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[官方网站](https://voiceinput.futo.tech/) — 下载、版本 v2.1 和许可说明。",
          "[隐私政策](https://voiceinput.futo.org/VoiceInput/PrivacyPolicy) — 数据处理，日期为 2024 年 6 月 19 日。",
          "[GitHub 仓库](https://github.com/futo-org/voice-input) — README、受支持的键盘、模型和语言。",
          "[许可文件](https://github.com/futo-org/voice-input/blob/master/LICENSE.md) — FUTO Source First License 1.0。",
          "[Google Play 页面](https://play.google.com/store/apps/details?id=org.futo.voiceinput) — 说明和数据安全部分。",
          "[FUTO Pay](https://pay2.futo.org/) — 可选许可的价格。",
          "[FUTO Keyboard](https://keyboard.futo.org/) — Whisper 模型，以及关于 asr4all 和 Nemotron 的说明。",
          "[FUTO](https://futo.tech/) — 开发方的网站和地址。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地 LLM 语音与音频对比](/zh/power-local-llm/local-llm-voice-audio-compared) — 语音工具并排比较。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/futo-voice-input-review-hero-pt.webp",
    "title": "FUTO Voice Input análise: ditado no seu teclado",
    "seoTitle": "FUTO Voice Input análise: ditado no seu teclado",
    "intro": "O FUTO Voice Input é um app para Android que adiciona voz para texto a teclados e apps compatíveis com a entrada de voz do Android. Segundo o fabricante, ele executa os modelos de voz inteiramente no celular. A análise cobre recursos, licença, preço e limites.",
    "metaDescription": "Mantenha seu teclado Android e adicione ditado que, segundo o fabricante, roda no celular. Instalação, teclados, modelos, preço e licença.",
    "twitterDescription": "FUTO Voice Input: ditado no celular para o HeliBoard e outros teclados, segundo o fabricante. Instalação e limites.",
    "audience": "Usuários de Android que querem ditar no teclado ou nos apps e querem saber o que, segundo o fabricante, fica no celular, o que a licença permite e quais teclados funcionam.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "futo voice input review",
    "targetKeywords": [
      "análise futo voice input",
      "futo voice input offline",
      "voz para texto offline android",
      "ditado whisper android",
      "futo keyboard entrada de voz"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Com o FUTO Voice Input você mantém teclados como HeliBoard, FlorisBoard ou AnySoftKeyboard e adiciona um ditado que, segundo o fabricante, roda inteiramente no seu celular.** É um app Android que se conecta pelas interfaces de entrada de voz do Android e aceita modelos Whisper, Parakeet e asr4all. O código é publicado sob a FUTO Source First License 1.0, que limita o uso a fins não comerciais.",
    "quickAnswerTop": {
      "pt": {
        "question": "Posso adicionar ditado privado ao teclado que já uso?",
        "answer": "Sim, se ele for compatível. O FUTO Voice Input funciona com teclados como HeliBoard e FUTO Keyboard, e o fabricante diz que tudo é processado no aparelho e que as gravações não são salvas nem enviadas. A política de privacidade lista outros usos de rede: atualizações, modelos, pagamento e relatórios de falhas. Gboard e o teclado Samsung não são compatíveis.",
        "bullets": [
          "O fabricante oferece o app para download e pede uma licença opcional de pagamento único, listada a US$ 7 no FUTO Pay e válida também para o FUTO Keyboard.",
          "Somente Android; o README lista FUTO Keyboard e HeliBoard como compatíveis e Gboard e o teclado da Samsung como não compatíveis.",
          "Última versão lida: v2.1; última atualização do repositório em 19 de novembro de 2026."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o FUTO Voice Input",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que ele faz",
        "anchor": "what-is-futo-voice-input"
      },
      {
        "label": "Instalação",
        "anchor": "setup"
      },
      {
        "label": "Modelos e limites",
        "anchor": "model-and-limits"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Licença e preço",
        "anchor": "plans"
      },
      {
        "label": "Privacidade e limites",
        "anchor": "privacy"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O FUTO Voice Input é um app de voz para texto no Android que, segundo o fabricante, executa os modelos de voz inteiramente no celular e se integra a outros teclados e apps."
          },
          {
            "type": "plain-terms",
            "text": "Você instala o app, baixa um modelo de voz e o escolhe como entrada de voz do seu teclado; as palavras ditas são digitadas onde está o cursor. Segundo o fabricante, o áudio fica no celular."
          }
        ],
        "items": [
          "Somente Android; o README lista teclados que podem usá-lo, como FUTO Keyboard e HeliBoard.",
          "Modelos: Whisper, Parakeet e asr4all segundo o README; a página do teclado do fabricante cita também o Nemotron.",
          "Licença: FUTO Source First License 1.0, código-fonte disponível com limites não comerciais.",
          "Preço: o fabricante oferece uma licença opcional de pagamento único, listada a US$ 7 no FUTO Pay.",
          "Última versão lida: v2.1; última atualização do repositório em 19 de novembro de 2026.",
          "O README diz que o desenvolvimento se deslocou em grande parte para o FUTO Keyboard, que tem entrada de voz embutida."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado no site, na política de privacidade, na página da loja e no repositório do fabricante. O PromptQuorum não instalou nem testou o FUTO Voice Input."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o FUTO Voice Input",
        "content": [
          "**Instale o FUTO Voice Input pelo Google Play, pelo repositório F-Droid do fabricante ou como APK independente; os três estão linkados no site oficial.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[voiceinput.futo.tech](https://voiceinput.futo.tech/)"
          },
          {
            "Item": "Google Play",
            "Link": "[FUTO Voice Input no Google Play](https://play.google.com/store/apps/details?id=org.futo.voiceinput)"
          },
          {
            "Item": "APK independente",
            "Link": "[APK independente (cerca de 70 MB)](https://voiceinput.futo.org/VoiceInput/standalone.apk)"
          },
          {
            "Item": "Repositório F-Droid",
            "Link": "[Repositório F-Droid da FUTO](https://app.futo.org/fdroid/repo/)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Espelho do código no GitHub](https://github.com/futo-org/voice-input)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade](https://voiceinput.futo.org/VoiceInput/PrivacyPolicy)"
          },
          {
            "Item": "Licença",
            "Link": "[FUTO Source First License 1.0](https://github.com/futo-org/voice-input/blob/master/LICENSE.md)"
          }
        ],
        "note": "O arquivo de build do repositório define o Android 7.0 (nível de API 24) como mínimo. O README descreve quatro variantes de build: Play Store, independente com atualização automática, F-Droid e desenvolvimento. Segundo a política de privacidade, a versão do Google Play não verifica atualizações por conta própria."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "FUTO Voice Input"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "FUTO Voice Input": "v2.1 (site)"
          },
          {
            "Atributo": "Última atualização do repositório",
            "FUTO Voice Input": "19 de novembro de 2026 (GitHub)"
          },
          {
            "Atributo": "Licença",
            "FUTO Voice Input": "FUTO Source First License 1.0"
          },
          {
            "Atributo": "Plataforma",
            "FUTO Voice Input": "Android 7.0 ou superior (build)"
          },
          {
            "Atributo": "Processamento",
            "FUTO Voice Input": "No celular, segundo o fabricante"
          },
          {
            "Atributo": "Preço",
            "FUTO Voice Input": "Licença opcional, US$ 7 (FUTO Pay)"
          },
          {
            "Atributo": "Fabricante",
            "FUTO Voice Input": "FUTO Holdings, Inc. (licença)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-futo-voice-input",
        "title": "O que o FUTO Voice Input faz",
        "content": [
          "**O FUTO Voice Input adiciona voz para texto ao Android: você fala e o texto é digitado no app ou no teclado que está usando.** Segundo o README, ele aceita o intent de reconhecimento de voz do Android, usado por alguns apps e teclados, e um método de entrada de voz que os teclados podem abrir no lugar do teclado.",
          "O README lista os teclados que funcionam com ele: FUTO Keyboard, HeliBoard, FlorisBoard em versões recentes, AnySoftKeyboard, Unexpected Keyboard (a partir da versão 1.23) e o teclado AOSP. Grammarly Keyboard e Microsoft SwiftKey constam como compatíveis, e o README acrescenta que usuários relataram que o texto às vezes não é inserido no SwiftKey. Gboard e o teclado da Samsung constam como incompatíveis, e a API SpeechRecognizer ainda não é aceita.",
          "A página do teclado do fabricante diz que o FUTO Keyboard traz modelos Whisper embutidos, mas asr4all e Nemotron precisam, por enquanto, do app separado FUTO Voice Input. O README acrescenta que o desenvolvimento se deslocou em grande parte para o FUTO Keyboard e que o FUTO Voice Input continua disponível para uso com outros teclados."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o FUTO Voice Input",
        "content": [
          "**Instale o app, escolha um teclado compatível e use o botão de voz dele.**"
        ],
        "numberedItems": [
          "Instale o app pelo Google Play, pelo repositório F-Droid do fabricante ou pelo APK avulso no [site](https://voiceinput.futo.tech/).",
          "Use um teclado compatível, por exemplo HeliBoard, FUTO Keyboard ou AnySoftKeyboard; a Ajuda do app fala sobre teclados.",
          "Deixe o app baixar um modelo de voz quando você escolher um.",
          "Toque no botão de voz do teclado: o painel de voz abre no lugar dele.",
          "No FUTO Keyboard, desative o ditado embutido nas configurações se quiser que ele use este app."
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "Modelos e limites",
        "content": [
          "**O FUTO Voice Input executa os modelos de voz Whisper, Parakeet e asr4all e os baixa sob demanda, segundo o README.** O README cita o OpenAI Whisper e o projeto whisper.cpp."
        ],
        "columns": [
          "Item",
          "Segundo o projeto",
          "Limite"
        ],
        "rows": [
          {
            "Item": "Modelos",
            "Segundo o projeto": "Whisper, Parakeet, asr4all",
            "Limite": "Baixados sob demanda"
          },
          {
            "Item": "Idiomas",
            "Segundo o projeto": "17 listados para o Whisper (README)",
            "Limite": "README: modelos pequenos piores em idiomas raros"
          },
          {
            "Item": "Hardware",
            "Segundo o projeto": "Nenhum valor de RAM informado",
            "Limite": "–"
          },
          {
            "Item": "Android",
            "Segundo o projeto": "Android 7.0 ou superior (build)",
            "Limite": "Sem versão para iPhone"
          },
          {
            "Item": "Teclados",
            "Segundo o projeto": "FUTO Keyboard, HeliBoard e outros",
            "Limite": "Gboard e teclado da Samsung não aceitos"
          }
        ],
        "note": "O README lista estes idiomas para os modelos Whisper: inglês, chinês, alemão, espanhol, russo, francês, português, coreano, japonês, turco, polonês, italiano, sueco, holandês, catalão, finlandês e indonésio. Diz que só são oferecidos idiomas com mais de 1.000 horas de treinamento e que a saída em chinês pode misturar caracteres tradicionais e simplificados."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Ditar uma mensagem.** Toque no botão de voz de um teclado compatível e fale; o texto entra no cursor.",
          "**Falar dentro de apps.** Apps que usam o intent de reconhecimento de voz do Android abrem uma janela flutuante.",
          "**Outros modelos.** O asr4all é usado por este app; o fabricante diz que o FUTO Keyboard precisa dele para asr4all e Nemotron.",
          "**Ditar em outro idioma.** O README lista 17 idiomas para os modelos Whisper."
        ]
      },
      "pricing": {
        "id": "plans",
        "title": "Licença e preço",
        "content": [
          "**O código é publicado sob a FUTO Source First License 1.0, e o fabricante oferece o app para download com um pagamento único opcional.** Segundo o texto da licença, o uso e a modificação só são permitidos para fins não comerciais, por isso o PromptQuorum a lista como código-fonte disponível com limites não comerciais."
        ],
        "columns": [
          "Item",
          "Segundo o fabricante"
        ],
        "rows": [
          {
            "Item": "Licença",
            "Segundo o fabricante": "FUTO Source First License 1.0"
          },
          {
            "Item": "Uso e alterações",
            "Segundo o fabricante": "Só não comercial (texto da licença)"
          },
          {
            "Item": "Compartilhamento",
            "Segundo o fabricante": "Só gratuito e não comercial"
          },
          {
            "Item": "Código de pagamento",
            "Segundo o fabricante": "Deve permanecer nas cópias que você compartilha"
          },
          {
            "Item": "Licença opcional",
            "Segundo o fabricante": "US$ 7 no FUTO Pay; vale também para o FUTO Keyboard"
          }
        ],
        "note": "A política de privacidade diz que você pode escolher pagar se achar o app útil, e o site pede um pagamento único em \"Help Us Keep Running\". As páginas que o PromptQuorum leu não descrevem nenhum recurso bloqueado sem pagamento, e a página do Google Play mostra compras no app. O preço vem de pay2.futo.org, lido em 24 de dezembro de 2026. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo o fabricante, os dados do microfone são processados no celular; a rede é usada para verificar atualizações, baixar modelos, pagar e enviar relatórios de falhas.**"
        ],
        "items": [
          "A página do Google Play diz que todo o processamento é feito totalmente offline no dispositivo, que as gravações nunca são salvas nem enviadas a lugar nenhum e que o app só usa a internet quando você escolhe baixar modelos opcionais.",
          "A política de privacidade diz que os dados do microfone são sempre processados no dispositivo e nunca transmitidos para outro lugar.",
          "A política lista solicitações externas: verificação de atualizações a cada dois dias (não na versão do Google Play), download de modelos à sua escolha, pagamento à sua escolha e relatórios de falhas à sua escolha. Diz que seu endereço IP pode ser processado por provedores de serviço durante essas solicitações.",
          "Segundo a política, os pagamentos na versão independente são processados pela Stripe, e a versão do Google Play inclui a biblioteca de cobrança do Google.",
          "Se você aceitar enviar um relatório de falha, informações do dispositivo e detalhes da falha são enviados ao fabricante, segundo a política.",
          "A seção de segurança dos dados do Google Play, preenchida pelo desenvolvedor, diz que nenhum dado é coletado e nenhum dado é compartilhado com terceiros.",
          "A política de privacidade é datada de 19 de junho de 2024 e diz valer a partir da versão 1.3.4; a versão lida é a 2.1.",
          "Uma entrada de voz ouve tudo o que você diz, e o texto vai para o app em que você digita, que tem sua própria política. Se você grava outras pessoas, verifique quais regras de consentimento se aplicam a você. Isto é informação geral, não aconselhamento jurídico."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Esperar uso no Gboard ou no teclado Samsung.** Segundo o README, ambos usam só a própria entrada de voz.",
          "**O FUTO Keyboard ignora o app.** Ele usa o ditado embutido até você desativá-lo nas configurações do teclado.",
          "**Relato de usuários, SwiftKey.** O README informa que às vezes o texto não é inserido.",
          "**Um app que não responde.** A API SpeechRecognizer ainda não é aceita, segundo o README.",
          "**Idiomas raros em modelos pequenos.** Segundo o README, a precisão cai onde há menos dados de treino."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "FUTO Voice Input vs. alternativas",
        "content": [
          "Estas ferramentas de ditado também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "FUTO Voice Input",
            "Escolha quando": "Você quer ditar no Android pelo teclado",
            "Preço": "Licença opcional, US$ 7"
          },
          {
            "Ferramenta": "[Superwhisper](/pt/power-local-llm/superwhisper-review)",
            "Escolha quando": "Você quer ditar no Android e no desktop, local ou nuvem",
            "Preço": "Grátis / Pro"
          },
          {
            "Ferramenta": "[Notely Voice](/pt/power-local-llm/notely-voice-review)",
            "Escolha quando": "Você quer notas de voz no Android e no iPhone",
            "Preço": "Ver análise"
          },
          {
            "Ferramenta": "[Handy](/pt/power-local-llm/handy-review)",
            "Escolha quando": "Você quer ditado gratuito e de código aberto no desktop",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O FUTO Voice Input é gratuito?",
            "a": "Segundo as páginas do fabricante, o app pode ser baixado sem pagamento, e o fabricante pede uma licença opcional de pagamento único, listada a US$ 7 no FUTO Pay e válida também para o FUTO Keyboard. A página do Google Play mostra compras no app."
          },
          {
            "q": "O FUTO Voice Input funciona offline?",
            "a": "Segundo o fabricante, sim: a página do Google Play diz que todo o processamento é feito offline no dispositivo e que o app só usa a internet para baixar modelos opcionais. A política de privacidade lista ainda verificação de atualizações, pagamento e relatórios de falhas como usos da rede."
          },
          {
            "q": "Com quais teclados ele funciona?",
            "a": "O README lista como compatíveis FUTO Keyboard, HeliBoard, FlorisBoard em versões recentes, AnySoftKeyboard, Unexpected Keyboard (1.23 ou superior) e o teclado AOSP, além de Grammarly Keyboard e Microsoft SwiftKey. Lista Gboard e o teclado da Samsung como incompatíveis."
          },
          {
            "q": "O FUTO Voice Input é de código aberto?",
            "a": "O código é público sob a FUTO Source First License 1.0. Segundo o texto da licença, o uso e a modificação só são permitidos para fins não comerciais, por isso o PromptQuorum o lista como código-fonte disponível com limites não comerciais."
          },
          {
            "q": "O FUTO Voice Input ainda é mantido?",
            "a": "O repositório foi atualizado pela última vez em 19 de novembro de 2026 e o site indica a versão v2.1. O README diz que o desenvolvimento se deslocou em grande parte para o FUTO Keyboard, que tem entrada de voz embutida, e que o FUTO Voice Input continuará disponível."
          },
          {
            "q": "Quais idiomas ele aceita?",
            "a": "O README lista 17 idiomas para os modelos Whisper, entre eles inglês, alemão, francês, espanhol, japonês, coreano e chinês, e diz que os modelos menores vão pior em idiomas com menos horas de treinamento."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O FUTO Voice Input serve a usuários de Android que querem voz para texto que, segundo o fabricante, roda no celular e se integra a um teclado como FUTO Keyboard ou HeliBoard.",
          "As ressalvas: existe só para Android, Gboard e o teclado da Samsung não são aceitos, o README diz que o desenvolvimento se deslocou em grande parte para o FUTO Keyboard, a política de privacidade é de 2024, a licença limita o uso a fins não comerciais."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site oficial](https://voiceinput.futo.tech/) — downloads, versão v2.1 e oferta de licença.",
          "[Política de privacidade](https://voiceinput.futo.org/VoiceInput/PrivacyPolicy) — tratamento de dados, datada de 19 de junho de 2024.",
          "[Repositório no GitHub](https://github.com/futo-org/voice-input) — README, teclados compatíveis, modelos e idiomas.",
          "[Arquivo de licença](https://github.com/futo-org/voice-input/blob/master/LICENSE.md) — FUTO Source First License 1.0.",
          "[Página do Google Play](https://play.google.com/store/apps/details?id=org.futo.voiceinput) — descrição e seção de segurança dos dados.",
          "[FUTO Pay](https://pay2.futo.org/) — preço da licença opcional.",
          "[FUTO Keyboard](https://keyboard.futo.org/) — modelos Whisper e nota sobre asr4all e Nemotron.",
          "[FUTO](https://futo.tech/) — site e endereço do fabricante."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[LLMs locais de voz e áudio comparados](/pt/power-local-llm/local-llm-voice-audio-compared) — ferramentas de voz lado a lado.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/futo-voice-input-review-hero-ar.webp",
    "title": "مراجعة FUTO Voice Input: إملاء صوتي داخل لوحة مفاتيحك",
    "seoTitle": "مراجعة FUTO Voice Input: إملاء صوتي داخل لوحة مفاتيحك",
    "intro": "FUTO Voice Input تطبيق لأندرويد يضيف تحويل الكلام إلى نص إلى لوحات المفاتيح والتطبيقات التي تدعم الإدخال الصوتي في أندرويد. وبحسب الشركة المطوّرة تعمل نماذج الكلام بالكامل على الهاتف. تتناول المراجعة الميزات والترخيص والسعر والحدود.",
    "metaDescription": "احتفظ بلوحة مفاتيح أندرويد وأضف إملاءً صوتياً يعمل على الهاتف بحسب المطوّر. التثبيت ولوحات المفاتيح المدعومة والنماذج والسعر والترخيص.",
    "twitterDescription": "FUTO Voice Input: إملاء على الهاتف لـ HeliBoard ولوحات أخرى بحسب المطوّر. التثبيت والقيود.",
    "audience": "مستخدمو أندرويد الذين يريدون الإدخال الصوتي في لوحة المفاتيح أو التطبيقات، ويريدون معرفة ما يبقى على الهاتف بحسب المطوّر وما يسمح به الترخيص وأي لوحات مفاتيح تعمل معه.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "futo voice input review",
    "targetKeywords": [
      "مراجعة futo voice input",
      "futo voice input دون إنترنت",
      "إدخال صوتي أندرويد دون إنترنت",
      "whisper إدخال صوتي أندرويد",
      "futo keyboard إدخال صوتي"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**مع FUTO Voice Input تحتفظ بلوحات مفاتيح مثل HeliBoard أو FlorisBoard أو AnySoftKeyboard وتضيف إدخالاً صوتياً يعمل، بحسب المطوّر، بالكامل على هاتفك.** وهو تطبيق أندرويد يتصل عبر واجهات الإدخال الصوتي في أندرويد ويدعم نماذج Whisper وParakeet وasr4all. الشيفرة منشورة بموجب FUTO Source First License 1.0 التي تقصر الاستخدام على الأغراض غير التجارية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يمكنني إضافة إملاء خاص إلى لوحة مفاتيحي الحالية؟",
        "answer": "نعم إن كانت من المدعومة. يعمل FUTO Voice Input مع لوحات مثل HeliBoard وFUTO Keyboard، ويقول المطوّر إن المعالجة كلها على الجهاز وإن التسجيلات لا تُحفظ ولا تُرسل. وتذكر سياسة الخصوصية استخدامات أخرى للشبكة: التحديثات وتنزيل النماذج والدفع وتقارير الأعطال. ولا يدعم Gboard ولا لوحة Samsung.",
        "bullets": [
          "يوفّر المطوّر التطبيق للتنزيل ويطلب ترخيصًا اختياريًا بدفعة واحدة، مدرجًا بسعر 7 دولارات على FUTO Pay وصالحًا أيضًا لـ FUTO Keyboard.",
          "لأندرويد فقط؛ يذكر README أن FUTO Keyboard وHeliBoard مدعومان وأن Gboard ولوحة مفاتيح Samsung غير مدعومتين.",
          "آخر إصدار تمت قراءته: v2.1؛ وآخر تحديث للمستودع في 19 نوفمبر 2026."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على FUTO Voice Input",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما يفعله",
        "anchor": "what-is-futo-voice-input"
      },
      {
        "label": "التثبيت",
        "anchor": "setup"
      },
      {
        "label": "النماذج والحدود",
        "anchor": "model-and-limits"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "الترخيص والسعر",
        "anchor": "plans"
      },
      {
        "label": "الخصوصية والحدود",
        "anchor": "privacy"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "البدائل",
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
        "id": "key-takeaways",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "FUTO Voice Input تطبيق لأندرويد لتحويل الكلام إلى نص، يشغّل بحسب مطوّره نماذج الكلام بالكامل على الهاتف ويتكامل مع لوحات مفاتيح وتطبيقات أخرى."
          },
          {
            "type": "plain-terms",
            "text": "تثبّت التطبيق وتنزّل نموذج كلام وتختاره كإدخال صوتي للوحة المفاتيح؛ فتُكتب الكلمات المنطوقة حيث يوجد المؤشر. وبحسب المطوّر يبقى الصوت على الهاتف."
          }
        ],
        "items": [
          "لأندرويد فقط؛ يذكر README لوحات مفاتيح يمكنها استخدامه، مثل FUTO Keyboard وHeliBoard.",
          "النماذج: Whisper وParakeet وasr4all بحسب README؛ وتذكر صفحة لوحة المفاتيح لدى المطوّر Nemotron أيضًا.",
          "الترخيص: FUTO Source First License 1.0، شيفرة مصدرية متاحة للاطلاع مع قيود غير تجارية.",
          "السعر: يقدّم المطوّر ترخيصًا اختياريًا بدفعة واحدة، مدرجًا بسعر 7 دولارات على FUTO Pay.",
          "آخر إصدار تمت قراءته: v2.1؛ وآخر تحديث للمستودع في 19 نوفمبر 2026.",
          "يقول README إن التطوير انتقل في معظمه إلى FUTO Keyboard المزوّد بإدخال صوتي مدمج."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "المراجعة مبنية على موقع المطوّر وسياسة الخصوصية وصفحة المتجر والمستودع. لم يثبّت PromptQuorum تطبيق FUTO Voice Input ولم يختبره."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على FUTO Voice Input",
        "content": [
          "**ثبّت FUTO Voice Input من Google Play أو من مستودع F-Droid الخاص بالمطوّر أو كملف APK مستقل؛ والثلاثة مرتبطة من الموقع الرسمي.**"
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[voiceinput.futo.tech](https://voiceinput.futo.tech/)"
          },
          {
            "البند": "Google Play",
            "الرابط": "[FUTO Voice Input على Google Play](https://play.google.com/store/apps/details?id=org.futo.voiceinput)"
          },
          {
            "البند": "APK مستقل",
            "الرابط": "[APK مستقل (نحو 70 MB)](https://voiceinput.futo.org/VoiceInput/standalone.apk)"
          },
          {
            "البند": "مستودع F-Droid",
            "الرابط": "[مستودع F-Droid الخاص بـ FUTO](https://app.futo.org/fdroid/repo/)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[نسخة الشيفرة على GitHub](https://github.com/futo-org/voice-input)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[سياسة الخصوصية](https://voiceinput.futo.org/VoiceInput/PrivacyPolicy)"
          },
          {
            "البند": "الترخيص",
            "الرابط": "[FUTO Source First License 1.0](https://github.com/futo-org/voice-input/blob/master/LICENSE.md)"
          }
        ],
        "note": "يحدد ملف البناء في المستودع أندرويد 7.0 (مستوى API 24) حدًا أدنى. ويصف README أربعة أنواع بناء: متجر Play، ومستقل مع تحديث تلقائي، وF-Droid، وتطوير. وتقول سياسة الخصوصية إن نسخة Google Play لا تتحقق من التحديثات بنفسها."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "FUTO Voice Input"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "FUTO Voice Input": "v2.1 (الموقع)"
          },
          {
            "البند": "آخر تحديث للمستودع",
            "FUTO Voice Input": "19 نوفمبر 2026 (GitHub)"
          },
          {
            "البند": "الترخيص",
            "FUTO Voice Input": "FUTO Source First License 1.0"
          },
          {
            "البند": "المنصة",
            "FUTO Voice Input": "أندرويد 7.0 أو أحدث (ملف البناء)"
          },
          {
            "البند": "المعالجة",
            "FUTO Voice Input": "على الهاتف بحسب المطوّر"
          },
          {
            "البند": "السعر",
            "FUTO Voice Input": "ترخيص اختياري 7 دولارات (FUTO Pay)"
          },
          {
            "البند": "المطوّر",
            "FUTO Voice Input": "FUTO Holdings, Inc. (ملف الترخيص)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-futo-voice-input",
        "title": "ما يفعله FUTO Voice Input",
        "content": [
          "**يضيف FUTO Voice Input تحويل الكلام إلى نص إلى أندرويد: تتحدث فيُكتب النص في التطبيق أو لوحة المفاتيح التي تستخدمها.** وبحسب README يدعم intent التعرف على الكلام في أندرويد الذي تستخدمه بعض التطبيقات ولوحات المفاتيح، وطريقة إدخال صوتي يمكن للوحات المفاتيح فتحها بدل لوحة المفاتيح.",
          "يذكر README لوحات المفاتيح التي تعمل معه: FUTO Keyboard وHeliBoard وFlorisBoard في الإصدارات الأحدث وAnySoftKeyboard وUnexpected Keyboard (من الإصدار 1.23) ولوحة مفاتيح AOSP. وتُذكر Grammarly Keyboard وMicrosoft SwiftKey ضمن المدعومة، ويضيف README أن مستخدمين أبلغوا عن أن النص لا يُدرج أحيانًا في SwiftKey. وتُذكر Gboard ولوحة مفاتيح Samsung ضمن غير المتوافقة، وواجهة SpeechRecognizer غير مدعومة بعد.",
          "تقول صفحة لوحة المفاتيح لدى المطوّر إن FUTO Keyboard يضم نماذج Whisper مدمجة، لكن asr4all وNemotron تحتاجان حاليًا إلى تطبيق FUTO Voice Input المنفصل. ويضيف README أن التطوير انتقل في معظمه إلى FUTO Keyboard وأن FUTO Voice Input يبقى متاحًا للاستخدام مع لوحات مفاتيح أخرى."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "كيفية تثبيت FUTO Voice Input",
        "content": [
          "**ثبّت التطبيق واختر لوحة مفاتيح مدعومة واستخدم زر الصوت فيها.**"
        ],
        "numberedItems": [
          "ثبّت التطبيق من Google Play أو من مستودع F-Droid الخاص بالمطوّر أو من ملف APK في [الموقع](https://voiceinput.futo.tech/).",
          "استخدم لوحة مدعومة مثل HeliBoard أو FUTO Keyboard أو AnySoftKeyboard، ويتناول قسم المساعدة في التطبيق دعم اللوحات.",
          "دع التطبيق ينزّل نموذج الصوت عندما تختاره.",
          "اضغط زر الصوت في لوحة المفاتيح فتظهر لوحة الصوت مكانها.",
          "مع FUTO Keyboard عطّل الإدخال الصوتي المدمج من إعداداتها إن أردت أن تستخدم هذا التطبيق."
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "النماذج والحدود",
        "content": [
          "**يشغّل FUTO Voice Input نماذج الكلام Whisper وParakeet وasr4all وينزّلها عند الحاجة، بحسب README.** ويشير README إلى OpenAI Whisper ومشروع whisper.cpp."
        ],
        "columns": [
          "البند",
          "بحسب المشروع",
          "الحد"
        ],
        "rows": [
          {
            "البند": "النماذج",
            "بحسب المشروع": "Whisper وParakeet وasr4all",
            "الحد": "تُنزّل عند الطلب"
          },
          {
            "البند": "اللغات",
            "بحسب المشروع": "17 لغة لـ Whisper (README)",
            "الحد": "README: النماذج الصغيرة أضعف في اللغات النادرة"
          },
          {
            "البند": "العتاد",
            "بحسب المشروع": "لا يوجد رقم لذاكرة RAM",
            "الحد": "–"
          },
          {
            "البند": "أندرويد",
            "بحسب المشروع": "أندرويد 7.0 أو أحدث (ملف البناء)",
            "الحد": "لا توجد نسخة لآيفون"
          },
          {
            "البند": "لوحات المفاتيح",
            "بحسب المشروع": "FUTO Keyboard وHeliBoard وغيرها",
            "الحد": "Gboard وSamsung غير مدعومتين"
          }
        ],
        "note": "يذكر README هذه اللغات لنماذج Whisper: الإنجليزية والصينية والألمانية والإسبانية والروسية والفرنسية والبرتغالية والكورية واليابانية والتركية والبولندية والإيطالية والسويدية والهولندية والكاتالونية والفنلندية والإندونيسية. ويقول إن اللغات التي تزيد ساعات تدريبها على 1,000 ساعة فقط هي المعروضة، وإن الإخراج الصيني قد يخلط بين الأحرف التقليدية والمبسّطة."
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**إملاء رسالة.** اضغط زر الصوت في لوحة مدعومة وتكلم فيُكتب النص عند المؤشر.",
          "**التحدث داخل التطبيقات.** التطبيقات التي تستخدم قصد التعرف على الكلام في أندرويد تفتح نافذة عائمة.",
          "**نماذج أخرى.** يتوفر asr4all عبر هذا التطبيق، ويقول المطوّر إن FUTO Keyboard تحتاجه لنموذجي asr4all وNemotron.",
          "**الإملاء بلغة أخرى.** يذكر README 17 لغة لنماذج Whisper."
        ]
      },
      "pricing": {
        "id": "plans",
        "title": "الترخيص والسعر",
        "content": [
          "**تُنشر الشيفرة بموجب FUTO Source First License 1.0، ويوفّر المطوّر التطبيق للتنزيل مع دفعة واحدة اختيارية.** وبحسب نص الترخيص يُسمح بالاستخدام والتعديل للأغراض غير التجارية فقط، ولذلك تدرجه PromptQuorum على أنه مصدره متاح للاطلاع مع قيود غير تجارية."
        ],
        "columns": [
          "البند",
          "بحسب المطوّر"
        ],
        "rows": [
          {
            "البند": "الترخيص",
            "بحسب المطوّر": "FUTO Source First License 1.0"
          },
          {
            "البند": "الاستخدام والتعديل",
            "بحسب المطوّر": "غير تجاري فقط (نص الترخيص)"
          },
          {
            "البند": "المشاركة",
            "بحسب المطوّر": "مجانًا وللأغراض غير التجارية فقط"
          },
          {
            "البند": "شيفرة الدفع",
            "بحسب المطوّر": "يجب أن تبقى في النسخ التي تشاركها"
          },
          {
            "البند": "ترخيص اختياري",
            "بحسب المطوّر": "7 دولارات على FUTO Pay؛ صالح لـ FUTO Keyboard أيضًا"
          }
        ],
        "note": "تقول سياسة الخصوصية إن بإمكانك اختيار الدفع إذا وجدت التطبيق مفيدًا، ويطلب الموقع دفعة واحدة تحت «Help Us Keep Running». ولا تصف الصفحات التي قرأتها PromptQuorum ميزة مقفلة دون دفع، وتعرض صفحة Google Play عمليات شراء داخل التطبيق. السعر من pay2.futo.org، قُرئ في 24 ديسمبر 2026."
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**بحسب المطوّر تُعالج بيانات الميكروفون على الهاتف؛ وتُستخدم الشبكة للتحقق من التحديثات وتنزيل النماذج والدفع وتقارير الأعطال.**"
        ],
        "items": [
          "تقول صفحة Google Play إن كل المعالجة تتم بالكامل دون اتصال على الجهاز، وإن التسجيلات لا تُحفظ ولا تُرسل إلى أي مكان، وإن التطبيق يستخدم الإنترنت فقط حين تختار تنزيل نماذج اختيارية.",
          "تقول سياسة الخصوصية إن بيانات الميكروفون تُعالج دائمًا على الجهاز ولا تُرسل إلى مكان آخر.",
          "تذكر السياسة طلبات خارجية: التحقق من التحديثات كل يومين (ليس في نسخة Google Play)، وتنزيل النماذج باختيارك، والدفع باختيارك، وتقارير الأعطال باختيارك. وتقول إن عنوان IP الخاص بك قد يعالجه مزوّدو خدمات أثناء هذه الطلبات.",
          "بحسب السياسة تتولى Stripe معالجة المدفوعات في النسخة المستقلة، وتتضمن نسخة Google Play مكتبة الفوترة من Google.",
          "إذا وافقت على إرسال تقرير عطل، تُرسل معلومات الجهاز وتفاصيل العطل إلى المطوّر، بحسب السياسة.",
          "يقول قسم أمان البيانات في Google Play، الذي يملؤه المطوّر، إنه لا تُجمع بيانات ولا تُشارك بيانات مع جهات خارجية.",
          "سياسة الخصوصية مؤرخة في 19 يونيو 2024 وتذكر أنها سارية اعتبارًا من الإصدار 1.3.4؛ والإصدار الذي قُرئ هو 2.1.",
          "الإدخال الصوتي يسمع كل ما تقوله، ويذهب النص إلى التطبيق الذي تكتب فيه ولديه سياسته الخاصة. وإذا سجّلت أشخاصًا آخرين فتحقق من قواعد الموافقة التي تنطبق عليك. هذه معلومات عامة وليست استشارة قانونية."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**انتظاره داخل Gboard أو لوحة Samsung.** بحسب README كلتاهما مقيّدة بإدخالها الصوتي.",
          "**تجاهل FUTO Keyboard للتطبيق.** تستخدم إدخالها المدمج حتى تعطّله من إعداداتها.",
          "**بلاغ مستخدمين بخصوص SwiftKey.** يذكر README أن النص لا يُدرج أحياناً.",
          "**تطبيق لا يستجيب.** بحسب README لا تُدعم واجهة SpeechRecognizer بعد.",
          "**لغات قليلة البيانات مع نماذج صغيرة.** بحسب README تقل الدقة حيث كانت بيانات التدريب أقل."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "FUTO Voice Input مقابل البدائل",
        "content": [
          "أدوات الإملاء هذه موجودة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "FUTO Voice Input",
            "اخترها عندما": "تريد إدخالًا صوتيًا في لوحة مفاتيح أندرويد",
            "السعر": "ترخيص اختياري 7 دولارات"
          },
          {
            "الأداة": "[Superwhisper](/ar/power-local-llm/superwhisper-review)",
            "اخترها عندما": "تريد إملاءً على أندرويد وسطح المكتب، محليًا أو سحابيًا",
            "السعر": "مجاني / Pro"
          },
          {
            "الأداة": "[Notely Voice](/ar/power-local-llm/notely-voice-review)",
            "اخترها عندما": "تريد ملاحظات صوتية على أندرويد وآيفون",
            "السعر": "انظر المراجعة"
          },
          {
            "الأداة": "[Handy](/ar/power-local-llm/handy-review)",
            "اخترها عندما": "تريد إملاءً مجانيًا مفتوح المصدر على سطح المكتب",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل FUTO Voice Input مجاني؟",
            "a": "بحسب صفحات المطوّر يمكن تنزيل التطبيق دون دفع، ويطلب المطوّر ترخيصًا اختياريًا بدفعة واحدة، مدرجًا بسعر 7 دولارات على FUTO Pay وصالحًا أيضًا لـ FUTO Keyboard. وتعرض صفحة Google Play عمليات شراء داخل التطبيق."
          },
          {
            "q": "هل يعمل FUTO Voice Input دون إنترنت؟",
            "a": "بحسب المطوّر نعم: تقول صفحة Google Play إن كل المعالجة تتم دون اتصال على الجهاز وإن التطبيق يستخدم الإنترنت فقط لتنزيل نماذج اختيارية. وتذكر سياسة الخصوصية أيضًا التحقق من التحديثات والدفع وتقارير الأعطال ضمن استخدامات الشبكة."
          },
          {
            "q": "مع أي لوحات مفاتيح يعمل؟",
            "a": "يذكر README أن FUTO Keyboard وHeliBoard وFlorisBoard في الإصدارات الأحدث وAnySoftKeyboard وUnexpected Keyboard (1.23 أو أحدث) ولوحة مفاتيح AOSP مدعومة، إضافة إلى Grammarly Keyboard وMicrosoft SwiftKey. ويذكر أن Gboard ولوحة مفاتيح Samsung غير متوافقتين."
          },
          {
            "q": "هل FUTO Voice Input مفتوح المصدر؟",
            "a": "الشيفرة عامة بموجب FUTO Source First License 1.0. وبحسب نص الترخيص يُسمح بالاستخدام والتعديل للأغراض غير التجارية فقط، ولذلك تدرجه PromptQuorum على أنه مصدره متاح للاطلاع مع قيود غير تجارية."
          },
          {
            "q": "هل ما زال FUTO Voice Input قيد الصيانة؟",
            "a": "حُدّث المستودع آخر مرة في 19 نوفمبر 2026 ويذكر الموقع الإصدار v2.1. ويقول README إن التطوير انتقل في معظمه إلى FUTO Keyboard المزوّد بإدخال صوتي مدمج، وإن FUTO Voice Input سيبقى متاحًا."
          },
          {
            "q": "ما اللغات التي يدعمها؟",
            "a": "يذكر README 17 لغة لنماذج Whisper، منها الإنجليزية والألمانية والفرنسية والإسبانية واليابانية والكورية والصينية، ويقول إن النماذج الأصغر أضعف في اللغات الأقل ساعات تدريب."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب FUTO Voice Input مستخدمي أندرويد الذين يريدون تحويل الكلام إلى نص يعمل بحسب المطوّر على الهاتف ويتكامل مع لوحة مفاتيح مثل FUTO Keyboard أو HeliBoard.",
          "التحفظات: هو لأندرويد فقط، وGboard ولوحة مفاتيح Samsung غير مدعومتين، ويقول README إن التطوير انتقل في معظمه إلى FUTO Keyboard، وسياسة الخصوصية تعود إلى 2024، والترخيص يقصر الاستخدام على الأغراض غير التجارية."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[الموقع الرسمي](https://voiceinput.futo.tech/) — التنزيلات والإصدار v2.1 وعرض الترخيص.",
          "[سياسة الخصوصية](https://voiceinput.futo.org/VoiceInput/PrivacyPolicy) — التعامل مع البيانات، مؤرخة في 19 يونيو 2024.",
          "[مستودع GitHub](https://github.com/futo-org/voice-input) — README ولوحات المفاتيح المدعومة والنماذج واللغات.",
          "[ملف الترخيص](https://github.com/futo-org/voice-input/blob/master/LICENSE.md) — FUTO Source First License 1.0.",
          "[صفحة Google Play](https://play.google.com/store/apps/details?id=org.futo.voiceinput) — الوصف وقسم أمان البيانات.",
          "[FUTO Pay](https://pay2.futo.org/) — سعر الترخيص الاختياري.",
          "[FUTO Keyboard](https://keyboard.futo.org/) — نماذج Whisper وملاحظة asr4all وNemotron.",
          "[FUTO](https://futo.tech/) — موقع المطوّر وعنوانه."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مقارنة نماذج LLM المحلية للصوت](/ar/power-local-llm/local-llm-voice-audio-compared) — أدوات الصوت جنبًا إلى جنب.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/futo-voice-input-review-hero-ko.webp",
    "title": "FUTO Voice Input 리뷰: 내 키보드에 음성 입력",
    "seoTitle": "FUTO Voice Input 리뷰: 내 키보드에 음성 입력",
    "intro": "FUTO Voice Input은 Android 음성 입력을 지원하는 키보드와 앱에 음성 인식 기능을 더해 주는 Android 앱입니다. 개발사에 따르면 음성 모델이 전적으로 휴대폰에서 실행됩니다. 이 리뷰는 기능, 라이선스, 가격, 한계를 다룹니다.",
    "metaDescription": "쓰던 Android 키보드는 그대로 두고, 개발사에 따르면 휴대폰에서 동작하는 음성 입력을 추가합니다. 설치, 지원 키보드, 모델, 가격, 라이선스를 정리했습니다.",
    "twitterDescription": "FUTO Voice Input: HeliBoard 등에 휴대폰 내 음성 입력 추가(개발사 설명). 설치와 한계.",
    "audience": "키보드나 앱에서 음성으로 입력하려는 Android 사용자로, 개발사가 말하는 휴대폰 내 처리 범위, 라이선스가 허용하는 것, 사용할 수 있는 키보드를 알고 싶은 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "futo voice input review",
    "targetKeywords": [
      "futo voice input 리뷰",
      "futo voice input 오프라인",
      "android 오프라인 음성 입력",
      "whisper 음성 입력 android",
      "futo keyboard 음성 입력"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**FUTO Voice Input을 쓰면 HeliBoard, FlorisBoard, AnySoftKeyboard 같은 키보드를 그대로 두고, 개발사에 따르면 휴대폰에서 전부 처리되는 음성 입력을 더할 수 있습니다.** Android의 음성 입력 인터페이스로 연결되는 앱이며 Whisper, Parakeet, asr4all 모델을 지원합니다. 코드는 FUTO Source First License 1.0으로 공개되어 있고 사용은 비상업적 목적으로 제한됩니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "지금 쓰는 키보드에 개인정보를 지키는 음성 입력을 추가할 수 있습니까?",
        "answer": "지원 키보드라면 가능합니다. HeliBoard와 FUTO Keyboard 등에서 동작하며, 개발사는 모든 처리가 기기에서 이뤄지고 녹음은 저장되거나 전송되지 않는다고 밝힙니다. 개인정보 처리방침에는 업데이트 확인, 모델 다운로드, 결제, 비정상 종료 보고서의 네트워크 사용도 적혀 있습니다. Gboard와 삼성 키보드는 지원하지 않습니다.",
        "bullets": [
          "개발사는 앱을 내려받도록 제공하면서 선택적인 1회 라이선스를 안내하며, FUTO Pay에는 7달러로 올라 있고 FUTO Keyboard에도 유효합니다.",
          "Android 전용입니다. README는 FUTO Keyboard와 HeliBoard를 지원, Gboard와 삼성 키보드는 지원 안 함으로 적고 있습니다.",
          "확인한 최신 버전은 v2.1이며, 저장소의 마지막 업데이트는 2026년 11월 19일입니다."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "FUTO Voice Input 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "하는 일",
        "anchor": "what-is-futo-voice-input"
      },
      {
        "label": "설치 방법",
        "anchor": "setup"
      },
      {
        "label": "모델과 한계",
        "anchor": "model-and-limits"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "라이선스와 가격",
        "anchor": "plans"
      },
      {
        "label": "개인정보와 한계",
        "anchor": "privacy"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "대안",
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
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "FUTO Voice Input은 개발사에 따르면 음성 모델을 전적으로 휴대폰에서 실행하고 다른 키보드·앱과 연동되는 Android 음성 인식 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "앱을 설치하고 음성 모델을 내려받은 뒤 키보드의 음성 입력으로 선택하면, 말한 내용이 커서 위치에 입력됩니다. 개발사에 따르면 음성은 휴대폰 안에 머뭅니다."
          }
        ],
        "items": [
          "Android 전용입니다. README에는 FUTO Keyboard, HeliBoard 등 사용할 수 있는 키보드가 나와 있습니다.",
          "모델은 README 기준 Whisper, Parakeet, asr4all이며, 개발사의 키보드 페이지에는 Nemotron도 언급됩니다.",
          "라이선스는 FUTO Source First License 1.0으로, 소스를 볼 수 있지만 비상업적 사용 제한이 있습니다.",
          "가격: 개발사는 선택적인 1회 라이선스를 안내하며 FUTO Pay에는 7달러로 올라 있습니다.",
          "확인한 최신 버전은 v2.1이며, 저장소의 마지막 업데이트는 2026년 11월 19일입니다.",
          "README에 따르면 개발은 음성 입력을 내장한 FUTO Keyboard 쪽으로 대부분 옮겨 갔습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "개발사의 웹사이트, 개인정보 처리방침, 스토어 페이지, 저장소를 바탕으로 합니다. PromptQuorum은 FUTO Voice Input을 설치하거나 테스트하지 않았습니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "FUTO Voice Input 받기",
        "content": [
          "**FUTO Voice Input은 Google Play, 개발사의 F-Droid 저장소, 독립 실행형 APK 중 하나로 설치할 수 있으며, 세 가지 모두 공식 웹사이트에 링크되어 있습니다.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[voiceinput.futo.tech](https://voiceinput.futo.tech/)"
          },
          {
            "항목": "Google Play",
            "링크": "[Google Play의 FUTO Voice Input](https://play.google.com/store/apps/details?id=org.futo.voiceinput)"
          },
          {
            "항목": "독립 실행형 APK",
            "링크": "[독립 실행형 APK (약 70 MB)](https://voiceinput.futo.org/VoiceInput/standalone.apk)"
          },
          {
            "항목": "F-Droid 저장소",
            "링크": "[FUTO F-Droid 저장소](https://app.futo.org/fdroid/repo/)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub 소스 미러](https://github.com/futo-org/voice-input)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[개인정보 처리방침](https://voiceinput.futo.org/VoiceInput/PrivacyPolicy)"
          },
          {
            "항목": "라이선스",
            "링크": "[FUTO Source First License 1.0](https://github.com/futo-org/voice-input/blob/master/LICENSE.md)"
          }
        ],
        "note": "저장소의 빌드 파일은 최소 요구 사양을 Android 7.0(API 레벨 24)으로 지정합니다. README는 Play 스토어, 자동 업데이트가 있는 독립 실행형, F-Droid, 개발용의 네 가지 빌드를 설명합니다. 개인정보 처리방침에 따르면 Google Play 빌드는 스스로 업데이트를 확인하지 않습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "FUTO Voice Input"
        ],
        "rows": [
          {
            "항목": "버전",
            "FUTO Voice Input": "v2.1 (웹사이트)"
          },
          {
            "항목": "저장소 마지막 업데이트",
            "FUTO Voice Input": "2026년 11월 19일 (GitHub)"
          },
          {
            "항목": "라이선스",
            "FUTO Voice Input": "FUTO Source First License 1.0"
          },
          {
            "항목": "플랫폼",
            "FUTO Voice Input": "Android 7.0 이상 (빌드 파일)"
          },
          {
            "항목": "처리 방식",
            "FUTO Voice Input": "휴대폰 내 처리 (개발사 설명)"
          },
          {
            "항목": "가격",
            "FUTO Voice Input": "선택 라이선스 7달러 (FUTO Pay)"
          },
          {
            "항목": "개발사",
            "FUTO Voice Input": "FUTO Holdings, Inc. (라이선스 파일)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-futo-voice-input",
        "title": "FUTO Voice Input이 하는 일",
        "content": [
          "**FUTO Voice Input은 Android에 음성 인식을 더해 줍니다. 말하면 사용 중인 앱이나 키보드에 텍스트가 입력됩니다.** README에 따르면 일부 앱과 키보드가 쓰는 Android 음성 인식 인텐트와, 키보드가 키보드 대신 열 수 있는 음성 입력 방식을 지원합니다.",
          "README는 함께 쓸 수 있는 키보드로 FUTO Keyboard, HeliBoard, 최신 릴리스의 FlorisBoard, AnySoftKeyboard, Unexpected Keyboard(1.23 이상), AOSP 키보드를 듭니다. Grammarly Keyboard와 Microsoft SwiftKey도 지원으로 적혀 있으며, README는 SwiftKey에서 텍스트가 가끔 입력되지 않는다고 사용자들이 보고했다고 덧붙입니다. Gboard와 삼성 키보드는 호환되지 않는 것으로 적혀 있고, SpeechRecognizer API는 아직 지원하지 않습니다.",
          "개발사의 키보드 페이지에 따르면 FUTO Keyboard에는 Whisper 모델이 내장되어 있지만 asr4all과 Nemotron은 현재 별도 앱인 FUTO Voice Input이 필요합니다. README는 개발이 대부분 FUTO Keyboard로 옮겨 갔지만, 다른 키보드와 쓰려는 사용자를 위해 FUTO Voice Input은 계속 제공된다고 덧붙입니다."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "FUTO Voice Input 설치 방법",
        "content": [
          "**앱을 설치하고 지원 키보드를 고른 뒤 음성 버튼을 사용합니다.**"
        ],
        "numberedItems": [
          "Google Play, 개발사의 F-Droid 저장소 또는 [웹사이트](https://voiceinput.futo.tech/)의 단독 APK로 설치합니다.",
          "HeliBoard, FUTO Keyboard, AnySoftKeyboard 같은 지원 키보드를 사용합니다. 앱 도움말에서도 키보드 지원을 다룹니다.",
          "음성 모델을 선택하면 앱이 내려받도록 합니다.",
          "키보드의 음성 버튼을 누르면 키보드 자리에 음성 패널이 열립니다.",
          "FUTO Keyboard에서 이 앱을 쓰려면 설정에서 내장 음성 입력을 끕니다."
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "모델과 한계",
        "content": [
          "**README에 따르면 FUTO Voice Input은 Whisper, Parakeet, asr4all 음성 모델을 실행하며 필요할 때 내려받습니다.** README는 OpenAI Whisper와 whisper.cpp 프로젝트를 언급합니다."
        ],
        "columns": [
          "항목",
          "프로젝트 설명",
          "한계"
        ],
        "rows": [
          {
            "항목": "모델",
            "프로젝트 설명": "Whisper, Parakeet, asr4all",
            "한계": "필요할 때 내려받음"
          },
          {
            "항목": "언어",
            "프로젝트 설명": "Whisper용 17개 (README)",
            "한계": "README: 소형 모델은 드문 언어에 약함"
          },
          {
            "항목": "하드웨어",
            "프로젝트 설명": "RAM 수치 명시 없음",
            "한계": "–"
          },
          {
            "항목": "Android",
            "프로젝트 설명": "Android 7.0 이상 (빌드 파일)",
            "한계": "iPhone 버전 없음"
          },
          {
            "항목": "키보드",
            "프로젝트 설명": "FUTO Keyboard, HeliBoard 등",
            "한계": "Gboard, 삼성 키보드는 미지원"
          }
        ],
        "note": "README는 Whisper 모델용 언어로 영어, 중국어, 독일어, 스페인어, 러시아어, 프랑스어, 포르투갈어, 한국어, 일본어, 튀르키예어, 폴란드어, 이탈리아어, 스웨덴어, 네덜란드어, 카탈루냐어, 핀란드어, 인도네시아어를 듭니다. 학습 시간이 1,000시간을 넘는 언어만 제공하며, 중국어 출력에서는 번체와 간체가 섞일 수 있다고 합니다. 한국어도 목록에 포함되어 있습니다."
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**메시지 받아쓰기.** 지원 키보드의 음성 버튼을 누르고 말하면 커서 위치에 입력됩니다.",
          "**앱 안에서 말하기.** Android 음성 인식 인텐트를 쓰는 앱에서는 떠 있는 창이 열립니다.",
          "**다른 모델 쓰기.** asr4all은 이 앱으로 사용합니다. 개발사는 FUTO Keyboard에서 asr4all과 Nemotron을 쓰려면 이 앱이 필요하다고 합니다.",
          "**다른 언어로 입력.** README는 Whisper 모델의 17개 언어를 나열합니다."
        ]
      },
      "pricing": {
        "id": "plans",
        "title": "라이선스와 가격",
        "content": [
          "**코드는 FUTO Source First License 1.0으로 공개되어 있고, 개발사는 앱을 내려받도록 제공하면서 선택적인 1회 결제를 안내합니다.** 라이선스 본문에 따르면 사용과 수정은 비상업적 목적에만 허용되므로, PromptQuorum은 이를 비상업적 제한이 있는 소스 공개(source-available)로 분류합니다."
        ],
        "columns": [
          "항목",
          "개발사 설명"
        ],
        "rows": [
          {
            "항목": "라이선스",
            "개발사 설명": "FUTO Source First License 1.0"
          },
          {
            "항목": "사용·수정",
            "개발사 설명": "비상업적 목적만 (라이선스 본문)"
          },
          {
            "항목": "배포",
            "개발사 설명": "무료이며 비상업적인 경우만"
          },
          {
            "항목": "결제 코드",
            "개발사 설명": "배포하는 사본에도 남겨야 함"
          },
          {
            "항목": "선택 라이선스",
            "개발사 설명": "FUTO Pay 7달러, FUTO Keyboard에도 유효"
          }
        ],
        "note": "개인정보 처리방침에는 앱이 유용하다고 느끼면 결제를 선택할 수 있다고 적혀 있고, 웹사이트도 「Help Us Keep Running」에서 1회 결제를 안내합니다. PromptQuorum이 읽은 페이지에는 결제하지 않으면 잠기는 기능이 설명되어 있지 않으며, Google Play 페이지에는 앱 내 구입이 표시됩니다. 가격은 2026년 12월 24일에 확인한 pay2.futo.org 기준입니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**개발사에 따르면 마이크 데이터는 휴대폰에서 처리되며, 네트워크는 업데이트 확인, 모델 다운로드, 결제, 비정상 종료 보고서에 쓰입니다.**"
        ],
        "items": [
          "Google Play 페이지에는 모든 처리가 기기에서 완전히 오프라인으로 이루어지고, 녹음은 저장되거나 어디로도 전송되지 않으며, 선택 모델을 내려받을 때만 인터넷을 쓴다고 적혀 있습니다.",
          "개인정보 처리방침에는 마이크 데이터가 항상 기기에서 처리되며 다른 곳으로 전송되지 않는다고 적혀 있습니다.",
          "방침은 외부 요청으로 이틀에 한 번 업데이트 확인(Google Play 빌드 제외), 사용자가 선택하는 모델 다운로드, 사용자가 선택하는 결제, 사용자가 선택하는 비정상 종료 보고서를 듭니다. 이 요청 과정에서 IP 주소가 서비스 제공업체에 처리될 수 있다고 밝힙니다.",
          "방침에 따르면 독립 실행형 빌드의 결제는 Stripe가 처리하고, Google Play 빌드에는 Google의 결제 라이브러리가 포함됩니다.",
          "방침에 따르면 비정상 종료 보고서 전송에 동의하면 기기 정보와 종료 상세 정보가 개발사로 전송됩니다.",
          "개발자가 작성한 Google Play 데이터 보안 항목에는 수집하는 데이터가 없고 제3자와 공유하는 데이터도 없다고 적혀 있습니다.",
          "개인정보 처리방침의 날짜는 2024년 6월 19일이며 버전 1.3.4부터 유효하다고 밝힙니다. 확인한 버전은 2.1입니다.",
          "음성 입력은 사용자가 하는 말을 모두 듣고, 텍스트는 입력 중인 앱으로 전달되며 그 앱에는 별도의 방침이 적용됩니다. 다른 사람의 목소리를 녹음한다면 본인에게 적용되는 동의 규칙을 확인하세요. 이는 일반 정보이며 법률 자문이 아닙니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**Gboard나 삼성 키보드에서 쓰려 하기.** README에 따르면 두 키보드는 정해진 음성 입력만 씁니다.",
          "**FUTO Keyboard가 앱을 쓰지 않음.** 설정에서 내장 음성 입력을 끄기 전까지는 내장 기능을 씁니다.",
          "**사용자 보고(SwiftKey).** README에는 텍스트가 가끔 입력되지 않는다는 보고가 있다고 적혀 있습니다.",
          "**앱이 반응하지 않음.** README에 따르면 SpeechRecognizer API는 아직 지원하지 않습니다.",
          "**작은 모델로 학습 데이터가 적은 언어 인식.** README는 이런 언어에서 정확도가 낮다고 밝힙니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "FUTO Voice Input과 대안 비교",
        "content": [
          "디렉터리에는 다음 받아쓰기 도구도 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "FUTO Voice Input",
            "이럴 때 선택": "Android 키보드에서 음성 입력을 쓰고 싶을 때",
            "가격": "선택 라이선스 7달러"
          },
          {
            "도구": "[Superwhisper](/ko/power-local-llm/superwhisper-review)",
            "이럴 때 선택": "Android와 PC에서 로컬·클라우드로 받아쓰고 싶을 때",
            "가격": "무료 / Pro"
          },
          {
            "도구": "[Notely Voice](/ko/power-local-llm/notely-voice-review)",
            "이럴 때 선택": "Android와 iPhone에서 음성 메모를 쓰고 싶을 때",
            "가격": "리뷰 참조"
          },
          {
            "도구": "[Handy](/ko/power-local-llm/handy-review)",
            "이럴 때 선택": "PC에서 무료 오픈소스 받아쓰기를 원할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "FUTO Voice Input은 무료인가요?",
            "a": "개발사의 페이지에 따르면 앱은 결제 없이 내려받을 수 있고, 개발사는 선택적인 1회 라이선스를 안내하며 FUTO Pay에는 7달러로 올라 있고 FUTO Keyboard에도 유효합니다. Google Play 페이지에는 앱 내 구입이 표시됩니다."
          },
          {
            "q": "FUTO Voice Input은 오프라인으로 작동하나요?",
            "a": "개발사에 따르면 그렇습니다. Google Play 페이지에는 모든 처리가 기기에서 오프라인으로 이루어지며 인터넷은 선택 모델을 내려받을 때만 쓴다고 적혀 있습니다. 개인정보 처리방침은 업데이트 확인, 결제, 비정상 종료 보고서도 네트워크 사용으로 듭니다."
          },
          {
            "q": "어떤 키보드와 함께 쓸 수 있나요?",
            "a": "README는 FUTO Keyboard, HeliBoard, 최신 릴리스의 FlorisBoard, AnySoftKeyboard, Unexpected Keyboard(1.23 이상), AOSP 키보드를 지원으로 적고 Grammarly Keyboard와 Microsoft SwiftKey도 듭니다. Gboard와 삼성 키보드는 호환되지 않는 것으로 적혀 있습니다."
          },
          {
            "q": "FUTO Voice Input은 오픈소스인가요?",
            "a": "코드는 FUTO Source First License 1.0으로 공개되어 있습니다. 라이선스 본문에 따르면 사용과 수정은 비상업적 목적에만 허용되므로, PromptQuorum은 이를 비상업적 제한이 있는 소스 공개로 분류합니다."
          },
          {
            "q": "FUTO Voice Input은 아직 유지보수되나요?",
            "a": "저장소는 2026년 11월 19일에 마지막으로 업데이트되었고 웹사이트에는 v2.1 버전이 표시됩니다. README는 개발이 음성 입력을 내장한 FUTO Keyboard로 대부분 옮겨 갔으며 FUTO Voice Input은 계속 제공된다고 밝힙니다."
          },
          {
            "q": "어떤 언어를 지원하나요?",
            "a": "README는 Whisper 모델용으로 17개 언어를 들며 영어, 독일어, 프랑스어, 스페인어, 일본어, 한국어, 중국어가 포함됩니다. 학습 시간이 적은 언어에서는 소형 모델이 더 못한 성능을 보인다고도 적혀 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "FUTO Voice Input은 개발사에 따르면 휴대폰에서 실행되고 FUTO Keyboard나 HeliBoard 같은 키보드와 연동되는 음성 인식을 원하는 Android 사용자에게 맞습니다.",
          "유의할 점: Android 전용이고, Gboard와 삼성 키보드는 지원하지 않으며, README에 따르면 개발이 대부분 FUTO Keyboard로 옮겨 갔고, 개인정보 처리방침이 2024년 것이며, 라이선스가 사용을 비상업적 목적으로 제한한다는 점입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[공식 웹사이트](https://voiceinput.futo.tech/) — 다운로드, 버전 v2.1, 라이선스 안내.",
          "[개인정보 처리방침](https://voiceinput.futo.org/VoiceInput/PrivacyPolicy) — 데이터 처리, 2024년 6월 19일자.",
          "[GitHub 저장소](https://github.com/futo-org/voice-input) — README, 지원 키보드, 모델, 언어.",
          "[라이선스 파일](https://github.com/futo-org/voice-input/blob/master/LICENSE.md) — FUTO Source First License 1.0.",
          "[Google Play 페이지](https://play.google.com/store/apps/details?id=org.futo.voiceinput) — 설명과 데이터 보안 항목.",
          "[FUTO Pay](https://pay2.futo.org/) — 선택 라이선스 가격.",
          "[FUTO Keyboard](https://keyboard.futo.org/) — Whisper 모델, asr4all과 Nemotron 관련 안내.",
          "[FUTO](https://futo.tech/) — 개발사 웹사이트와 주소."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 LLM 음성·오디오 비교](/ko/power-local-llm/local-llm-voice-audio-compared) — 음성 도구 나란히 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
