// Dictate Keyboard Review: open-source Android voice keyboard (on-device speech models or your own cloud provider / server)
// Slug: dictate-keyboard-review
// Facts read 2026-12-24 from the GitHub repository DevEmperor/DictateKeyboard (README, LICENSE, SECURITY.md, PRIVACY_POLICY.md, build files, GitHub API, release v6.5.1), the official website dictatekeyboard.com
// (raw HTML head, JSON-LD and FAQ markup) and the Google Play listing net.devemperor.dictate (price per country). Not hands-on tested, no network capture.
// Stale-project warning is OFF (release 6.5.1 on 2026-12-02, last push 2026-12-22).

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
    "heroImage": "/images/dictate-keyboard-review-hero-en.webp",
    "title": "Dictate Keyboard Review: Offline Voice Typing in Any App",
    "seoTitle": "Dictate Keyboard Review: Offline Voice Typing in Any App",
    "intro": "Dictate Keyboard is an open-source Android keyboard that, according to the maker, types what you say, either with speech models on the phone or through a provider you choose. This review covers modes, privacy limits, price and alternatives.",
    "metaDescription": "Dictate Keyboard types what you say in any Android app, with free on-device models or your own provider. Setup, models, price and privacy explained.",
    "twitterDescription": "Dictate Keyboard review: offline voice typing in any Android app. Setup, speech models, price and privacy.",
    "audience": "Android users who want to dictate into any app and need to know, from the maker’s own pages, which modes keep audio on the phone, what the paid Google Play app costs and what a keyboard that handles everything you type or say means for privacy.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "dictate keyboard review",
    "targetKeywords": [
      "dictate keyboard review",
      "open source android voice keyboard",
      "offline speech to text keyboard android",
      "whisper keyboard android",
      "voice typing keyboard privacy"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Dictate Keyboard types what you say into any Android app, and per the maker a downloaded model does it on the phone with no internet and no account.** A floating button also lets you keep your current keyboard. The app is a one-time Google Play purchase; the source is Apache-2.0.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Dictate Keyboard send my voice to the cloud?",
        "answer": "With on-device recognition you can voice type offline in any app and the audio stays on the phone, according to the maker. With your own API key the audio goes straight to the provider you pick, and only the optional Dictate Cloud credit routes it through a server the maker operates.",
        "bullets": [
          "Apache-2.0 source; paid app on Google Play ($4.49 on the US listing, read on 1 January 2027), no subscription according to the website.",
          "Android 8.0 or later according to the website; a Wear OS app is included.",
          "Latest release read: 6.6.0, published on 29 December 2026."
        ],
        "updatedDate": "2027-01-01"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get Dictate Keyboard",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What Dictate Keyboard Does",
        "anchor": "what-is-dictate-keyboard"
      },
      {
        "label": "How to Set Up Dictate Keyboard",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Models and Limits",
        "anchor": "model-and-limits"
      },
      {
        "label": "Privacy and Limits",
        "anchor": "privacy"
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
            "text": "Dictate Keyboard is an open-source Android keyboard that, according to the maker, types what you say into any app."
          },
          {
            "type": "plain-terms",
            "text": "You tap the microphone, speak, and the text appears in the field; the maker says recognition can run on the phone with a downloaded model or at a cloud provider or server you choose."
          }
        ],
        "items": [
          "Modes, according to the maker: an on-device model, your own API key, your own server, or optional prepaid Dictate Cloud credit.",
          "Models named in the README: Whisper, NVIDIA Parakeet, Canary, Dolphin and others, downloaded inside the app.",
          "Extras listed in the README: AI rewording prompts, offline translation, a dictation history and a Wear OS keyboard.",
          "The source is Apache-2.0 licensed; the app is a paid purchase on Google Play ($4.49 on the US listing, read on 24 December 2026), and the website says there is no subscription.",
          "Latest release read: 6.6.0, published on 29 December 2026; 6.6.0 adds fallback providers and the Cohere Transcribe 2 Nano offline model."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the repository, wiki, privacy policy and store listing, read on 1 January 2027. Not hands-on tested by PromptQuorum."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Dictate Keyboard",
        "content": [
          "**Install Dictate Keyboard from Google Play; the website and the README both point there.** The GitHub releases page lists versions but carries no APK files. The README calls the Play price a small fee that supports development and says it includes free lifetime updates."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[dictatekeyboard.com](https://dictatekeyboard.com)"
          },
          {
            "Item": "Google Play",
            "Link": "[Dictate Keyboard on Google Play](https://play.google.com/store/apps/details?id=net.devemperor.dictate)"
          },
          {
            "Item": "Source code",
            "Link": "[Dictate Keyboard on GitHub](https://github.com/DevEmperor/DictateKeyboard)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Privacy policy](https://github.com/DevEmperor/DictateKeyboard/blob/main/PRIVACY_POLICY.md)"
          },
          {
            "Item": "Security policy",
            "Link": "[Security policy](https://github.com/DevEmperor/DictateKeyboard/blob/main/SECURITY.md)"
          }
        ],
        "note": "The Wear OS watch app belongs to the same project, according to the README; the website lists Wear OS 3 or later. The Play listing shows the price per country and was read on 24 December 2026."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Dictate Keyboard"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Dictate Keyboard": "6.6.0"
          },
          {
            "Attribute": "Released",
            "Dictate Keyboard": "29 December 2026"
          },
          {
            "Attribute": "Last commit",
            "Dictate Keyboard": "30 December 2026"
          },
          {
            "Attribute": "Licence",
            "Dictate Keyboard": "Apache-2.0; models carry their own"
          },
          {
            "Attribute": "Platform",
            "Dictate Keyboard": "Android 8.0+ (website); Wear OS 3+"
          },
          {
            "Attribute": "Processing",
            "Dictate Keyboard": "On-device or your provider (maker)"
          },
          {
            "Attribute": "Price",
            "Dictate Keyboard": "$4.49 on Google Play (US); maker: no subscription"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-dictate-keyboard",
        "title": "What Dictate Keyboard Does",
        "content": [
          "**Dictate Keyboard is a keyboard app: you tap the microphone in any text field and the transcribed text is typed there.** It is a fork of FlorisBoard, so, according to the README, it also works as a full typing keyboard with glide typing, suggestions and autocorrect.",
          "The README lists push-to-talk, real-time transcription, long recordings transcribed in segments, a searchable dictation history, find-and-replace rules, AI rewording with custom prompts, translation and text scanning that the maker says run on the phone, and a Wear OS keyboard.",
          "An optional floating button can dictate into apps while another keyboard stays active. The privacy policy says it uses an Android accessibility service and is off until you switch it on."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Dictate Keyboard",
        "content": [
          "**The maker’s Getting started order:**"
        ],
        "numberedItems": [
          "Buy and install Dictate Keyboard from Google Play.",
          "Tap \"Let’s go\" and allow microphone access.",
          "Choose how it transcribes: on-device, Dictate Cloud, your own API key or your own server.",
          "Speak a test sentence on the setup page.",
          "Switch Dictate on in Android’s system settings and select it in the keyboard picker, or keep your keyboard and use only the floating button."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "content": [
          "**What the project states about devices:**"
        ],
        "items": [
          "**Phone:** Android 8.0 or later; no minimum specs are required by the on-device guide, which advises starting with a small model on older phones.",
          "**Storage:** offline models run from about 70 MB to about 730 MB per the [wiki](https://github.com/DevEmperor/DictateKeyboard/wiki/On-device-transcription).",
          "**Watch:** Wear OS 3 or later."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "items": [
          "**On the phone:** Whisper, Parakeet, Canary, SenseVoice, Dolphin, Kroko and others are downloaded inside the app.",
          "**Live text offline:** Kroko models can type while you speak with Real-time transcription on.",
          "**Your own server:** any server that speaks the OpenAI API.",
          "**Rewording:** it needs a provider; Ollama is on the README’s list for rewording."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Dictate on a plane.** Download a model once, choose On-device and speak into any text field.",
          "**Read a voice message.** Share it from WhatsApp, Telegram or another app with Dictate to get the text.",
          "**Keep Gboard.** Turn on the floating button and dictate above the keyboard you already use.",
          "**Polish a draft.** One tap on a prompt makes it friendlier, shorter, a list or another language, using your rewording provider."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Wrong language.** With automatic detection, short recordings are easy to misjudge; tick only the languages you speak or pin one, per the [FAQ](https://github.com/DevEmperor/DictateKeyboard/wiki/FAQ-and-troubleshooting).",
          "**\"No speech detected\" when whispering.** Speak up or turn off \"Skip silent recordings\".",
          "**Custom words ignored offline.** On-device models take no prompt; use Custom mappings.",
          "**Slow offline dictation.** Whisper always processes a 30-second window; Parakeet, Canary or SenseVoice are much faster for short lines, per the FAQ."
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "Models and Limits",
        "content": [
          "**The maker lists four ways to power the app and says you pick one during setup.** On-device models have to be downloaded first; cloud modes use the provider or server you configure."
        ],
        "columns": [
          "Item",
          "What the project says",
          "Limit"
        ],
        "rows": [
          {
            "Item": "Setup routes",
            "What the project says": "Own API key, own server, on-device model, or Dictate Cloud credit",
            "Limit": "Cloud routes need a network"
          },
          {
            "Item": "On-device models",
            "What the project says": "Whisper, Parakeet, Canary, Dolphin and others",
            "Limit": "Download first; sizes vary"
          },
          {
            "Item": "Providers",
            "What the project says": "OpenAI, Gemini, Groq, Deepgram, Soniox and more",
            "Limit": "Provider bills and policies apply"
          },
          {
            "Item": "Languages",
            "What the project says": "Over a hundred (README)",
            "Limit": "On-device models cover fewer"
          },
          {
            "Item": "Devices",
            "What the project says": "Android 8.0+ (website); Wear OS 3+",
            "Limit": "No iOS or desktop version listed"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**According to the maker’s privacy policy, where your audio goes depends on the mode you choose.** A keyboard handles everything you type or say, so the settings and the provider you pick matter."
        ],
        "items": [
          "The privacy policy says that by default the maker is not involved: with your own API key the audio goes straight from the phone to the provider you choose, and with on-device recognition it never leaves the phone. The provider’s own policy applies to cloud modes.",
          "Dictate Cloud, the optional prepaid credit bought through Google Play, routes audio and text through a server the maker operates. The README says it stores neither the recording nor the text and publishes the server source in the repository.",
          "The privacy policy says the app has no advertising, tracking, telemetry or crash-reporting SDKs and does not log keystrokes or collect what you type in other apps.",
          "Rewording sends the selected text to the provider you configured, according to the policy. Before using any voice keyboard for passwords, health, legal or other sensitive text, check the provider and the settings.",
          "The policy says the dictation history stays on the phone, is on by default with 50 entries, keeps source audio only if you switch that on (failed attempts excepted), and records nothing in password fields or incognito mode.",
          "The optional floating button uses an Android accessibility service; the policy says it reads the text field you are in and the app in front, and stores nothing it reads.",
          "If you record other people, check the local rules on consent first. This is general information, not legal advice."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Dictate Keyboard vs. Alternatives",
        "content": [
          "These dictation and voice tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Dictate Keyboard",
            "Pick it when": "You want an open-source Android keyboard with on-device or own-provider speech",
            "Price": "Paid"
          },
          {
            "Tool": "[Superwhisper](/power-local-llm/superwhisper-review)",
            "Pick it when": "You want one dictation app across Mac, Windows, Linux, iPhone and Android",
            "Price": "Freemium"
          },
          {
            "Tool": "[Notely Voice](/power-local-llm/notely-voice-review)",
            "Pick it when": "You want a voice note taker for iPhone and Android with on-device transcription",
            "Price": "Freemium"
          },
          {
            "Tool": "[AquaVoice](/power-local-llm/aquavoice-review)",
            "Pick it when": "You accept cloud dictation that types into the active app",
            "Price": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Dictate Keyboard free?",
            "a": "The source code is Apache-2.0 licensed, but the Google Play app is a paid purchase ($4.49 on the US listing, read on 24 December 2026). The README calls it a small fee that supports development, and the website says there is no subscription. Cloud providers bill their own API use, according to the website."
          },
          {
            "q": "Does Dictate Keyboard work offline?",
            "a": "According to the maker, yes with a downloaded on-device model: the README says no internet is needed and nothing leaves the phone. Model downloads, rewording and cloud transcription need a network service."
          },
          {
            "q": "Which languages does Dictate Keyboard support?",
            "a": "The README says about a hundred languages and automatic detection. On-device models cover fewer: Parakeet Ultra covers 25 languages and Dolphin covers Arabic, Hindi and 38 others, per the website."
          },
          {
            "q": "Does Dictate Keyboard need the accessibility permission?",
            "a": "Not for the keyboard itself, according to the README and the privacy policy. According to the same sources, only the optional floating button uses an accessibility service, and it is off until you switch it on."
          },
          {
            "q": "Who makes Dictate Keyboard?",
            "a": "The privacy policy names Jannis Zahn, trading as DevEmperor, with a German address as the developer. The security policy says the project is maintained by one person."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Dictate Keyboard suits Android users who want an open-source voice keyboard and prefer to choose between on-device speech models and their own cloud provider or server, as the maker describes.",
          "Before you buy: cloud modes send audio to the provider you pick, the optional floating button relies on an accessibility service, and the maker says the project is maintained by one person."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/DevEmperor/DictateKeyboard): README and Apache-2.0 licence, read 1 January 2027.",
          "[Release 6.6.0](https://github.com/DevEmperor/DictateKeyboard/releases/tag/v6.6.0): current version.",
          "[Wiki](https://github.com/DevEmperor/DictateKeyboard/wiki): setup, on-device models and FAQ, read 1 January 2027.",
          "[Privacy policy](https://github.com/DevEmperor/DictateKeyboard/blob/main/PRIVACY_POLICY.md) — data handling and the maker’s address.",
          "[Security policy](https://github.com/DevEmperor/DictateKeyboard/blob/main/SECURITY.md) — scope and maintenance.",
          "[Google Play](https://play.google.com/store/apps/details?id=net.devemperor.dictate) — price and update date.",
          "[Website](https://dictatekeyboard.com) — features and FAQ."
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
      "angle": "offline voice typing in any app",
      "fact": "Per the maker, with a downloaded model Dictate types into any app with no internet and no account, and the voice stays on the phone.",
      "sourceUrl": "https://github.com/DevEmperor/DictateKeyboard#readme",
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
    "heroImage": "/images/dictate-keyboard-review-hero-de.webp",
    "title": "Dictate Keyboard Review: Offline diktieren in jeder App",
    "seoTitle": "Dictate Keyboard Review: Offline diktieren in jeder App",
    "intro": "Dictate Keyboard ist eine Open-Source-Tastatur für Android, die laut Hersteller Gesprochenes tippt, entweder mit Sprachmodellen auf dem Handy oder über einen Anbieter Ihrer Wahl. Der Test behandelt Modi, Datenschutzgrenzen, Preis und Alternativen.",
    "metaDescription": "Dictate Keyboard tippt in jeder Android-App, was Sie sagen: mit Modellen auf dem Gerät oder eigenem Anbieter. Einrichtung, Preis und Datenschutz.",
    "twitterDescription": "Dictate Keyboard Review: offline diktieren in jeder Android-App. Einrichtung, Sprachmodelle, Preis und Datenschutz.",
    "audience": "Android-Nutzer, die in jede App diktieren möchten und anhand der Herstellerseiten wissen wollen, welche Modi die Audiodaten auf dem Handy lassen, was die kostenpflichtige Google-Play-App kostet und was eine Tastatur, die alles Getippte und Gesprochene verarbeitet, für den Datenschutz bedeutet.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "dictate keyboard review",
    "targetKeywords": [
      "dictate keyboard test",
      "open source android sprachtastatur",
      "offline spracheingabe tastatur android",
      "whisper tastatur android",
      "spracheingabe tastatur datenschutz"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Dictate Keyboard tippt in jeder Android-App, was Sie sagen, und laut Hersteller erledigt das ein heruntergeladenes Modell auf dem Telefon ohne Internet und ohne Konto.** Über eine schwebende Schaltfläche können Sie Ihre bisherige Tastatur behalten. Die App ist ein einmaliger Kauf bei Google Play; der Quellcode steht unter Apache-2.0.",
    "quickAnswerTop": {
      "de": {
        "question": "Sendet Dictate Keyboard meine Stimme in die Cloud?",
        "answer": "Mit der Erkennung auf dem Gerät diktieren Sie laut Hersteller offline in jeder App, und das Audio bleibt auf dem Telefon. Mit eigenem API-Schlüssel geht es direkt an den gewählten Anbieter, und nur das optionale Dictate-Cloud-Guthaben läuft über einen Server des Herstellers.",
        "bullets": [
          "Quellcode unter Apache-2.0; kostenpflichtige App bei Google Play (4,79 € im deutschen Eintrag, gelesen am 24. Dezember 2026), laut Website ohne Abo.",
          "Laut Website ab Android 8.0; eine Wear-OS-App ist enthalten.",
          "Gelesene aktuelle Version: 6.6.0 vom 29. Dezember 2026."
        ],
        "updatedDate": "2027-01-01"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Dictate Keyboard holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was Dictate Keyboard kann",
        "anchor": "what-is-dictate-keyboard"
      },
      {
        "label": "Dictate Keyboard einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Unterstützung für lokale Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Modelle und Grenzen",
        "anchor": "model-and-limits"
      },
      {
        "label": "Datenschutz und Grenzen",
        "anchor": "privacy"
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
            "text": "Dictate Keyboard ist eine Open-Source-Tastatur für Android, die laut Hersteller Gesprochenes in jeder App tippt."
          },
          {
            "type": "plain-terms",
            "text": "Sie tippen auf das Mikrofon, sprechen, und der Text erscheint im Feld; laut Hersteller kann die Erkennung mit einem heruntergeladenen Modell auf dem Handy oder bei einem Cloud-Anbieter oder Server Ihrer Wahl laufen."
          }
        ],
        "items": [
          "Modi laut Hersteller: ein Modell auf dem Gerät, ein eigener API-Schlüssel, ein eigener Server oder optionales Dictate-Cloud-Guthaben im Voraus.",
          "In der README genannte Modelle: Whisper, NVIDIA Parakeet, Canary, Dolphin und weitere, in der App heruntergeladen.",
          "In der README genannte Extras: KI-Umformulierung per Prompt, Offline-Übersetzung, ein Diktierverlauf und eine Wear-OS-Tastatur.",
          "Der Quellcode steht unter Apache-2.0; die App ist ein Kauf bei Google Play (4,79 € im deutschen Eintrag, gelesen am 24. Dezember 2026), und die Website sagt, es gebe kein Abo.",
          "Gelesene aktuelle Version: 6.6.0 vom 29. Dezember 2026; sie bringt Ausweich-Anbieter und das Offline-Modell Cohere Transcribe 2 Nano."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Repository, Wiki, Datenschutzerklärung und Store-Eintrag, gelesen am 1. Januar 2027. Von PromptQuorum nicht selbst ausprobiert."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dictate Keyboard bekommen",
        "content": [
          "**Installieren Sie Dictate Keyboard über Google Play; Website und README verweisen beide dorthin.** Die GitHub-Releases-Seite listet Versionen, enthält aber keine APK-Dateien. Die README nennt den Play-Preis eine kleine Gebühr, die die Entwicklung unterstützt, und sagt, er schließe kostenlose lebenslange Updates ein."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[dictatekeyboard.com](https://dictatekeyboard.com)"
          },
          {
            "Angebot": "Google Play",
            "Link": "[Dictate Keyboard bei Google Play](https://play.google.com/store/apps/details?id=net.devemperor.dictate)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Dictate Keyboard auf GitHub](https://github.com/DevEmperor/DictateKeyboard)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung](https://github.com/DevEmperor/DictateKeyboard/blob/main/PRIVACY_POLICY.md)"
          },
          {
            "Angebot": "Sicherheitsrichtlinie",
            "Link": "[Sicherheitsrichtlinie](https://github.com/DevEmperor/DictateKeyboard/blob/main/SECURITY.md)"
          }
        ],
        "note": "Die Wear-OS-Uhren-App gehört laut README zum selben Projekt; die Website nennt Wear OS 3 oder neuer. Der Play-Eintrag zeigt den Preis je Land und wurde am 24. Dezember 2026 gelesen."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Dictate Keyboard"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Dictate Keyboard": "6.6.0"
          },
          {
            "Merkmal": "Veröffentlicht",
            "Dictate Keyboard": "29. Dezember 2026"
          },
          {
            "Merkmal": "Letzter Commit",
            "Dictate Keyboard": "30. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Dictate Keyboard": "Apache-2.0; Modelle mit eigener Lizenz"
          },
          {
            "Merkmal": "Plattform",
            "Dictate Keyboard": "Android 8.0+ (Website); Wear OS 3+"
          },
          {
            "Merkmal": "Verarbeitung",
            "Dictate Keyboard": "Auf dem Gerät oder Ihr Anbieter (Hersteller)"
          },
          {
            "Merkmal": "Preis",
            "Dictate Keyboard": "4,79 € bei Google Play (DE); Hersteller: kein Abo"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-dictate-keyboard",
        "title": "Was Dictate Keyboard kann",
        "content": [
          "**Dictate Keyboard ist eine Tastatur-App: Sie tippen in einem beliebigen Textfeld auf das Mikrofon, und der erkannte Text wird dort eingetragen.** Sie ist ein Fork von FlorisBoard und funktioniert laut README auch als vollwertige Tastatur mit Wischeingabe, Vorschlägen und Autokorrektur.",
          "Die README nennt Push-to-Talk, Echtzeit-Transkription, lange Aufnahmen in Segmenten, einen durchsuchbaren Diktierverlauf, Suchen-und-Ersetzen-Regeln, KI-Umformulierung mit eigenen Prompts, Übersetzung und Textscan, die laut Hersteller auf dem Handy laufen, sowie eine Wear-OS-Tastatur.",
          "Eine optionale schwebende Schaltfläche kann in Apps diktieren, während eine andere Tastatur aktiv bleibt. Laut Datenschutzerklärung nutzt sie einen Android-Bedienungshilfendienst und ist aus, bis Sie sie einschalten."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Dictate Keyboard einrichten",
        "content": [
          "**Die Reihenfolge aus der Anleitung „Getting started“:**"
        ],
        "numberedItems": [
          "Dictate Keyboard bei Google Play kaufen und installieren.",
          "Auf „Let’s go“ tippen und den Mikrofonzugriff erlauben.",
          "Transkriptionsweg wählen: auf dem Gerät, Dictate Cloud, eigener API-Schlüssel oder eigener Server.",
          "Auf der Einrichtungsseite einen Testsatz sprechen.",
          "Dictate in den Android-Systemeinstellungen aktivieren und in der Tastaturauswahl wählen, oder die eigene Tastatur behalten und nur die schwebende Schaltfläche nutzen."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "content": [
          "**Was das Projekt zu Geräten angibt:**"
        ],
        "items": [
          "**Telefon:** Android 8.0 oder neuer; Mindestwerte nennt die Anleitung nicht vor, sie rät auf älteren Geräten zu einem kleinen Modell.",
          "**Speicher:** Offline-Modelle belegen laut [Wiki](https://github.com/DevEmperor/DictateKeyboard/wiki/On-device-transcription) rund 70 bis 730 MB.",
          "**Uhr:** Wear OS 3 oder neuer."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung für lokale Modelle",
        "items": [
          "**Auf dem Telefon:** Whisper, Parakeet, Canary, SenseVoice, Dolphin, Kroko und weitere werden in der App geladen.",
          "**Live-Text offline:** Kroko-Modelle schreiben beim Sprechen mit, wenn Echtzeit-Transkription aktiv ist.",
          "**Eigener Server:** jeder Server, der die OpenAI-API spricht.",
          "**Umformulieren:** braucht einen Anbieter; die README führt dafür auch Ollama auf."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Im Flugzeug diktieren.** Modell einmal laden, „On-device“ wählen und in jedes Textfeld sprechen.",
          "**Sprachnachricht lesen.** Sie aus WhatsApp, Telegram oder einer anderen App an Dictate teilen und den Text erhalten.",
          "**Gboard behalten.** Die schwebende Schaltfläche einschalten und über der gewohnten Tastatur diktieren.",
          "**Entwurf überarbeiten.** Ein Tipp auf eine Vorlage macht ihn freundlicher, kürzer, zur Liste oder übersetzt ihn, mit Ihrem Anbieter."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Falsche Sprache.** Bei automatischer Erkennung werden kurze Aufnahmen leicht falsch eingeschätzt; laut [FAQ](https://github.com/DevEmperor/DictateKeyboard/wiki/FAQ-and-troubleshooting) nur die eigenen Sprachen anhaken oder eine festlegen.",
          "**„No speech detected“ beim Flüstern.** Lauter sprechen oder „Skip silent recordings“ ausschalten.",
          "**Eigene Wörter offline ignoriert.** Modelle auf dem Gerät nehmen keinen Prompt; nutzen Sie „Custom mappings“.",
          "**Langsames Offline-Diktat.** Whisper verarbeitet immer ein 30-Sekunden-Fenster; laut FAQ sind Parakeet, Canary oder SenseVoice bei kurzen Sätzen viel schneller."
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "Modelle und Grenzen",
        "content": [
          "**Der Hersteller nennt vier Wege, die App zu betreiben, und sagt, man wähle einen bei der Einrichtung.** Modelle auf dem Gerät müssen zuerst heruntergeladen werden; Cloud-Modi nutzen den Anbieter oder Server, den Sie einrichten."
        ],
        "columns": [
          "Punkt",
          "Laut Projekt",
          "Grenze"
        ],
        "rows": [
          {
            "Punkt": "Betriebsarten",
            "Laut Projekt": "Eigener API-Schlüssel, eigener Server, Modell auf dem Gerät oder Dictate-Cloud-Guthaben",
            "Grenze": "Cloud-Wege brauchen ein Netz"
          },
          {
            "Punkt": "Modelle auf dem Gerät",
            "Laut Projekt": "Whisper, Parakeet, Canary, Dolphin und weitere",
            "Grenze": "Erst herunterladen; Größen variieren"
          },
          {
            "Punkt": "Anbieter",
            "Laut Projekt": "OpenAI, Gemini, Groq, Deepgram, Soniox und weitere",
            "Grenze": "Kosten und Richtlinien des Anbieters"
          },
          {
            "Punkt": "Sprachen",
            "Laut Projekt": "Über hundert (README)",
            "Grenze": "Auf dem Gerät weniger"
          },
          {
            "Punkt": "Geräte",
            "Laut Projekt": "Android 8.0+ (Website); Wear OS 3+",
            "Grenze": "Keine iOS- oder Desktop-Version genannt"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Datenschutzerklärung des Herstellers hängt der Weg Ihrer Audiodaten vom gewählten Modus ab.** Eine Tastatur verarbeitet alles, was Sie tippen oder sagen, daher zählen die Einstellungen und der gewählte Anbieter."
        ],
        "items": [
          "Die Datenschutzerklärung sagt, standardmäßig sei der Hersteller nicht beteiligt: Mit eigenem API-Schlüssel gehe das Audio direkt vom Handy zum gewählten Anbieter, bei der Erkennung auf dem Gerät verlasse es das Handy nie. Für Cloud-Modi gilt die Richtlinie des Anbieters.",
          "Dictate Cloud, das optionale über Google Play gekaufte Guthaben, leitet Audio und Text über einen Server des Herstellers. Laut README speichert er weder Aufnahme noch Text; der Server-Quellcode liegt im Repository.",
          "Laut Datenschutzerklärung enthält die App keine Werbung, kein Tracking, keine Telemetrie und keine Absturzmelde-SDKs und protokolliert keine Tastenanschläge und sammelt nicht, was Sie in anderen Apps tippen.",
          "Das Umformulieren sendet laut Erklärung den markierten Text an den eingerichteten Anbieter. Prüfen Sie Anbieter und Einstellungen, bevor Sie eine Sprachtastatur für Passwörter, Gesundheits-, Rechts- oder andere sensible Texte nutzen.",
          "Laut Erklärung bleibt der Diktierverlauf auf dem Handy, ist standardmäßig an mit 50 Einträgen, behält Quell-Audio nur auf Wunsch (fehlgeschlagene Versuche ausgenommen) und zeichnet in Passwortfeldern und im Inkognito-Modus nichts auf.",
          "Die optionale schwebende Schaltfläche nutzt einen Android-Bedienungshilfendienst; laut Erklärung liest sie das aktuelle Textfeld und die Vordergrund-App und speichert nichts davon.",
          "Wenn Sie andere Personen aufnehmen, prüfen Sie vorher die geltenden Regeln zur Einwilligung. Das sind allgemeine Hinweise, keine Rechtsberatung."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Dictate Keyboard im Vergleich",
        "content": [
          "Diese Diktier- und Sprach-Tools stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "Dictate Keyboard",
            "Wählen, wenn": "Sie eine Open-Source-Tastatur für Android mit Sprache auf dem Gerät oder eigenem Anbieter möchten",
            "Preis": "Bezahlt"
          },
          {
            "Tool": "[Superwhisper](/de/power-local-llm/superwhisper-review)",
            "Wählen, wenn": "Sie eine Diktier-App für Mac, Windows, Linux, iPhone und Android möchten",
            "Preis": "Freemium"
          },
          {
            "Tool": "[Notely Voice](/de/power-local-llm/notely-voice-review)",
            "Wählen, wenn": "Sie einen Sprachnotiz-Helfer für iPhone und Android mit Transkription auf dem Gerät möchten",
            "Preis": "Freemium"
          },
          {
            "Tool": "[AquaVoice](/de/power-local-llm/aquavoice-review)",
            "Wählen, wenn": "Sie Cloud-Diktat akzeptieren, das in die aktive App tippt",
            "Preis": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Dictate Keyboard kostenlos?",
            "a": "Der Quellcode steht unter Apache-2.0, die App bei Google Play ist aber ein Kauf (4,79 € im deutschen Eintrag, gelesen am 24. Dezember 2026). Die README nennt es eine kleine Gebühr zur Unterstützung der Entwicklung, und die Website sagt, es gebe kein Abo. Cloud-Anbieter berechnen ihre API-Nutzung laut Website selbst."
          },
          {
            "q": "Funktioniert Dictate Keyboard offline?",
            "a": "Laut Hersteller ja, mit einem heruntergeladenen Modell auf dem Gerät: Die README sagt, es brauche kein Internet und nichts verlasse das Handy. Modell-Downloads, Umformulierung und Cloud-Transkription brauchen einen Netzdienst."
          },
          {
            "q": "Welche Sprachen unterstützt Dictate Keyboard?",
            "a": "Die README nennt rund hundert Sprachen mit automatischer Erkennung. Modelle auf dem Gerät decken weniger ab: Parakeet Ultra 25 Sprachen, Dolphin laut Website Arabisch, Hindi und 38 weitere."
          },
          {
            "q": "Braucht Dictate Keyboard die Berechtigung für Bedienungshilfen?",
            "a": "Für die Tastatur selbst nicht, laut README und Datenschutzerklärung. Laut denselben Quellen nutzt nur die optionale schwebende Schaltfläche einen Bedienungshilfendienst, und sie ist aus, bis Sie sie einschalten."
          },
          {
            "q": "Wer steckt hinter Dictate Keyboard?",
            "a": "Die Datenschutzerklärung nennt Jannis Zahn, tätig als DevEmperor, mit deutscher Adresse als Entwickler. Laut Sicherheitsrichtlinie wird das Projekt von einer Person betreut."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Dictate Keyboard eignet sich für Android-Nutzer, die eine Open-Source-Sprachtastatur möchten und zwischen Sprachmodellen auf dem Gerät und eigenem Cloud-Anbieter oder Server wählen wollen, wie der Hersteller es beschreibt.",
          "Vor dem Kauf: Cloud-Modi senden Audio an den gewählten Anbieter, die optionale schwebende Schaltfläche nutzt einen Bedienungshilfendienst, und laut Hersteller betreut eine Person das Projekt."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/DevEmperor/DictateKeyboard): README und Apache-2.0-Lizenz, gelesen am 1. Januar 2027.",
          "[Release 6.6.0](https://github.com/DevEmperor/DictateKeyboard/releases/tag/v6.6.0): aktuelle Version.",
          "[Wiki](https://github.com/DevEmperor/DictateKeyboard/wiki): Einrichtung, Offline-Modelle und FAQ, gelesen am 1. Januar 2027.",
          "[Privacy policy](https://github.com/DevEmperor/DictateKeyboard/blob/main/PRIVACY_POLICY.md) — Datenverarbeitung und Adresse des Herstellers.",
          "[Security policy](https://github.com/DevEmperor/DictateKeyboard/blob/main/SECURITY.md) — Umfang und Betreuung.",
          "[Google Play](https://play.google.com/store/apps/details?id=net.devemperor.dictate) — Preis und Update-Datum.",
          "[Website](https://dictatekeyboard.com) — Funktionen und FAQ."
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
    "heroImage": "/images/dictate-keyboard-review-hero-es.webp",
    "title": "Dictate Keyboard Review: dictado offline en cualquier app",
    "seoTitle": "Dictate Keyboard Review: dictado offline en cualquier app",
    "intro": "Dictate Keyboard es un teclado de código abierto para Android que, según el desarrollador, escribe lo que dices, ya sea con modelos de voz en el móvil o mediante un proveedor que elijas. La reseña cubre modos, límites de privacidad, precio y alternativas.",
    "metaDescription": "Dictate Keyboard escribe lo que dices en cualquier app Android, con modelos en el teléfono o tu propio proveedor. Instalación, precio y privacidad.",
    "twitterDescription": "Dictate Keyboard Review: dictado por voz sin conexión en cualquier app Android. Instalación, modelos, precio y privacidad.",
    "audience": "Usuarios de Android que quieren dictar en cualquier app y necesitan saber, por las páginas del propio desarrollador, qué modos dejan el audio en el móvil, cuánto cuesta la app de pago de Google Play y qué implica para la privacidad un teclado que gestiona todo lo que escribes o dices.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "dictate keyboard review",
    "targetKeywords": [
      "reseña dictate keyboard",
      "teclado de voz código abierto android",
      "teclado dictado sin conexión android",
      "teclado whisper android",
      "teclado de voz privacidad"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Dictate Keyboard escribe lo que dices en cualquier app Android y, según el desarrollador, un modelo descargado lo hace en el teléfono sin internet ni cuenta.** Un botón flotante permite además conservar tu teclado actual. La app es una compra única en Google Play; el código es Apache-2.0.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Dictate Keyboard envía mi voz a la nube?",
        "answer": "Con el reconocimiento en el dispositivo dictas sin conexión en cualquier app y el audio se queda en el teléfono, según el desarrollador. Con tu propia clave API va directamente al proveedor elegido y solo el crédito opcional Dictate Cloud pasa por un servidor del desarrollador.",
        "bullets": [
          "Código Apache-2.0; app de pago en Google Play (4,79 € en la ficha española, leída el 24 de diciembre de 2026), sin suscripción según el sitio.",
          "Android 8.0 o posterior según el sitio; incluye app para Wear OS.",
          "Última versión leída: 6.6.0, publicada el 29 de diciembre de 2026."
        ],
        "updatedDate": "2027-01-01"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtener Dictate Keyboard",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace Dictate Keyboard",
        "anchor": "what-is-dictate-keyboard"
      },
      {
        "label": "Cómo instalar Dictate Keyboard",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Compatibilidad con modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Modelos y límites",
        "anchor": "model-and-limits"
      },
      {
        "label": "Privacidad y límites",
        "anchor": "privacy"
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
            "text": "Dictate Keyboard es un teclado de código abierto para Android que, según el desarrollador, escribe lo que dices en cualquier app."
          },
          {
            "type": "plain-terms",
            "text": "Tocas el micrófono, hablas y el texto aparece en el campo; según el desarrollador, el reconocimiento puede ejecutarse en el móvil con un modelo descargado o en un proveedor en la nube o un servidor que elijas."
          }
        ],
        "items": [
          "Modos, según el desarrollador: un modelo en el dispositivo, tu propia clave de API, tu propio servidor o crédito prepago opcional de Dictate Cloud.",
          "Modelos que cita el README: Whisper, NVIDIA Parakeet, Canary, Dolphin y otros, descargados dentro de la app.",
          "Extras que cita el README: reformulación con IA mediante prompts, traducción sin conexión, un historial de dictado y un teclado para Wear OS.",
          "El código fuente tiene licencia Apache-2.0; la app es una compra en Google Play (4,79 € en la ficha de España, leída el 24 de diciembre de 2026) y la web dice que no hay suscripción.",
          "Última versión leída: 6.6.0, publicada el 29 de diciembre de 2026; añade proveedores de reserva y el modelo sin conexión Cohere Transcribe 2 Nano."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el repositorio, la wiki, la política de privacidad y la ficha de la tienda, leídos el 1 de enero de 2027. PromptQuorum no lo ha probado en la práctica."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener Dictate Keyboard",
        "content": [
          "**Instala Dictate Keyboard desde Google Play; la web y el README apuntan ahí.** La página de versiones de GitHub lista versiones, pero no incluye archivos APK. El README llama al precio de Play una tarifa pequeña que apoya el desarrollo y dice que incluye actualizaciones gratuitas de por vida."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Web",
            "Enlace": "[dictatekeyboard.com](https://dictatekeyboard.com)"
          },
          {
            "Elemento": "Google Play",
            "Enlace": "[Dictate Keyboard en Google Play](https://play.google.com/store/apps/details?id=net.devemperor.dictate)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Dictate Keyboard en GitHub](https://github.com/DevEmperor/DictateKeyboard)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad](https://github.com/DevEmperor/DictateKeyboard/blob/main/PRIVACY_POLICY.md)"
          },
          {
            "Elemento": "Política de seguridad",
            "Enlace": "[Política de seguridad](https://github.com/DevEmperor/DictateKeyboard/blob/main/SECURITY.md)"
          }
        ],
        "note": "La app para relojes Wear OS forma parte del mismo proyecto, según el README; la web indica Wear OS 3 o posterior. La ficha de Play muestra el precio por país y se leyó el 24 de diciembre de 2026."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Dictate Keyboard"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Dictate Keyboard": "6.6.0"
          },
          {
            "Atributo": "Publicada",
            "Dictate Keyboard": "29 de diciembre de 2026"
          },
          {
            "Atributo": "Último commit",
            "Dictate Keyboard": "30 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Dictate Keyboard": "Apache-2.0; los modelos tienen su licencia"
          },
          {
            "Atributo": "Plataforma",
            "Dictate Keyboard": "Android 8.0+ (web); Wear OS 3+"
          },
          {
            "Atributo": "Procesamiento",
            "Dictate Keyboard": "En el dispositivo o tu proveedor (desarrollador)"
          },
          {
            "Atributo": "Precio",
            "Dictate Keyboard": "4,79 € en Google Play (ES); desarrollador: sin suscripción"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-dictate-keyboard",
        "title": "Qué hace Dictate Keyboard",
        "content": [
          "**Dictate Keyboard es una app de teclado: tocas el micrófono en cualquier campo de texto y el texto reconocido se escribe ahí.** Es un fork de FlorisBoard, así que, según el README, también funciona como teclado completo con escritura deslizando, sugerencias y autocorrección.",
          "El README cita pulsar para hablar, transcripción en tiempo real, grabaciones largas transcritas por segmentos, un historial de dictado con búsqueda, reglas de buscar y reemplazar, reformulación con IA con prompts propios, traducción y escaneo de texto que según el desarrollador se ejecutan en el móvil, y un teclado para Wear OS.",
          "Un botón flotante opcional puede dictar en apps mientras otro teclado sigue activo. Según la política de privacidad, usa un servicio de accesibilidad de Android y está desactivado hasta que lo activas."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar Dictate Keyboard",
        "content": [
          "**El orden de la guía «Getting started»:**"
        ],
        "numberedItems": [
          "Compra e instala Dictate Keyboard en Google Play.",
          "Toca «Let’s go» y permite el micrófono.",
          "Elige cómo transcribe: en el dispositivo, Dictate Cloud, tu clave API o tu servidor.",
          "Dicta una frase de prueba en la página de configuración.",
          "Activa Dictate en los ajustes del sistema Android y elígelo en el selector de teclado, o conserva tu teclado y usa solo el botón flotante."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**Lo que indica el proyecto sobre dispositivos:**"
        ],
        "items": [
          "**Teléfono:** Android 8.0 o posterior; la guía no fija mínimos y recomienda un modelo pequeño en equipos antiguos.",
          "**Almacenamiento:** los modelos sin conexión ocupan unos 70 a 730 MB según la [wiki](https://github.com/DevEmperor/DictateKeyboard/wiki/On-device-transcription).",
          "**Reloj:** Wear OS 3 o posterior."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Compatibilidad con modelos locales",
        "items": [
          "**En el teléfono:** Whisper, Parakeet, Canary, SenseVoice, Dolphin, Kroko y otros se descargan dentro de la app.",
          "**Texto en vivo sin conexión:** los modelos Kroko escriben mientras hablas con la transcripción en tiempo real activada.",
          "**Tu propio servidor:** cualquier servidor que hable la API de OpenAI.",
          "**Reescritura:** necesita un proveedor; el README incluye Ollama."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Dictar en un avión.** Descarga un modelo una vez, elige On-device y habla en cualquier campo de texto.",
          "**Leer un mensaje de voz.** Compártelo desde WhatsApp, Telegram u otra app con Dictate para obtener el texto.",
          "**Conservar Gboard.** Activa el botón flotante y dicta sobre tu teclado habitual.",
          "**Pulir un borrador.** Un toque en un prompt lo hace más amable, más corto, lista u otro idioma, con tu proveedor."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Idioma equivocado.** Con detección automática es fácil juzgar mal las grabaciones cortas; marca solo tus idiomas o fija uno, según las [preguntas frecuentes](https://github.com/DevEmperor/DictateKeyboard/wiki/FAQ-and-troubleshooting).",
          "**«No speech detected» al susurrar.** Habla más alto o desactiva «Skip silent recordings».",
          "**Palabras propias ignoradas sin conexión.** Los modelos del dispositivo no admiten prompt; usa «Custom mappings».",
          "**Dictado sin conexión lento.** Whisper procesa siempre una ventana de 30 segundos; según la FAQ, Parakeet, Canary o SenseVoice son mucho más rápidos en frases cortas."
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "Modelos y límites",
        "content": [
          "**El desarrollador enumera cuatro formas de usar la app y dice que eliges una durante la configuración.** Los modelos en el dispositivo hay que descargarlos antes; los modos en la nube usan el proveedor o servidor que configures."
        ],
        "columns": [
          "Elemento",
          "Según el proyecto",
          "Límite"
        ],
        "rows": [
          {
            "Elemento": "Formas de uso",
            "Según el proyecto": "Clave de API propia, servidor propio, modelo en el dispositivo o crédito Dictate Cloud",
            "Límite": "Las vías en la nube necesitan red"
          },
          {
            "Elemento": "Modelos en el dispositivo",
            "Según el proyecto": "Whisper, Parakeet, Canary, Dolphin y otros",
            "Límite": "Descarga previa; el tamaño varía"
          },
          {
            "Elemento": "Proveedores",
            "Según el proyecto": "OpenAI, Gemini, Groq, Deepgram, Soniox y más",
            "Límite": "Rigen su coste y sus políticas"
          },
          {
            "Elemento": "Idiomas",
            "Según el proyecto": "Más de cien (README)",
            "Límite": "En el dispositivo, menos"
          },
          {
            "Elemento": "Dispositivos",
            "Según el proyecto": "Android 8.0+ (web); Wear OS 3+",
            "Límite": "Sin versión para iOS ni escritorio"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según la política de privacidad del desarrollador, el destino de tu audio depende del modo que elijas.** Un teclado gestiona todo lo que escribes o dices, así que importan los ajustes y el proveedor que elijas."
        ],
        "items": [
          "La política de privacidad dice que por defecto el desarrollador no interviene: con tu propia clave de API el audio va directo del móvil al proveedor elegido y, con el reconocimiento en el dispositivo, nunca sale del móvil. En los modos en la nube se aplica la política del proveedor.",
          "Dictate Cloud, el crédito prepago opcional que se compra en Google Play, hace pasar audio y texto por un servidor del desarrollador. Según el README, no almacena ni la grabación ni el texto; el código del servidor está en el repositorio.",
          "Según la política de privacidad, la app no tiene publicidad, seguimiento, telemetría ni SDK de informes de fallos, no registra las pulsaciones ni recopila lo que escribes en otras apps.",
          "Reformular envía el texto seleccionado al proveedor configurado, según la política. Antes de usar un teclado de voz para contraseñas, salud, asuntos legales u otros textos sensibles, revisa el proveedor y los ajustes.",
          "Según la política, el historial de dictado se queda en el móvil, está activado por defecto con 50 entradas, conserva el audio original solo si lo activas (salvo intentos fallidos) y no registra nada en campos de contraseña ni en modo incógnito.",
          "El botón flotante opcional usa un servicio de accesibilidad de Android; según la política, lee el campo de texto en el que estás y la app en primer plano, y no guarda nada de lo que lee.",
          "Si grabas a otras personas, consulta antes las normas locales sobre consentimiento. Es información general, no asesoramiento jurídico."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Dictate Keyboard frente a alternativas",
        "content": [
          "Estas herramientas de dictado y voz también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela cuando",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Dictate Keyboard",
            "Elígela cuando": "Quieres un teclado de código abierto para Android con voz en el dispositivo o proveedor propio",
            "Precio": "De pago"
          },
          {
            "Herramienta": "[Superwhisper](/es/power-local-llm/superwhisper-review)",
            "Elígela cuando": "Quieres una app de dictado para Mac, Windows, Linux, iPhone y Android",
            "Precio": "Freemium"
          },
          {
            "Herramienta": "[Notely Voice](/es/power-local-llm/notely-voice-review)",
            "Elígela cuando": "Quieres una app de notas de voz para iPhone y Android con transcripción en el dispositivo",
            "Precio": "Freemium"
          },
          {
            "Herramienta": "[AquaVoice](/es/power-local-llm/aquavoice-review)",
            "Elígela cuando": "Aceptas un dictado en la nube que escribe en la app activa",
            "Precio": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Dictate Keyboard es gratis?",
            "a": "El código fuente tiene licencia Apache-2.0, pero la app de Google Play es una compra (4,79 € en la ficha de España, leída el 24 de diciembre de 2026). El README la llama tarifa pequeña que apoya el desarrollo y la web dice que no hay suscripción. Los proveedores en la nube cobran su propio uso de API, según la web."
          },
          {
            "q": "¿Dictate Keyboard funciona sin conexión?",
            "a": "Según el desarrollador, sí, con un modelo descargado en el dispositivo: el README dice que no hace falta internet y que nada sale del móvil. Las descargas de modelos, la reformulación y la transcripción en la nube necesitan un servicio de red."
          },
          {
            "q": "¿Qué idiomas admite Dictate Keyboard?",
            "a": "El README habla de unos cien idiomas con detección automática. Los modelos en el dispositivo cubren menos: 25 idiomas en Parakeet Ultra y, en Dolphin, árabe, hindi y otros 38, según el sitio."
          },
          {
            "q": "¿Dictate Keyboard necesita el permiso de accesibilidad?",
            "a": "No para el teclado en sí, según el README y la política de privacidad. Según las mismas fuentes, solo el botón flotante opcional usa un servicio de accesibilidad y está desactivado hasta que lo activas."
          },
          {
            "q": "¿Quién hace Dictate Keyboard?",
            "a": "La política de privacidad nombra como desarrollador a Jannis Zahn, que opera como DevEmperor, con dirección en Alemania. Según la política de seguridad, el proyecto lo mantiene una sola persona."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Dictate Keyboard encaja con usuarios de Android que quieren un teclado de voz de código abierto y prefieren elegir entre modelos de voz en el dispositivo y su propio proveedor en la nube o servidor, como describe el desarrollador.",
          "Antes de comprar: los modos en la nube envían audio al proveedor elegido, el botón flotante opcional usa un servicio de accesibilidad y, según el desarrollador, el proyecto lo mantiene una sola persona."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/DevEmperor/DictateKeyboard): README y licencia Apache-2.0, leídos el 1 de enero de 2027.",
          "[Versión 6.6.0](https://github.com/DevEmperor/DictateKeyboard/releases/tag/v6.6.0): versión actual.",
          "[Wiki](https://github.com/DevEmperor/DictateKeyboard/wiki): instalación, modelos sin conexión y preguntas frecuentes, leídos el 1 de enero de 2027.",
          "[Privacy policy](https://github.com/DevEmperor/DictateKeyboard/blob/main/PRIVACY_POLICY.md) — tratamiento de datos y dirección del desarrollador.",
          "[Security policy](https://github.com/DevEmperor/DictateKeyboard/blob/main/SECURITY.md) — alcance y mantenimiento.",
          "[Google Play](https://play.google.com/store/apps/details?id=net.devemperor.dictate) — precio y fecha de actualización.",
          "[Website](https://dictatekeyboard.com) — funciones y FAQ."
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
    "heroImage": "/images/dictate-keyboard-review-hero-fr.webp",
    "title": "Dictate Keyboard Review : dictée hors ligne partout",
    "seoTitle": "Dictate Keyboard Review : dictée hors ligne partout",
    "intro": "Dictate Keyboard est un clavier open source pour Android qui, selon l’éditeur, saisit ce que vous dites, soit avec des modèles vocaux sur le téléphone, soit via un fournisseur de votre choix. Ce test couvre les modes, les limites de confidentialité, le prix et les alternatives.",
    "metaDescription": "Dictate Keyboard écrit ce que vous dites dans toute appli Android, avec des modèles sur l’appareil ou votre fournisseur. Installation, prix et vie privée.",
    "twitterDescription": "Dictate Keyboard Review : dictée vocale hors ligne dans toute appli Android. Installation, modèles, prix et vie privée.",
    "audience": "Les utilisateurs Android qui veulent dicter dans n’importe quelle appli et doivent savoir, d’après les pages de l’éditeur lui-même, quels modes gardent l’audio sur le téléphone, combien coûte l’appli payante de Google Play et ce que signifie pour la confidentialité un clavier qui traite tout ce que vous tapez ou dites.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "dictate keyboard review",
    "targetKeywords": [
      "test dictate keyboard",
      "clavier vocal open source android",
      "clavier dictée hors ligne android",
      "clavier whisper android",
      "clavier vocal confidentialité"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Dictate Keyboard écrit ce que vous dites dans n’importe quelle appli Android et, selon l’éditeur, un modèle téléchargé s’en charge sur le téléphone, sans internet ni compte.** Un bouton flottant permet aussi de garder votre clavier actuel. L’appli est un achat unique sur Google Play ; le code est sous Apache-2.0.",
    "quickAnswerTop": {
      "fr": {
        "question": "Dictate Keyboard envoie-t-il ma voix dans le cloud ?",
        "answer": "Avec la reconnaissance sur l’appareil, vous dictez hors ligne dans n’importe quelle appli et l’audio reste sur le téléphone, selon l’éditeur. Avec votre propre clé API, il part directement chez le fournisseur choisi, et seul le crédit Dictate Cloud optionnel passe par un serveur de l’éditeur.",
        "bullets": [
          "Code sous Apache-2.0 ; appli payante sur Google Play (4,79 € sur la fiche française, lue le 24 décembre 2026), sans abonnement selon le site.",
          "Android 8.0 ou plus récent selon le site ; une appli Wear OS est incluse.",
          "Dernière version lue : 6.6.0, publiée le 29 décembre 2026."
        ],
        "updatedDate": "2027-01-01"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir Dictate Keyboard",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait Dictate Keyboard",
        "anchor": "what-is-dictate-keyboard"
      },
      {
        "label": "Installer Dictate Keyboard",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Prise en charge des modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Exemples d’usage",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Modèles et limites",
        "anchor": "model-and-limits"
      },
      {
        "label": "Confidentialité et limites",
        "anchor": "privacy"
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
            "text": "Dictate Keyboard est un clavier open source pour Android qui, selon l’éditeur, saisit ce que vous dites dans n’importe quelle appli."
          },
          {
            "type": "plain-terms",
            "text": "Vous touchez le micro, vous parlez, et le texte apparaît dans le champ ; selon l’éditeur, la reconnaissance peut tourner sur le téléphone avec un modèle téléchargé, ou chez un fournisseur cloud ou sur un serveur de votre choix."
          }
        ],
        "items": [
          "Modes selon l’éditeur : un modèle sur l’appareil, votre propre clé d’API, votre propre serveur, ou crédit prépayé optionnel Dictate Cloud.",
          "Modèles cités dans le README : Whisper, NVIDIA Parakeet, Canary, Dolphin et d’autres, téléchargés dans l’appli.",
          "Extras cités dans le README : reformulation par IA avec des prompts, traduction hors ligne, un historique de dictée et un clavier Wear OS.",
          "Le code source est sous licence Apache-2.0 ; l’appli est un achat sur Google Play (4,79 € sur la fiche française, lue le 24 décembre 2026) et le site dit qu’il n’y a pas d’abonnement.",
          "Dernière version lue : 6.6.0, publiée le 29 décembre 2026 ; elle ajoute des fournisseurs de secours et le modèle hors ligne Cohere Transcribe 2 Nano."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le dépôt, le wiki, la politique de confidentialité et la fiche de la boutique, lus le 1er janvier 2027. Non testé en pratique par PromptQuorum."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Dictate Keyboard",
        "content": [
          "**Installez Dictate Keyboard depuis Google Play ; le site et le README y renvoient tous les deux.** La page des releases GitHub liste les versions mais ne contient aucun fichier APK. Le README qualifie le prix Play de petite somme qui soutient le développement et dit qu’il inclut les mises à jour gratuites à vie."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[dictatekeyboard.com](https://dictatekeyboard.com)"
          },
          {
            "Élément": "Google Play",
            "Lien": "[Dictate Keyboard sur Google Play](https://play.google.com/store/apps/details?id=net.devemperor.dictate)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Dictate Keyboard sur GitHub](https://github.com/DevEmperor/DictateKeyboard)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité](https://github.com/DevEmperor/DictateKeyboard/blob/main/PRIVACY_POLICY.md)"
          },
          {
            "Élément": "Politique de sécurité",
            "Lien": "[Politique de sécurité](https://github.com/DevEmperor/DictateKeyboard/blob/main/SECURITY.md)"
          }
        ],
        "note": "L’appli Wear OS pour montre fait partie du même projet, selon le README ; le site indique Wear OS 3 ou plus. La fiche Play affiche le prix par pays et a été lue le 24 décembre 2026."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Dictate Keyboard"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Dictate Keyboard": "6.6.0"
          },
          {
            "Critère": "Publiée le",
            "Dictate Keyboard": "29 décembre 2026"
          },
          {
            "Critère": "Dernier commit",
            "Dictate Keyboard": "30 décembre 2026"
          },
          {
            "Critère": "Licence",
            "Dictate Keyboard": "Apache-2.0 ; modèles sous leur licence"
          },
          {
            "Critère": "Plateforme",
            "Dictate Keyboard": "Android 8.0+ (site) ; Wear OS 3+"
          },
          {
            "Critère": "Traitement",
            "Dictate Keyboard": "Sur l’appareil ou votre fournisseur (éditeur)"
          },
          {
            "Critère": "Prix",
            "Dictate Keyboard": "4,79 € sur Google Play (FR) ; éditeur : sans abonnement"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-dictate-keyboard",
        "title": "Ce que fait Dictate Keyboard",
        "content": [
          "**Dictate Keyboard est une appli de clavier : vous touchez le micro dans n’importe quel champ de texte et le texte reconnu y est saisi.** C’est un fork de FlorisBoard ; selon le README, il fonctionne donc aussi comme clavier complet avec saisie gestuelle, suggestions et correction automatique.",
          "Le README cite l’appui pour parler, la transcription en temps réel, de longs enregistrements transcrits par segments, un historique de dictée consultable, des règles de recherche et remplacement, la reformulation par IA avec des prompts personnalisés, la traduction et la numérisation de texte qui, selon l’éditeur, s’exécutent sur le téléphone, ainsi qu’un clavier Wear OS.",
          "Un bouton flottant optionnel peut dicter dans les applis pendant qu’un autre clavier reste actif. Selon la politique de confidentialité, il utilise un service d’accessibilité Android et reste désactivé tant que vous ne l’activez pas."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer Dictate Keyboard",
        "content": [
          "**L’ordre du guide « Getting started » :**"
        ],
        "numberedItems": [
          "Acheter et installer Dictate Keyboard sur Google Play.",
          "Toucher « Let’s go » et autoriser le micro.",
          "Choisir la transcription : sur l’appareil, Dictate Cloud, votre clé API ou votre serveur.",
          "Dicter une phrase d’essai sur la page d’installation.",
          "Activer Dictate dans les réglages système Android puis le choisir dans le sélecteur de clavier, ou garder votre clavier et n’utiliser que le bouton flottant."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "content": [
          "**Ce que le projet indique sur les appareils :**"
        ],
        "items": [
          "**Téléphone :** Android 8.0 ou plus récent ; le guide ne fixe pas de minimum et conseille un petit modèle sur les anciens appareils.",
          "**Stockage :** les modèles hors ligne pèsent environ 70 à 730 MB selon le [wiki](https://github.com/DevEmperor/DictateKeyboard/wiki/On-device-transcription).",
          "**Montre :** Wear OS 3 ou plus récent."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Prise en charge des modèles locaux",
        "items": [
          "**Sur le téléphone :** Whisper, Parakeet, Canary, SenseVoice, Dolphin, Kroko et d’autres se téléchargent dans l’appli.",
          "**Texte en direct hors ligne :** les modèles Kroko écrivent pendant que vous parlez si la transcription en temps réel est active.",
          "**Votre serveur :** tout serveur parlant l’API OpenAI.",
          "**Reformulation :** il faut un fournisseur ; le README cite aussi Ollama."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’usage",
        "items": [
          "**Dicter en avion.** Téléchargez un modèle une fois, choisissez On-device et parlez dans n’importe quel champ.",
          "**Lire un message vocal.** Partagez-le depuis WhatsApp, Telegram ou une autre appli vers Dictate pour obtenir le texte.",
          "**Garder Gboard.** Activez le bouton flottant et dictez par-dessus votre clavier.",
          "**Soigner un brouillon.** Un appui sur un prompt le rend plus amical, plus court, en liste ou traduit, via votre fournisseur."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Mauvaise langue.** En détection automatique, les enregistrements courts sont vite mal jugés ; cochez vos langues ou fixez-en une, selon la [FAQ](https://github.com/DevEmperor/DictateKeyboard/wiki/FAQ-and-troubleshooting).",
          "**« No speech detected » en chuchotant.** Parlez plus fort ou désactivez « Skip silent recordings ».",
          "**Mots personnalisés ignorés hors ligne.** Les modèles locaux ne prennent pas de prompt ; utilisez « Custom mappings ».",
          "**Dictée hors ligne lente.** Whisper traite toujours une fenêtre de 30 secondes ; selon la FAQ, Parakeet, Canary ou SenseVoice sont bien plus rapides pour les phrases courtes."
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "Modèles et limites",
        "content": [
          "**L’éditeur cite quatre façons de faire fonctionner l’appli et dit que l’on en choisit une lors de la configuration.** Les modèles sur l’appareil doivent d’abord être téléchargés ; les modes cloud utilisent le fournisseur ou le serveur que vous configurez."
        ],
        "columns": [
          "Élément",
          "Selon le projet",
          "Limite"
        ],
        "rows": [
          {
            "Élément": "Modes de config",
            "Selon le projet": "Clé d’API perso, serveur perso, modèle sur l’appareil ou crédit Dictate Cloud",
            "Limite": "Les voies cloud exigent un réseau"
          },
          {
            "Élément": "Modèles sur l’appareil",
            "Selon le projet": "Whisper, Parakeet, Canary, Dolphin et d’autres",
            "Limite": "À télécharger ; tailles variables"
          },
          {
            "Élément": "Fournisseurs",
            "Selon le projet": "OpenAI, Gemini, Groq, Deepgram, Soniox et plus",
            "Limite": "Coût et politique du fournisseur"
          },
          {
            "Élément": "Langues",
            "Selon le projet": "Plus de cent (README)",
            "Limite": "Moins sur l’appareil"
          },
          {
            "Élément": "Appareils",
            "Selon le projet": "Android 8.0+ (site) ; Wear OS 3+",
            "Limite": "Pas de version iOS ni bureau citée"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon la politique de confidentialité de l’éditeur, le trajet de votre audio dépend du mode choisi.** Un clavier traite tout ce que vous tapez ou dites, donc les réglages et le fournisseur choisi comptent."
        ],
        "items": [
          "La politique de confidentialité dit que, par défaut, l’éditeur n’intervient pas : avec votre propre clé d’API, l’audio va directement du téléphone au fournisseur choisi, et avec la reconnaissance sur l’appareil il ne quitte jamais le téléphone. La politique du fournisseur s’applique aux modes cloud.",
          "Dictate Cloud, le crédit prépayé optionnel acheté via Google Play, fait passer audio et texte par un serveur exploité par l’éditeur. Selon le README, il ne stocke ni l’enregistrement ni le texte ; le code du serveur est dans le dépôt.",
          "Selon la politique de confidentialité, l’appli n’a ni publicité, ni suivi, ni télémétrie, ni SDK de rapport de plantage, n’enregistre pas les frappes et ne collecte pas ce que vous tapez dans d’autres applis.",
          "La reformulation envoie le texte sélectionné au fournisseur configuré, selon la politique. Avant d’utiliser un clavier vocal pour des mots de passe, des données de santé, juridiques ou d’autres textes sensibles, vérifiez le fournisseur et les réglages.",
          "Selon la politique, l’historique de dictée reste sur le téléphone, est activé par défaut avec 50 entrées, ne garde l’audio source que si vous l’activez (hors essais échoués) et n’enregistre rien dans les champs de mot de passe ni en mode incognito.",
          "Le bouton flottant optionnel utilise un service d’accessibilité Android ; selon la politique, il lit le champ de texte actif et l’appli au premier plan, et ne conserve rien de ce qu’il lit.",
          "Si vous enregistrez d’autres personnes, vérifiez d’abord les règles locales sur le consentement. Ce sont des informations générales, pas un conseil juridique."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Dictate Keyboard face aux alternatives",
        "content": [
          "Ces outils de dictée et de voix figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Dictate Keyboard",
            "À choisir si": "vous voulez un clavier open source pour Android avec voix sur l’appareil ou fournisseur perso",
            "Prix": "Payant"
          },
          {
            "Outil": "[Superwhisper](/fr/power-local-llm/superwhisper-review)",
            "À choisir si": "vous voulez une appli de dictée pour Mac, Windows, Linux, iPhone et Android",
            "Prix": "Freemium"
          },
          {
            "Outil": "[Notely Voice](/fr/power-local-llm/notely-voice-review)",
            "À choisir si": "vous voulez un outil de notes vocales pour iPhone et Android avec transcription sur l’appareil",
            "Prix": "Freemium"
          },
          {
            "Outil": "[AquaVoice](/fr/power-local-llm/aquavoice-review)",
            "À choisir si": "vous acceptez une dictée cloud qui saisit dans l’appli active",
            "Prix": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Dictate Keyboard est-il gratuit ?",
            "a": "Le code source est sous licence Apache-2.0, mais l’appli Google Play est un achat (4,79 € sur la fiche française, lue le 24 décembre 2026). Le README parle d’une petite somme qui soutient le développement, et le site dit qu’il n’y a pas d’abonnement. Les fournisseurs cloud facturent eux-mêmes leur usage d’API, selon le site."
          },
          {
            "q": "Dictate Keyboard fonctionne-t-il hors ligne ?",
            "a": "Selon l’éditeur, oui, avec un modèle téléchargé sur l’appareil : le README dit qu’aucun internet n’est nécessaire et que rien ne quitte le téléphone. Les téléchargements de modèles, la reformulation et la transcription cloud exigent un service réseau."
          },
          {
            "q": "Quelles langues Dictate Keyboard gère-t-il ?",
            "a": "Le README annonce environ cent langues avec détection automatique. Les modèles sur l’appareil en couvrent moins : 25 langues pour Parakeet Ultra, et l’arabe, l’hindi et 38 autres pour Dolphin, selon le site."
          },
          {
            "q": "Dictate Keyboard exige-t-il l’autorisation d’accessibilité ?",
            "a": "Pas pour le clavier lui-même, selon le README et la politique de confidentialité. Selon les mêmes sources, seul le bouton flottant optionnel utilise un service d’accessibilité, et il reste désactivé tant que vous ne l’activez pas."
          },
          {
            "q": "Qui développe Dictate Keyboard ?",
            "a": "La politique de confidentialité nomme comme développeur Jannis Zahn, exerçant sous le nom DevEmperor, avec une adresse en Allemagne. Selon la politique de sécurité, le projet est maintenu par une seule personne."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Dictate Keyboard convient aux utilisateurs Android qui veulent un clavier vocal open source et préfèrent choisir entre des modèles vocaux sur l’appareil et leur propre fournisseur cloud ou serveur, comme le décrit l’éditeur.",
          "Avant d’acheter : les modes cloud envoient l’audio au fournisseur choisi, le bouton flottant optionnel s’appuie sur un service d’accessibilité et, selon l’éditeur, une seule personne maintient le projet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/DevEmperor/DictateKeyboard) : README et licence Apache-2.0, lus le 1er janvier 2027.",
          "[Version 6.6.0](https://github.com/DevEmperor/DictateKeyboard/releases/tag/v6.6.0) : version actuelle.",
          "[Wiki](https://github.com/DevEmperor/DictateKeyboard/wiki) : installation, modèles hors ligne et FAQ, lus le 1er janvier 2027.",
          "[Privacy policy](https://github.com/DevEmperor/DictateKeyboard/blob/main/PRIVACY_POLICY.md) — traitement des données et adresse de l’éditeur.",
          "[Security policy](https://github.com/DevEmperor/DictateKeyboard/blob/main/SECURITY.md) — périmètre et maintenance.",
          "[Google Play](https://play.google.com/store/apps/details?id=net.devemperor.dictate) — prix et date de mise à jour.",
          "[Website](https://dictatekeyboard.com) — fonctions et FAQ."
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
    "heroImage": "/images/dictate-keyboard-review-hero-ja.webp",
    "title": "Dictate Keyboardレビュー：オフライン音声入力",
    "seoTitle": "Dictate Keyboardレビュー：オフライン音声入力",
    "intro": "Dictate Keyboardは、開発者によれば、端末上の音声モデルまたは選んだプロバイダーを使って話した内容を入力するAndroid向けオープンソースキーボードです。本レビューでは、動作モード、プライバシー上の限界、価格、代替ツールを扱います。",
    "metaDescription": "Dictate Keyboardは話した内容をどのAndroidアプリにも入力。端末内モデルか自分の接続先を選べます。導入、価格、プライバシーを解説。",
    "twitterDescription": "Dictate Keyboardレビュー：Androidでオフライン音声入力。導入、音声モデル、価格、プライバシー。",
    "audience": "どのアプリにも音声で入力したいAndroidユーザーで、どのモードなら音声が端末内にとどまるのか、有料のGoogle Playアプリの価格、入力や発話をすべて扱うキーボードがプライバシーに何を意味するのかを、開発者自身のページから知りたい方。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "dictate keyboard review",
    "targetKeywords": [
      "dictate keyboard レビュー",
      "android 音声入力 オープンソース キーボード",
      "オフライン 音声入力 キーボード android",
      "whisper キーボード android",
      "音声入力 キーボード プライバシー"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Dictate Keyboardは話した内容をどのAndroidアプリにも入力でき、開発者によるとダウンロードしたモデルならインターネットもアカウントもなしで端末内で処理します。** フローティングボタンを使えば今のキーボードのままでも使えます。アプリはGoogle Playの買い切りで、ソースはApache-2.0です。",
    "quickAnswerTop": {
      "ja": {
        "question": "Dictate Keyboardは音声をクラウドに送りますか？",
        "answer": "開発者によると、端末内認識ならどのアプリでもオフラインで音声入力でき、音声は端末に残ります。自分のAPIキーでは選んだ接続先へ直接送られ、任意のDictate Cloudだけが開発者のサーバーを経由します。",
        "bullets": [
          "ソースはApache-2.0。アプリは有料（日本のGoogle Playで¥820、2026年12月24日確認）で、公式サイトによるとサブスクリプションはありません。",
          "公式サイトによるとAndroid 8.0以降。Wear OSアプリも含まれます。",
          "確認した最新版：2026年12月29日公開の6.6.0。"
        ],
        "updatedDate": "2027-01-01"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "Dictate Keyboardの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-dictate-keyboard"
      },
      {
        "label": "Dictate Keyboardの導入手順",
        "anchor": "setup"
      },
      {
        "label": "必要なハードウェア",
        "anchor": "hardware-requirements"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-models"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくあるつまずき",
        "anchor": "common-mistakes"
      },
      {
        "label": "モデルと限界",
        "anchor": "model-and-limits"
      },
      {
        "label": "プライバシーと限界",
        "anchor": "privacy"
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
            "text": "Dictate Keyboardは、開発者によれば、話した内容をどのアプリにも入力するAndroid向けオープンソースキーボードです。"
          },
          {
            "type": "plain-terms",
            "text": "マイクをタップして話すと入力欄にテキストが表示されます。開発者によれば、認識はダウンロードしたモデルで端末上でも、選んだクラウドプロバイダーやサーバーでも実行できます。"
          }
        ],
        "items": [
          "開発者によるモード：端末上のモデル、自分のAPIキー、自分のサーバー、または任意のプリペイドDictate Cloudクレジット。",
          "READMEに挙がるモデル：Whisper、NVIDIA Parakeet、Canary、Dolphinなど。アプリ内でダウンロードします。",
          "READMEに挙がる追加機能：AIによる言い換えプロンプト、オフライン翻訳、音声入力の履歴、Wear OSキーボード。",
          "ソースはApache-2.0。アプリはGoogle Playの有料購入（日本の掲載で¥820、2026年12月24日に確認）で、サイトによればサブスクはありません。",
          "確認した最新版：2026年12月29日公開の6.6.0。予備の接続先と、オフラインモデルCohere Transcribe 2 Nanoが追加されました。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027年1月1日に読んだリポジトリ、Wiki、プライバシーポリシー、ストア掲載に基づきます。PromptQuorumは実機で試していません。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dictate Keyboardを入手する",
        "content": [
          "**Dictate KeyboardはGoogle Playからインストールします。公式サイトとREADMEのどちらもそこを案内しています。** GitHubのリリースページにはバージョンが並びますが、APKファイルはありません。READMEはPlayの価格を、開発を支える少額の料金と説明し、無期限の無料アップデートが含まれるとしています。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[dictatekeyboard.com](https://dictatekeyboard.com)"
          },
          {
            "項目": "Google Play",
            "リンク": "[Google PlayのDictate Keyboard](https://play.google.com/store/apps/details?id=net.devemperor.dictate)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのDictate Keyboard](https://github.com/DevEmperor/DictateKeyboard)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[プライバシーポリシー](https://github.com/DevEmperor/DictateKeyboard/blob/main/PRIVACY_POLICY.md)"
          },
          {
            "項目": "セキュリティポリシー",
            "リンク": "[セキュリティポリシー](https://github.com/DevEmperor/DictateKeyboard/blob/main/SECURITY.md)"
          }
        ],
        "note": "READMEによれば、Wear OS向けのウォッチアプリは同じプロジェクトの一部で、サイトはWear OS 3以降としています。Playの掲載は国ごとに価格が表示され、2026年12月24日に確認しました。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Dictate Keyboard"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Dictate Keyboard": "6.6.0"
          },
          {
            "項目": "公開日",
            "Dictate Keyboard": "2026年12月29日"
          },
          {
            "項目": "最終コミット",
            "Dictate Keyboard": "2026年12月30日"
          },
          {
            "項目": "ライセンス",
            "Dictate Keyboard": "Apache-2.0。モデルは各自のライセンス"
          },
          {
            "項目": "対応環境",
            "Dictate Keyboard": "Android 8.0以上（サイト）、Wear OS 3以上"
          },
          {
            "項目": "処理",
            "Dictate Keyboard": "端末上または自分のプロバイダー（開発者）"
          },
          {
            "項目": "価格",
            "Dictate Keyboard": "Google Play ¥820（日本）。開発者：サブスクなし"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-dictate-keyboard",
        "title": "Dictate Keyboardでできること",
        "content": [
          "**Dictate Keyboardはキーボードアプリです。どのテキスト欄でもマイクをタップすると、認識されたテキストがそこに入力されます。** FlorisBoardのフォークで、READMEによれば、グライド入力、候補表示、オートコレクトを備えた通常のキーボードとしても使えます。",
          "READMEには、押して話すプッシュトゥトーク、リアルタイム文字起こし、長い録音のセグメント単位の文字起こし、検索できる音声入力履歴、検索と置換のルール、独自プロンプトによるAI言い換え、開発者によれば端末上で動く翻訳とテキストスキャン、Wear OSキーボードが挙げられています。",
          "任意のフローティングボタンを使うと、別のキーボードを使ったまま各アプリに音声入力できます。プライバシーポリシーによれば、Androidのユーザー補助サービスを使い、オンにするまで無効です。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Dictate Keyboardの導入手順",
        "content": [
          "**「Getting started」の順番です。**"
        ],
        "numberedItems": [
          "Google PlayでDictate Keyboardを購入してインストール。",
          "「Let’s go」をタップしてマイクを許可。",
          "文字起こし方式を選ぶ：端末内、Dictate Cloud、自分のAPIキー、自分のサーバー。",
          "設定画面で試しに一文を話す。",
          "Androidの設定でDictateを有効にしてキーボードを切り替えるか、今のキーボードのままフローティングボタンだけを使う。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "必要なハードウェア",
        "content": [
          "**端末についてのプロジェクトの記載です。**"
        ],
        "items": [
          "**スマートフォン：** Android 8.0以降。ガイドは最低性能を定めておらず、古い端末では小さいモデルから始めるよう勧めています。",
          "**容量：** [Wiki](https://github.com/DevEmperor/DictateKeyboard/wiki/On-device-transcription)によるとオフラインモデルは約70〜730 MB。",
          "**腕時計：** Wear OS 3以降。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "items": [
          "**端末内：** Whisper、Parakeet、Canary、SenseVoice、Dolphin、Krokoなどをアプリ内でダウンロード。",
          "**オフラインのライブ表示：** リアルタイム文字起こしをオンにすると、Krokoモデルは話しながら入力します。",
          "**自分のサーバー：** OpenAI API互換のサーバー。",
          "**書き換え：** 接続先が必要で、READMEはOllamaも挙げています。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**機内で口述。** モデルを一度入れてOn-deviceを選び、どの入力欄にも話します。",
          "**ボイスメッセージを読む。** WhatsAppやTelegramなどからDictateに共有して文字にします。",
          "**Gboardを残す。** フローティングボタンを有効にして、いつものキーボードの上で口述。",
          "**下書きを整える。** プロンプトをタップすると、接続先を使って丁寧に、短く、箇条書き、翻訳にできます。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくあるつまずき",
        "items": [
          "**言語の誤認識。** [FAQ](https://github.com/DevEmperor/DictateKeyboard/wiki/FAQ-and-troubleshooting)によると自動判定は短い録音で外れやすいので、話す言語だけを選ぶか固定します。",
          "**小声で「No speech detected」。** 少し大きく話すか「Skip silent recordings」をオフにします。",
          "**オフラインで独自単語が効かない。** 端末内モデルはプロンプトを受け付けないため「Custom mappings」を使います。",
          "**オフラインが遅い。** Whisperは常に30秒単位で処理します。FAQによると短文はParakeet、Canary、SenseVoiceがずっと速いです。"
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "モデルと限界",
        "content": [
          "**開発者はアプリを動かす方法を4つ挙げ、セットアップ時に1つ選ぶとしています。** 端末上のモデルは先にダウンロードが必要で、クラウドのモードは設定したプロバイダーやサーバーを使います。"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明",
          "限界"
        ],
        "rows": [
          {
            "項目": "動かし方",
            "プロジェクトの説明": "自分のAPIキー、自分のサーバー、端末上のモデル、Dictate Cloudクレジット",
            "限界": "クラウド系は通信が必要"
          },
          {
            "項目": "端末上のモデル",
            "プロジェクトの説明": "Whisper、Parakeet、Canary、Dolphinなど",
            "限界": "先にダウンロード。サイズは様々"
          },
          {
            "項目": "プロバイダー",
            "プロジェクトの説明": "OpenAI、Gemini、Groq、Deepgram、Sonioxなど",
            "限界": "料金と規約は各社に従う"
          },
          {
            "項目": "言語",
            "プロジェクトの説明": "100以上（README）",
            "限界": "端末内は少なめ"
          },
          {
            "項目": "対応機器",
            "プロジェクトの説明": "Android 8.0以上（サイト）、Wear OS 3以上",
            "限界": "iOS・デスクトップ版の記載なし"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと限界",
        "content": [
          "**開発者のプライバシーポリシーによれば、音声の行き先は選ぶモードで変わります。** キーボードは入力や発話のすべてを扱うため、設定と選ぶ接続先が重要です。"
        ],
        "items": [
          "プライバシーポリシーでは、既定では開発者は関与しないとされています。ポリシーによれば、自分のAPIキーなら音声は端末から選んだプロバイダーへ直接送られ、端末上の認識なら端末の外に出ません。クラウド系のモードにはプロバイダー自身のポリシーが適用されます。",
          "任意のDictate Cloud（Google Playで購入するプリペイド）は、音声とテキストを開発者のサーバー経由で処理します。READMEは録音もテキストも保存しないとし、サーバーのソースはリポジトリで公開されています。",
          "プライバシーポリシーによれば、アプリに広告、トラッキング、テレメトリ、クラッシュレポートSDKはなく、キー入力の記録や他のアプリでの入力内容の収集も行いません。",
          "ポリシーによれば、言い換えでは選択したテキストが設定したプロバイダーに送られます。パスワード、健康、法律などの機微なテキストに音声キーボードを使う前に、プロバイダーと設定を確認してください。",
          "ポリシーによれば、音声入力の履歴は端末内に残り、既定でオン（50件）で、元の音声はオンにした場合のみ保持され（失敗した試行を除く）、パスワード欄とシークレットモードでは何も記録されません。",
          "任意のフローティングボタンはAndroidのユーザー補助サービスを使います。ポリシーによれば、現在のテキスト欄と前面のアプリを読み取り、読み取った内容は保存しません。",
          "他の人を録音する場合は、事前に同意に関する現地のルールを確認してください。これは一般的な情報であり、法的助言ではありません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Dictate Keyboardと代替ツールの比較",
        "content": [
          "次の音声入力・音声ツールもディレクトリに掲載されています。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "価格"
        ],
        "rows": [
          {
            "ツール": "Dictate Keyboard",
            "向いている場合": "端末上の音声か自分のプロバイダーを使えるAndroid向けオープンソースキーボードがほしい",
            "価格": "有料"
          },
          {
            "ツール": "[Superwhisper](/ja/power-local-llm/superwhisper-review)",
            "向いている場合": "Mac、Windows、Linux、iPhone、Androidで使える音声入力アプリがほしい",
            "価格": "フリーミアム"
          },
          {
            "ツール": "[Notely Voice](/ja/power-local-llm/notely-voice-review)",
            "向いている場合": "端末上の文字起こしに対応したiPhone・Android向けボイスメモ用アプリがほしい",
            "価格": "フリーミアム"
          },
          {
            "ツール": "[AquaVoice](/ja/power-local-llm/aquavoice-review)",
            "向いている場合": "アクティブなアプリに入力するクラウド型の音声入力でよい",
            "価格": "フリーミアム"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Dictate Keyboardは無料ですか？",
            "a": "ソースコードはApache-2.0ですが、Google Playのアプリは有料購入です（日本の掲載で¥820、2026年12月24日に確認）。READMEは開発を支える少額の料金とし、サイトはサブスクはないとしています。クラウドプロバイダーはAPI利用料を各自で請求すると、サイトは説明しています。"
          },
          {
            "q": "Dictate Keyboardはオフラインで使えますか？",
            "a": "開発者によれば、ダウンロードした端末上のモデルを使えば可能です。READMEは、インターネットは不要で何も端末の外に出ないとしています。モデルのダウンロード、言い換え、クラウド文字起こしにはネットワークサービスが必要です。"
          },
          {
            "q": "Dictate Keyboardはどの言語に対応していますか？",
            "a": "READMEは約100言語と自動判定を挙げています。端末内モデルは少なく、Parakeet Ultraは25言語、Dolphinは公式サイトによるとアラビア語、ヒンディー語など40言語です。"
          },
          {
            "q": "Dictate Keyboardにユーザー補助の権限は必要ですか？",
            "a": "READMEとプライバシーポリシーによれば、キーボード自体には不要です。同じ資料によれば、任意のフローティングボタンだけがユーザー補助サービスを使い、オンにするまで無効です。"
          },
          {
            "q": "Dictate Keyboardは誰が作っていますか？",
            "a": "プライバシーポリシーは、ドイツの住所を持つ、DevEmperorとして活動するJannis Zahnを開発者としています。セキュリティポリシーによれば、プロジェクトは1人で保守されています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Dictate Keyboardは、オープンソースの音声キーボードを求め、開発者の説明どおり、端末上の音声モデルと自分のクラウドプロバイダーやサーバーから選びたいAndroidユーザーに向いています。",
          "購入前の確認点：クラウドのモードは選んだ接続先へ音声を送り、任意のフローティングボタンはユーザー補助サービスを使います。開発者によればプロジェクトは1人で保守しています。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/DevEmperor/DictateKeyboard)：READMEとApache-2.0ライセンス（2027年1月1日閲覧）。",
          "[6.6.0リリース](https://github.com/DevEmperor/DictateKeyboard/releases/tag/v6.6.0)：現行版。",
          "[Wiki](https://github.com/DevEmperor/DictateKeyboard/wiki)：導入、オフラインモデル、FAQ（2027年1月1日閲覧）。",
          "[Privacy policy](https://github.com/DevEmperor/DictateKeyboard/blob/main/PRIVACY_POLICY.md) — データの扱いと開発者の住所。",
          "[Security policy](https://github.com/DevEmperor/DictateKeyboard/blob/main/SECURITY.md) — 対象範囲と保守体制。",
          "[Google Play](https://play.google.com/store/apps/details?id=net.devemperor.dictate) — 価格と更新日。",
          "[Website](https://dictatekeyboard.com) — 機能とFAQ。"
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
    "heroImage": "/images/dictate-keyboard-review-hero-zh.webp",
    "title": "Dictate Keyboard评测：任何应用里离线语音输入",
    "seoTitle": "Dictate Keyboard评测：任何应用里离线语音输入",
    "intro": "Dictate Keyboard 是一款 Android 开源键盘，据开发者称，可以用手机上的语音模型或你选择的服务商把说的话输入成文字。本评测涵盖使用模式、隐私限制、价格和替代方案。",
    "metaDescription": "Dictate Keyboard 在任何 Android 应用里打出你说的话，可用手机本地模型或自选服务商。附安装、价格与隐私说明。",
    "twitterDescription": "Dictate Keyboard评测：Android 离线语音输入。安装、语音模型、价格与隐私。",
    "audience": "想在任何应用里语音输入的 Android 用户，需要根据开发者自己的页面了解哪些模式让音频留在手机上、Google Play 付费应用的价格，以及处理你所有输入和语音的键盘对隐私意味着什么。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "dictate keyboard review",
    "targetKeywords": [
      "dictate keyboard 评测",
      "android 开源语音键盘",
      "android 离线语音输入键盘",
      "android whisper 键盘",
      "语音输入键盘 隐私"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Dictate Keyboard 能在任何 Android 应用里打出你说的话，开发者称用下载的模型即可在手机上完成，无需联网和账户。** 还可以用悬浮按钮保留现在的键盘。应用在 Google Play 一次性购买，源码采用 Apache-2.0。",
    "quickAnswerTop": {
      "zh": {
        "question": "Dictate Keyboard 会把我的语音发到云端吗？",
        "answer": "开发者称，使用设备端识别即可在任何应用中离线语音输入，音频留在手机上。自带 API 密钥时直接发给所选服务商；只有可选的 Dictate Cloud 额度会经过开发者的服务器。",
        "bullets": [
          "源码 Apache-2.0；Google Play 付费应用（美国页面 $4.49，2026年12月24日读取），官网称无订阅。",
          "官网标明需要 Android 8.0 及以上，附带 Wear OS 应用。",
          "已读取的最新版本：6.6.0，2026年12月29日发布。"
        ],
        "updatedDate": "2027-01-01"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 Dictate Keyboard",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "Dictate Keyboard 能做什么",
        "anchor": "what-is-dictate-keyboard"
      },
      {
        "label": "安装 Dictate Keyboard",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "模型与限制",
        "anchor": "model-and-limits"
      },
      {
        "label": "隐私与限制",
        "anchor": "privacy"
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
            "text": "据开发者称，Dictate Keyboard 是一款 Android 开源键盘，可以把你说的话输入到任何应用里。"
          },
          {
            "type": "plain-terms",
            "text": "点一下麦克风，说话，文字就出现在输入框里；据开发者称，识别可以在手机上用下载的模型运行，也可以交给你选的云服务商或服务器。"
          }
        ],
        "items": [
          "开发者所述的模式：设备端模型、你自己的 API 密钥、你自己的服务器，或可选的预付费 Dictate Cloud 额度。",
          "README 提到的模型：Whisper、NVIDIA Parakeet、Canary、Dolphin 等，在应用内下载。",
          "README 列出的附加功能：AI 改写提示词、离线翻译、听写历史和 Wear OS 键盘。",
          "源代码为 Apache-2.0 许可；应用在 Google Play 付费购买（美国页面 $4.49，2026 年 12 月 24 日读取），官网称没有订阅。",
          "已读取的最新版本：6.6.0，2026年12月29日发布；新增备用服务商和离线模型 Cohere Transcribe 2 Nano。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 2027年1月1日阅读的代码仓库、Wiki、隐私政策和商店页面。PromptQuorum 未实际上手试用。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Dictate Keyboard",
        "content": [
          "**请通过 Google Play 安装 Dictate Keyboard；官网和 README 都指向那里。** GitHub 的 Releases 页面列出版本，但没有 APK 文件。README 称 Play 上的价格是支持开发的少量费用，并说包含终身免费更新。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[dictatekeyboard.com](https://dictatekeyboard.com)"
          },
          {
            "项目": "Google Play",
            "链接": "[Google Play 上的 Dictate Keyboard](https://play.google.com/store/apps/details?id=net.devemperor.dictate)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 Dictate Keyboard](https://github.com/DevEmperor/DictateKeyboard)"
          },
          {
            "项目": "隐私政策",
            "链接": "[隐私政策](https://github.com/DevEmperor/DictateKeyboard/blob/main/PRIVACY_POLICY.md)"
          },
          {
            "项目": "安全政策",
            "链接": "[安全政策](https://github.com/DevEmperor/DictateKeyboard/blob/main/SECURITY.md)"
          }
        ],
        "note": "据 README，Wear OS 手表应用属于同一项目；官网列出 Wear OS 3 或更高版本。Play 页面按国家显示价格，于 2026 年 12 月 24 日读取。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Dictate Keyboard"
        ],
        "rows": [
          {
            "项目": "版本",
            "Dictate Keyboard": "6.6.0"
          },
          {
            "项目": "发布日期",
            "Dictate Keyboard": "2026年12月29日"
          },
          {
            "项目": "最近提交",
            "Dictate Keyboard": "2026年12月30日"
          },
          {
            "项目": "许可",
            "Dictate Keyboard": "Apache-2.0；模型各有许可"
          },
          {
            "项目": "平台",
            "Dictate Keyboard": "Android 8.0+（官网）；Wear OS 3+"
          },
          {
            "项目": "处理方式",
            "Dictate Keyboard": "设备端或你的服务商（开发者所述）"
          },
          {
            "项目": "价格",
            "Dictate Keyboard": "Google Play $4.49（美国）；开发者称无订阅"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-dictate-keyboard",
        "title": "Dictate Keyboard 能做什么",
        "content": [
          "**Dictate Keyboard 是一款键盘应用：在任何文本框里点麦克风，识别出的文字就会输入到那里。** 它是 FlorisBoard 的分支，据 README，也可以当作完整的打字键盘使用，支持滑行输入、候选词和自动更正。",
          "README 列出了按住说话、实时转录、分段转录长录音、可搜索的听写历史、查找替换规则、用自定义提示词的 AI 改写、据开发者称在手机上运行的翻译和文字扫描，以及 Wear OS 键盘。",
          "可选的悬浮按钮可以在另一个键盘保持启用时向应用听写。据隐私政策，它使用 Android 无障碍服务，在你打开之前默认关闭。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "安装 Dictate Keyboard",
        "content": [
          "**官方“Getting started”的顺序：**"
        ],
        "numberedItems": [
          "在 Google Play 购买并安装 Dictate Keyboard。",
          "点“Let’s go”并允许使用麦克风。",
          "选择转写方式：设备端、Dictate Cloud、自己的 API 密钥或自己的服务器。",
          "在设置页面说一句话试一下。",
          "在 Android 系统设置中启用 Dictate 并在键盘选择器中切换，或保留原键盘只用悬浮按钮。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "content": [
          "**项目对设备的说明：**"
        ],
        "items": [
          "**手机：** Android 8.0 及以上；指南未设最低配置，建议旧手机从小模型开始。",
          "**存储：** 据 [Wiki](https://github.com/DevEmperor/DictateKeyboard/wiki/On-device-transcription)，离线模型约 70 至 730 MB。",
          "**手表：** Wear OS 3 及以上。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "items": [
          "**手机端：** Whisper、Parakeet、Canary、SenseVoice、Dolphin、Kroko 等在应用内下载。",
          "**离线实时文字：** 开启实时转写后，Kroko 模型边说边出字。",
          "**自有服务器：** 任何兼容 OpenAI API 的服务器。",
          "**改写：** 需要服务商，README 中列有 Ollama。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**飞机上口述。** 下载一次模型，选择 On-device，在任意文本框说话。",
          "**阅读语音消息。** 从 WhatsApp、Telegram 等分享给 Dictate 即得文字。",
          "**保留 Gboard。** 开启悬浮按钮，在常用键盘上方口述。",
          "**润色草稿。** 点一下提示词，用你的服务商改得更友好、更短、列成清单或翻译。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**语言识别错误。** 据 [FAQ](https://github.com/DevEmperor/DictateKeyboard/wiki/FAQ-and-troubleshooting)，自动识别对短录音容易误判，只勾选你说的语言或固定一种。",
          "**小声说话提示“No speech detected”。** 说大声些或关闭“Skip silent recordings”。",
          "**离线时自定义词不生效。** 设备端模型不接受提示词，请用“Custom mappings”。",
          "**离线听写慢。** Whisper 总是处理 30 秒窗口；据 FAQ，短句用 Parakeet、Canary 或 SenseVoice 快得多。"
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "模型与限制",
        "content": [
          "**开发者列出四种运行方式，并说在设置时选择其中一种。** 设备端模型需要先下载；云端模式使用你配置的服务商或服务器。"
        ],
        "columns": [
          "项目",
          "项目所述",
          "限制"
        ],
        "rows": [
          {
            "项目": "运行方式",
            "项目所述": "自有 API 密钥、自有服务器、设备端模型或 Dictate Cloud 额度",
            "限制": "云端方式需要联网"
          },
          {
            "项目": "设备端模型",
            "项目所述": "Whisper、Parakeet、Canary、Dolphin 等",
            "限制": "需先下载；体积不一"
          },
          {
            "项目": "服务商",
            "项目所述": "OpenAI、Gemini、Groq、Deepgram、Soniox 等",
            "限制": "费用与条款由服务商决定"
          },
          {
            "项目": "语言",
            "项目所述": "超过一百种（README）",
            "限制": "设备端更少"
          },
          {
            "项目": "设备",
            "项目所述": "Android 8.0+（官网）；Wear OS 3+",
            "限制": "未列出 iOS 或桌面版"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据开发者的隐私政策，你的音频去向取决于所选模式。** 键盘会处理你输入和说出的一切，所以设置和所选服务商很重要。"
        ],
        "items": [
          "隐私政策说，默认情况下开发者不参与：用你自己的 API 密钥时，音频直接从手机发给你选的服务商；用设备端识别时，音频不会离开手机。云端模式适用服务商自己的政策。",
          "可选的 Dictate Cloud 是通过 Google Play 购买的预付费额度，音频和文字会经过开发者运营的服务器。README 称不存储录音和文字，服务器源码公开在仓库中。",
          "据隐私政策，应用没有广告、跟踪、遥测或崩溃报告 SDK，不记录按键，也不收集你在其他应用里输入的内容。",
          "据政策，改写会把选中的文字发给你配置的服务商。把语音键盘用于密码、健康、法律或其他敏感文字之前，请先检查服务商和设置。",
          "据政策，听写历史保存在手机上，默认开启并保留 50 条，只有你打开才会保留原始音频（失败的尝试除外），在密码框和无痕模式下不记录任何内容。",
          "可选的悬浮按钮使用 Android 无障碍服务；据政策，它会读取当前的文本框和前台应用，并且不保存读取到的内容。",
          "如果你要录下其他人的声音，请先查看当地关于同意的规定。这只是一般信息，不构成法律意见。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Dictate Keyboard 与替代方案",
        "content": [
          "下列听写和语音工具也收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "Dictate Keyboard",
            "适合的情况": "想要可用设备端语音或自选服务商的 Android 开源键盘",
            "价格": "付费"
          },
          {
            "工具": "[Superwhisper](/zh/power-local-llm/superwhisper-review)",
            "适合的情况": "想要覆盖 Mac、Windows、Linux、iPhone 和 Android 的听写应用",
            "价格": "免费增值"
          },
          {
            "工具": "[Notely Voice](/zh/power-local-llm/notely-voice-review)",
            "适合的情况": "想要支持设备端转录的 iPhone 和 Android 语音笔记应用",
            "价格": "免费增值"
          },
          {
            "工具": "[AquaVoice](/zh/power-local-llm/aquavoice-review)",
            "适合的情况": "可以接受把文字输入到当前应用的云端听写",
            "价格": "免费增值"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Dictate Keyboard 免费吗？",
            "a": "源代码采用 Apache-2.0 许可，但 Google Play 上的应用是付费购买（美国页面 $4.49，2026 年 12 月 24 日读取）。README 称这是支持开发的少量费用，官网称没有订阅。据官网，云服务商另行收取各自的 API 使用费。"
          },
          {
            "q": "Dictate Keyboard 能离线使用吗？",
            "a": "据开发者称，用下载到设备上的模型可以：README 说无需联网，任何内容都不会离开手机。模型下载、改写和云端转录需要网络服务。"
          },
          {
            "q": "Dictate Keyboard 支持哪些语言？",
            "a": "README 称支持约一百种语言并可自动识别。设备端模型覆盖较少：Parakeet Ultra 为 25 种语言，据官网 Dolphin 支持阿拉伯语、印地语等另外 38 种。"
          },
          {
            "q": "Dictate Keyboard 需要无障碍权限吗？",
            "a": "据 README 和隐私政策，键盘本身不需要。同样据这些资料，只有可选的悬浮按钮使用无障碍服务，在你打开之前默认关闭。"
          },
          {
            "q": "谁开发了 Dictate Keyboard？",
            "a": "隐私政策把 Jannis Zahn（以 DevEmperor 名义经营，地址在德国）列为开发者。据安全政策，该项目由一个人维护。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Dictate Keyboard 适合想要开源语音键盘、并希望在设备端语音模型与自己的云服务商或服务器之间选择的 Android 用户，正如开发者所述。",
          "购买前须知：云端模式会把音频发给所选服务商；可选的悬浮按钮使用无障碍服务；开发者称项目由一个人维护。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/DevEmperor/DictateKeyboard)：README 与 Apache-2.0 许可证，2027年1月1日阅读。",
          "[6.6.0 发布页](https://github.com/DevEmperor/DictateKeyboard/releases/tag/v6.6.0)：当前版本。",
          "[Wiki](https://github.com/DevEmperor/DictateKeyboard/wiki)：安装、离线模型与 FAQ，2027年1月1日阅读。",
          "[Privacy policy](https://github.com/DevEmperor/DictateKeyboard/blob/main/PRIVACY_POLICY.md) — 数据处理和开发者地址。",
          "[Security policy](https://github.com/DevEmperor/DictateKeyboard/blob/main/SECURITY.md) — 范围与维护。",
          "[Google Play](https://play.google.com/store/apps/details?id=net.devemperor.dictate) — 价格和更新日期。",
          "[Website](https://dictatekeyboard.com) — 功能与 FAQ。"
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
    "heroImage": "/images/dictate-keyboard-review-hero-pt.webp",
    "title": "Dictate Keyboard Review: ditado offline em qualquer app",
    "seoTitle": "Dictate Keyboard Review: ditado offline em qualquer app",
    "intro": "O Dictate Keyboard é um teclado de código aberto para Android que, segundo o desenvolvedor, digita o que você fala, com modelos de voz no celular ou por meio de um provedor que você escolhe. A análise cobre modos, limites de privacidade, preço e alternativas.",
    "metaDescription": "O Dictate Keyboard digita o que você diz em qualquer app Android, com modelos no aparelho ou seu provedor. Instalação, preço e privacidade.",
    "twitterDescription": "Dictate Keyboard Review: ditado por voz offline em qualquer app Android. Instalação, modelos, preço e privacidade.",
    "audience": "Usuários de Android que querem ditar em qualquer app e precisam saber, pelas páginas do próprio desenvolvedor, quais modos mantêm o áudio no celular, quanto custa o app pago do Google Play e o que um teclado que lida com tudo o que você digita ou diz significa para a privacidade.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "dictate keyboard review",
    "targetKeywords": [
      "análise dictate keyboard",
      "teclado de voz código aberto android",
      "teclado ditado offline android",
      "teclado whisper android",
      "teclado de voz privacidade"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Dictate Keyboard digita o que você diz em qualquer app Android e, segundo o desenvolvedor, um modelo baixado faz isso no aparelho, sem internet nem conta.** Um botão flutuante também permite manter seu teclado atual. O app é uma compra única no Google Play; o código é Apache-2.0.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Dictate Keyboard envia minha voz para a nuvem?",
        "answer": "Com o reconhecimento no aparelho você dita offline em qualquer app e o áudio fica no telefone, segundo o desenvolvedor. Com sua própria chave de API ele vai direto ao provedor escolhido, e só o crédito opcional Dictate Cloud passa por um servidor do desenvolvedor.",
        "bullets": [
          "Código Apache-2.0; app pago no Google Play (R$ 14,99 na página brasileira, lida em 24 de dezembro de 2026), sem assinatura segundo o site.",
          "Android 8.0 ou mais recente segundo o site; inclui app para Wear OS.",
          "Última versão lida: 6.6.0, publicada em 29 de dezembro de 2026."
        ],
        "updatedDate": "2027-01-01"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o Dictate Keyboard",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que o Dictate Keyboard faz",
        "anchor": "what-is-dictate-keyboard"
      },
      {
        "label": "Como instalar o Dictate Keyboard",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Modelos e limites",
        "anchor": "model-and-limits"
      },
      {
        "label": "Privacidade e limites",
        "anchor": "privacy"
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
            "text": "O Dictate Keyboard é um teclado de código aberto para Android que, segundo o desenvolvedor, digita o que você fala em qualquer app."
          },
          {
            "type": "plain-terms",
            "text": "Você toca no microfone, fala e o texto aparece no campo; segundo o desenvolvedor, o reconhecimento pode rodar no celular com um modelo baixado ou em um provedor de nuvem ou servidor à sua escolha."
          }
        ],
        "items": [
          "Modos, segundo o desenvolvedor: um modelo no aparelho, sua própria chave de API, seu próprio servidor ou crédito pré-pago opcional do Dictate Cloud.",
          "Modelos citados no README: Whisper, NVIDIA Parakeet, Canary, Dolphin e outros, baixados dentro do app.",
          "Extras citados no README: reescrita com IA por prompts, tradução offline, um histórico de ditado e um teclado para Wear OS.",
          "O código-fonte usa a licença Apache-2.0; o app é uma compra no Google Play (R$ 14,99 na página do Brasil, lida em 24 de dezembro de 2026) e o site diz que não há assinatura.",
          "Última versão lida: 6.6.0, publicada em 29 de dezembro de 2026; ela traz provedores reserva e o modelo offline Cohere Transcribe 2 Nano."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado no repositório, na wiki, na política de privacidade e na página da loja, lidos em 1º de janeiro de 2027. Não testado na prática pela PromptQuorum."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Dictate Keyboard",
        "content": [
          "**Instale o Dictate Keyboard pelo Google Play; o site e o README apontam para lá.** A página de releases do GitHub lista versões, mas não traz arquivos APK. O README chama o preço do Play de uma pequena taxa que apoia o desenvolvimento e diz que ele inclui atualizações gratuitas vitalícias."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[dictatekeyboard.com](https://dictatekeyboard.com)"
          },
          {
            "Item": "Google Play",
            "Link": "[Dictate Keyboard no Google Play](https://play.google.com/store/apps/details?id=net.devemperor.dictate)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Dictate Keyboard no GitHub](https://github.com/DevEmperor/DictateKeyboard)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade](https://github.com/DevEmperor/DictateKeyboard/blob/main/PRIVACY_POLICY.md)"
          },
          {
            "Item": "Política de segurança",
            "Link": "[Política de segurança](https://github.com/DevEmperor/DictateKeyboard/blob/main/SECURITY.md)"
          }
        ],
        "note": "O app de relógio para Wear OS faz parte do mesmo projeto, segundo o README; o site indica Wear OS 3 ou superior. A página do Play mostra o preço por país e foi lida em 24 de dezembro de 2026."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Dictate Keyboard"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Dictate Keyboard": "6.6.0"
          },
          {
            "Atributo": "Publicada em",
            "Dictate Keyboard": "29 de dezembro de 2026"
          },
          {
            "Atributo": "Último commit",
            "Dictate Keyboard": "30 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Dictate Keyboard": "Apache-2.0; modelos têm licença própria"
          },
          {
            "Atributo": "Plataforma",
            "Dictate Keyboard": "Android 8.0+ (site); Wear OS 3+"
          },
          {
            "Atributo": "Processamento",
            "Dictate Keyboard": "No aparelho ou seu provedor (desenvolvedor)"
          },
          {
            "Atributo": "Preço",
            "Dictate Keyboard": "R$ 14,99 no Google Play (BR); desenvolvedor: sem assinatura"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-dictate-keyboard",
        "title": "O que o Dictate Keyboard faz",
        "content": [
          "**O Dictate Keyboard é um app de teclado: você toca no microfone em qualquer campo de texto e o texto reconhecido é digitado ali.** É um fork do FlorisBoard e, segundo o README, também funciona como teclado completo, com digitação por deslize, sugestões e correção automática.",
          "O README cita pressionar para falar, transcrição em tempo real, gravações longas transcritas em segmentos, um histórico de ditado pesquisável, regras de localizar e substituir, reescrita com IA com prompts próprios, tradução e leitura de texto que, segundo o desenvolvedor, rodam no celular, e um teclado para Wear OS.",
          "Um botão flutuante opcional pode ditar em apps enquanto outro teclado continua ativo. Segundo a política de privacidade, ele usa um serviço de acessibilidade do Android e fica desligado até você ativá-lo."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o Dictate Keyboard",
        "content": [
          "**A ordem do guia “Getting started”:**"
        ],
        "numberedItems": [
          "Compre e instale o Dictate Keyboard no Google Play.",
          "Toque em “Let’s go” e permita o microfone.",
          "Escolha como transcrever: no aparelho, Dictate Cloud, sua chave de API ou seu servidor.",
          "Dite uma frase de teste na página de configuração.",
          "Ative o Dictate nas configurações do Android e selecione-o no seletor de teclado, ou mantenha seu teclado e use só o botão flutuante."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**O que o projeto informa sobre aparelhos:**"
        ],
        "items": [
          "**Telefone:** Android 8.0 ou mais recente; o guia não exige especificações mínimas e sugere um modelo pequeno em aparelhos antigos.",
          "**Armazenamento:** os modelos offline ocupam cerca de 70 a 730 MB segundo a [wiki](https://github.com/DevEmperor/DictateKeyboard/wiki/On-device-transcription).",
          "**Relógio:** Wear OS 3 ou mais recente."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "items": [
          "**No aparelho:** Whisper, Parakeet, Canary, SenseVoice, Dolphin, Kroko e outros são baixados dentro do app.",
          "**Texto ao vivo offline:** modelos Kroko escrevem enquanto você fala com a transcrição em tempo real ligada.",
          "**Seu servidor:** qualquer servidor que fale a API da OpenAI.",
          "**Reescrita:** precisa de um provedor; o README inclui o Ollama."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Ditar no avião.** Baixe um modelo uma vez, escolha On-device e fale em qualquer campo de texto.",
          "**Ler um áudio.** Compartilhe-o do WhatsApp, Telegram ou outro app com o Dictate e receba o texto.",
          "**Manter o Gboard.** Ligue o botão flutuante e dite sobre o teclado que já usa.",
          "**Melhorar um rascunho.** Um toque em um prompt o deixa mais gentil, mais curto, em lista ou em outro idioma, com seu provedor."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Idioma errado.** Com detecção automática, gravações curtas são facilmente mal interpretadas; marque só seus idiomas ou fixe um, segundo o [FAQ](https://github.com/DevEmperor/DictateKeyboard/wiki/FAQ-and-troubleshooting).",
          "**“No speech detected” ao sussurrar.** Fale mais alto ou desligue “Skip silent recordings”.",
          "**Palavras próprias ignoradas offline.** Modelos no aparelho não aceitam prompt; use “Custom mappings”.",
          "**Ditado offline lento.** O Whisper sempre processa uma janela de 30 segundos; segundo o FAQ, Parakeet, Canary ou SenseVoice são bem mais rápidos em frases curtas."
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "Modelos e limites",
        "content": [
          "**O desenvolvedor lista quatro formas de operar o app e diz que você escolhe uma durante a configuração.** Os modelos no aparelho precisam ser baixados antes; os modos de nuvem usam o provedor ou servidor que você configura."
        ],
        "columns": [
          "Item",
          "Segundo o projeto",
          "Limite"
        ],
        "rows": [
          {
            "Item": "Formas de uso",
            "Segundo o projeto": "Chave de API própria, servidor próprio, modelo no aparelho ou crédito Dictate Cloud",
            "Limite": "Vias de nuvem exigem rede"
          },
          {
            "Item": "Modelos no aparelho",
            "Segundo o projeto": "Whisper, Parakeet, Canary, Dolphin e outros",
            "Limite": "Baixar antes; tamanhos variam"
          },
          {
            "Item": "Provedores",
            "Segundo o projeto": "OpenAI, Gemini, Groq, Deepgram, Soniox e mais",
            "Limite": "Custo e políticas do provedor"
          },
          {
            "Item": "Idiomas",
            "Segundo o projeto": "Mais de cem (README)",
            "Limite": "No aparelho, menos"
          },
          {
            "Item": "Dispositivos",
            "Segundo o projeto": "Android 8.0+ (site); Wear OS 3+",
            "Limite": "Sem versão para iOS ou desktop"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo a política de privacidade do desenvolvedor, o destino do seu áudio depende do modo escolhido.** Um teclado lida com tudo o que você digita ou diz, então importam as configurações e o provedor escolhido."
        ],
        "items": [
          "A política de privacidade diz que, por padrão, o desenvolvedor não participa: com sua própria chave de API o áudio vai direto do celular ao provedor escolhido e, com o reconhecimento no aparelho, nunca sai do celular. Nos modos de nuvem vale a política do provedor.",
          "O Dictate Cloud, o crédito pré-pago opcional comprado pelo Google Play, faz áudio e texto passarem por um servidor do desenvolvedor. Segundo o README, ele não armazena a gravação nem o texto; o código do servidor está no repositório.",
          "Segundo a política de privacidade, o app não tem publicidade, rastreamento, telemetria nem SDKs de relatório de falhas, não registra o que você digita e não coleta o que você escreve em outros apps.",
          "A reescrita envia o texto selecionado ao provedor configurado, segundo a política. Antes de usar um teclado de voz para senhas, saúde, assuntos jurídicos ou outros textos sensíveis, verifique o provedor e as configurações.",
          "Segundo a política, o histórico de ditado fica no celular, vem ativado por padrão com 50 entradas, guarda o áudio original só se você ativar (exceto tentativas com falha) e não registra nada em campos de senha nem no modo anônimo.",
          "O botão flutuante opcional usa um serviço de acessibilidade do Android; segundo a política, ele lê o campo de texto em uso e o app em primeiro plano e não armazena o que lê.",
          "Se você grava outras pessoas, verifique antes as regras locais sobre consentimento. São informações gerais, não aconselhamento jurídico."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Dictate Keyboard vs. alternativas",
        "content": [
          "Estas ferramentas de ditado e voz também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Dictate Keyboard",
            "Escolha quando": "Você quer um teclado de código aberto para Android com voz no aparelho ou provedor próprio",
            "Preço": "Pago"
          },
          {
            "Ferramenta": "[Superwhisper](/pt/power-local-llm/superwhisper-review)",
            "Escolha quando": "Você quer um app de ditado para Mac, Windows, Linux, iPhone e Android",
            "Preço": "Freemium"
          },
          {
            "Ferramenta": "[Notely Voice](/pt/power-local-llm/notely-voice-review)",
            "Escolha quando": "Você quer um app de notas de voz para iPhone e Android com transcrição no aparelho",
            "Preço": "Freemium"
          },
          {
            "Ferramenta": "[AquaVoice](/pt/power-local-llm/aquavoice-review)",
            "Escolha quando": "Você aceita um ditado na nuvem que digita no app ativo",
            "Preço": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Dictate Keyboard é grátis?",
            "a": "O código-fonte usa a licença Apache-2.0, mas o app do Google Play é uma compra (R$ 14,99 na página do Brasil, lida em 24 de dezembro de 2026). O README fala de uma pequena taxa que apoia o desenvolvimento e o site diz que não há assinatura. Os provedores de nuvem cobram o próprio uso de API, segundo o site."
          },
          {
            "q": "O Dictate Keyboard funciona offline?",
            "a": "Segundo o desenvolvedor, sim, com um modelo baixado no aparelho: o README diz que não é preciso internet e que nada sai do celular. Downloads de modelos, reescrita e transcrição na nuvem exigem um serviço de rede."
          },
          {
            "q": "Quais idiomas o Dictate Keyboard suporta?",
            "a": "O README fala em cerca de cem idiomas com detecção automática. Os modelos no aparelho cobrem menos: 25 idiomas no Parakeet Ultra e, no Dolphin, árabe, híndi e outros 38, segundo o site."
          },
          {
            "q": "O Dictate Keyboard precisa da permissão de acessibilidade?",
            "a": "Não para o teclado em si, segundo o README e a política de privacidade. Segundo as mesmas fontes, só o botão flutuante opcional usa um serviço de acessibilidade, e ele fica desligado até você ativá-lo."
          },
          {
            "q": "Quem faz o Dictate Keyboard?",
            "a": "A política de privacidade indica como desenvolvedor Jannis Zahn, que atua como DevEmperor, com endereço na Alemanha. Segundo a política de segurança, o projeto é mantido por uma pessoa."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Dictate Keyboard serve a usuários de Android que querem um teclado de voz de código aberto e preferem escolher entre modelos de voz no aparelho e seu próprio provedor de nuvem ou servidor, como o desenvolvedor descreve.",
          "Antes de comprar: os modos de nuvem enviam áudio ao provedor escolhido, o botão flutuante opcional usa um serviço de acessibilidade e, segundo o desenvolvedor, uma pessoa mantém o projeto."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/DevEmperor/DictateKeyboard): README e licença Apache-2.0, lidos em 1º de janeiro de 2027.",
          "[Versão 6.6.0](https://github.com/DevEmperor/DictateKeyboard/releases/tag/v6.6.0): versão atual.",
          "[Wiki](https://github.com/DevEmperor/DictateKeyboard/wiki): instalação, modelos offline e FAQ, lidos em 1º de janeiro de 2027.",
          "[Privacy policy](https://github.com/DevEmperor/DictateKeyboard/blob/main/PRIVACY_POLICY.md) — tratamento de dados e endereço do desenvolvedor.",
          "[Security policy](https://github.com/DevEmperor/DictateKeyboard/blob/main/SECURITY.md) — escopo e manutenção.",
          "[Google Play](https://play.google.com/store/apps/details?id=net.devemperor.dictate) — preço e data de atualização.",
          "[Website](https://dictatekeyboard.com) — recursos e FAQ."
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
    "heroImage": "/images/dictate-keyboard-review-hero-ar.webp",
    "title": "مراجعة Dictate Keyboard: إملاء دون إنترنت في أي تطبيق",
    "seoTitle": "مراجعة Dictate Keyboard: إملاء دون إنترنت في أي تطبيق",
    "intro": "Dictate Keyboard لوحة مفاتيح مفتوحة المصدر لنظام Android تكتب ما تقوله، بحسب المطوّر، إما بنماذج صوتية على الهاتف أو عبر مزوّد تختاره. تغطي المراجعة أنماط التشغيل وحدود الخصوصية والسعر والبدائل.",
    "metaDescription": "يكتب Dictate Keyboard ما تقوله في أي تطبيق Android بنماذج على الهاتف أو بمزوّدك. التثبيت والسعر والخصوصية.",
    "twitterDescription": "مراجعة Dictate Keyboard: إملاء صوتي دون إنترنت في Android. التثبيت والنماذج والسعر والخصوصية.",
    "audience": "مستخدمو Android الذين يريدون الإملاء في أي تطبيق ويحتاجون إلى معرفة، من صفحات المطوّر نفسه، أي الأنماط تُبقي الصوت على الهاتف، وكم يكلّف تطبيق Google Play المدفوع، وماذا تعني لوحة مفاتيح تتعامل مع كل ما تكتبه أو تقوله بالنسبة إلى الخصوصية.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "dictate keyboard review",
    "targetKeywords": [
      "مراجعة dictate keyboard",
      "لوحة مفاتيح صوتية مفتوحة المصدر أندرويد",
      "لوحة مفاتيح إدخال صوتي دون اتصال أندرويد",
      "لوحة مفاتيح whisper أندرويد",
      "لوحة مفاتيح صوتية الخصوصية"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يكتب Dictate Keyboard ما تقوله في أي تطبيق Android، ووفق المطوّر يقوم بذلك نموذج منزَّل على الهاتف دون إنترنت ولا حساب.** ويتيح زر عائم الاحتفاظ بلوحة مفاتيحك الحالية. التطبيق شراء لمرة واحدة على Google Play، والشيفرة بترخيص Apache-2.0.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يرسل Dictate Keyboard صوتي إلى السحابة؟",
        "answer": "وفق المطوّر، يتيح التعرف على الجهاز الإملاء دون إنترنت في أي تطبيق ويبقى الصوت في الهاتف. وبمفتاح API الخاص بك يذهب الصوت مباشرة إلى المزوّد المختار، ولا يمر عبر خادم المطوّر إلا رصيد Dictate Cloud الاختياري.",
        "bullets": [
          "الشيفرة Apache-2.0؛ تطبيق مدفوع على Google Play ‏($4.49 في الصفحة الأمريكية، قُرئت في 24 ديسمبر 2026) دون اشتراك وفق الموقع.",
          "‏Android 8.0 أو أحدث وفق الموقع، ويتضمن تطبيق Wear OS.",
          "آخر إصدار اطلعنا عليه: 6.6.0 بتاريخ 29 ديسمبر 2026."
        ],
        "updatedDate": "2027-01-01"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على Dictate Keyboard",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما يفعله Dictate Keyboard",
        "anchor": "what-is-dictate-keyboard"
      },
      {
        "label": "تثبيت Dictate Keyboard",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "أمثلة استخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "النماذج والحدود",
        "anchor": "model-and-limits"
      },
      {
        "label": "الخصوصية والحدود",
        "anchor": "privacy"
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
            "text": "Dictate Keyboard لوحة مفاتيح مفتوحة المصدر لنظام Android تكتب ما تقوله في أي تطبيق، بحسب المطوّر."
          },
          {
            "type": "plain-terms",
            "text": "تضغط على الميكروفون وتتكلم فيظهر النص في الحقل؛ وبحسب المطوّر يمكن أن يعمل التعرف على الهاتف بنموذج منزّل أو لدى مزوّد سحابي أو خادم تختاره."
          }
        ],
        "items": [
          "الأنماط بحسب المطوّر: نموذج على الجهاز، أو مفتاح API الخاص بك، أو خادمك، أو رصيد Dictate Cloud المسبق الدفع الاختياري.",
          "النماذج المذكورة في README: ‏Whisper وNVIDIA Parakeet وCanary وDolphin وغيرها، تُنزَّل داخل التطبيق.",
          "الإضافات المذكورة في README: إعادة صياغة بالذكاء الاصطناعي عبر موجّهات، وترجمة دون اتصال، وسجل إملاء، ولوحة مفاتيح لـ Wear OS.",
          "الشيفرة المصدرية بترخيص Apache-2.0؛ والتطبيق عملية شراء على Google Play (‏4.49 دولار في صفحة الولايات المتحدة، اطلعنا عليها في 24 ديسمبر 2026)، ويقول الموقع إنه لا يوجد اشتراك.",
          "آخر إصدار اطلعنا عليه: 6.6.0 بتاريخ 29 ديسمبر 2026؛ ويضيف مزوّدين احتياطيين ونموذج Cohere Transcribe 2 Nano دون إنترنت."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى المستودع وWiki وسياسة الخصوصية وصفحة المتجر، وقُرئت في 1 يناير 2027. لم تجرّبه PromptQuorum عمليًا."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Dictate Keyboard",
        "content": [
          "**ثبّت Dictate Keyboard من Google Play؛ فالموقع وREADME يشيران إليه.** تعرض صفحة الإصدارات على GitHub الإصدارات لكنها لا تحتوي ملفات APK. يصف README سعر Play بأنه رسم صغير يدعم التطوير، ويقول إنه يشمل تحديثات مجانية مدى الحياة."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[dictatekeyboard.com](https://dictatekeyboard.com)"
          },
          {
            "البند": "Google Play",
            "الرابط": "[Dictate Keyboard على Google Play](https://play.google.com/store/apps/details?id=net.devemperor.dictate)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[Dictate Keyboard على GitHub](https://github.com/DevEmperor/DictateKeyboard)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[سياسة الخصوصية](https://github.com/DevEmperor/DictateKeyboard/blob/main/PRIVACY_POLICY.md)"
          },
          {
            "البند": "سياسة الأمان",
            "الرابط": "[سياسة الأمان](https://github.com/DevEmperor/DictateKeyboard/blob/main/SECURITY.md)"
          }
        ],
        "note": "بحسب README، تطبيق ساعة Wear OS جزء من المشروع نفسه؛ ويذكر الموقع Wear OS 3 أو أحدث. تعرض صفحة Play السعر لكل بلد، وقد اطلعنا عليها في 24 ديسمبر 2026."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Dictate Keyboard"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Dictate Keyboard": "6.6.0"
          },
          {
            "البند": "تاريخ النشر",
            "Dictate Keyboard": "29 ديسمبر 2026"
          },
          {
            "البند": "آخر commit",
            "Dictate Keyboard": "30 ديسمبر 2026"
          },
          {
            "البند": "الترخيص",
            "Dictate Keyboard": "Apache-2.0؛ للنماذج تراخيصها"
          },
          {
            "البند": "المنصة",
            "Dictate Keyboard": "Android 8.0+ (الموقع)؛ Wear OS 3+"
          },
          {
            "البند": "المعالجة",
            "Dictate Keyboard": "على الجهاز أو مزوّدك (بحسب المطوّر)"
          },
          {
            "البند": "السعر",
            "Dictate Keyboard": "4.49 دولار على Google Play (الولايات المتحدة)؛ المطوّر: بلا اشتراك"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-dictate-keyboard",
        "title": "ما يفعله Dictate Keyboard",
        "content": [
          "**Dictate Keyboard تطبيق لوحة مفاتيح: تضغط على الميكروفون في أي حقل نصي فيُكتب النص المتعرَّف عليه هناك.** وهو تفرّع من FlorisBoard، وبحسب README يعمل أيضًا كلوحة مفاتيح كاملة مع الكتابة بالسحب والاقتراحات والتصحيح التلقائي.",
          "يذكر README الضغط للتحدث، والتفريغ الفوري، وتفريغ التسجيلات الطويلة على شرائح، وسجل إملاء قابلًا للبحث، وقواعد بحث واستبدال، وإعادة صياغة بالذكاء الاصطناعي بموجّهات مخصصة، وترجمة ومسحًا للنصوص يعملان على الهاتف بحسب المطوّر، ولوحة مفاتيح لـ Wear OS.",
          "يمكن لزر عائم اختياري الإملاء في التطبيقات بينما تبقى لوحة مفاتيح أخرى نشطة. وبحسب سياسة الخصوصية يستخدم خدمة إتاحة الوصول في Android وهو متوقف حتى تشغّله."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "تثبيت Dictate Keyboard",
        "content": [
          "**ترتيب دليل «Getting started»:**"
        ],
        "numberedItems": [
          "اشترِ Dictate Keyboard من Google Play وثبّته.",
          "انقر «Let’s go» واسمح بالميكروفون.",
          "اختر طريقة النسخ: على الجهاز، أو Dictate Cloud، أو مفتاح API خاصتك، أو خادمك.",
          "قل جملة تجريبية في صفحة الإعداد.",
          "فعّل Dictate في إعدادات Android واختره من منتقي لوحات المفاتيح، أو أبقِ لوحتك واستخدم الزر العائم فقط."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "content": [
          "**ما يذكره المشروع عن الأجهزة:**"
        ],
        "items": [
          "**الهاتف:** ‏Android 8.0 أو أحدث؛ لا يحدد الدليل حدًا أدنى وينصح بنموذج صغير على الهواتف القديمة.",
          "**التخزين:** النماذج دون إنترنت من نحو 70 إلى 730 MB وفق [Wiki](https://github.com/DevEmperor/DictateKeyboard/wiki/On-device-transcription).",
          "**الساعة:** ‏Wear OS 3 أو أحدث."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "items": [
          "**على الهاتف:** تُنزَّل داخل التطبيق نماذج Whisper وParakeet وCanary وSenseVoice وDolphin وKroko وغيرها.",
          "**نص مباشر دون إنترنت:** تكتب نماذج Kroko أثناء كلامك عند تفعيل النسخ الفوري.",
          "**خادمك الخاص:** أي خادم يتحدث OpenAI API.",
          "**إعادة الصياغة:** تحتاج مزوّدًا، وتضم قائمة README برنامج Ollama."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة استخدام",
        "items": [
          "**الإملاء في الطائرة.** نزّل نموذجًا مرة واحدة واختر On-device وتحدث في أي حقل.",
          "**قراءة رسالة صوتية.** شاركها من WhatsApp أو Telegram إلى Dictate لتحصل على النص.",
          "**الإبقاء على Gboard.** فعّل الزر العائم وأملِ فوق لوحتك المعتادة.",
          "**تحسين مسودة.** نقرة على أمر جاهز تجعلها ألطف أو أقصر أو قائمة أو بلغة أخرى عبر مزوّدك."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**لغة خاطئة.** وفق [الأسئلة الشائعة](https://github.com/DevEmperor/DictateKeyboard/wiki/FAQ-and-troubleshooting) يسهل الخطأ في التسجيلات القصيرة مع الكشف التلقائي؛ حدّد لغاتك فقط أو ثبّت لغة.",
          "**«No speech detected» عند الهمس.** ارفع صوتك أو أوقف «Skip silent recordings».",
          "**تجاهل الكلمات المخصصة دون إنترنت.** النماذج على الجهاز لا تقبل أوامر؛ استخدم «Custom mappings».",
          "**بطء الإملاء دون إنترنت.** يعالج Whisper دائمًا نافذة 30 ثانية؛ ووفق الأسئلة الشائعة تكون Parakeet أو Canary أو SenseVoice أسرع كثيرًا للجمل القصيرة."
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "النماذج والحدود",
        "content": [
          "**يذكر المطوّر أربع طرق لتشغيل التطبيق ويقول إنك تختار واحدة أثناء الإعداد.** يجب تنزيل النماذج على الجهاز أولًا؛ وتستخدم أنماط السحابة المزوّد أو الخادم الذي تُعدّه."
        ],
        "columns": [
          "البند",
          "بحسب المشروع",
          "الحد"
        ],
        "rows": [
          {
            "البند": "طرق التشغيل",
            "بحسب المشروع": "مفتاح API خاص أو خادم خاص أو نموذج على الجهاز أو رصيد Dictate Cloud",
            "الحد": "طرق السحابة تحتاج إلى شبكة"
          },
          {
            "البند": "نماذج على الجهاز",
            "بحسب المشروع": "Whisper وParakeet وCanary وDolphin وغيرها",
            "الحد": "تنزيل مسبق؛ الأحجام تتفاوت"
          },
          {
            "البند": "المزوّدون",
            "بحسب المشروع": "OpenAI وGemini وGroq وDeepgram وSoniox وغيرها",
            "الحد": "تُطبَّق تكلفة المزوّد وسياساته"
          },
          {
            "البند": "اللغات",
            "بحسب المشروع": "أكثر من مئة (README)",
            "الحد": "أقل على الجهاز"
          },
          {
            "البند": "الأجهزة",
            "بحسب المشروع": "Android 8.0+ (الموقع)؛ Wear OS 3+",
            "الحد": "لا نسخة لـ iOS أو سطح المكتب"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**بحسب سياسة خصوصية المطوّر، تتوقف وجهة صوتك على النمط الذي تختاره.** تتعامل لوحة المفاتيح مع كل ما تكتبه أو تقوله، لذا تهمّ الإعدادات والمزوّد الذي تختاره."
        ],
        "items": [
          "تقول سياسة الخصوصية إن المطوّر لا يشارك افتراضيًا: مع مفتاح API الخاص بك يذهب الصوت مباشرة من الهاتف إلى المزوّد الذي تختاره، ومع التعرف على الجهاز لا يغادر الهاتف أبدًا. وفي أنماط السحابة تُطبَّق سياسة المزوّد.",
          "يمرّر Dictate Cloud، وهو رصيد مسبق الدفع اختياري يُشترى عبر Google Play، الصوت والنص عبر خادم يشغّله المطوّر. يقول README إنه لا يخزّن التسجيل ولا النص، وشيفرة الخادم منشورة في المستودع.",
          "بحسب سياسة الخصوصية، لا يحتوي التطبيق على إعلانات أو تتبّع أو قياس عن بُعد أو حزم SDK للإبلاغ عن الأعطال، ولا يسجّل ضغطات المفاتيح ولا يجمع ما تكتبه في تطبيقات أخرى.",
          "بحسب السياسة، ترسل إعادة الصياغة النص المحدد إلى المزوّد الذي أعددته. قبل استخدام لوحة مفاتيح صوتية لكلمات المرور أو النصوص الصحية أو القانونية أو غيرها من النصوص الحساسة، تحقق من المزوّد والإعدادات.",
          "بحسب السياسة، يبقى سجل الإملاء على الهاتف ويكون مفعّلًا افتراضيًا بـ 50 إدخالًا، ولا يحتفظ بالصوت الأصلي إلا إذا فعّلت ذلك (باستثناء المحاولات الفاشلة)، ولا يسجّل شيئًا في حقول كلمات المرور أو وضع التصفح الخفي.",
          "يستخدم الزر العائم الاختياري خدمة إتاحة الوصول في Android؛ وبحسب السياسة يقرأ حقل النص الحالي والتطبيق في الواجهة ولا يخزّن ما يقرؤه.",
          "إذا سجّلت أشخاصًا آخرين فتحقق أولًا من القواعد المحلية بشأن الموافقة. هذه معلومات عامة وليست نصيحة قانونية."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Dictate Keyboard مقابل البدائل",
        "content": [
          "أدوات الإملاء والصوت هذه موجودة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Dictate Keyboard",
            "اخترها عندما": "تريد لوحة مفاتيح مفتوحة المصدر لأندرويد بصوت على الجهاز أو بمزوّد خاص",
            "السعر": "مدفوع"
          },
          {
            "الأداة": "[Superwhisper](/ar/power-local-llm/superwhisper-review)",
            "اخترها عندما": "تريد تطبيق إملاء لـ Mac وWindows وLinux وiPhone وAndroid",
            "السعر": "Freemium"
          },
          {
            "الأداة": "[Notely Voice](/ar/power-local-llm/notely-voice-review)",
            "اخترها عندما": "تريد تطبيق ملاحظات صوتية لـ iPhone وAndroid بتفريغ على الجهاز",
            "السعر": "Freemium"
          },
          {
            "الأداة": "[AquaVoice](/ar/power-local-llm/aquavoice-review)",
            "اخترها عندما": "تقبل إملاءً سحابيًا يكتب في التطبيق النشط",
            "السعر": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Dictate Keyboard مجاني؟",
            "a": "الشيفرة المصدرية بترخيص Apache-2.0، لكن تطبيق Google Play عملية شراء (‏4.49 دولار في صفحة الولايات المتحدة، اطلعنا عليها في 24 ديسمبر 2026). يصفه README برسم صغير يدعم التطوير، ويقول الموقع إنه لا يوجد اشتراك. وبحسب الموقع يحاسب المزوّدون السحابيون على استخدام API بأنفسهم."
          },
          {
            "q": "هل يعمل Dictate Keyboard دون اتصال؟",
            "a": "بحسب المطوّر نعم، مع نموذج منزّل على الجهاز: يقول README إنه لا حاجة إلى إنترنت وإن شيئًا لا يغادر الهاتف. أما تنزيل النماذج وإعادة الصياغة والتفريغ السحابي فتحتاج إلى خدمة شبكية."
          },
          {
            "q": "ما اللغات التي يدعمها Dictate Keyboard؟",
            "a": "يذكر README نحو مئة لغة مع كشف تلقائي. النماذج على الجهاز أقل: 25 لغة في Parakeet Ultra، وفي Dolphin العربية والهندية و38 لغة أخرى وفق الموقع."
          },
          {
            "q": "هل يحتاج Dictate Keyboard إلى إذن إتاحة الوصول؟",
            "a": "ليس للوحة المفاتيح نفسها، بحسب README وسياسة الخصوصية. وبحسب المصدرين نفسيهما، الزر العائم الاختياري وحده يستخدم خدمة إتاحة الوصول، وهو متوقف حتى تشغّله."
          },
          {
            "q": "من يطوّر Dictate Keyboard؟",
            "a": "تذكر سياسة الخصوصية Jannis Zahn، الذي يعمل باسم DevEmperor وله عنوان في ألمانيا، مطوّرًا. وبحسب سياسة الأمان يتولى صيانة المشروع شخص واحد."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Dictate Keyboard مستخدمي Android الذين يريدون لوحة مفاتيح صوتية مفتوحة المصدر ويفضّلون الاختيار بين نماذج صوتية على الجهاز ومزوّد سحابي أو خادم خاص بهم، كما يصفه المطوّر.",
          "قبل الشراء: أنماط السحابة ترسل الصوت إلى المزوّد المختار، والزر العائم الاختياري يستخدم خدمة إتاحة الوصول، ويقول المطوّر إن شخصًا واحدًا يصون المشروع."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/DevEmperor/DictateKeyboard): ملف README وترخيص Apache-2.0، قُرئا في 1 يناير 2027.",
          "[إصدار 6.6.0](https://github.com/DevEmperor/DictateKeyboard/releases/tag/v6.6.0): الإصدار الحالي.",
          "[Wiki](https://github.com/DevEmperor/DictateKeyboard/wiki): التثبيت والنماذج والأسئلة الشائعة، قُرئت في 1 يناير 2027.",
          "[Privacy policy](https://github.com/DevEmperor/DictateKeyboard/blob/main/PRIVACY_POLICY.md) — معالجة البيانات وعنوان المطوّر.",
          "[Security policy](https://github.com/DevEmperor/DictateKeyboard/blob/main/SECURITY.md) — النطاق والصيانة.",
          "[Google Play](https://play.google.com/store/apps/details?id=net.devemperor.dictate) — السعر وتاريخ التحديث.",
          "[Website](https://dictatekeyboard.com) — الميزات والأسئلة الشائعة."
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
    "heroImage": "/images/dictate-keyboard-review-hero-ko.webp",
    "title": "Dictate Keyboard 리뷰: 모든 앱에서 오프라인 음성 입력",
    "seoTitle": "Dictate Keyboard 리뷰: 모든 앱에서 오프라인 음성 입력",
    "intro": "Dictate Keyboard는 개발자에 따르면 휴대폰의 음성 모델 또는 사용자가 고른 제공업체로 말한 내용을 입력해 주는 Android용 오픈소스 키보드입니다. 이 리뷰는 사용 모드, 개인정보 한계, 가격, 대안을 다룹니다.",
    "metaDescription": "Dictate Keyboard는 말한 내용을 모든 Android 앱에 입력합니다. 기기 내 모델이나 원하는 제공업체 선택. 설치, 가격, 개인정보 안내.",
    "twitterDescription": "Dictate Keyboard 리뷰: Android 오프라인 음성 입력. 설치, 음성 모델, 가격, 개인정보.",
    "audience": "어떤 앱에서든 음성으로 입력하려는 Android 사용자로, 어떤 모드에서 오디오가 휴대폰에 남는지, 유료 Google Play 앱의 가격, 입력하거나 말하는 모든 것을 다루는 키보드가 개인정보에 어떤 의미인지를 개발자 본인의 페이지에서 확인하고 싶은 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "dictate keyboard review",
    "targetKeywords": [
      "dictate keyboard 리뷰",
      "android 오픈소스 음성 키보드",
      "android 오프라인 음성 입력 키보드",
      "android whisper 키보드",
      "음성 입력 키보드 개인정보"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Dictate Keyboard는 말한 내용을 모든 Android 앱에 입력하며, 개발자에 따르면 내려받은 모델이 인터넷과 계정 없이 휴대폰에서 처리합니다.** 플로팅 버튼을 쓰면 지금 키보드를 그대로 쓸 수 있습니다. 앱은 Google Play에서 한 번 구매하며 소스는 Apache-2.0입니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Dictate Keyboard는 내 음성을 클라우드로 보내나요?",
        "answer": "개발자에 따르면 기기 내 인식을 쓰면 어떤 앱에서든 오프라인으로 음성 입력이 되고 오디오는 휴대폰에 남습니다. 본인 API 키는 선택한 제공업체로 바로 보내며, 선택 사항인 Dictate Cloud만 개발자의 서버를 거칩니다.",
        "bullets": [
          "소스는 Apache-2.0. Google Play 유료 앱(한국 등록 정보 ₩7,500, 2026년 12월 24일 확인)이며 공식 사이트에 따르면 구독은 없습니다.",
          "공식 사이트 기준 Android 8.0 이상이며 Wear OS 앱이 포함됩니다.",
          "확인한 최신 버전: 2026년 12월 29일에 나온 6.6.0입니다."
        ],
        "updatedDate": "2027-01-01"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "Dictate Keyboard 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "하는 일",
        "anchor": "what-is-dictate-keyboard"
      },
      {
        "label": "Dictate Keyboard 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "모델과 한계",
        "anchor": "model-and-limits"
      },
      {
        "label": "개인정보와 한계",
        "anchor": "privacy"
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
            "text": "Dictate Keyboard는 개발자에 따르면 말한 내용을 어떤 앱에든 입력해 주는 Android용 오픈소스 키보드입니다."
          },
          {
            "type": "plain-terms",
            "text": "마이크를 누르고 말하면 입력란에 텍스트가 나타납니다. 개발자에 따르면 인식은 내려받은 모델로 휴대폰에서 실행하거나 고른 클라우드 제공업체 또는 서버에서 실행할 수 있습니다."
          }
        ],
        "items": [
          "개발자가 밝힌 모드: 기기 내 모델, 자신의 API 키, 자신의 서버, 또는 선택 사항인 선불 Dictate Cloud 크레딧.",
          "README에 언급된 모델: Whisper, NVIDIA Parakeet, Canary, Dolphin 등이며 앱 안에서 내려받습니다.",
          "README에 나온 부가 기능: AI 다듬기 프롬프트, 오프라인 번역, 받아쓰기 기록, Wear OS 키보드.",
          "소스는 Apache-2.0 라이선스이며 앱은 Google Play 유료 구매(한국 페이지 ₩7,500, 2026년 12월 24일 확인)이고 웹사이트에 따르면 구독은 없습니다.",
          "확인한 최신 버전: 2026년 12월 29일에 나온 6.6.0으로, 대체 제공업체와 오프라인 모델 Cohere Transcribe 2 Nano가 추가되었습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027년 1월 1일에 읽은 저장소, 위키, 개인정보 처리방침, 스토어 등록 정보를 바탕으로 합니다. PromptQuorum이 직접 써 보지는 않았습니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dictate Keyboard 받기",
        "content": [
          "**Dictate Keyboard는 Google Play에서 설치합니다. 웹사이트와 README 모두 그곳을 안내합니다.** GitHub 릴리스 페이지에는 버전이 나열되지만 APK 파일은 없습니다. README는 Play 가격을 개발을 돕는 소액의 비용이라고 설명하고 평생 무료 업데이트가 포함된다고 밝힙니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[dictatekeyboard.com](https://dictatekeyboard.com)"
          },
          {
            "항목": "Google Play",
            "링크": "[Google Play의 Dictate Keyboard](https://play.google.com/store/apps/details?id=net.devemperor.dictate)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 Dictate Keyboard](https://github.com/DevEmperor/DictateKeyboard)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[개인정보 처리방침](https://github.com/DevEmperor/DictateKeyboard/blob/main/PRIVACY_POLICY.md)"
          },
          {
            "항목": "보안 정책",
            "링크": "[보안 정책](https://github.com/DevEmperor/DictateKeyboard/blob/main/SECURITY.md)"
          }
        ],
        "note": "README에 따르면 Wear OS 워치 앱은 같은 프로젝트에 속하며, 웹사이트는 Wear OS 3 이상으로 안내합니다. Play 페이지는 국가별 가격을 보여 주며 2026년 12월 24일에 확인했습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Dictate Keyboard"
        ],
        "rows": [
          {
            "항목": "버전",
            "Dictate Keyboard": "6.6.0"
          },
          {
            "항목": "공개일",
            "Dictate Keyboard": "2026년 12월 29일"
          },
          {
            "항목": "마지막 커밋",
            "Dictate Keyboard": "2026년 12월 30일"
          },
          {
            "항목": "라이선스",
            "Dictate Keyboard": "Apache-2.0, 모델은 각자 라이선스"
          },
          {
            "항목": "플랫폼",
            "Dictate Keyboard": "Android 8.0+(웹사이트), Wear OS 3+"
          },
          {
            "항목": "처리 방식",
            "Dictate Keyboard": "기기 내 또는 자신의 제공업체(개발자)"
          },
          {
            "항목": "가격",
            "Dictate Keyboard": "Google Play ₩7,500(한국), 개발자: 구독 없음"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-dictate-keyboard",
        "title": "Dictate Keyboard가 하는 일",
        "content": [
          "**Dictate Keyboard는 키보드 앱입니다. 아무 텍스트 입력란에서 마이크를 누르면 인식된 텍스트가 그곳에 입력됩니다.** FlorisBoard를 포크한 앱이라, README에 따르면 글라이드 입력, 추천 단어, 자동 수정을 갖춘 일반 키보드로도 쓸 수 있습니다.",
          "README에는 누르고 말하기, 실시간 변환, 긴 녹음의 구간별 변환, 검색 가능한 받아쓰기 기록, 찾아 바꾸기 규칙, 직접 만든 프롬프트로 하는 AI 다듬기, 개발자에 따르면 휴대폰에서 실행되는 번역과 텍스트 스캔, Wear OS 키보드가 나옵니다.",
          "선택 사항인 플로팅 버튼을 쓰면 다른 키보드가 켜져 있어도 앱에 음성으로 입력할 수 있습니다. 개인정보 처리방침에 따르면 Android 접근성 서비스를 사용하며 사용자가 켜기 전에는 꺼져 있습니다."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Dictate Keyboard 설치 방법",
        "content": [
          "**“Getting started” 안내의 순서입니다.**"
        ],
        "numberedItems": [
          "Google Play에서 Dictate Keyboard를 구매해 설치합니다.",
          "“Let’s go”를 누르고 마이크를 허용합니다.",
          "전사 방식을 고릅니다: 기기 내, Dictate Cloud, 본인 API 키, 본인 서버.",
          "설정 화면에서 시험 문장을 말합니다.",
          "Android 시스템 설정에서 Dictate를 켜고 키보드를 전환하거나, 기존 키보드를 두고 플로팅 버튼만 씁니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "content": [
          "**기기에 대한 프로젝트의 안내입니다.**"
        ],
        "items": [
          "**휴대폰:** Android 8.0 이상. 가이드는 최소 사양을 정하지 않고, 오래된 기기는 작은 모델로 시작하라고 권합니다.",
          "**저장 공간:** [위키](https://github.com/DevEmperor/DictateKeyboard/wiki/On-device-transcription)에 따르면 오프라인 모델은 약 70~730 MB입니다.",
          "**시계:** Wear OS 3 이상."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "items": [
          "**휴대폰:** Whisper, Parakeet, Canary, SenseVoice, Dolphin, Kroko 등을 앱에서 내려받습니다.",
          "**오프라인 실시간 표시:** 실시간 전사를 켜면 Kroko 모델이 말하는 동안 입력합니다.",
          "**본인 서버:** OpenAI API를 지원하는 서버.",
          "**다시 쓰기:** 제공업체가 필요하며 README 목록에 Ollama가 있습니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**비행기에서 받아쓰기.** 모델을 한 번 받고 On-device를 골라 어떤 입력란에든 말합니다.",
          "**음성 메시지 읽기.** WhatsApp, Telegram 등에서 Dictate로 공유하면 글이 됩니다.",
          "**Gboard 유지.** 플로팅 버튼을 켜고 평소 키보드 위에서 받아씁니다.",
          "**초안 다듬기.** 프롬프트를 누르면 제공업체를 통해 더 친절하게, 짧게, 목록이나 번역으로 바꿉니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**언어 오인식.** [FAQ](https://github.com/DevEmperor/DictateKeyboard/wiki/FAQ-and-troubleshooting)에 따르면 자동 감지는 짧은 녹음에서 틀리기 쉬우니 쓰는 언어만 선택하거나 고정합니다.",
          "**속삭일 때 “No speech detected”.** 크게 말하거나 “Skip silent recordings”를 끕니다.",
          "**오프라인에서 사용자 단어 무시.** 기기 내 모델은 프롬프트를 받지 않으므로 “Custom mappings”를 씁니다.",
          "**느린 오프라인 받아쓰기.** Whisper는 항상 30초 구간을 처리합니다. FAQ에 따르면 짧은 문장은 Parakeet, Canary, SenseVoice가 훨씬 빠릅니다."
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "모델과 한계",
        "content": [
          "**개발자는 앱을 운영하는 네 가지 방법을 제시하며 설정할 때 하나를 고른다고 설명합니다.** 기기 내 모델은 먼저 내려받아야 하고, 클라우드 모드는 설정한 제공업체나 서버를 사용합니다."
        ],
        "columns": [
          "항목",
          "프로젝트 설명",
          "한계"
        ],
        "rows": [
          {
            "항목": "운영 방식",
            "프로젝트 설명": "자신의 API 키, 자신의 서버, 기기 내 모델, Dictate Cloud 크레딧",
            "한계": "클라우드 방식은 네트워크 필요"
          },
          {
            "항목": "기기 내 모델",
            "프로젝트 설명": "Whisper, Parakeet, Canary, Dolphin 등",
            "한계": "먼저 내려받기, 크기는 다양"
          },
          {
            "항목": "제공업체",
            "프로젝트 설명": "OpenAI, Gemini, Groq, Deepgram, Soniox 등",
            "한계": "요금과 약관은 제공업체 기준"
          },
          {
            "항목": "언어",
            "프로젝트 설명": "100개 이상(README)",
            "한계": "기기 내는 더 적음"
          },
          {
            "항목": "기기",
            "프로젝트 설명": "Android 8.0+(웹사이트), Wear OS 3+",
            "한계": "iOS·데스크톱 버전 없음"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**개발자의 개인정보 처리방침에 따르면 오디오가 가는 곳은 선택한 모드에 따라 달라집니다.** 키보드는 입력하거나 말하는 모든 것을 다루므로 설정과 고른 제공업체가 중요합니다."
        ],
        "items": [
          "개인정보 처리방침은 기본적으로 개발자가 관여하지 않는다고 설명합니다. 같은 방침에 따르면 자신의 API 키를 쓰면 오디오가 휴대폰에서 고른 제공업체로 바로 가고, 기기 내 인식은 휴대폰 밖으로 나가지 않습니다. 클라우드 모드에는 제공업체 자체의 정책이 적용됩니다.",
          "선택 사항인 Dictate Cloud는 Google Play에서 구매하는 선불 크레딧으로, 오디오와 텍스트가 개발자의 서버를 거칩니다. README는 녹음과 텍스트를 저장하지 않는다고 밝히며 서버 소스는 저장소에 공개되어 있습니다.",
          "개인정보 처리방침에 따르면 앱에는 광고, 추적, 원격 측정, 충돌 보고 SDK가 없고 키 입력을 기록하지 않으며 다른 앱에서 입력하는 내용도 수집하지 않습니다.",
          "처리방침에 따르면 다듬기는 선택한 텍스트를 설정한 제공업체로 보냅니다. 비밀번호, 건강, 법률 등 민감한 텍스트에 음성 키보드를 쓰기 전에 제공업체와 설정을 확인하세요.",
          "처리방침에 따르면 받아쓰기 기록은 휴대폰에 남고 기본으로 켜져 있으며 50개를 보관하고, 원본 오디오는 켠 경우에만 보관되며(실패한 시도 제외), 비밀번호 입력란과 시크릿 모드에서는 아무것도 기록하지 않습니다.",
          "선택 사항인 플로팅 버튼은 Android 접근성 서비스를 사용합니다. 처리방침에 따르면 현재 텍스트 입력란과 앞에 있는 앱을 읽고, 읽은 내용을 저장하지 않습니다.",
          "다른 사람을 녹음한다면 먼저 동의에 관한 현지 규정을 확인하세요. 이는 일반 정보이며 법률 자문이 아닙니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Dictate Keyboard와 대안 비교",
        "content": [
          "다음 받아쓰기·음성 도구도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Dictate Keyboard",
            "이럴 때 선택": "기기 내 음성 또는 자신의 제공업체를 쓰는 Android 오픈소스 키보드를 원할 때",
            "가격": "유료"
          },
          {
            "도구": "[Superwhisper](/ko/power-local-llm/superwhisper-review)",
            "이럴 때 선택": "Mac, Windows, Linux, iPhone, Android에서 쓰는 받아쓰기 앱을 원할 때",
            "가격": "프리미엄"
          },
          {
            "도구": "[Notely Voice](/ko/power-local-llm/notely-voice-review)",
            "이럴 때 선택": "기기 내 변환을 지원하는 iPhone·Android 음성 메모 앱을 원할 때",
            "가격": "프리미엄"
          },
          {
            "도구": "[AquaVoice](/ko/power-local-llm/aquavoice-review)",
            "이럴 때 선택": "활성 앱에 입력하는 클라우드 받아쓰기를 받아들일 수 있을 때",
            "가격": "프리미엄"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Dictate Keyboard는 무료인가요?",
            "a": "소스 코드는 Apache-2.0 라이선스이지만 Google Play 앱은 유료 구매입니다(한국 페이지 ₩7,500, 2026년 12월 24일 확인). README는 개발을 돕는 소액의 비용이라고 하고 웹사이트는 구독이 없다고 밝힙니다. 웹사이트에 따르면 클라우드 제공업체는 API 사용료를 따로 청구합니다."
          },
          {
            "q": "Dictate Keyboard는 오프라인에서 작동하나요?",
            "a": "개발자에 따르면 기기에 내려받은 모델로 가능합니다. README는 인터넷이 필요 없고 아무것도 휴대폰 밖으로 나가지 않는다고 밝힙니다. 모델 내려받기, 다듬기, 클라우드 변환에는 네트워크 서비스가 필요합니다."
          },
          {
            "q": "Dictate Keyboard는 어떤 언어를 지원하나요?",
            "a": "README는 약 100개 언어와 자동 감지를 안내합니다. 기기 내 모델은 더 적어 Parakeet Ultra는 25개 언어, Dolphin은 공식 사이트에 따르면 아랍어, 힌디어 외 38개 언어를 다룹니다."
          },
          {
            "q": "Dictate Keyboard에 접근성 권한이 필요한가요?",
            "a": "README와 개인정보 처리방침에 따르면 키보드 자체에는 필요 없습니다. 같은 자료에 따르면 선택 사항인 플로팅 버튼만 접근성 서비스를 사용하며, 켜기 전에는 꺼져 있습니다."
          },
          {
            "q": "Dictate Keyboard는 누가 만드나요?",
            "a": "개인정보 처리방침은 독일 주소를 가진, DevEmperor로 활동하는 Jannis Zahn을 개발자로 밝힙니다. 보안 정책에 따르면 프로젝트는 한 사람이 유지 관리합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Dictate Keyboard는 개발자가 설명하는 대로 오픈소스 음성 키보드를 원하고 기기 내 음성 모델과 자신의 클라우드 제공업체나 서버 중에서 고르고 싶은 Android 사용자에게 맞습니다.",
          "구매 전 확인: 클라우드 모드는 선택한 제공업체로 오디오를 보내고, 선택 사항인 플로팅 버튼은 접근성 서비스를 사용하며, 개발자는 한 사람이 프로젝트를 유지 관리한다고 밝힙니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/DevEmperor/DictateKeyboard): README와 Apache-2.0 라이선스, 2027년 1월 1일 확인.",
          "[6.6.0 릴리스](https://github.com/DevEmperor/DictateKeyboard/releases/tag/v6.6.0): 현재 버전.",
          "[위키](https://github.com/DevEmperor/DictateKeyboard/wiki): 설치, 오프라인 모델, FAQ, 2027년 1월 1일 확인.",
          "[Privacy policy](https://github.com/DevEmperor/DictateKeyboard/blob/main/PRIVACY_POLICY.md) — 데이터 처리와 개발자 주소.",
          "[Security policy](https://github.com/DevEmperor/DictateKeyboard/blob/main/SECURITY.md) — 범위와 유지 관리.",
          "[Google Play](https://play.google.com/store/apps/details?id=net.devemperor.dictate) — 가격과 업데이트 날짜.",
          "[Website](https://dictatekeyboard.com) — 기능과 FAQ."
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
