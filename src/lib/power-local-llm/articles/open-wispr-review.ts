// open-wispr Review: free MIT-licensed push-to-talk dictation for Mac (Apple Silicon), whisper.cpp
// Slug: open-wispr-review
// Facts read 2026-12-24 from the GitHub repository human37/open-wispr (README, MODELS.md, LICENSE, llms.txt, scripts/install.sh, Formula, GitHub API, release v0.49.0) and open-wispr.com
// (home, FAQ, JSON-LD). The project has no privacy policy or terms page. Not hands-on tested, no network capture.
// Stale-project warning is OFF (release 0.49.0 on 2026-11-22, last push 2026-11-22; 32 days before 2026-12-24).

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
    "heroImage": "/images/open-wispr-review-hero-en.webp",
    "title": "open-wispr Review: Free Mac Dictation, No Account",
    "seoTitle": "open-wispr Review: Free Mac Dictation, No Account",
    "intro": "open-wispr is an open-source dictation app for Macs with Apple Silicon. According to the maker, it is free and a Whisper speech model runs on the Mac: you hold a key, speak and release it, and the text appears at the cursor. This review covers features, privacy limits and alternatives.",
    "metaDescription": "open-wispr review: free Mac dictation with no account or subscription, on your Mac per the maker. Setup, models, common mistakes and alternatives.",
    "twitterDescription": "open-wispr review: free Mac dictation with no account or subscription, on your Mac per the maker. Setup, models, common mistakes and alternatives.",
    "audience": "Mac users with Apple Silicon who want to dictate into any app with an open-source tool that the maker calls free, and who want to know what the maker says stays on the Mac and which steps use the network.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "open-wispr review",
    "targetKeywords": [
      "open-wispr review",
      "free dictation app mac",
      "open source whisper dictation mac",
      "push to talk dictation macos",
      "wispr flow alternative"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**open-wispr is free Mac dictation with no account and no subscription: according to the maker it transcribes on your Mac, keeps no recordings by default and has no telemetry.** You hold a key, speak and release it, and the text appears at the cursor. It uses the Whisper speech model through whisper.cpp, needs macOS 13 or later on Apple Silicon, and the source is MIT-licensed.",
    "quickAnswerTop": {
      "en": {
        "question": "Does open-wispr send my voice to the cloud?",
        "answer": "Not according to the maker. The README says everything runs on the device and no audio or text leaves the machine, and the website FAQ says there are no network requests during transcription. The README names two exceptions: the Whisper model download on first run and the voice-activity model if you enable it.",
        "bullets": [
          "No account and no subscription: free and MIT-licensed, according to the repository and the website.",
          "Mac only: macOS 13 or later on Apple Silicon, according to the website.",
          "Latest release read: 0.49.0, published on 22 November 2026."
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
        "label": "Get open-wispr",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What open-wispr Does",
        "anchor": "what-is-open-wispr"
      },
      {
        "label": "How to Set Up open-wispr",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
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
            "text": "open-wispr is an open-source Mac dictation app that, according to the maker, is free and transcribes on the Mac with a Whisper model."
          },
          {
            "type": "plain-terms",
            "text": "You hold a hotkey, speak and release it, and the text is typed at the cursor in the active app. It is installed with a Homebrew-based command and configured in a JSON file."
          }
        ],
        "items": [
          "Models: Whisper from tiny to large-v3 through whisper.cpp, 75 MB to 3 GB; English-only .en models or multilingual ones.",
          "Hotkey: the Globe key by default or another key, as hold-to-talk or press-to-toggle.",
          "Privacy: the maker says no audio or text leaves the Mac; the model download and the install use the network.",
          "Needs macOS 13 or later and, according to the website, an Apple Silicon Mac; Intel Macs are not supported.",
          "Latest release read: 0.49.0, published on 22 November 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the repository and the website; PromptQuorum has not hands-on tested open-wispr and has not inspected its network traffic."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get open-wispr",
        "content": [
          "**Install open-wispr with the command in the README, which uses Homebrew.** According to the README, the script installs the app, walks you through the permissions, downloads the Whisper model and starts the service."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[open-wispr.com](https://open-wispr.com)"
          },
          {
            "Item": "Source code",
            "Link": "[open-wispr on GitHub](https://github.com/human37/open-wispr)"
          },
          {
            "Item": "Releases",
            "Link": "[open-wispr releases](https://github.com/human37/open-wispr/releases)"
          },
          {
            "Item": "Install guide",
            "Link": "[Installation guide](https://github.com/human37/open-wispr/blob/main/docs/install-guide.md)"
          },
          {
            "Item": "Model list",
            "Link": "[Model list](https://github.com/human37/open-wispr/blob/main/MODELS.md)"
          },
          {
            "Item": "Privacy statement",
            "Link": "[README, Privacy section](https://github.com/human37/open-wispr#privacy)"
          }
        ],
        "note": "The install command downloads and runs a shell script from the repository, so read it first if you are unsure. The release page lists a Homebrew package for Apple Silicon and no disk image. The README says Homebrew 6 or later may ask you to trust the package."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "open-wispr"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "open-wispr": "0.49.0"
          },
          {
            "Attribute": "Released",
            "open-wispr": "22 November 2026"
          },
          {
            "Attribute": "Last commit",
            "open-wispr": "22 November 2026"
          },
          {
            "Attribute": "Licence",
            "open-wispr": "MIT"
          },
          {
            "Attribute": "Platform",
            "open-wispr": "macOS 13+, Apple Silicon"
          },
          {
            "Attribute": "Processing",
            "open-wispr": "On the Mac, per the maker"
          },
          {
            "Attribute": "Price",
            "open-wispr": "Free, per the maker"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-open-wispr",
        "title": "What open-wispr Does",
        "content": [
          "**open-wispr is a push-to-talk dictation tool: you hold a key, speak, release it, and the text is typed at the cursor in the active app.** If no text field is focused, the README says the text is copied to the clipboard, and Copy Last Dictation in the menu bar copies it again.",
          "The default hotkey is the Globe key; the README lists Right Option and F5 as examples and allows other keys, key combinations and several hotkeys. Toggle mode starts and stops recording with one press. Other options are spoken punctuation, a Whisper prompt, a custom dictionary, optional voice-activity detection and sound feedback.",
          "A menu bar icon shows the state, such as idle, recording, transcribing or downloading a model. Settings live in a JSON file in your home folder, and the website says configuration is done in the terminal. With maxRecordings set above zero, the app keeps recent recordings so you can re-transcribe them."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up open-wispr",
        "content": [
          "**These steps follow the [installation guide](https://github.com/human37/open-wispr/blob/main/docs/install-guide.md).**"
        ],
        "numberedItems": [
          "Read the install script first if you are unsure, then run `curl -fsSL https://raw.githubusercontent.com/human37/open-wispr/main/scripts/install.sh | bash` in the terminal. It installs through Homebrew.",
          "Allow Microphone access when macOS asks.",
          "Turn on OpenWispr under System Settings → Privacy & Security → Accessibility, so the app can detect your hotkey.",
          "Wait for the default model (about 142 MB) to download once.",
          "If the Globe key opens the emoji picker, set System Settings → Keyboard → “Press 🌐 key to” to “Do Nothing”.",
          "Hold the Globe key, speak and release it. To change settings, edit `~/.config/open-wispr/config.json` and run `brew services restart open-wispr`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "**Mac:** Apple Silicon (M1 or later) with macOS 13 or later.",
          "**Disk space for models:** 142 MB for the default base.en; the range is 75 MB to 3 GB per model.",
          "**Smaller files:** quantized variants such as base.en-q5_1 (57 MB) or large-v3-turbo-q5_0 (547 MB).",
          "**Largest model:** for large-v3 the project recommends an M1 Pro or better.",
          "**Voice Processing:** this optional echo and noise setting needs macOS 14 or later."
        ],
        "note": "Sources: [README](https://github.com/human37/open-wispr#readme) and [model list](https://github.com/human37/open-wispr/blob/main/MODELS.md)."
      },
      "details": {
        "id": "model-and-limits",
        "title": "Models and Limits",
        "content": [
          "**open-wispr runs Whisper models through whisper.cpp and downloads the model you choose.** The default is base.en (142 MB); the README lists models from 75 MB to 3 GB and quantized variants that use roughly a third to half of the disk and memory."
        ],
        "columns": [
          "Item",
          "What the project says",
          "Limit"
        ],
        "rows": [
          {
            "Item": "Models",
            "What the project says": "tiny.en to large-v3; default base.en",
            "Limit": "About 75 MB to 3 GB per model"
          },
          {
            "Item": "Languages",
            "What the project says": "99 with multilingual models",
            "Limit": ".en models are English only"
          },
          {
            "Item": "Hardware",
            "What the project says": "Apple Silicon (M1+) with Metal",
            "Limit": "No RAM figure; no Intel Macs"
          },
          {
            "Item": "Devices",
            "What the project says": "macOS 13 or later",
            "Limit": "No Windows, Linux or mobile app"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Dictate in another language:** set `\"modelSize\": \"base\"` and `\"language\": \"it\"` (or your language code) in `~/.config/open-wispr/config.json`, then restart.",
          "**Press once instead of holding:** set `\"toggleMode\": true`.",
          "**Say your punctuation:** with `\"spokenPunctuation\": true`, say “comma” or “period”.",
          "**Get an old dictation back:** set `\"maxRecordings\"` between 1 and 100, then use Recent Recordings in the menu bar."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**According to the maker, open-wispr transcribes on the Mac and sends no audio or text out; the install and the model downloads use the network.** The points below come from the README and the website."
        ],
        "items": [
          "The README says audio is recorded to a temporary file, transcribed by whisper.cpp on your CPU or GPU, and the file is deleted afterwards.",
          "The README says the only network requests are the Whisper model download on first run and the voice-activity model if you enable it. The install command and Homebrew also use the network.",
          "By default nothing is stored, according to the README; with maxRecordings set from 1 to 100, it keeps that many recordings as .wav files on your Mac.",
          "The website says there are no accounts and no telemetry. The project has no privacy policy or terms page of its own, so these statements come from the README and the website FAQ.",
          "A dictation tool handles everything you say while the key is held and types into the app you are using; the README says it needs Microphone and Accessibility permission. If other people are speaking, check consent and local rules first; this is not legal advice."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Using an `.en` model for another language.** Those models are English only; pick the multilingual one.",
          "**Accessibility shows ON but the hotkey does nothing after a reinstall.** Turn the switch off and on again.",
          "**Choosing Caps Lock as the hotkey.** It cannot be used for hold-to-talk.",
          "**Breaking the config file.** With invalid JSON or unsupported values the app warns and runs on defaults; fix the file and restart.",
          "**Dictating through AirPods.** macOS may switch them to lower-quality headset audio; another microphone avoids that."
        ],
        "note": "Sources: [installation guide](https://github.com/human37/open-wispr/blob/main/docs/install-guide.md) and [README](https://github.com/human37/open-wispr#readme)."
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "open-wispr vs. Alternatives",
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
            "Tool": "open-wispr",
            "Pick it when": "You want an open-source Mac tool, free per the maker, that you set up in the terminal",
            "Price": "Free, per the maker"
          },
          {
            "Tool": "[Handy](/power-local-llm/handy-review)",
            "Pick it when": "You also use Windows or Linux and want free dictation",
            "Price": "Free"
          },
          {
            "Tool": "[FluidVoice](/power-local-llm/fluidvoice-review)",
            "Pick it when": "You use only a Mac and want another free dictation app",
            "Price": "Free"
          },
          {
            "Tool": "[VoiceInk](/power-local-llm/voiceink-review)",
            "Pick it when": "You use a Mac and accept a one-time price",
            "Price": "One-time"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is open-wispr free?",
            "a": "Yes, according to the repository and the website: the source is MIT-licensed and the website says there are no subscriptions, usage limits or premium tier. An optional tip link is offered."
          },
          {
            "q": "Does open-wispr work offline?",
            "a": "According to the maker, transcription makes no network requests; the README lists only the model downloads. Installing, updating through Homebrew and downloading a model need the network."
          },
          {
            "q": "Which languages does open-wispr support?",
            "a": "The README says 99 languages through the multilingual Whisper models. Models ending in .en are English only; for another language you pick a multilingual model and set the language field to an ISO 639-1 code such as de or fr, or to auto."
          },
          {
            "q": "Does open-wispr run on Intel Macs?",
            "a": "The website FAQ says no: it lists Apple Silicon (M1 or later) with macOS 13 or later and says Intel Macs are not supported. The llms.txt file in the repository still mentions Intel, so trust the FAQ and the README."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "open-wispr suits Mac users with Apple Silicon who want an open-source push-to-talk dictation tool that, according to the maker, is free and transcribes on the Mac, and who are comfortable with a terminal install and a JSON settings file.",
          "The reservations: there is no Windows, Linux or mobile version, the install runs a shell script from the web, and the project is run by an individual developer, and PromptQuorum found no privacy policy, terms or company named."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/human37/open-wispr) — README, licence and install script.",
          "[Releases](https://github.com/human37/open-wispr/releases) — version 0.49.0.",
          "[Model list](https://github.com/human37/open-wispr/blob/main/MODELS.md) — models, sizes and languages.",
          "[Installation guide](https://github.com/human37/open-wispr/blob/main/docs/install-guide.md) — permissions and setup.",
          "[Website](https://open-wispr.com) — features, FAQ and privacy statements."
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
    "originalSource": "https://open-wispr.com",
    "nugget": {
      "angle": "free Mac dictation with no account or subscription",
      "fact": "Per the maker, open-wispr is free and MIT-licensed with no accounts, subscriptions or telemetry, transcribes on the Mac and stores no recordings by default.",
      "sourceUrl": "https://open-wispr.com",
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
    "heroImage": "/images/open-wispr-review-hero-de.webp",
    "title": "open-wispr Rezension: Mac-Diktat gratis, ohne Konto",
    "seoTitle": "open-wispr Rezension: Mac-Diktat gratis, ohne Konto",
    "intro": "open-wispr ist eine Open-Source-Diktier-App für Macs mit Apple Silicon. Laut Hersteller ist sie kostenlos und ein Whisper-Sprachmodell läuft auf dem Mac: Sie halten eine Taste gedrückt, sprechen und lassen los, und der Text erscheint am Cursor. Diese Rezension behandelt Funktionen, Datenschutzgrenzen und Alternativen.",
    "metaDescription": "open-wispr Rezension: kostenloses Mac-Diktat ohne Konto und Abo, laut Hersteller direkt auf dem Mac. Einrichtung, Modelle, häufige Fehler, Alternativen.",
    "twitterDescription": "open-wispr Rezension: kostenloses Mac-Diktat ohne Konto und Abo, laut Hersteller direkt auf dem Mac. Einrichtung, Modelle, häufige Fehler, Alternativen.",
    "audience": "Mac-Nutzer mit Apple Silicon, die mit einem Open-Source-Werkzeug, das der Hersteller als kostenlos bezeichnet, in jede App diktieren möchten und wissen wollen, was laut Hersteller auf dem Mac bleibt und welche Schritte das Netz nutzen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "open-wispr review",
    "targetKeywords": [
      "open-wispr test",
      "kostenlose diktier app mac",
      "open source whisper diktat mac",
      "push to talk diktat macos",
      "wispr flow alternative"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**open-wispr ist kostenloses Mac-Diktat ohne Konto und ohne Abo: Laut Hersteller transkribiert die App auf Ihrem Mac, speichert standardmäßig keine Aufnahmen und hat keine Telemetrie.** Sie halten eine Taste gedrückt, sprechen und lassen los, und der Text erscheint am Cursor. Die App nutzt das Sprachmodell Whisper über whisper.cpp, braucht macOS 13 oder neuer auf Apple Silicon, und der Quellcode steht unter der MIT-Lizenz.",
    "quickAnswerTop": {
      "de": {
        "question": "Sendet open-wispr meine Stimme in die Cloud?",
        "answer": "Laut Hersteller nicht. Die README sagt, alles laufe auf dem Gerät und weder Audio noch Text verließen den Rechner, und die FAQ der Website nennt keine Netzwerkanfragen während der Transkription. Die README nennt zwei Ausnahmen: den Download des Whisper-Modells beim ersten Start und das Modell zur Spracherkennung von Sprechpausen, falls Sie es aktivieren.",
        "bullets": [
          "Kein Konto und kein Abo: kostenlos und unter MIT-Lizenz, laut Repository und Website.",
          "Nur Mac: macOS 13 oder neuer auf Apple Silicon, laut Website.",
          "Gelesene aktuelle Version: 0.49.0, veröffentlicht am 22. November 2026."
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
        "label": "open-wispr holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was open-wispr kann",
        "anchor": "what-is-open-wispr"
      },
      {
        "label": "open-wispr einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "open-wispr ist eine Open-Source-Diktier-App für den Mac, die laut Hersteller kostenlos ist und mit einem Whisper-Modell auf dem Mac transkribiert."
          },
          {
            "type": "plain-terms",
            "text": "Sie halten eine Tastenkombination gedrückt, sprechen und lassen los, und der Text wird am Cursor in der aktiven App eingetippt. Installiert wird mit einem Homebrew-Befehl, eingestellt in einer JSON-Datei."
          }
        ],
        "items": [
          "Modelle: Whisper von tiny bis large-v3 über whisper.cpp, 75 MB bis 3 GB; rein englische .en-Modelle oder mehrsprachige.",
          "Taste: standardmäßig die Globe-Taste oder eine andere Taste, halten zum Sprechen oder einmal drücken zum Umschalten.",
          "Datenschutz: Laut Hersteller verlassen weder Audio noch Text den Mac; Modell-Download und Installation nutzen das Netz.",
          "Braucht macOS 13 oder neuer und laut Website einen Mac mit Apple Silicon; Intel-Macs werden nicht unterstützt.",
          "Gelesene aktuelle Version: 0.49.0, veröffentlicht am 22. November 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension beruht auf Repository und Website; PromptQuorum hat open-wispr nicht praktisch getestet und den Netzwerkverkehr nicht geprüft."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "open-wispr holen",
        "content": [
          "**Installieren Sie open-wispr mit dem Befehl aus der README, der Homebrew nutzt.** Laut README installiert das Skript die App, führt durch die Berechtigungen, lädt das Whisper-Modell herunter und startet den Dienst."
        ],
        "columns": [
          "Eintrag",
          "Link"
        ],
        "rows": [
          {
            "Eintrag": "Website",
            "Link": "[open-wispr.com](https://open-wispr.com)"
          },
          {
            "Eintrag": "Quellcode",
            "Link": "[open-wispr auf GitHub](https://github.com/human37/open-wispr)"
          },
          {
            "Eintrag": "Versionen",
            "Link": "[open-wispr Releases](https://github.com/human37/open-wispr/releases)"
          },
          {
            "Eintrag": "Installationsanleitung",
            "Link": "[Installationsanleitung](https://github.com/human37/open-wispr/blob/main/docs/install-guide.md)"
          },
          {
            "Eintrag": "Modellliste",
            "Link": "[Modellliste](https://github.com/human37/open-wispr/blob/main/MODELS.md)"
          },
          {
            "Eintrag": "Datenschutzaussage",
            "Link": "[README, Abschnitt Privacy](https://github.com/human37/open-wispr#privacy)"
          }
        ],
        "note": "Der Installationsbefehl lädt ein Shell-Skript aus dem Repository und führt es aus; lesen Sie es vorher, wenn Sie unsicher sind. Die Release-Seite listet ein Homebrew-Paket für Apple Silicon und kein Disk-Image. Laut README fragt Homebrew ab Version 6 eventuell, ob Sie dem Paket vertrauen."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "open-wispr"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "open-wispr": "0.49.0"
          },
          {
            "Merkmal": "Veröffentlicht",
            "open-wispr": "22. November 2026"
          },
          {
            "Merkmal": "Letzter Commit",
            "open-wispr": "22. November 2026"
          },
          {
            "Merkmal": "Lizenz",
            "open-wispr": "MIT"
          },
          {
            "Merkmal": "Plattform",
            "open-wispr": "macOS 13+, Apple Silicon"
          },
          {
            "Merkmal": "Verarbeitung",
            "open-wispr": "Auf dem Mac, laut Hersteller"
          },
          {
            "Merkmal": "Preis",
            "open-wispr": "Kostenlos, laut Hersteller"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-open-wispr",
        "title": "Was open-wispr kann",
        "content": [
          "**open-wispr ist ein Push-to-talk-Diktierwerkzeug: Sie halten eine Taste gedrückt, sprechen, lassen los, und der Text wird am Cursor in der aktiven App eingetippt.** Ist kein Textfeld aktiv, kopiert die App den Text laut README in die Zwischenablage; „Copy Last Dictation“ in der Menüleiste kopiert ihn erneut.",
          "Standardmäßig gilt die Globe-Taste; die README nennt Rechte Option und F5 als Beispiele und erlaubt weitere Tasten, Tastenkombinationen und mehrere Hotkeys. Im Umschaltmodus starten und stoppen Sie die Aufnahme mit je einem Tastendruck. Weitere Optionen sind gesprochene Satzzeichen, ein Whisper-Prompt, ein eigenes Wörterbuch, optionale Sprachaktivitätserkennung und Tonsignale.",
          "Ein Symbol in der Menüleiste zeigt den Zustand, etwa Leerlauf, Aufnahme, Transkription oder Modell-Download. Die Einstellungen stehen in einer JSON-Datei im Home-Ordner; laut Website erfolgt die Konfiguration im Terminal. Steht maxRecordings über null, behält die App aktuelle Aufnahmen, damit Sie sie erneut transkribieren können."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "open-wispr einrichten",
        "content": [
          "**Die Schritte folgen der [Installationsanleitung](https://github.com/human37/open-wispr/blob/main/docs/install-guide.md).**"
        ],
        "numberedItems": [
          "Wenn Sie unsicher sind, lesen Sie zuerst das Installationsskript, und führen Sie dann `curl -fsSL https://raw.githubusercontent.com/human37/open-wispr/main/scripts/install.sh | bash` im Terminal aus. Die Installation läuft über Homebrew.",
          "Den Mikrofonzugriff erlauben, wenn macOS fragt.",
          "OpenWispr unter Systemeinstellungen → Datenschutz & Sicherheit → Bedienungshilfen aktivieren, damit die App Ihre Tastenbelegung erkennt.",
          "Warten, bis das Standardmodell (etwa 142 MB) einmalig geladen ist.",
          "Öffnet die Globe-Taste die Emoji-Auswahl, unter Systemeinstellungen → Tastatur die Aktion der 🌐-Taste auf „Nichts tun“ stellen.",
          "Globe-Taste halten, sprechen, loslassen. Einstellungen in `~/.config/open-wispr/config.json` ändern und `brew services restart open-wispr` ausführen."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "items": [
          "**Mac:** Apple Silicon (M1 oder neuer) mit macOS 13 oder neuer.",
          "**Platz für Modelle:** 142 MB für das Standardmodell base.en; die Spanne reicht von 75 MB bis 3 GB je Modell.",
          "**Kleinere Dateien:** quantisierte Varianten wie base.en-q5_1 (57 MB) oder large-v3-turbo-q5_0 (547 MB).",
          "**Größtes Modell:** Für large-v3 empfiehlt das Projekt mindestens einen M1 Pro.",
          "**Voice Processing:** Diese optionale Echo- und Geräuschbearbeitung braucht macOS 14 oder neuer."
        ],
        "note": "Quellen: [README](https://github.com/human37/open-wispr#readme) und [Modellliste](https://github.com/human37/open-wispr/blob/main/MODELS.md)."
      },
      "details": {
        "id": "model-and-limits",
        "title": "Modelle und Grenzen",
        "content": [
          "**open-wispr führt Whisper-Modelle über whisper.cpp aus und lädt das gewählte Modell herunter.** Standard ist base.en (142 MB); die README listet Modelle von 75 MB bis 3 GB sowie quantisierte Varianten, die etwa ein Drittel bis die Hälfte an Speicher und Arbeitsspeicher brauchen."
        ],
        "columns": [
          "Eintrag",
          "Aussage des Projekts",
          "Grenze"
        ],
        "rows": [
          {
            "Eintrag": "Modelle",
            "Aussage des Projekts": "tiny.en bis large-v3; Standard base.en",
            "Grenze": "Etwa 75 MB bis 3 GB pro Modell"
          },
          {
            "Eintrag": "Sprachen",
            "Aussage des Projekts": "99 mit mehrsprachigen Modellen",
            "Grenze": ".en-Modelle nur Englisch"
          },
          {
            "Eintrag": "Hardware",
            "Aussage des Projekts": "Apple Silicon (M1+) mit Metal",
            "Grenze": "Keine RAM-Angabe; keine Intel-Macs"
          },
          {
            "Eintrag": "Geräte",
            "Aussage des Projekts": "macOS 13 oder neuer",
            "Grenze": "Kein Windows, Linux oder Mobil-App"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**In einer anderen Sprache diktieren:** in `~/.config/open-wispr/config.json` `\"modelSize\": \"base\"` und `\"language\": \"de\"` (oder Ihren Sprachcode) setzen und neu starten.",
          "**Einmal drücken statt halten:** `\"toggleMode\": true` setzen.",
          "**Satzzeichen ansagen:** mit `\"spokenPunctuation\": true` „comma“ oder „period“ sagen.",
          "**Ein altes Diktat zurückholen:** `\"maxRecordings\"` auf 1 bis 100 setzen und dann „Recent Recordings“ in der Menüleiste nutzen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Hersteller transkribiert open-wispr auf dem Mac und sendet weder Audio noch Text hinaus; Installation und Modell-Downloads nutzen das Netz.** Die Punkte stammen aus README und Website."
        ],
        "items": [
          "Die README sagt, Audio werde in eine temporäre Datei aufgenommen, von whisper.cpp auf CPU oder GPU transkribiert und die Datei danach gelöscht.",
          "Die README nennt als einzige Netzwerkanfragen den Download des Whisper-Modells beim ersten Start und des Sprachaktivitätsmodells, wenn Sie es aktivieren. Installationsbefehl und Homebrew nutzen ebenfalls das Netz.",
          "Standardmäßig wird laut README nichts gespeichert; mit maxRecordings von 1 bis 100 behält die App so viele Aufnahmen als .wav-Dateien auf Ihrem Mac.",
          "Die Website sagt, es gebe keine Konten und keine Telemetrie. Das Projekt hat keine eigene Datenschutzerklärung und keine Nutzungsbedingungen; diese Aussagen stammen aus README und Website-FAQ.",
          "Ein Diktierwerkzeug verarbeitet alles, was Sie bei gedrückter Taste sagen, und tippt in die genutzte App; laut README braucht es die Berechtigungen Mikrofon und Bedienungshilfen. Sprechen andere Personen mit, klären Sie vorher Einwilligung und örtliche Regeln; das ist keine Rechtsberatung."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Ein `.en`-Modell für eine andere Sprache verwenden.** Diese Modelle können nur Englisch; wählen Sie das mehrsprachige.",
          "**Bedienungshilfen stehen nach einer Neuinstallation auf Ein, aber die Taste reagiert nicht.** Den Schalter aus- und wieder einschalten.",
          "**Die Feststelltaste als Auslöser wählen.** Sie eignet sich nicht zum Halten-und-Sprechen.",
          "**Die Konfigurationsdatei beschädigen.** Bei ungültigem JSON oder nicht unterstützten Werten warnt die App und läuft mit Standardwerten; Datei korrigieren und neu starten.",
          "**Über AirPods diktieren.** macOS schaltet sie unter Umständen auf Headset-Ton in niedrigerer Qualität; ein anderes Mikrofon vermeidet das."
        ],
        "note": "Quellen: [Installationsanleitung](https://github.com/human37/open-wispr/blob/main/docs/install-guide.md) und [README](https://github.com/human37/open-wispr#readme)."
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "open-wispr im Vergleich",
        "content": [
          "Diese Diktier-Tools stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen Sie es, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "open-wispr",
            "Wählen Sie es, wenn": "Sie ein Open-Source-Mac-Tool wollen, laut Hersteller kostenlos, das Sie im Terminal einrichten",
            "Preis": "Kostenlos, laut Hersteller"
          },
          {
            "Tool": "[Handy](/de/power-local-llm/handy-review)",
            "Wählen Sie es, wenn": "Sie auch Windows oder Linux nutzen und kostenloses Diktat wollen",
            "Preis": "Kostenlos"
          },
          {
            "Tool": "[FluidVoice](/de/power-local-llm/fluidvoice-review)",
            "Wählen Sie es, wenn": "Sie nur einen Mac nutzen und eine weitere kostenlose Diktier-App wollen",
            "Preis": "Kostenlos"
          },
          {
            "Tool": "[VoiceInk](/de/power-local-llm/voiceink-review)",
            "Wählen Sie es, wenn": "Sie einen Mac nutzen und einen Einmalpreis akzeptieren",
            "Preis": "Einmalig"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist open-wispr kostenlos?",
            "a": "Ja, laut Repository und Website: Der Quellcode steht unter MIT-Lizenz, und die Website nennt keine Abos, Nutzungslimits oder Premium-Stufe. Ein freiwilliger Trinkgeld-Link wird angeboten."
          },
          {
            "q": "Funktioniert open-wispr offline?",
            "a": "Laut Hersteller macht die Transkription keine Netzwerkanfragen; die README nennt nur die Modell-Downloads. Installation, Updates über Homebrew und Modell-Downloads brauchen das Netz."
          },
          {
            "q": "Welche Sprachen unterstützt open-wispr?",
            "a": "Die README nennt 99 Sprachen über die mehrsprachigen Whisper-Modelle. Modelle mit der Endung .en sind nur Englisch; für andere Sprachen wählen Sie ein mehrsprachiges Modell und setzen das Feld language auf einen ISO-639-1-Code wie de oder fr oder auf auto."
          },
          {
            "q": "Läuft open-wispr auf Intel-Macs?",
            "a": "Die FAQ der Website sagt nein: Sie nennt Apple Silicon (M1 oder neuer) mit macOS 13 oder neuer und sagt, Intel-Macs würden nicht unterstützt. Die Datei llms.txt im Repository erwähnt Intel noch, verlassen Sie sich also auf FAQ und README."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "open-wispr passt zu Mac-Nutzern mit Apple Silicon, die ein Open-Source-Push-to-talk-Diktierwerkzeug wollen, das laut Hersteller kostenlos ist und auf dem Mac transkribiert, und die mit einer Terminal-Installation und einer JSON-Einstellungsdatei zurechtkommen.",
          "Die Vorbehalte: Es gibt keine Version für Windows, Linux oder Mobilgeräte, die Installation führt ein Shell-Skript aus dem Web aus, und das Projekt wird von einem einzelnen Entwickler betrieben; PromptQuorum fand weder Datenschutzerklärung noch Nutzungsbedingungen noch ein genanntes Unternehmen."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/human37/open-wispr) — README, Lizenz und Installationsskript.",
          "[Releases](https://github.com/human37/open-wispr/releases) — Version 0.49.0.",
          "[Modellliste](https://github.com/human37/open-wispr/blob/main/MODELS.md) — Modelle, Größen und Sprachen.",
          "[Installationsanleitung](https://github.com/human37/open-wispr/blob/main/docs/install-guide.md) — Berechtigungen und Einrichtung.",
          "[Website](https://open-wispr.com) — Funktionen, FAQ und Datenschutzaussagen."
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
    "heroImage": "/images/open-wispr-review-hero-es.webp",
    "title": "open-wispr reseña: dictado gratis en Mac sin cuenta",
    "seoTitle": "open-wispr reseña: dictado gratis en Mac sin cuenta",
    "intro": "open-wispr es una app de dictado de código abierto para Mac con Apple Silicon. Según el desarrollador, es gratuita y un modelo de voz Whisper se ejecuta en el Mac: mantienes pulsada una tecla, hablas y la sueltas, y el texto aparece en el cursor. Esta reseña cubre funciones, límites de privacidad y alternativas.",
    "metaDescription": "open-wispr, reseña: dictado gratis en Mac sin cuenta ni suscripción, en tu Mac según el desarrollador. Instalación, modelos, errores y alternativas.",
    "twitterDescription": "open-wispr, reseña: dictado gratis en Mac sin cuenta ni suscripción, en tu Mac según el desarrollador. Instalación, modelos, errores y alternativas.",
    "audience": "Usuarios de Mac con Apple Silicon que quieren dictar en cualquier app con una herramienta de código abierto que el desarrollador califica de gratuita, y saber qué se queda en el Mac según el desarrollador y qué pasos usan la red.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "open-wispr review",
    "targetKeywords": [
      "reseña open-wispr",
      "app de dictado gratis mac",
      "dictado whisper código abierto mac",
      "dictado pulsar para hablar macos",
      "alternativa a wispr flow"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**open-wispr es dictado gratuito para Mac sin cuenta y sin suscripción: según el desarrollador, transcribe en tu Mac, no guarda grabaciones por defecto y no tiene telemetría.** Mantienes pulsada una tecla, hablas y la sueltas, y el texto aparece en el cursor. Usa el modelo de voz Whisper mediante whisper.cpp, requiere macOS 13 o posterior en Apple Silicon y su código tiene licencia MIT.",
    "quickAnswerTop": {
      "es": {
        "question": "¿open-wispr envía mi voz a la nube?",
        "answer": "Según el desarrollador, no. El README dice que todo se ejecuta en el dispositivo y que ningún audio ni texto sale del equipo, y las preguntas frecuentes del sitio no mencionan peticiones de red durante la transcripción. El README señala dos excepciones: la descarga del modelo Whisper en el primer uso y el modelo de detección de voz si lo activas.",
        "bullets": [
          "Sin cuenta y sin suscripción: gratis y con licencia MIT, según el repositorio y el sitio web.",
          "Solo Mac: macOS 13 o posterior en Apple Silicon, según el sitio web.",
          "Última versión leída: 0.49.0, publicada el 22 de noviembre de 2026."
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
        "label": "Conseguir open-wispr",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace open-wispr",
        "anchor": "what-is-open-wispr"
      },
      {
        "label": "Cómo configurar open-wispr",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "open-wispr es una app de dictado de código abierto para Mac que, según el desarrollador, es gratuita y transcribe en el Mac con un modelo Whisper."
          },
          {
            "type": "plain-terms",
            "text": "Mantienes pulsada una tecla, hablas y la sueltas, y el texto se escribe en el cursor de la app activa. Se instala con un comando basado en Homebrew y se configura en un archivo JSON."
          }
        ],
        "items": [
          "Modelos: Whisper de tiny a large-v3 mediante whisper.cpp, de 75 MB a 3 GB; modelos .en solo en inglés o multilingües.",
          "Tecla: la tecla Globe por defecto u otra, para mantener pulsada o para pulsar una vez y alternar.",
          "Privacidad: según el desarrollador, ningún audio ni texto sale del Mac; la descarga del modelo y la instalación usan la red.",
          "Requiere macOS 13 o posterior y, según el sitio web, un Mac con Apple Silicon; los Mac Intel no son compatibles.",
          "Última versión leída: 0.49.0, publicada el 22 de noviembre de 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en el repositorio y el sitio web; PromptQuorum no ha probado open-wispr en la práctica ni ha inspeccionado su tráfico de red."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir open-wispr",
        "content": [
          "**Instala open-wispr con el comando del README, que usa Homebrew.** Según el README, el script instala la app, te guía por los permisos, descarga el modelo Whisper e inicia el servicio."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[open-wispr.com](https://open-wispr.com)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[open-wispr en GitHub](https://github.com/human37/open-wispr)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[Versiones de open-wispr](https://github.com/human37/open-wispr/releases)"
          },
          {
            "Elemento": "Guía de instalación",
            "Enlace": "[Guía de instalación](https://github.com/human37/open-wispr/blob/main/docs/install-guide.md)"
          },
          {
            "Elemento": "Lista de modelos",
            "Enlace": "[Lista de modelos](https://github.com/human37/open-wispr/blob/main/MODELS.md)"
          },
          {
            "Elemento": "Declaración de privacidad",
            "Enlace": "[README, sección Privacy](https://github.com/human37/open-wispr#privacy)"
          }
        ],
        "note": "El comando de instalación descarga y ejecuta un script de shell del repositorio, así que léelo antes si tienes dudas. La página de versiones lista un paquete de Homebrew para Apple Silicon y ninguna imagen de disco. El README indica que Homebrew 6 o posterior puede pedirte que confíes en el paquete."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "open-wispr"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "open-wispr": "0.49.0"
          },
          {
            "Atributo": "Publicada",
            "open-wispr": "22 de noviembre de 2026"
          },
          {
            "Atributo": "Último commit",
            "open-wispr": "22 de noviembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "open-wispr": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "open-wispr": "macOS 13+, Apple Silicon"
          },
          {
            "Atributo": "Procesamiento",
            "open-wispr": "En el Mac, según el desarrollador"
          },
          {
            "Atributo": "Precio",
            "open-wispr": "Gratis, según el desarrollador"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-open-wispr",
        "title": "Qué hace open-wispr",
        "content": [
          "**open-wispr es una herramienta de dictado de pulsar para hablar: mantienes una tecla, hablas, la sueltas y el texto se escribe en el cursor de la app activa.** Si no hay ningún campo de texto activo, el README dice que el texto se copia al portapapeles, y «Copy Last Dictation» en la barra de menús lo copia de nuevo.",
          "La tecla por defecto es Globe; el README menciona Option derecha y F5 como ejemplos y admite otras teclas, combinaciones y varios atajos. El modo de alternancia inicia y detiene la grabación con una pulsación. Otras opciones son la puntuación hablada, un prompt para Whisper, un diccionario personalizado, la detección de voz opcional y los sonidos de aviso.",
          "Un icono en la barra de menús muestra el estado, como inactivo, grabando, transcribiendo o descargando un modelo. Los ajustes están en un archivo JSON de tu carpeta personal, y el sitio dice que la configuración se hace en la terminal. Con maxRecordings por encima de cero, la app conserva grabaciones recientes para volver a transcribirlas."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar open-wispr",
        "content": [
          "**Estos pasos siguen la [guía de instalación](https://github.com/human37/open-wispr/blob/main/docs/install-guide.md).**"
        ],
        "numberedItems": [
          "Si tienes dudas, lee antes el script de instalación y después ejecuta `curl -fsSL https://raw.githubusercontent.com/human37/open-wispr/main/scripts/install.sh | bash` en la terminal. Se instala mediante Homebrew.",
          "Permite el acceso al micrófono cuando macOS lo pida.",
          "Activa OpenWispr en Ajustes del Sistema → Privacidad y seguridad → Accesibilidad para que la app detecte tu atajo.",
          "Espera a que se descargue una sola vez el modelo predeterminado (unos 142 MB).",
          "Si la tecla Globe abre el selector de emojis, en Ajustes del Sistema → Teclado pon la acción de la tecla 🌐 en «No hacer nada».",
          "Mantén la tecla Globe, habla y suéltala. Para cambiar ajustes, edita `~/.config/open-wispr/config.json` y ejecuta `brew services restart open-wispr`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Mac:** Apple Silicon (M1 o posterior) con macOS 13 o posterior.",
          "**Espacio para modelos:** 142 MB el predeterminado base.en; el rango va de 75 MB a 3 GB por modelo.",
          "**Archivos más pequeños:** variantes cuantizadas como base.en-q5_1 (57 MB) o large-v3-turbo-q5_0 (547 MB).",
          "**Modelo más grande:** para large-v3 el proyecto recomienda un M1 Pro o superior.",
          "**Voice Processing:** este ajuste opcional de eco y ruido requiere macOS 14 o posterior."
        ],
        "note": "Fuentes: [README](https://github.com/human37/open-wispr#readme) y [lista de modelos](https://github.com/human37/open-wispr/blob/main/MODELS.md)."
      },
      "details": {
        "id": "model-and-limits",
        "title": "Modelos y límites",
        "content": [
          "**open-wispr ejecuta modelos Whisper con whisper.cpp y descarga el modelo que elijas.** El predeterminado es base.en (142 MB); el README lista modelos de 75 MB a 3 GB y variantes cuantizadas que usan entre un tercio y la mitad del disco y la memoria."
        ],
        "columns": [
          "Elemento",
          "Lo que dice el proyecto",
          "Límite"
        ],
        "rows": [
          {
            "Elemento": "Modelos",
            "Lo que dice el proyecto": "De tiny.en a large-v3; base.en por defecto",
            "Límite": "De 75 MB a 3 GB por modelo"
          },
          {
            "Elemento": "Idiomas",
            "Lo que dice el proyecto": "99 con modelos multilingües",
            "Límite": "Los modelos .en solo hablan inglés"
          },
          {
            "Elemento": "Hardware",
            "Lo que dice el proyecto": "Apple Silicon (M1+) con Metal",
            "Límite": "Sin cifra de RAM; sin Mac Intel"
          },
          {
            "Elemento": "Dispositivos",
            "Lo que dice el proyecto": "macOS 13 o posterior",
            "Límite": "Sin Windows, Linux ni app móvil"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Dictar en otro idioma:** pon `\"modelSize\": \"base\"` y `\"language\": \"es\"` (o tu código de idioma) en `~/.config/open-wispr/config.json` y reinicia.",
          "**Pulsar una vez en lugar de mantener:** pon `\"toggleMode\": true`.",
          "**Decir la puntuación:** con `\"spokenPunctuation\": true`, di «comma» o «period».",
          "**Recuperar un dictado anterior:** pon `\"maxRecordings\"` entre 1 y 100 y usa «Recent Recordings» en la barra de menús."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según el desarrollador, open-wispr transcribe en el Mac y no envía audio ni texto al exterior; la instalación y las descargas de modelos usan la red.** Los puntos proceden del README y del sitio web."
        ],
        "items": [
          "El README dice que el audio se graba en un archivo temporal, whisper.cpp lo transcribe en tu CPU o GPU y el archivo se borra después.",
          "El README dice que las únicas peticiones de red son la descarga del modelo Whisper en el primer uso y la del modelo de detección de voz si lo activas. El comando de instalación y Homebrew también usan la red.",
          "Por defecto no se guarda nada, según el README; con maxRecordings entre 1 y 100, conserva esa cantidad de grabaciones como archivos .wav en tu Mac.",
          "El sitio web dice que no hay cuentas ni telemetría. El proyecto no tiene política de privacidad ni términos propios, así que estas afirmaciones proceden del README y de las preguntas frecuentes del sitio.",
          "Una herramienta de dictado procesa todo lo que dices mientras mantienes la tecla y escribe en la app que usas; según el README, necesita permisos de Micrófono y Accesibilidad. Si hablan otras personas, consulta antes el consentimiento y las normas locales; esto no es asesoramiento legal."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Usar un modelo `.en` para otro idioma.** Esos modelos solo admiten inglés; elige el multilingüe.",
          "**Accesibilidad aparece activada pero el atajo no responde tras reinstalar.** Apaga y vuelve a encender el interruptor.",
          "**Elegir Bloq Mayús como atajo.** No sirve para mantener y hablar.",
          "**Romper el archivo de configuración.** Con JSON no válido o valores no admitidos, la app avisa y usa los valores por defecto; corrige el archivo y reinicia.",
          "**Dictar con AirPods.** macOS puede pasarlos a audio de auriculares de menor calidad; otro micrófono lo evita."
        ],
        "note": "Fuentes: [guía de instalación](https://github.com/human37/open-wispr/blob/main/docs/install-guide.md) y [README](https://github.com/human37/open-wispr#readme)."
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "open-wispr frente a alternativas",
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
            "Herramienta": "open-wispr",
            "Elígela cuando": "Quieres una herramienta de código abierto para Mac, gratuita según el desarrollador, que configuras en la terminal",
            "Precio": "Gratis, según el desarrollador"
          },
          {
            "Herramienta": "[Handy](/es/power-local-llm/handy-review)",
            "Elígela cuando": "Usas también Windows o Linux y quieres dictado gratuito",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[FluidVoice](/es/power-local-llm/fluidvoice-review)",
            "Elígela cuando": "Usas solo un Mac y quieres otra app de dictado gratuita",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[VoiceInk](/es/power-local-llm/voiceink-review)",
            "Elígela cuando": "Usas un Mac y aceptas un pago único",
            "Precio": "Pago único"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿open-wispr es gratis?",
            "a": "Sí, según el repositorio y el sitio web: el código tiene licencia MIT y el sitio dice que no hay suscripciones, límites de uso ni nivel premium. Se ofrece un enlace opcional para dar una propina."
          },
          {
            "q": "¿open-wispr funciona sin conexión?",
            "a": "Según el desarrollador, la transcripción no hace peticiones de red; el README solo menciona las descargas de modelos. Instalar, actualizar con Homebrew y descargar un modelo requieren red."
          },
          {
            "q": "¿Qué idiomas admite open-wispr?",
            "a": "El README indica 99 idiomas con los modelos Whisper multilingües. Los modelos que terminan en .en solo admiten inglés; para otro idioma eliges un modelo multilingüe y pones en el campo language un código ISO 639-1 como de o fr, o auto."
          },
          {
            "q": "¿open-wispr funciona en Mac Intel?",
            "a": "Las preguntas frecuentes del sitio dicen que no: indican Apple Silicon (M1 o posterior) con macOS 13 o posterior y que los Mac Intel no son compatibles. El archivo llms.txt del repositorio aún menciona Intel, así que fíate de las preguntas frecuentes y del README."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "open-wispr encaja con usuarios de Mac con Apple Silicon que quieren una herramienta de dictado de pulsar para hablar y de código abierto que, según el desarrollador, es gratuita y transcribe en el Mac, y que se manejan con una instalación por terminal y un archivo de ajustes JSON.",
          "Las reservas: no hay versión para Windows, Linux ni móvil, la instalación ejecuta un script de shell descargado de la web y el proyecto lo lleva un desarrollador individual y PromptQuorum no encontró política de privacidad, términos ni empresa indicada."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/human37/open-wispr) — README, licencia y script de instalación.",
          "[Versiones](https://github.com/human37/open-wispr/releases) — versión 0.49.0.",
          "[Lista de modelos](https://github.com/human37/open-wispr/blob/main/MODELS.md) — modelos, tamaños e idiomas.",
          "[Guía de instalación](https://github.com/human37/open-wispr/blob/main/docs/install-guide.md) — permisos y configuración.",
          "[Sitio web](https://open-wispr.com) — funciones, preguntas frecuentes y declaraciones de privacidad."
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
    "heroImage": "/images/open-wispr-review-hero-fr.webp",
    "title": "open-wispr : avis sur la dictée Mac gratuite, sans compte",
    "seoTitle": "open-wispr : avis sur la dictée Mac gratuite, sans compte",
    "intro": "open-wispr est une appli de dictée open source pour les Mac à puce Apple Silicon. Selon l’éditeur, elle est gratuite et un modèle vocal Whisper s’exécute sur le Mac : vous maintenez une touche, vous parlez, vous la relâchez et le texte apparaît au curseur. Cet avis couvre les fonctions, les limites de confidentialité et les alternatives.",
    "metaDescription": "open-wispr, avis : dictée Mac gratuite, sans compte ni abonnement, sur le Mac selon l’éditeur. Installation, modèles, erreurs courantes et alternatives.",
    "twitterDescription": "open-wispr, avis : dictée Mac gratuite, sans compte ni abonnement, sur le Mac selon l’éditeur. Installation, modèles, erreurs courantes et alternatives.",
    "audience": "Utilisateurs de Mac avec Apple Silicon qui veulent dicter dans n’importe quelle appli avec un outil open source que l’éditeur présente comme gratuit, et savoir ce qui reste sur le Mac selon l’éditeur et quelles étapes utilisent le réseau.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "open-wispr review",
    "targetKeywords": [
      "test open-wispr",
      "appli de dictée gratuite mac",
      "dictée whisper open source mac",
      "dictée push to talk macos",
      "alternative à wispr flow"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**open-wispr est une dictée Mac gratuite, sans compte ni abonnement : selon l’éditeur, elle transcrit sur votre Mac, ne conserve aucun enregistrement par défaut et n’a pas de télémétrie.** Vous maintenez une touche, vous parlez, vous la relâchez et le texte apparaît au curseur. Elle utilise le modèle vocal Whisper via whisper.cpp, demande macOS 13 ou plus récent sur Apple Silicon, et son code source est sous licence MIT.",
    "quickAnswerTop": {
      "fr": {
        "question": "open-wispr envoie-t-il ma voix dans le cloud ?",
        "answer": "Pas selon l’éditeur. Le README indique que tout s’exécute sur l’appareil et qu’aucun audio ni texte ne quitte la machine, et la FAQ du site ne mentionne aucune requête réseau pendant la transcription. Le README cite deux exceptions : le téléchargement du modèle Whisper au premier lancement et le modèle de détection de voix si vous l’activez.",
        "bullets": [
          "Ni compte ni abonnement : gratuite et sous licence MIT, selon le dépôt et le site web.",
          "Mac uniquement : macOS 13 ou plus récent sur Apple Silicon, selon le site web.",
          "Dernière version lue : 0.49.0, publiée le 22 novembre 2026."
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
        "label": "Obtenir open-wispr",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait open-wispr",
        "anchor": "what-is-open-wispr"
      },
      {
        "label": "Installer et configurer open-wispr",
        "anchor": "setup"
      },
      {
        "label": "Configuration requise",
        "anchor": "hardware-requirements"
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "open-wispr est une appli de dictée open source pour Mac qui, selon l’éditeur, est gratuite et transcrit sur le Mac avec un modèle Whisper."
          },
          {
            "type": "plain-terms",
            "text": "Vous maintenez un raccourci, vous parlez et vous le relâchez, puis le texte est tapé au curseur dans l’appli active. L’installation passe par une commande basée sur Homebrew et la configuration par un fichier JSON."
          }
        ],
        "items": [
          "Modèles : Whisper de tiny à large-v3 via whisper.cpp, de 75 Mo à 3 Go ; modèles .en réservés à l’anglais ou multilingues.",
          "Touche : la touche Globe par défaut ou une autre, en maintien pour parler ou en appui unique pour basculer.",
          "Confidentialité : selon l’éditeur, ni audio ni texte ne quittent le Mac ; le téléchargement du modèle et l’installation utilisent le réseau.",
          "Demande macOS 13 ou plus récent et, selon le site web, un Mac Apple Silicon ; les Mac Intel ne sont pas pris en charge.",
          "Dernière version lue : 0.49.0, publiée le 22 novembre 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet avis s’appuie sur le dépôt et le site web ; PromptQuorum n’a pas essayé open-wispr en pratique et n’a pas inspecté son trafic réseau."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir open-wispr",
        "content": [
          "**Installez open-wispr avec la commande du README, qui utilise Homebrew.** Selon le README, le script installe l’appli, vous guide pour les autorisations, télécharge le modèle Whisper et démarre le service."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[open-wispr.com](https://open-wispr.com)"
          },
          {
            "Élément": "Code source",
            "Lien": "[open-wispr sur GitHub](https://github.com/human37/open-wispr)"
          },
          {
            "Élément": "Versions",
            "Lien": "[Versions d’open-wispr](https://github.com/human37/open-wispr/releases)"
          },
          {
            "Élément": "Guide d’installation",
            "Lien": "[Guide d’installation](https://github.com/human37/open-wispr/blob/main/docs/install-guide.md)"
          },
          {
            "Élément": "Liste des modèles",
            "Lien": "[Liste des modèles](https://github.com/human37/open-wispr/blob/main/MODELS.md)"
          },
          {
            "Élément": "Déclaration de confidentialité",
            "Lien": "[README, section Privacy](https://github.com/human37/open-wispr#privacy)"
          }
        ],
        "note": "La commande d’installation télécharge et exécute un script shell du dépôt ; lisez-le d’abord en cas de doute. La page des versions liste un paquet Homebrew pour Apple Silicon et aucune image disque. Le README indique que Homebrew 6 ou plus récent peut vous demander de faire confiance au paquet."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Attribut",
          "open-wispr"
        ],
        "rows": [
          {
            "Attribut": "Version",
            "open-wispr": "0.49.0"
          },
          {
            "Attribut": "Publiée",
            "open-wispr": "22 novembre 2026"
          },
          {
            "Attribut": "Dernier commit",
            "open-wispr": "22 novembre 2026"
          },
          {
            "Attribut": "Licence",
            "open-wispr": "MIT"
          },
          {
            "Attribut": "Plateforme",
            "open-wispr": "macOS 13+, Apple Silicon"
          },
          {
            "Attribut": "Traitement",
            "open-wispr": "Sur le Mac, selon l’éditeur"
          },
          {
            "Attribut": "Prix",
            "open-wispr": "Gratuit, selon l’éditeur"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-open-wispr",
        "title": "Ce que fait open-wispr",
        "content": [
          "**open-wispr est un outil de dictée push-to-talk : vous maintenez une touche, vous parlez, vous la relâchez, et le texte est tapé au curseur dans l’appli active.** Si aucun champ de texte n’est actif, le README indique que le texte est copié dans le presse-papiers, et « Copy Last Dictation » dans la barre des menus le copie à nouveau.",
          "La touche par défaut est Globe ; le README cite Option droite et F5 comme exemples et accepte d’autres touches, combinaisons et plusieurs raccourcis. Le mode bascule démarre et arrête l’enregistrement en un appui. Les autres options sont la ponctuation dictée, un prompt Whisper, un dictionnaire personnalisé, la détection d’activité vocale facultative et les sons de retour.",
          "Une icône dans la barre des menus indique l’état : inactif, enregistrement, transcription ou téléchargement d’un modèle. Les réglages se trouvent dans un fichier JSON du dossier personnel, et le site indique que la configuration se fait dans le terminal. Avec maxRecordings supérieur à zéro, l’appli conserve les enregistrements récents pour les retranscrire."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer et configurer open-wispr",
        "content": [
          "**Ces étapes suivent le [guide d’installation](https://github.com/human37/open-wispr/blob/main/docs/install-guide.md).**"
        ],
        "numberedItems": [
          "En cas de doute, lisez d’abord le script d’installation, puis lancez `curl -fsSL https://raw.githubusercontent.com/human37/open-wispr/main/scripts/install.sh | bash` dans le terminal. L’installation passe par Homebrew.",
          "Autorisez l’accès au micro quand macOS le demande.",
          "Activez OpenWispr dans Réglages du système → Confidentialité et sécurité → Accessibilité, pour que l’appli détecte votre raccourci.",
          "Attendez le téléchargement unique du modèle par défaut (environ 142 Mo).",
          "Si la touche Globe ouvre le sélecteur d’emojis, réglez l’action de la touche 🌐 sur « Ne rien faire » dans Réglages du système → Clavier.",
          "Maintenez la touche Globe, parlez, relâchez. Pour changer les réglages, modifiez `~/.config/open-wispr/config.json` et lancez `brew services restart open-wispr`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration requise",
        "items": [
          "**Mac :** Apple Silicon (M1 ou plus récent) avec macOS 13 ou plus récent.",
          "**Espace pour les modèles :** 142 Mo pour base.en, le modèle par défaut ; de 75 Mo à 3 Go selon le modèle.",
          "**Fichiers plus petits :** variantes quantifiées comme base.en-q5_1 (57 Mo) ou large-v3-turbo-q5_0 (547 Mo).",
          "**Plus grand modèle :** pour large-v3, le projet recommande un M1 Pro ou mieux.",
          "**Voice Processing :** ce traitement facultatif de l’écho et du bruit demande macOS 14 ou plus récent."
        ],
        "note": "Sources : [README](https://github.com/human37/open-wispr#readme) et [liste des modèles](https://github.com/human37/open-wispr/blob/main/MODELS.md)."
      },
      "details": {
        "id": "model-and-limits",
        "title": "Modèles et limites",
        "content": [
          "**open-wispr exécute des modèles Whisper via whisper.cpp et télécharge le modèle que vous choisissez.** Le modèle par défaut est base.en (142 Mo) ; le README liste des modèles de 75 Mo à 3 Go et des variantes quantifiées qui utilisent environ un tiers à la moitié du disque et de la mémoire."
        ],
        "columns": [
          "Élément",
          "Ce que dit le projet",
          "Limite"
        ],
        "rows": [
          {
            "Élément": "Modèles",
            "Ce que dit le projet": "De tiny.en à large-v3 ; base.en par défaut",
            "Limite": "De 75 Mo à 3 Go par modèle"
          },
          {
            "Élément": "Langues",
            "Ce que dit le projet": "99 avec les modèles multilingues",
            "Limite": "Modèles .en : anglais seulement"
          },
          {
            "Élément": "Matériel",
            "Ce que dit le projet": "Apple Silicon (M1+) avec Metal",
            "Limite": "Pas de RAM indiquée ; pas de Mac Intel"
          },
          {
            "Élément": "Appareils",
            "Ce que dit le projet": "macOS 13 ou plus récent",
            "Limite": "Ni Windows, ni Linux, ni appli mobile"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Dicter dans une autre langue :** mettez `\"modelSize\": \"base\"` et `\"language\": \"fr\"` (ou votre code de langue) dans `~/.config/open-wispr/config.json`, puis redémarrez.",
          "**Appuyer une fois au lieu de maintenir :** mettez `\"toggleMode\": true`.",
          "**Dicter la ponctuation :** avec `\"spokenPunctuation\": true`, dites « comma » ou « period ».",
          "**Retrouver une ancienne dictée :** réglez `\"maxRecordings\"` entre 1 et 100, puis utilisez « Recent Recordings » dans la barre des menus."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon l’éditeur, open-wispr transcrit sur le Mac et n’envoie ni audio ni texte à l’extérieur ; l’installation et les téléchargements de modèles utilisent le réseau.** Les points ci-dessous viennent du README et du site web."
        ],
        "items": [
          "Le README indique que l’audio est enregistré dans un fichier temporaire, transcrit par whisper.cpp sur votre processeur ou GPU, puis que le fichier est supprimé.",
          "Le README indique que les seules requêtes réseau sont le téléchargement du modèle Whisper au premier lancement et celui du modèle de détection vocale si vous l’activez. La commande d’installation et Homebrew utilisent aussi le réseau.",
          "Par défaut, rien n’est conservé selon le README ; avec maxRecordings de 1 à 100, l’appli garde ce nombre d’enregistrements en fichiers .wav sur votre Mac.",
          "Le site indique qu’il n’y a ni compte ni télémétrie. Le projet n’a ni politique de confidentialité ni conditions propres : ces déclarations viennent du README et de la FAQ du site.",
          "Un outil de dictée traite tout ce que vous dites tant que la touche est maintenue et tape dans l’appli utilisée ; selon le README, il demande les autorisations Micro et Accessibilité. Si d’autres personnes parlent, vérifiez d’abord le consentement et les règles locales ; ce n’est pas un conseil juridique."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Utiliser un modèle `.en` pour une autre langue.** Ces modèles ne gèrent que l’anglais ; prenez le modèle multilingue.",
          "**L’accessibilité est activée mais le raccourci ne répond plus après une réinstallation.** Désactivez puis réactivez l’interrupteur.",
          "**Choisir Verr. Maj comme raccourci.** Cette touche ne permet pas de maintenir pour parler.",
          "**Casser le fichier de configuration.** Avec un JSON non valide ou des valeurs non prises en charge, l’appli avertit et utilise les valeurs par défaut ; corrigez le fichier et redémarrez.",
          "**Dicter avec des AirPods.** macOS peut les basculer en mode casque de moindre qualité ; un autre micro l’évite."
        ],
        "note": "Sources : [guide d’installation](https://github.com/human37/open-wispr/blob/main/docs/install-guide.md) et [README](https://github.com/human37/open-wispr#readme)."
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "open-wispr face aux alternatives",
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
            "Outil": "open-wispr",
            "À choisir si": "Vous voulez un outil Mac open source, gratuit selon l’éditeur, configuré dans le terminal",
            "Prix": "Gratuit, selon l’éditeur"
          },
          {
            "Outil": "[Handy](/fr/power-local-llm/handy-review)",
            "À choisir si": "Vous utilisez aussi Windows ou Linux et voulez une dictée gratuite",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[FluidVoice](/fr/power-local-llm/fluidvoice-review)",
            "À choisir si": "Vous n’utilisez qu’un Mac et voulez une autre appli de dictée gratuite",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[VoiceInk](/fr/power-local-llm/voiceink-review)",
            "À choisir si": "Vous utilisez un Mac et acceptez un prix unique",
            "Prix": "Prix unique"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "open-wispr est-il gratuit ?",
            "a": "Oui, selon le dépôt et le site web : le code est sous licence MIT et le site indique ni abonnement, ni limite d’usage, ni offre premium. Un lien de pourboire facultatif est proposé."
          },
          {
            "q": "open-wispr fonctionne-t-il hors ligne ?",
            "a": "Selon l’éditeur, la transcription ne fait aucune requête réseau ; le README ne cite que les téléchargements de modèles. L’installation, les mises à jour par Homebrew et le téléchargement d’un modèle exigent le réseau."
          },
          {
            "q": "Quelles langues open-wispr prend-il en charge ?",
            "a": "Le README indique 99 langues via les modèles Whisper multilingues. Les modèles se terminant par .en ne gèrent que l’anglais ; pour une autre langue, choisissez un modèle multilingue et indiquez dans le champ language un code ISO 639-1 comme de ou fr, ou auto."
          },
          {
            "q": "open-wispr fonctionne-t-il sur les Mac Intel ?",
            "a": "La FAQ du site répond non : elle indique Apple Silicon (M1 ou plus récent) avec macOS 13 ou plus récent et précise que les Mac Intel ne sont pas pris en charge. Le fichier llms.txt du dépôt mentionne encore Intel : fiez-vous à la FAQ et au README."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "open-wispr convient aux utilisateurs de Mac Apple Silicon qui veulent un outil de dictée push-to-talk open source qui, selon l’éditeur, est gratuit et transcrit sur le Mac, et qui sont à l’aise avec une installation par terminal et un fichier de réglages JSON.",
          "Les réserves : il n’existe pas de version Windows, Linux ou mobile, l’installation exécute un script shell téléchargé sur le web, et le projet est tenu par un développeur individuel, et PromptQuorum n’a trouvé ni politique de confidentialité, ni conditions, ni entreprise indiquée."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/human37/open-wispr) — README, licence et script d’installation.",
          "[Versions](https://github.com/human37/open-wispr/releases) — version 0.49.0.",
          "[Liste des modèles](https://github.com/human37/open-wispr/blob/main/MODELS.md) — modèles, tailles et langues.",
          "[Guide d’installation](https://github.com/human37/open-wispr/blob/main/docs/install-guide.md) — autorisations et configuration.",
          "[Site web](https://open-wispr.com) — fonctions, FAQ et déclarations de confidentialité."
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
    "heroImage": "/images/open-wispr-review-hero-ja.webp",
    "title": "open-wisprレビュー：登録不要の無料Mac音声入力",
    "seoTitle": "open-wisprレビュー：登録不要の無料Mac音声入力",
    "intro": "open-wisprは、Apple Siliconを搭載したMac向けのオープンソース音声入力アプリです。開発元によると無料で、Whisperの音声モデルはMac上で動作します。キーを押し続けて話し、離すとカーソル位置にテキストが入力されます。このレビューでは、機能、プライバシー上の限界、代替ツールを扱います。",
    "metaDescription": "open-wisprレビュー。アカウントも定期購入も不要の無料Mac音声入力で、開発元によると処理はMac上です。設定手順、モデル、よくある失敗、代替候補を紹介します。",
    "twitterDescription": "open-wisprレビュー。アカウントも定期購入も不要の無料Mac音声入力で、開発元によると処理はMac上です。設定手順、モデル、よくある失敗、代替候補を紹介します。",
    "audience": "Apple Silicon搭載のMacで、開発元が無料としているオープンソースツールを使ってどのアプリにも音声入力したい方、そして開発元の説明でMac内にとどまるものと、ネットワークを使う手順を知りたい方向けです。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "open-wispr review",
    "targetKeywords": [
      "open-wispr レビュー",
      "無料 音声入力 mac",
      "オープンソース whisper 音声入力 mac",
      "プッシュトゥトーク 音声入力 macos",
      "wispr flow 代替"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**open-wisprは、アカウントも定期購入も不要の無料Mac音声入力です。開発元によると文字起こしはMac上で行われ、録音は初期状態では保存されず、テレメトリーもありません。** キーを押し続けて話し、離すとカーソル位置にテキストが入力されます。whisper.cpp経由でWhisper音声モデルを使い、Apple Silicon上のmacOS 13以降が必要で、ソースコードはMITライセンスです。",
    "quickAnswerTop": {
      "ja": {
        "question": "open-wisprは音声をクラウドへ送りますか？",
        "answer": "開発元によると、送りません。READMEは、すべてがデバイス上で動作し、音声もテキストもマシンの外へ出ないと述べ、公式サイトのFAQは文字起こし中にネットワーク通信はないと述べています。READMEが挙げる例外は2つで、初回起動時のWhisperモデルのダウンロードと、有効にした場合の音声区間検出モデルです。",
        "bullets": [
          "アカウントも定期購入も不要です。リポジトリとウェブサイトによると、無料でMITライセンスです。",
          "Macのみ：ウェブサイトによると、Apple Silicon上のmacOS 13以降です。",
          "確認した最新リリース：0.49.0（2026年11月22日公開）。"
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "open-wisprの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "open-wisprでできること",
        "anchor": "what-is-open-wispr"
      },
      {
        "label": "open-wisprの設定手順",
        "anchor": "setup"
      },
      {
        "label": "必要な環境",
        "anchor": "hardware-requirements"
      },
      {
        "label": "モデルと制限",
        "anchor": "model-and-limits"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "プライバシーと制限",
        "anchor": "privacy"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
      },
      {
        "label": "代替ツール",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
        "anchor": "faq"
      },
      {
        "label": "総評",
        "anchor": "verdict"
      },
      {
        "label": "情報源",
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "open-wisprは、開発元によると無料で、Mac上でWhisperモデルを使って文字起こしする、オープンソースのMac向け音声入力アプリです。"
          },
          {
            "type": "plain-terms",
            "text": "ホットキーを押し続けて話し、離すと、アクティブなアプリのカーソル位置にテキストが入力されます。インストールはHomebrewベースのコマンド、設定はJSONファイルで行います。"
          }
        ],
        "items": [
          "モデル：whisper.cpp経由でtinyからlarge-v3までのWhisper、75 MB〜3 GB。英語専用の.enモデルと多言語モデルがあります。",
          "キー：既定はGlobeキーで、ほかのキーも指定でき、押している間だけ話す方式も、1回押して切り替える方式も選べます。",
          "プライバシー：開発元によると音声もテキストもMacの外へ出ません。モデルのダウンロードとインストールはネットワークを使います。",
          "macOS 13以降が必要で、ウェブサイトによるとApple SiliconのMacが対象です。IntelのMacは非対応です。",
          "確認した最新リリース：0.49.0（2026年11月22日公開）。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "このレビューはリポジトリとウェブサイトに基づいています。PromptQuorumはopen-wisprを実機で検証しておらず、通信内容も検査していません。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "open-wisprの入手",
        "content": [
          "**open-wisprはREADMEのコマンドでインストールします。このコマンドはHomebrewを使います。** READMEによると、スクリプトがアプリをインストールし、権限の設定を案内し、Whisperモデルをダウンロードして、サービスを起動します。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "ウェブサイト",
            "リンク": "[open-wispr.com](https://open-wispr.com)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのopen-wispr](https://github.com/human37/open-wispr)"
          },
          {
            "項目": "リリース",
            "リンク": "[open-wisprのリリース](https://github.com/human37/open-wispr/releases)"
          },
          {
            "項目": "インストールガイド",
            "リンク": "[インストールガイド](https://github.com/human37/open-wispr/blob/main/docs/install-guide.md)"
          },
          {
            "項目": "モデル一覧",
            "リンク": "[モデル一覧](https://github.com/human37/open-wispr/blob/main/MODELS.md)"
          },
          {
            "項目": "プライバシーの記載",
            "リンク": "[README、Privacyの項](https://github.com/human37/open-wispr#privacy)"
          }
        ],
        "note": "インストールコマンドはリポジトリのシェルスクリプトをダウンロードして実行します。不安な場合は先に内容を読んでください。リリースページに載っているのはApple Silicon向けのHomebrewパッケージで、ディスクイメージはありません。READMEによると、Homebrew 6以降ではパッケージを信頼するかどうかの確認が出ることがあります。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "項目",
          "open-wispr"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "open-wispr": "0.49.0"
          },
          {
            "項目": "公開日",
            "open-wispr": "2026年11月22日"
          },
          {
            "項目": "最終コミット",
            "open-wispr": "2026年11月22日"
          },
          {
            "項目": "ライセンス",
            "open-wispr": "MIT"
          },
          {
            "項目": "対応環境",
            "open-wispr": "macOS 13以降、Apple Silicon"
          },
          {
            "項目": "処理場所",
            "open-wispr": "Mac上（開発元による）"
          },
          {
            "項目": "価格",
            "open-wispr": "無料（開発元による）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-open-wispr",
        "title": "open-wisprでできること",
        "content": [
          "**open-wisprはプッシュトゥトーク式の音声入力ツールです。キーを押し続けて話し、離すと、アクティブなアプリのカーソル位置にテキストが入力されます。** テキスト入力欄にフォーカスがない場合は、READMEによるとテキストはクリップボードにコピーされ、メニューバーの「Copy Last Dictation」でもう一度コピーできます。",
          "既定のホットキーはGlobeキーです。READMEは右OptionとF5を例に挙げ、そのほかのキー、組み合わせ、複数のホットキーも指定できるとしています。トグルモードでは、1回押すと録音が始まり、もう1回で止まります。そのほかのオプションには、句読点の音声入力、Whisperプロンプト、カスタム辞書、任意の音声区間検出、効果音があります。",
          "メニューバーのアイコンが、待機中、録音中、文字起こし中、モデルのダウンロード中などの状態を示します。設定はホームフォルダーのJSONファイルにあり、ウェブサイトによると設定はターミナルで行います。maxRecordingsを0より大きくすると、直近の録音が保存され、再文字起こしできます。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "open-wisprの設定手順",
        "content": [
          "**手順は[インストールガイド](https://github.com/human37/open-wispr/blob/main/docs/install-guide.md)に沿っています。**"
        ],
        "numberedItems": [
          "不安な場合は先にインストールスクリプトを読み、ターミナルで`curl -fsSL https://raw.githubusercontent.com/human37/open-wispr/main/scripts/install.sh | bash`を実行します。Homebrew経由でインストールされます。",
          "macOSに求められたらマイクの使用を許可します。",
          "「システム設定」→「プライバシーとセキュリティ」→「アクセシビリティ」でOpenWisprをオンにします。ホットキーの検出に必要です。",
          "既定のモデル（約142 MB）が一度ダウンロードされるまで待ちます。",
          "Globeキーで絵文字ピッカーが開く場合は、「システム設定」→「キーボード」で🌐キーの動作を「何もしない」にします。",
          "Globeキーを押し続けて話し、離します。設定を変えるには`~/.config/open-wispr/config.json`を編集し、`brew services restart open-wispr`を実行します。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "必要な環境",
        "items": [
          "**Mac：** Apple Silicon（M1以降）とmacOS 13以降。",
          "**モデル用の空き容量：** 既定のbase.enは142 MB。モデルごとに75 MBから3 GBです。",
          "**小さいファイル：** base.en-q5_1（57 MB）やlarge-v3-turbo-q5_0（547 MB）などの量子化版があります。",
          "**最大のモデル：** large-v3にはM1 Pro以上が推奨されています。",
          "**Voice Processing：** 任意のエコー・ノイズ処理で、macOS 14以降が必要です。"
        ],
        "note": "出典：[README](https://github.com/human37/open-wispr#readme)と[モデル一覧](https://github.com/human37/open-wispr/blob/main/MODELS.md)。"
      },
      "details": {
        "id": "model-and-limits",
        "title": "モデルと制限",
        "content": [
          "**open-wisprはwhisper.cpp経由でWhisperモデルを実行し、選んだモデルをダウンロードします。** 既定はbase.en（142 MB）です。READMEには75 MBから3 GBまでのモデルと、ディスクとメモリを約3分の1から半分に抑える量子化版が載っています。"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明",
          "制限"
        ],
        "rows": [
          {
            "項目": "モデル",
            "プロジェクトの説明": "tiny.enからlarge-v3、既定はbase.en",
            "制限": "1モデルあたり約75 MB〜3 GB"
          },
          {
            "項目": "言語",
            "プロジェクトの説明": "多言語モデルで99言語",
            "制限": ".enモデルは英語のみ"
          },
          {
            "項目": "ハードウェア",
            "プロジェクトの説明": "Apple Silicon（M1以降）とMetal",
            "制限": "RAMの記載なし。Intel Mac非対応"
          },
          {
            "項目": "対応機器",
            "プロジェクトの説明": "macOS 13以降",
            "制限": "Windows、Linux、モバイルなし"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**別の言語で入力する：**`~/.config/open-wispr/config.json`で`\"modelSize\": \"base\"`と`\"language\": \"ja\"`を指定して再起動します。",
          "**押し続けず1回押しで使う：**`\"toggleMode\": true`にします。",
          "**句読点を声で入力する：**`\"spokenPunctuation\": true`にして「comma」「period」と言います。",
          "**以前の入力を取り出す：**`\"maxRecordings\"`を1から100にして、メニューバーの「Recent Recordings」を使います。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**開発元によると、open-wisprはMac上で文字起こしし、音声もテキストも外部へ送りません。インストールとモデルのダウンロードはネットワークを使います。** 以下はREADMEとウェブサイトの記載です。"
        ],
        "items": [
          "READMEによると、音声は一時ファイルに録音され、CPUまたはGPU上のwhisper.cppで文字起こしされ、その後ファイルは削除されます。",
          "READMEによると、ネットワーク通信は初回起動時のWhisperモデルのダウンロードと、有効にした場合の音声区間検出モデルのダウンロードだけです。インストールコマンドとHomebrewもネットワークを使います。",
          "READMEによると、既定では何も保存されません。maxRecordingsを1〜100に設定すると、その件数の録音が.wavファイルとしてMac上に残ります。",
          "ウェブサイトは、アカウントもテレメトリーもないと述べています。このプロジェクトには独自のプライバシーポリシーも利用規約もないため、これらの記載はREADMEとサイトのFAQによるものです。",
          "音声入力ツールは、キーを押している間に話した内容をすべて処理し、使用中のアプリに入力します。READMEによると、マイクとアクセシビリティの権限が必要です。ほかの人の声が入る場合は、事前に同意と現地のルールを確認してください。これは法的助言ではありません。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**別の言語に`.en`モデルを使う。** 英語専用です。多言語モデルを選びます。",
          "**再インストール後、アクセシビリティがオンなのにキーが反応しない。** スイッチを一度オフにしてからオンにします。",
          "**Caps Lockをホットキーにする。** 押している間だけの録音には使えません。",
          "**設定ファイルを壊す。** JSONが不正、または値が未対応の場合、警告を出して既定値で動きます。ファイルを直して再起動します。",
          "**AirPodsで入力する。** macOSが音質の低いヘッドセット音声に切り替えることがあります。別のマイクで避けられます。"
        ],
        "note": "出典：[インストールガイド](https://github.com/human37/open-wispr/blob/main/docs/install-guide.md)と[README](https://github.com/human37/open-wispr#readme)。"
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "open-wisprと代替ツールの比較",
        "content": [
          "次の音声入力ツールもディレクトリに掲載しています。"
        ],
        "columns": [
          "ツール",
          "選ぶ目安",
          "価格"
        ],
        "rows": [
          {
            "ツール": "open-wispr",
            "選ぶ目安": "ターミナルで設定する、開発元によると無料のオープンソースMacツールがほしい",
            "価格": "無料（開発元による）"
          },
          {
            "ツール": "[Handy](/ja/power-local-llm/handy-review)",
            "選ぶ目安": "WindowsやLinuxでも使い、無料の音声入力がほしい",
            "価格": "無料"
          },
          {
            "ツール": "[FluidVoice](/ja/power-local-llm/fluidvoice-review)",
            "選ぶ目安": "Macだけを使い、別の無料音声入力アプリがほしい",
            "価格": "無料"
          },
          {
            "ツール": "[VoiceInk](/ja/power-local-llm/voiceink-review)",
            "選ぶ目安": "Macを使い、買い切り価格でもよい",
            "価格": "買い切り"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "open-wisprは無料ですか？",
            "a": "はい、リポジトリとウェブサイトによると無料です。ソースコードはMITライセンスで、サイトにはサブスクリプションも利用制限も有料プランもないと書かれています。任意のチップ用リンクがあります。"
          },
          {
            "q": "open-wisprはオフラインで使えますか？",
            "a": "開発元によると、文字起こし中にネットワーク通信はなく、READMEが挙げるのはモデルのダウンロードだけです。インストール、Homebrewによる更新、モデルのダウンロードにはネットワークが必要です。"
          },
          {
            "q": "open-wisprはどの言語に対応していますか？",
            "a": "READMEは、多言語のWhisperモデルで99言語に対応すると述べています。.enで終わるモデルは英語専用です。日本語で使うには、多言語モデルを選び、languageフィールドにISO 639-1コードのjaを指定します（autoも指定できます）。"
          },
          {
            "q": "open-wisprはIntel Macで動きますか？",
            "a": "サイトのFAQは「いいえ」としており、Apple Silicon（M1以降）のmacOS 13以降が対象で、Intel Macは非対応と述べています。リポジトリのllms.txtにはまだIntelの記載があるため、FAQとREADMEを基準にしてください。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "open-wisprは、開発元によると無料でMac上で文字起こしする、オープンソースのプッシュトゥトーク音声入力ツールを探していて、ターミナルでのインストールとJSON設定ファイルに抵抗がない、Apple Silicon搭載Macのユーザーに向いています。",
          "留意点：Windows、Linux、モバイル版はなく、インストールではウェブから取得したシェルスクリプトを実行します。また、個人開発者によるプロジェクトで、PromptQuorumはプライバシーポリシー、利用規約、運営企業の記載を見つけられませんでした。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[GitHub](https://github.com/human37/open-wispr) — README、ライセンス、インストールスクリプト。",
          "[リリース](https://github.com/human37/open-wispr/releases) — バージョン0.49.0。",
          "[モデル一覧](https://github.com/human37/open-wispr/blob/main/MODELS.md) — モデル、サイズ、言語。",
          "[インストールガイド](https://github.com/human37/open-wispr/blob/main/docs/install-guide.md) — 権限と設定。",
          "[ウェブサイト](https://open-wispr.com) — 機能、FAQ、プライバシーの記載。"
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
    "heroImage": "/images/open-wispr-review-hero-zh.webp",
    "title": "open-wispr 评测：免费免账号的 Mac 听写工具",
    "seoTitle": "open-wispr 评测：免费免账号的 Mac 听写工具",
    "intro": "open-wispr 是一款适用于 Apple Silicon Mac 的开源听写应用。据开发者称，它免费，Whisper 语音模型在 Mac 上运行：按住一个键说话，松开后文字就出现在光标处。本评测涵盖功能、隐私限制和替代方案。",
    "metaDescription": "open-wispr 评测：无需账号和订阅的免费 Mac 听写工具，据开发者称在本机转录。介绍安装设置步骤、可选模型与磁盘占用、常见错误以及可替代的工具。",
    "twitterDescription": "open-wispr 评测：无需账号和订阅的免费 Mac 听写工具，据开发者称在本机转录。介绍安装设置步骤、可选模型与磁盘占用、常见错误以及可替代的工具。",
    "audience": "使用 Apple Silicon Mac、想用开发者称为免费的开源工具在任何应用中听写的用户，也适合想了解开发者称哪些内容留在 Mac 上、哪些步骤会联网的读者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "open-wispr review",
    "targetKeywords": [
      "open-wispr 评测",
      "免费 mac 听写应用",
      "开源 whisper 听写 mac",
      "按键说话 听写 macos",
      "wispr flow 替代"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**open-wispr 是无需账号、无需订阅的免费 Mac 听写工具：据开发者称，它在你的 Mac 上转录，默认不保存录音，也没有遥测。** 按住一个键说话，松开后文字就出现在光标处。它通过 whisper.cpp 使用 Whisper 语音模型，需要 Apple Silicon 上的 macOS 13 或更高版本，源代码采用 MIT 许可。",
    "quickAnswerTop": {
      "zh": {
        "question": "open-wispr 会把我的语音发送到云端吗？",
        "answer": "据开发者称不会。README 说一切都在设备上运行，音频和文字都不会离开这台机器，官网 FAQ 则说转录期间没有网络请求。README 列出了两个例外：首次运行时下载 Whisper 模型，以及启用后下载语音活动检测模型。",
        "bullets": [
          "无需账号和订阅：据代码仓库和官网，免费且采用 MIT 许可。",
          "仅限 Mac：据官网，需要 Apple Silicon 上的 macOS 13 或更高版本。",
          "已读取的最新版本：0.49.0，发布于 2026年11月22日。"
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
        "label": "获取 open-wispr",
        "anchor": "get-it"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "open-wispr 能做什么",
        "anchor": "what-is-open-wispr"
      },
      {
        "label": "如何设置 open-wispr",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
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
        "label": "隐私与限制",
        "anchor": "privacy"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "替代方案",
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "open-wispr 是一款开源的 Mac 听写应用，据开发者称，它免费，并用 Whisper 模型在 Mac 上转录。"
          },
          {
            "type": "plain-terms",
            "text": "按住热键说话，松开后，文字会输入到当前应用的光标处。它通过基于 Homebrew 的命令安装，并在 JSON 文件中配置。"
          }
        ],
        "items": [
          "模型：通过 whisper.cpp 运行从 tiny 到 large-v3 的 Whisper，75 MB 至 3 GB；有仅限英语的 .en 模型，也有多语言模型。",
          "按键：默认是 Globe 键，也可换成其他键，支持按住说话或按一下切换。",
          "隐私：据开发者称，音频和文字不会离开 Mac；下载模型和安装需要联网。",
          "需要 macOS 13 或更高版本，据官网，仅支持 Apple Silicon 的 Mac；不支持 Intel Mac。",
          "已读取的最新版本：0.49.0，发布于 2026年11月22日。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测基于代码仓库和官网；PromptQuorum 没有实际上手测试 open-wispr，也没有检查它的网络流量。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 open-wispr",
        "content": [
          "**用 README 中的命令安装 open-wispr，该命令使用 Homebrew。** 据 README，脚本会安装应用、引导你授予权限、下载 Whisper 模型并启动服务。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[open-wispr.com](https://open-wispr.com)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 open-wispr](https://github.com/human37/open-wispr)"
          },
          {
            "项目": "版本发布",
            "链接": "[open-wispr 版本发布](https://github.com/human37/open-wispr/releases)"
          },
          {
            "项目": "安装指南",
            "链接": "[安装指南](https://github.com/human37/open-wispr/blob/main/docs/install-guide.md)"
          },
          {
            "项目": "模型列表",
            "链接": "[模型列表](https://github.com/human37/open-wispr/blob/main/MODELS.md)"
          },
          {
            "项目": "隐私说明",
            "链接": "[README 的 Privacy 部分](https://github.com/human37/open-wispr#privacy)"
          }
        ],
        "note": "安装命令会从代码仓库下载并运行一个 shell 脚本，如有疑虑请先阅读。发布页列出的是适用于 Apple Silicon 的 Homebrew 软件包，没有磁盘映像。README 称，Homebrew 6 或更高版本可能会询问你是否信任该软件包。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "open-wispr"
        ],
        "rows": [
          {
            "属性": "版本",
            "open-wispr": "0.49.0"
          },
          {
            "属性": "发布日期",
            "open-wispr": "2026年11月22日"
          },
          {
            "属性": "最近提交",
            "open-wispr": "2026年11月22日"
          },
          {
            "属性": "许可",
            "open-wispr": "MIT"
          },
          {
            "属性": "平台",
            "open-wispr": "macOS 13+，Apple Silicon"
          },
          {
            "属性": "处理位置",
            "open-wispr": "在 Mac 上（据开发者）"
          },
          {
            "属性": "价格",
            "open-wispr": "免费（据开发者）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-open-wispr",
        "title": "open-wispr 能做什么",
        "content": [
          "**open-wispr 是一款按键说话式听写工具：按住一个键说话，松开后，文字会输入到当前应用的光标处。** 如果没有聚焦的文本框，README 说文字会被复制到剪贴板，菜单栏中的 “Copy Last Dictation” 可再次复制。",
          "默认热键是 Globe 键；README 以右 Option 键和 F5 为例，并允许使用其他按键、组合键和多个热键。切换模式下，按一次开始录音，再按一次停止。其他选项包括口述标点、Whisper 提示词、自定义词典、可选的语音活动检测和提示音。",
          "菜单栏图标显示当前状态，例如空闲、录音、转录或下载模型。设置保存在主目录下的 JSON 文件中，官网说配置在终端中完成。把 maxRecordings 设为大于零后，应用会保留最近的录音，方便重新转录。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "如何设置 open-wispr",
        "content": [
          "**步骤依据[安装指南](https://github.com/human37/open-wispr/blob/main/docs/install-guide.md)。**"
        ],
        "numberedItems": [
          "如有疑虑请先阅读安装脚本，然后在终端运行 `curl -fsSL https://raw.githubusercontent.com/human37/open-wispr/main/scripts/install.sh | bash`。安装通过 Homebrew 完成。",
          "macOS 询问时允许使用麦克风。",
          "在“系统设置 → 隐私与安全性 → 辅助功能”中打开 OpenWispr，应用才能识别你的热键。",
          "等待默认模型（约 142 MB）下载一次。",
          "如果 Globe 键会打开表情符号面板，请在“系统设置 → 键盘”中把 🌐 键的动作设为“无操作”。",
          "按住 Globe 键说话，然后松开。要修改设置，请编辑 `~/.config/open-wispr/config.json` 并运行 `brew services restart open-wispr`。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "**Mac：** Apple Silicon（M1 或更新）并运行 macOS 13 或更高版本。",
          "**模型磁盘空间：** 默认的 base.en 为 142 MB；各模型从 75 MB 到 3 GB。",
          "**更小的文件：** 量化版本，例如 base.en-q5_1（57 MB）或 large-v3-turbo-q5_0（547 MB）。",
          "**最大模型：** 项目建议用 M1 Pro 或更高芯片运行 large-v3。",
          "**Voice Processing：** 这个可选的回声和降噪处理需要 macOS 14 或更高版本。"
        ],
        "note": "来源：[README](https://github.com/human37/open-wispr#readme) 和[模型列表](https://github.com/human37/open-wispr/blob/main/MODELS.md)。"
      },
      "details": {
        "id": "model-and-limits",
        "title": "模型与限制",
        "content": [
          "**open-wispr 通过 whisper.cpp 运行 Whisper 模型，并下载你选择的模型。** 默认是 base.en（142 MB）；README 列出了 75 MB 到 3 GB 的模型，以及占用约三分之一到一半磁盘和内存的量化版本。"
        ],
        "columns": [
          "项目",
          "项目方的说法",
          "限制"
        ],
        "rows": [
          {
            "项目": "模型",
            "项目方的说法": "tiny.en 到 large-v3；默认 base.en",
            "限制": "每个模型约 75 MB 至 3 GB"
          },
          {
            "项目": "语言",
            "项目方的说法": "多语言模型支持 99 种",
            "限制": ".en 模型仅限英语"
          },
          {
            "项目": "硬件",
            "项目方的说法": "Apple Silicon（M1+）与 Metal",
            "限制": "未给出内存需求；不支持 Intel Mac"
          },
          {
            "项目": "设备",
            "项目方的说法": "macOS 13 或更高版本",
            "限制": "没有 Windows、Linux 或移动版"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**用其他语言听写：** 在 `~/.config/open-wispr/config.json` 中设置 `\"modelSize\": \"base\"` 和 `\"language\": \"zh\"`，然后重启服务。",
          "**按一次而不是按住：** 设置 `\"toggleMode\": true`。",
          "**口述标点：** 设置 `\"spokenPunctuation\": true` 后说 “comma” 或 “period”。",
          "**找回之前的听写：** 把 `\"maxRecordings\"` 设为 1 到 100，然后使用菜单栏中的 “Recent Recordings”。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据开发者称，open-wispr 在 Mac 上转录，不向外发送音频或文字；安装和模型下载需要联网。** 以下要点来自 README 和官网。"
        ],
        "items": [
          "README 说，音频先录入临时文件，由 whisper.cpp 在 CPU 或 GPU 上转录，之后该文件会被删除。",
          "README 说，仅有的网络请求是首次运行时下载 Whisper 模型，以及启用后下载语音活动检测模型。安装命令和 Homebrew 也会联网。",
          "据 README，默认不保存任何内容；把 maxRecordings 设为 1 到 100 后，会在你的 Mac 上以 .wav 文件保留相应数量的录音。",
          "官网说没有账号，也没有遥测。该项目没有自己的隐私政策或使用条款，因此这些说法来自 README 和官网 FAQ。",
          "听写工具会处理你按住按键期间说的所有内容，并输入到你正在使用的应用；据 README，它需要麦克风和辅助功能权限。如果有其他人在说话，请先确认同意和当地规定；这不构成法律建议。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**用 `.en` 模型听写其他语言。** 这类模型仅限英语，请换成多语言模型。",
          "**重装后辅助功能显示已打开，但热键没反应。** 把开关关掉再打开。",
          "**把大写锁定键设为热键。** 它无法用于按住说话。",
          "**改坏了配置文件。** JSON 无效或值不受支持时，应用会给出警告并使用默认值；修好文件后重启。",
          "**用 AirPods 听写。** macOS 可能把它切换到音质较低的耳机模式；换一个麦克风即可避免。"
        ],
        "note": "来源：[安装指南](https://github.com/human37/open-wispr/blob/main/docs/install-guide.md) 和 [README](https://github.com/human37/open-wispr#readme)。"
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "open-wispr 与替代方案对比",
        "content": [
          "以下听写工具也收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合选它的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "open-wispr",
            "适合选它的情况": "想要在终端中配置的开源 Mac 工具，据开发者称免费",
            "价格": "免费（据开发者）"
          },
          {
            "工具": "[Handy](/zh/power-local-llm/handy-review)",
            "适合选它的情况": "同时使用 Windows 或 Linux，想要免费听写",
            "价格": "免费"
          },
          {
            "工具": "[FluidVoice](/zh/power-local-llm/fluidvoice-review)",
            "适合选它的情况": "只用 Mac，想再找一款免费听写应用",
            "价格": "免费"
          },
          {
            "工具": "[VoiceInk](/zh/power-local-llm/voiceink-review)",
            "适合选它的情况": "使用 Mac，可以接受一次性买断价格",
            "价格": "买断"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "open-wispr 免费吗？",
            "a": "是的，据代码仓库和官网：源代码采用 MIT 许可，官网说没有订阅、使用限制或高级版。另提供一个可选的打赏链接。"
          },
          {
            "q": "open-wispr 可以离线使用吗？",
            "a": "据开发者称，转录时没有网络请求；README 只列出了模型下载。安装、通过 Homebrew 更新以及下载模型需要联网。"
          },
          {
            "q": "open-wispr 支持哪些语言？",
            "a": "README 说通过多语言 Whisper 模型支持 99 种语言。以 .en 结尾的模型仅限英语；要用其他语言，请选择多语言模型，并把 language 字段设为 ISO 639-1 代码，例如 de 或 fr，或设为 auto。"
          },
          {
            "q": "open-wispr 能在 Intel Mac 上运行吗？",
            "a": "官网 FAQ 的回答是不能：它列出的是 macOS 13 或更高版本的 Apple Silicon（M1 或更新），并说明不支持 Intel Mac。仓库里的 llms.txt 仍提到 Intel，因此请以 FAQ 和 README 为准。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "open-wispr 适合使用 Apple Silicon Mac、想要一款据开发者称免费且在 Mac 上转录的开源按键说话听写工具，并且能接受终端安装和 JSON 设置文件的用户。",
          "保留意见：没有 Windows、Linux 或移动版，安装时会运行一个来自网络的 shell 脚本，而且项目由个人开发者运营，PromptQuorum 没有找到隐私政策、使用条款，也没有找到所列公司。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/human37/open-wispr) — README、许可和安装脚本。",
          "[版本发布](https://github.com/human37/open-wispr/releases) — 0.49.0 版。",
          "[模型列表](https://github.com/human37/open-wispr/blob/main/MODELS.md) — 模型、大小和语言。",
          "[安装指南](https://github.com/human37/open-wispr/blob/main/docs/install-guide.md) — 权限与设置。",
          "[官网](https://open-wispr.com) — 功能、FAQ 和隐私说明。"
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
    "heroImage": "/images/open-wispr-review-hero-pt.webp",
    "title": "open-wispr: análise do ditado grátis no Mac sem conta",
    "seoTitle": "open-wispr: análise do ditado grátis no Mac sem conta",
    "intro": "O open-wispr é um app de ditado de código aberto para Macs com Apple Silicon. Segundo o desenvolvedor, ele é gratuito e um modelo de voz Whisper roda no Mac: você segura uma tecla, fala e a solta, e o texto aparece no cursor. Esta análise cobre recursos, limites de privacidade e alternativas.",
    "metaDescription": "open-wispr, análise: ditado grátis no Mac, sem conta nem assinatura, no próprio Mac segundo o desenvolvedor. Instalação, modelos, erros e alternativas.",
    "twitterDescription": "open-wispr, análise: ditado grátis no Mac, sem conta nem assinatura, no próprio Mac segundo o desenvolvedor. Instalação, modelos, erros e alternativas.",
    "audience": "Usuários de Mac com Apple Silicon que querem ditar em qualquer app com uma ferramenta de código aberto que o desenvolvedor descreve como gratuita e saber o que, segundo o desenvolvedor, fica no Mac e quais etapas usam a rede.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "open-wispr review",
    "targetKeywords": [
      "análise open-wispr",
      "app de ditado grátis mac",
      "ditado whisper código aberto mac",
      "ditado apertar para falar macos",
      "alternativa ao wispr flow"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O open-wispr é um ditado gratuito para Mac, sem conta e sem assinatura: segundo o desenvolvedor, ele transcreve no seu Mac, não guarda gravações por padrão e não tem telemetria.** Você segura uma tecla, fala e a solta, e o texto aparece no cursor. Ele usa o modelo de voz Whisper por meio do whisper.cpp, exige macOS 13 ou posterior em Apple Silicon e o código-fonte tem licença MIT.",
    "quickAnswerTop": {
      "pt": {
        "question": "O open-wispr envia minha voz para a nuvem?",
        "answer": "Não, segundo o desenvolvedor. O README diz que tudo roda no dispositivo e que nenhum áudio nem texto sai da máquina, e o FAQ do site diz que não há requisições de rede durante a transcrição. O README cita duas exceções: o download do modelo Whisper na primeira execução e o modelo de detecção de voz, se você o ativar.",
        "bullets": [
          "Sem conta e sem assinatura: gratuito e com licença MIT, segundo o repositório e o site.",
          "Só Mac: macOS 13 ou posterior em Apple Silicon, segundo o site.",
          "Última versão lida: 0.49.0, publicada em 22 de novembro de 2026."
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
        "label": "Obter o open-wispr",
        "anchor": "get-it"
      },
      {
        "label": "Em resumo",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que o open-wispr faz",
        "anchor": "what-is-open-wispr"
      },
      {
        "label": "Como configurar o open-wispr",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O open-wispr é um app de ditado de código aberto para Mac que, segundo o desenvolvedor, é gratuito e transcreve no Mac com um modelo Whisper."
          },
          {
            "type": "plain-terms",
            "text": "Você segura um atalho, fala e o solta, e o texto é digitado no cursor do app ativo. A instalação usa um comando baseado em Homebrew e a configuração fica em um arquivo JSON."
          }
        ],
        "items": [
          "Modelos: Whisper de tiny a large-v3 pelo whisper.cpp, de 75 MB a 3 GB; modelos .en só em inglês ou multilíngues.",
          "Tecla: a tecla Globe por padrão ou outra, para segurar e falar ou para apertar uma vez e alternar.",
          "Privacidade: segundo o desenvolvedor, nenhum áudio nem texto sai do Mac; o download do modelo e a instalação usam a rede.",
          "Exige macOS 13 ou posterior e, segundo o site, um Mac com Apple Silicon; Macs Intel não são compatíveis.",
          "Última versão lida: 0.49.0, publicada em 22 de novembro de 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia no repositório e no site; a PromptQuorum não testou o open-wispr na prática nem inspecionou o tráfego de rede."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o open-wispr",
        "content": [
          "**Instale o open-wispr com o comando do README, que usa o Homebrew.** Segundo o README, o script instala o app, orienta nas permissões, baixa o modelo Whisper e inicia o serviço."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[open-wispr.com](https://open-wispr.com)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[open-wispr no GitHub](https://github.com/human37/open-wispr)"
          },
          {
            "Item": "Versões",
            "Link": "[Versões do open-wispr](https://github.com/human37/open-wispr/releases)"
          },
          {
            "Item": "Guia de instalação",
            "Link": "[Guia de instalação](https://github.com/human37/open-wispr/blob/main/docs/install-guide.md)"
          },
          {
            "Item": "Lista de modelos",
            "Link": "[Lista de modelos](https://github.com/human37/open-wispr/blob/main/MODELS.md)"
          },
          {
            "Item": "Declaração de privacidade",
            "Link": "[README, seção Privacy](https://github.com/human37/open-wispr#privacy)"
          }
        ],
        "note": "O comando de instalação baixa e executa um script de shell do repositório; leia-o antes se tiver dúvidas. A página de versões lista um pacote Homebrew para Apple Silicon e nenhuma imagem de disco. O README diz que o Homebrew 6 ou posterior pode pedir que você confie no pacote."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Em resumo",
        "columns": [
          "Atributo",
          "open-wispr"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "open-wispr": "0.49.0"
          },
          {
            "Atributo": "Publicada",
            "open-wispr": "22 de novembro de 2026"
          },
          {
            "Atributo": "Último commit",
            "open-wispr": "22 de novembro de 2026"
          },
          {
            "Atributo": "Licença",
            "open-wispr": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "open-wispr": "macOS 13+, Apple Silicon"
          },
          {
            "Atributo": "Processamento",
            "open-wispr": "No Mac, segundo o desenvolvedor"
          },
          {
            "Atributo": "Preço",
            "open-wispr": "Grátis, segundo o desenvolvedor"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-open-wispr",
        "title": "O que o open-wispr faz",
        "content": [
          "**O open-wispr é uma ferramenta de ditado de apertar para falar: você segura uma tecla, fala, a solta e o texto é digitado no cursor do app ativo.** Se nenhum campo de texto estiver em foco, o README diz que o texto é copiado para a área de transferência, e “Copy Last Dictation” na barra de menus o copia de novo.",
          "A tecla padrão é a Globe; o README cita Option direita e F5 como exemplos e permite outras teclas, combinações e vários atalhos. O modo de alternância inicia e para a gravação com um toque. Outras opções são pontuação falada, um prompt do Whisper, um dicionário personalizado, detecção de atividade de voz opcional e sons de aviso.",
          "Um ícone na barra de menus mostra o estado, como inativo, gravando, transcrevendo ou baixando um modelo. As configurações ficam em um arquivo JSON na pasta pessoal, e o site diz que a configuração é feita no terminal. Com maxRecordings acima de zero, o app guarda gravações recentes para você transcrevê-las de novo."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o open-wispr",
        "content": [
          "**Os passos seguem o [guia de instalação](https://github.com/human37/open-wispr/blob/main/docs/install-guide.md).**"
        ],
        "numberedItems": [
          "Se tiver dúvidas, leia antes o script de instalação e depois execute `curl -fsSL https://raw.githubusercontent.com/human37/open-wispr/main/scripts/install.sh | bash` no terminal. A instalação é feita pelo Homebrew.",
          "Permita o acesso ao microfone quando o macOS pedir.",
          "Ative o OpenWispr em Ajustes do Sistema → Privacidade e Segurança → Acessibilidade, para o app detectar o seu atalho.",
          "Aguarde o download único do modelo padrão (cerca de 142 MB).",
          "Se a tecla Globe abrir o seletor de emojis, em Ajustes do Sistema → Teclado defina a ação da tecla 🌐 como “Não fazer nada”.",
          "Segure a tecla Globe, fale e solte. Para mudar configurações, edite `~/.config/open-wispr/config.json` e execute `brew services restart open-wispr`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Mac:** Apple Silicon (M1 ou posterior) com macOS 13 ou posterior.",
          "**Espaço para modelos:** 142 MB para o base.en, o padrão; de 75 MB a 3 GB por modelo.",
          "**Arquivos menores:** variantes quantizadas como base.en-q5_1 (57 MB) ou large-v3-turbo-q5_0 (547 MB).",
          "**Maior modelo:** para o large-v3, o projeto recomenda um M1 Pro ou superior.",
          "**Voice Processing:** esse ajuste opcional de eco e ruído exige macOS 14 ou posterior."
        ],
        "note": "Fontes: [README](https://github.com/human37/open-wispr#readme) e [lista de modelos](https://github.com/human37/open-wispr/blob/main/MODELS.md)."
      },
      "details": {
        "id": "model-and-limits",
        "title": "Modelos e limites",
        "content": [
          "**O open-wispr executa modelos Whisper pelo whisper.cpp e baixa o modelo que você escolher.** O padrão é o base.en (142 MB); o README lista modelos de 75 MB a 3 GB e variantes quantizadas que usam cerca de um terço a metade do disco e da memória."
        ],
        "columns": [
          "Item",
          "O que o projeto diz",
          "Limite"
        ],
        "rows": [
          {
            "Item": "Modelos",
            "O que o projeto diz": "De tiny.en a large-v3; padrão base.en",
            "Limite": "De 75 MB a 3 GB por modelo"
          },
          {
            "Item": "Idiomas",
            "O que o projeto diz": "99 com modelos multilíngues",
            "Limite": "Modelos .en só em inglês"
          },
          {
            "Item": "Hardware",
            "O que o projeto diz": "Apple Silicon (M1+) com Metal",
            "Limite": "Sem dado de RAM; sem Macs Intel"
          },
          {
            "Item": "Dispositivos",
            "O que o projeto diz": "macOS 13 ou posterior",
            "Limite": "Sem Windows, Linux nem app móvel"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Ditar em outro idioma:** defina `\"modelSize\": \"base\"` e `\"language\": \"pt\"` (ou o código do seu idioma) em `~/.config/open-wispr/config.json` e reinicie.",
          "**Tocar uma vez em vez de segurar:** defina `\"toggleMode\": true`.",
          "**Falar a pontuação:** com `\"spokenPunctuation\": true`, diga “comma” ou “period”.",
          "**Recuperar um ditado antigo:** defina `\"maxRecordings\"` entre 1 e 100 e use “Recent Recordings” na barra de menus."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo o desenvolvedor, o open-wispr transcreve no Mac e não envia áudio nem texto para fora; a instalação e os downloads de modelos usam a rede.** Os pontos abaixo vêm do README e do site."
        ],
        "items": [
          "O README diz que o áudio é gravado em um arquivo temporário, transcrito pelo whisper.cpp na sua CPU ou GPU e que o arquivo é apagado depois.",
          "O README diz que as únicas requisições de rede são o download do modelo Whisper na primeira execução e o do modelo de detecção de voz, se você o ativar. O comando de instalação e o Homebrew também usam a rede.",
          "Por padrão nada é guardado, segundo o README; com maxRecordings de 1 a 100, o app mantém essa quantidade de gravações como arquivos .wav no seu Mac.",
          "O site diz que não há contas nem telemetria. O projeto não tem política de privacidade nem termos próprios, então essas afirmações vêm do README e do FAQ do site.",
          "Uma ferramenta de ditado processa tudo o que você diz enquanto segura a tecla e digita no app em uso; segundo o README, ela precisa das permissões de Microfone e Acessibilidade. Se outras pessoas estiverem falando, verifique antes o consentimento e as regras locais; isto não é aconselhamento jurídico."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Usar um modelo `.en` para outro idioma.** Esses modelos são só em inglês; escolha o multilíngue.",
          "**A Acessibilidade aparece ativada, mas o atalho não responde após reinstalar.** Desligue e ligue a chave de novo.",
          "**Escolher Caps Lock como atalho.** Ela não serve para segurar e falar.",
          "**Quebrar o arquivo de configuração.** Com JSON inválido ou valores não suportados, o app avisa e usa os padrões; corrija o arquivo e reinicie.",
          "**Ditar com AirPods.** O macOS pode colocá-los no modo de fone com qualidade menor; outro microfone evita isso."
        ],
        "note": "Fontes: [guia de instalação](https://github.com/human37/open-wispr/blob/main/docs/install-guide.md) e [README](https://github.com/human37/open-wispr#readme)."
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "open-wispr frente às alternativas",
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
            "Ferramenta": "open-wispr",
            "Escolha quando": "Você quer uma ferramenta de código aberto para Mac, gratuita segundo o desenvolvedor, configurada no terminal",
            "Preço": "Grátis, segundo o desenvolvedor"
          },
          {
            "Ferramenta": "[Handy](/pt/power-local-llm/handy-review)",
            "Escolha quando": "Você também usa Windows ou Linux e quer ditado gratuito",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[FluidVoice](/pt/power-local-llm/fluidvoice-review)",
            "Escolha quando": "Você usa só um Mac e quer outro app de ditado gratuito",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[VoiceInk](/pt/power-local-llm/voiceink-review)",
            "Escolha quando": "Você usa um Mac e aceita um preço único",
            "Preço": "Preço único"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O open-wispr é gratuito?",
            "a": "Sim, segundo o repositório e o site: o código-fonte tem licença MIT e o site diz que não há assinaturas, limites de uso nem plano premium. Há um link opcional de gorjeta."
          },
          {
            "q": "O open-wispr funciona offline?",
            "a": "Segundo o desenvolvedor, a transcrição não faz requisições de rede; o README cita apenas os downloads de modelos. Instalar, atualizar pelo Homebrew e baixar um modelo exigem rede."
          },
          {
            "q": "Quais idiomas o open-wispr suporta?",
            "a": "O README diz 99 idiomas pelos modelos Whisper multilíngues. Modelos terminados em .en são só em inglês; para outro idioma, escolha um modelo multilíngue e defina o campo language com um código ISO 639-1, como pt ou fr, ou como auto."
          },
          {
            "q": "O open-wispr roda em Macs Intel?",
            "a": "O FAQ do site diz que não: ele indica Apple Silicon (M1 ou posterior) com macOS 13 ou posterior e afirma que Macs Intel não são compatíveis. O arquivo llms.txt do repositório ainda menciona Intel, então confie no FAQ e no README."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O open-wispr serve a usuários de Mac com Apple Silicon que querem uma ferramenta de ditado de apertar para falar e de código aberto que, segundo o desenvolvedor, é gratuita e transcreve no Mac, e que se sentem à vontade com uma instalação pelo terminal e um arquivo de configuração JSON.",
          "As ressalvas: não há versão para Windows, Linux ou celular, a instalação executa um script de shell baixado da web e o projeto é mantido por um desenvolvedor individual, e a PromptQuorum não encontrou política de privacidade, termos nem empresa indicada."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/human37/open-wispr) — README, licença e script de instalação.",
          "[Versões](https://github.com/human37/open-wispr/releases) — versão 0.49.0.",
          "[Lista de modelos](https://github.com/human37/open-wispr/blob/main/MODELS.md) — modelos, tamanhos e idiomas.",
          "[Guia de instalação](https://github.com/human37/open-wispr/blob/main/docs/install-guide.md) — permissões e configuração.",
          "[Site](https://open-wispr.com) — recursos, FAQ e declarações de privacidade."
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
    "heroImage": "/images/open-wispr-review-hero-ar.webp",
    "title": "مراجعة open-wispr: إملاء مجاني لماك من دون حساب",
    "seoTitle": "مراجعة open-wispr: إملاء مجاني لماك من دون حساب",
    "intro": "open-wispr تطبيق إملاء مفتوح المصدر لأجهزة ماك بمعالج Apple Silicon. وبحسب المطوّر هو مجاني ويعمل نموذج الكلام Whisper على جهاز ماك: تضغط على مفتاح وتتحدث ثم تتركه فيظهر النص عند المؤشر. تتناول المراجعة الميزات وحدود الخصوصية والبدائل.",
    "metaDescription": "مراجعة open-wispr: إملاء مجاني لماك من دون حساب أو اشتراك، ويعمل بحسب المطوّر على جهازك. خطوات الإعداد والنماذج والأخطاء الشائعة والبدائل.",
    "twitterDescription": "مراجعة open-wispr: إملاء مجاني لماك من دون حساب أو اشتراك، ويعمل بحسب المطوّر على جهازك. خطوات الإعداد والنماذج والأخطاء الشائعة والبدائل.",
    "audience": "مستخدمو ماك بمعالج Apple Silicon الذين يريدون الإملاء في أي تطبيق بأداة مفتوحة المصدر يصفها المطوّر بأنها مجانية، ويريدون معرفة ما يبقى على الجهاز بحسب المطوّر وأي الخطوات تستخدم الشبكة.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "open-wispr review",
    "targetKeywords": [
      "مراجعة open-wispr",
      "تطبيق إملاء مجاني ماك",
      "إملاء whisper مفتوح المصدر ماك",
      "إملاء بالضغط والتحدث macos",
      "بديل wispr flow"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**open-wispr إملاء مجاني لماك من دون حساب ولا اشتراك: بحسب المطوّر يفرّغ الكلام على جهازك، ولا يحتفظ بأي تسجيلات افتراضيًا، ولا يرسل بيانات قياس.** تضغط على مفتاح وتتحدث ثم تتركه فيظهر النص عند المؤشر. يستخدم نموذج الكلام Whisper عبر whisper.cpp، ويتطلب macOS 13 أو أحدث على Apple Silicon، وشيفرته المصدرية بترخيص MIT.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يرسل open-wispr صوتي إلى السحابة؟",
        "answer": "ليس بحسب المطوّر. يقول ملف README إن كل شيء يعمل على الجهاز وإن لا صوت ولا نص يغادر الجهاز، وتذكر الأسئلة الشائعة في الموقع أنه لا توجد طلبات شبكة أثناء التفريغ. ويذكر README استثناءين: تنزيل نموذج Whisper عند أول تشغيل، ونموذج اكتشاف الكلام إذا فعّلته.",
        "bullets": [
          "لا حساب ولا اشتراك: مجاني وبترخيص MIT بحسب المستودع والموقع.",
          "لماك فقط: macOS 13 أو أحدث على Apple Silicon، بحسب الموقع.",
          "آخر إصدار تمت قراءته: 0.49.0، نُشر في 22 نوفمبر 2026."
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
        "label": "الحصول على open-wispr",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله open-wispr",
        "anchor": "what-is-open-wispr"
      },
      {
        "label": "إعداد open-wispr",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "النماذج والحدود",
        "anchor": "model-and-limits"
      },
      {
        "label": "أمثلة الاستخدام",
        "anchor": "usage-examples"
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "open-wispr تطبيق إملاء مفتوح المصدر لماك، وبحسب المطوّر هو مجاني ويفرّغ الكلام على الجهاز بنموذج Whisper."
          },
          {
            "type": "plain-terms",
            "text": "تضغط على مفتاح اختصار وتتحدث ثم تتركه فيُكتب النص عند المؤشر في التطبيق النشط. يُثبَّت بأمر يعتمد على Homebrew ويُضبط في ملف JSON."
          }
        ],
        "items": [
          "النماذج: Whisper من tiny إلى large-v3 عبر whisper.cpp، من 75 MB إلى 3 GB؛ نماذج .en للإنجليزية فقط أو نماذج متعددة اللغات.",
          "المفتاح: مفتاح Globe افتراضيًا أو مفتاح آخر، إما بالضغط المستمر أو بضغطة واحدة للتبديل.",
          "الخصوصية: بحسب المطوّر لا يغادر الصوت ولا النص جهاز ماك؛ تنزيل النموذج والتثبيت يستخدمان الشبكة.",
          "يتطلب macOS 13 أو أحدث، وبحسب الموقع جهاز ماك بمعالج Apple Silicon؛ أجهزة ماك بمعالج Intel غير مدعومة.",
          "آخر إصدار تمت قراءته: 0.49.0، نُشر في 22 نوفمبر 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى المستودع والموقع؛ لم تختبر PromptQuorum تطبيق open-wispr عمليًا ولم تفحص حركة الشبكة."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على open-wispr",
        "content": [
          "**ثبّت open-wispr بالأمر الموجود في README، وهو يستخدم Homebrew.** بحسب README يثبّت السكربت التطبيق ويرشدك في الأذونات وينزّل نموذج Whisper ويشغّل الخدمة."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع",
            "الرابط": "[open-wispr.com](https://open-wispr.com)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[open-wispr على GitHub](https://github.com/human37/open-wispr)"
          },
          {
            "العنصر": "الإصدارات",
            "الرابط": "[إصدارات open-wispr](https://github.com/human37/open-wispr/releases)"
          },
          {
            "العنصر": "دليل التثبيت",
            "الرابط": "[دليل التثبيت](https://github.com/human37/open-wispr/blob/main/docs/install-guide.md)"
          },
          {
            "العنصر": "قائمة النماذج",
            "الرابط": "[قائمة النماذج](https://github.com/human37/open-wispr/blob/main/MODELS.md)"
          },
          {
            "العنصر": "بيان الخصوصية",
            "الرابط": "[README، قسم Privacy](https://github.com/human37/open-wispr#privacy)"
          }
        ],
        "note": "ينزّل أمر التثبيت سكربت shell من المستودع ويشغّله، فاقرأه أولًا إن كنت غير متأكد. تعرض صفحة الإصدارات حزمة Homebrew لـ Apple Silicon ولا تعرض صورة قرص. يقول README إن Homebrew 6 أو أحدث قد يطلب منك الوثوق بالحزمة."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "السمة",
          "open-wispr"
        ],
        "rows": [
          {
            "السمة": "الإصدار",
            "open-wispr": "0.49.0"
          },
          {
            "السمة": "تاريخ النشر",
            "open-wispr": "22 نوفمبر 2026"
          },
          {
            "السمة": "آخر commit",
            "open-wispr": "22 نوفمبر 2026"
          },
          {
            "السمة": "الترخيص",
            "open-wispr": "MIT"
          },
          {
            "السمة": "المنصة",
            "open-wispr": "macOS 13+، Apple Silicon"
          },
          {
            "السمة": "المعالجة",
            "open-wispr": "على ماك، بحسب المطوّر"
          },
          {
            "السمة": "السعر",
            "open-wispr": "مجاني، بحسب المطوّر"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-open-wispr",
        "title": "ما الذي يفعله open-wispr",
        "content": [
          "**open-wispr أداة إملاء بالضغط والتحدث: تضغط على مفتاح وتتحدث ثم تتركه فيُكتب النص عند المؤشر في التطبيق النشط.** إذا لم يكن هناك حقل نص نشط فيقول README إن النص يُنسخ إلى الحافظة، وتنسخه «Copy Last Dictation» في شريط القوائم مرة أخرى.",
          "مفتاح الاختصار الافتراضي هو Globe؛ يذكر README مفتاحي Option الأيمن وF5 مثالين ويسمح بمفاتيح أخرى وتركيبات مفاتيح وعدة اختصارات. يبدأ وضع التبديل التسجيل ويوقفه بضغطة واحدة لكل منهما. ومن الخيارات الأخرى علامات الترقيم المنطوقة، وprompt لـ Whisper، وقاموس مخصص، واكتشاف نشاط الكلام الاختياري، وأصوات التنبيه.",
          "تعرض أيقونة في شريط القوائم الحالة، مثل الخمول أو التسجيل أو التفريغ أو تنزيل نموذج. توجد الإعدادات في ملف JSON داخل مجلد المستخدم، ويقول الموقع إن الضبط يتم في الطرفية. عند ضبط maxRecordings على قيمة أكبر من صفر يحتفظ التطبيق بتسجيلات حديثة لتتمكن من إعادة تفريغها."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "إعداد open-wispr",
        "content": [
          "**تتبع هذه الخطوات [دليل التثبيت](https://github.com/human37/open-wispr/blob/main/docs/install-guide.md).**"
        ],
        "numberedItems": [
          "إن كنت غير متأكد فاقرأ سكربت التثبيت أولًا، ثم شغّل `curl -fsSL https://raw.githubusercontent.com/human37/open-wispr/main/scripts/install.sh | bash` في الطرفية. يتم التثبيت عبر Homebrew.",
          "اسمح باستخدام الميكروفون عندما يطلب macOS ذلك.",
          "فعّل OpenWispr من إعدادات النظام ← الخصوصية والأمن ← إمكانية الوصول، ليتعرّف التطبيق على مفتاح الاختصار.",
          "انتظر تنزيل النموذج الافتراضي (نحو 142 MB) مرة واحدة.",
          "إذا كان مفتاح Globe يفتح منتقي الرموز التعبيرية فاضبط إجراء المفتاح 🌐 من إعدادات النظام ← لوحة المفاتيح على عدم تنفيذ أي شيء.",
          "اضغط مفتاح Globe وتحدث ثم اتركه. لتغيير الإعدادات عدّل `~/.config/open-wispr/config.json` وشغّل `brew services restart open-wispr`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "**الجهاز:** ماك بمعالج Apple Silicon (M1 أو أحدث) مع macOS 13 أو أحدث.",
          "**مساحة النماذج:** 142 MB للنموذج الافتراضي base.en، ويتراوح حجم النموذج بين 75 MB و3 GB.",
          "**ملفات أصغر:** نسخ مكمّاة مثل base.en-q5_1 (57 MB) أو large-v3-turbo-q5_0 (547 MB).",
          "**أكبر نموذج:** يوصي المشروع بمعالج M1 Pro أو أفضل لنموذج large-v3.",
          "**Voice Processing:** خيار اختياري لمعالجة الصدى والضجيج يتطلب macOS 14 أو أحدث."
        ],
        "note": "المصادر: [README](https://github.com/human37/open-wispr#readme) و[قائمة النماذج](https://github.com/human37/open-wispr/blob/main/MODELS.md)."
      },
      "details": {
        "id": "model-and-limits",
        "title": "النماذج والحدود",
        "content": [
          "**يشغّل open-wispr نماذج Whisper عبر whisper.cpp وينزّل النموذج الذي تختاره.** النموذج الافتراضي هو base.en (142 MB)؛ ويذكر README نماذج من 75 MB إلى 3 GB ونسخًا مكمّاة تستخدم نحو ثلث إلى نصف مساحة القرص والذاكرة."
        ],
        "columns": [
          "العنصر",
          "ما يقوله المشروع",
          "الحد"
        ],
        "rows": [
          {
            "العنصر": "النماذج",
            "ما يقوله المشروع": "من tiny.en إلى large-v3؛ الافتراضي base.en",
            "الحد": "نحو 75 MB إلى 3 GB لكل نموذج"
          },
          {
            "العنصر": "اللغات",
            "ما يقوله المشروع": "99 مع النماذج متعددة اللغات",
            "الحد": "نماذج .en للإنجليزية فقط"
          },
          {
            "العنصر": "العتاد",
            "ما يقوله المشروع": "Apple Silicon (M1+) مع Metal",
            "الحد": "لا رقم للذاكرة؛ لا Intel"
          },
          {
            "العنصر": "الأجهزة",
            "ما يقوله المشروع": "macOS 13 أو أحدث",
            "الحد": "لا ويندوز ولا لينكس ولا تطبيق جوال"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**الإملاء بلغة أخرى:** اضبط `\"modelSize\": \"base\"` و`\"language\": \"ar\"` في `~/.config/open-wispr/config.json` ثم أعد التشغيل.",
          "**ضغطة واحدة بدل الاستمرار بالضغط:** اضبط `\"toggleMode\": true`.",
          "**نطق علامات الترقيم:** مع `\"spokenPunctuation\": true` قل «comma» أو «period».",
          "**استرجاع إملاء سابق:** اضبط `\"maxRecordings\"` بين 1 و100 ثم استخدم «Recent Recordings» في شريط القوائم."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**بحسب المطوّر يفرّغ open-wispr الكلام على ماك ولا يرسل صوتًا ولا نصًا إلى الخارج؛ أما التثبيت وتنزيل النماذج فيستخدمان الشبكة.** النقاط التالية من README والموقع."
        ],
        "items": [
          "يقول README إن الصوت يُسجَّل في ملف مؤقت ويفرّغه whisper.cpp على المعالج أو بطاقة الرسوميات ثم يُحذف الملف.",
          "يقول README إن طلبات الشبكة الوحيدة هي تنزيل نموذج Whisper عند أول تشغيل وتنزيل نموذج اكتشاف الكلام إذا فعّلته. ويستخدم أمر التثبيت وHomebrew الشبكة أيضًا.",
          "لا يُحفظ شيء افتراضيًا بحسب README؛ وعند ضبط maxRecordings بين 1 و100 يحتفظ التطبيق بهذا العدد من التسجيلات كملفات .wav على جهازك.",
          "يقول الموقع إنه لا حسابات ولا قياس عن بُعد. ليس للمشروع سياسة خصوصية ولا شروط خاصة به، لذا تأتي هذه الأقوال من README والأسئلة الشائعة في الموقع.",
          "أداة الإملاء تعالج كل ما تقوله أثناء الضغط على المفتاح وتكتب في التطبيق الذي تستخدمه؛ وبحسب README تحتاج إذني الميكروفون وإمكانية الوصول. إذا كان آخرون يتحدثون فتحقق أولًا من الموافقة والقواعد المحلية؛ هذا ليس استشارة قانونية."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**استخدام نموذج `.en` للغة أخرى.** هذه النماذج للإنجليزية فقط؛ اختر النموذج متعدد اللغات.",
          "**إمكانية الوصول مفعّلة بعد إعادة التثبيت لكن المفتاح لا يستجيب.** أطفئ المفتاح ثم شغّله من جديد.",
          "**اختيار Caps Lock مفتاحًا للاختصار.** لا يصلح للضغط المستمر أثناء الكلام.",
          "**إفساد ملف الإعدادات.** عند وجود JSON غير صالح أو قيم غير مدعومة ينبّه التطبيق ويعمل بالقيم الافتراضية؛ أصلح الملف وأعد التشغيل.",
          "**الإملاء عبر AirPods.** قد يحوّلها macOS إلى وضع سماعة الرأس بجودة أقل؛ استخدام ميكروفون آخر يتجنب ذلك."
        ],
        "note": "المصادر: [دليل التثبيت](https://github.com/human37/open-wispr/blob/main/docs/install-guide.md) و[README](https://github.com/human37/open-wispr#readme)."
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "open-wispr مقابل البدائل",
        "content": [
          "أدوات الإملاء التالية موجودة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "open-wispr",
            "اخترها عندما": "تريد أداة ماك مفتوحة المصدر، مجانية بحسب المطوّر، تضبطها في الطرفية",
            "السعر": "مجاني، بحسب المطوّر"
          },
          {
            "الأداة": "[Handy](/ar/power-local-llm/handy-review)",
            "اخترها عندما": "تستخدم ويندوز أو لينكس أيضًا وتريد إملاءً مجانيًا",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[FluidVoice](/ar/power-local-llm/fluidvoice-review)",
            "اخترها عندما": "تستخدم ماك فقط وتريد تطبيق إملاء مجانيًا آخر",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[VoiceInk](/ar/power-local-llm/voiceink-review)",
            "اخترها عندما": "تستخدم ماك وتقبل سعرًا يُدفع مرة واحدة",
            "السعر": "مرة واحدة"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل open-wispr مجاني؟",
            "a": "نعم، بحسب المستودع والموقع: الشيفرة المصدرية بترخيص MIT ويقول الموقع إنه لا اشتراكات ولا حدود استخدام ولا فئة مدفوعة. ويُعرض رابط اختياري للإكرامية."
          },
          {
            "q": "هل يعمل open-wispr دون اتصال؟",
            "a": "بحسب المطوّر لا يُجري التفريغ أي طلبات شبكة؛ ولا يذكر README سوى تنزيلات النماذج. أما التثبيت والتحديث عبر Homebrew وتنزيل نموذج فتحتاج إلى الشبكة."
          },
          {
            "q": "ما اللغات التي يدعمها open-wispr؟",
            "a": "يذكر README دعم 99 لغة عبر نماذج Whisper متعددة اللغات. النماذج المنتهية بـ .en للإنجليزية فقط؛ ولاستخدام لغة أخرى اختر نموذجًا متعدد اللغات واضبط الحقل language على رمز ISO 639-1 مثل ar أو fr، أو على auto."
          },
          {
            "q": "هل يعمل open-wispr على أجهزة ماك بمعالج Intel؟",
            "a": "تقول الأسئلة الشائعة في الموقع إنه لا يعمل: فهي تذكر Apple Silicon (M1 أو أحدث) مع macOS 13 أو أحدث وتقول إن أجهزة ماك بمعالج Intel غير مدعومة. ولا يزال ملف llms.txt في المستودع يذكر Intel، فاعتمد على الأسئلة الشائعة وREADME."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب open-wispr مستخدمي ماك بمعالج Apple Silicon الذين يريدون أداة إملاء مفتوحة المصدر بالضغط والتحدث، وهي بحسب المطوّر مجانية وتفرّغ الكلام على الجهاز، ولا يمانعون التثبيت عبر الطرفية وملف إعدادات JSON.",
          "التحفظات: لا توجد نسخة لويندوز أو لينكس أو الجوال، ويشغّل التثبيت سكربت shell منزّلًا من الويب، ويديره مطوّر فرد، ولم تجد PromptQuorum سياسة خصوصية أو شروطًا أو شركة مذكورة."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/human37/open-wispr) — README والترخيص وسكربت التثبيت.",
          "[الإصدارات](https://github.com/human37/open-wispr/releases) — الإصدار 0.49.0.",
          "[قائمة النماذج](https://github.com/human37/open-wispr/blob/main/MODELS.md) — النماذج والأحجام واللغات.",
          "[دليل التثبيت](https://github.com/human37/open-wispr/blob/main/docs/install-guide.md) — الأذونات والإعداد.",
          "[الموقع](https://open-wispr.com) — الميزات والأسئلة الشائعة وبيانات الخصوصية."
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
    "heroImage": "/images/open-wispr-review-hero-ko.webp",
    "title": "open-wispr 리뷰: 계정 없이 쓰는 무료 Mac 받아쓰기",
    "seoTitle": "open-wispr 리뷰: 계정 없이 쓰는 무료 Mac 받아쓰기",
    "intro": "open-wispr는 Apple Silicon을 탑재한 Mac용 오픈소스 받아쓰기 앱입니다. 개발자에 따르면 무료이며 Whisper 음성 모델이 Mac에서 실행됩니다. 키를 누른 채 말하고 떼면 커서 위치에 텍스트가 입력됩니다. 이 리뷰는 기능, 개인정보 보호의 한계, 대안을 다룹니다.",
    "metaDescription": "open-wispr 리뷰: 계정도 구독도 필요 없는 무료 Mac 받아쓰기이며, 개발자에 따르면 Mac에서 처리합니다. 설정 순서, 모델, 자주 하는 실수, 대안을 정리했습니다.",
    "twitterDescription": "open-wispr 리뷰: 계정도 구독도 필요 없는 무료 Mac 받아쓰기이며, 개발자에 따르면 Mac에서 처리합니다. 설정 순서, 모델, 자주 하는 실수, 대안을 정리했습니다.",
    "audience": "Apple Silicon Mac에서 개발자가 무료라고 밝힌 오픈소스 도구로 어떤 앱에든 받아쓰기를 하고 싶고, 개발자의 설명에 따라 Mac에 남는 것과 네트워크를 쓰는 단계를 알고 싶은 분을 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "open-wispr review",
    "targetKeywords": [
      "open-wispr 리뷰",
      "무료 받아쓰기 앱 mac",
      "오픈소스 whisper 받아쓰기 mac",
      "푸시투토크 받아쓰기 macos",
      "wispr flow 대안"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**open-wispr는 계정도 구독도 필요 없는 무료 Mac 받아쓰기 앱입니다. 개발자에 따르면 음성은 Mac에서 텍스트로 변환되고, 녹음은 기본적으로 저장하지 않으며, 텔레메트리도 없습니다.** 키를 누른 채 말하고 떼면 커서 위치에 텍스트가 입력됩니다. whisper.cpp를 통해 Whisper 음성 모델을 사용하고, Apple Silicon에서 macOS 13 이상이 필요하며, 소스는 MIT 라이선스입니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "open-wispr는 내 음성을 클라우드로 보내나요?",
        "answer": "개발자에 따르면 보내지 않습니다. README는 모든 처리가 기기에서 이루어지고 오디오와 텍스트가 기기 밖으로 나가지 않는다고 설명하며, 웹사이트 FAQ는 변환 중 네트워크 요청이 없다고 합니다. README가 밝히는 예외는 두 가지로, 처음 실행할 때의 Whisper 모델 다운로드와 켰을 때의 음성 구간 감지 모델입니다.",
        "bullets": [
          "계정도 구독도 필요 없습니다. 저장소와 웹사이트에 따르면 무료이며 MIT 라이선스입니다.",
          "Mac 전용: 웹사이트에 따르면 Apple Silicon에서 macOS 13 이상이 필요합니다.",
          "확인한 최신 릴리스: 0.49.0, 2026년 11월 22일 공개."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "open-wispr 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "open-wispr가 하는 일",
        "anchor": "what-is-open-wispr"
      },
      {
        "label": "open-wispr 설정 순서",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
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
        "label": "개인정보와 한계",
        "anchor": "privacy"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "대안",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
        "anchor": "faq"
      },
      {
        "label": "총평",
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "open-wispr는 개발자에 따르면 무료이며 Whisper 모델로 Mac에서 변환하는 오픈소스 Mac용 받아쓰기 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "단축키를 누른 채 말하고 떼면 활성 앱의 커서 위치에 텍스트가 입력됩니다. 설치는 Homebrew 기반 명령으로 하고, 설정은 JSON 파일에서 합니다."
          }
        ],
        "items": [
          "모델: whisper.cpp로 실행하는 tiny부터 large-v3까지의 Whisper, 75 MB~3 GB. 영어 전용 .en 모델과 다국어 모델이 있습니다.",
          "키: 기본은 Globe 키이고 다른 키도 지정할 수 있으며, 누르고 있는 동안 말하는 방식과 한 번 눌러 전환하는 방식이 있습니다.",
          "개인정보: 개발자에 따르면 오디오와 텍스트가 Mac 밖으로 나가지 않습니다. 모델 다운로드와 설치에는 네트워크를 사용합니다.",
          "macOS 13 이상이 필요하며 웹사이트에 따르면 Apple Silicon Mac만 지원하고 Intel Mac은 지원하지 않습니다.",
          "확인한 최신 릴리스: 0.49.0, 2026년 11월 22일 공개."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 저장소와 웹사이트를 바탕으로 했습니다. PromptQuorum은 open-wispr를 직접 사용해 시험하지 않았고 네트워크 트래픽도 점검하지 않았습니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "open-wispr 받기",
        "content": [
          "**open-wispr는 README의 명령으로 설치하며, 이 명령은 Homebrew를 사용합니다.** README에 따르면 스크립트가 앱을 설치하고, 권한 설정을 안내하고, Whisper 모델을 내려받고, 서비스를 시작합니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[open-wispr.com](https://open-wispr.com)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 open-wispr](https://github.com/human37/open-wispr)"
          },
          {
            "항목": "릴리스",
            "링크": "[open-wispr 릴리스](https://github.com/human37/open-wispr/releases)"
          },
          {
            "항목": "설치 가이드",
            "링크": "[설치 가이드](https://github.com/human37/open-wispr/blob/main/docs/install-guide.md)"
          },
          {
            "항목": "모델 목록",
            "링크": "[모델 목록](https://github.com/human37/open-wispr/blob/main/MODELS.md)"
          },
          {
            "항목": "개인정보 설명",
            "링크": "[README의 Privacy 항목](https://github.com/human37/open-wispr#privacy)"
          }
        ],
        "note": "설치 명령은 저장소의 셸 스크립트를 내려받아 실행하므로 불안하면 먼저 내용을 읽어 보세요. 릴리스 페이지에는 Apple Silicon용 Homebrew 패키지가 있고 디스크 이미지는 없습니다. README에 따르면 Homebrew 6 이상에서는 패키지를 신뢰할지 묻는 경우가 있습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "open-wispr"
        ],
        "rows": [
          {
            "항목": "버전",
            "open-wispr": "0.49.0"
          },
          {
            "항목": "공개일",
            "open-wispr": "2026년 11월 22일"
          },
          {
            "항목": "마지막 커밋",
            "open-wispr": "2026년 11월 22일"
          },
          {
            "항목": "라이선스",
            "open-wispr": "MIT"
          },
          {
            "항목": "플랫폼",
            "open-wispr": "macOS 13 이상, Apple Silicon"
          },
          {
            "항목": "처리 위치",
            "open-wispr": "Mac에서(개발자 설명)"
          },
          {
            "항목": "가격",
            "open-wispr": "무료(개발자 설명)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-open-wispr",
        "title": "open-wispr가 하는 일",
        "content": [
          "**open-wispr는 푸시투토크 방식의 받아쓰기 도구입니다. 키를 누른 채 말하고 떼면 활성 앱의 커서 위치에 텍스트가 입력됩니다.** 선택된 텍스트 입력란이 없으면 README에 따라 텍스트가 클립보드에 복사되고, 메뉴 막대의 「Copy Last Dictation」으로 다시 복사할 수 있습니다.",
          "기본 단축키는 Globe 키이며, README는 오른쪽 Option과 F5를 예로 들고 다른 키, 키 조합, 여러 단축키도 허용합니다. 전환 모드에서는 한 번 누르면 녹음이 시작되고 다시 누르면 멈춥니다. 그 밖의 옵션으로 음성 구두점, Whisper 프롬프트, 사용자 사전, 선택형 음성 구간 감지, 효과음이 있습니다.",
          "메뉴 막대 아이콘이 대기, 녹음, 변환, 모델 다운로드 같은 상태를 보여 줍니다. 설정은 홈 폴더의 JSON 파일에 있고, 웹사이트는 설정을 터미널에서 한다고 설명합니다. maxRecordings를 0보다 크게 하면 최근 녹음을 보관해 다시 변환할 수 있습니다."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "open-wispr 설정 순서",
        "content": [
          "**이 순서는 [설치 안내](https://github.com/human37/open-wispr/blob/main/docs/install-guide.md)를 따릅니다.**"
        ],
        "numberedItems": [
          "불안하면 먼저 설치 스크립트를 읽은 뒤 터미널에서 `curl -fsSL https://raw.githubusercontent.com/human37/open-wispr/main/scripts/install.sh | bash` 명령을 실행합니다. Homebrew로 설치됩니다.",
          "macOS가 요청하면 마이크 사용을 허용합니다.",
          "시스템 설정 → 개인정보 보호 및 보안 → 손쉬운 사용에서 OpenWispr를 켭니다. 단축키를 인식하는 데 필요합니다.",
          "기본 모델(약 142 MB)이 한 번 내려받아질 때까지 기다립니다.",
          "Globe 키가 이모지 선택창을 열면 시스템 설정 → 키보드에서 🌐 키 동작을 ‘아무것도 안 함’으로 바꿉니다.",
          "Globe 키를 누른 채 말하고 뗍니다. 설정을 바꾸려면 `~/.config/open-wispr/config.json` 파일을 편집하고 `brew services restart open-wispr`를 실행합니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "**Mac:** Apple Silicon(M1 이상)과 macOS 13 이상.",
          "**모델 저장 공간:** 기본 모델 base.en은 142 MB이며, 모델별로 75 MB에서 3 GB까지입니다.",
          "**더 작은 파일:** base.en-q5_1(57 MB)이나 large-v3-turbo-q5_0(547 MB) 같은 양자화 버전이 있습니다.",
          "**가장 큰 모델:** large-v3에는 M1 Pro 이상을 권장합니다.",
          "**Voice Processing:** 선택 사항인 에코·잡음 처리로 macOS 14 이상이 필요합니다."
        ],
        "note": "출처: [README](https://github.com/human37/open-wispr#readme), [모델 목록](https://github.com/human37/open-wispr/blob/main/MODELS.md)."
      },
      "details": {
        "id": "model-and-limits",
        "title": "모델과 한계",
        "content": [
          "**open-wispr는 whisper.cpp로 Whisper 모델을 실행하며, 선택한 모델을 내려받습니다.** 기본값은 base.en(142 MB)이고, README에는 75 MB에서 3 GB까지의 모델과 디스크와 메모리를 약 3분의 1에서 절반만 쓰는 양자화 버전이 나와 있습니다."
        ],
        "columns": [
          "항목",
          "프로젝트의 설명",
          "한계"
        ],
        "rows": [
          {
            "항목": "모델",
            "프로젝트의 설명": "tiny.en~large-v3, 기본 base.en",
            "한계": "모델당 약 75 MB~3 GB"
          },
          {
            "항목": "언어",
            "프로젝트의 설명": "다국어 모델로 99개",
            "한계": ".en 모델은 영어 전용"
          },
          {
            "항목": "하드웨어",
            "프로젝트의 설명": "Apple Silicon(M1+)과 Metal",
            "한계": "RAM 수치 없음, Intel Mac 불가"
          },
          {
            "항목": "기기",
            "프로젝트의 설명": "macOS 13 이상",
            "한계": "Windows·Linux·모바일 없음"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**다른 언어로 받아쓰기:** `~/.config/open-wispr/config.json` 파일에서 `\"modelSize\": \"base\"`와 `\"language\": \"ko\"`를 지정하고 다시 시작합니다.",
          "**누르고 있지 않고 한 번 누르기:** `\"toggleMode\": true`로 설정합니다.",
          "**구두점 말하기:** `\"spokenPunctuation\": true`로 설정하고 “comma”나 “period”라고 말합니다.",
          "**이전 받아쓰기 다시 가져오기:** `\"maxRecordings\"`를 1~100으로 설정한 뒤 메뉴 막대의 “Recent Recordings”를 사용합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**개발자에 따르면 open-wispr는 Mac에서 변환하며 오디오와 텍스트를 밖으로 보내지 않습니다. 설치와 모델 다운로드에는 네트워크를 사용합니다.** 아래 내용은 README와 웹사이트에서 온 것입니다."
        ],
        "items": [
          "README는 오디오가 임시 파일에 녹음되어 CPU 또는 GPU에서 whisper.cpp로 변환된 뒤 파일이 삭제된다고 설명합니다.",
          "README는 네트워크 요청이 처음 실행할 때의 Whisper 모델 다운로드와 켰을 때의 음성 구간 감지 모델 다운로드뿐이라고 합니다. 설치 명령과 Homebrew도 네트워크를 사용합니다.",
          "README에 따르면 기본적으로 아무것도 저장되지 않으며, maxRecordings를 1~100으로 설정하면 그 수만큼의 녹음이 .wav 파일로 Mac에 남습니다.",
          "웹사이트는 계정도 텔레메트리도 없다고 합니다. 이 프로젝트에는 자체 개인정보 처리방침이나 이용약관이 없으므로 이 설명은 README와 웹사이트 FAQ에서 온 것입니다.",
          "받아쓰기 도구는 키를 누른 동안 말한 모든 내용을 처리해 사용 중인 앱에 입력하며, README에 따르면 마이크와 손쉬운 사용 권한이 필요합니다. 다른 사람이 말하는 경우에는 먼저 동의와 현지 규정을 확인하세요. 이는 법률 자문이 아닙니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**다른 언어에 `.en` 모델 사용하기.** 영어 전용이므로 다국어 모델을 고릅니다.",
          "**재설치 후 손쉬운 사용이 켜져 있는데 단축키가 반응하지 않기.** 스위치를 껐다가 다시 켭니다.",
          "**Caps Lock을 단축키로 지정하기.** 누르고 말하기 방식에는 쓸 수 없습니다.",
          "**설정 파일 망가뜨리기.** JSON이 잘못되었거나 지원하지 않는 값이면 앱이 경고하고 기본값으로 실행합니다. 파일을 고치고 다시 시작합니다.",
          "**AirPods로 받아쓰기.** macOS가 음질이 낮은 헤드셋 모드로 바꿀 수 있습니다. 다른 마이크를 쓰면 피할 수 있습니다."
        ],
        "note": "출처: [설치 안내](https://github.com/human37/open-wispr/blob/main/docs/install-guide.md), [README](https://github.com/human37/open-wispr#readme)."
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "open-wispr와 대안 비교",
        "content": [
          "다음 받아쓰기 도구도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "open-wispr",
            "이럴 때 선택": "터미널에서 설정하는 오픈소스 Mac 도구를 원할 때(개발자에 따르면 무료)",
            "가격": "무료(개발자 설명)"
          },
          {
            "도구": "[Handy](/ko/power-local-llm/handy-review)",
            "이럴 때 선택": "Windows나 Linux도 쓰며 무료 받아쓰기를 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[FluidVoice](/ko/power-local-llm/fluidvoice-review)",
            "이럴 때 선택": "Mac만 쓰며 또 다른 무료 받아쓰기 앱을 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[VoiceInk](/ko/power-local-llm/voiceink-review)",
            "이럴 때 선택": "Mac을 쓰며 1회 결제 가격을 받아들일 때",
            "가격": "1회 결제"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "open-wispr는 무료인가요?",
            "a": "네, 저장소와 웹사이트에 따르면 그렇습니다. 소스는 MIT 라이선스이고, 웹사이트는 구독, 사용 제한, 유료 등급이 없다고 합니다. 선택형 후원 링크가 있습니다."
          },
          {
            "q": "open-wispr는 오프라인에서 작동하나요?",
            "a": "개발자에 따르면 변환 중에는 네트워크 요청이 없으며, README가 언급하는 것은 모델 다운로드뿐입니다. 설치, Homebrew를 통한 업데이트, 모델 다운로드에는 네트워크가 필요합니다."
          },
          {
            "q": "open-wispr는 어떤 언어를 지원하나요?",
            "a": "README는 다국어 Whisper 모델로 99개 언어를 지원한다고 설명합니다. .en으로 끝나는 모델은 영어 전용입니다. 한국어로 쓰려면 다국어 모델을 고르고 language 필드에 ISO 639-1 코드인 ko를 지정하세요(auto도 가능합니다)."
          },
          {
            "q": "open-wispr는 Intel Mac에서 실행되나요?",
            "a": "웹사이트 FAQ는 아니라고 답합니다. Apple Silicon(M1 이상)과 macOS 13 이상을 안내하며 Intel Mac은 지원하지 않는다고 합니다. 저장소의 llms.txt에는 아직 Intel이 언급되어 있으므로 FAQ와 README를 기준으로 삼으세요."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "open-wispr는 개발자에 따르면 무료이며 Mac에서 변환하는 오픈소스 푸시투토크 받아쓰기 도구를 원하고, 터미널 설치와 JSON 설정 파일이 부담스럽지 않은 Apple Silicon Mac 사용자에게 어울립니다.",
          "유의할 점: Windows·Linux·모바일 버전이 없으며, 설치할 때 웹에서 받은 셸 스크립트를 실행하고, 개인 개발자가 운영하며, PromptQuorum은 개인정보 처리방침, 이용약관, 운영 회사 표시를 찾지 못했습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/human37/open-wispr) — README, 라이선스, 설치 스크립트.",
          "[릴리스](https://github.com/human37/open-wispr/releases) — 버전 0.49.0.",
          "[모델 목록](https://github.com/human37/open-wispr/blob/main/MODELS.md) — 모델, 크기, 언어.",
          "[설치 가이드](https://github.com/human37/open-wispr/blob/main/docs/install-guide.md) — 권한과 설정.",
          "[웹사이트](https://open-wispr.com) — 기능, FAQ, 개인정보 설명."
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
