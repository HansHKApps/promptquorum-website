// Dictate Keyboard Review: open-source Android voice keyboard (on-device speech models or your own cloud provider / server)
// Slug: dictate-keyboard-review
// Facts read 2026-12-24 from the GitHub repository DevEmperor/DictateKeyboard (README, LICENSE, SECURITY.md, PRIVACY_POLICY.md, build files, GitHub API, release v6.5.1), the official website dictatekeyboard.com
// (raw HTML head, JSON-LD and FAQ markup) and the Google Play listing net.devemperor.dictate (price per country). Not hands-on tested, no network capture.
// Stale-project warning is OFF (release 6.5.1 on 2026-12-02, last push 2026-12-22).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/dictate-keyboard-review-hero-en.webp",
    "title": "Dictate Keyboard Review: Open-Source Android Voice Typing",
    "seoTitle": "Dictate Keyboard Review: Android Voice Typing, Apache-2.0",
    "intro": "Dictate Keyboard is an open-source Android keyboard that, according to the maker, types what you say, either with speech models on the phone or through a provider you choose. This review covers modes, privacy limits, price and alternatives.",
    "metaDescription": "Dictate Keyboard is an Apache-2.0 Android voice keyboard with on-device models or your own provider. Price, privacy limits and sources checked.",
    "twitterDescription": "Dictate Keyboard review: open-source Android voice keyboard with on-device speech models or your own provider. Sources checked, not hands-on tested.",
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
    "leadAnswerBlock": "**Dictate Keyboard is an open-source Android keyboard that, according to the maker, turns speech into text with downloaded models on the phone or through a cloud provider or server you configure.** The source code is Apache-2.0 licensed and the app is sold on Google Play. This review is based on the repository, the privacy policy and the store listing, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Dictate Keyboard send my voice to the cloud?",
        "answer": "It depends on the mode you choose, according to the maker. The privacy policy says on-device recognition keeps audio on the phone, your own API key sends it straight to the provider you pick, and only the optional Dictate Cloud credit routes it through a server the maker operates. PromptQuorum did not inspect the traffic.",
        "bullets": [
          "Apache-2.0 source; paid app on Google Play ($4.49 on the US listing, read on 24 December 2026), no subscription according to the website.",
          "Android 8.0 or later according to the website; a Wear OS app is also listed.",
          "Latest release read: 6.5.1, published on 2 December 2026."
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
          "Latest release read: 6.5.1, published on 2 December 2026; last commit on 22 December 2026."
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
            "Dictate Keyboard": "6.5.1"
          },
          {
            "Attribute": "Released",
            "Dictate Keyboard": "2 December 2026"
          },
          {
            "Attribute": "Last commit",
            "Dictate Keyboard": "22 December 2026"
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
            "Limit": "On-device models cover fewer; accuracy not tested here"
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
          "**According to the maker’s privacy policy, where your audio goes depends on the mode you choose; PromptQuorum did not inspect the traffic.** A keyboard handles everything you type or say, so the settings and the provider you pick matter."
        ],
        "items": [
          "The privacy policy says that by default the maker is not involved: with your own API key the audio goes straight from the phone to the provider you choose, and with on-device recognition it never leaves the phone. The provider’s own policy applies to cloud modes.",
          "Dictate Cloud, the optional prepaid credit bought through Google Play, routes audio and text through a server the maker operates. The README says nothing is stored and publishes the server source in the repository; PromptQuorum did not audit that code.",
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
            "a": "The README says over a hundred languages with the cloud engines. On-device models cover fewer, for example 25 European languages for Parakeet and 40 Eastern languages for Dolphin. PromptQuorum did not test accuracy per language."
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
          "The reservations: PromptQuorum did not test speed, accuracy or battery use, cloud modes send audio to the provider you pick, the app is a paid purchase, the optional floating button relies on an accessibility service, and the maker says the project is maintained by one person."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/DevEmperor/DictateKeyboard) — README and Apache-2.0 licence.",
          "[Releases](https://github.com/DevEmperor/DictateKeyboard/releases) — version 6.5.1.",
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
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/dictate-keyboard-review-hero-de.webp",
    "title": "Dictate Keyboard im Test: Open-Source-Sprachtastatur für Android",
    "seoTitle": "Dictate Keyboard Test: Android-Spracheingabe, Apache-2.0",
    "intro": "Dictate Keyboard ist eine Open-Source-Tastatur für Android, die laut Hersteller Gesprochenes tippt, entweder mit Sprachmodellen auf dem Handy oder über einen Anbieter Ihrer Wahl. Der Test behandelt Modi, Datenschutzgrenzen, Preis und Alternativen.",
    "metaDescription": "Dictate Keyboard: Android-Sprachtastatur unter Apache-2.0 mit Modellen auf dem Gerät oder eigenem Anbieter. Preis, Datenschutzgrenzen, Quellen geprüft.",
    "twitterDescription": "Dictate Keyboard im Test: Open-Source-Sprachtastatur für Android mit Sprachmodellen auf dem Gerät oder eigenem Anbieter. Quellen geprüft, nicht praktisch getestet.",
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
    "leadAnswerBlock": "**Dictate Keyboard ist eine Open-Source-Tastatur für Android, die laut Hersteller Sprache mit heruntergeladenen Modellen auf dem Handy oder über einen von Ihnen eingerichteten Cloud-Anbieter oder Server in Text umwandelt.** Der Quellcode steht unter der Apache-2.0-Lizenz, die App wird bei Google Play verkauft. Der Test beruht auf Repository, Datenschutzerklärung und Store-Eintrag, nicht auf praktischem Testen.",
    "quickAnswerTop": {
      "de": {
        "question": "Sendet Dictate Keyboard meine Stimme in die Cloud?",
        "answer": "Das hängt laut Hersteller vom gewählten Modus ab. Die Datenschutzerklärung sagt, die Erkennung auf dem Gerät lasse das Audio auf dem Handy, mit eigenem API-Schlüssel gehe es direkt an den gewählten Anbieter, und nur das optionale Dictate-Cloud-Guthaben leite es über einen Server des Herstellers. PromptQuorum hat den Datenverkehr nicht geprüft.",
        "bullets": [
          "Quellcode unter Apache-2.0; kostenpflichtige App bei Google Play (4,79 € im deutschen Eintrag, gelesen am 24. Dezember 2026), laut Website ohne Abo.",
          "Android 8.0 oder neuer laut Website; eine Wear-OS-App wird ebenfalls genannt.",
          "Gelesene aktuelle Version: 6.5.1, veröffentlicht am 2. Dezember 2026."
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
          "Gelesene aktuelle Version: 6.5.1, veröffentlicht am 2. Dezember 2026; letzter Commit am 22. Dezember 2026."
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
            "Dictate Keyboard": "6.5.1"
          },
          {
            "Merkmal": "Veröffentlicht",
            "Dictate Keyboard": "2. Dezember 2026"
          },
          {
            "Merkmal": "Letzter Commit",
            "Dictate Keyboard": "22. Dezember 2026"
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
            "Grenze": "Auf dem Gerät weniger; Genauigkeit nicht getestet"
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
          "**Laut Datenschutzerklärung des Herstellers hängt der Weg Ihrer Audiodaten vom gewählten Modus ab; PromptQuorum hat den Datenverkehr nicht geprüft.** Eine Tastatur verarbeitet alles, was Sie tippen oder sagen, daher zählen die Einstellungen und der gewählte Anbieter."
        ],
        "items": [
          "Die Datenschutzerklärung sagt, standardmäßig sei der Hersteller nicht beteiligt: Mit eigenem API-Schlüssel gehe das Audio direkt vom Handy zum gewählten Anbieter, bei der Erkennung auf dem Gerät verlasse es das Handy nie. Für Cloud-Modi gilt die Richtlinie des Anbieters.",
          "Dictate Cloud, das optionale über Google Play gekaufte Guthaben, leitet Audio und Text über einen Server des Herstellers. Die README sagt, es werde nichts gespeichert, und veröffentlicht den Server-Quellcode im Repository; PromptQuorum hat diesen Code nicht geprüft.",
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
            "a": "Die README nennt über hundert Sprachen mit den Cloud-Engines. Modelle auf dem Gerät decken weniger ab, zum Beispiel 25 europäische Sprachen bei Parakeet und 40 östliche Sprachen bei Dolphin. PromptQuorum hat die Genauigkeit je Sprache nicht getestet."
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
          "Die Vorbehalte: PromptQuorum hat Geschwindigkeit, Genauigkeit und Akkuverbrauch nicht getestet, Cloud-Modi senden Audio an den gewählten Anbieter, die App ist ein Kauf, die optionale schwebende Schaltfläche stützt sich auf einen Bedienungshilfendienst, und der Hersteller sagt, das Projekt werde von einer Person betreut."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/DevEmperor/DictateKeyboard) — README und Apache-2.0-Lizenz.",
          "[Releases](https://github.com/DevEmperor/DictateKeyboard/releases) — Version 6.5.1.",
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
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/dictate-keyboard-review-hero-es.webp",
    "title": "Reseña de Dictate Keyboard: teclado de voz de código abierto para Android",
    "seoTitle": "Reseña de Dictate Keyboard: dictado en Android, Apache-2.0",
    "intro": "Dictate Keyboard es un teclado de código abierto para Android que, según el desarrollador, escribe lo que dices, ya sea con modelos de voz en el móvil o mediante un proveedor que elijas. La reseña cubre modos, límites de privacidad, precio y alternativas.",
    "metaDescription": "Dictate Keyboard: teclado de voz para Android con licencia Apache-2.0, con modelos en el dispositivo o tu proveedor. Precio y privacidad revisados.",
    "twitterDescription": "Reseña de Dictate Keyboard: teclado de voz de código abierto para Android con modelos en el dispositivo o tu proveedor. Fuentes revisadas, sin pruebas prácticas.",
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
    "leadAnswerBlock": "**Dictate Keyboard es un teclado de código abierto para Android que, según el desarrollador, convierte la voz en texto con modelos descargados en el móvil o mediante un proveedor en la nube o un servidor que configuras.** El código fuente tiene licencia Apache-2.0 y la app se vende en Google Play. La reseña se basa en el repositorio, la política de privacidad y la ficha de la tienda, no en pruebas prácticas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Dictate Keyboard envía mi voz a la nube?",
        "answer": "Depende del modo que elijas, según el desarrollador. La política de privacidad dice que el reconocimiento en el dispositivo deja el audio en el móvil, que con tu propia clave de API va directo al proveedor elegido y que solo el crédito opcional de Dictate Cloud lo hace pasar por un servidor del desarrollador. PromptQuorum no inspeccionó el tráfico.",
        "bullets": [
          "Código fuente Apache-2.0; app de pago en Google Play (4,79 € en la ficha de España, leída el 24 de diciembre de 2026), sin suscripción según la web.",
          "Android 8.0 o posterior según la web; también se menciona una app para Wear OS.",
          "Última versión leída: 6.5.1, publicada el 2 de diciembre de 2026."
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
          "Última versión leída: 6.5.1, publicada el 2 de diciembre de 2026; último commit el 22 de diciembre de 2026."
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
            "Dictate Keyboard": "6.5.1"
          },
          {
            "Atributo": "Publicada",
            "Dictate Keyboard": "2 de diciembre de 2026"
          },
          {
            "Atributo": "Último commit",
            "Dictate Keyboard": "22 de diciembre de 2026"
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
            "Límite": "En el dispositivo menos; precisión no probada"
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
          "**Según la política de privacidad del desarrollador, el destino de tu audio depende del modo que elijas; PromptQuorum no inspeccionó el tráfico.** Un teclado gestiona todo lo que escribes o dices, así que importan los ajustes y el proveedor que elijas."
        ],
        "items": [
          "La política de privacidad dice que por defecto el desarrollador no interviene: con tu propia clave de API el audio va directo del móvil al proveedor elegido y, con el reconocimiento en el dispositivo, nunca sale del móvil. En los modos en la nube se aplica la política del proveedor.",
          "Dictate Cloud, el crédito prepago opcional que se compra en Google Play, hace pasar audio y texto por un servidor que opera el desarrollador. El README dice que no se almacena nada y publica el código del servidor en el repositorio; PromptQuorum no auditó ese código.",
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
            "a": "El README habla de más de cien idiomas con los motores en la nube. Los modelos en el dispositivo cubren menos, por ejemplo 25 idiomas europeos en Parakeet y 40 idiomas orientales en Dolphin. PromptQuorum no probó la precisión por idioma."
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
          "Las reservas: PromptQuorum no probó velocidad, precisión ni consumo de batería, los modos en la nube envían audio al proveedor que elijas, la app es de pago, el botón flotante opcional depende de un servicio de accesibilidad y el desarrollador dice que el proyecto lo mantiene una sola persona."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/DevEmperor/DictateKeyboard) — README y licencia Apache-2.0.",
          "[Releases](https://github.com/DevEmperor/DictateKeyboard/releases) — versión 6.5.1.",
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
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/dictate-keyboard-review-hero-fr.webp",
    "title": "Test de Dictate Keyboard : clavier vocal open source pour Android",
    "seoTitle": "Test de Dictate Keyboard : dictée Android, Apache-2.0",
    "intro": "Dictate Keyboard est un clavier open source pour Android qui, selon l’éditeur, saisit ce que vous dites, soit avec des modèles vocaux sur le téléphone, soit via un fournisseur de votre choix. Ce test couvre les modes, les limites de confidentialité, le prix et les alternatives.",
    "metaDescription": "Dictate Keyboard : clavier vocal Android sous Apache-2.0, avec modèles sur l’appareil ou votre fournisseur. Prix et confidentialité vérifiés.",
    "twitterDescription": "Test de Dictate Keyboard : clavier vocal open source pour Android avec modèles sur l’appareil ou votre fournisseur. Sources vérifiées, non testé en pratique.",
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
    "leadAnswerBlock": "**Dictate Keyboard est un clavier open source pour Android qui, selon l’éditeur, transforme la voix en texte avec des modèles téléchargés sur le téléphone ou via un fournisseur cloud ou un serveur que vous configurez.** Le code source est sous licence Apache-2.0 et l’appli est vendue sur Google Play. Ce test repose sur le dépôt, la politique de confidentialité et la fiche du store, pas sur un test pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "Dictate Keyboard envoie-t-il ma voix dans le cloud ?",
        "answer": "Cela dépend du mode choisi, selon l’éditeur. La politique de confidentialité indique que la reconnaissance sur l’appareil garde l’audio sur le téléphone, qu’avec votre propre clé d’API il part directement chez le fournisseur choisi, et que seul le crédit optionnel Dictate Cloud le fait passer par un serveur de l’éditeur. PromptQuorum n’a pas inspecté le trafic.",
        "bullets": [
          "Code source Apache-2.0 ; appli payante sur Google Play (4,79 € sur la fiche française, lue le 24 décembre 2026), sans abonnement selon le site.",
          "Android 8.0 ou plus selon le site ; une appli Wear OS est aussi citée.",
          "Dernière version lue : 6.5.1, publiée le 2 décembre 2026."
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
          "Dernière version lue : 6.5.1, publiée le 2 décembre 2026 ; dernier commit le 22 décembre 2026."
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
            "Dictate Keyboard": "6.5.1"
          },
          {
            "Critère": "Publiée le",
            "Dictate Keyboard": "2 décembre 2026"
          },
          {
            "Critère": "Dernier commit",
            "Dictate Keyboard": "22 décembre 2026"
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
            "Limite": "Moins sur l’appareil ; précision non testée"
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
          "**Selon la politique de confidentialité de l’éditeur, le trajet de votre audio dépend du mode choisi ; PromptQuorum n’a pas inspecté le trafic.** Un clavier traite tout ce que vous tapez ou dites, donc les réglages et le fournisseur choisi comptent."
        ],
        "items": [
          "La politique de confidentialité dit que, par défaut, l’éditeur n’intervient pas : avec votre propre clé d’API, l’audio va directement du téléphone au fournisseur choisi, et avec la reconnaissance sur l’appareil il ne quitte jamais le téléphone. La politique du fournisseur s’applique aux modes cloud.",
          "Dictate Cloud, le crédit prépayé optionnel acheté via Google Play, fait passer audio et texte par un serveur exploité par l’éditeur. Le README dit que rien n’est stocké et publie le code du serveur dans le dépôt ; PromptQuorum n’a pas audité ce code.",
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
            "a": "Le README annonce plus de cent langues avec les moteurs cloud. Les modèles sur l’appareil en couvrent moins, par exemple 25 langues européennes pour Parakeet et 40 langues orientales pour Dolphin. PromptQuorum n’a pas testé la précision par langue."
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
          "Les réserves : PromptQuorum n’a testé ni la vitesse, ni la précision, ni la consommation de batterie, les modes cloud envoient l’audio au fournisseur choisi, l’appli est payante, le bouton flottant optionnel repose sur un service d’accessibilité et l’éditeur dit que le projet est maintenu par une seule personne."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/DevEmperor/DictateKeyboard) — README et licence Apache-2.0.",
          "[Releases](https://github.com/DevEmperor/DictateKeyboard/releases) — version 6.5.1.",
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
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/dictate-keyboard-review-hero-ja.webp",
    "title": "Dictate Keyboardレビュー：Android向けオープンソース音声キーボード",
    "seoTitle": "Dictate Keyboardレビュー：音声入力",
    "intro": "Dictate Keyboardは、開発者によれば、端末上の音声モデルまたは選んだプロバイダーを使って話した内容を入力するAndroid向けオープンソースキーボードです。本レビューでは、動作モード、プライバシー上の限界、価格、代替ツールを扱います。",
    "metaDescription": "Dictate KeyboardはApache-2.0のAndroid音声キーボード。端末上のモデルか自分のプロバイダーを選べます。価格とプライバシーの限界、出典を確認。",
    "twitterDescription": "Dictate Keyboardレビュー：端末上の音声モデルまたは自分のプロバイダーを使うAndroid向けオープンソース音声キーボード。出典を確認済み、実機テストは未実施。",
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
    "leadAnswerBlock": "**Dictate Keyboardは、開発者によれば、ダウンロードした端末上のモデル、または自分で設定したクラウドプロバイダーやサーバーを使って音声をテキストに変換するAndroid向けオープンソースキーボードです。** ソースコードはApache-2.0ライセンスで、アプリはGoogle Playで販売されています。本レビューはリポジトリ、プライバシーポリシー、ストアの掲載情報に基づくもので、実機テストは行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Dictate Keyboardは音声をクラウドに送りますか？",
        "answer": "開発者によれば、選ぶモードによります。プライバシーポリシーでは、端末上の認識なら音声は端末内にとどまり、自分のAPIキーなら選んだプロバイダーに直接送られ、開発者が運用するサーバーを経由するのは任意のDictate Cloudクレジットだけだとされています。PromptQuorumは通信内容を検査していません。",
        "bullets": [
          "ソースはApache-2.0。Google Playの有料アプリ（日本の掲載で¥820、2026年12月24日に確認）、サイトによればサブスクなし。",
          "サイトによればAndroid 8.0以降。Wear OS向けアプリも掲載されています。",
          "確認した最新リリース：6.5.1（2026年12月2日公開）。"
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
          "確認した最新リリース：6.5.1（2026年12月2日公開）。最終コミットは2026年12月22日。"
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
            "Dictate Keyboard": "6.5.1"
          },
          {
            "項目": "公開日",
            "Dictate Keyboard": "2026年12月2日"
          },
          {
            "項目": "最終コミット",
            "Dictate Keyboard": "2026年12月22日"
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
            "限界": "端末上は少なめ。精度は未検証"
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
          "**開発者のプライバシーポリシーによれば、音声の行き先は選ぶモードで変わります。PromptQuorumは通信内容を検査していません。** キーボードは入力や発話のすべてを扱うため、設定と選ぶプロバイダーが重要です。"
        ],
        "items": [
          "プライバシーポリシーでは、既定では開発者は関与しないとされています。ポリシーによれば、自分のAPIキーなら音声は端末から選んだプロバイダーへ直接送られ、端末上の認識なら端末の外に出ません。クラウド系のモードにはプロバイダー自身のポリシーが適用されます。",
          "任意のDictate Cloud（Google Playで購入するプリペイドクレジット）は、音声とテキストを開発者が運用するサーバー経由で処理します。READMEは何も保存されないとし、サーバーのソースをリポジトリで公開しています。PromptQuorumはそのコードを監査していません。",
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
            "a": "READMEはクラウドエンジンで100以上の言語としています。端末上のモデルは少なく、例えばParakeetは欧州25言語、Dolphinはヒンディー語やアラビア語などを含む40の東方系言語です。PromptQuorumは言語ごとの精度を検証していません。"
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
          "留保点：PromptQuorumは速度、精度、電池消費を検証していません。クラウド系のモードは選んだプロバイダーに音声を送ります。アプリは有料で、任意のフローティングボタンはユーザー補助サービスに依存し、開発者によればプロジェクトは1人で保守されています。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/DevEmperor/DictateKeyboard) — READMEとApache-2.0ライセンス。",
          "[Releases](https://github.com/DevEmperor/DictateKeyboard/releases) — バージョン6.5.1。",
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
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/dictate-keyboard-review-hero-zh.webp",
    "title": "Dictate Keyboard 评测：Android 开源语音键盘",
    "seoTitle": "Dictate Keyboard 评测：语音输入",
    "intro": "Dictate Keyboard 是一款 Android 开源键盘，据开发者称，可以用手机上的语音模型或你选择的服务商把说的话输入成文字。本评测涵盖使用模式、隐私限制、价格和替代方案。",
    "metaDescription": "Dictate Keyboard 是采用 Apache-2.0 的 Android 语音键盘，可用设备端模型或自选服务商。已核对价格、隐私限制和来源。",
    "twitterDescription": "Dictate Keyboard 评测：可用设备端语音模型或自选服务商的 Android 开源语音键盘。来源已核对，未做实际测试。",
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
    "leadAnswerBlock": "**Dictate Keyboard 是一款 Android 开源键盘，据开发者称，它用下载到手机上的模型，或你配置的云服务商或服务器，把语音转成文字。** 源代码采用 Apache-2.0 许可，应用在 Google Play 上售卖。本评测基于代码仓库、隐私政策和商店页面，而非实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Dictate Keyboard 会把我的语音发到云端吗？",
        "answer": "据开发者称，取决于你选择的模式。隐私政策说，设备端识别让音频留在手机上，用你自己的 API 密钥则直接发给你选的服务商，只有可选的 Dictate Cloud 额度才会经过开发者运营的服务器。PromptQuorum 没有检查网络流量。",
        "bullets": [
          "源代码为 Apache-2.0；Google Play 付费应用（美国页面 $4.49，2026 年 12 月 24 日读取），官网称无订阅。",
          "官网称需要 Android 8.0 或更高版本；另列有 Wear OS 应用。",
          "已读取的最新版本：6.5.1，发布于 2026 年 12 月 2 日。"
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
          "已读取的最新版本：6.5.1，发布于 2026 年 12 月 2 日；最后一次提交在 2026 年 12 月 22 日。"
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
            "Dictate Keyboard": "6.5.1"
          },
          {
            "项目": "发布日期",
            "Dictate Keyboard": "2026 年 12 月 2 日"
          },
          {
            "项目": "最近提交",
            "Dictate Keyboard": "2026 年 12 月 22 日"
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
            "限制": "设备端更少；准确度未测试"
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
          "**据开发者的隐私政策，你的音频去向取决于所选模式；PromptQuorum 没有检查网络流量。** 键盘会处理你输入和说出的一切，所以设置和所选服务商很重要。"
        ],
        "items": [
          "隐私政策说，默认情况下开发者不参与：用你自己的 API 密钥时，音频直接从手机发给你选的服务商；用设备端识别时，音频不会离开手机。云端模式适用服务商自己的政策。",
          "可选的 Dictate Cloud 是通过 Google Play 购买的预付费额度，会让音频和文字经过开发者运营的服务器。README 称不会存储任何内容，并在仓库里公开了服务器源码；PromptQuorum 没有审计这些代码。",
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
            "a": "README 称云端引擎支持一百多种语言。设备端模型覆盖较少，例如 Parakeet 支持 25 种欧洲语言，Dolphin 支持 40 种东方语言。PromptQuorum 没有按语言测试准确度。"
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
          "保留意见：PromptQuorum 没有测试速度、准确度和耗电；云端模式会把音频发给你选的服务商；应用需付费购买；可选的悬浮按钮依赖无障碍服务；开发者称项目由一个人维护。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/DevEmperor/DictateKeyboard) — README 和 Apache-2.0 许可。",
          "[Releases](https://github.com/DevEmperor/DictateKeyboard/releases) — 版本 6.5.1。",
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
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/dictate-keyboard-review-hero-pt.webp",
    "title": "Análise do Dictate Keyboard: teclado de voz de código aberto para Android",
    "seoTitle": "Análise do Dictate Keyboard: ditado no Android, Apache-2.0",
    "intro": "O Dictate Keyboard é um teclado de código aberto para Android que, segundo o desenvolvedor, digita o que você fala, com modelos de voz no celular ou por meio de um provedor que você escolhe. A análise cobre modos, limites de privacidade, preço e alternativas.",
    "metaDescription": "Dictate Keyboard: teclado de voz para Android sob Apache-2.0, com modelos no aparelho ou provedor próprio. Preço e limites de privacidade verificados.",
    "twitterDescription": "Análise do Dictate Keyboard: teclado de voz de código aberto para Android com modelos no aparelho ou provedor próprio. Fontes verificadas, sem teste prático.",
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
    "leadAnswerBlock": "**O Dictate Keyboard é um teclado de código aberto para Android que, segundo o desenvolvedor, converte fala em texto com modelos baixados no celular ou por meio de um provedor de nuvem ou servidor que você configura.** O código-fonte usa a licença Apache-2.0 e o app é vendido no Google Play. A análise se baseia no repositório, na política de privacidade e na página da loja, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Dictate Keyboard envia minha voz para a nuvem?",
        "answer": "Depende do modo escolhido, segundo o desenvolvedor. A política de privacidade diz que o reconhecimento no aparelho mantém o áudio no celular, que com sua própria chave de API ele vai direto ao provedor escolhido e que só o crédito opcional do Dictate Cloud o faz passar por um servidor do desenvolvedor. A PromptQuorum não inspecionou o tráfego.",
        "bullets": [
          "Código-fonte Apache-2.0; app pago no Google Play (R$ 14,99 na página do Brasil, lida em 24 de dezembro de 2026), sem assinatura segundo o site.",
          "Android 8.0 ou superior segundo o site; um app para Wear OS também é citado.",
          "Última versão lida: 6.5.1, publicada em 2 de dezembro de 2026."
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
          "Última versão lida: 6.5.1, publicada em 2 de dezembro de 2026; último commit em 22 de dezembro de 2026."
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
            "Dictate Keyboard": "6.5.1"
          },
          {
            "Atributo": "Publicada em",
            "Dictate Keyboard": "2 de dezembro de 2026"
          },
          {
            "Atributo": "Último commit",
            "Dictate Keyboard": "22 de dezembro de 2026"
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
            "Limite": "No aparelho, menos; precisão não testada"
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
          "**Segundo a política de privacidade do desenvolvedor, o destino do seu áudio depende do modo escolhido; a PromptQuorum não inspecionou o tráfego.** Um teclado lida com tudo o que você digita ou diz, então importam as configurações e o provedor escolhido."
        ],
        "items": [
          "A política de privacidade diz que, por padrão, o desenvolvedor não participa: com sua própria chave de API o áudio vai direto do celular ao provedor escolhido e, com o reconhecimento no aparelho, nunca sai do celular. Nos modos de nuvem vale a política do provedor.",
          "O Dictate Cloud, o crédito pré-pago opcional comprado pelo Google Play, faz áudio e texto passarem por um servidor operado pelo desenvolvedor. O README diz que nada é armazenado e publica o código do servidor no repositório; a PromptQuorum não auditou esse código.",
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
            "a": "O README fala em mais de cem idiomas com os motores de nuvem. Os modelos no aparelho cobrem menos, por exemplo 25 idiomas europeus no Parakeet e 40 idiomas orientais no Dolphin. A PromptQuorum não testou a precisão por idioma."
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
          "As ressalvas: a PromptQuorum não testou velocidade, precisão nem consumo de bateria, os modos de nuvem enviam áudio ao provedor escolhido, o app é pago, o botão flutuante opcional depende de um serviço de acessibilidade e o desenvolvedor diz que o projeto é mantido por uma pessoa."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/DevEmperor/DictateKeyboard) — README e licença Apache-2.0.",
          "[Releases](https://github.com/DevEmperor/DictateKeyboard/releases) — versão 6.5.1.",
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
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/dictate-keyboard-review-hero-ar.webp",
    "title": "مراجعة Dictate Keyboard: لوحة مفاتيح صوتية مفتوحة المصدر لنظام Android",
    "seoTitle": "مراجعة Dictate Keyboard: إدخال صوتي لأندرويد",
    "intro": "Dictate Keyboard لوحة مفاتيح مفتوحة المصدر لنظام Android تكتب ما تقوله، بحسب المطوّر، إما بنماذج صوتية على الهاتف أو عبر مزوّد تختاره. تغطي المراجعة أنماط التشغيل وحدود الخصوصية والسعر والبدائل.",
    "metaDescription": "Dictate Keyboard لوحة مفاتيح صوتية لأندرويد بترخيص Apache-2.0 بنماذج على الجهاز أو مزوّد خاص بك. راجعنا السعر وحدود الخصوصية والمصادر.",
    "twitterDescription": "مراجعة Dictate Keyboard: لوحة مفاتيح صوتية مفتوحة المصدر لأندرويد بنماذج على الجهاز أو مزوّد خاص بك. المصادر مراجعة ولم تُختبر عمليًا.",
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
    "leadAnswerBlock": "**Dictate Keyboard لوحة مفاتيح مفتوحة المصدر لنظام Android تحوّل الكلام إلى نص، بحسب المطوّر، بنماذج منزّلة على الهاتف أو عبر مزوّد سحابي أو خادم تُعدّه بنفسك.** الشيفرة المصدرية بترخيص Apache-2.0 والتطبيق يُباع على Google Play. تستند المراجعة إلى المستودع وسياسة الخصوصية وصفحة المتجر، لا إلى اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يرسل Dictate Keyboard صوتي إلى السحابة؟",
        "answer": "يتوقف ذلك على النمط الذي تختاره، بحسب المطوّر. تقول سياسة الخصوصية إن التعرف على الجهاز يُبقي الصوت على الهاتف، وإن مفتاح API الخاص بك يرسله مباشرة إلى المزوّد الذي تختاره، وإن رصيد Dictate Cloud الاختياري وحده يمرّره عبر خادم يشغّله المطوّر. لم تفحص PromptQuorum حركة البيانات.",
        "bullets": [
          "الشيفرة بترخيص Apache-2.0؛ تطبيق مدفوع على Google Play (‏4.49 دولار في صفحة الولايات المتحدة، اطلعنا عليها في 24 ديسمبر 2026)، وبحسب الموقع بلا اشتراك.",
          "يتطلب Android 8.0 أو أحدث بحسب الموقع؛ ويُذكر أيضًا تطبيق لـ Wear OS.",
          "آخر إصدار اطلعنا عليه: 6.5.1، نُشر في 2 ديسمبر 2026."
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
          "آخر إصدار اطلعنا عليه: 6.5.1، نُشر في 2 ديسمبر 2026؛ وآخر commit في 22 ديسمبر 2026."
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
            "Dictate Keyboard": "6.5.1"
          },
          {
            "البند": "تاريخ النشر",
            "Dictate Keyboard": "2 ديسمبر 2026"
          },
          {
            "البند": "آخر commit",
            "Dictate Keyboard": "22 ديسمبر 2026"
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
            "الحد": "أقل على الجهاز؛ الدقة لم تُختبر"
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
          "**بحسب سياسة خصوصية المطوّر، تتوقف وجهة صوتك على النمط الذي تختاره؛ ولم تفحص PromptQuorum حركة البيانات.** تتعامل لوحة المفاتيح مع كل ما تكتبه أو تقوله، لذا تهمّ الإعدادات والمزوّد الذي تختاره."
        ],
        "items": [
          "تقول سياسة الخصوصية إن المطوّر لا يشارك افتراضيًا: مع مفتاح API الخاص بك يذهب الصوت مباشرة من الهاتف إلى المزوّد الذي تختاره، ومع التعرف على الجهاز لا يغادر الهاتف أبدًا. وفي أنماط السحابة تُطبَّق سياسة المزوّد.",
          "يمرّر Dictate Cloud، وهو الرصيد المسبق الدفع الاختياري الذي يُشترى عبر Google Play، الصوت والنص عبر خادم يشغّله المطوّر. يقول README إنه لا يُخزَّن شيء وينشر شيفرة الخادم في المستودع؛ ولم تدقق PromptQuorum تلك الشيفرة.",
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
            "a": "يذكر README أكثر من مئة لغة مع المحركات السحابية. تغطي النماذج على الجهاز عددًا أقل، مثل 25 لغة أوروبية في Parakeet و40 لغة شرقية في Dolphin. لم تختبر PromptQuorum الدقة لكل لغة."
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
          "التحفظات: لم تختبر PromptQuorum السرعة أو الدقة أو استهلاك البطارية، وأنماط السحابة ترسل الصوت إلى المزوّد الذي تختاره، والتطبيق مدفوع، ويعتمد الزر العائم الاختياري على خدمة إتاحة الوصول، ويقول المطوّر إن شخصًا واحدًا يصون المشروع."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/DevEmperor/DictateKeyboard) — README وترخيص Apache-2.0.",
          "[Releases](https://github.com/DevEmperor/DictateKeyboard/releases) — الإصدار 6.5.1.",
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
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/dictate-keyboard-review-hero-ko.webp",
    "title": "Dictate Keyboard 리뷰: Android용 오픈소스 음성 키보드",
    "seoTitle": "Dictate Keyboard 리뷰: Android 음성 입력",
    "intro": "Dictate Keyboard는 개발자에 따르면 휴대폰의 음성 모델 또는 사용자가 고른 제공업체로 말한 내용을 입력해 주는 Android용 오픈소스 키보드입니다. 이 리뷰는 사용 모드, 개인정보 한계, 가격, 대안을 다룹니다.",
    "metaDescription": "Dictate Keyboard는 Apache-2.0 Android 음성 키보드로, 기기 내 모델이나 직접 고른 제공업체를 쓸 수 있습니다. 가격과 개인정보 한계 확인.",
    "twitterDescription": "Dictate Keyboard 리뷰: 기기 내 음성 모델 또는 직접 고른 제공업체를 쓰는 Android 오픈소스 음성 키보드. 출처 확인, 직접 테스트 안 함.",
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
    "leadAnswerBlock": "**Dictate Keyboard는 개발자에 따르면 휴대폰에 내려받은 모델, 또는 사용자가 설정한 클라우드 제공업체나 서버로 음성을 텍스트로 바꾸는 Android용 오픈소스 키보드입니다.** 소스 코드는 Apache-2.0 라이선스이며 앱은 Google Play에서 판매됩니다. 이 리뷰는 저장소, 개인정보 처리방침, 스토어 페이지를 바탕으로 했으며 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Dictate Keyboard는 내 음성을 클라우드로 보내나요?",
        "answer": "개발자에 따르면 선택한 모드에 따라 다릅니다. 개인정보 처리방침은 기기 내 인식은 오디오를 휴대폰에 두고, 자신의 API 키를 쓰면 고른 제공업체로 바로 가며, 선택 사항인 Dictate Cloud 크레딧만 개발자가 운영하는 서버를 거친다고 설명합니다. PromptQuorum은 트래픽을 검사하지 않았습니다.",
        "bullets": [
          "소스는 Apache-2.0, Google Play 유료 앱(한국 페이지 ₩7,500, 2026년 12월 24일 확인), 웹사이트에 따르면 구독 없음.",
          "웹사이트에 따르면 Android 8.0 이상이며 Wear OS 앱도 소개됩니다.",
          "확인한 최신 릴리스: 6.5.1, 2026년 12월 2일 공개."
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
          "확인한 최신 릴리스: 6.5.1(2026년 12월 2일 공개), 마지막 커밋은 2026년 12월 22일."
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
            "Dictate Keyboard": "6.5.1"
          },
          {
            "항목": "공개일",
            "Dictate Keyboard": "2026년 12월 2일"
          },
          {
            "항목": "마지막 커밋",
            "Dictate Keyboard": "2026년 12월 22일"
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
            "한계": "기기 내는 더 적음, 정확도 미검증"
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
          "**개발자의 개인정보 처리방침에 따르면 오디오가 가는 곳은 선택한 모드에 따라 달라집니다. PromptQuorum은 트래픽을 검사하지 않았습니다.** 키보드는 입력하거나 말하는 모든 것을 다루므로 설정과 고른 제공업체가 중요합니다."
        ],
        "items": [
          "개인정보 처리방침은 기본적으로 개발자가 관여하지 않는다고 설명합니다. 같은 방침에 따르면 자신의 API 키를 쓰면 오디오가 휴대폰에서 고른 제공업체로 바로 가고, 기기 내 인식은 휴대폰 밖으로 나가지 않습니다. 클라우드 모드에는 제공업체 자체의 정책이 적용됩니다.",
          "선택 사항인 Dictate Cloud는 Google Play에서 구매하는 선불 크레딧으로, 오디오와 텍스트가 개발자가 운영하는 서버를 거칩니다. README는 아무것도 저장하지 않는다고 밝히고 서버 소스를 저장소에 공개합니다. PromptQuorum은 그 코드를 감사하지 않았습니다.",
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
            "a": "README는 클라우드 엔진으로 100개 이상의 언어를 지원한다고 합니다. 기기 내 모델은 더 적어서, 예를 들어 Parakeet은 유럽 25개 언어, Dolphin은 40개 동양 언어를 다룹니다. PromptQuorum은 언어별 정확도를 테스트하지 않았습니다."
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
          "유보할 점: PromptQuorum은 속도, 정확도, 배터리 소모를 테스트하지 않았고, 클라우드 모드는 고른 제공업체로 오디오를 보내며, 앱은 유료이고, 선택 사항인 플로팅 버튼은 접근성 서비스에 의존하며, 개발자는 프로젝트를 한 사람이 유지 관리한다고 밝힙니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/DevEmperor/DictateKeyboard) — README와 Apache-2.0 라이선스.",
          "[Releases](https://github.com/DevEmperor/DictateKeyboard/releases) — 버전 6.5.1.",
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
  },
}
