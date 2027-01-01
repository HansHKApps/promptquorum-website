// Superwhisper Review: dictation app for Mac, Windows, Linux, iOS and Android with local and cloud models (hybrid)
// Slug: superwhisper-review
// Facts read 2026-12-23 from superwhisper.com (home incl. pricing section and price markup, /download, /changelog, /docs, /privacy, /terms, /refund), the App Store lookup (iOS 3.11, 2026-12-18) and github.com/superultrainc. Not hands-on tested, no network capture.
// Stale-project warning is OFF (macOS 3.9.1 changelog entry dated 2026-12-19).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/superwhisper-review-hero-en.webp",
    "title": "Superwhisper Review: Local Dictation on Five Platforms",
    "seoTitle": "Superwhisper Review: Local Dictation on Five Platforms",
    "intro": "Superwhisper is a dictation app for Mac, Windows, Linux, iPhone and Android that types your speech into the app you are using. According to the maker, it can run speech models on the device and also offers cloud models. This review covers platforms, prices, and what stays local or goes online.",
    "metaDescription": "Superwhisper dictates into your apps on Mac, Windows, Linux, iPhone and Android, with speech models that can run on your device. Free plan available.",
    "twitterDescription": "Superwhisper: one dictation app on five platforms, with local or cloud models and a free plan.",
    "audience": "People who dictate on Mac, Windows, Linux or a phone and want to know which Superwhisper options run on the device, which go online and what the plans cost.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "superwhisper review",
    "targetKeywords": [
      "superwhisper review",
      "superwhisper offline",
      "superwhisper pricing",
      "voice to text mac",
      "dictation app local models"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Superwhisper puts one dictation app on Mac, Windows, Linux, iPhone and Android, and per the maker its local voice models keep your audio on the device.** Cloud models are also offered; per the maker’s privacy policy, the model you pick decides what leaves your device.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Superwhisper send my audio to the cloud?",
        "answer": "The one app covers five platforms, and what leaves your device depends on the model you pick. The privacy policy says that with a local model audio and transcripts never leave the device, while cloud models send audio, transcript and any prompt for processing.",
        "bullets": [
          "Free plan: unlimited use of Whisper models, according to the pricing section; Pro adds cloud models, meetings and file transcription.",
          "Pro costs $8.49 per month, $84.99 per year or $249.99 once, per the maker's price markup.",
          "The docs say offline AI formatting needs the on-device S1-mini model; other AI processing needs the internet."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get Superwhisper",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up Superwhisper",
        "anchor": "setup"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-superwhisper"
      },
      {
        "label": "Platforms and Versions",
        "anchor": "platforms"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Local Voice Models",
        "anchor": "local-models"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Plans and Prices",
        "anchor": "plans"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Local, Cloud and Limits",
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
            "text": "Superwhisper is a dictation app that, according to its maker, can run speech models on your device or use cloud models."
          },
          {
            "type": "plain-terms",
            "text": "You hold a shortcut, speak, and the text is pasted where your cursor is. Modes change tone and format; some steps use the cloud."
          }
        ],
        "items": [
          "Hybrid: local speech models run on the device and cloud models are an option, according to the maker.",
          "Platforms: macOS, Windows, Linux, iOS and Android; the maker says one Pro licence covers all of them.",
          "Latest Mac version read: 3.9.1, released on 19 December 2026.",
          "Prices: Free; Pro $8.49 per month, $84.99 per year or $249.99 once; Enterprise on request.",
          "Source code: PromptQuorum found no public source repository for the main apps."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Not hands-on tested: this review rests on the maker’s website, documentation, policies and changelog."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Superwhisper",
        "content": [
          "**Download the Mac, Windows or Linux app from the website, or get the iPhone and Android apps from their stores.** Every download includes a free Pro trial, according to the refund policy."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[superwhisper.com](https://superwhisper.com)"
          },
          {
            "Item": "Download (macOS, Windows, Linux)",
            "Link": "[superwhisper.com/download](https://superwhisper.com/download)"
          },
          {
            "Item": "iPhone and iPad",
            "Link": "[App Store](https://apps.apple.com/us/app/superwhisper/id6471464415)"
          },
          {
            "Item": "Android",
            "Link": "[Google Play](https://play.google.com/store/apps/details?id=com.superultra.superwhisper)"
          },
          {
            "Item": "Release notes",
            "Link": "[superwhisper.com/changelog](https://superwhisper.com/changelog)"
          },
          {
            "Item": "Plans and prices",
            "Link": "[superwhisper.com/#pricing](https://superwhisper.com/#pricing)"
          },
          {
            "Item": "Documentation",
            "Link": "[superwhisper.com/docs](https://superwhisper.com/docs)"
          }
        ],
        "note": "Requirements on the download page: macOS 14 or later, Windows 10 or later, Linux with Wayland and systemd, Android 13 or later; check the App Store listing for the iOS minimum. The maker says offline models run well only on Apple silicon Macs and Intel Macs work best with cloud models."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Superwhisper",
        "content": [
          "**Steps for Mac, from the [quickstart](https://superwhisper.com/docs/get-started/quickstart); Windows is similar.**"
        ],
        "numberedItems": [
          "Download the app for Apple silicon or Intel from superwhisper.com and drag it into Applications.",
          "Allow Microphone and Accessibility access; system audio is only needed for meetings.",
          "Say a few words to check the microphone and pick a push-to-talk key (Right ⌘ is the default).",
          "The first mode uses cloud models: to stay local, pick a local voice model in the mode.",
          "Hold the key, speak, let go: the text is pasted at your cursor."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Superwhisper"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Superwhisper": "3.9.1 (macOS); 3.11 (iOS)"
          },
          {
            "Attribute": "Last updated",
            "Superwhisper": "19 December 2026 (macOS changelog)"
          },
          {
            "Attribute": "Licence",
            "Superwhisper": "Commercial; no public source repository found"
          },
          {
            "Attribute": "Platform",
            "Superwhisper": "Mac, Windows, Linux, iOS, Android"
          },
          {
            "Attribute": "Processing",
            "Superwhisper": "Local and cloud models (hybrid)"
          },
          {
            "Attribute": "Price",
            "Superwhisper": "Free; Pro $8.49/month; $249.99 once"
          },
          {
            "Attribute": "Maker",
            "Superwhisper": "SuperUltra, Inc. (United States)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-superwhisper",
        "title": "What Superwhisper Does",
        "content": [
          "**Superwhisper records while you hold or toggle a shortcut, transcribes the speech and pastes the text into the app you are using.** The maker names Slack, Gmail, Cursor and Notes as examples and says it supports 100+ languages.",
          "Modes set tone, structure and formatting per task. Super Mode adapts to the screen, custom modes let you choose the language model and prompt, and a vocabulary list keeps names and terms spelled your way.",
          "Pro adds meetings (macOS only, per the docs), transcription of audio and video files and translation of any language to English."
        ]
      },
      "details": {
        "id": "platforms",
        "title": "Platforms and Versions",
        "content": [
          "**One Pro licence covers every platform, according to the maker, but the apps have separate version numbers and feature sets.** The docs list meetings as macOS only."
        ],
        "columns": [
          "Platform",
          "Requirement",
          "Version read"
        ],
        "rows": [
          {
            "Platform": "macOS",
            "Requirement": "macOS 14+; Apple silicon and Intel",
            "Version read": "3.9.1"
          },
          {
            "Platform": "Windows",
            "Requirement": "Windows 10+; x64 and ARM64",
            "Version read": "1.8.3"
          },
          {
            "Platform": "Linux",
            "Requirement": "Wayland and systemd",
            "Version read": "1.5.1"
          },
          {
            "Platform": "iOS",
            "Requirement": "See the App Store listing",
            "Version read": "3.11"
          },
          {
            "Platform": "Android",
            "Requirement": "Android 13+",
            "Version read": "0.8.1"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "**Mac:** macOS 14 or later; the maker says offline models run really well only on Apple silicon.",
          "**Windows:** 10 or 11, x64 or ARM64; no GPU required, but without Vulkan some local models fall back to the much slower CPU ([docs](https://superwhisper.com/docs/get-started/windows)).",
          "**Windows ARM:** Parakeet Multilanguage is the local option.",
          "**Phones and Linux:** iOS 18 or later per the download page, Android 13 or later, Linux with Wayland and systemd."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Voice Models",
        "columns": [
          "Model",
          "Size",
          "Plan"
        ],
        "rows": [
          {
            "Model": "Whisper Small",
            "Size": "500 MB",
            "Plan": "Free"
          },
          {
            "Model": "Whisper Large v3 Turbo",
            "Size": "1.6 GB",
            "Plan": "Free"
          },
          {
            "Model": "Parakeet (English)",
            "Size": "476 MB",
            "Plan": "Pro"
          },
          {
            "Model": "Parakeet Multilanguage (24)",
            "Size": "494 MB",
            "Plan": "Pro"
          },
          {
            "Model": "Cohere Transcribe (14)",
            "Size": "1.3 GB",
            "Plan": "Pro"
          }
        ],
        "note": "Sizes and plans from the [voice model docs](https://superwhisper.com/docs/models/voice). Whisper models cover 100+ languages in their multilingual versions."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Reply in Slack or Gmail.** Hold the key and speak; a mode sets tone and format.",
          "**Transcribe a recording (Pro).** Choose Transcribe File in the menu; the active mode is applied ([docs](https://superwhisper.com/docs/get-started/transcribe-files)).",
          "**Talk to a coding agent.** The maker names Cursor, Claude Code and Codex."
        ]
      },
      "pricing": {
        "id": "plans",
        "title": "Plans and Prices",
        "content": [
          "**The free plan allows unlimited use of Whisper models; Pro adds cloud and local AI models, your own API keys, file transcription, meetings, translation to English and priority support, according to the pricing section.** Prices come from the price markup on superwhisper.com, read on 23 December 2026, and are billed in US dollars."
        ],
        "columns": [
          "Plan",
          "Price",
          "Includes"
        ],
        "rows": [
          {
            "Plan": "Free",
            "Price": "$0",
            "Includes": "Whisper models, 100+ languages"
          },
          {
            "Plan": "Pro monthly",
            "Price": "$8.49",
            "Includes": "Cloud and local models, meetings, files"
          },
          {
            "Plan": "Pro yearly",
            "Price": "$84.99",
            "Includes": "Same as monthly; \"2 months free\""
          },
          {
            "Plan": "Pro lifetime",
            "Price": "$249.99",
            "Includes": "Same as monthly; one payment"
          },
          {
            "Plan": "Enterprise",
            "Price": "On request",
            "Includes": "SOC 2 Type II audit (maker's claim); hosted models"
          }
        ],
        "note": "According to the maker, students get 40% off Pro, refunds are available within 14 days of the latest charge, and the Pro trial covers 3,000 words. App Store and Google Play purchases are refunded through those stores, per the refund policy."
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Assuming the first mode is offline.** The quickstart says setup creates a Message mode with cloud models.",
          "**Leaving the language on Automatic.** The [docs](https://superwhisper.com/docs/common-issues/language-detection) say non-English speech can then come out in English; set a fixed language.",
          "**Long vocabulary lists.** They can cause invented words; keep them short and leave silence removal on ([docs](https://superwhisper.com/docs/common-issues/hallucinations)).",
          "**Switching windows before the paste.** The text field must be active when dictation ends ([docs](https://superwhisper.com/docs/common-issues/pasting-issues))."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Local, Cloud and Limits",
        "content": [
          "**Local models keep audio on the device; cloud models send data for processing, according to the maker's privacy policy.**"
        ],
        "items": [
          "The policy says that with a local model, audio and transcripts never leave the device.",
          "The policy says that with a Superwhisper cloud model, audio, transcript and any prompt or context are sent to its servers, processed in memory and not stored after the request completes.",
          "Third-party models offered through Superwhisper (the policy names OpenAI, Anthropic, Google, Groq, xAI, Deepgram and ElevenLabs) process requests under their own terms; with your own API key, the app sends requests straight to that provider.",
          "The policy lists guarantees of no training use and no content retention for cloud audio and transcripts, with exceptions for problem reports and shared meeting summaries.",
          "The docs say offline AI formatting needs the on-device S1-mini model in Message or Mail mode; other AI processing needs the internet.",
          "The changelog names Whisper, Parakeet and Cohere Transcribe 2 as offline voice models; in version 3.9.0 the maker renamed its S1 models to S2-Voice and S2-Language and does not state there which of them run locally."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Superwhisper vs. Alternatives",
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
            "Tool": "Superwhisper",
            "Pick it when": "You want one dictation app on desktop and phones",
            "Price": "Free / Pro"
          },
          {
            "Tool": "[Handy](/power-local-llm/handy-review)",
            "Pick it when": "You want free open-source dictation on desktop",
            "Price": "Free"
          },
          {
            "Tool": "[VoiceInk](/power-local-llm/voiceink-review)",
            "Pick it when": "You want Mac dictation with open source code",
            "Price": "See review"
          },
          {
            "Tool": "[VoiceTypr](/power-local-llm/voicetypr-review)",
            "Pick it when": "You want Mac and Windows dictation, paid once",
            "Price": "See review"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Superwhisper free?",
            "a": "According to the maker, there is a free plan with unlimited use of Whisper models. Pro costs $8.49 per month, $84.99 per year or $249.99 once, according to the maker, and the Pro trial covers 3,000 words."
          },
          {
            "q": "Does Superwhisper work offline?",
            "a": "According to the maker, yes with local voice models. Offline AI formatting needs the on-device S1-mini model in Message or Mail mode; other AI processing needs the internet."
          },
          {
            "q": "Is Superwhisper open source?",
            "a": "PromptQuorum found no public source repository for the main apps, and the site states no licence. The maker's GitHub organisation hosts integration plugins and extensions."
          },
          {
            "q": "Which platforms does Superwhisper run on?",
            "a": "Mac, Windows, Linux, iPhone and Android. The maker says one Pro licence covers all of them."
          },
          {
            "q": "Which languages does it support?",
            "a": "The maker says 100+ languages, with translation to English. Its changelog notes realtime transcription in 14 languages for the S1 model, including Spanish, French, German, Japanese, Chinese and Arabic."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Superwhisper suits people who want one dictation app across Mac, Windows, Linux and phones, with a free plan and, according to the maker, the option to keep speech on the device.",
          "The reservations: PromptQuorum found no public source repository, cloud models and many AI steps need the internet, and the apps have separate version numbers and features."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[superwhisper.com](https://superwhisper.com) — home page, pricing section and FAQ.",
          "[Privacy policy](https://superwhisper.com/privacy) — local and cloud processing, providers.",
          "[Terms](https://superwhisper.com/terms) — governing law.",
          "[Refund policy](https://superwhisper.com/refund) — trial, refunds and company address.",
          "[Changelog](https://superwhisper.com/changelog) — macOS version 3.9.1 and models.",
          "[Download page](https://superwhisper.com/download) — platform versions and requirements.",
          "[Documentation](https://superwhisper.com/docs) — offline and local model notes.",
          "[App Store](https://apps.apple.com/us/app/superwhisper/id6471464415) — iOS listing.",
          "[GitHub organisation](https://github.com/superultrainc) — public repositories."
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
      "angle": "one dictation app on five platforms that can keep speech on the device",
      "fact": "Superwhisper offers Mac, Windows, Linux, iOS and Android apps, and according to the maker local voice models keep audio on the device.",
      "sourceUrl": "https://superwhisper.com/docs/get-started/introduction",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/superwhisper-review-hero-de.webp",
    "title": "Superwhisper Review: Lokales Diktat auf fünf Plattformen",
    "seoTitle": "Superwhisper Review: Lokales Diktat auf fünf Plattformen",
    "intro": "Superwhisper ist eine Diktier-App für Mac, Windows, Linux, iPhone und Android, die Ihre Sprache in die gerade genutzte App tippt. Laut Hersteller kann sie Sprachmodelle auf dem Gerät ausführen und bietet zusätzlich Cloud-Modelle. Diese Rezension behandelt Plattformen, Preise und was lokal bleibt oder online geht.",
    "metaDescription": "Superwhisper diktiert in Ihre Apps auf Mac, Windows, Linux, iPhone und Android, mit Sprachmodellen, die auf dem Gerät laufen können. Gratisplan.",
    "twitterDescription": "Superwhisper: eine Diktier-App für fünf Plattformen, mit lokalen oder Cloud-Modellen und Gratisplan.",
    "audience": "Menschen, die auf Mac, Windows, Linux oder dem Handy diktieren und wissen wollen, welche Superwhisper-Optionen auf dem Gerät laufen, welche online gehen und was die Tarife kosten.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "superwhisper review",
    "targetKeywords": [
      "superwhisper test",
      "superwhisper offline",
      "superwhisper preis",
      "sprache zu text mac",
      "diktier app lokale modelle"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Superwhisper bringt eine Diktier-App auf Mac, Windows, Linux, iPhone und Android, und laut Hersteller halten die lokalen Sprachmodelle Ihr Audio auf dem Gerät.** Daneben gibt es Cloud-Modelle; laut Datenschutzerklärung entscheidet das gewählte Modell, was das Gerät verlässt.",
    "quickAnswerTop": {
      "de": {
        "question": "Sendet Superwhisper mein Audio in die Cloud?",
        "answer": "Eine App deckt fünf Plattformen ab, und was das Gerät verlässt, hängt vom gewählten Modell ab. Laut Datenschutzerklärung verlassen Audio und Transkripte bei einem lokalen Modell das Gerät nie; Cloud-Modelle senden Audio, Transkript und Prompt zur Verarbeitung.",
        "bullets": [
          "Gratis-Tarif: unbegrenzte Nutzung von Whisper-Modellen laut Preisabschnitt; Pro ergänzt Cloud-Modelle, Meetings und Dateitranskription.",
          "Pro kostet 8,49 $ pro Monat, 84,99 $ pro Jahr oder einmalig 249,99 $, laut Preis-Markup des Herstellers.",
          "Laut Dokumentation braucht KI-Aufbereitung offline das On-Device-Modell S1-mini; andere KI-Verarbeitung braucht Internet."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Superwhisper bekommen",
        "anchor": "get-it"
      },
      {
        "label": "Superwhisper einrichten",
        "anchor": "setup"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-superwhisper"
      },
      {
        "label": "Plattformen und Versionen",
        "anchor": "platforms"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Lokale Sprachmodelle",
        "anchor": "local-models"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Tarife und Preise",
        "anchor": "plans"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Lokal, Cloud und Grenzen",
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
            "text": "Superwhisper ist eine Diktier-App, die laut Hersteller Sprachmodelle auf Ihrem Gerät ausführen oder Cloud-Modelle nutzen kann."
          },
          {
            "type": "plain-terms",
            "text": "Sie halten ein Tastenkürzel, sprechen, und der Text wird an der Cursorposition eingefügt. Modi ändern Ton und Format; manche Schritte nutzen die Cloud."
          }
        ],
        "items": [
          "Hybrid: lokale Sprachmodelle laufen auf dem Gerät, Cloud-Modelle sind eine Option, laut Hersteller.",
          "Plattformen: macOS, Windows, Linux, iOS und Android; laut Hersteller gilt eine Pro-Lizenz für alle.",
          "Gelesene aktuelle Mac-Version: 3.9.1, veröffentlicht am 19. Dezember 2026.",
          "Preise: Gratis; Pro 8,49 $ pro Monat, 84,99 $ pro Jahr oder einmalig 249,99 $; Enterprise auf Anfrage.",
          "Quellcode: PromptQuorum fand kein öffentliches Quellcode-Repository für die Haupt-Apps."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Nicht selbst getestet: Diese Rezension stützt sich auf Website, Dokumentation, Richtlinien und Changelog des Herstellers."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Superwhisper bekommen",
        "content": [
          "**Laden Sie die Mac-, Windows- oder Linux-App von der Website, oder holen Sie die iPhone- und Android-Apps aus den Stores.** Jeder Download enthält laut Rückerstattungsrichtlinie eine kostenlose Pro-Testphase."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[superwhisper.com](https://superwhisper.com)"
          },
          {
            "Angebot": "Download (macOS, Windows, Linux)",
            "Link": "[superwhisper.com/download](https://superwhisper.com/download)"
          },
          {
            "Angebot": "iPhone und iPad",
            "Link": "[App Store](https://apps.apple.com/us/app/superwhisper/id6471464415)"
          },
          {
            "Angebot": "Android",
            "Link": "[Google Play](https://play.google.com/store/apps/details?id=com.superultra.superwhisper)"
          },
          {
            "Angebot": "Versionshinweise",
            "Link": "[superwhisper.com/changelog](https://superwhisper.com/changelog)"
          },
          {
            "Angebot": "Tarife und Preise",
            "Link": "[superwhisper.com/#pricing](https://superwhisper.com/#pricing)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[superwhisper.com/docs](https://superwhisper.com/docs)"
          }
        ],
        "note": "Anforderungen laut Download-Seite: macOS 14 oder neuer, Windows 10 oder neuer, Linux mit Wayland und systemd, Android 13 oder neuer; das iOS-Minimum steht im App-Store-Eintrag. Laut Hersteller laufen Offline-Modelle nur auf Apple-Silicon-Macs gut, Intel-Macs funktionieren am besten mit Cloud-Modellen."
      },
      "setup": {
        "id": "setup",
        "title": "Superwhisper einrichten",
        "content": [
          "**Schritte für den Mac laut [Schnellstart](https://superwhisper.com/docs/get-started/quickstart); unter Windows ähnlich.**"
        ],
        "numberedItems": [
          "App für Apple Silicon oder Intel von superwhisper.com laden und in Programme ziehen.",
          "Mikrofon und Bedienungshilfen erlauben; Systemaudio ist nur für Meetings nötig.",
          "Mit ein paar Wörtern das Mikrofon prüfen und eine Taste zum Halten wählen (Standard: rechte ⌘).",
          "Der erste Modus nutzt Cloud-Modelle: Für lokalen Betrieb im Modus ein lokales Sprachmodell wählen.",
          "Taste halten, sprechen, loslassen: Der Text wird an der Cursorposition eingefügt."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Superwhisper"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Superwhisper": "3.9.1 (macOS); 3.11 (iOS)"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "Superwhisper": "19. Dezember 2026 (macOS-Changelog)"
          },
          {
            "Merkmal": "Lizenz",
            "Superwhisper": "Kommerziell; kein öffentliches Quellcode-Repository gefunden"
          },
          {
            "Merkmal": "Plattform",
            "Superwhisper": "Mac, Windows, Linux, iOS, Android"
          },
          {
            "Merkmal": "Verarbeitung",
            "Superwhisper": "Lokale und Cloud-Modelle (hybrid)"
          },
          {
            "Merkmal": "Preis",
            "Superwhisper": "Gratis; Pro 8,49 $/Monat; 249,99 $ einmalig"
          },
          {
            "Merkmal": "Hersteller",
            "Superwhisper": "SuperUltra, Inc. (USA)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-superwhisper",
        "title": "Was Superwhisper kann",
        "content": [
          "**Superwhisper nimmt auf, solange Sie ein Tastenkürzel halten oder umschalten, transkribiert die Sprache und fügt den Text in die aktive App ein.** Der Hersteller nennt Slack, Gmail, Cursor und Notizen als Beispiele und gibt über 100 Sprachen an.",
          "Modi legen Ton, Struktur und Formatierung je Aufgabe fest. Der Super-Modus passt sich dem Bildschirm an, eigene Modi lassen Sie Sprachmodell und Prompt wählen, und eine Vokabelliste hält Namen und Begriffe in Ihrer Schreibweise.",
          "Pro ergänzt Meetings (laut Dokumentation nur macOS), die Transkription von Audio- und Videodateien und die Übersetzung jeder Sprache ins Englische."
        ]
      },
      "details": {
        "id": "platforms",
        "title": "Plattformen und Versionen",
        "content": [
          "**Eine Pro-Lizenz gilt laut Hersteller für alle Plattformen, doch die Apps haben eigene Versionsnummern und Funktionsumfänge.** Meetings sind laut Dokumentation nur unter macOS verfügbar."
        ],
        "columns": [
          "Plattform",
          "Voraussetzung",
          "Gelesene Version"
        ],
        "rows": [
          {
            "Plattform": "macOS",
            "Voraussetzung": "macOS 14+; Apple Silicon und Intel",
            "Gelesene Version": "3.9.1"
          },
          {
            "Plattform": "Windows",
            "Voraussetzung": "Windows 10+; x64 und ARM64",
            "Gelesene Version": "1.8.3"
          },
          {
            "Plattform": "Linux",
            "Voraussetzung": "Wayland und systemd",
            "Gelesene Version": "1.5.1"
          },
          {
            "Plattform": "iOS",
            "Voraussetzung": "Siehe App-Store-Eintrag",
            "Gelesene Version": "3.11"
          },
          {
            "Plattform": "Android",
            "Voraussetzung": "Android 13+",
            "Gelesene Version": "0.8.1"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "items": [
          "**Mac:** macOS 14 oder neuer; laut Hersteller laufen Offline-Modelle nur auf Apple Silicon richtig gut.",
          "**Windows:** 10 oder 11, x64 oder ARM64; keine GPU nötig, ohne Vulkan weichen manche lokalen Modelle auf die deutlich langsamere CPU aus ([Doku](https://superwhisper.com/docs/get-started/windows)).",
          "**Windows ARM:** Lokal steht Parakeet Multilanguage zur Verfügung.",
          "**Handy und Linux:** iOS 18 oder neuer laut Download-Seite, Android 13 oder neuer, Linux mit Wayland und systemd."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Lokale Sprachmodelle",
        "columns": [
          "Modell",
          "Größe",
          "Tarif"
        ],
        "rows": [
          {
            "Modell": "Whisper Small",
            "Größe": "500 MB",
            "Tarif": "Kostenlos"
          },
          {
            "Modell": "Whisper Large v3 Turbo",
            "Größe": "1,6 GB",
            "Tarif": "Kostenlos"
          },
          {
            "Modell": "Parakeet (Englisch)",
            "Größe": "476 MB",
            "Tarif": "Pro"
          },
          {
            "Modell": "Parakeet Multilanguage (24)",
            "Größe": "494 MB",
            "Tarif": "Pro"
          },
          {
            "Modell": "Cohere Transcribe (14)",
            "Größe": "1,3 GB",
            "Tarif": "Pro"
          }
        ],
        "note": "Größen und Tarife aus der [Modell-Doku](https://superwhisper.com/docs/models/voice). Die mehrsprachigen Whisper-Modelle decken über 100 Sprachen ab."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**In Slack oder Gmail antworten.** Taste halten und sprechen; ein Modus legt Ton und Format fest.",
          "**Aufnahme transkribieren (Pro).** Im Menü „Transcribe File“ wählen; der aktive Modus wird angewendet ([Doku](https://superwhisper.com/docs/get-started/transcribe-files)).",
          "**Mit einem Coding-Agenten sprechen.** Der Hersteller nennt Cursor, Claude Code und Codex."
        ]
      },
      "pricing": {
        "id": "plans",
        "title": "Tarife und Preise",
        "content": [
          "**Der Gratis-Tarif erlaubt unbegrenzte Nutzung von Whisper-Modellen; Pro ergänzt Cloud- und lokale KI-Modelle, eigene API-Schlüssel, Dateitranskription, Meetings, Übersetzung ins Englische und bevorzugten Support, laut Preisabschnitt.** Die Preise stammen aus dem Preis-Markup auf superwhisper.com (gelesen am 23. Dezember 2026) und werden in US-Dollar berechnet."
        ],
        "columns": [
          "Tarif",
          "Preis",
          "Enthält"
        ],
        "rows": [
          {
            "Tarif": "Gratis",
            "Preis": "0 $",
            "Enthält": "Whisper-Modelle, 100+ Sprachen"
          },
          {
            "Tarif": "Pro monatlich",
            "Preis": "8,49 $",
            "Enthält": "Cloud- und lokale Modelle, Meetings, Dateien"
          },
          {
            "Tarif": "Pro jährlich",
            "Preis": "84,99 $",
            "Enthält": "Wie monatlich; „2 Monate gratis“"
          },
          {
            "Tarif": "Pro lebenslang",
            "Preis": "249,99 $",
            "Enthält": "Wie monatlich; einmalige Zahlung"
          },
          {
            "Tarif": "Enterprise",
            "Preis": "Auf Anfrage",
            "Enthält": "SOC-2-Type-II-Prüfung (Herstellerangabe); gehostete Modelle"
          }
        ],
        "note": "Laut Hersteller erhalten Studierende 40 % Rabatt auf Pro, Rückerstattungen sind binnen 14 Tagen nach der letzten Abbuchung möglich, und die Pro-Testphase umfasst 3.000 Wörter. Käufe über App Store und Google Play werden laut Rückerstattungsrichtlinie über diese Stores erstattet."
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Den ersten Modus für offline halten.** Laut Schnellstart legt die Einrichtung einen Message-Modus mit Cloud-Modellen an.",
          "**Sprache auf „Automatic“ lassen.** Laut [Doku](https://superwhisper.com/docs/common-issues/language-detection) kann nicht-englische Sprache dann auf Englisch erscheinen; feste Sprache wählen.",
          "**Lange Wortlisten im Vokabular.** Sie können erfundene Wörter auslösen; kurz halten und Stilleentfernung eingeschaltet lassen ([Doku](https://superwhisper.com/docs/common-issues/hallucinations)).",
          "**Vor dem Einfügen das Fenster wechseln.** Das Textfeld muss am Ende des Diktats aktiv sein ([Doku](https://superwhisper.com/docs/common-issues/pasting-issues))."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Lokal, Cloud und Grenzen",
        "content": [
          "**Lokale Modelle halten das Audio auf dem Gerät; Cloud-Modelle senden Daten zur Verarbeitung, laut Datenschutzerklärung des Herstellers.**"
        ],
        "items": [
          "Laut Erklärung verlassen Audio und Transkripte bei einem lokalen Modell das Gerät nie.",
          "Laut Erklärung werden bei einem Superwhisper-Cloud-Modell Audio, Transkript und jeder Prompt oder Kontext an dessen Server gesendet, im Arbeitsspeicher verarbeitet und nach Abschluss der Anfrage nicht gespeichert.",
          "Drittanbieter-Modelle über Superwhisper (die Erklärung nennt OpenAI, Anthropic, Google, Groq, xAI, Deepgram und ElevenLabs) verarbeiten Anfragen nach eigenen Bedingungen; mit eigenem API-Schlüssel sendet die App Anfragen direkt an diesen Anbieter.",
          "Die Erklärung nennt Zusicherungen: keine Nutzung zum Training und keine Speicherung von Inhalten bei Cloud-Audio und -Transkripten, mit Ausnahmen für Problemberichte und geteilte Meeting-Zusammenfassungen.",
          "Laut Dokumentation braucht KI-Aufbereitung offline das On-Device-Modell S1-mini im Modus Message oder Mail; andere KI-Verarbeitung braucht Internet.",
          "Der Changelog nennt Whisper, Parakeet und Cohere Transcribe 2 als Offline-Sprachmodelle; in Version 3.9.0 benannte der Hersteller seine S1-Modelle in S2-Voice und S2-Language um und gibt dort nicht an, welche davon lokal laufen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Superwhisper im Vergleich",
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
            "Tool": "Superwhisper",
            "Wählen, wenn": "Sie eine Diktier-App für Desktop und Handy möchten",
            "Preis": "Gratis / Pro"
          },
          {
            "Tool": "[Handy](/de/power-local-llm/handy-review)",
            "Wählen, wenn": "Sie kostenloses Open-Source-Diktat am Desktop möchten",
            "Preis": "Kostenlos"
          },
          {
            "Tool": "[VoiceInk](/de/power-local-llm/voiceink-review)",
            "Wählen, wenn": "Sie Mac-Diktat mit Open-Source-Code möchten",
            "Preis": "Siehe Test"
          },
          {
            "Tool": "[VoiceTypr](/de/power-local-llm/voicetypr-review)",
            "Wählen, wenn": "Sie Mac- und Windows-Diktat mit Einmalpreis möchten",
            "Preis": "Siehe Test"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Superwhisper kostenlos?",
            "a": "Laut Hersteller gibt es einen Gratis-Tarif mit unbegrenzter Nutzung von Whisper-Modellen. Pro kostet laut Hersteller 8,49 $ pro Monat, 84,99 $ pro Jahr oder einmalig 249,99 $, und die Pro-Testphase umfasst 3.000 Wörter."
          },
          {
            "q": "Funktioniert Superwhisper offline?",
            "a": "Laut Hersteller ja, mit lokalen Sprachmodellen. KI-Aufbereitung offline braucht das On-Device-Modell S1-mini im Modus Message oder Mail; andere KI-Verarbeitung braucht Internet."
          },
          {
            "q": "Ist Superwhisper Open Source?",
            "a": "PromptQuorum fand kein öffentliches Quellcode-Repository für die Haupt-Apps, und die Website nennt keine Lizenz. Die GitHub-Organisation des Herstellers enthält Integrations-Plugins und Erweiterungen."
          },
          {
            "q": "Auf welchen Plattformen läuft Superwhisper?",
            "a": "Mac, Windows, Linux, iPhone und Android. Laut Hersteller gilt eine Pro-Lizenz für alle."
          },
          {
            "q": "Welche Sprachen unterstützt es?",
            "a": "Der Hersteller nennt über 100 Sprachen mit Übersetzung ins Englische. Sein Changelog verzeichnet Echtzeit-Transkription in 14 Sprachen für das S1-Modell, darunter Spanisch, Französisch, Deutsch, Japanisch, Chinesisch und Arabisch."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Superwhisper eignet sich für Menschen, die eine Diktier-App für Mac, Windows, Linux und Handy wollen, mit Gratis-Tarif und, laut Hersteller, der Option, Sprache auf dem Gerät zu halten.",
          "Die Vorbehalte: PromptQuorum fand kein öffentliches Quellcode-Repository, Cloud-Modelle und viele KI-Schritte brauchen Internet, die Apps haben eigene Versionsnummern und Funktionen."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[superwhisper.com](https://superwhisper.com) — Startseite, Preisabschnitt und FAQ.",
          "[Datenschutzerklärung](https://superwhisper.com/privacy) — lokale und Cloud-Verarbeitung, Anbieter.",
          "[Nutzungsbedingungen](https://superwhisper.com/terms) — anwendbares Recht.",
          "[Rückerstattungsrichtlinie](https://superwhisper.com/refund) — Testphase, Erstattungen und Firmenadresse.",
          "[Changelog](https://superwhisper.com/changelog) — macOS-Version 3.9.1 und Modelle.",
          "[Download-Seite](https://superwhisper.com/download) — Plattformversionen und Anforderungen.",
          "[Dokumentation](https://superwhisper.com/docs) — Hinweise zu Offline- und lokalen Modellen.",
          "[App Store](https://apps.apple.com/us/app/superwhisper/id6471464415) — iOS-Eintrag.",
          "[GitHub-Organisation](https://github.com/superultrainc) — öffentliche Repositories."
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
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/superwhisper-review-hero-es.webp",
    "title": "Superwhisper Review: dictado local en cinco plataformas",
    "seoTitle": "Superwhisper Review: dictado local en cinco plataformas",
    "intro": "Superwhisper es una app de dictado para Mac, Windows, Linux, iPhone y Android que escribe tu voz en la app que estás usando. Según el desarrollador, puede ejecutar modelos de voz en el dispositivo y también ofrece modelos en la nube. Esta reseña cubre plataformas, precios y qué se queda en local o sale a internet.",
    "metaDescription": "Superwhisper dicta en tus apps en Mac, Windows, Linux, iPhone y Android, con modelos de voz que pueden ejecutarse en tu equipo. Plan gratuito.",
    "twitterDescription": "Superwhisper: una app de dictado en cinco plataformas, con modelos locales o en la nube y plan gratuito.",
    "audience": "Personas que dictan en Mac, Windows, Linux o el móvil y quieren saber qué opciones de Superwhisper se ejecutan en el dispositivo, cuáles salen a internet y cuánto cuestan los planes.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "superwhisper review",
    "targetKeywords": [
      "reseña superwhisper",
      "superwhisper offline",
      "superwhisper precio",
      "voz a texto mac",
      "app de dictado modelos locales"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Superwhisper lleva una misma app de dictado a Mac, Windows, Linux, iPhone y Android, y según el desarrollador sus modelos de voz locales mantienen tu audio en el dispositivo.** También ofrece modelos en la nube; según la política de privacidad, el modelo elegido decide qué sale del dispositivo.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Superwhisper envía mi audio a la nube?",
        "answer": "Una app cubre cinco plataformas, y lo que sale del dispositivo depende del modelo que elijas. La política de privacidad dice que con un modelo local el audio y las transcripciones nunca salen del dispositivo; los modelos en la nube envían audio, transcripción y prompt para procesarlos.",
        "bullets": [
          "Plan gratis: uso ilimitado de modelos Whisper, según la sección de precios; Pro añade modelos en la nube, reuniones y transcripción de archivos.",
          "Pro cuesta 8,49 $ al mes, 84,99 $ al año o 249,99 $ una vez, según el marcado de precios del desarrollador.",
          "Según la documentación, el formato con IA sin conexión necesita el modelo local S1-mini; el resto del procesamiento con IA necesita internet."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Conseguir Superwhisper",
        "anchor": "get-it"
      },
      {
        "label": "Cómo instalar Superwhisper",
        "anchor": "setup"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-superwhisper"
      },
      {
        "label": "Plataformas y versiones",
        "anchor": "platforms"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modelos de voz locales",
        "anchor": "local-models"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Planes y precios",
        "anchor": "plans"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Local, nube y límites",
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
            "text": "Superwhisper es una app de dictado que, según su desarrollador, puede ejecutar modelos de voz en tu dispositivo o usar modelos en la nube."
          },
          {
            "type": "plain-terms",
            "text": "Mantienes un atajo, hablas y el texto se pega donde está el cursor. Los modos cambian el tono y el formato; algunos pasos usan la nube."
          }
        ],
        "items": [
          "Híbrida: los modelos de voz locales se ejecutan en el dispositivo y los modelos en la nube son una opción, según el desarrollador.",
          "Plataformas: macOS, Windows, Linux, iOS y Android; el desarrollador dice que una licencia Pro cubre todas.",
          "Última versión de Mac consultada: 3.9.1, publicada el 19 de diciembre de 2026.",
          "Precios: gratis; Pro 8,49 $ al mes, 84,99 $ al año o 249,99 $ una vez; Enterprise bajo consulta.",
          "Código fuente: PromptQuorum no encontró un repositorio público con el código de las apps principales."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "No probado en la práctica: esta reseña se basa en la web, la documentación, las políticas y el registro de cambios del desarrollador."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir Superwhisper",
        "content": [
          "**Descarga la app de Mac, Windows o Linux desde el sitio web, o consigue las apps de iPhone y Android en sus tiendas.** Cada descarga incluye una prueba Pro gratuita, según la política de reembolsos."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Web",
            "Enlace": "[superwhisper.com](https://superwhisper.com)"
          },
          {
            "Elemento": "Descarga (macOS, Windows, Linux)",
            "Enlace": "[superwhisper.com/download](https://superwhisper.com/download)"
          },
          {
            "Elemento": "iPhone y iPad",
            "Enlace": "[App Store](https://apps.apple.com/us/app/superwhisper/id6471464415)"
          },
          {
            "Elemento": "Android",
            "Enlace": "[Google Play](https://play.google.com/store/apps/details?id=com.superultra.superwhisper)"
          },
          {
            "Elemento": "Notas de versión",
            "Enlace": "[superwhisper.com/changelog](https://superwhisper.com/changelog)"
          },
          {
            "Elemento": "Planes y precios",
            "Enlace": "[superwhisper.com/#pricing](https://superwhisper.com/#pricing)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[superwhisper.com/docs](https://superwhisper.com/docs)"
          }
        ],
        "note": "Requisitos de la página de descarga: macOS 14 o posterior, Windows 10 o posterior, Linux con Wayland y systemd, Android 13 o posterior; el mínimo de iOS figura en la ficha del App Store. El desarrollador dice que los modelos sin conexión solo rinden bien en Mac con Apple Silicon y que los Mac Intel funcionan mejor con modelos en la nube."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar Superwhisper",
        "content": [
          "**Pasos para Mac según la [guía de inicio](https://superwhisper.com/docs/get-started/quickstart); en Windows es parecido.**"
        ],
        "numberedItems": [
          "Descarga de superwhisper.com la versión para Apple silicon o Intel y arrástrala a Aplicaciones.",
          "Permite micrófono y accesibilidad; el audio del sistema solo hace falta para reuniones.",
          "Prueba el micrófono y elige una tecla para mantener pulsada (⌘ derecha por defecto).",
          "El primer modo usa modelos en la nube: para quedarte en local, elige un modelo de voz local.",
          "Mantén la tecla, habla y suelta: el texto se pega en el cursor."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Superwhisper"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Superwhisper": "3.9.1 (macOS); 3.11 (iOS)"
          },
          {
            "Atributo": "Última actualización",
            "Superwhisper": "19 de diciembre de 2026 (registro de macOS)"
          },
          {
            "Atributo": "Licencia",
            "Superwhisper": "Comercial; sin repositorio público encontrado"
          },
          {
            "Atributo": "Plataforma",
            "Superwhisper": "Mac, Windows, Linux, iOS, Android"
          },
          {
            "Atributo": "Procesamiento",
            "Superwhisper": "Modelos locales y en la nube (híbrido)"
          },
          {
            "Atributo": "Precio",
            "Superwhisper": "Gratis; Pro 8,49 $/mes; 249,99 $ una vez"
          },
          {
            "Atributo": "Autor",
            "Superwhisper": "SuperUltra, Inc. (EE. UU.)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-superwhisper",
        "title": "Qué hace Superwhisper",
        "content": [
          "**Superwhisper graba mientras mantienes o activas un atajo, transcribe la voz y pega el texto en la app que estás usando.** El desarrollador cita Slack, Gmail, Cursor y Notas como ejemplos y dice que admite más de 100 idiomas.",
          "Los modos fijan tono, estructura y formato según la tarea. El Super Mode se adapta a la pantalla, los modos personalizados permiten elegir el modelo de lenguaje y el prompt, y una lista de vocabulario mantiene nombres y términos escritos a tu manera.",
          "Pro añade reuniones (solo macOS, según la documentación), transcripción de archivos de audio y vídeo y traducción de cualquier idioma al inglés."
        ]
      },
      "details": {
        "id": "platforms",
        "title": "Plataformas y versiones",
        "content": [
          "**Una licencia Pro cubre todas las plataformas, según el desarrollador, pero las apps tienen números de versión y funciones distintos.** La documentación indica que las reuniones son solo para macOS."
        ],
        "columns": [
          "Plataforma",
          "Requisito",
          "Versión consultada"
        ],
        "rows": [
          {
            "Plataforma": "macOS",
            "Requisito": "macOS 14+; Apple Silicon e Intel",
            "Versión consultada": "3.9.1"
          },
          {
            "Plataforma": "Windows",
            "Requisito": "Windows 10+; x64 y ARM64",
            "Versión consultada": "1.8.3"
          },
          {
            "Plataforma": "Linux",
            "Requisito": "Wayland y systemd",
            "Versión consultada": "1.5.1"
          },
          {
            "Plataforma": "iOS",
            "Requisito": "Ver la ficha del App Store",
            "Versión consultada": "3.11"
          },
          {
            "Plataforma": "Android",
            "Requisito": "Android 13+",
            "Versión consultada": "0.8.1"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Mac:** macOS 14 o posterior; según el desarrollador, los modelos sin conexión solo rinden bien en Apple silicon.",
          "**Windows:** 10 u 11, x64 o ARM64; no exige GPU, pero sin Vulkan algunos modelos locales pasan a la CPU, mucho más lenta ([docs](https://superwhisper.com/docs/get-started/windows)).",
          "**Windows ARM:** la opción local es Parakeet Multilanguage.",
          "**Móviles y Linux:** iOS 18 o posterior según la página de descarga, Android 13 o posterior, Linux con Wayland y systemd."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos de voz locales",
        "columns": [
          "Modelo",
          "Tamaño",
          "Plan"
        ],
        "rows": [
          {
            "Modelo": "Whisper Small",
            "Tamaño": "500 MB",
            "Plan": "Gratis"
          },
          {
            "Modelo": "Whisper Large v3 Turbo",
            "Tamaño": "1,6 GB",
            "Plan": "Gratis"
          },
          {
            "Modelo": "Parakeet (inglés)",
            "Tamaño": "476 MB",
            "Plan": "Pro"
          },
          {
            "Modelo": "Parakeet Multilanguage (24)",
            "Tamaño": "494 MB",
            "Plan": "Pro"
          },
          {
            "Modelo": "Cohere Transcribe (14)",
            "Tamaño": "1,3 GB",
            "Plan": "Pro"
          }
        ],
        "note": "Tamaños y planes según la [documentación de modelos](https://superwhisper.com/docs/models/voice). Los Whisper multilingües cubren más de 100 idiomas."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Responder en Slack o Gmail.** Mantén la tecla y habla; un modo fija el tono y el formato.",
          "**Transcribir una grabación (Pro).** Elige Transcribe File en el menú; se aplica el modo activo ([docs](https://superwhisper.com/docs/get-started/transcribe-files)).",
          "**Hablar con un agente de programación.** El desarrollador cita Cursor, Claude Code y Codex."
        ]
      },
      "pricing": {
        "id": "plans",
        "title": "Planes y precios",
        "content": [
          "**El plan gratis permite usar sin límite los modelos Whisper; Pro añade modelos de IA locales y en la nube, tus propias claves de API, transcripción de archivos, reuniones, traducción al inglés y soporte prioritario, según la sección de precios.** Los precios proceden del marcado de precios de superwhisper.com, consultado el 23 de diciembre de 2026, y se cobran en dólares estadounidenses."
        ],
        "columns": [
          "Plan",
          "Precio",
          "Incluye"
        ],
        "rows": [
          {
            "Plan": "Gratis",
            "Precio": "0 $",
            "Incluye": "Modelos Whisper, más de 100 idiomas"
          },
          {
            "Plan": "Pro mensual",
            "Precio": "8,49 $",
            "Incluye": "Modelos locales y en la nube, reuniones, archivos"
          },
          {
            "Plan": "Pro anual",
            "Precio": "84,99 $",
            "Incluye": "Igual que el mensual; «2 meses gratis»"
          },
          {
            "Plan": "Pro de por vida",
            "Precio": "249,99 $",
            "Incluye": "Igual que el mensual; pago único"
          },
          {
            "Plan": "Enterprise",
            "Precio": "Bajo consulta",
            "Incluye": "SOC 2 Type II (según el desarrollador); modelos alojados"
          }
        ],
        "note": "Según el desarrollador, los estudiantes tienen un 40 % de descuento en Pro, hay reembolsos dentro de los 14 días posteriores al último cargo y la prueba Pro cubre 3000 palabras. Las compras en App Store y Google Play se reembolsan a través de esas tiendas, según la política de reembolsos. Los precios en tu país pueden variar según impuestos locales."
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Dar por hecho que el primer modo es sin conexión.** La guía dice que la instalación crea un modo Message con modelos en la nube.",
          "**Dejar el idioma en Automatic.** Según la [documentación](https://superwhisper.com/docs/common-issues/language-detection), el habla no inglesa puede salir en inglés; fija el idioma.",
          "**Vocabulario demasiado largo.** Puede provocar palabras inventadas; mantenlo corto y deja activa la eliminación de silencios ([docs](https://superwhisper.com/docs/common-issues/hallucinations)).",
          "**Cambiar de ventana antes de pegar.** El campo de texto debe estar activo al terminar el dictado ([docs](https://superwhisper.com/docs/common-issues/pasting-issues))."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Local, nube y límites",
        "content": [
          "**Los modelos locales mantienen el audio en el dispositivo; los modelos en la nube envían datos para procesarlos, según la política de privacidad del desarrollador.**"
        ],
        "items": [
          "La política dice que, con un modelo local, el audio y las transcripciones nunca salen del dispositivo.",
          "La política dice que, con un modelo en la nube de Superwhisper, el audio, la transcripción y cualquier prompt o contexto se envían a sus servidores, se procesan en memoria y no se guardan al terminar la solicitud.",
          "Los modelos de terceros ofrecidos a través de Superwhisper (la política menciona OpenAI, Anthropic, Google, Groq, xAI, Deepgram y ElevenLabs) procesan las solicitudes bajo sus propios términos; con tu propia clave de API, la app envía las solicitudes directamente a ese proveedor.",
          "La política enumera garantías de no uso para entrenamiento y de no conservación de contenido para el audio y las transcripciones en la nube, con excepciones para los informes de problemas y los resúmenes de reuniones compartidos.",
          "La documentación indica que el formato con IA sin conexión necesita el modelo local S1-mini en el modo Message o Mail; el resto del procesamiento con IA necesita internet.",
          "El registro de cambios nombra Whisper, Parakeet y Cohere Transcribe 2 como modelos de voz sin conexión; en la versión 3.9.0 el desarrollador renombró sus modelos S1 como S2-Voice y S2-Language y no indica allí cuáles se ejecutan en local."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Superwhisper frente a alternativas",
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
            "Herramienta": "Superwhisper",
            "Elígela cuando": "Quieres una sola app de dictado para escritorio y móvil",
            "Precio": "Gratis / Pro"
          },
          {
            "Herramienta": "[Handy](/es/power-local-llm/handy-review)",
            "Elígela cuando": "Quieres dictado de código abierto gratis en escritorio",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[VoiceInk](/es/power-local-llm/voiceink-review)",
            "Elígela cuando": "Quieres dictado en Mac con código abierto",
            "Precio": "Ver reseña"
          },
          {
            "Herramienta": "[VoiceTypr](/es/power-local-llm/voicetypr-review)",
            "Elígela cuando": "Quieres dictado en Mac y Windows con pago único",
            "Precio": "Ver reseña"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Superwhisper es gratis?",
            "a": "Según el desarrollador, hay un plan gratis con uso ilimitado de modelos Whisper. Pro cuesta, según el desarrollador, 8,49 $ al mes, 84,99 $ al año o 249,99 $ una vez, y la prueba Pro cubre 3000 palabras."
          },
          {
            "q": "¿Superwhisper funciona sin conexión?",
            "a": "Según el desarrollador, sí, con modelos de voz locales. El formato con IA sin conexión necesita el modelo local S1-mini en el modo Message o Mail; el resto del procesamiento con IA necesita internet."
          },
          {
            "q": "¿Superwhisper es de código abierto?",
            "a": "PromptQuorum no encontró un repositorio público con el código de las apps principales y el sitio no indica ninguna licencia. La organización de GitHub del desarrollador aloja plugins de integración y extensiones."
          },
          {
            "q": "¿En qué plataformas funciona Superwhisper?",
            "a": "Mac, Windows, Linux, iPhone y Android. El desarrollador dice que una licencia Pro cubre todas."
          },
          {
            "q": "¿Qué idiomas admite?",
            "a": "El desarrollador indica más de 100 idiomas, con traducción al inglés. Su registro de cambios menciona transcripción en tiempo real en 14 idiomas para el modelo S1, entre ellos español, francés, alemán, japonés, chino y árabe."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Superwhisper encaja con quien quiere una sola app de dictado para Mac, Windows, Linux y móvil, con plan gratis y, según el desarrollador, la opción de mantener la voz en el dispositivo.",
          "Las reservas: PromptQuorum no encontró un repositorio público del código, los modelos en la nube y muchos pasos con IA necesitan internet, las apps tienen números de versión y funciones distintos."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[superwhisper.com](https://superwhisper.com) — página de inicio, sección de precios y FAQ.",
          "[Política de privacidad](https://superwhisper.com/privacy) — procesamiento local y en la nube, proveedores.",
          "[Términos](https://superwhisper.com/terms) — ley aplicable.",
          "[Política de reembolsos](https://superwhisper.com/refund) — prueba, reembolsos y dirección de la empresa.",
          "[Registro de cambios](https://superwhisper.com/changelog) — versión 3.9.1 de macOS y modelos.",
          "[Página de descarga](https://superwhisper.com/download) — versiones y requisitos por plataforma.",
          "[Documentación](https://superwhisper.com/docs) — notas sobre modelos sin conexión y locales.",
          "[App Store](https://apps.apple.com/us/app/superwhisper/id6471464415) — ficha de iOS.",
          "[Organización de GitHub](https://github.com/superultrainc) — repositorios públicos."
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
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/superwhisper-review-hero-fr.webp",
    "title": "Superwhisper Review : dictée locale, aussi en français",
    "seoTitle": "Superwhisper Review : dictée locale, aussi en français",
    "intro": "Superwhisper est une appli de dictée pour Mac, Windows, Linux, iPhone et Android qui saisit votre voix dans l’appli que vous utilisez. Selon l’éditeur, elle peut exécuter des modèles vocaux sur l’appareil et propose aussi des modèles cloud. Cet avis couvre les plateformes, les prix et ce qui reste en local ou passe en ligne.",
    "metaDescription": "Superwhisper dicte dans vos applis sur Mac, Windows, Linux, iPhone et Android, en français aussi, avec des modèles vocaux locaux. Offre gratuite.",
    "twitterDescription": "Superwhisper : une appli de dictée sur cinq plateformes, modèles locaux ou cloud et offre gratuite.",
    "audience": "Les personnes qui dictent sur Mac, Windows, Linux ou mobile et veulent savoir quelles options de Superwhisper tournent sur l’appareil, lesquelles passent en ligne et ce que coûtent les offres.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "superwhisper review",
    "targetKeywords": [
      "test superwhisper",
      "superwhisper hors ligne",
      "superwhisper prix",
      "voix en texte mac",
      "appli de dictée modèles locaux"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Superwhisper réunit une même appli de dictée sur Mac, Windows, Linux, iPhone et Android, et selon l’éditeur ses modèles vocaux locaux gardent votre audio sur l’appareil, y compris en français.** Des modèles cloud sont aussi proposés ; selon la politique de confidentialité, le modèle choisi détermine ce qui quitte l’appareil.",
    "quickAnswerTop": {
      "fr": {
        "question": "Superwhisper envoie-t-il mon audio dans le cloud ?",
        "answer": "Une appli couvre cinq plateformes, et ce qui quitte l’appareil dépend du modèle choisi. Selon la politique de confidentialité, avec un modèle local l’audio et les transcriptions ne quittent jamais l’appareil ; les modèles cloud envoient audio, transcription et consigne pour traitement.",
        "bullets": [
          "Offre gratuite : usage illimité des modèles Whisper, selon la section tarifs ; Pro ajoute modèles cloud, réunions et transcription de fichiers.",
          "Pro coûte 8,49 $ par mois, 84,99 $ par an ou 249,99 $ en une fois, d’après le balisage de prix de l’éditeur.",
          "Selon la documentation, la mise en forme par IA hors ligne exige le modèle local S1-mini ; les autres traitements par IA exigent Internet."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir Superwhisper",
        "anchor": "get-it"
      },
      {
        "label": "Installer Superwhisper",
        "anchor": "setup"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait l’appli",
        "anchor": "what-is-superwhisper"
      },
      {
        "label": "Plateformes et versions",
        "anchor": "platforms"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modèles vocaux locaux",
        "anchor": "local-models"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Offres et prix",
        "anchor": "plans"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Local, cloud et limites",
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
            "text": "Superwhisper est une appli de dictée qui, selon son éditeur, peut exécuter des modèles vocaux sur votre appareil ou utiliser des modèles cloud."
          },
          {
            "type": "plain-terms",
            "text": "Vous maintenez un raccourci, vous parlez, et le texte est collé à l’emplacement du curseur. Les modes changent le ton et le format ; certaines étapes passent par le cloud."
          }
        ],
        "items": [
          "Hybride : des modèles vocaux locaux tournent sur l’appareil et les modèles cloud sont une option, selon l’éditeur.",
          "Plateformes : macOS, Windows, Linux, iOS et Android ; l’éditeur indique qu’une licence Pro couvre toutes.",
          "Dernière version Mac consultée : 3.9.1, publiée le 19 décembre 2026.",
          "Prix : gratuit ; Pro 8,49 $ par mois, 84,99 $ par an ou 249,99 $ en une fois ; Enterprise sur demande.",
          "Code source : PromptQuorum n’a trouvé aucun dépôt public du code des applis principales."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Non testé en conditions réelles : cet avis s’appuie sur le site, la documentation, les politiques et le journal des versions de l’éditeur."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Superwhisper",
        "content": [
          "**Téléchargez l’appli Mac, Windows ou Linux sur le site, ou installez les applis iPhone et Android depuis leurs stores.** Chaque téléchargement inclut un essai Pro gratuit, selon la politique de remboursement."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[superwhisper.com](https://superwhisper.com)"
          },
          {
            "Élément": "Téléchargement (macOS, Windows, Linux)",
            "Lien": "[superwhisper.com/download](https://superwhisper.com/download)"
          },
          {
            "Élément": "iPhone et iPad",
            "Lien": "[App Store](https://apps.apple.com/us/app/superwhisper/id6471464415)"
          },
          {
            "Élément": "Android",
            "Lien": "[Google Play](https://play.google.com/store/apps/details?id=com.superultra.superwhisper)"
          },
          {
            "Élément": "Notes de version",
            "Lien": "[superwhisper.com/changelog](https://superwhisper.com/changelog)"
          },
          {
            "Élément": "Offres et prix",
            "Lien": "[superwhisper.com/#pricing](https://superwhisper.com/#pricing)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[superwhisper.com/docs](https://superwhisper.com/docs)"
          }
        ],
        "note": "Prérequis de la page de téléchargement : macOS 14 ou plus récent, Windows 10 ou plus récent, Linux avec Wayland et systemd, Android 13 ou plus récent ; le minimum iOS figure sur la fiche App Store. L’éditeur indique que les modèles hors ligne ne tournent bien que sur les Mac Apple Silicon et que les Mac Intel fonctionnent mieux avec les modèles cloud."
      },
      "setup": {
        "id": "setup",
        "title": "Installer Superwhisper",
        "content": [
          "**Étapes pour Mac selon le [guide de démarrage](https://superwhisper.com/docs/get-started/quickstart) ; Windows est similaire.**"
        ],
        "numberedItems": [
          "Téléchargez la version Apple silicon ou Intel sur superwhisper.com et glissez-la dans Applications.",
          "Autorisez le micro et l’accessibilité ; l’audio système ne sert qu’aux réunions.",
          "Testez le micro et choisissez une touche à maintenir (⌘ droite par défaut).",
          "Le premier mode utilise des modèles cloud : pour rester en local, choisissez un modèle vocal local, réglé sur le français.",
          "Maintenez la touche, parlez, relâchez : le texte est collé au curseur."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Superwhisper"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Superwhisper": "3.9.1 (macOS) ; 3.11 (iOS)"
          },
          {
            "Critère": "Dernière mise à jour",
            "Superwhisper": "19 décembre 2026 (journal macOS)"
          },
          {
            "Critère": "Licence",
            "Superwhisper": "Commerciale ; aucun dépôt public trouvé"
          },
          {
            "Critère": "Plateforme",
            "Superwhisper": "Mac, Windows, Linux, iOS, Android"
          },
          {
            "Critère": "Traitement",
            "Superwhisper": "Modèles locaux et cloud (hybride)"
          },
          {
            "Critère": "Prix",
            "Superwhisper": "Gratuit ; Pro 8,49 $/mois ; 249,99 $ en une fois"
          },
          {
            "Critère": "Auteur",
            "Superwhisper": "SuperUltra, Inc. (États-Unis)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-superwhisper",
        "title": "Ce que fait Superwhisper",
        "content": [
          "**Superwhisper enregistre tant que vous maintenez ou activez un raccourci, transcrit la voix et colle le texte dans l’appli que vous utilisez.** L’éditeur cite Slack, Gmail, Cursor et Notes comme exemples et annonce plus de 100 langues.",
          "Les modes définissent le ton, la structure et la mise en forme selon la tâche. Le Super Mode s’adapte à l’écran, les modes personnalisés permettent de choisir le modèle de langage et le prompt, et une liste de vocabulaire garde noms et termes orthographiés à votre façon.",
          "Pro ajoute les réunions (macOS uniquement, selon la documentation), la transcription de fichiers audio et vidéo et la traduction de toute langue vers l’anglais."
        ]
      },
      "details": {
        "id": "platforms",
        "title": "Plateformes et versions",
        "content": [
          "**Une licence Pro couvre toutes les plateformes, selon l’éditeur, mais les applis ont des numéros de version et des fonctions distincts.** La documentation indique que les réunions sont réservées à macOS."
        ],
        "columns": [
          "Plateforme",
          "Prérequis",
          "Version consultée"
        ],
        "rows": [
          {
            "Plateforme": "macOS",
            "Prérequis": "macOS 14+ ; Apple Silicon et Intel",
            "Version consultée": "3.9.1"
          },
          {
            "Plateforme": "Windows",
            "Prérequis": "Windows 10+ ; x64 et ARM64",
            "Version consultée": "1.8.3"
          },
          {
            "Plateforme": "Linux",
            "Prérequis": "Wayland et systemd",
            "Version consultée": "1.5.1"
          },
          {
            "Plateforme": "iOS",
            "Prérequis": "Voir la fiche App Store",
            "Version consultée": "3.11"
          },
          {
            "Plateforme": "Android",
            "Prérequis": "Android 13+",
            "Version consultée": "0.8.1"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "items": [
          "**Mac :** macOS 14 ou plus ; selon l’éditeur, les modèles hors ligne ne tournent vraiment bien que sur Apple silicon.",
          "**Windows :** 10 ou 11, x64 ou ARM64 ; GPU facultatif, mais sans Vulkan certains modèles locaux passent sur le processeur, bien plus lent ([docs](https://superwhisper.com/docs/get-started/windows)).",
          "**Windows ARM :** Parakeet Multilanguage est l’option locale.",
          "**Téléphones et Linux :** iOS 18 ou plus selon la page de téléchargement, Android 13 ou plus, Linux avec Wayland et systemd."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles vocaux locaux",
        "columns": [
          "Modèle",
          "Taille",
          "Offre"
        ],
        "rows": [
          {
            "Modèle": "Whisper Small",
            "Taille": "500 Mo",
            "Offre": "Gratuit"
          },
          {
            "Modèle": "Whisper Large v3 Turbo",
            "Taille": "1,6 Go",
            "Offre": "Gratuit"
          },
          {
            "Modèle": "Parakeet (anglais)",
            "Taille": "476 Mo",
            "Offre": "Pro"
          },
          {
            "Modèle": "Parakeet Multilanguage (24)",
            "Taille": "494 Mo",
            "Offre": "Pro"
          },
          {
            "Modèle": "Cohere Transcribe (14)",
            "Taille": "1,3 Go",
            "Offre": "Pro"
          }
        ],
        "note": "Tailles et offres d’après la [documentation des modèles](https://superwhisper.com/docs/models/voice). Les Whisper multilingues couvrent plus de 100 langues, dont le français."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Répondre dans Slack ou Gmail.** Maintenez la touche et parlez ; un mode règle le ton et la mise en forme.",
          "**Transcrire un enregistrement (Pro).** Choisissez Transcribe File dans le menu ; le mode actif s’applique ([docs](https://superwhisper.com/docs/get-started/transcribe-files)).",
          "**Parler à un agent de code.** L’éditeur cite Cursor, Claude Code et Codex."
        ]
      },
      "pricing": {
        "id": "plans",
        "title": "Offres et prix",
        "content": [
          "**L’offre gratuite permet un usage illimité des modèles Whisper ; Pro ajoute des modèles d’IA cloud et locaux, vos propres clés d’API, la transcription de fichiers, les réunions, la traduction vers l’anglais et un support prioritaire, selon la section tarifs.** Les prix proviennent du balisage de prix de superwhisper.com, consulté le 23 décembre 2026, et sont facturés en dollars américains."
        ],
        "columns": [
          "Offre",
          "Prix",
          "Inclus"
        ],
        "rows": [
          {
            "Offre": "Gratuit",
            "Prix": "0 $",
            "Inclus": "Modèles Whisper, plus de 100 langues"
          },
          {
            "Offre": "Pro mensuel",
            "Prix": "8,49 $",
            "Inclus": "Modèles cloud et locaux, réunions, fichiers"
          },
          {
            "Offre": "Pro annuel",
            "Prix": "84,99 $",
            "Inclus": "Comme le mensuel ; « 2 mois offerts »"
          },
          {
            "Offre": "Pro à vie",
            "Prix": "249,99 $",
            "Inclus": "Comme le mensuel ; paiement unique"
          },
          {
            "Offre": "Enterprise",
            "Prix": "Sur demande",
            "Inclus": "SOC 2 Type II (selon l’éditeur) ; modèles hébergés"
          }
        ],
        "note": "Selon l’éditeur, les étudiants bénéficient de 40 % de remise sur Pro, les remboursements sont possibles dans les 14 jours suivant le dernier prélèvement et l’essai Pro couvre 3 000 mots. Les achats via l’App Store et Google Play sont remboursés par ces stores, selon la politique de remboursement. Prix en dollars US ; les prix en France peuvent varier."
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Croire que le premier mode est hors ligne.** Le guide indique que l’installation crée un mode Message avec des modèles cloud.",
          "**Laisser la langue sur Automatic.** Selon la [documentation](https://superwhisper.com/docs/common-issues/language-detection), du français peut alors sortir en anglais ; fixez la langue.",
          "**Un vocabulaire trop long.** Il peut provoquer des mots inventés ; gardez-le court et laissez la suppression des silences activée ([docs](https://superwhisper.com/docs/common-issues/hallucinations)).",
          "**Changer de fenêtre avant le collage.** Le champ de texte doit être actif à la fin de la dictée ([docs](https://superwhisper.com/docs/common-issues/pasting-issues))."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Local, cloud et limites",
        "content": [
          "**Les modèles locaux gardent l’audio sur l’appareil ; les modèles cloud envoient des données pour traitement, selon la politique de confidentialité de l’éditeur.**"
        ],
        "items": [
          "La politique indique qu’avec un modèle local, l’audio et les transcriptions ne quittent jamais l’appareil.",
          "La politique indique qu’avec un modèle cloud de Superwhisper, l’audio, la transcription et tout prompt ou contexte sont envoyés à ses serveurs, traités en mémoire et non conservés une fois la requête terminée.",
          "Les modèles tiers proposés via Superwhisper (la politique cite OpenAI, Anthropic, Google, Groq, xAI, Deepgram et ElevenLabs) traitent les requêtes selon leurs propres conditions ; avec votre propre clé d’API, l’appli envoie les requêtes directement à ce fournisseur.",
          "La politique énumère des garanties d’absence d’entraînement et de non-conservation du contenu pour l’audio et les transcriptions cloud, avec des exceptions pour les rapports de problème et les résumés de réunion partagés.",
          "La documentation indique que la mise en forme par IA hors ligne exige le modèle local S1-mini en mode Message ou Mail ; les autres traitements par IA exigent Internet.",
          "Le journal des modifications cite Whisper, Parakeet et Cohere Transcribe 2 comme modèles vocaux hors ligne ; dans la version 3.9.0, l’éditeur a renommé ses modèles S1 en S2-Voice et S2-Language et n’y précise pas lesquels tournent en local."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Superwhisper face aux alternatives",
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
            "Outil": "Superwhisper",
            "À choisir si": "Vous voulez une seule appli de dictée pour PC et mobile",
            "Prix": "Gratuit / Pro"
          },
          {
            "Outil": "[Handy](/fr/power-local-llm/handy-review)",
            "À choisir si": "Vous voulez une dictée open source gratuite sur ordinateur",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[VoiceInk](/fr/power-local-llm/voiceink-review)",
            "À choisir si": "Vous voulez une dictée Mac à code open source",
            "Prix": "Voir le test"
          },
          {
            "Outil": "[VoiceTypr](/fr/power-local-llm/voicetypr-review)",
            "À choisir si": "Vous voulez une dictée Mac et Windows à prix unique",
            "Prix": "Voir le test"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Superwhisper est-il gratuit ?",
            "a": "Selon l’éditeur, il existe une offre gratuite avec usage illimité des modèles Whisper. Pro coûte, selon l’éditeur, 8,49 $ par mois, 84,99 $ par an ou 249,99 $ en une fois, et l’essai Pro couvre 3 000 mots."
          },
          {
            "q": "Superwhisper fonctionne-t-il hors ligne ?",
            "a": "Selon l’éditeur, oui, avec des modèles vocaux locaux. La mise en forme par IA hors ligne exige le modèle local S1-mini en mode Message ou Mail ; les autres traitements par IA exigent Internet."
          },
          {
            "q": "Superwhisper est-il open source ?",
            "a": "PromptQuorum n’a trouvé aucun dépôt public du code des applis principales et le site n’indique aucune licence. L’organisation GitHub de l’éditeur héberge des plugins d’intégration et des extensions."
          },
          {
            "q": "Sur quelles plateformes Superwhisper fonctionne-t-il ?",
            "a": "Mac, Windows, Linux, iPhone et Android. L’éditeur indique qu’une licence Pro couvre toutes les plateformes."
          },
          {
            "q": "Quelles langues prend-il en charge ?",
            "a": "L’éditeur annonce plus de 100 langues, avec traduction vers l’anglais. Son journal des modifications mentionne la transcription en temps réel dans 14 langues pour le modèle S1, dont l’espagnol, le français, l’allemand, le japonais, le chinois et l’arabe."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Superwhisper convient à ceux qui veulent une seule appli de dictée pour Mac, Windows, Linux et mobile, avec une offre gratuite et, selon l’éditeur, la possibilité de garder la voix sur l’appareil.",
          "Les réserves : PromptQuorum n’a trouvé aucun dépôt public du code, les modèles cloud et de nombreuses étapes d’IA exigent Internet, les applis ont des numéros de version et des fonctions distincts."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[superwhisper.com](https://superwhisper.com) — page d’accueil, section tarifs et FAQ.",
          "[Politique de confidentialité](https://superwhisper.com/privacy) — traitement local et cloud, fournisseurs.",
          "[Conditions](https://superwhisper.com/terms) — droit applicable.",
          "[Politique de remboursement](https://superwhisper.com/refund) — essai, remboursements et adresse de l’entreprise.",
          "[Journal des modifications](https://superwhisper.com/changelog) — version macOS 3.9.1 et modèles.",
          "[Page de téléchargement](https://superwhisper.com/download) — versions et prérequis par plateforme.",
          "[Documentation](https://superwhisper.com/docs) — notes sur les modèles hors ligne et locaux.",
          "[App Store](https://apps.apple.com/us/app/superwhisper/id6471464415) — fiche iOS.",
          "[Organisation GitHub](https://github.com/superultrainc) — dépôts publics."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[LLM locaux pour la voix et l’audio : comparatif](/fr/power-local-llm/local-llm-voice-audio-compared) — outils vocaux côte à côte.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/superwhisper-review-hero-ja.webp",
    "title": "Superwhisperレビュー：日本語対応の音声入力",
    "seoTitle": "Superwhisperレビュー：日本語対応の音声入力",
    "intro": "Superwhisperは、Mac、Windows、Linux、iPhone、Android向けの音声入力アプリで、話した内容を使用中のアプリに入力します。開発元によると、デバイス上で音声モデルを実行でき、クラウドモデルも提供しています。このレビューでは、対応環境、価格、ローカルに残るものとオンラインに送られるものを整理します。",
    "metaDescription": "SuperwhisperはMac、Windows、Linux、iPhone、Androidで使える音声入力アプリ。端末内で動く音声モデルと日本語に対応し、無料プランもあります。",
    "twitterDescription": "Superwhisper：5つの環境で使える音声入力。ローカルとクラウドのモデル、無料プランあり。",
    "audience": "Mac、Windows、Linux、スマートフォンで音声入力を使い、Superwhisperのどの機能がデバイス上で動き、どれがオンラインに送られ、各プランがいくらかを知りたい方向けです。",
    "readTime": "読了6分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "superwhisper review",
    "targetKeywords": [
      "superwhisper レビュー",
      "superwhisper オフライン",
      "superwhisper 料金",
      "音声入力 mac",
      "音声入力アプリ ローカルモデル"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Superwhisperは1つの音声入力アプリをMac、Windows、Linux、iPhone、Androidで使え、開発元によればローカル音声モデルなら音声は端末内に残り、日本語にも対応します。** クラウドモデルもあり、プライバシーポリシーによれば、端末の外に出るものは選ぶモデルで決まります。",
    "quickAnswerTop": {
      "ja": {
        "question": "Superwhisperは音声をクラウドに送りますか。",
        "answer": "5つの環境に対応し、端末の外に出る内容は選ぶモデル次第です。プライバシーポリシーによれば、ローカルモデルでは音声と文字起こしは端末から出ず、クラウドモデルでは音声・文字起こし・プロンプトが処理のために送信されます。",
        "bullets": [
          "無料プラン：料金セクションによるとWhisperモデルを無制限に利用可能。Proでクラウドモデル、ミーティング、ファイル文字起こしが加わります。",
          "Proは月額8.49ドル、年額84.99ドル、買い切り249.99ドル（開発元の価格マークアップによる）。",
          "ドキュメントによると、オフラインのAI整形にはオンデバイスのS1-miniモデルが必要で、それ以外のAI処理にはインターネットが必要です。"
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "Superwhisperの入手",
        "anchor": "get-it"
      },
      {
        "label": "Superwhisperの導入手順",
        "anchor": "setup"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-superwhisper"
      },
      {
        "label": "対応環境とバージョン",
        "anchor": "platforms"
      },
      {
        "label": "必要な環境",
        "anchor": "hardware-requirements"
      },
      {
        "label": "ローカル音声モデル",
        "anchor": "local-models"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "プランと価格",
        "anchor": "plans"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
      },
      {
        "label": "ローカル・クラウドと限界",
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
            "text": "Superwhisperは、開発元によると、デバイス上で音声モデルを実行することもクラウドモデルを使うこともできる音声入力アプリです。"
          },
          {
            "type": "plain-terms",
            "text": "ショートカットを押しながら話すと、カーソル位置にテキストが貼り付けられます。モードで文体や書式が変わり、一部の処理はクラウドを使います。"
          }
        ],
        "items": [
          "ハイブリッド：開発元によると、ローカルの音声モデルはデバイス上で動作し、クラウドモデルも選べます。",
          "対応環境：macOS、Windows、Linux、iOS、Android。開発元によると、Proライセンス1つで全環境をカバーします。",
          "確認したMac版の最新バージョン：3.9.1（2026年12月19日公開）。",
          "価格：無料、Proは月額8.49ドル・年額84.99ドル・買い切り249.99ドル、Enterpriseは要問い合わせ。",
          "ソースコード：PromptQuorumは主要アプリの公開ソースリポジトリを確認できませんでした。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "実機では試していません。本レビューは開発元の公式サイト、ドキュメント、ポリシー、更新履歴に基づきます。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Superwhisperを入手する",
        "content": [
          "**Mac、Windows、Linux版は公式サイトから、iPhoneとAndroid版は各ストアから入手できます。** 返金ポリシーによると、ダウンロードには無料のProお試しが含まれます。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[superwhisper.com](https://superwhisper.com)"
          },
          {
            "項目": "ダウンロード（macOS、Windows、Linux）",
            "リンク": "[superwhisper.com/download](https://superwhisper.com/download)"
          },
          {
            "項目": "iPhone・iPad",
            "リンク": "[App Store](https://apps.apple.com/us/app/superwhisper/id6471464415)"
          },
          {
            "項目": "Android",
            "リンク": "[Google Play](https://play.google.com/store/apps/details?id=com.superultra.superwhisper)"
          },
          {
            "項目": "リリースノート",
            "リンク": "[superwhisper.com/changelog](https://superwhisper.com/changelog)"
          },
          {
            "項目": "プランと価格",
            "リンク": "[superwhisper.com/#pricing](https://superwhisper.com/#pricing)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[superwhisper.com/docs](https://superwhisper.com/docs)"
          }
        ],
        "note": "ダウンロードページ記載の要件：macOS 14以降、Windows 10以降、WaylandとsystemdのLinux、Android 13以降。iOSの最低バージョンはApp Storeの掲載情報を確認してください。開発元によると、オフラインモデルが快適に動くのはApple SiliconのMacのみで、IntelのMacではクラウドモデルが適しています。"
      },
      "setup": {
        "id": "setup",
        "title": "Superwhisperの導入手順",
        "content": [
          "**[クイックスタート](https://superwhisper.com/docs/get-started/quickstart)に基づくMacの手順です。Windowsもほぼ同じです。**"
        ],
        "numberedItems": [
          "superwhisper.comからAppleシリコン版またはIntel版を入れ、アプリケーションにドラッグします。",
          "マイクとアクセシビリティを許可します。システム音声は会議機能にだけ必要です。",
          "マイクを確認し、押し続けるキーを選びます（初期設定は右⌘）。",
          "最初のモードはクラウドモデルです。端末内で使うにはローカル音声モデルを選び、言語を日本語にします。",
          "キーを押しながら話して離すと、カーソル位置に貼り付けられます。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Superwhisper"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Superwhisper": "3.9.1（macOS）、3.11（iOS）"
          },
          {
            "項目": "最終更新",
            "Superwhisper": "2026年12月19日（macOS変更履歴）"
          },
          {
            "項目": "ライセンス",
            "Superwhisper": "商用。公開ソースリポジトリは未確認"
          },
          {
            "項目": "対応環境",
            "Superwhisper": "Mac、Windows、Linux、iOS、Android"
          },
          {
            "項目": "処理",
            "Superwhisper": "ローカルとクラウドのモデル（ハイブリッド）"
          },
          {
            "項目": "価格",
            "Superwhisper": "無料。Pro月額8.49ドル、買い切り249.99ドル"
          },
          {
            "項目": "開発者",
            "Superwhisper": "SuperUltra, Inc.（米国）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-superwhisper",
        "title": "Superwhisperでできること",
        "content": [
          "**Superwhisperは、ショートカットを押している間（またはオンの間）録音し、音声を文字起こしして、使用中のアプリにテキストを貼り付けます。** 開発元はSlack、Gmail、Cursor、メモを例に挙げ、100以上の言語に対応するとしています。",
          "モードでタスクごとに文体、構成、書式を設定できます。スーパーモードは画面に合わせて調整し、カスタムモードでは言語モデルとプロンプトを選べます。語彙リストで固有名詞や用語の表記を固定できます。",
          "Proでは、ミーティング（ドキュメントによるとmacOSのみ）、音声・動画ファイルの文字起こし、あらゆる言語から英語への翻訳が使えます。"
        ]
      },
      "details": {
        "id": "platforms",
        "title": "対応環境とバージョン",
        "content": [
          "**開発元によるとProライセンス1つで全環境を使えますが、アプリごとにバージョン番号と機能が異なります。** ドキュメントでは、ミーティングはmacOSのみとされています。"
        ],
        "columns": [
          "環境",
          "要件",
          "確認した版"
        ],
        "rows": [
          {
            "環境": "macOS",
            "要件": "macOS 14以降。Apple Silicon／Intel",
            "確認した版": "3.9.1"
          },
          {
            "環境": "Windows",
            "要件": "Windows 10以降。x64／ARM64",
            "確認した版": "1.8.3"
          },
          {
            "環境": "Linux",
            "要件": "Wayland、systemd",
            "確認した版": "1.5.1"
          },
          {
            "環境": "iOS",
            "要件": "App Storeの掲載情報を参照",
            "確認した版": "3.11"
          },
          {
            "環境": "Android",
            "要件": "Android 13以降",
            "確認した版": "0.8.1"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "必要な環境",
        "items": [
          "**Mac：**macOS 14以降。開発元はオフラインモデルが快適に動くのはAppleシリコンだとしています。",
          "**Windows：**10または11（x64／ARM64）。GPUは必須ではありませんが、Vulkanがないと一部のローカルモデルは遅いCPU処理になります（[ドキュメント](https://superwhisper.com/docs/get-started/windows)）。",
          "**Windows ARM：**ローカルではParakeet Multilanguageを使います。",
          "**スマホとLinux：**ダウンロードページによればiOS 18以降、Android 13以降、LinuxはWaylandとsystemdが必要です。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカル音声モデル",
        "columns": [
          "モデル",
          "サイズ",
          "プラン"
        ],
        "rows": [
          {
            "モデル": "Whisper Small",
            "サイズ": "500 MB",
            "プラン": "無料"
          },
          {
            "モデル": "Whisper Large v3 Turbo",
            "サイズ": "1.6 GB",
            "プラン": "無料"
          },
          {
            "モデル": "Parakeet（英語）",
            "サイズ": "476 MB",
            "プラン": "Pro"
          },
          {
            "モデル": "Parakeet Multilanguage（24言語）",
            "サイズ": "494 MB",
            "プラン": "Pro"
          },
          {
            "モデル": "Cohere Transcribe（14言語）",
            "サイズ": "1.3 GB",
            "プラン": "Pro"
          }
        ],
        "note": "サイズとプランは[モデルのドキュメント](https://superwhisper.com/docs/models/voice)に基づきます。多言語版Whisperは日本語を含む100以上の言語に対応します。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**SlackやGmailに返信。** キーを押して話すだけで、モードが文体と書式を整えます。",
          "**録音の文字起こし（Pro）。** メニューのTranscribe Fileを選ぶと、現在のモードが適用されます（[ドキュメント](https://superwhisper.com/docs/get-started/transcribe-files)）。",
          "**コーディングエージェントへの指示。** 開発元はCursor、Claude Code、Codexを挙げています。"
        ]
      },
      "pricing": {
        "id": "plans",
        "title": "プランと価格",
        "content": [
          "**料金セクションによると、無料プランはWhisperモデルを無制限に利用でき、Proではクラウド／ローカルのAIモデル、独自のAPIキー、ファイル文字起こし、ミーティング、英語への翻訳、優先サポートが加わります。** 価格はsuperwhisper.comの価格マークアップ（2026年12月23日確認）によるもので、米ドルで請求されます。"
        ],
        "columns": [
          "プラン",
          "価格",
          "含まれるもの"
        ],
        "rows": [
          {
            "プラン": "無料",
            "価格": "0ドル",
            "含まれるもの": "Whisperモデル、100以上の言語"
          },
          {
            "プラン": "Pro 月額",
            "価格": "8.49ドル",
            "含まれるもの": "クラウド／ローカルモデル、会議、ファイル"
          },
          {
            "プラン": "Pro 年額",
            "価格": "84.99ドル",
            "含まれるもの": "月額と同じ。「2か月分無料」"
          },
          {
            "プラン": "Pro 買い切り",
            "価格": "249.99ドル",
            "含まれるもの": "月額と同じ。1回払い"
          },
          {
            "プラン": "Enterprise",
            "価格": "要問い合わせ",
            "含まれるもの": "SOC 2 Type II監査（開発元の記載）、ホスト型モデル"
          }
        ],
        "note": "開発元によると、学生はProが40％オフ、直近の請求から14日以内なら返金でき、Proのお試しは3,000語分です。App StoreとGoogle Playでの購入は、返金ポリシーによるとそれぞれのストア経由で返金されます。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**最初のモードがオフラインだと思う。** クイックスタートによれば、初期設定で作られるのはクラウドモデルのMessageモードです。",
          "**言語をAutomaticのままにする。** [ドキュメント](https://superwhisper.com/docs/common-issues/language-detection)によれば、日本語が英語で出力されることがあります。言語を固定してください。",
          "**語彙リストを長くしすぎる。** 架空の語が出る原因になります。短くし、無音除去を有効にします（[ドキュメント](https://superwhisper.com/docs/common-issues/hallucinations)）。",
          "**貼り付け前に画面を切り替える。** 終了時に入力欄が有効である必要があります（[ドキュメント](https://superwhisper.com/docs/common-issues/pasting-issues)）。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "ローカル・クラウドと限界",
        "content": [
          "**開発元のプライバシーポリシーによると、ローカルモデルでは音声がデバイス上に残り、クラウドモデルでは処理のためにデータが送信されます。**"
        ],
        "items": [
          "ポリシーによると、ローカルモデルでは音声と文字起こしがデバイスの外に出ることはありません。",
          "ポリシーによると、Superwhisperのクラウドモデルでは、音声、文字起こし、プロンプトやコンテキストが同社のサーバーに送られ、メモリ上で処理され、リクエスト完了後は保存されません。",
          "Superwhisper経由で提供されるサードパーティモデル（ポリシーはOpenAI、Anthropic、Google、Groq、xAI、Deepgram、ElevenLabsを挙げています）は各社の規約で処理します。自分のAPIキーを使う場合、アプリはそのプロバイダーに直接リクエストを送ります。",
          "ポリシーは、クラウドの音声と文字起こしについて、学習に使わないこと、内容を保持しないことを保証として挙げています。例外は、問題報告と共有したミーティング要約です。",
          "ドキュメントによると、オフラインのAI整形にはMessageまたはMailモードでオンデバイスのS1-miniモデルが必要で、それ以外のAI処理にはインターネットが必要です。",
          "変更履歴は、Whisper、Parakeet、Cohere Transcribe 2をオフラインの音声モデルとして挙げています。バージョン3.9.0で開発元はS1モデルの名称をS2-VoiceとS2-Languageに変更しましたが、そのどれがローカルで動くかは記載していません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Superwhisperと代替ツールの比較",
        "content": [
          "ディレクトリには次の音声入力ツールもあります。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "価格"
        ],
        "rows": [
          {
            "ツール": "Superwhisper",
            "向いている場合": "パソコンとスマホで使える音声入力アプリ1本が欲しい",
            "価格": "無料／Pro"
          },
          {
            "ツール": "[Handy](/ja/power-local-llm/handy-review)",
            "向いている場合": "デスクトップ向けの無料オープンソース音声入力が欲しい",
            "価格": "無料"
          },
          {
            "ツール": "[VoiceInk](/ja/power-local-llm/voiceink-review)",
            "向いている場合": "ソースが公開されたMac用音声入力が欲しい",
            "価格": "レビュー参照"
          },
          {
            "ツール": "[VoiceTypr](/ja/power-local-llm/voicetypr-review)",
            "向いている場合": "買い切りのMac・Windows用音声入力が欲しい",
            "価格": "レビュー参照"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Superwhisperは無料で使えますか。",
            "a": "開発元によると、Whisperモデルを無制限に使える無料プランがあります。Proは月額8.49ドル、年額84.99ドル、買い切り249.99ドルで、Proのお試しは3,000語分です。"
          },
          {
            "q": "Superwhisperはオフラインで使えますか。",
            "a": "開発元によると、ローカルの音声モデルなら使えます。オフラインのAI整形にはMessageまたはMailモードでオンデバイスのS1-miniモデルが必要で、それ以外のAI処理にはインターネットが必要です。"
          },
          {
            "q": "Superwhisperはオープンソースですか。",
            "a": "PromptQuorumは主要アプリの公開ソースリポジトリを確認できず、サイトにもライセンスの記載はありません。開発元のGitHub組織には、連携用のプラグインや拡張機能が公開されています。"
          },
          {
            "q": "どのプラットフォームで動きますか。",
            "a": "Mac、Windows、Linux、iPhone、Androidです。開発元によると、Proライセンス1つで全プラットフォームをカバーします。"
          },
          {
            "q": "対応言語は何ですか。",
            "a": "開発元は100以上の言語と英語への翻訳をうたっています。変更履歴には、S1モデルのリアルタイム文字起こしが、スペイン語、フランス語、ドイツ語、日本語、中国語、アラビア語を含む14言語で動作するとあり、バージョン3.1.0で日本語UIが追加されたことも記載されています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Superwhisperは、Mac、Windows、Linux、スマホで共通の音声入力アプリを使いたく、無料プランと、開発元によると音声をデバイス上に残せる選択肢を重視する方に向いています。",
          "留保点：PromptQuorumの調べでは公開ソースリポジトリが見つからないこと、クラウドモデルや多くのAI処理にインターネットが必要なこと、アプリごとにバージョンと機能が異なることです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[superwhisper.com](https://superwhisper.com) — トップページ、料金セクション、FAQ。",
          "[プライバシーポリシー](https://superwhisper.com/privacy) — ローカル／クラウド処理、プロバイダー。",
          "[利用規約](https://superwhisper.com/terms) — 準拠法。",
          "[返金ポリシー](https://superwhisper.com/refund) — お試し、返金、会社の住所。",
          "[変更履歴](https://superwhisper.com/changelog) — macOS版3.9.1とモデル。",
          "[ダウンロードページ](https://superwhisper.com/download) — 各環境のバージョンと要件。",
          "[ドキュメント](https://superwhisper.com/docs) — オフライン／ローカルモデルの説明。",
          "[App Store](https://apps.apple.com/us/app/superwhisper/id6471464415) — iOS版の掲載情報。",
          "[GitHub組織](https://github.com/superultrainc) — 公開リポジトリ。"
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
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/superwhisper-review-hero-zh.webp",
    "title": "Superwhisper 评测：可离线的五平台听写",
    "seoTitle": "Superwhisper 评测：可离线的五平台听写",
    "intro": "Superwhisper 是一款适用于 Mac、Windows、Linux、iPhone 和 Android 的语音输入应用，会把你说的话输入到当前使用的应用中。据开发者称，它可以在设备上运行语音模型，也提供云端模型。本评测介绍平台、价格，以及哪些内容留在本地、哪些会上传到网上。",
    "metaDescription": "Superwhisper 支持在 Mac、Windows、Linux、iPhone 和 Android 上向各类应用听写，语音模型可在本机运行，也提供免费方案。",
    "twitterDescription": "Superwhisper：一款覆盖五个平台的听写应用，本地或云端模型，含免费方案。",
    "audience": "在 Mac、Windows、Linux 或手机上使用语音输入，并想了解 Superwhisper 哪些选项在设备上运行、哪些会联网、各方案价格多少的用户。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "superwhisper review",
    "targetKeywords": [
      "superwhisper 评测",
      "superwhisper 离线",
      "superwhisper 价格",
      "mac 语音转文字",
      "本地模型语音输入应用"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Superwhisper 让一款听写应用覆盖 Mac、Windows、Linux、iPhone 和 Android，据开发者介绍，使用本地语音模型时音频留在设备上。** 它也提供云端模型；据隐私政策，哪些数据离开设备由所选模型决定。",
    "quickAnswerTop": {
      "zh": {
        "question": "Superwhisper 会把我的音频发送到云端吗？",
        "answer": "一款应用覆盖五个平台，哪些数据离开设备取决于所选模型。隐私政策称，使用本地模型时音频和文字记录绝不离开设备；云端模型会发送音频、文字记录和提示词进行处理。",
        "bullets": [
          "免费方案：据定价部分，可不限量使用 Whisper 模型；Pro 增加云端模型、会议和文件转写。",
          "Pro 每月 $8.49、每年 $84.99 或一次性 $249.99（据开发者的价格标记）。",
          "据文档，离线 AI 格式化需要设备端的 S1-mini 模型；其他 AI 处理需要联网。"
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 Superwhisper",
        "anchor": "get-it"
      },
      {
        "label": "如何安装 Superwhisper",
        "anchor": "setup"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-superwhisper"
      },
      {
        "label": "平台与版本",
        "anchor": "platforms"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "本地语音模型",
        "anchor": "local-models"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "方案与价格",
        "anchor": "plans"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "本地、云端与限制",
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
            "text": "Superwhisper 是一款语音输入应用，据其开发者称，既可以在设备上运行语音模型，也可以使用云端模型。"
          },
          {
            "type": "plain-terms",
            "text": "按住快捷键说话，文字就会粘贴到光标所在位置。模式会改变语气和格式；部分步骤会使用云端。"
          }
        ],
        "items": [
          "混合方式：据开发者称，本地语音模型在设备上运行，云端模型是可选项。",
          "平台：macOS、Windows、Linux、iOS 和 Android；开发者称一个 Pro 许可证涵盖所有平台。",
          "已查阅的 Mac 最新版本：3.9.1，发布于 2026年12月19日。",
          "价格：免费；Pro 每月 $8.49、每年 $84.99 或一次性 $249.99；Enterprise 需咨询。",
          "源代码：PromptQuorum 未找到主要应用的公开源代码仓库。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "未经实测：本评测依据开发者的官网、文档、政策和更新日志。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Superwhisper",
        "content": [
          "**可从官网下载 Mac、Windows 或 Linux 版，iPhone 和 Android 版则从各自的应用商店获取。** 据退款政策，每次下载都包含免费的 Pro 试用。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[superwhisper.com](https://superwhisper.com)"
          },
          {
            "项目": "下载（macOS、Windows、Linux）",
            "链接": "[superwhisper.com/download](https://superwhisper.com/download)"
          },
          {
            "项目": "iPhone 和 iPad",
            "链接": "[App Store](https://apps.apple.com/us/app/superwhisper/id6471464415)"
          },
          {
            "项目": "Android",
            "链接": "[Google Play](https://play.google.com/store/apps/details?id=com.superultra.superwhisper)"
          },
          {
            "项目": "发布说明",
            "链接": "[superwhisper.com/changelog](https://superwhisper.com/changelog)"
          },
          {
            "项目": "方案与价格",
            "链接": "[superwhisper.com/#pricing](https://superwhisper.com/#pricing)"
          },
          {
            "项目": "文档",
            "链接": "[superwhisper.com/docs](https://superwhisper.com/docs)"
          }
        ],
        "note": "下载页面列出的要求：macOS 14 或更高、Windows 10 或更高、带 Wayland 和 systemd 的 Linux、Android 13 或更高；iOS 的最低版本请查看 App Store 页面。开发者称，离线模型只在 Apple Silicon Mac 上运行良好，Intel Mac 更适合使用云端模型。"
      },
      "setup": {
        "id": "setup",
        "title": "如何安装 Superwhisper",
        "content": [
          "**以下为依据[快速入门](https://superwhisper.com/docs/get-started/quickstart)的 Mac 步骤；Windows 类似。**"
        ],
        "numberedItems": [
          "从 superwhisper.com 下载 Apple 芯片版或 Intel 版，拖入“应用程序”。",
          "授予麦克风和辅助功能权限；系统音频仅会议功能需要。",
          "说几句话检查麦克风，并选择按住说话的按键（默认右 ⌘）。",
          "首个模式使用云端模型：要保持本地运行，请选择本地语音模型。",
          "按住按键说话，松开后文字粘贴到光标处。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Superwhisper"
        ],
        "rows": [
          {
            "项目": "版本",
            "Superwhisper": "3.9.1（macOS）；3.11（iOS）"
          },
          {
            "项目": "最近更新",
            "Superwhisper": "2026年12月19日（macOS 更新日志）"
          },
          {
            "项目": "许可",
            "Superwhisper": "商业软件；未找到公开源码仓库"
          },
          {
            "项目": "平台",
            "Superwhisper": "Mac、Windows、Linux、iOS、Android"
          },
          {
            "项目": "处理方式",
            "Superwhisper": "本地与云端模型（混合）"
          },
          {
            "项目": "价格",
            "Superwhisper": "免费；Pro $8.49/月；一次性 $249.99"
          },
          {
            "项目": "开发者",
            "Superwhisper": "SuperUltra, Inc.（美国）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-superwhisper",
        "title": "Superwhisper 能做什么",
        "content": [
          "**Superwhisper 在你按住或切换快捷键期间录音，转写语音，并把文字粘贴到当前使用的应用中。** 开发者以 Slack、Gmail、Cursor 和备忘录为例，并称支持 100 多种语言。",
          "模式可按任务设定语气、结构和格式。Super Mode 会根据屏幕内容调整，自定义模式可选择语言模型和提示词，词汇表则让名称和术语保持你想要的写法。",
          "Pro 增加会议（据文档仅限 macOS）、音频和视频文件转写，以及把任意语言翻译成英语。"
        ]
      },
      "details": {
        "id": "platforms",
        "title": "平台与版本",
        "content": [
          "**据开发者称，一个 Pro 许可证涵盖所有平台，但各应用的版本号和功能并不相同。** 文档列出的会议功能仅限 macOS。"
        ],
        "columns": [
          "平台",
          "要求",
          "已查阅版本"
        ],
        "rows": [
          {
            "平台": "macOS",
            "要求": "macOS 14+；Apple Silicon 和 Intel",
            "已查阅版本": "3.9.1"
          },
          {
            "平台": "Windows",
            "要求": "Windows 10+；x64 和 ARM64",
            "已查阅版本": "1.8.3"
          },
          {
            "平台": "Linux",
            "要求": "Wayland 和 systemd",
            "已查阅版本": "1.5.1"
          },
          {
            "平台": "iOS",
            "要求": "见 App Store 页面",
            "已查阅版本": "3.11"
          },
          {
            "平台": "Android",
            "要求": "Android 13+",
            "已查阅版本": "0.8.1"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "**Mac：**macOS 14 或更高；开发者称离线模型只有在 Apple 芯片上运行得很好。",
          "**Windows：**10 或 11，x64 或 ARM64；不要求显卡，但没有 Vulkan 时部分本地模型会改用慢得多的 CPU（[文档](https://superwhisper.com/docs/get-started/windows)）。",
          "**Windows ARM：**本地可用 Parakeet Multilanguage。",
          "**手机与 Linux：**下载页列明 iOS 18 或更高、Android 13 或更高、带 Wayland 和 systemd 的 Linux。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地语音模型",
        "columns": [
          "模型",
          "大小",
          "方案"
        ],
        "rows": [
          {
            "模型": "Whisper Small",
            "大小": "500 MB",
            "方案": "免费"
          },
          {
            "模型": "Whisper Large v3 Turbo",
            "大小": "1.6 GB",
            "方案": "免费"
          },
          {
            "模型": "Parakeet（英语）",
            "大小": "476 MB",
            "方案": "Pro"
          },
          {
            "模型": "Parakeet Multilanguage（24 种语言）",
            "大小": "494 MB",
            "方案": "Pro"
          },
          {
            "模型": "Cohere Transcribe（14 种语言）",
            "大小": "1.3 GB",
            "方案": "Pro"
          }
        ],
        "note": "大小与方案来自[模型文档](https://superwhisper.com/docs/models/voice)。多语言版 Whisper 覆盖 100 多种语言。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**回复 Slack 或 Gmail。** 按住按键说话，模式决定语气和格式。",
          "**转写录音（Pro）。** 在菜单中选择 Transcribe File，按当前模式处理（[文档](https://superwhisper.com/docs/get-started/transcribe-files)）。",
          "**对编程代理口述。** 开发者提到 Cursor、Claude Code 和 Codex。"
        ]
      },
      "pricing": {
        "id": "plans",
        "title": "方案与价格",
        "content": [
          "**据定价部分，免费方案可不限量使用 Whisper 模型；Pro 增加云端和本地 AI 模型、自带 API 密钥、文件转写、会议、翻译成英语和优先支持。** 价格来自 superwhisper.com 的价格标记（2026年12月23日查阅），以美元计费。"
        ],
        "columns": [
          "方案",
          "价格",
          "包含"
        ],
        "rows": [
          {
            "方案": "免费",
            "价格": "$0",
            "包含": "Whisper 模型，100 多种语言"
          },
          {
            "方案": "Pro 月付",
            "价格": "$8.49",
            "包含": "云端和本地模型、会议、文件"
          },
          {
            "方案": "Pro 年付",
            "价格": "$84.99",
            "包含": "同月付；“2 个月免费”"
          },
          {
            "方案": "Pro 终身",
            "价格": "$249.99",
            "包含": "同月付；一次付清"
          },
          {
            "方案": "Enterprise",
            "价格": "需咨询",
            "包含": "SOC 2 Type II 审计（开发者称）；托管模型"
          }
        ],
        "note": "据开发者称，学生购买 Pro 可享 6 折，最近一次扣款后 14 天内可退款，Pro 试用额度为 3,000 词。据退款政策，通过 App Store 和 Google Play 购买的订单由对应商店退款。"
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**以为首个模式是离线的。** 快速入门称安装后创建的是使用云端模型的 Message 模式。",
          "**语言保持 Automatic。** [文档](https://superwhisper.com/docs/common-issues/language-detection)称非英语语音可能被输出为英语；请固定语言。",
          "**词汇表过长。** 可能导致凭空出现的词；请精简并保持静音去除开启（[文档](https://superwhisper.com/docs/common-issues/hallucinations)）。",
          "**粘贴前切换窗口。** 听写结束时文本框必须处于激活状态（[文档](https://superwhisper.com/docs/common-issues/pasting-issues)）。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "本地、云端与限制",
        "content": [
          "**据开发者的隐私政策，本地模型让音频留在设备上，云端模型会发送数据进行处理。**"
        ],
        "items": [
          "政策称，使用本地模型时，音频和转写内容不会离开设备。",
          "政策称，使用 Superwhisper 云端模型时，音频、转写内容及任何提示词或上下文会发送到其服务器，在内存中处理，请求完成后不会保存。",
          "通过 Superwhisper 提供的第三方模型（政策列出 OpenAI、Anthropic、Google、Groq、xAI、Deepgram 和 ElevenLabs）按各自条款处理请求；使用自己的 API 密钥时，应用会直接向该提供商发送请求。",
          "政策列出了针对云端音频和转写内容的保证：不用于训练、不保留内容，例外是问题报告和已分享的会议摘要。",
          "文档称，离线 AI 格式化需要在 Message 或 Mail 模式下使用设备端的 S1-mini 模型；其他 AI 处理需要联网。",
          "更新日志将 Whisper、Parakeet 和 Cohere Transcribe 2 列为离线语音模型；在 3.9.0 版本中，开发者把 S1 模型改名为 S2-Voice 和 S2-Language，但未说明其中哪些在本地运行。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Superwhisper 与替代方案",
        "content": [
          "目录中还有这些语音输入工具。"
        ],
        "columns": [
          "工具",
          "适合的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "Superwhisper",
            "适合的情况": "想要一款覆盖电脑和手机的语音输入应用",
            "价格": "免费 / Pro"
          },
          {
            "工具": "[Handy](/zh/power-local-llm/handy-review)",
            "适合的情况": "想要桌面端免费开源语音输入",
            "价格": "免费"
          },
          {
            "工具": "[VoiceInk](/zh/power-local-llm/voiceink-review)",
            "适合的情况": "想要源码公开的 Mac 语音输入",
            "价格": "见评测"
          },
          {
            "工具": "[VoiceTypr](/zh/power-local-llm/voicetypr-review)",
            "适合的情况": "想要一次性付费的 Mac 和 Windows 语音输入",
            "价格": "见评测"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Superwhisper 免费吗？",
            "a": "据开发者称，有免费方案，可不限量使用 Whisper 模型。Pro 每月 $8.49、每年 $84.99 或一次性 $249.99，Pro 试用额度为 3,000 词。"
          },
          {
            "q": "Superwhisper 可以离线使用吗？",
            "a": "据开发者称，使用本地语音模型可以。离线 AI 格式化需要在 Message 或 Mail 模式下使用设备端的 S1-mini 模型；其他 AI 处理需要联网。"
          },
          {
            "q": "Superwhisper 是开源的吗？",
            "a": "PromptQuorum 未找到主要应用的公开源代码仓库，网站也未说明许可证。开发者的 GitHub 组织中有集成插件和扩展。"
          },
          {
            "q": "Superwhisper 支持哪些平台？",
            "a": "Mac、Windows、Linux、iPhone 和 Android。开发者称一个 Pro 许可证涵盖所有平台。"
          },
          {
            "q": "支持哪些语言？",
            "a": "开发者称支持 100 多种语言，并可翻译成英语。其更新日志提到 S1 模型的实时转写支持 14 种语言，包括西班牙语、法语、德语、日语、中文和阿拉伯语。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Superwhisper 适合想用一款应用覆盖 Mac、Windows、Linux 和手机，并看重免费方案以及（据开发者称）让语音留在设备上这一选项的用户。",
          "保留意见：PromptQuorum 未找到公开源代码仓库，云端模型和许多 AI 步骤需要联网，各应用的版本号和功能不同。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[superwhisper.com](https://superwhisper.com) — 首页、定价部分和常见问题。",
          "[隐私政策](https://superwhisper.com/privacy) — 本地与云端处理、服务提供商。",
          "[服务条款](https://superwhisper.com/terms) — 适用法律。",
          "[退款政策](https://superwhisper.com/refund) — 试用、退款和公司地址。",
          "[更新日志](https://superwhisper.com/changelog) — macOS 3.9.1 版本和模型。",
          "[下载页面](https://superwhisper.com/download) — 各平台版本和要求。",
          "[文档](https://superwhisper.com/docs) — 离线和本地模型说明。",
          "[App Store](https://apps.apple.com/us/app/superwhisper/id6471464415) — iOS 页面。",
          "[GitHub 组织](https://github.com/superultrainc) — 公开仓库。"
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
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/superwhisper-review-hero-pt.webp",
    "title": "Superwhisper Review: ditado local em cinco plataformas",
    "seoTitle": "Superwhisper Review: ditado local em cinco plataformas",
    "intro": "O Superwhisper é um app de ditado para Mac, Windows, Linux, iPhone e Android que digita sua voz no app que você está usando. Segundo o desenvolvedor, ele pode executar modelos de voz no dispositivo e também oferece modelos na nuvem. Esta análise cobre plataformas, preços e o que fica local ou vai para a internet.",
    "metaDescription": "O Superwhisper dita nos seus apps no Mac, Windows, Linux, iPhone e Android, com modelos de voz que podem rodar no aparelho. Há plano grátis.",
    "twitterDescription": "Superwhisper: um app de ditado em cinco plataformas, com modelos locais ou na nuvem e plano grátis.",
    "audience": "Pessoas que ditam no Mac, Windows, Linux ou no celular e querem saber quais opções do Superwhisper rodam no dispositivo, quais vão para a internet e quanto custam os planos.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "superwhisper review",
    "targetKeywords": [
      "análise superwhisper",
      "superwhisper offline",
      "superwhisper preço",
      "voz para texto mac",
      "app de ditado modelos locais"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Superwhisper leva um mesmo app de ditado ao Mac, Windows, Linux, iPhone e Android, e segundo o desenvolvedor os modelos de voz locais mantêm seu áudio no aparelho.** Há também modelos na nuvem; segundo a política de privacidade, o modelo escolhido decide o que sai do aparelho.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Superwhisper envia meu áudio para a nuvem?",
        "answer": "Um app cobre cinco plataformas, e o que sai do aparelho depende do modelo escolhido. A política de privacidade diz que com um modelo local o áudio e as transcrições nunca saem do aparelho; os modelos na nuvem enviam áudio, transcrição e prompt para processamento.",
        "bullets": [
          "Plano grátis: uso ilimitado de modelos Whisper, segundo a seção de preços; o Pro adiciona modelos na nuvem, reuniões e transcrição de arquivos.",
          "O Pro custa US$ 8,49 por mês, US$ 84,99 por ano ou US$ 249,99 uma vez, conforme a marcação de preços do desenvolvedor.",
          "Segundo a documentação, a formatação por IA offline exige o modelo local S1-mini; o restante do processamento por IA exige internet."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o Superwhisper",
        "anchor": "get-it"
      },
      {
        "label": "Como instalar o Superwhisper",
        "anchor": "setup"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-superwhisper"
      },
      {
        "label": "Plataformas e versões",
        "anchor": "platforms"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modelos de voz locais",
        "anchor": "local-models"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Planos e preços",
        "anchor": "plans"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Local, nuvem e limites",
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
            "text": "O Superwhisper é um app de ditado que, segundo o desenvolvedor, pode executar modelos de voz no seu dispositivo ou usar modelos na nuvem."
          },
          {
            "type": "plain-terms",
            "text": "Você mantém um atalho, fala, e o texto é colado onde está o cursor. Os modos mudam o tom e o formato; algumas etapas usam a nuvem."
          }
        ],
        "items": [
          "Híbrido: modelos de voz locais rodam no dispositivo e modelos na nuvem são uma opção, segundo o desenvolvedor.",
          "Plataformas: macOS, Windows, Linux, iOS e Android; o desenvolvedor diz que uma licença Pro cobre todas.",
          "Última versão do Mac consultada: 3.9.1, publicada em 19 de dezembro de 2026.",
          "Preços: grátis; Pro US$ 8,49 por mês, US$ 84,99 por ano ou US$ 249,99 uma vez; Enterprise sob consulta.",
          "Código-fonte: a PromptQuorum não encontrou repositório público do código dos apps principais."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Não testado na prática: esta análise se baseia no site, na documentação, nas políticas e no registro de versões do desenvolvedor."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Superwhisper",
        "content": [
          "**Baixe o app para Mac, Windows ou Linux no site, ou instale os apps de iPhone e Android pelas lojas.** Cada download inclui um teste Pro gratuito, segundo a política de reembolso."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[superwhisper.com](https://superwhisper.com)"
          },
          {
            "Item": "Download (macOS, Windows, Linux)",
            "Link": "[superwhisper.com/download](https://superwhisper.com/download)"
          },
          {
            "Item": "iPhone e iPad",
            "Link": "[App Store](https://apps.apple.com/us/app/superwhisper/id6471464415)"
          },
          {
            "Item": "Android",
            "Link": "[Google Play](https://play.google.com/store/apps/details?id=com.superultra.superwhisper)"
          },
          {
            "Item": "Notas de versão",
            "Link": "[superwhisper.com/changelog](https://superwhisper.com/changelog)"
          },
          {
            "Item": "Planos e preços",
            "Link": "[superwhisper.com/#pricing](https://superwhisper.com/#pricing)"
          },
          {
            "Item": "Documentação",
            "Link": "[superwhisper.com/docs](https://superwhisper.com/docs)"
          }
        ],
        "note": "Requisitos da página de download: macOS 14 ou posterior, Windows 10 ou posterior, Linux com Wayland e systemd, Android 13 ou posterior; o mínimo do iOS está na página da App Store. O desenvolvedor diz que os modelos offline só rodam bem em Macs com Apple Silicon e que Macs Intel funcionam melhor com modelos na nuvem."
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o Superwhisper",
        "content": [
          "**Passos para Mac segundo o [guia de início](https://superwhisper.com/docs/get-started/quickstart); no Windows é parecido.**"
        ],
        "numberedItems": [
          "Baixe em superwhisper.com a versão para Apple silicon ou Intel e arraste para Aplicativos.",
          "Permita microfone e acessibilidade; o áudio do sistema só é necessário para reuniões.",
          "Teste o microfone e escolha uma tecla para segurar (⌘ direita por padrão).",
          "O primeiro modo usa modelos na nuvem: para ficar local, escolha um modelo de voz local.",
          "Segure a tecla, fale e solte: o texto é colado no cursor."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Superwhisper"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Superwhisper": "3.9.1 (macOS); 3.11 (iOS)"
          },
          {
            "Atributo": "Última atualização",
            "Superwhisper": "19 de dezembro de 2026 (registro do macOS)"
          },
          {
            "Atributo": "Licença",
            "Superwhisper": "Comercial; sem repositório público encontrado"
          },
          {
            "Atributo": "Plataforma",
            "Superwhisper": "Mac, Windows, Linux, iOS, Android"
          },
          {
            "Atributo": "Processamento",
            "Superwhisper": "Modelos locais e na nuvem (híbrido)"
          },
          {
            "Atributo": "Preço",
            "Superwhisper": "Grátis; Pro US$ 8,49/mês; US$ 249,99 uma vez"
          },
          {
            "Atributo": "Autor",
            "Superwhisper": "SuperUltra, Inc. (EUA)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-superwhisper",
        "title": "O que o Superwhisper faz",
        "content": [
          "**O Superwhisper grava enquanto você mantém ou alterna um atalho, transcreve a fala e cola o texto no app que você está usando.** O desenvolvedor cita Slack, Gmail, Cursor e Notas como exemplos e diz que oferece suporte a mais de 100 idiomas.",
          "Os modos definem tom, estrutura e formatação por tarefa. O Super Mode se adapta à tela, os modos personalizados permitem escolher o modelo de linguagem e o prompt, e uma lista de vocabulário mantém nomes e termos escritos do seu jeito.",
          "O Pro adiciona reuniões (somente macOS, segundo a documentação), transcrição de arquivos de áudio e vídeo e tradução de qualquer idioma para o inglês."
        ]
      },
      "details": {
        "id": "platforms",
        "title": "Plataformas e versões",
        "content": [
          "**Uma licença Pro cobre todas as plataformas, segundo o desenvolvedor, mas os apps têm números de versão e recursos diferentes.** A documentação lista as reuniões apenas para macOS."
        ],
        "columns": [
          "Plataforma",
          "Requisito",
          "Versão consultada"
        ],
        "rows": [
          {
            "Plataforma": "macOS",
            "Requisito": "macOS 14+; Apple Silicon e Intel",
            "Versão consultada": "3.9.1"
          },
          {
            "Plataforma": "Windows",
            "Requisito": "Windows 10+; x64 e ARM64",
            "Versão consultada": "1.8.3"
          },
          {
            "Plataforma": "Linux",
            "Requisito": "Wayland e systemd",
            "Versão consultada": "1.5.1"
          },
          {
            "Plataforma": "iOS",
            "Requisito": "Ver a página da App Store",
            "Versão consultada": "3.11"
          },
          {
            "Plataforma": "Android",
            "Requisito": "Android 13+",
            "Versão consultada": "0.8.1"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Mac:** macOS 14 ou mais novo; segundo o desenvolvedor, os modelos offline só rodam bem de verdade em Apple silicon.",
          "**Windows:** 10 ou 11, x64 ou ARM64; GPU não é obrigatória, mas sem Vulkan alguns modelos locais vão para a CPU, bem mais lenta ([docs](https://superwhisper.com/docs/get-started/windows)).",
          "**Windows ARM:** a opção local é o Parakeet Multilanguage.",
          "**Celulares e Linux:** iOS 18 ou mais novo segundo a página de download, Android 13 ou mais novo, Linux com Wayland e systemd."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos de voz locais",
        "columns": [
          "Modelo",
          "Tamanho",
          "Plano"
        ],
        "rows": [
          {
            "Modelo": "Whisper Small",
            "Tamanho": "500 MB",
            "Plano": "Grátis"
          },
          {
            "Modelo": "Whisper Large v3 Turbo",
            "Tamanho": "1,6 GB",
            "Plano": "Grátis"
          },
          {
            "Modelo": "Parakeet (inglês)",
            "Tamanho": "476 MB",
            "Plano": "Pro"
          },
          {
            "Modelo": "Parakeet Multilanguage (24)",
            "Tamanho": "494 MB",
            "Plano": "Pro"
          },
          {
            "Modelo": "Cohere Transcribe (14)",
            "Tamanho": "1,3 GB",
            "Plano": "Pro"
          }
        ],
        "note": "Tamanhos e planos segundo a [documentação dos modelos](https://superwhisper.com/docs/models/voice). Os Whisper multilíngues cobrem mais de 100 idiomas."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Responder no Slack ou Gmail.** Segure a tecla e fale; um modo define tom e formato.",
          "**Transcrever uma gravação (Pro).** Escolha Transcribe File no menu; o modo ativo é aplicado ([docs](https://superwhisper.com/docs/get-started/transcribe-files)).",
          "**Conversar com um agente de código.** O desenvolvedor cita Cursor, Claude Code e Codex."
        ]
      },
      "pricing": {
        "id": "plans",
        "title": "Planos e preços",
        "content": [
          "**O plano grátis permite uso ilimitado dos modelos Whisper; o Pro adiciona modelos de IA locais e na nuvem, suas próprias chaves de API, transcrição de arquivos, reuniões, tradução para o inglês e suporte prioritário, segundo a seção de preços.** Os preços vêm da marcação de preços de superwhisper.com, consultada em 23 de dezembro de 2026, e são cobrados em dólares americanos."
        ],
        "columns": [
          "Plano",
          "Preço",
          "Inclui"
        ],
        "rows": [
          {
            "Plano": "Grátis",
            "Preço": "US$ 0",
            "Inclui": "Modelos Whisper, mais de 100 idiomas"
          },
          {
            "Plano": "Pro mensal",
            "Preço": "US$ 8,49",
            "Inclui": "Modelos locais e na nuvem, reuniões, arquivos"
          },
          {
            "Plano": "Pro anual",
            "Preço": "US$ 84,99",
            "Inclui": "Igual ao mensal; “2 meses grátis”"
          },
          {
            "Plano": "Pro vitalício",
            "Preço": "US$ 249,99",
            "Inclui": "Igual ao mensal; pagamento único"
          },
          {
            "Plano": "Enterprise",
            "Preço": "Sob consulta",
            "Inclui": "SOC 2 Type II (segundo o desenvolvedor); modelos hospedados"
          }
        ],
        "note": "Segundo o desenvolvedor, estudantes têm 40% de desconto no Pro, há reembolso em até 14 dias após a última cobrança e o teste Pro cobre 3.000 palavras. Compras na App Store e no Google Play são reembolsadas por essas lojas, segundo a política de reembolso. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Achar que o primeiro modo é offline.** O guia diz que a instalação cria um modo Message com modelos na nuvem.",
          "**Deixar o idioma em Automatic.** Segundo a [documentação](https://superwhisper.com/docs/common-issues/language-detection), fala em outro idioma pode sair em inglês; fixe o idioma.",
          "**Vocabulário longo demais.** Pode gerar palavras inventadas; mantenha-o curto e deixe a remoção de silêncio ligada ([docs](https://superwhisper.com/docs/common-issues/hallucinations)).",
          "**Trocar de janela antes de colar.** O campo de texto precisa estar ativo no fim do ditado ([docs](https://superwhisper.com/docs/common-issues/pasting-issues))."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Local, nuvem e limites",
        "content": [
          "**Os modelos locais mantêm o áudio no dispositivo; os modelos na nuvem enviam dados para processamento, segundo a política de privacidade do desenvolvedor.**"
        ],
        "items": [
          "A política diz que, com um modelo local, o áudio e as transcrições nunca saem do dispositivo.",
          "A política diz que, com um modelo na nuvem do Superwhisper, o áudio, a transcrição e qualquer prompt ou contexto são enviados aos servidores dele, processados em memória e não armazenados após a conclusão da solicitação.",
          "Modelos de terceiros oferecidos pelo Superwhisper (a política cita OpenAI, Anthropic, Google, Groq, xAI, Deepgram e ElevenLabs) processam as solicitações sob seus próprios termos; com sua própria chave de API, o app envia as solicitações diretamente a esse provedor.",
          "A política lista garantias de não uso para treinamento e de não retenção de conteúdo para áudio e transcrições na nuvem, com exceções para relatórios de problemas e resumos de reuniões compartilhados.",
          "A documentação diz que a formatação por IA offline exige o modelo local S1-mini no modo Message ou Mail; o restante do processamento por IA exige internet.",
          "O registro de alterações cita Whisper, Parakeet e Cohere Transcribe 2 como modelos de voz offline; na versão 3.9.0 o desenvolvedor renomeou seus modelos S1 para S2-Voice e S2-Language e não informa ali quais rodam localmente."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Superwhisper vs. alternativas",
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
            "Ferramenta": "Superwhisper",
            "Escolha quando": "Você quer um só app de ditado para desktop e celular",
            "Preço": "Grátis / Pro"
          },
          {
            "Ferramenta": "[Handy](/pt/power-local-llm/handy-review)",
            "Escolha quando": "Você quer ditado de código aberto grátis no desktop",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[VoiceInk](/pt/power-local-llm/voiceink-review)",
            "Escolha quando": "Você quer ditado no Mac com código aberto",
            "Preço": "Veja a análise"
          },
          {
            "Ferramenta": "[VoiceTypr](/pt/power-local-llm/voicetypr-review)",
            "Escolha quando": "Você quer ditado para Mac e Windows com pagamento único",
            "Preço": "Veja a análise"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Superwhisper é grátis?",
            "a": "Segundo o desenvolvedor, há um plano grátis com uso ilimitado de modelos Whisper. O Pro custa, segundo o desenvolvedor, US$ 8,49 por mês, US$ 84,99 por ano ou US$ 249,99 uma vez, e o teste Pro cobre 3.000 palavras."
          },
          {
            "q": "O Superwhisper funciona offline?",
            "a": "Segundo o desenvolvedor, sim, com modelos de voz locais. A formatação por IA offline exige o modelo local S1-mini no modo Message ou Mail; o restante do processamento por IA exige internet."
          },
          {
            "q": "O Superwhisper é código aberto?",
            "a": "A PromptQuorum não encontrou repositório público do código dos apps principais, e o site não indica licença. A organização do desenvolvedor no GitHub hospeda plugins de integração e extensões."
          },
          {
            "q": "Em quais plataformas o Superwhisper funciona?",
            "a": "Mac, Windows, Linux, iPhone e Android. O desenvolvedor diz que uma licença Pro cobre todas."
          },
          {
            "q": "Quais idiomas ele aceita?",
            "a": "O desenvolvedor informa mais de 100 idiomas, com tradução para o inglês. O registro de alterações menciona transcrição em tempo real em 14 idiomas para o modelo S1, incluindo espanhol, francês, alemão, japonês, chinês e árabe."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Superwhisper serve para quem quer um só app de ditado para Mac, Windows, Linux e celular, com plano grátis e, segundo o desenvolvedor, a opção de manter a voz no dispositivo.",
          "As ressalvas: a PromptQuorum não encontrou repositório público do código, os modelos na nuvem e muitas etapas de IA exigem internet, os apps têm números de versão e recursos diferentes."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[superwhisper.com](https://superwhisper.com) — página inicial, seção de preços e FAQ.",
          "[Política de privacidade](https://superwhisper.com/privacy) — processamento local e na nuvem, provedores.",
          "[Termos](https://superwhisper.com/terms) — lei aplicável.",
          "[Política de reembolso](https://superwhisper.com/refund) — teste, reembolsos e endereço da empresa.",
          "[Registro de alterações](https://superwhisper.com/changelog) — versão 3.9.1 do macOS e modelos.",
          "[Página de download](https://superwhisper.com/download) — versões e requisitos por plataforma.",
          "[Documentação](https://superwhisper.com/docs) — notas sobre modelos offline e locais.",
          "[App Store](https://apps.apple.com/us/app/superwhisper/id6471464415) — página do iOS.",
          "[Organização no GitHub](https://github.com/superultrainc) — repositórios públicos."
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
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/superwhisper-review-hero-ar.webp",
    "title": "مراجعة Superwhisper: إملاء محلي على خمس منصات",
    "seoTitle": "مراجعة Superwhisper: إملاء محلي على خمس منصات",
    "intro": "Superwhisper تطبيق إملاء لأنظمة Mac وWindows وLinux وiPhone وAndroid يكتب كلامك داخل التطبيق الذي تستخدمه. بحسب المطوّر، يمكنه تشغيل نماذج صوتية على الجهاز، ويقدّم كذلك نماذج سحابية. تغطي هذه المراجعة المنصات والأسعار وما يبقى محليًا وما يُرسل عبر الإنترنت.",
    "metaDescription": "يكتب Superwhisper بالإملاء في تطبيقاتك على Mac وWindows وLinux وiPhone وAndroid، بنماذج صوتية يمكن تشغيلها على جهازك، مع خطة مجانية.",
    "twitterDescription": "Superwhisper: تطبيق إملاء واحد على خمس منصات، بنماذج محلية أو سحابية وخطة مجانية.",
    "audience": "من يُملي على Mac أو Windows أو Linux أو الهاتف ويريد معرفة أي خيارات Superwhisper تعمل على الجهاز وأيها يتصل بالإنترنت وكم تكلّف الخطط.",
    "readTime": "قراءة 6 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "superwhisper review",
    "targetKeywords": [
      "مراجعة superwhisper",
      "superwhisper بدون اتصال",
      "سعر superwhisper",
      "تحويل الصوت إلى نص mac",
      "تطبيق إملاء بنماذج محلية"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**‏يوفر Superwhisper تطبيق إملاء واحدًا على Mac وWindows وLinux وiPhone وAndroid، وبحسب المطوّر تُبقي نماذجه الصوتية المحلية صوتك على الجهاز.** وتتوفر نماذج سحابية أيضًا؛ وبحسب سياسة الخصوصية يحدد النموذج المختار ما يغادر جهازك.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يرسل Superwhisper صوتي إلى السحابة؟",
        "answer": "يغطي تطبيق واحد خمس منصات، وما يغادر الجهاز يتوقف على النموذج الذي تختاره. تقول سياسة الخصوصية إن الصوت والنصوص لا تغادر الجهاز أبدًا مع النموذج المحلي، أما النماذج السحابية فترسل الصوت والنص والمطالبة للمعالجة.",
        "bullets": [
          "الخطة المجانية: استخدام غير محدود لنماذج Whisper بحسب قسم الأسعار؛ وتضيف Pro النماذج السحابية والاجتماعات وتفريغ الملفات.",
          "تكلّف Pro ‏8.49 دولارًا شهريًا أو 84.99 دولارًا سنويًا أو 249.99 دولارًا مرة واحدة، بحسب وسم الأسعار لدى المطوّر.",
          "بحسب التوثيق، يحتاج التنسيق بالذكاء الاصطناعي دون اتصال إلى النموذج المحلي S1-mini على الجهاز؛ أما بقية المعالجة بالذكاء الاصطناعي فتحتاج إلى الإنترنت."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على Superwhisper",
        "anchor": "get-it"
      },
      {
        "label": "خطوات إعداد Superwhisper",
        "anchor": "setup"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما يفعله",
        "anchor": "what-is-superwhisper"
      },
      {
        "label": "المنصات والإصدارات",
        "anchor": "platforms"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "النماذج الصوتية المحلية",
        "anchor": "local-models"
      },
      {
        "label": "أمثلة الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "الخطط والأسعار",
        "anchor": "plans"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "المحلي والسحابي والحدود",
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
            "text": "Superwhisper تطبيق إملاء يمكنه، بحسب مطوّره، تشغيل نماذج صوتية على جهازك أو استخدام نماذج سحابية."
          },
          {
            "type": "plain-terms",
            "text": "تضغط اختصارًا وتتكلم، فيُلصق النص عند المؤشر. تغيّر الأوضاع النبرة والتنسيق؛ وبعض الخطوات تستخدم السحابة."
          }
        ],
        "items": [
          "هجين: تعمل النماذج الصوتية المحلية على الجهاز والنماذج السحابية خيار إضافي، بحسب المطوّر.",
          "المنصات: macOS وWindows وLinux وiOS وAndroid؛ ويقول المطوّر إن ترخيص Pro واحدًا يغطيها كلها.",
          "أحدث إصدار لـ Mac تمت قراءته: 3.9.1، صدر في 19 ديسمبر 2026.",
          "الأسعار: مجاني؛ Pro ‏8.49 دولارًا شهريًا أو 84.99 دولارًا سنويًا أو 249.99 دولارًا مرة واحدة؛ وEnterprise عند الطلب.",
          "الشيفرة المصدرية: لم تجد PromptQuorum مستودعًا عامًا لشيفرة التطبيقات الرئيسية."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم نختبره عمليًا: تستند هذه المراجعة إلى موقع المطوّر وتوثيقه وسياساته وسجل التغييرات."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Superwhisper",
        "content": [
          "**نزّل تطبيق Mac أو Windows أو Linux من الموقع، أو احصل على تطبيقي iPhone وAndroid من متجريهما.** كل تنزيل يتضمن تجربة Pro مجانية، بحسب سياسة الاسترداد."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[superwhisper.com](https://superwhisper.com)"
          },
          {
            "البند": "التنزيل (macOS وWindows وLinux)",
            "الرابط": "[superwhisper.com/download](https://superwhisper.com/download)"
          },
          {
            "البند": "iPhone وiPad",
            "الرابط": "[App Store](https://apps.apple.com/us/app/superwhisper/id6471464415)"
          },
          {
            "البند": "Android",
            "الرابط": "[Google Play](https://play.google.com/store/apps/details?id=com.superultra.superwhisper)"
          },
          {
            "البند": "ملاحظات الإصدار",
            "الرابط": "[superwhisper.com/changelog](https://superwhisper.com/changelog)"
          },
          {
            "البند": "الخطط والأسعار",
            "الرابط": "[superwhisper.com/#pricing](https://superwhisper.com/#pricing)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[superwhisper.com/docs](https://superwhisper.com/docs)"
          }
        ],
        "note": "المتطلبات في صفحة التنزيل: macOS 14 أو أحدث، وWindows 10 أو أحدث، وLinux مع Wayland وsystemd، وAndroid 13 أو أحدث؛ وتجد الحد الأدنى لـ iOS في صفحة App Store. يقول المطوّر إن النماذج دون اتصال تعمل جيدًا على أجهزة Mac بمعالج Apple Silicon فقط، وإن أجهزة Mac بمعالج Intel تعمل أفضل مع النماذج السحابية."
      },
      "setup": {
        "id": "setup",
        "title": "خطوات إعداد Superwhisper",
        "content": [
          "**خطوات Mac بحسب [دليل البدء السريع](https://superwhisper.com/docs/get-started/quickstart)؛ والأمر مشابه على Windows.**"
        ],
        "numberedItems": [
          "نزّل من superwhisper.com نسخة Apple silicon أو Intel واسحبها إلى مجلد التطبيقات.",
          "اسمح بالميكروفون وتسهيلات الاستخدام؛ صوت النظام لازم للاجتماعات فقط.",
          "تحقق من الميكروفون واختر مفتاحًا تضغطه أثناء الكلام (الافتراضي ⌘ الأيمن).",
          "يستخدم الوضع الأول نماذج سحابية: للبقاء محليًا اختر نموذجًا صوتيًا محليًا.",
          "اضغط المفتاح وتحدث ثم أفلته، فيُلصق النص عند المؤشر."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Superwhisper"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Superwhisper": "3.9.1 (macOS)؛ 3.11 (iOS)"
          },
          {
            "البند": "آخر تحديث",
            "Superwhisper": "19 ديسمبر 2026 (سجل macOS)"
          },
          {
            "البند": "الترخيص",
            "Superwhisper": "تجاري؛ لم يُعثر على مستودع عام"
          },
          {
            "البند": "المنصة",
            "Superwhisper": "Mac وWindows وLinux وiOS وAndroid"
          },
          {
            "البند": "المعالجة",
            "Superwhisper": "نماذج محلية وسحابية (هجين)"
          },
          {
            "البند": "السعر",
            "Superwhisper": "مجاني؛ Pro ‏8.49 دولارًا/شهر؛ 249.99 مرة واحدة"
          },
          {
            "البند": "المطوّر",
            "Superwhisper": "SuperUltra, Inc. (الولايات المتحدة)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-superwhisper",
        "title": "ما يفعله Superwhisper",
        "content": [
          "**يسجّل Superwhisper طالما ضغطت الاختصار أو فعّلته، ثم يفرّغ الكلام ويلصق النص في التطبيق الذي تستخدمه.** يذكر المطوّر Slack وGmail وCursor وNotes أمثلة، ويقول إنه يدعم أكثر من 100 لغة.",
          "تحدد الأوضاع النبرة والبنية والتنسيق لكل مهمة. يتكيّف Super Mode مع الشاشة، وتتيح الأوضاع المخصصة اختيار نموذج اللغة والموجّه، وتحافظ قائمة المفردات على كتابة الأسماء والمصطلحات كما تريد.",
          "تضيف Pro الاجتماعات (على macOS فقط بحسب التوثيق) وتفريغ ملفات الصوت والفيديو وترجمة أي لغة إلى الإنجليزية."
        ]
      },
      "details": {
        "id": "platforms",
        "title": "المنصات والإصدارات",
        "content": [
          "**ترخيص Pro واحد يغطي كل المنصات بحسب المطوّر، لكن للتطبيقات أرقام إصدار ومزايا مختلفة.** ويذكر التوثيق أن الاجتماعات متاحة على macOS فقط."
        ],
        "columns": [
          "المنصة",
          "المتطلبات",
          "الإصدار المقروء"
        ],
        "rows": [
          {
            "المنصة": "macOS",
            "المتطلبات": "macOS 14+؛ Apple Silicon وIntel",
            "الإصدار المقروء": "3.9.1"
          },
          {
            "المنصة": "Windows",
            "المتطلبات": "Windows 10+؛ x64 وARM64",
            "الإصدار المقروء": "1.8.3"
          },
          {
            "المنصة": "Linux",
            "المتطلبات": "Wayland وsystemd",
            "الإصدار المقروء": "1.5.1"
          },
          {
            "المنصة": "iOS",
            "المتطلبات": "انظر صفحة App Store",
            "الإصدار المقروء": "3.11"
          },
          {
            "المنصة": "Android",
            "المتطلبات": "Android 13+",
            "الإصدار المقروء": "0.8.1"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "**Mac:** ‏macOS 14 أو أحدث؛ ويقول المطوّر إن النماذج دون اتصال تعمل جيدًا فعلًا على Apple silicon فقط.",
          "**Windows:** الإصدار 10 أو 11 على x64 أو ARM64؛ لا تلزم بطاقة رسوميات، لكن دون Vulkan تنتقل بعض النماذج المحلية إلى المعالج الأبطأ بكثير ([التوثيق](https://superwhisper.com/docs/get-started/windows)).",
          "**Windows ARM:** الخيار المحلي هو Parakeet Multilanguage.",
          "**الهواتف وLinux:** ‏iOS 18 أو أحدث بحسب صفحة التنزيل، وAndroid 13 أو أحدث، وLinux مع Wayland وsystemd."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "النماذج الصوتية المحلية",
        "columns": [
          "النموذج",
          "الحجم",
          "الخطة"
        ],
        "rows": [
          {
            "النموذج": "Whisper Small",
            "الحجم": "500 ميغابايت",
            "الخطة": "مجانية"
          },
          {
            "النموذج": "Whisper Large v3 Turbo",
            "الحجم": "1.6 غيغابايت",
            "الخطة": "مجانية"
          },
          {
            "النموذج": "Parakeet (الإنجليزية)",
            "الحجم": "476 ميغابايت",
            "الخطة": "Pro"
          },
          {
            "النموذج": "Parakeet Multilanguage (24)",
            "الحجم": "494 ميغابايت",
            "الخطة": "Pro"
          },
          {
            "النموذج": "Cohere Transcribe (14)",
            "الحجم": "1.3 غيغابايت",
            "الخطة": "Pro"
          }
        ],
        "note": "الأحجام والخطط من [توثيق النماذج](https://superwhisper.com/docs/models/voice). وتغطي نسخ Whisper متعددة اللغات أكثر من 100 لغة منها العربية."
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**الرد في Slack أو Gmail.** اضغط المفتاح وتحدث؛ ويحدد الوضع الأسلوب والتنسيق.",
          "**تفريغ تسجيل (Pro).** اختر Transcribe File من القائمة فيُطبَّق الوضع النشط ([التوثيق](https://superwhisper.com/docs/get-started/transcribe-files)).",
          "**التحدث إلى وكيل برمجة.** يذكر المطوّر Cursor وClaude Code وCodex."
        ]
      },
      "pricing": {
        "id": "plans",
        "title": "الخطط والأسعار",
        "content": [
          "**تتيح الخطة المجانية استخدامًا غير محدود لنماذج Whisper؛ وتضيف Pro نماذج ذكاء اصطناعي سحابية ومحلية ومفاتيح API الخاصة بك وتفريغ الملفات والاجتماعات والترجمة إلى الإنجليزية ودعمًا ذا أولوية، بحسب قسم الأسعار.** تأتي الأسعار من وسم الأسعار في superwhisper.com (قُرئ في 23 ديسمبر 2026) وتُحاسَب بالدولار الأمريكي."
        ],
        "columns": [
          "الخطة",
          "السعر",
          "تشمل"
        ],
        "rows": [
          {
            "الخطة": "مجانية",
            "السعر": "0 دولار",
            "تشمل": "نماذج Whisper، أكثر من 100 لغة"
          },
          {
            "الخطة": "Pro شهريًا",
            "السعر": "8.49 دولارًا",
            "تشمل": "نماذج سحابية ومحلية، اجتماعات، ملفات"
          },
          {
            "الخطة": "Pro سنويًا",
            "السعر": "84.99 دولارًا",
            "تشمل": "مثل الشهرية؛ «شهران مجانًا»"
          },
          {
            "الخطة": "Pro مدى الحياة",
            "السعر": "249.99 دولارًا",
            "تشمل": "مثل الشهرية؛ دفعة واحدة"
          },
          {
            "الخطة": "Enterprise",
            "السعر": "عند الطلب",
            "تشمل": "SOC 2 Type II (بحسب المطوّر)؛ نماذج مستضافة"
          }
        ],
        "note": "بحسب المطوّر، يحصل الطلاب على خصم 40% على Pro، ويمكن استرداد المبلغ خلال 14 يومًا من آخر عملية خصم، وتغطي تجربة Pro ‏3,000 كلمة. وتُسترد مشتريات App Store وGoogle Play عبر هذين المتجرين، بحسب سياسة الاسترداد. الأسعار بالدولار الأمريكي وقد تختلف الأسعار المحلية بحسب السوق والرسوم."
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**افتراض أن الوضع الأول يعمل دون اتصال.** يذكر دليل البدء أن الإعداد ينشئ وضع Message بنماذج سحابية.",
          "**ترك اللغة على Automatic.** بحسب [التوثيق](https://superwhisper.com/docs/common-issues/language-detection) قد يخرج الكلام غير الإنجليزي بالإنجليزية؛ ثبّت اللغة.",
          "**قائمة مفردات طويلة.** قد تسبب كلمات مختلقة؛ اجعلها قصيرة وأبقِ إزالة الصمت مفعّلة ([التوثيق](https://superwhisper.com/docs/common-issues/hallucinations)).",
          "**تبديل النافذة قبل اللصق.** يجب أن يكون حقل النص نشطًا عند انتهاء الإملاء ([التوثيق](https://superwhisper.com/docs/common-issues/pasting-issues))."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "المحلي والسحابي والحدود",
        "content": [
          "**تُبقي النماذج المحلية الصوت على الجهاز؛ وترسل النماذج السحابية البيانات للمعالجة، بحسب سياسة الخصوصية لدى المطوّر.**"
        ],
        "items": [
          "تقول السياسة إن الصوت والنصوص المفرّغة لا تغادر الجهاز أبدًا عند استخدام نموذج محلي.",
          "تقول السياسة إنه عند استخدام نموذج سحابي من Superwhisper يُرسل الصوت والنص وأي موجّه أو سياق إلى خوادمه، ويُعالَج في الذاكرة ولا يُخزَّن بعد اكتمال الطلب.",
          "تعالج النماذج الخارجية المقدَّمة عبر Superwhisper (تذكر السياسة OpenAI وAnthropic وGoogle وGroq وxAI وDeepgram وElevenLabs) الطلبات وفق شروطها؛ وعند استخدام مفتاح API الخاص بك يرسل التطبيق الطلبات مباشرة إلى ذلك المزوّد.",
          "تسرد السياسة ضمانات بعدم استخدام البيانات في التدريب وعدم الاحتفاظ بالمحتوى بالنسبة إلى الصوت والنصوص السحابية، مع استثناءات لتقارير المشكلات وملخصات الاجتماعات المشاركة.",
          "يقول التوثيق إن التنسيق بالذكاء الاصطناعي دون اتصال يحتاج إلى النموذج المحلي S1-mini في وضع Message أو Mail؛ أما بقية المعالجة بالذكاء الاصطناعي فتحتاج إلى الإنترنت.",
          "يذكر سجل التغييرات Whisper وParakeet وCohere Transcribe 2 نماذج صوتية تعمل دون اتصال؛ وفي الإصدار 3.9.0 أعاد المطوّر تسمية نماذج S1 إلى S2-Voice وS2-Language ولم يوضح هناك أيها يعمل محليًا."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Superwhisper مقابل البدائل",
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
            "الأداة": "Superwhisper",
            "اخترها عندما": "تريد تطبيق إملاء واحدًا للحاسوب والهاتف",
            "السعر": "مجاني / Pro"
          },
          {
            "الأداة": "[Handy](/ar/power-local-llm/handy-review)",
            "اخترها عندما": "تريد إملاءً مفتوح المصدر ومجانيًا للحاسوب",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[VoiceInk](/ar/power-local-llm/voiceink-review)",
            "اخترها عندما": "تريد إملاءً على Mac بشيفرة مفتوحة",
            "السعر": "انظر المراجعة"
          },
          {
            "الأداة": "[VoiceTypr](/ar/power-local-llm/voicetypr-review)",
            "اخترها عندما": "تريد إملاءً لـ Mac وWindows بدفعة واحدة",
            "السعر": "انظر المراجعة"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Superwhisper مجاني؟",
            "a": "بحسب المطوّر، توجد خطة مجانية باستخدام غير محدود لنماذج Whisper. وتكلّف Pro بحسب المطوّر 8.49 دولارًا شهريًا أو 84.99 دولارًا سنويًا أو 249.99 دولارًا مرة واحدة، وتغطي تجربة Pro ‏3,000 كلمة."
          },
          {
            "q": "هل يعمل Superwhisper دون اتصال؟",
            "a": "بحسب المطوّر، نعم مع النماذج الصوتية المحلية. ويحتاج التنسيق بالذكاء الاصطناعي دون اتصال إلى النموذج المحلي S1-mini في وضع Message أو Mail؛ أما بقية المعالجة بالذكاء الاصطناعي فتحتاج إلى الإنترنت."
          },
          {
            "q": "هل Superwhisper مفتوح المصدر؟",
            "a": "لم تجد PromptQuorum مستودعًا عامًا لشيفرة التطبيقات الرئيسية، ولا يذكر الموقع ترخيصًا. وتستضيف مؤسسة المطوّر على GitHub إضافات تكامل وملحقات."
          },
          {
            "q": "على أي منصات يعمل Superwhisper؟",
            "a": "Mac وWindows وLinux وiPhone وAndroid. ويقول المطوّر إن ترخيص Pro واحدًا يغطيها كلها."
          },
          {
            "q": "ما اللغات التي يدعمها؟",
            "a": "يذكر المطوّر أكثر من 100 لغة مع الترجمة إلى الإنجليزية. ويشير سجل التغييرات إلى تفريغ فوري بـ 14 لغة لنموذج S1، منها الإسبانية والفرنسية والألمانية واليابانية والصينية والعربية."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Superwhisper من يريد تطبيق إملاء واحدًا لأنظمة Mac وWindows وLinux والهاتف، مع خطة مجانية، وخيار إبقاء الصوت على الجهاز بحسب المطوّر.",
          "التحفظات: لم تجد PromptQuorum مستودعًا عامًا للشيفرة، والنماذج السحابية وكثير من خطوات الذكاء الاصطناعي تحتاج إلى الإنترنت، وللتطبيقات أرقام إصدار ومزايا مختلفة."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[superwhisper.com](https://superwhisper.com) — الصفحة الرئيسية وقسم الأسعار والأسئلة الشائعة.",
          "[سياسة الخصوصية](https://superwhisper.com/privacy) — المعالجة المحلية والسحابية والمزوّدون.",
          "[شروط الخدمة](https://superwhisper.com/terms) — القانون الواجب التطبيق.",
          "[سياسة الاسترداد](https://superwhisper.com/refund) — التجربة والاسترداد وعنوان الشركة.",
          "[سجل التغييرات](https://superwhisper.com/changelog) — إصدار macOS 3.9.1 والنماذج.",
          "[صفحة التنزيل](https://superwhisper.com/download) — إصدارات المنصات ومتطلباتها.",
          "[التوثيق](https://superwhisper.com/docs) — ملاحظات النماذج دون اتصال والمحلية.",
          "[App Store](https://apps.apple.com/us/app/superwhisper/id6471464415) — صفحة iOS.",
          "[مؤسسة GitHub](https://github.com/superultrainc) — المستودعات العامة."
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
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/superwhisper-review-hero-ko.webp",
    "title": "Superwhisper 리뷰: 5개 플랫폼 로컬 받아쓰기",
    "seoTitle": "Superwhisper 리뷰: 5개 플랫폼 로컬 받아쓰기",
    "intro": "Superwhisper는 Mac, Windows, Linux, iPhone, Android에서 쓸 수 있는 받아쓰기 앱으로, 말한 내용을 사용 중인 앱에 입력합니다. 개발사에 따르면 기기에서 음성 모델을 실행할 수 있고 클라우드 모델도 제공합니다. 이 리뷰는 지원 환경, 가격, 로컬에 남는 것과 온라인으로 전송되는 것을 다룹니다.",
    "metaDescription": "Superwhisper는 Mac, Windows, Linux, iPhone, Android에서 받아쓰는 앱으로, 음성 모델을 기기에서 실행할 수 있고 무료 요금제도 있습니다.",
    "twitterDescription": "Superwhisper: 5개 플랫폼 받아쓰기 앱, 로컬·클라우드 모델과 무료 요금제.",
    "audience": "Mac, Windows, Linux, 휴대폰에서 받아쓰기를 쓰면서 Superwhisper의 어떤 옵션이 기기에서 실행되고 어떤 옵션이 온라인을 쓰는지, 요금제가 얼마인지 알고 싶은 분.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "superwhisper review",
    "targetKeywords": [
      "superwhisper 리뷰",
      "superwhisper 오프라인",
      "superwhisper 가격",
      "음성 텍스트 변환 mac",
      "로컬 모델 받아쓰기 앱"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Superwhisper는 하나의 받아쓰기 앱을 Mac, Windows, Linux, iPhone, Android에서 쓸 수 있고, 개발사에 따르면 로컬 음성 모델을 쓰면 음성이 기기에 남습니다.** 클라우드 모델도 제공되며, 개인정보 처리방침에 따르면 어떤 모델을 고르느냐에 따라 기기 밖으로 나가는 데이터가 정해집니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Superwhisper는 내 음성을 클라우드로 보내나요?",
        "answer": "앱 하나가 5개 플랫폼을 지원하며, 기기 밖으로 나가는 내용은 선택한 모델에 달려 있습니다. 개인정보 처리방침에 따르면 로컬 모델에서는 음성과 전사문이 기기를 벗어나지 않고, 클라우드 모델은 음성·전사문·프롬프트를 처리용으로 전송합니다.",
        "bullets": [
          "무료 요금제: 요금 섹션에 따르면 Whisper 모델을 무제한 사용할 수 있고, Pro에서 클라우드 모델, 회의, 파일 전사가 추가됩니다.",
          "Pro는 월 8.49달러, 연 84.99달러, 1회 249.99달러입니다(개발사의 가격 마크업 기준).",
          "문서에 따르면 오프라인 AI 서식 정리에는 기기 내 S1-mini 모델이 필요하며, 그 밖의 AI 처리에는 인터넷이 필요합니다."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "Superwhisper 받기",
        "anchor": "get-it"
      },
      {
        "label": "Superwhisper 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "하는 일",
        "anchor": "what-is-superwhisper"
      },
      {
        "label": "지원 환경과 버전",
        "anchor": "platforms"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "로컬 음성 모델",
        "anchor": "local-models"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "요금제와 가격",
        "anchor": "plans"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "로컬·클라우드와 한계",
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
            "text": "Superwhisper는 개발사에 따르면 기기에서 음성 모델을 실행하거나 클라우드 모델을 쓸 수 있는 받아쓰기 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "단축키를 누른 채 말하면 커서 위치에 텍스트가 붙여넣어집니다. 모드에 따라 어조와 서식이 바뀌고, 일부 단계는 클라우드를 사용합니다."
          }
        ],
        "items": [
          "하이브리드: 개발사에 따르면 로컬 음성 모델은 기기에서 실행되며 클라우드 모델은 선택 사항입니다.",
          "지원 환경: macOS, Windows, Linux, iOS, Android. 개발사는 Pro 라이선스 하나로 모두 사용할 수 있다고 합니다.",
          "확인한 Mac 최신 버전: 3.9.1, 2026년 12월 19일 공개.",
          "가격: 무료, Pro는 월 8.49달러·연 84.99달러·1회 249.99달러, Enterprise는 문의.",
          "소스 코드: PromptQuorum은 주요 앱의 공개 소스 저장소를 찾지 못했습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "직접 테스트하지 않았습니다. 이 리뷰는 개발사의 웹사이트, 문서, 정책, 변경 기록을 바탕으로 합니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Superwhisper 받기",
        "content": [
          "**Mac, Windows, Linux 앱은 웹사이트에서, iPhone과 Android 앱은 각 스토어에서 받을 수 있습니다.** 환불 정책에 따르면 모든 다운로드에 무료 Pro 체험이 포함됩니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[superwhisper.com](https://superwhisper.com)"
          },
          {
            "항목": "다운로드(macOS, Windows, Linux)",
            "링크": "[superwhisper.com/download](https://superwhisper.com/download)"
          },
          {
            "항목": "iPhone·iPad",
            "링크": "[App Store](https://apps.apple.com/us/app/superwhisper/id6471464415)"
          },
          {
            "항목": "Android",
            "링크": "[Google Play](https://play.google.com/store/apps/details?id=com.superultra.superwhisper)"
          },
          {
            "항목": "릴리스 노트",
            "링크": "[superwhisper.com/changelog](https://superwhisper.com/changelog)"
          },
          {
            "항목": "요금제와 가격",
            "링크": "[superwhisper.com/#pricing](https://superwhisper.com/#pricing)"
          },
          {
            "항목": "문서",
            "링크": "[superwhisper.com/docs](https://superwhisper.com/docs)"
          }
        ],
        "note": "다운로드 페이지의 요구 사항: macOS 14 이상, Windows 10 이상, Wayland와 systemd를 쓰는 Linux, Android 13 이상. iOS 최소 버전은 App Store 페이지에서 확인하세요. 개발사는 오프라인 모델이 Apple Silicon Mac에서만 잘 실행되며 Intel Mac에서는 클라우드 모델이 더 낫다고 밝힙니다."
      },
      "setup": {
        "id": "setup",
        "title": "Superwhisper 설치 방법",
        "content": [
          "**[빠른 시작](https://superwhisper.com/docs/get-started/quickstart) 기준 Mac 단계이며 Windows도 비슷합니다.**"
        ],
        "numberedItems": [
          "superwhisper.com에서 Apple 실리콘 또는 Intel 버전을 받아 응용 프로그램으로 옮깁니다.",
          "마이크와 손쉬운 사용 권한을 허용합니다. 시스템 오디오는 회의 기능에만 필요합니다.",
          "마이크를 확인하고 누르고 말할 키를 고릅니다(기본값은 오른쪽 ⌘).",
          "첫 모드는 클라우드 모델을 씁니다. 로컬로 쓰려면 로컬 음성 모델을 선택합니다.",
          "키를 누른 채 말하고 떼면 커서 위치에 붙여 넣어집니다."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Superwhisper"
        ],
        "rows": [
          {
            "항목": "버전",
            "Superwhisper": "3.9.1(macOS), 3.11(iOS)"
          },
          {
            "항목": "최근 업데이트",
            "Superwhisper": "2026년 12월 19일(macOS 변경 내역)"
          },
          {
            "항목": "라이선스",
            "Superwhisper": "상용. 공개 소스 저장소 확인 안 됨"
          },
          {
            "항목": "플랫폼",
            "Superwhisper": "Mac, Windows, Linux, iOS, Android"
          },
          {
            "항목": "처리 방식",
            "Superwhisper": "로컬·클라우드 모델(하이브리드)"
          },
          {
            "항목": "가격",
            "Superwhisper": "무료. Pro 월 8.49달러, 1회 249.99달러"
          },
          {
            "항목": "개발자",
            "Superwhisper": "SuperUltra, Inc.(미국)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-superwhisper",
        "title": "Superwhisper가 하는 일",
        "content": [
          "**Superwhisper는 단축키를 누르고 있거나 켜 둔 동안 녹음하고, 음성을 전사해 사용 중인 앱에 텍스트를 붙여 넣습니다.** 개발사는 Slack, Gmail, Cursor, 메모를 예로 들며 100개 이상의 언어를 지원한다고 합니다.",
          "모드는 작업별로 어조, 구조, 서식을 정합니다. 슈퍼 모드는 화면에 맞춰 조정하고, 사용자 지정 모드에서는 언어 모델과 프롬프트를 고를 수 있으며, 어휘 목록으로 이름과 용어의 표기를 고정할 수 있습니다.",
          "Pro에서는 회의(문서에 따르면 macOS 전용), 오디오·비디오 파일 전사, 모든 언어의 영어 번역이 추가됩니다."
        ]
      },
      "details": {
        "id": "platforms",
        "title": "지원 환경과 버전",
        "content": [
          "**개발사에 따르면 Pro 라이선스 하나로 모든 플랫폼을 쓸 수 있지만, 앱마다 버전 번호와 기능이 다릅니다.** 문서는 회의를 macOS 전용으로 안내합니다."
        ],
        "columns": [
          "플랫폼",
          "요구 사항",
          "확인한 버전"
        ],
        "rows": [
          {
            "플랫폼": "macOS",
            "요구 사항": "macOS 14 이상, Apple Silicon·Intel",
            "확인한 버전": "3.9.1"
          },
          {
            "플랫폼": "Windows",
            "요구 사항": "Windows 10 이상, x64·ARM64",
            "확인한 버전": "1.8.3"
          },
          {
            "플랫폼": "Linux",
            "요구 사항": "Wayland, systemd",
            "확인한 버전": "1.5.1"
          },
          {
            "플랫폼": "iOS",
            "요구 사항": "App Store 페이지 참조",
            "확인한 버전": "3.11"
          },
          {
            "플랫폼": "Android",
            "요구 사항": "Android 13 이상",
            "확인한 버전": "0.8.1"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "**Mac:** macOS 14 이상. 개발사는 오프라인 모델이 Apple 실리콘에서만 제대로 잘 동작한다고 설명합니다.",
          "**Windows:** 10 또는 11, x64·ARM64. GPU는 필수가 아니지만 Vulkan이 없으면 일부 로컬 모델이 훨씬 느린 CPU로 실행됩니다([문서](https://superwhisper.com/docs/get-started/windows)).",
          "**Windows ARM:** 로컬 선택지는 Parakeet Multilanguage입니다.",
          "**휴대폰과 Linux:** 다운로드 페이지 기준 iOS 18 이상, Android 13 이상, Wayland와 systemd를 갖춘 Linux."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 음성 모델",
        "columns": [
          "모델",
          "크기",
          "요금제"
        ],
        "rows": [
          {
            "모델": "Whisper Small",
            "크기": "500 MB",
            "요금제": "무료"
          },
          {
            "모델": "Whisper Large v3 Turbo",
            "크기": "1.6 GB",
            "요금제": "무료"
          },
          {
            "모델": "Parakeet(영어)",
            "크기": "476 MB",
            "요금제": "Pro"
          },
          {
            "모델": "Parakeet Multilanguage(24개 언어)",
            "크기": "494 MB",
            "요금제": "Pro"
          },
          {
            "모델": "Cohere Transcribe(14개 언어)",
            "크기": "1.3 GB",
            "요금제": "Pro"
          }
        ],
        "note": "크기와 요금제는 [모델 문서](https://superwhisper.com/docs/models/voice) 기준입니다. 다국어 Whisper는 한국어를 포함해 100개 이상의 언어를 지원합니다."
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**Slack이나 Gmail 답장.** 키를 누르고 말하면 모드가 말투와 형식을 정합니다.",
          "**녹음 전사(Pro).** 메뉴에서 Transcribe File을 고르면 현재 모드가 적용됩니다([문서](https://superwhisper.com/docs/get-started/transcribe-files)).",
          "**코딩 에이전트에 말하기.** 개발사는 Cursor, Claude Code, Codex를 예로 듭니다."
        ]
      },
      "pricing": {
        "id": "plans",
        "title": "요금제와 가격",
        "content": [
          "**요금 섹션에 따르면 무료 요금제는 Whisper 모델을 무제한 쓸 수 있고, Pro는 클라우드·로컬 AI 모델, 개인 API 키, 파일 전사, 회의, 영어 번역, 우선 지원이 추가됩니다.** 가격은 superwhisper.com의 가격 마크업(2026년 12월 23일 확인)에서 가져왔으며 미국 달러로 청구됩니다."
        ],
        "columns": [
          "요금제",
          "가격",
          "포함 내용"
        ],
        "rows": [
          {
            "요금제": "무료",
            "가격": "0달러",
            "포함 내용": "Whisper 모델, 100개 이상 언어"
          },
          {
            "요금제": "Pro 월간",
            "가격": "8.49달러",
            "포함 내용": "클라우드·로컬 모델, 회의, 파일"
          },
          {
            "요금제": "Pro 연간",
            "가격": "84.99달러",
            "포함 내용": "월간과 동일, “2개월 무료”"
          },
          {
            "요금제": "Pro 평생",
            "가격": "249.99달러",
            "포함 내용": "월간과 동일, 1회 결제"
          },
          {
            "요금제": "Enterprise",
            "가격": "문의",
            "포함 내용": "SOC 2 Type II 감사(개발사 설명), 호스팅 모델"
          }
        ],
        "note": "개발사에 따르면 학생은 Pro를 40% 할인받고, 마지막 결제 후 14일 이내에 환불받을 수 있으며, Pro 체험은 3,000단어 분량입니다. 환불 정책에 따르면 App Store와 Google Play 구매는 해당 스토어를 통해 환불됩니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**첫 모드가 오프라인이라고 생각하기.** 빠른 시작에 따르면 설치 시 클라우드 모델을 쓰는 Message 모드가 만들어집니다.",
          "**언어를 Automatic으로 두기.** [문서](https://superwhisper.com/docs/common-issues/language-detection)에 따르면 영어가 아닌 말이 영어로 출력될 수 있으니 언어를 고정하십시오.",
          "**긴 어휘 목록.** 없는 단어가 생길 수 있으니 짧게 유지하고 무음 제거를 켜 두십시오([문서](https://superwhisper.com/docs/common-issues/hallucinations)).",
          "**붙여넣기 전에 창 바꾸기.** 받아쓰기가 끝날 때 입력란이 활성 상태여야 합니다([문서](https://superwhisper.com/docs/common-issues/pasting-issues))."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "로컬·클라우드와 한계",
        "content": [
          "**개발사의 개인정보 처리방침에 따르면 로컬 모델은 음성을 기기에 두고, 클라우드 모델은 처리를 위해 데이터를 전송합니다.**"
        ],
        "items": [
          "방침에 따르면 로컬 모델을 쓸 때 음성과 전사 텍스트는 기기를 떠나지 않습니다.",
          "방침에 따르면 Superwhisper 클라우드 모델을 쓸 때 음성, 전사 텍스트, 프롬프트와 맥락이 해당 서버로 전송되어 메모리에서 처리되며, 요청이 끝나면 저장되지 않습니다.",
          "Superwhisper를 통해 제공되는 서드파티 모델(방침은 OpenAI, Anthropic, Google, Groq, xAI, Deepgram, ElevenLabs를 언급)은 각 사의 약관에 따라 요청을 처리하며, 본인의 API 키를 쓰면 앱이 해당 제공업체로 직접 요청을 보냅니다.",
          "방침은 클라우드 음성과 전사 텍스트에 대해 학습에 쓰지 않고 내용을 보관하지 않는다는 보장을 명시하며, 문제 신고와 공유한 회의 요약은 예외입니다.",
          "문서에 따르면 오프라인 AI 서식 정리에는 Message 또는 Mail 모드에서 기기 내 S1-mini 모델이 필요하며, 그 밖의 AI 처리에는 인터넷이 필요합니다.",
          "변경 내역은 Whisper, Parakeet, Cohere Transcribe 2를 오프라인 음성 모델로 언급합니다. 버전 3.9.0에서 개발사는 S1 모델 이름을 S2-Voice와 S2-Language로 바꿨으며, 그중 어느 것이 로컬에서 실행되는지는 밝히지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Superwhisper와 대안 비교",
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
            "도구": "Superwhisper",
            "이럴 때 선택": "데스크톱과 휴대폰에서 쓸 받아쓰기 앱 하나를 원할 때",
            "가격": "무료 / Pro"
          },
          {
            "도구": "[Handy](/ko/power-local-llm/handy-review)",
            "이럴 때 선택": "데스크톱용 무료 오픈소스 받아쓰기를 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[VoiceInk](/ko/power-local-llm/voiceink-review)",
            "이럴 때 선택": "소스가 공개된 Mac 받아쓰기를 원할 때",
            "가격": "리뷰 참조"
          },
          {
            "도구": "[VoiceTypr](/ko/power-local-llm/voicetypr-review)",
            "이럴 때 선택": "1회 결제로 쓰는 Mac·Windows 받아쓰기를 원할 때",
            "가격": "리뷰 참조"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Superwhisper는 무료인가요?",
            "a": "개발사에 따르면 Whisper 모델을 무제한 쓸 수 있는 무료 요금제가 있습니다. Pro는 월 8.49달러, 연 84.99달러, 1회 249.99달러이며 Pro 체험은 3,000단어 분량입니다."
          },
          {
            "q": "Superwhisper는 오프라인에서 작동하나요?",
            "a": "개발사에 따르면 로컬 음성 모델로는 가능합니다. 오프라인 AI 서식 정리에는 Message 또는 Mail 모드에서 기기 내 S1-mini 모델이 필요하며, 그 밖의 AI 처리에는 인터넷이 필요합니다."
          },
          {
            "q": "Superwhisper는 오픈소스인가요?",
            "a": "PromptQuorum은 주요 앱의 공개 소스 저장소를 찾지 못했고 사이트에도 라이선스 표기가 없습니다. 개발사의 GitHub 조직에는 연동 플러그인과 확장 기능이 올라와 있습니다."
          },
          {
            "q": "어떤 플랫폼에서 실행되나요?",
            "a": "Mac, Windows, Linux, iPhone, Android입니다. 개발사는 Pro 라이선스 하나로 모두 사용할 수 있다고 합니다."
          },
          {
            "q": "어떤 언어를 지원하나요?",
            "a": "개발사는 100개 이상의 언어와 영어 번역을 내세웁니다. 변경 내역에는 S1 모델의 실시간 전사가 스페인어, 프랑스어, 독일어, 일본어, 중국어, 아랍어를 포함한 14개 언어에서 작동한다고 적혀 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Superwhisper는 Mac, Windows, Linux, 휴대폰에서 쓸 받아쓰기 앱 하나를 원하고, 무료 요금제와, 개발사에 따르면 가능한 음성 기기 내 처리 선택지를 중시하는 분에게 맞습니다.",
          "유보할 점: PromptQuorum이 공개 소스 저장소를 찾지 못했고, 클라우드 모델과 많은 AI 단계에는 인터넷이 필요하며, 앱마다 버전 번호와 기능이 다르다는 점입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[superwhisper.com](https://superwhisper.com) — 홈페이지, 요금 섹션, FAQ.",
          "[개인정보 처리방침](https://superwhisper.com/privacy) — 로컬·클라우드 처리, 제공업체.",
          "[이용약관](https://superwhisper.com/terms) — 준거법.",
          "[환불 정책](https://superwhisper.com/refund) — 체험, 환불, 회사 주소.",
          "[변경 내역](https://superwhisper.com/changelog) — macOS 3.9.1 버전과 모델.",
          "[다운로드 페이지](https://superwhisper.com/download) — 플랫폼별 버전과 요구 사항.",
          "[문서](https://superwhisper.com/docs) — 오프라인·로컬 모델 설명.",
          "[App Store](https://apps.apple.com/us/app/superwhisper/id6471464415) — iOS 페이지.",
          "[GitHub 조직](https://github.com/superultrainc) — 공개 저장소."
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
