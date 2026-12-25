// Voquill review
// Slug: voquill-review
// Facts read 2026-12-25 from voquill.com (dictation, download, privacy, terms, about; robots.txt allows all incl. ClaudeBot), github.com/voquill/voquill (README, LICENCE,
// mobile and desktop source, release desktop-v0.0.663, issue 500) and the App Store lookup. Not hands-on tested. No founder badge.
// Paid plan is billed in USD on the maker page; non-EN blocks carry the canonical fallback note.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://voquill.com/dictation/',
    nugget: { angle: 'the iPhone keyboard has no local mode', fact: 'The mobile app source code offers two AI modes, Cloud and API, with Cloud as the default, and no on-device mode.', sourceUrl: 'https://github.com/voquill/voquill/blob/main/mobile/lib/model/api_key_model.dart', readDate: '2026-12-25' },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    theme: 'Voice, Speech & Multimodal',
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    title: "Voquill Review: The iPhone Keyboard Has No Local Mode",
    seoTitle: "Voquill Review: The iPhone Keyboard Has No Local Mode",
    intro: "Voquill is an open-source voice typing app that types what you say into other apps. This review covers which of its apps can run on your own hardware, what the maker documents about data and analytics, what it costs and how it compares.",
    metaDescription: "Voquill review: open-source AI dictation that runs Whisper locally on desktop. The iPhone app offers Cloud or API modes only. Price, data and limits.",
    twitterDescription: "Voquill review: local dictation on desktop, cloud or API key on iPhone. Sources checked, not hands-on tested.",
    audience: "People who want open-source voice typing and need to know which platform really keeps audio on the device.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "voquill review",
    targetKeywords: [
      "voquill review",
      "voquill",
      "open source dictation",
      "local voice typing",
      "wispr flow alternative open source"
    ],
    current_models_mentioned: [
      "Whisper"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Voquill is an AGPL-licensed voice typing app for macOS, Windows and Linux that can transcribe with Whisper on your own computer.** The iPhone keyboard is different: its source code offers only cloud or API key modes. This review rests on the maker’s pages and repository, not on hands-on testing.",
    quickAnswerTop: {
      "en": {
        "question": "Does Voquill transcribe offline on every device?",
        "answer": "No. The desktop app has a local mode, but the mobile source code lists only a Cloud mode, which is the default, and an API key mode.",
        "bullets": [
          "Free Personal plan with local mode and your own API keys.",
          "Pro is $8 a month billed annually, per the maker.",
          "Desktop local transcription defaults to the Whisper tiny model."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    toc: [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get Voquill",
        "anchor": "get-it"
      },
      {
        "label": "Before You Install Voquill",
        "anchor": "before-you-install"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What Voquill Does",
        "anchor": "what-is"
      },
      {
        "label": "Where Your Audio Goes",
        "anchor": "details"
      },
      {
        "label": "Voquill vs. Alternatives",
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
    sections: {
      "tldr": {
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Voquill turns speech into typed text in other apps, using local Whisper on the desktop or a cloud or API provider."
          },
          {
            "type": "plain-terms",
            "text": "Hold a hotkey, speak, and the text appears where your cursor is. An optional AI step removes filler words."
          }
        ],
        "items": [
          "Open source under AGPLv3; the enterprise folder has its own license.",
          "Desktop builds exist for macOS, Windows and Linux.",
          "Mobile apps for iPhone and Android use the cloud or your API key.",
          "Desktop release 0.0.663 is dated December 7, 2026.",
          "The privacy policy says the service uses Mixpanel analytics.",
          "The company home page now centres on software for pathology labs."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Voquill",
        "content": [
          "**Install the desktop app from the download page or GitHub Releases.** Releases carry DMG, PKG, EXE, MSI, AppImage, DEB and RPM files."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[voquill.com](https://voquill.com/dictation/)"
          },
          {
            "Item": "Download",
            "Link": "[voquill.com/download](https://voquill.com/download/)"
          },
          {
            "Item": "GitHub Releases",
            "Link": "[desktop-v0.0.663](https://github.com/voquill/voquill/releases/tag/desktop-v0.0.663)"
          },
          {
            "Item": "App Store (iPhone)",
            "Link": "[Voquill](https://apps.apple.com/us/app/voquill-ai-voice-keyboard/id6759206881)"
          },
          {
            "Item": "Google Play",
            "Link": "[Voquill](https://play.google.com/store/apps/details?id=com.voquill.mobile&hl=en)"
          },
          {
            "Item": "Source code",
            "Link": "[github.com/voquill/voquill](https://github.com/voquill/voquill)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[voquill.com/privacy](https://voquill.com/privacy/)"
          },
          {
            "Item": "License",
            "Link": "[AGPLv3](https://github.com/voquill/voquill/blob/main/LICENCE)"
          }
        ],
        "note": "The Personal plan is free. The maker lists Pro at $8 a month billed annually ($96 a year) and a custom Enterprise plan. Checked December 25, 2026."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Voquill",
        "content": "**Decide which device matters to you, because local transcription is a desktop feature.**",
        "items": [
          "What the dictation page does not lead with: the [mobile source code](https://github.com/voquill/voquill/blob/main/mobile/lib/model/api_key_model.dart) offers Cloud (default) and API modes, with no on-device mode.",
          "Known limit: local transcription starts with the [Whisper tiny model](https://github.com/voquill/voquill/blob/main/apps/desktop/src/types/ai.types.ts), and an open [user report](https://github.com/voquill/voquill/issues/500) from October 2026 describes text dropped after a pause.",
          "Be careful: the [privacy policy](https://voquill.com/privacy/) says Mixpanel analytics are used and names no opt-out outside enterprise deployments.",
          "Alternatives: [Handy](/power-local-llm/handy-review), [OpenWhispr](/power-local-llm/openwhispr-review) or [Amical](/power-local-llm/amical-review).",
          "What this page adds: the difference between desktop and iPhone, price and data flow in one place."
        ],
        "note": "Read on December 25, 2026; PromptQuorum has not installed or tested Voquill."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Voquill"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Voquill": "0.0.663 (desktop), December 7, 2026"
          },
          {
            "Attribute": "Last updated",
            "Voquill": "December 7, 2026"
          },
          {
            "Attribute": "License",
            "Voquill": "AGPLv3; enterprise code separate"
          },
          {
            "Attribute": "Platform",
            "Voquill": "macOS, Windows, Linux; iPhone and Android"
          },
          {
            "Attribute": "Runs",
            "Voquill": "Desktop: local, cloud or API; mobile: cloud or API"
          },
          {
            "Attribute": "CPU-only use",
            "Voquill": "Yes on desktop; GPU optional"
          },
          {
            "Attribute": "Local API server",
            "Voquill": "None documented"
          },
          {
            "Attribute": "Price",
            "Voquill": "Free; Pro $8/month billed annually"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "What Voquill Does",
        "content": [
          "**Voquill listens after a hotkey and types the text into the app you are using.** An optional AI cleanup step removes filler words and false starts.",
          "A personal dictionary holds names and replacement rules, and writing styles set the tone. History with audio playback is stored on the computer.",
          "The desktop app can run Whisper locally, with optional GPU acceleration, or send audio to a provider you choose. Text cleanup can also use a local Ollama server.",
          "Voquill, Inc. now leads its home page with a system for pathology labs; the dictation app has its own page."
        ]
      },
      "details": {
        "id": "details",
        "title": "Where Your Audio Goes",
        "content": [
          "**According to the privacy policy, local mode keeps audio on the device and cloud mode sends it to Voquill’s servers and Groq.** PromptQuorum did not inspect the traffic."
        ],
        "columns": [
          "Mode",
          "What happens (maker)"
        ],
        "rows": [
          {
            "Mode": "Local (desktop)",
            "What happens (maker)": "Audio is processed on the device; no audio leaves it"
          },
          {
            "Mode": "Cloud",
            "What happens (maker)": "Audio goes to Voquill servers and Groq, then is discarded"
          },
          {
            "Mode": "API key",
            "What happens (maker)": "Audio goes from your device to the provider you set"
          },
          {
            "Mode": "Enterprise",
            "What happens (maker)": "Audio goes through the organization’s own server"
          },
          {
            "Mode": "Transcription history",
            "What happens (maker)": "Stored on the device, including audio files"
          },
          {
            "Mode": "Analytics",
            "What happens (maker)": "Mixpanel; disabled for enterprise deployments"
          }
        ],
        "items": [
          "The maker says an incognito mode keeps transcripts from being saved.",
          "An account is needed for cloud mode, not for local or API key mode.",
          "Terms of service name Utah law. Check rules on recording and confidential data before dictating; this is not legal advice."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Voquill vs. Alternatives",
        "content": [
          "These dictation apps are also in the directory. Prices follow each app’s own listing."
        ],
        "columns": [
          "App",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "App": "Voquill",
            "Pick it when": "You want one open-source app for desktop plus a phone keyboard",
            "Price": "Freemium"
          },
          {
            "App": "[Handy](/power-local-llm/handy-review)",
            "Pick it when": "You want a free MIT desktop tool with on-device recognition",
            "Price": "Free"
          },
          {
            "App": "[OpenWhispr](/power-local-llm/openwhispr-review)",
            "Pick it when": "You want local models on iPhone as well as desktop",
            "Price": "Freemium"
          },
          {
            "App": "[Amical](/power-local-llm/amical-review)",
            "Pick it when": "You want local dictation on Mac or Windows with optional cloud",
            "Price": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Voquill free?",
            "a": "The maker lists a free Personal plan with local mode and your own API keys. Pro adds cloud transcription and is paid. Providers you connect by key bill you directly."
          },
          {
            "q": "Which plan do I need for offline use?",
            "a": "The free Personal plan lists an offline mode on desktop. The mobile apps have no on-device mode in the source code."
          },
          {
            "q": "Does Voquill work on Linux?",
            "a": "Yes, the latest desktop release has AppImage, DEB and RPM files. PromptQuorum has not tested them."
          },
          {
            "q": "Who makes Voquill?",
            "a": "Voquill, Inc.; its website names Y Combinator as a backer and the terms of service are governed by Utah law."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Voquill’s case is an open-source desktop app with a local mode, a choice of providers and builds for three operating systems.",
          "Against it: the phone keyboard depends on the cloud or an API key, the local default is the smallest Whisper model, and analytics are part of the service. PromptQuorum has not tested accuracy.",
          "For private dictation, use the desktop app in local mode and pick a larger model if results are poor."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Voquill dictation page: features and pricing](https://voquill.com/dictation/)",
          "[Privacy policy](https://voquill.com/privacy/)",
          "[Terms of service](https://voquill.com/terms/)",
          "[Download page](https://voquill.com/download/)",
          "[GitHub README](https://github.com/voquill/voquill)",
          "[License file](https://github.com/voquill/voquill/blob/main/LICENCE)",
          "[Mobile source: AI modes](https://github.com/voquill/voquill/blob/main/mobile/lib/model/api_key_model.dart)",
          "[Desktop source: default model size](https://github.com/voquill/voquill/blob/main/apps/desktop/src/types/ai.types.ts)",
          "[Desktop release 0.0.663](https://github.com/voquill/voquill/releases/tag/desktop-v0.0.663)",
          "[Issue 500: user report on dropped speech](https://github.com/voquill/voquill/issues/500)",
          "[App Store listing](https://apps.apple.com/us/app/voquill-ai-voice-keyboard/id6759206881)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local Voice and Audio AI Compared](/power-local-llm/local-llm-voice-audio-compared)",
          "[Local AI App Directory](/directory)"
        ]
      }
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    theme: 'Voice, Speech & Multimodal',
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    title: "Voquill Review: Die iPhone-Tastatur läuft nicht lokal",
    seoTitle: "Voquill Review: Die iPhone-Tastatur läuft nicht lokal",
    intro: "Voquill ist eine quelloffene Diktier-App, die Gesprochenes in andere Anwendungen schreibt. Dieser Beitrag zeigt, welche Apps auf eigener Hardware laufen können, was der Hersteller zu Daten und Statistik angibt, was die App kostet und wie sie sich vergleicht.",
    metaDescription: "Voquill Review: quelloffenes Diktat mit lokalem Whisper am Desktop. Die iPhone-App kennt nur Cloud oder eigenen API-Schlüssel. Preis, Daten, Grenzen.",
    twitterDescription: "Voquill Review: am Desktop lokales Diktat, am iPhone Cloud oder API-Schlüssel. Quellen geprüft, nicht selbst getestet.",
    audience: "Alle, die quelloffene Spracheingabe wollen und wissen müssen, auf welcher Plattform die Aufnahme wirklich auf dem Gerät bleibt.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "voquill review",
    targetKeywords: [
      "voquill review",
      "voquill",
      "open source diktiersoftware",
      "lokale spracheingabe",
      "wispr flow alternative open source"
    ],
    current_models_mentioned: [
      "Whisper"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Voquill ist eine Diktier-App unter AGPL-Lizenz für macOS, Windows und Linux, die mit Whisper auf Ihrem Rechner transkribieren kann.** Die iPhone-Tastatur ist anders: Ihr Quellcode kennt nur Cloud oder API-Schlüssel. Grundlage sind Herstellerseiten und Repository, keine eigene Erprobung.",
    quickAnswerTop: {
      "de": {
        "question": "Transkribiert Voquill auf jedem Gerät offline?",
        "answer": "Nein. Die Desktop-App hat einen lokalen Modus, der mobile Quellcode führt aber nur den Cloud-Modus, der voreingestellt ist, und einen API-Schlüssel-Modus auf.",
        "bullets": [
          "Kostenloser Personal-Tarif mit lokalem Modus und eigenen API-Schlüsseln.",
          "Pro kostet laut Hersteller 8 $ pro Monat bei jährlicher Abrechnung.",
          "Lokal nutzt die Desktop-App zunächst das Modell Whisper tiny."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    toc: [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Voquill herunterladen",
        "anchor": "get-it"
      },
      {
        "label": "Bevor Sie Voquill installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was Voquill macht",
        "anchor": "what-is"
      },
      {
        "label": "Wohin Ihre Aufnahme geht",
        "anchor": "details"
      },
      {
        "label": "Voquill und Alternativen",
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
    sections: {
      "tldr": {
        "id": "key-takeaways",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Voquill macht aus Sprache Text in anderen Apps, mit lokalem Whisper am Desktop oder über Cloud- und API-Anbieter."
          },
          {
            "type": "plain-terms",
            "text": "Tastenkürzel halten, sprechen, und der Text erscheint an der Cursorposition. Ein optionaler KI-Schritt entfernt Füllwörter."
          }
        ],
        "items": [
          "Quelloffen unter AGPLv3; der Enterprise-Ordner hat eine eigene Lizenz.",
          "Desktop-Versionen gibt es für macOS, Windows und Linux.",
          "Die mobilen Apps für iPhone und Android nutzen Cloud oder Ihren API-Schlüssel.",
          "Die Desktop-Version 0.0.663 ist vom 7. Dezember 2026.",
          "Laut Datenschutzerklärung nutzt der Dienst Mixpanel-Statistik.",
          "Die Startseite des Unternehmens stellt jetzt Software für Pathologielabore vor."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Voquill herunterladen",
        "content": [
          "**Installieren Sie die Desktop-App über die Download-Seite oder GitHub Releases.** Die Releases enthalten DMG, PKG, EXE, MSI, AppImage, DEB und RPM."
        ],
        "columns": [
          "Punkt",
          "Link"
        ],
        "rows": [
          {
            "Punkt": "Website",
            "Link": "[voquill.com](https://voquill.com/de/dictation/)"
          },
          {
            "Punkt": "Download",
            "Link": "[voquill.com/download](https://voquill.com/de/download/)"
          },
          {
            "Punkt": "GitHub Releases",
            "Link": "[desktop-v0.0.663](https://github.com/voquill/voquill/releases/tag/desktop-v0.0.663)"
          },
          {
            "Punkt": "App Store (iPhone)",
            "Link": "[Voquill](https://apps.apple.com/de/app/voquill-ai-voice-keyboard/id6759206881)"
          },
          {
            "Punkt": "Google Play",
            "Link": "[Voquill](https://play.google.com/store/apps/details?id=com.voquill.mobile&hl=de)"
          },
          {
            "Punkt": "Quellcode",
            "Link": "[github.com/voquill/voquill](https://github.com/voquill/voquill)"
          },
          {
            "Punkt": "Datenschutzerklärung",
            "Link": "[voquill.com/privacy](https://voquill.com/privacy/)"
          },
          {
            "Punkt": "Lizenz",
            "Link": "[AGPLv3](https://github.com/voquill/voquill/blob/main/LICENCE)"
          }
        ],
        "note": "Der Personal-Tarif ist kostenlos. Der Hersteller nennt Pro mit 8 $ pro Monat bei jährlicher Abrechnung (96 $ pro Jahr) und einen individuellen Enterprise-Tarif. Geprüft am 25. Dezember 2026. Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Voquill installieren",
        "content": "**Entscheiden Sie zuerst, welches Gerät Ihnen wichtig ist, denn lokal transkribiert nur der Desktop.**",
        "items": [
          "Was die Diktatseite nicht voranstellt: Der [mobile Quellcode](https://github.com/voquill/voquill/blob/main/mobile/lib/model/api_key_model.dart) bietet Cloud (voreingestellt) und API, aber keinen Modus auf dem Gerät.",
          "Bekannte Grenze: Die lokale Transkription beginnt mit dem [Modell Whisper tiny](https://github.com/voquill/voquill/blob/main/apps/desktop/src/types/ai.types.ts), und ein offener [Nutzerbericht](https://github.com/voquill/voquill/issues/500) vom Oktober 2026 schildert fehlenden Text nach einer Sprechpause.",
          "Vorsicht: Laut [Datenschutzerklärung](https://voquill.com/privacy/) wird Mixpanel-Statistik genutzt; eine Abwahl außerhalb von Enterprise nennt sie nicht.",
          "Alternativen: [Handy](/de/power-local-llm/handy-review), [OpenWhispr](/de/power-local-llm/openwhispr-review) oder [Amical](/de/power-local-llm/amical-review).",
          "Was diese Seite ergänzt: Unterschied zwischen Desktop und iPhone, Preis und Datenfluss an einer Stelle."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat Voquill nicht installiert oder getestet."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Voquill"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Voquill": "0.0.663 (Desktop), 7. Dezember 2026"
          },
          {
            "Merkmal": "Letztes Update",
            "Voquill": "7. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Voquill": "AGPLv3; Enterprise-Code separat"
          },
          {
            "Merkmal": "Plattform",
            "Voquill": "macOS, Windows, Linux; iPhone und Android"
          },
          {
            "Merkmal": "Ausführung",
            "Voquill": "Desktop: lokal, Cloud oder API; mobil: Cloud oder API"
          },
          {
            "Merkmal": "Betrieb nur mit CPU",
            "Voquill": "Am Desktop ja; GPU optional"
          },
          {
            "Merkmal": "Lokaler API-Server",
            "Voquill": "Keiner dokumentiert"
          },
          {
            "Merkmal": "Preis",
            "Voquill": "Kostenlos; Pro 8 $/Monat bei Jahreszahlung"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Was Voquill macht",
        "content": [
          "**Voquill hört nach einem Tastenkürzel zu und schreibt den Text in die gerade genutzte App.** Eine optionale KI-Bereinigung entfernt Füllwörter und Fehlstarts.",
          "Ein persönliches Wörterbuch hält Namen und Ersetzungsregeln, Schreibstile bestimmen den Ton. Der Verlauf samt Audio liegt auf dem Rechner.",
          "Die Desktop-App kann Whisper lokal ausführen, optional mit GPU, oder Audio an einen gewählten Anbieter senden. Die Textbereinigung kann auch einen lokalen Ollama-Server nutzen.",
          "Voquill, Inc. stellt auf der Startseite inzwischen ein System für Pathologielabore vor; die Diktier-App hat eine eigene Seite."
        ]
      },
      "details": {
        "id": "details",
        "title": "Wohin Ihre Aufnahme geht",
        "content": [
          "**Laut Datenschutzerklärung bleibt Audio im lokalen Modus auf dem Gerät; im Cloud-Modus geht es an Voquill-Server und Groq.** PromptQuorum hat den Datenverkehr nicht untersucht."
        ],
        "columns": [
          "Modus",
          "Was passiert (Hersteller)"
        ],
        "rows": [
          {
            "Modus": "Lokal (Desktop)",
            "Was passiert (Hersteller)": "Audio wird auf dem Gerät verarbeitet und verlässt es nicht"
          },
          {
            "Modus": "Cloud",
            "Was passiert (Hersteller)": "Audio geht an Voquill-Server und Groq und wird dann verworfen"
          },
          {
            "Modus": "API-Schlüssel",
            "Was passiert (Hersteller)": "Audio geht vom Gerät an den eingestellten Anbieter"
          },
          {
            "Modus": "Enterprise",
            "Was passiert (Hersteller)": "Audio läuft über den eigenen Server der Organisation"
          },
          {
            "Modus": "Transkriptverlauf",
            "Was passiert (Hersteller)": "Auf dem Gerät gespeichert, einschließlich Audiodateien"
          },
          {
            "Modus": "Statistik",
            "Was passiert (Hersteller)": "Mixpanel; bei Enterprise abgeschaltet"
          }
        ],
        "items": [
          "Laut Hersteller verhindert ein Inkognito-Modus das Speichern von Transkripten.",
          "Ein Konto braucht man für den Cloud-Modus, nicht für lokal oder API-Schlüssel.",
          "Die Nutzungsbedingungen nennen das Recht von Utah. Prüfen Sie Regeln zu Aufnahmen und vertraulichen Daten; dies ist keine Rechtsberatung."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Voquill und Alternativen",
        "content": [
          "Diese Diktier-Apps stehen ebenfalls im Verzeichnis. Die Preisart folgt dem jeweiligen Eintrag."
        ],
        "columns": [
          "App",
          "Die richtige Wahl, wenn",
          "Preis"
        ],
        "rows": [
          {
            "App": "Voquill",
            "Die richtige Wahl, wenn": "Sie eine quelloffene App für Desktop plus Handy-Tastatur wollen",
            "Preis": "Freemium"
          },
          {
            "App": "[Handy](/de/power-local-llm/handy-review)",
            "Die richtige Wahl, wenn": "Sie ein kostenloses MIT-Werkzeug mit Erkennung auf dem Gerät wollen",
            "Preis": "Kostenlos"
          },
          {
            "App": "[OpenWhispr](/de/power-local-llm/openwhispr-review)",
            "Die richtige Wahl, wenn": "Sie lokale Modelle auch auf dem iPhone wollen",
            "Preis": "Freemium"
          },
          {
            "App": "[Amical](/de/power-local-llm/amical-review)",
            "Die richtige Wahl, wenn": "Sie lokales Diktat auf Mac oder Windows mit optionaler Cloud wollen",
            "Preis": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist Voquill kostenlos?",
            "a": "Der Hersteller führt einen kostenlosen Personal-Tarif mit lokalem Modus und eigenen API-Schlüsseln. Pro ergänzt Cloud-Transkription und ist kostenpflichtig. Über Schlüssel verbundene Anbieter rechnen direkt ab."
          },
          {
            "q": "Welchen Tarif brauche ich für den Offline-Betrieb?",
            "a": "Der kostenlose Personal-Tarif nennt einen Offline-Modus am Desktop. Die mobilen Apps haben laut Quellcode keinen Modus auf dem Gerät."
          },
          {
            "q": "Läuft Voquill unter Linux?",
            "a": "Ja, die neueste Desktop-Version enthält AppImage, DEB und RPM. PromptQuorum hat sie nicht getestet."
          },
          {
            "q": "Wer steckt hinter Voquill?",
            "a": "Voquill, Inc.; die Website nennt Y Combinator als Geldgeber, und die Nutzungsbedingungen unterliegen dem Recht von Utah."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Für Voquill sprechen eine quelloffene Desktop-App mit lokalem Modus, freie Anbieterwahl und Versionen für drei Betriebssysteme.",
          "Dagegen: Die Handy-Tastatur braucht Cloud oder API-Schlüssel, lokal ist das kleinste Whisper-Modell voreingestellt, und Statistik gehört zum Dienst. PromptQuorum hat die Genauigkeit nicht getestet.",
          "Für vertrauliches Diktat nutzen Sie die Desktop-App im lokalen Modus und wählen bei schwachen Ergebnissen ein größeres Modell."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Voquill-Diktatseite: Funktionen und Preise](https://voquill.com/de/dictation/)",
          "[Datenschutzerklärung](https://voquill.com/privacy/)",
          "[Nutzungsbedingungen](https://voquill.com/terms/)",
          "[Download-Seite](https://voquill.com/de/download/)",
          "[GitHub-README](https://github.com/voquill/voquill)",
          "[Lizenzdatei](https://github.com/voquill/voquill/blob/main/LICENCE)",
          "[Mobiler Quellcode: KI-Modi](https://github.com/voquill/voquill/blob/main/mobile/lib/model/api_key_model.dart)",
          "[Desktop-Quellcode: voreingestellte Modellgröße](https://github.com/voquill/voquill/blob/main/apps/desktop/src/types/ai.types.ts)",
          "[Desktop-Release 0.0.663](https://github.com/voquill/voquill/releases/tag/desktop-v0.0.663)",
          "[Issue 500: Nutzerbericht zu fehlendem Text](https://github.com/voquill/voquill/issues/500)",
          "[App-Store-Eintrag](https://apps.apple.com/de/app/voquill-ai-voice-keyboard/id6759206881)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Lokale Voice- und Audio-KI im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared)",
          "[Verzeichnis lokaler KI-Apps](/de/directory)"
        ]
      }
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    theme: 'Voice, Speech & Multimodal',
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    title: "Voquill Review : pas de mode local sur le clavier iPhone",
    seoTitle: "Voquill Review : pas de mode local sur le clavier iPhone",
    intro: "Voquill est une application de dictée open source qui écrit ce que vous dites dans d’autres logiciels. Voici quelles versions peuvent tourner sur votre matériel, ce que l’éditeur indique sur les données et les statistiques, le prix et les alternatives.",
    metaDescription: "Voquill Review : dictée open source avec Whisper en local sur ordinateur. L’app iPhone ne propose que le cloud ou une clé API. Prix, données, limites.",
    twitterDescription: "Voquill Review : dictée locale sur ordinateur, cloud ou clé API sur iPhone. Sources vérifiées, non testé.",
    audience: "Les personnes qui veulent une saisie vocale open source et doivent savoir sur quelle plateforme l’audio reste vraiment sur l’appareil.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "voquill review",
    targetKeywords: [
      "voquill review",
      "voquill",
      "dictée open source",
      "saisie vocale locale",
      "alternative open source wispr flow"
    ],
    current_models_mentioned: [
      "Whisper"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Voquill est une application de saisie vocale sous licence AGPL pour macOS, Windows et Linux, capable de transcrire avec Whisper sur votre ordinateur.** Le clavier iPhone diffère : son code ne propose que le cloud ou une clé API. Cette fiche repose sur les pages et le dépôt de l’éditeur, sans essai.",
    quickAnswerTop: {
      "fr": {
        "question": "Voquill transcrit-il hors ligne sur tous les appareils ?",
        "answer": "Non. L’application de bureau a un mode local, mais le code mobile ne contient que le mode Cloud, par défaut, et un mode par clé API.",
        "bullets": [
          "Offre Personal gratuite avec mode local et vos propres clés API.",
          "Pro est à 8 $ par mois en facturation annuelle, selon l’éditeur.",
          "La transcription locale démarre avec le modèle Whisper tiny."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    toc: [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir Voquill",
        "anchor": "get-it"
      },
      {
        "label": "Avant d’installer Voquill",
        "anchor": "before-you-install"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait Voquill",
        "anchor": "what-is"
      },
      {
        "label": "Où part votre audio",
        "anchor": "details"
      },
      {
        "label": "Voquill et ses alternatives",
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
    sections: {
      "tldr": {
        "id": "key-takeaways",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Voquill transforme la parole en texte dans d’autres applications, avec Whisper en local sur ordinateur ou via un fournisseur cloud ou API."
          },
          {
            "type": "plain-terms",
            "text": "Vous maintenez un raccourci, vous parlez, le texte apparaît à l’emplacement du curseur. Une étape IA facultative retire les hésitations."
          }
        ],
        "items": [
          "Open source sous AGPLv3 ; le dossier enterprise a sa propre licence.",
          "Versions de bureau pour macOS, Windows et Linux.",
          "Les applications iPhone et Android utilisent le cloud ou votre clé API.",
          "La version de bureau 0.0.663 date du 7 décembre 2026.",
          "La politique de confidentialité mentionne les statistiques Mixpanel.",
          "La page d’accueil de la société met désormais en avant un logiciel pour laboratoires de pathologie."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Voquill",
        "content": [
          "**Installez l’application de bureau depuis la page de téléchargement ou GitHub Releases.** Les versions comprennent DMG, PKG, EXE, MSI, AppImage, DEB et RPM."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[voquill.com](https://voquill.com/fr/dictation/)"
          },
          {
            "Élément": "Téléchargement",
            "Lien": "[voquill.com/download](https://voquill.com/fr/download/)"
          },
          {
            "Élément": "GitHub Releases",
            "Lien": "[desktop-v0.0.663](https://github.com/voquill/voquill/releases/tag/desktop-v0.0.663)"
          },
          {
            "Élément": "App Store (iPhone)",
            "Lien": "[Voquill](https://apps.apple.com/fr/app/voquill-ai-voice-keyboard/id6759206881)"
          },
          {
            "Élément": "Google Play",
            "Lien": "[Voquill](https://play.google.com/store/apps/details?id=com.voquill.mobile&hl=fr)"
          },
          {
            "Élément": "Code source",
            "Lien": "[github.com/voquill/voquill](https://github.com/voquill/voquill)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[voquill.com/privacy](https://voquill.com/privacy/)"
          },
          {
            "Élément": "Licence",
            "Lien": "[AGPLv3](https://github.com/voquill/voquill/blob/main/LICENCE)"
          }
        ],
        "note": "L’offre Personal est gratuite. L’éditeur affiche Pro à 8 $ par mois en facturation annuelle (96 $ par an) et une offre Enterprise sur devis. Vérifié le 25 décembre 2026. Prix en dollars US ; les prix en France peuvent varier."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Voquill",
        "content": "**Choisissez d’abord l’appareil qui compte : la transcription locale est une fonction de bureau.**",
        "items": [
          "Ce que la page dictée ne met pas en avant : le [code mobile](https://github.com/voquill/voquill/blob/main/mobile/lib/model/api_key_model.dart) propose Cloud (par défaut) et API, sans mode sur l’appareil.",
          "Limite connue : la transcription locale commence avec le [modèle Whisper tiny](https://github.com/voquill/voquill/blob/main/apps/desktop/src/types/ai.types.ts), et un [signalement](https://github.com/voquill/voquill/issues/500) ouvert en octobre 2026 décrit du texte perdu après une pause.",
          "Prudence : la [politique de confidentialité](https://voquill.com/privacy/) indique l’usage de Mixpanel et ne cite aucun refus possible hors offre entreprise.",
          "Alternatives : [Handy](/fr/power-local-llm/handy-review), [OpenWhispr](/fr/power-local-llm/openwhispr-review) ou [Amical](/fr/power-local-llm/amical-review).",
          "Ce que cette page ajoute : la différence entre ordinateur et iPhone, le prix et les flux de données."
        ],
        "note": "Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Voquill."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Voquill"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Voquill": "0.0.663 (bureau), 7 décembre 2026"
          },
          {
            "Critère": "Dernière mise à jour",
            "Voquill": "7 décembre 2026"
          },
          {
            "Critère": "Licence",
            "Voquill": "AGPLv3 ; code enterprise à part"
          },
          {
            "Critère": "Plateforme",
            "Voquill": "macOS, Windows, Linux ; iPhone et Android"
          },
          {
            "Critère": "Exécution",
            "Voquill": "Bureau : local, cloud ou API ; mobile : cloud ou API"
          },
          {
            "Critère": "Usage sur CPU seul",
            "Voquill": "Oui sur ordinateur ; GPU facultatif"
          },
          {
            "Critère": "Serveur d’API local",
            "Voquill": "Aucun documenté"
          },
          {
            "Critère": "Prix",
            "Voquill": "Gratuit ; Pro 8 $/mois en annuel"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Ce que fait Voquill",
        "content": [
          "**Après un raccourci clavier, Voquill écoute et saisit le texte dans l’application en cours.** Un nettoyage IA facultatif supprime les hésitations et faux départs.",
          "Un dictionnaire personnel gère noms et règles de remplacement, des styles fixent le ton. L’historique, audio compris, reste sur l’ordinateur.",
          "L’application de bureau peut exécuter Whisper en local, avec GPU en option, ou envoyer l’audio au fournisseur choisi. Le nettoyage du texte peut aussi passer par un serveur Ollama local.",
          "Voquill, Inc. présente maintenant en page d’accueil un système pour laboratoires de pathologie ; la dictée a sa propre page."
        ]
      },
      "details": {
        "id": "details",
        "title": "Où part votre audio",
        "content": [
          "**Selon la politique de confidentialité, le mode local garde l’audio sur l’appareil et le mode cloud l’envoie aux serveurs de Voquill et à Groq.** PromptQuorum n’a pas inspecté le trafic."
        ],
        "columns": [
          "Mode",
          "Ce qui se passe (éditeur)"
        ],
        "rows": [
          {
            "Mode": "Local (bureau)",
            "Ce qui se passe (éditeur)": "L’audio est traité sur l’appareil et n’en sort pas"
          },
          {
            "Mode": "Cloud",
            "Ce qui se passe (éditeur)": "L’audio va chez Voquill et Groq, puis est supprimé"
          },
          {
            "Mode": "Clé API",
            "Ce qui se passe (éditeur)": "L’audio part de votre appareil vers le fournisseur choisi"
          },
          {
            "Mode": "Entreprise",
            "Ce qui se passe (éditeur)": "L’audio passe par le serveur de l’organisation"
          },
          {
            "Mode": "Historique",
            "Ce qui se passe (éditeur)": "Stocké sur l’appareil, fichiers audio compris"
          },
          {
            "Mode": "Statistiques",
            "Ce qui se passe (éditeur)": "Mixpanel ; désactivées en entreprise"
          }
        ],
        "items": [
          "Selon l’éditeur, un mode incognito empêche l’enregistrement des transcriptions.",
          "Un compte est nécessaire pour le cloud, pas pour le mode local ou la clé API.",
          "Les conditions relèvent du droit de l’Utah. Vérifiez les règles sur l’enregistrement et les données confidentielles ; ceci n’est pas un avis juridique."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Voquill et ses alternatives",
        "content": [
          "Ces applications de dictée figurent aussi dans l’annuaire. Le type de prix suit leur fiche."
        ],
        "columns": [
          "Application",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Application": "Voquill",
            "À choisir si": "Vous voulez une application open source de bureau et un clavier mobile",
            "Prix": "Freemium"
          },
          {
            "Application": "[Handy](/fr/power-local-llm/handy-review)",
            "À choisir si": "Vous voulez un outil MIT gratuit avec reconnaissance sur l’appareil",
            "Prix": "Gratuit"
          },
          {
            "Application": "[OpenWhispr](/fr/power-local-llm/openwhispr-review)",
            "À choisir si": "Vous voulez aussi des modèles locaux sur iPhone",
            "Prix": "Freemium"
          },
          {
            "Application": "[Amical](/fr/power-local-llm/amical-review)",
            "À choisir si": "Vous voulez une dictée locale sur Mac ou Windows avec cloud facultatif",
            "Prix": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Voquill est-il gratuit ?",
            "a": "L’éditeur affiche une offre Personal gratuite avec mode local et vos clés API. Pro ajoute la transcription cloud et est payante. Les fournisseurs reliés par clé vous facturent directement."
          },
          {
            "q": "Quelle offre pour l’usage hors ligne ?",
            "a": "L’offre Personal gratuite mentionne un mode hors ligne sur ordinateur. Les applications mobiles n’ont pas de mode local dans le code source."
          },
          {
            "q": "Voquill fonctionne-t-il sous Linux ?",
            "a": "Oui, la dernière version de bureau propose AppImage, DEB et RPM. PromptQuorum ne les a pas testés."
          },
          {
            "q": "Qui édite Voquill ?",
            "a": "Voquill, Inc. ; son site cite Y Combinator comme soutien et ses conditions relèvent du droit de l’Utah."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Voquill a pour lui une application de bureau open source avec mode local, le choix du fournisseur et trois systèmes pris en charge.",
          "Contre lui : le clavier mobile dépend du cloud ou d’une clé API, le modèle local par défaut est le plus petit et les statistiques font partie du service. La précision n’a pas été testée par PromptQuorum.",
          "Pour une dictée confidentielle, utilisez l’application de bureau en mode local et passez à un modèle plus grand si le résultat déçoit."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page dictée de Voquill : fonctions et tarifs](https://voquill.com/fr/dictation/)",
          "[Politique de confidentialité](https://voquill.com/privacy/)",
          "[Conditions d’utilisation](https://voquill.com/terms/)",
          "[Page de téléchargement](https://voquill.com/fr/download/)",
          "[README GitHub](https://github.com/voquill/voquill)",
          "[Fichier de licence](https://github.com/voquill/voquill/blob/main/LICENCE)",
          "[Code mobile : modes IA](https://github.com/voquill/voquill/blob/main/mobile/lib/model/api_key_model.dart)",
          "[Code de bureau : taille du modèle par défaut](https://github.com/voquill/voquill/blob/main/apps/desktop/src/types/ai.types.ts)",
          "[Version de bureau 0.0.663](https://github.com/voquill/voquill/releases/tag/desktop-v0.0.663)",
          "[Issue 500 : signalement de texte perdu](https://github.com/voquill/voquill/issues/500)",
          "[Fiche App Store](https://apps.apple.com/fr/app/voquill-ai-voice-keyboard/id6759206881)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Comparatif des IA vocales et audio locales](/fr/power-local-llm/local-llm-voice-audio-compared)",
          "[Annuaire des applications d’IA locale](/fr/directory)"
        ]
      }
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    theme: 'Voice, Speech & Multimodal',
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    title: "Voquill Review: el teclado de iPhone no es local",
    seoTitle: "Voquill Review: el teclado de iPhone no es local",
    intro: "Voquill es una app de dictado de código abierto que escribe lo que dices en otros programas. Aquí verás qué versiones pueden ejecutarse en tu equipo, qué dice el fabricante sobre datos y analítica, cuánto cuesta y con qué compararla.",
    metaDescription: "Voquill Review: dictado de código abierto con Whisper local en escritorio. La app de iPhone solo ofrece nube o clave de API. Precio, datos y límites.",
    twitterDescription: "Voquill Review: dictado local en escritorio, nube o clave API en iPhone. Fuentes revisadas, sin pruebas propias.",
    audience: "Quien quiera dictado de código abierto y necesite saber en qué plataforma el audio se queda de verdad en el equipo.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "voquill review",
    targetKeywords: [
      "voquill review",
      "voquill",
      "dictado código abierto",
      "escritura por voz local",
      "alternativa abierta a wispr flow"
    ],
    current_models_mentioned: [
      "Whisper"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Voquill es una app de escritura por voz con licencia AGPL para macOS, Windows y Linux que puede transcribir con Whisper en tu ordenador.** El teclado de iPhone es distinto: su código solo ofrece nube o clave de API. Esta ficha se basa en las páginas y el repositorio del fabricante, sin pruebas propias.",
    quickAnswerTop: {
      "es": {
        "question": "¿Voquill transcribe sin conexión en todos los dispositivos?",
        "answer": "No. La app de escritorio tiene un modo local, pero el código móvil solo incluye el modo Cloud, predeterminado, y un modo con clave de API.",
        "bullets": [
          "Plan Personal gratuito con modo local y tus propias claves.",
          "Pro cuesta 8 $ al mes con facturación anual, según el fabricante.",
          "La transcripción local empieza con el modelo Whisper tiny."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    toc: [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Descargar Voquill",
        "anchor": "get-it"
      },
      {
        "label": "Antes de instalar Voquill",
        "anchor": "before-you-install"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace Voquill",
        "anchor": "what-is"
      },
      {
        "label": "Adónde va tu audio",
        "anchor": "details"
      },
      {
        "label": "Voquill frente a las alternativas",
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
    sections: {
      "tldr": {
        "id": "key-takeaways",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Voquill convierte la voz en texto en otras apps, con Whisper local en el escritorio o mediante un proveedor en la nube o por API."
          },
          {
            "type": "plain-terms",
            "text": "Mantienes un atajo, hablas y el texto aparece donde está el cursor. Un paso opcional de IA quita las muletillas."
          }
        ],
        "items": [
          "Código abierto con AGPLv3; la carpeta enterprise tiene otra licencia.",
          "Hay versiones de escritorio para macOS, Windows y Linux.",
          "Las apps de iPhone y Android usan la nube o tu clave de API.",
          "La versión de escritorio 0.0.663 es del 7 de diciembre de 2026.",
          "La política de privacidad dice que se usa analítica de Mixpanel.",
          "La portada de la empresa se centra ahora en software para laboratorios de patología."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descargar Voquill",
        "content": [
          "**Instala la app de escritorio desde la página de descarga o GitHub Releases.** Las versiones incluyen DMG, PKG, EXE, MSI, AppImage, DEB y RPM."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[voquill.com](https://voquill.com/es/dictation/)"
          },
          {
            "Elemento": "Descarga",
            "Enlace": "[voquill.com/download](https://voquill.com/es/download/)"
          },
          {
            "Elemento": "GitHub Releases",
            "Enlace": "[desktop-v0.0.663](https://github.com/voquill/voquill/releases/tag/desktop-v0.0.663)"
          },
          {
            "Elemento": "App Store (iPhone)",
            "Enlace": "[Voquill](https://apps.apple.com/es/app/voquill-ai-voice-keyboard/id6759206881)"
          },
          {
            "Elemento": "Google Play",
            "Enlace": "[Voquill](https://play.google.com/store/apps/details?id=com.voquill.mobile&hl=es)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[github.com/voquill/voquill](https://github.com/voquill/voquill)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[voquill.com/privacy](https://voquill.com/privacy/)"
          },
          {
            "Elemento": "Licencia",
            "Enlace": "[AGPLv3](https://github.com/voquill/voquill/blob/main/LICENCE)"
          }
        ],
        "note": "El plan Personal es gratuito. El fabricante indica Pro a 8 $ al mes con facturación anual (96 $ al año) y un plan Enterprise a medida. Consultado el 25 de diciembre de 2026. Los precios en tu país pueden variar según impuestos locales."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Voquill",
        "content": "**Decide primero qué dispositivo te importa: la transcripción local es cosa del escritorio.**",
        "items": [
          "Lo que la página de dictado no destaca: el [código móvil](https://github.com/voquill/voquill/blob/main/mobile/lib/model/api_key_model.dart) ofrece Cloud (predeterminado) y API, sin modo en el dispositivo.",
          "Límite conocido: la transcripción local arranca con el [modelo Whisper tiny](https://github.com/voquill/voquill/blob/main/apps/desktop/src/types/ai.types.ts), y un [informe de usuario](https://github.com/voquill/voquill/issues/500) abierto en octubre de 2026 describe texto perdido tras una pausa.",
          "Cuidado: la [política de privacidad](https://voquill.com/privacy/) indica que se usa Mixpanel y no menciona cómo desactivarlo fuera del plan empresarial.",
          "Alternativas: [Handy](/es/power-local-llm/handy-review), [OpenWhispr](/es/power-local-llm/openwhispr-review) o [Amical](/es/power-local-llm/amical-review).",
          "Lo que añade esta página: la diferencia entre escritorio e iPhone, el precio y el flujo de datos."
        ],
        "note": "Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Voquill."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Voquill"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Voquill": "0.0.663 (escritorio), 7 de diciembre de 2026"
          },
          {
            "Atributo": "Última actualización",
            "Voquill": "7 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Voquill": "AGPLv3; código enterprise aparte"
          },
          {
            "Atributo": "Plataforma",
            "Voquill": "macOS, Windows, Linux; iPhone y Android"
          },
          {
            "Atributo": "Ejecución",
            "Voquill": "Escritorio: local, nube o API; móvil: nube o API"
          },
          {
            "Atributo": "Uso solo con CPU",
            "Voquill": "Sí en escritorio; GPU opcional"
          },
          {
            "Atributo": "Servidor API local",
            "Voquill": "Ninguno documentado"
          },
          {
            "Atributo": "Precio",
            "Voquill": "Gratis; Pro 8 $/mes con pago anual"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Qué hace Voquill",
        "content": [
          "**Tras un atajo de teclado, Voquill escucha y escribe el texto en la app que estés usando.** Una limpieza opcional con IA quita muletillas y arranques fallidos.",
          "Un diccionario personal guarda nombres y reglas de sustitución, y los estilos fijan el tono. El historial con audio queda en el ordenador.",
          "La app de escritorio puede ejecutar Whisper en local, con GPU opcional, o enviar el audio al proveedor que elijas. La limpieza del texto también puede usar un servidor Ollama local.",
          "Voquill, Inc. presenta ahora en su portada un sistema para laboratorios de patología; el dictado tiene su propia página."
        ]
      },
      "details": {
        "id": "details",
        "title": "Adónde va tu audio",
        "content": [
          "**Según la política de privacidad, el modo local deja el audio en el equipo y el modo nube lo envía a los servidores de Voquill y a Groq.** PromptQuorum no inspeccionó el tráfico."
        ],
        "columns": [
          "Modo",
          "Qué ocurre (fabricante)"
        ],
        "rows": [
          {
            "Modo": "Local (escritorio)",
            "Qué ocurre (fabricante)": "El audio se procesa en el equipo y no sale de él"
          },
          {
            "Modo": "Nube",
            "Qué ocurre (fabricante)": "El audio va a Voquill y Groq y luego se descarta"
          },
          {
            "Modo": "Clave de API",
            "Qué ocurre (fabricante)": "El audio va de tu equipo al proveedor que configures"
          },
          {
            "Modo": "Empresa",
            "Qué ocurre (fabricante)": "El audio pasa por el servidor de la organización"
          },
          {
            "Modo": "Historial",
            "Qué ocurre (fabricante)": "Guardado en el equipo, incluidos los audios"
          },
          {
            "Modo": "Analítica",
            "Qué ocurre (fabricante)": "Mixpanel; desactivada en empresa"
          }
        ],
        "items": [
          "Según el fabricante, un modo incógnito impide guardar las transcripciones.",
          "Hace falta cuenta para el modo nube, no para el local ni con clave de API.",
          "Los términos se rigen por la ley de Utah. Revisa las normas sobre grabación y datos confidenciales; esto no es asesoramiento legal."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Voquill frente a las alternativas",
        "content": [
          "Estas apps de dictado también están en el directorio. El tipo de precio sigue su ficha."
        ],
        "columns": [
          "Aplicación",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Aplicación": "Voquill",
            "Elígela si": "Quieres una app abierta de escritorio y un teclado para el móvil",
            "Precio": "Freemium"
          },
          {
            "Aplicación": "[Handy](/es/power-local-llm/handy-review)",
            "Elígela si": "Quieres una herramienta MIT gratuita con reconocimiento en el equipo",
            "Precio": "Gratis"
          },
          {
            "Aplicación": "[OpenWhispr](/es/power-local-llm/openwhispr-review)",
            "Elígela si": "Quieres modelos locales también en iPhone",
            "Precio": "Freemium"
          },
          {
            "Aplicación": "[Amical](/es/power-local-llm/amical-review)",
            "Elígela si": "Quieres dictado local en Mac o Windows con nube opcional",
            "Precio": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Voquill es gratis?",
            "a": "El fabricante ofrece un plan Personal gratuito con modo local y tus claves de API. Pro añade transcripción en la nube y es de pago. Los proveedores conectados con clave te cobran directamente."
          },
          {
            "q": "¿Qué plan necesito para usarlo sin conexión?",
            "a": "El plan Personal gratuito incluye un modo sin conexión en escritorio. Las apps móviles no tienen modo local en el código."
          },
          {
            "q": "¿Funciona Voquill en Linux?",
            "a": "Sí, la última versión de escritorio trae AppImage, DEB y RPM. PromptQuorum no los ha probado."
          },
          {
            "q": "¿Quién desarrolla Voquill?",
            "a": "Voquill, Inc.; su web cita a Y Combinator como inversor y los términos se rigen por la ley de Utah."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "A favor de Voquill: app de escritorio abierta con modo local, libertad de proveedor y tres sistemas.",
          "En contra: el teclado móvil depende de la nube o de una clave, el modelo local por defecto es el más pequeño y la analítica forma parte del servicio. PromptQuorum no ha probado la precisión.",
          "Para dictado confidencial, usa la app de escritorio en modo local y elige un modelo mayor si los resultados son flojos."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página de dictado de Voquill: funciones y precios](https://voquill.com/es/dictation/)",
          "[Política de privacidad](https://voquill.com/privacy/)",
          "[Términos del servicio](https://voquill.com/terms/)",
          "[Página de descarga](https://voquill.com/es/download/)",
          "[README de GitHub](https://github.com/voquill/voquill)",
          "[Archivo de licencia](https://github.com/voquill/voquill/blob/main/LICENCE)",
          "[Código móvil: modos de IA](https://github.com/voquill/voquill/blob/main/mobile/lib/model/api_key_model.dart)",
          "[Código de escritorio: tamaño de modelo por defecto](https://github.com/voquill/voquill/blob/main/apps/desktop/src/types/ai.types.ts)",
          "[Versión de escritorio 0.0.663](https://github.com/voquill/voquill/releases/tag/desktop-v0.0.663)",
          "[Issue 500: informe de texto perdido](https://github.com/voquill/voquill/issues/500)",
          "[Ficha en App Store](https://apps.apple.com/es/app/voquill-ai-voice-keyboard/id6759206881)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Comparativa de IA local de voz y audio](/es/power-local-llm/local-llm-voice-audio-compared)",
          "[Directorio de apps de IA local](/es/directory)"
        ]
      }
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    theme: 'Voice, Speech & Multimodal',
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    title: "Voquill Review: o teclado do iPhone não roda local",
    seoTitle: "Voquill Review: o teclado do iPhone não roda local",
    intro: "O Voquill é um app de ditado de código aberto que escreve o que você fala em outros programas. Veja quais versões rodam no seu próprio hardware, o que o fabricante informa sobre dados e estatísticas, quanto custa e com o que comparar.",
    metaDescription: "Voquill Review: ditado de código aberto com Whisper local no desktop. O app para iPhone só oferece nuvem ou chave de API. Preço, dados e limites.",
    twitterDescription: "Voquill Review: ditado local no desktop, nuvem ou chave de API no iPhone. Fontes conferidas, sem teste próprio.",
    audience: "Quem quer digitação por voz de código aberto e precisa saber em qual plataforma o áudio realmente fica no aparelho.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "voquill review",
    targetKeywords: [
      "voquill review",
      "voquill",
      "ditado código aberto",
      "digitação por voz local",
      "alternativa aberta ao wispr flow"
    ],
    current_models_mentioned: [
      "Whisper"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O Voquill é um app de digitação por voz com licença AGPL para macOS, Windows e Linux que pode transcrever com Whisper no seu computador.** O teclado do iPhone é diferente: o código só oferece nuvem ou chave de API. Este texto se baseia nas páginas e no repositório do fabricante, sem teste próprio.",
    quickAnswerTop: {
      "pt": {
        "question": "O Voquill transcreve offline em todos os aparelhos?",
        "answer": "Não. O app de desktop tem modo local, mas o código móvel só traz o modo Cloud, padrão, e um modo com chave de API.",
        "bullets": [
          "Plano Personal gratuito com modo local e suas próprias chaves.",
          "O Pro custa US$ 8 por mês na cobrança anual, segundo o fabricante.",
          "A transcrição local começa com o modelo Whisper tiny."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    toc: [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Baixar o Voquill",
        "anchor": "get-it"
      },
      {
        "label": "Antes de instalar o Voquill",
        "anchor": "before-you-install"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que o Voquill faz",
        "anchor": "what-is"
      },
      {
        "label": "Para onde vai o seu áudio",
        "anchor": "details"
      },
      {
        "label": "Voquill e as alternativas",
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
        "label": "Leia também",
        "anchor": "related-reading"
      }
    ],
    sections: {
      "tldr": {
        "id": "key-takeaways",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O Voquill transforma fala em texto em outros apps, com Whisper local no desktop ou por um provedor na nuvem ou via API."
          },
          {
            "type": "plain-terms",
            "text": "Você segura um atalho, fala e o texto aparece onde está o cursor. Uma etapa opcional de IA remove os vícios de linguagem."
          }
        ],
        "items": [
          "Código aberto sob AGPLv3; a pasta enterprise tem licença própria.",
          "Há versões de desktop para macOS, Windows e Linux.",
          "Os apps de iPhone e Android usam a nuvem ou sua chave de API.",
          "A versão de desktop 0.0.663 é de 7 de dezembro de 2026.",
          "A política de privacidade informa o uso de estatísticas do Mixpanel.",
          "A página inicial da empresa agora destaca software para laboratórios de patologia."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o Voquill",
        "content": [
          "**Instale o app de desktop pela página de download ou pelo GitHub Releases.** As versões trazem DMG, PKG, EXE, MSI, AppImage, DEB e RPM."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[voquill.com](https://voquill.com/pt-BR/dictation/)"
          },
          {
            "Item": "Download",
            "Link": "[voquill.com/download](https://voquill.com/pt-BR/download/)"
          },
          {
            "Item": "GitHub Releases",
            "Link": "[desktop-v0.0.663](https://github.com/voquill/voquill/releases/tag/desktop-v0.0.663)"
          },
          {
            "Item": "App Store (iPhone)",
            "Link": "[Voquill](https://apps.apple.com/br/app/voquill-ai-voice-keyboard/id6759206881)"
          },
          {
            "Item": "Google Play",
            "Link": "[Voquill](https://play.google.com/store/apps/details?id=com.voquill.mobile&hl=pt_BR)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[github.com/voquill/voquill](https://github.com/voquill/voquill)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[voquill.com/privacy](https://voquill.com/privacy/)"
          },
          {
            "Item": "Licença",
            "Link": "[AGPLv3](https://github.com/voquill/voquill/blob/main/LICENCE)"
          }
        ],
        "note": "O plano Personal é gratuito. O fabricante lista o Pro a US$ 8 por mês na cobrança anual (US$ 96 por ano) e um plano Enterprise sob consulta. Consultado em 25 de dezembro de 2026. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Voquill",
        "content": "**Decida primeiro qual aparelho importa: a transcrição local é um recurso do desktop.**",
        "items": [
          "O que a página de ditado não destaca: o [código móvel](https://github.com/voquill/voquill/blob/main/mobile/lib/model/api_key_model.dart) oferece Cloud (padrão) e API, sem modo no aparelho.",
          "Limite conhecido: a transcrição local começa com o [modelo Whisper tiny](https://github.com/voquill/voquill/blob/main/apps/desktop/src/types/ai.types.ts), e um [relato de usuário](https://github.com/voquill/voquill/issues/500) aberto em outubro de 2026 descreve texto perdido após uma pausa.",
          "Cuidado: a [política de privacidade](https://voquill.com/privacy/) informa o uso do Mixpanel e não cita como recusar fora do plano empresarial.",
          "Alternativas: [Handy](/pt/power-local-llm/handy-review), [OpenWhispr](/pt/power-local-llm/openwhispr-review) ou [Amical](/pt/power-local-llm/amical-review).",
          "O que esta página acrescenta: a diferença entre desktop e iPhone, o preço e o fluxo de dados."
        ],
        "note": "Consultado em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Voquill."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Voquill"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Voquill": "0.0.663 (desktop), 7 de dezembro de 2026"
          },
          {
            "Atributo": "Última atualização",
            "Voquill": "7 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Voquill": "AGPLv3; código enterprise à parte"
          },
          {
            "Atributo": "Plataforma",
            "Voquill": "macOS, Windows, Linux; iPhone e Android"
          },
          {
            "Atributo": "Execução",
            "Voquill": "Desktop: local, nuvem ou API; celular: nuvem ou API"
          },
          {
            "Atributo": "Uso só com CPU",
            "Voquill": "Sim no desktop; GPU opcional"
          },
          {
            "Atributo": "Servidor de API local",
            "Voquill": "Nenhum documentado"
          },
          {
            "Atributo": "Preço",
            "Voquill": "Grátis; Pro US$ 8/mês no anual"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "O que o Voquill faz",
        "content": [
          "**Depois de um atalho de teclado, o Voquill ouve e digita o texto no app que você está usando.** Uma limpeza opcional com IA remove vícios e falsos começos.",
          "Um dicionário pessoal guarda nomes e regras de substituição, e os estilos definem o tom. O histórico com áudio fica no computador.",
          "O app de desktop pode rodar o Whisper localmente, com GPU opcional, ou enviar o áudio ao provedor escolhido. A limpeza do texto também pode usar um servidor Ollama local.",
          "A Voquill, Inc. agora apresenta na página inicial um sistema para laboratórios de patologia; o ditado tem página própria."
        ]
      },
      "details": {
        "id": "details",
        "title": "Para onde vai o seu áudio",
        "content": [
          "**Segundo a política de privacidade, o modo local mantém o áudio no aparelho e o modo nuvem o envia aos servidores da Voquill e à Groq.** A PromptQuorum não inspecionou o tráfego."
        ],
        "columns": [
          "Modo",
          "O que acontece (fabricante)"
        ],
        "rows": [
          {
            "Modo": "Local (desktop)",
            "O que acontece (fabricante)": "O áudio é processado no aparelho e não sai dele"
          },
          {
            "Modo": "Nuvem",
            "O que acontece (fabricante)": "O áudio vai para a Voquill e a Groq e depois é descartado"
          },
          {
            "Modo": "Chave de API",
            "O que acontece (fabricante)": "O áudio vai do aparelho ao provedor configurado"
          },
          {
            "Modo": "Empresarial",
            "O que acontece (fabricante)": "O áudio passa pelo servidor da organização"
          },
          {
            "Modo": "Histórico",
            "O que acontece (fabricante)": "Salvo no aparelho, inclusive os áudios"
          },
          {
            "Modo": "Estatísticas",
            "O que acontece (fabricante)": "Mixpanel; desativadas no empresarial"
          }
        ],
        "items": [
          "Segundo o fabricante, um modo anônimo impede que as transcrições sejam salvas.",
          "É preciso ter conta para o modo nuvem, não para o local ou com chave de API.",
          "Os termos seguem a lei de Utah. Verifique regras sobre gravação e dados confidenciais; isto não é aconselhamento jurídico."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Voquill e as alternativas",
        "content": [
          "Estes apps de ditado também estão no diretório. O tipo de preço segue o cadastro de cada um."
        ],
        "columns": [
          "Aplicativo",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Aplicativo": "Voquill",
            "Escolha quando": "Você quer um app aberto de desktop e um teclado no celular",
            "Preço": "Freemium"
          },
          {
            "Aplicativo": "[Handy](/pt/power-local-llm/handy-review)",
            "Escolha quando": "Você quer uma ferramenta MIT gratuita com reconhecimento no aparelho",
            "Preço": "Grátis"
          },
          {
            "Aplicativo": "[OpenWhispr](/pt/power-local-llm/openwhispr-review)",
            "Escolha quando": "Você quer modelos locais também no iPhone",
            "Preço": "Freemium"
          },
          {
            "Aplicativo": "[Amical](/pt/power-local-llm/amical-review)",
            "Escolha quando": "Você quer ditado local no Mac ou Windows com nuvem opcional",
            "Preço": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Voquill é gratuito?",
            "a": "O fabricante lista um plano Personal gratuito com modo local e suas chaves de API. O Pro acrescenta transcrição na nuvem e é pago. Provedores conectados por chave cobram direto de você."
          },
          {
            "q": "Qual plano preciso para usar offline?",
            "a": "O plano Personal gratuito cita um modo offline no desktop. Os apps móveis não têm modo local no código-fonte."
          },
          {
            "q": "O Voquill funciona no Linux?",
            "a": "Sim, a versão de desktop mais recente traz AppImage, DEB e RPM. A PromptQuorum não os testou."
          },
          {
            "q": "Quem faz o Voquill?",
            "a": "A Voquill, Inc.; o site cita a Y Combinator como apoiadora e os termos seguem a lei de Utah."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "A favor do Voquill: app de desktop aberto com modo local, liberdade de provedor e três sistemas.",
          "Contra: o teclado móvel depende da nuvem ou de uma chave, o modelo local padrão é o menor e as estatísticas fazem parte do serviço. A PromptQuorum não testou a precisão.",
          "Para ditado confidencial, use o app de desktop no modo local e escolha um modelo maior se o resultado for fraco."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página de ditado do Voquill: recursos e preços](https://voquill.com/pt-BR/dictation/)",
          "[Política de privacidade](https://voquill.com/privacy/)",
          "[Termos de serviço](https://voquill.com/terms/)",
          "[Página de download](https://voquill.com/pt-BR/download/)",
          "[README no GitHub](https://github.com/voquill/voquill)",
          "[Arquivo de licença](https://github.com/voquill/voquill/blob/main/LICENCE)",
          "[Código móvel: modos de IA](https://github.com/voquill/voquill/blob/main/mobile/lib/model/api_key_model.dart)",
          "[Código de desktop: tamanho padrão do modelo](https://github.com/voquill/voquill/blob/main/apps/desktop/src/types/ai.types.ts)",
          "[Versão de desktop 0.0.663](https://github.com/voquill/voquill/releases/tag/desktop-v0.0.663)",
          "[Issue 500: relato de texto perdido](https://github.com/voquill/voquill/issues/500)",
          "[Página na App Store](https://apps.apple.com/br/app/voquill-ai-voice-keyboard/id6759206881)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[IA local de voz e áudio em comparação](/pt/power-local-llm/local-llm-voice-audio-compared)",
          "[Diretório de apps de IA local](/pt/directory)"
        ]
      }
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    theme: 'Voice, Speech & Multimodal',
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    title: "Voquillレビュー：iPhone版はローカル処理なし",
    seoTitle: "Voquillレビュー：iPhone版はローカル処理なし",
    intro: "Voquillは、話した内容をほかのアプリに入力するオープンソースの音声入力アプリです。どの版が手元の機器で動くか、データと利用統計についての開発元の説明、料金、代替ツールを整理します。",
    metaDescription: "Voquillレビュー。デスクトップ版はWhisperを手元で動かせるオープンソースの音声入力。iPhone版はクラウドか自分のAPIキーのみです。料金、データの扱い、制限点と代替ツールを解説します。",
    twitterDescription: "Voquillレビュー。PCはローカル音声入力、iPhoneはクラウドかAPIキー。公開情報を確認、実機テストはしていません。",
    audience: "オープンソースの音声入力を使いたく、どの端末なら音声が外に出ないかを知りたい人向けです。",
    readTime: "5分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Voquill レビュー",
    targetKeywords: [
      "Voquill レビュー",
      "Voquill",
      "音声入力 オープンソース",
      "ローカル 音声入力",
      "Wispr Flow 代替"
    ],
    current_models_mentioned: [
      "Whisper"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Voquillは、手元のコンピューターでWhisperによる文字起こしができる、macOS、Windows、Linux向けのAGPLライセンスの音声入力アプリです。**ただしiPhoneのキーボードは異なり、ソースコードにはクラウドかAPIキーの方式しかありません。開発元のページとリポジトリに基づく記事で、実機では試していません。",
    quickAnswerTop: {
      "ja": {
        "question": "Voquillはどの端末でもオフラインで文字起こしできますか",
        "answer": "できません。デスクトップ版にはローカルモードがありますが、モバイル版のコードにあるのは標準のCloudとAPIキー方式だけです。",
        "bullets": [
          "無料のPersonalプランはローカルモードと自分のAPIキーに対応します。",
          "開発元によるとProは年払いで月8ドルです。",
          "ローカル文字起こしの初期モデルはWhisper tinyです。"
        ],
        "updatedDate": "2026-12-25"
      }
    },
    toc: [
      {
        "label": "簡単な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "Voquillの入手先",
        "anchor": "get-it"
      },
      {
        "label": "Voquillをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "ひと目でわかる概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "Voquillでできること",
        "anchor": "what-is"
      },
      {
        "label": "音声はどこへ送られるか",
        "anchor": "details"
      },
      {
        "label": "Voquillと代替ツール",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "まとめ",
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
    sections: {
      "tldr": {
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Voquillは話した言葉をほかのアプリの文字入力に変え、デスクトップではローカルのWhisperかクラウド、APIを使います。"
          },
          {
            "type": "plain-terms",
            "text": "ショートカットを押して話すと、カーソルの位置に文章が入ります。任意のAI処理で「えー」などが除かれます。"
          }
        ],
        "items": [
          "AGPLv3のオープンソースで、enterpriseフォルダーは別ライセンスです。",
          "デスクトップ版はmacOS、Windows、Linux向けです。",
          "iPhoneとAndroidのアプリはクラウドか自分のAPIキーを使います。",
          "デスクトップ版0.0.663は2026年12月7日付です。",
          "プライバシーポリシーはMixpanelによる分析の利用を記載しています。",
          "会社のトップページは現在、病理検査室向けソフトを中心にしています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Voquillの入手先",
        "content": [
          "**ダウンロードページかGitHub Releasesからデスクトップ版を入れます。**DMG、PKG、EXE、MSI、AppImage、DEB、RPMがあります。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[voquill.com](https://voquill.com/dictation/)"
          },
          {
            "項目": "ダウンロード",
            "リンク": "[voquill.com/download](https://voquill.com/download/)"
          },
          {
            "項目": "GitHub Releases",
            "リンク": "[desktop-v0.0.663](https://github.com/voquill/voquill/releases/tag/desktop-v0.0.663)"
          },
          {
            "項目": "App Store (iPhone)",
            "リンク": "[Voquill](https://apps.apple.com/jp/app/voquill-ai-voice-keyboard/id6759206881)"
          },
          {
            "項目": "Google Play",
            "リンク": "[Voquill](https://play.google.com/store/apps/details?id=com.voquill.mobile&hl=ja)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[github.com/voquill/voquill](https://github.com/voquill/voquill)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[voquill.com/privacy](https://voquill.com/privacy/)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[AGPLv3](https://github.com/voquill/voquill/blob/main/LICENCE)"
          }
        ],
        "note": "Personalプランは無料です。開発元はProを年払いで月8ドル（年96ドル）、Enterpriseは個別見積もりとしています。2026年12月25日に確認しました。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Voquillをインストールする前に",
        "content": "**どの端末を重視するかを先に決めてください。ローカル文字起こしはデスクトップ版の機能です。**",
        "items": [
          "音声入力ページが前面に出していない点：[モバイル版のコード](https://github.com/voquill/voquill/blob/main/mobile/lib/model/api_key_model.dart)はCloud（初期設定）とAPIのみで、端末内モードはありません。",
          "制限：ローカル文字起こしは[Whisper tinyモデル](https://github.com/voquill/voquill/blob/main/apps/desktop/src/types/ai.types.ts)から始まり、2026年10月の[ユーザー報告](https://github.com/voquill/voquill/issues/500)は、途中で間を置くと文章が欠けると述べています。",
          "注意：[プライバシーポリシー](https://voquill.com/privacy/)はMixpanelの利用を記載し、企業向け以外で拒否する方法は示していません。",
          "代替ツール：[Handy](/ja/power-local-llm/handy-review)、[OpenWhispr](/ja/power-local-llm/openwhispr-review)、[Amical](/ja/power-local-llm/amical-review)。",
          "このページで分かること：デスクトップとiPhoneの違い、料金、データの流れ。"
        ],
        "note": "2026年12月25日に確認。PromptQuorumはVoquillをインストールもテストもしていません。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "ひと目でわかる概要",
        "columns": [
          "項目",
          "Voquill"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Voquill": "0.0.663（デスクトップ）、2026年12月7日"
          },
          {
            "項目": "最終更新",
            "Voquill": "2026年12月7日"
          },
          {
            "項目": "ライセンス",
            "Voquill": "AGPLv3（enterpriseのコードは別）"
          },
          {
            "項目": "対応OS",
            "Voquill": "macOS、Windows、Linux、iPhone、Android"
          },
          {
            "項目": "実行場所",
            "Voquill": "PC：ローカル、クラウド、API。モバイル：クラウド、API"
          },
          {
            "項目": "CPUのみでの利用",
            "Voquill": "デスクトップは可、GPUは任意"
          },
          {
            "項目": "ローカルAPIサーバー",
            "Voquill": "記載なし"
          },
          {
            "項目": "料金",
            "Voquill": "無料。Proは年払いで月8ドル"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Voquillでできること",
        "content": [
          "**Voquillはショートカットで聞き取りを始め、使用中のアプリに文章を入力します。**任意のAI整形で言いよどみや言い直しを除きます。",
          "辞書に固有名詞や置換ルールを登録でき、文体も選べます。音声を含む履歴はコンピューターに保存されます。",
          "日本の利用者向けの注意として、公式サイトには日本語版ページが見当たりません。デスクトップ版はWhisperをGPU併用も含めて手元で実行でき、整形にはローカルのOllamaも使えます。",
          "Voquill, Inc.はトップページで病理検査室向けシステムを紹介しており、音声入力アプリは別ページにあります。"
        ]
      },
      "details": {
        "id": "details",
        "title": "音声はどこへ送られるか",
        "content": [
          "**プライバシーポリシーによると、ローカルモードでは音声は端末内にとどまり、クラウドモードではVoquillのサーバーとGroqに送られます。**PromptQuorumは通信を調べていません。"
        ],
        "columns": [
          "モード",
          "内容（開発元）"
        ],
        "rows": [
          {
            "モード": "ローカル（PC）",
            "内容（開発元）": "音声は端末内で処理され、外に出ない"
          },
          {
            "モード": "クラウド",
            "内容（開発元）": "音声はVoquillとGroqに送られ、処理後に破棄"
          },
          {
            "モード": "APIキー",
            "内容（開発元）": "音声は端末から設定した事業者へ直接送信"
          },
          {
            "モード": "企業向け",
            "内容（開発元）": "組織の自社サーバーを経由"
          },
          {
            "モード": "履歴",
            "内容（開発元）": "音声ファイルを含め端末に保存"
          },
          {
            "モード": "分析",
            "内容（開発元）": "Mixpanel。企業向けでは無効"
          }
        ],
        "items": [
          "開発元によると、シークレットモードでは文字起こしを保存しません。",
          "クラウドモードにはアカウントが必要で、ローカルやAPIキーでは不要です。",
          "利用規約の準拠法はユタ州法です。録音や機密情報の扱いは規則を確認してください。本ページは法的助言ではありません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Voquillと代替ツール",
        "content": [
          "ディレクトリに掲載している音声入力アプリです。料金区分は各掲載情報に従います。"
        ],
        "columns": [
          "アプリ",
          "選ぶ場面",
          "料金"
        ],
        "rows": [
          {
            "アプリ": "Voquill",
            "選ぶ場面": "PC用のオープンソースアプリとスマホのキーボードが欲しい",
            "料金": "フリーミアム"
          },
          {
            "アプリ": "[Handy](/ja/power-local-llm/handy-review)",
            "選ぶ場面": "端末内認識の無料MITツールが欲しい",
            "料金": "無料"
          },
          {
            "アプリ": "[OpenWhispr](/ja/power-local-llm/openwhispr-review)",
            "選ぶ場面": "iPhoneでもローカルモデルを使いたい",
            "料金": "フリーミアム"
          },
          {
            "アプリ": "[Amical](/ja/power-local-llm/amical-review)",
            "選ぶ場面": "MacかWindowsでローカル入力し、クラウドは任意にしたい",
            "料金": "フリーミアム"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Voquillは無料ですか",
            "a": "開発元はローカルモードと自分のAPIキーが使える無料のPersonalプランを掲げています。Proはクラウド文字起こしを追加する有料プランで、キーで接続した事業者の料金は直接支払います。"
          },
          {
            "q": "オフライン利用にはどのプランが必要ですか",
            "a": "無料のPersonalプランにデスクトップのオフラインモードがあります。モバイル版のコードには端末内モードがありません。"
          },
          {
            "q": "Linuxで使えますか",
            "a": "はい。最新のデスクトップ版にAppImage、DEB、RPMがあります。PromptQuorumは試していません。"
          },
          {
            "q": "開発元はどこですか",
            "a": "Voquill, Inc.です。公式サイトは支援者としてY Combinatorを挙げ、利用規約はユタ州法に準拠します。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": [
          "Voquillの利点は、ローカルモードを持つオープンソースのデスクトップ版、事業者を選べること、3つのOSに対応することです。",
          "一方でスマホのキーボードはクラウドかAPIキーが必要で、ローカルの初期モデルは最小で、分析がサービスに含まれます。精度はPromptQuorumでは未検証です。",
          "機密の音声入力にはデスクトップ版のローカルモードを使い、結果が悪ければ大きいモデルに切り替えてください。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Voquillの音声入力ページ：機能と料金](https://voquill.com/dictation/)",
          "[プライバシーポリシー](https://voquill.com/privacy/)",
          "[利用規約](https://voquill.com/terms/)",
          "[ダウンロードページ](https://voquill.com/download/)",
          "[GitHubのREADME](https://github.com/voquill/voquill)",
          "[ライセンスファイル](https://github.com/voquill/voquill/blob/main/LICENCE)",
          "[モバイル版コード：AIモード](https://github.com/voquill/voquill/blob/main/mobile/lib/model/api_key_model.dart)",
          "[デスクトップ版コード：初期モデルサイズ](https://github.com/voquill/voquill/blob/main/apps/desktop/src/types/ai.types.ts)",
          "[デスクトップ版0.0.663](https://github.com/voquill/voquill/releases/tag/desktop-v0.0.663)",
          "[Issue 500：文章が欠けるという報告](https://github.com/voquill/voquill/issues/500)",
          "[App Storeの掲載ページ](https://apps.apple.com/jp/app/voquill-ai-voice-keyboard/id6759206881)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカル音声AIの比較](/ja/power-local-llm/local-llm-voice-audio-compared)",
          "[ローカルAIアプリ一覧](/ja/directory)"
        ]
      }
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    theme: 'Voice, Speech & Multimodal',
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    title: "Voquill Review：iPhone 版没有本地模式",
    seoTitle: "Voquill Review：iPhone 版没有本地模式",
    intro: "Voquill 是一款开源语音输入应用，把你说的话写进其他软件。本文说明哪些版本能在自己的硬件上运行、厂商对数据与分析的说法、价格和可比较的替代工具。",
    metaDescription: "Voquill Review：开源语音听写应用，桌面版可在本机运行 Whisper，iPhone 版只有云端或自带 API 密钥两种方式。附价格、数据流向、已知限制与替代工具说明。",
    twitterDescription: "Voquill Review：桌面端可本地听写，iPhone 端走云端或 API 密钥。已核对公开资料，未实机测试。",
    audience: "想要开源语音输入、并需要弄清哪个平台的音频真正留在设备上的用户。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Voquill Review",
    targetKeywords: [
      "Voquill Review",
      "Voquill",
      "开源语音输入",
      "本地听写软件",
      "Wispr Flow 开源替代"
    ],
    current_models_mentioned: [
      "Whisper"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Voquill 是采用 AGPL 许可的语音输入应用，支持 macOS、Windows 和 Linux，可在你的电脑上用 Whisper 转写。**iPhone 键盘则不同：源代码里只有云端或 API 密钥两种模式。本文依据厂商页面和代码仓库整理，未实机测试。",
    quickAnswerTop: {
      "zh": {
        "question": "Voquill 在所有设备上都能离线转写吗？",
        "answer": "不能。桌面版有本地模式，但移动端代码只有默认的 Cloud 模式和 API 密钥模式。",
        "bullets": [
          "免费 Personal 版支持本地模式和自带 API 密钥。",
          "厂商称 Pro 版按年付费时每月 8 美元。",
          "本地转写默认使用 Whisper tiny 模型。"
        ],
        "updatedDate": "2026-12-25"
      }
    },
    toc: [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 Voquill",
        "anchor": "get-it"
      },
      {
        "label": "安装 Voquill 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "Voquill 能做什么",
        "anchor": "what-is"
      },
      {
        "label": "你的音频去了哪里",
        "anchor": "details"
      },
      {
        "label": "Voquill 与替代工具",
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
    sections: {
      "tldr": {
        "id": "key-takeaways",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Voquill 把语音变成其他应用里的文字，桌面端可用本地 Whisper，也可用云端或 API 服务商。"
          },
          {
            "type": "plain-terms",
            "text": "按住快捷键说话，文字出现在光标处；可选的 AI 步骤会去掉口头语。"
          }
        ],
        "items": [
          "以 AGPLv3 开源，enterprise 目录另有许可。",
          "桌面版支持 macOS、Windows 和 Linux。",
          "iPhone 与 Android 应用走云端或你的 API 密钥。",
          "桌面版 0.0.663 日期为 2026 年 12 月 7 日。",
          "隐私政策称服务使用 Mixpanel 分析。",
          "公司首页现以病理实验室软件为主。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Voquill",
        "content": [
          "**从下载页面或 GitHub Releases 安装桌面版。**发布文件包括 DMG、PKG、EXE、MSI、AppImage、DEB 和 RPM。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[voquill.com](https://voquill.com/zh-CN/dictation/)"
          },
          {
            "项目": "下载",
            "链接": "[voquill.com/download](https://voquill.com/zh-CN/download/)"
          },
          {
            "项目": "GitHub Releases",
            "链接": "[desktop-v0.0.663](https://github.com/voquill/voquill/releases/tag/desktop-v0.0.663)"
          },
          {
            "项目": "App Store (iPhone)",
            "链接": "[Voquill](https://apps.apple.com/cn/app/voquill-ai-voice-keyboard/id6759206881)"
          },
          {
            "项目": "Google Play",
            "链接": "[Voquill](https://play.google.com/store/apps/details?id=com.voquill.mobile&hl=zh_CN)"
          },
          {
            "项目": "源代码",
            "链接": "[github.com/voquill/voquill](https://github.com/voquill/voquill)"
          },
          {
            "项目": "隐私政策",
            "链接": "[voquill.com/privacy](https://voquill.com/privacy/)"
          },
          {
            "项目": "许可证",
            "链接": "[AGPLv3](https://github.com/voquill/voquill/blob/main/LICENCE)"
          }
        ],
        "note": "Personal 版免费。厂商标明 Pro 版按年付费每月 8 美元（每年 96 美元），Enterprise 版另议。核对日期：2026 年 12 月 25 日。"
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Voquill 之前",
        "content": "**先确定你最在意哪台设备，因为本地转写只属于桌面版。**",
        "items": [
          "听写页面没有突出说明的一点：[移动端代码](https://github.com/voquill/voquill/blob/main/mobile/lib/model/api_key_model.dart)只提供 Cloud（默认）和 API，没有设备端模式。",
          "已知限制：本地转写从 [Whisper tiny 模型](https://github.com/voquill/voquill/blob/main/apps/desktop/src/types/ai.types.ts)开始；2026 年 10 月的一条[用户报告](https://github.com/voquill/voquill/issues/500)称停顿后部分文字丢失。",
          "需要注意：[隐私政策](https://voquill.com/privacy/)称使用 Mixpanel，未说明企业版以外如何退出。",
          "替代工具：[Handy](/zh/power-local-llm/handy-review)、[OpenWhispr](/zh/power-local-llm/openwhispr-review) 或 [Amical](/zh/power-local-llm/amical-review)。",
          "本页补充内容：桌面与 iPhone 的差别、价格和数据流向。"
        ],
        "note": "阅读日期：2026 年 12 月 25 日；PromptQuorum 未安装或测试 Voquill。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "Voquill"
        ],
        "rows": [
          {
            "属性": "版本",
            "Voquill": "0.0.663（桌面版），2026 年 12 月 7 日"
          },
          {
            "属性": "最近更新",
            "Voquill": "2026 年 12 月 7 日"
          },
          {
            "属性": "许可证",
            "Voquill": "AGPLv3；enterprise 代码另计"
          },
          {
            "属性": "平台",
            "Voquill": "macOS、Windows、Linux、iPhone、Android"
          },
          {
            "属性": "运行方式",
            "Voquill": "桌面：本地、云端或 API；移动：云端或 API"
          },
          {
            "属性": "仅用 CPU 运行",
            "Voquill": "桌面版可以；GPU 可选"
          },
          {
            "属性": "本地 API 服务器",
            "Voquill": "文档未列出"
          },
          {
            "属性": "价格",
            "Voquill": "免费；Pro 按年付每月 8 美元"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Voquill 能做什么",
        "content": [
          "**按下快捷键后，Voquill 开始收听并把文字输入当前应用。**可选的 AI 整理会去掉口头语和半截话。",
          "个人词典保存专有名词和替换规则，写作风格决定语气。含音频的历史记录存在本机。",
          "桌面版可在本地运行 Whisper（可用 GPU），也可把音频发给你选的服务商；文字整理还能使用本地 Ollama 服务器。",
          "Voquill, Inc. 目前在首页介绍面向病理实验室的系统，听写应用另有单独页面。"
        ]
      },
      "details": {
        "id": "details",
        "title": "你的音频去了哪里",
        "content": [
          "**隐私政策称，本地模式下音频留在设备上，云端模式下发送到 Voquill 服务器和 Groq。**PromptQuorum 未检查网络流量。"
        ],
        "columns": [
          "模式",
          "处理方式（厂商）"
        ],
        "rows": [
          {
            "模式": "本地（桌面）",
            "处理方式（厂商）": "在设备上处理，音频不外传"
          },
          {
            "模式": "云端",
            "处理方式（厂商）": "音频发到 Voquill 和 Groq，处理后丢弃"
          },
          {
            "模式": "API 密钥",
            "处理方式（厂商）": "音频从设备直接发给你设置的服务商"
          },
          {
            "模式": "企业版",
            "处理方式（厂商）": "经组织自建服务器"
          },
          {
            "模式": "转写历史",
            "处理方式（厂商）": "保存在设备上，含音频文件"
          },
          {
            "模式": "分析",
            "处理方式（厂商）": "Mixpanel；企业部署中关闭"
          }
        ],
        "items": [
          "厂商称无痕模式下不保存转写内容。",
          "云端模式需要账户，本地或 API 密钥模式不需要。",
          "服务条款适用美国犹他州法律。录音与机密数据请遵守当地规定；本页不构成法律意见。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Voquill 与替代工具",
        "content": [
          "以下听写应用也收录在目录中，价格类型以各自条目为准。"
        ],
        "columns": [
          "应用",
          "适合的情况",
          "价格"
        ],
        "rows": [
          {
            "应用": "Voquill",
            "适合的情况": "想要开源桌面应用外加手机键盘",
            "价格": "免费增值"
          },
          {
            "应用": "[Handy](/zh/power-local-llm/handy-review)",
            "适合的情况": "想要在设备上识别的免费 MIT 工具",
            "价格": "免费"
          },
          {
            "应用": "[OpenWhispr](/zh/power-local-llm/openwhispr-review)",
            "适合的情况": "希望 iPhone 上也能用本地模型",
            "价格": "免费增值"
          },
          {
            "应用": "[Amical](/zh/power-local-llm/amical-review)",
            "适合的情况": "想在 Mac 或 Windows 本地听写，云端可选",
            "价格": "免费增值"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Voquill 免费吗？",
            "a": "厂商列出免费的 Personal 版，含本地模式和自带 API 密钥。Pro 版增加云端转写且收费；用密钥连接的服务商直接向你收费。"
          },
          {
            "q": "离线使用需要哪个版本？",
            "a": "免费的 Personal 版标明桌面端离线模式。移动应用的源代码中没有设备端模式。"
          },
          {
            "q": "支持 Linux 吗？",
            "a": "支持，最新桌面版提供 AppImage、DEB 和 RPM。PromptQuorum 未测试。"
          },
          {
            "q": "开发者是谁？",
            "a": "Voquill, Inc.；官网称获 Y Combinator 支持，服务条款适用犹他州法律。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Voquill 的优势是带本地模式的开源桌面应用、可选服务商和三大系统支持。",
          "不足是手机键盘依赖云端或密钥，本地默认模型最小，分析是服务的一部分。PromptQuorum 未测试准确率。",
          "做机密听写时，请使用桌面版本地模式；效果不佳时换更大的模型。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Voquill 听写页面：功能与价格](https://voquill.com/zh-CN/dictation/)",
          "[隐私政策](https://voquill.com/privacy/)",
          "[服务条款](https://voquill.com/terms/)",
          "[下载页面](https://voquill.com/zh-CN/download/)",
          "[GitHub README](https://github.com/voquill/voquill)",
          "[许可证文件](https://github.com/voquill/voquill/blob/main/LICENCE)",
          "[移动端代码：AI 模式](https://github.com/voquill/voquill/blob/main/mobile/lib/model/api_key_model.dart)",
          "[桌面端代码：默认模型大小](https://github.com/voquill/voquill/blob/main/apps/desktop/src/types/ai.types.ts)",
          "[桌面版 0.0.663](https://github.com/voquill/voquill/releases/tag/desktop-v0.0.663)",
          "[Issue 500：文字丢失的用户报告](https://github.com/voquill/voquill/issues/500)",
          "[App Store 页面](https://apps.apple.com/cn/app/voquill-ai-voice-keyboard/id6759206881)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地语音与音频 AI 对比](/zh/power-local-llm/local-llm-voice-audio-compared)",
          "[本地 AI 应用目录](/zh/directory)"
        ]
      }
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    theme: 'Voice, Speech & Multimodal',
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    title: "مراجعة Voquill: لا وضع محلي في لوحة مفاتيح iPhone",
    seoTitle: "مراجعة Voquill: لا وضع محلي في لوحة مفاتيح iPhone",
    intro: "Voquill تطبيق إملاء مفتوح المصدر يكتب ما تقوله في تطبيقات أخرى. توضّح هذه المراجعة أي نسخه تعمل على عتادك، وما تقوله الشركة عن البيانات والإحصاءات، والسعر، والبدائل.",
    metaDescription: "مراجعة Voquill: إملاء مفتوح المصدر يشغّل Whisper محليًا على الحاسوب، بينما تطبيق iPhone يعمل عبر السحابة أو مفتاح API فقط. السعر والبيانات والقيود.",
    twitterDescription: "مراجعة Voquill: إملاء محلي على الحاسوب، وسحابة أو مفتاح API على iPhone. راجعنا المصادر ولم نختبر التطبيق.",
    audience: "من يريد إملاءً مفتوح المصدر ويحتاج إلى معرفة المنصة التي يبقى فيها الصوت على الجهاز فعلًا.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Voquill",
    targetKeywords: [
      "مراجعة Voquill",
      "Voquill",
      "إملاء مفتوح المصدر",
      "كتابة صوتية محلية",
      "بديل Wispr Flow مفتوح المصدر"
    ],
    current_models_mentioned: [
      "Whisper"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Voquill تطبيق كتابة بالصوت برخصة AGPL لأنظمة macOS وWindows وLinux يستطيع النسخ باستخدام Whisper على حاسوبك.** لوحة مفاتيح iPhone مختلفة: شيفرتها لا تتيح سوى السحابة أو مفتاح API. تستند المراجعة إلى صفحات الشركة ومستودعها دون تجربة منّا.",
    quickAnswerTop: {
      "ar": {
        "question": "هل ينسخ Voquill دون إنترنت على كل الأجهزة؟",
        "answer": "لا. لتطبيق الحاسوب وضع محلي، لكن شيفرة الهاتف لا تتضمن سوى وضع Cloud الافتراضي ووضع مفتاح API.",
        "bullets": [
          "خطة Personal مجانية مع الوضع المحلي ومفاتيحك الخاصة.",
          "خطة Pro بسعر 8 دولارات شهريًا عند الدفع السنوي بحسب الشركة.",
          "النسخ المحلي يبدأ افتراضيًا بنموذج Whisper tiny."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    toc: [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على Voquill",
        "anchor": "get-it"
      },
      {
        "label": "قبل تثبيت Voquill",
        "anchor": "before-you-install"
      },
      {
        "label": "لمحة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله Voquill",
        "anchor": "what-is"
      },
      {
        "label": "أين يذهب صوتك",
        "anchor": "details"
      },
      {
        "label": "Voquill مقارنةً بالبدائل",
        "anchor": "vs-alternatives"
      },
      {
        "label": "الأسئلة الشائعة",
        "anchor": "faq"
      },
      {
        "label": "الحكم النهائي",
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
    sections: {
      "tldr": {
        "id": "key-takeaways",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "يحوّل Voquill الكلام إلى نص داخل التطبيقات الأخرى، بنموذج Whisper محليًا على الحاسوب أو عبر مزوّد سحابي أو API."
          },
          {
            "type": "plain-terms",
            "text": "تضغط اختصارًا وتتكلم فيظهر النص عند المؤشر، وخطوة ذكاء اصطناعي اختيارية تزيل كلمات الحشو."
          }
        ],
        "items": [
          "مفتوح المصدر برخصة AGPLv3، ولمجلد enterprise رخصة خاصة.",
          "توجد نسخ لأنظمة macOS وWindows وLinux.",
          "تطبيقا iPhone وAndroid يعتمدان على السحابة أو مفتاح API.",
          "إصدار الحاسوب 0.0.663 مؤرخ 7 ديسمبر 2026.",
          "تذكر سياسة الخصوصية استخدام تحليلات Mixpanel.",
          "تركّز صفحة الشركة الرئيسية الآن على برنامج لمختبرات علم الأمراض."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Voquill",
        "content": [
          "**ثبّت تطبيق الحاسوب من صفحة التنزيل أو GitHub Releases.** تتضمن الإصدارات ملفات DMG وPKG وEXE وMSI وAppImage وDEB وRPM."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع الرسمي",
            "الرابط": "[voquill.com](https://voquill.com/dictation/)"
          },
          {
            "العنصر": "التنزيل",
            "الرابط": "[voquill.com/download](https://voquill.com/download/)"
          },
          {
            "العنصر": "GitHub Releases",
            "الرابط": "[desktop-v0.0.663](https://github.com/voquill/voquill/releases/tag/desktop-v0.0.663)"
          },
          {
            "العنصر": "App Store (iPhone)",
            "الرابط": "[Voquill](https://apps.apple.com/us/app/voquill-ai-voice-keyboard/id6759206881)"
          },
          {
            "العنصر": "Google Play",
            "الرابط": "[Voquill](https://play.google.com/store/apps/details?id=com.voquill.mobile&hl=ar)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[github.com/voquill/voquill](https://github.com/voquill/voquill)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "الرابط": "[voquill.com/privacy](https://voquill.com/privacy/)"
          },
          {
            "العنصر": "الترخيص",
            "الرابط": "[AGPLv3](https://github.com/voquill/voquill/blob/main/LICENCE)"
          }
        ],
        "note": "خطة Personal مجانية. تعرض الشركة خطة Pro بسعر 8 دولارات شهريًا عند الدفع السنوي (96 دولارًا في السنة) وخطة Enterprise حسب الطلب. تم التحقق في 25 ديسمبر 2026."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Voquill",
        "content": "**حدّد أولًا الجهاز الذي يهمك، فالنسخ المحلي ميزة في نسخة الحاسوب.**",
        "items": [
          "ما لا تبرزه صفحة الإملاء: [شيفرة الهاتف](https://github.com/voquill/voquill/blob/main/mobile/lib/model/api_key_model.dart) تقدّم وضعي Cloud (الافتراضي) وAPI دون وضع على الجهاز.",
          "قيد معروف: يبدأ النسخ المحلي بنموذج [Whisper tiny](https://github.com/voquill/voquill/blob/main/apps/desktop/src/types/ai.types.ts)، ويصف [بلاغ مستخدم](https://github.com/voquill/voquill/issues/500) مفتوح منذ أكتوبر 2026 ضياع نص بعد توقف في الكلام.",
          "تنبيه: تذكر [سياسة الخصوصية](https://voquill.com/privacy/) استخدام Mixpanel ولا تبيّن كيفية إيقافه خارج خطة المؤسسات.",
          "البدائل: [Handy](/ar/power-local-llm/handy-review) أو [OpenWhispr](/ar/power-local-llm/openwhispr-review) أو [Amical](/ar/power-local-llm/amical-review).",
          "ما تضيفه هذه الصفحة: الفرق بين الحاسوب وiPhone والسعر ومسار البيانات."
        ],
        "note": "قُرئت المصادر في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum تطبيق Voquill ولم تختبره."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "لمحة سريعة",
        "columns": [
          "الخاصية",
          "Voquill"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "Voquill": "0.0.663 (الحاسوب)، 7 ديسمبر 2026"
          },
          {
            "الخاصية": "آخر تحديث",
            "Voquill": "7 ديسمبر 2026"
          },
          {
            "الخاصية": "الترخيص",
            "Voquill": "AGPLv3، وشيفرة enterprise منفصلة"
          },
          {
            "الخاصية": "المنصة",
            "Voquill": "macOS وWindows وLinux وiPhone وAndroid"
          },
          {
            "الخاصية": "مكان التشغيل",
            "Voquill": "الحاسوب: محلي أو سحابة أو API؛ الهاتف: سحابة أو API"
          },
          {
            "الخاصية": "التشغيل على المعالج فقط",
            "Voquill": "نعم على الحاسوب؛ ومعالج الرسوم اختياري"
          },
          {
            "الخاصية": "خادم API محلي",
            "Voquill": "لا يوجد موثّق"
          },
          {
            "الخاصية": "السعر",
            "Voquill": "مجاني؛ وPro بـ8 دولارات شهريًا سنويًا"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "ما الذي يفعله Voquill",
        "content": [
          "**بعد اختصار لوحة المفاتيح يستمع Voquill ويكتب النص في التطبيق الذي تستخدمه.** وتزيل معالجة اختيارية بالذكاء الاصطناعي الحشو والبدايات المتعثرة.",
          "قاموس شخصي يحفظ الأسماء وقواعد الاستبدال، وأنماط الكتابة تحدد النبرة. ويبقى السجل مع الصوت على الحاسوب.",
          "يمكن لنسخة الحاسوب تشغيل Whisper محليًا مع معالج رسوم اختياري أو إرسال الصوت إلى مزوّد تختاره، ويمكن لتنقيح النص استخدام خادم Ollama محلي.",
          "تعرض Voquill, Inc. الآن في صفحتها الرئيسية نظامًا لمختبرات علم الأمراض، ولتطبيق الإملاء صفحة خاصة."
        ]
      },
      "details": {
        "id": "details",
        "title": "أين يذهب صوتك",
        "content": [
          "**وفق سياسة الخصوصية يبقى الصوت على الجهاز في الوضع المحلي، ويُرسل في وضع السحابة إلى خوادم Voquill وGroq.** لم تفحص PromptQuorum حركة الشبكة."
        ],
        "columns": [
          "الوضع",
          "ما يحدث (الشركة)"
        ],
        "rows": [
          {
            "الوضع": "محلي (الحاسوب)",
            "ما يحدث (الشركة)": "يُعالَج الصوت على الجهاز ولا يغادره"
          },
          {
            "الوضع": "السحابة",
            "ما يحدث (الشركة)": "يذهب الصوت إلى Voquill وGroq ثم يُحذف"
          },
          {
            "الوضع": "مفتاح API",
            "ما يحدث (الشركة)": "يذهب الصوت من جهازك إلى المزوّد المحدد"
          },
          {
            "الوضع": "المؤسسات",
            "ما يحدث (الشركة)": "يمر عبر خادم المؤسسة نفسها"
          },
          {
            "الوضع": "سجل النصوص",
            "ما يحدث (الشركة)": "محفوظ على الجهاز مع ملفات الصوت"
          },
          {
            "الوضع": "التحليلات",
            "ما يحدث (الشركة)": "Mixpanel؛ ومعطّلة للمؤسسات"
          }
        ],
        "items": [
          "تقول الشركة إن وضع التصفح الخفي يمنع حفظ النصوص.",
          "يلزم حساب لوضع السحابة، لا للوضع المحلي أو مفتاح API.",
          "تخضع الشروط لقانون ولاية يوتا. راجع قواعد التسجيل والبيانات السرية؛ وهذه ليست استشارة قانونية."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Voquill مقارنةً بالبدائل",
        "content": [
          "تطبيقات الإملاء هذه مدرجة أيضًا في الدليل، ونوع السعر بحسب مدخل كل منها."
        ],
        "columns": [
          "التطبيق",
          "اختره عندما",
          "السعر"
        ],
        "rows": [
          {
            "التطبيق": "Voquill",
            "اختره عندما": "تريد تطبيق حاسوب مفتوحًا مع لوحة مفاتيح للهاتف",
            "السعر": "مجاني مع خطط مدفوعة"
          },
          {
            "التطبيق": "[Handy](/ar/power-local-llm/handy-review)",
            "اختره عندما": "تريد أداة MIT مجانية تتعرّف على الكلام على الجهاز",
            "السعر": "مجاني"
          },
          {
            "التطبيق": "[OpenWhispr](/ar/power-local-llm/openwhispr-review)",
            "اختره عندما": "تريد نماذج محلية على iPhone أيضًا",
            "السعر": "مجاني مع خطط مدفوعة"
          },
          {
            "التطبيق": "[Amical](/ar/power-local-llm/amical-review)",
            "اختره عندما": "تريد إملاءً محليًا على Mac أو Windows مع سحابة اختيارية",
            "السعر": "مجاني مع خطط مدفوعة"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Voquill مجاني؟",
            "a": "تعرض الشركة خطة Personal مجانية تشمل الوضع المحلي ومفاتيحك الخاصة. وتضيف Pro النسخ السحابي وهي مدفوعة، ويحاسبك المزوّدون المتصلون بمفتاح مباشرة."
          },
          {
            "q": "أي خطة أحتاج للعمل دون إنترنت؟",
            "a": "تذكر خطة Personal المجانية وضعًا دون اتصال على الحاسوب. ولا يوجد في شيفرة تطبيقات الهاتف وضع على الجهاز."
          },
          {
            "q": "هل يعمل على Linux؟",
            "a": "نعم، يتضمن أحدث إصدار ملفات AppImage وDEB وRPM. لم تختبرها PromptQuorum."
          },
          {
            "q": "من يطوّر Voquill؟",
            "a": "شركة Voquill, Inc.؛ ويذكر موقعها دعم Y Combinator وتخضع شروطها لقانون ولاية يوتا."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم النهائي",
        "content": [
          "ميزة Voquill تطبيق حاسوب مفتوح المصدر بوضع محلي وحرية اختيار المزوّد ودعم ثلاثة أنظمة.",
          "في المقابل تعتمد لوحة مفاتيح الهاتف على السحابة أو مفتاح، ونموذج النسخ المحلي الافتراضي هو الأصغر، والتحليلات جزء من الخدمة. لم تختبر PromptQuorum الدقة.",
          "للإملاء السري استخدم نسخة الحاسوب بالوضع المحلي واختر نموذجًا أكبر إن ضعفت النتائج."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[صفحة الإملاء في Voquill: الميزات والأسعار](https://voquill.com/dictation/)",
          "[سياسة الخصوصية](https://voquill.com/privacy/)",
          "[شروط الخدمة](https://voquill.com/terms/)",
          "[صفحة التنزيل](https://voquill.com/download/)",
          "[ملف README على GitHub](https://github.com/voquill/voquill)",
          "[ملف الترخيص](https://github.com/voquill/voquill/blob/main/LICENCE)",
          "[شيفرة الهاتف: أوضاع الذكاء الاصطناعي](https://github.com/voquill/voquill/blob/main/mobile/lib/model/api_key_model.dart)",
          "[شيفرة الحاسوب: حجم النموذج الافتراضي](https://github.com/voquill/voquill/blob/main/apps/desktop/src/types/ai.types.ts)",
          "[إصدار الحاسوب 0.0.663](https://github.com/voquill/voquill/releases/tag/desktop-v0.0.663)",
          "[البلاغ 500: ضياع النص](https://github.com/voquill/voquill/issues/500)",
          "[صفحة App Store](https://apps.apple.com/us/app/voquill-ai-voice-keyboard/id6759206881)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مقارنة أدوات الصوت المحلية](/ar/power-local-llm/local-llm-voice-audio-compared)",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory)"
        ]
      }
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    theme: 'Voice, Speech & Multimodal',
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    title: "Voquill 리뷰: iPhone 키보드는 로컬 모드가 없습니다",
    seoTitle: "Voquill 리뷰: iPhone 키보드는 로컬 모드가 없습니다",
    intro: "Voquill은 말한 내용을 다른 앱에 입력하는 오픈소스 음성 입력 앱입니다. 어떤 버전이 내 하드웨어에서 실행되는지, 데이터와 분석에 대한 개발사 설명, 가격, 대안을 정리합니다.",
    metaDescription: "Voquill 리뷰: 데스크톱에서는 Whisper를 로컬로 실행하는 오픈소스 받아쓰기. iPhone 앱은 클라우드나 API 키만 지원합니다. 가격, 데이터, 제한점을 정리했습니다.",
    twitterDescription: "Voquill 리뷰: 데스크톱은 로컬 받아쓰기, iPhone은 클라우드 또는 API 키. 공개 자료를 확인했으며 직접 테스트하지 않았습니다.",
    audience: "오픈소스 음성 입력을 원하고, 어떤 플랫폼에서 음성이 실제로 기기에 남는지 알아야 하는 분들을 위한 글입니다.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Voquill 리뷰",
    targetKeywords: [
      "Voquill 리뷰",
      "Voquill",
      "오픈소스 받아쓰기",
      "로컬 음성 입력",
      "Wispr Flow 오픈소스 대안"
    ],
    current_models_mentioned: [
      "Whisper"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Voquill은 내 컴퓨터에서 Whisper로 받아쓸 수 있는 macOS, Windows, Linux용 AGPL 라이선스 음성 입력 앱입니다.** iPhone 키보드는 다릅니다. 소스 코드에는 클라우드와 API 키 방식만 있습니다. 개발사 페이지와 저장소를 근거로 하며 직접 사용해 보지 않았습니다.",
    quickAnswerTop: {
      "ko": {
        "question": "Voquill은 모든 기기에서 오프라인으로 받아씁니까?",
        "answer": "아닙니다. 데스크톱 앱에는 로컬 모드가 있지만, 모바일 코드에는 기본값인 Cloud와 API 키 모드만 있습니다.",
        "bullets": [
          "무료 Personal 요금제는 로컬 모드와 본인 API 키를 지원합니다.",
          "개발사에 따르면 Pro는 연간 결제 시 월 8달러입니다.",
          "로컬 받아쓰기의 기본 모델은 Whisper tiny입니다."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    toc: [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Voquill 받기",
        "anchor": "get-it"
      },
      {
        "label": "Voquill 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "Voquill의 기능",
        "anchor": "what-is"
      },
      {
        "label": "음성은 어디로 갑니까",
        "anchor": "details"
      },
      {
        "label": "Voquill와 대안 비교",
        "anchor": "vs-alternatives"
      },
      {
        "label": "자주 묻는 질문",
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
    sections: {
      "tldr": {
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Voquill은 말을 다른 앱의 글자로 바꾸며, 데스크톱에서는 로컬 Whisper나 클라우드·API 제공업체를 씁니다."
          },
          {
            "type": "plain-terms",
            "text": "단축키를 누르고 말하면 커서 위치에 글이 입력됩니다. 선택형 AI 단계가 군말을 지웁니다."
          }
        ],
        "items": [
          "AGPLv3 오픈소스이며 enterprise 폴더는 별도 라이선스입니다.",
          "데스크톱 버전은 macOS, Windows, Linux를 지원합니다.",
          "iPhone과 Android 앱은 클라우드나 본인 API 키를 씁니다.",
          "데스크톱 0.0.663 버전은 2026년 12월 7일자입니다.",
          "개인정보 처리방침은 Mixpanel 분석 사용을 밝힙니다.",
          "회사 첫 화면은 이제 병리 검사실용 소프트웨어를 중심으로 합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Voquill 받기",
        "content": [
          "**다운로드 페이지나 GitHub Releases에서 데스크톱 앱을 설치합니다.** DMG, PKG, EXE, MSI, AppImage, DEB, RPM 파일이 있습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[voquill.com](https://voquill.com/ko/dictation/)"
          },
          {
            "항목": "다운로드",
            "링크": "[voquill.com/download](https://voquill.com/ko/download/)"
          },
          {
            "항목": "GitHub Releases",
            "링크": "[desktop-v0.0.663](https://github.com/voquill/voquill/releases/tag/desktop-v0.0.663)"
          },
          {
            "항목": "App Store (iPhone)",
            "링크": "[Voquill](https://apps.apple.com/kr/app/voquill-ai-voice-keyboard/id6759206881)"
          },
          {
            "항목": "Google Play",
            "링크": "[Voquill](https://play.google.com/store/apps/details?id=com.voquill.mobile&hl=ko)"
          },
          {
            "항목": "소스 코드",
            "링크": "[github.com/voquill/voquill](https://github.com/voquill/voquill)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[voquill.com/privacy](https://voquill.com/privacy/)"
          },
          {
            "항목": "라이선스",
            "링크": "[AGPLv3](https://github.com/voquill/voquill/blob/main/LICENCE)"
          }
        ],
        "note": "Personal 요금제는 무료입니다. 개발사는 Pro를 연간 결제 월 8달러(연 96달러), Enterprise는 별도 견적으로 안내합니다. 2026년 12월 25일 확인. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Voquill 설치 전에",
        "content": "**어떤 기기가 중요한지 먼저 정하십시오. 로컬 받아쓰기는 데스크톱 기능입니다.**",
        "items": [
          "받아쓰기 페이지에서 강조하지 않는 점: [모바일 코드](https://github.com/voquill/voquill/blob/main/mobile/lib/model/api_key_model.dart)는 Cloud(기본)와 API만 제공하며 기기 내 모드가 없습니다.",
          "알려진 제한: 로컬 받아쓰기는 [Whisper tiny 모델](https://github.com/voquill/voquill/blob/main/apps/desktop/src/types/ai.types.ts)로 시작하며, 2026년 10월의 [사용자 보고](https://github.com/voquill/voquill/issues/500)는 잠시 멈춘 뒤 글이 빠진다고 설명합니다.",
          "주의: [개인정보 처리방침](https://voquill.com/privacy/)은 Mixpanel 사용을 밝히며 기업용 외의 거부 방법은 안내하지 않습니다.",
          "대안: [Handy](/ko/power-local-llm/handy-review), [OpenWhispr](/ko/power-local-llm/openwhispr-review), [Amical](/ko/power-local-llm/amical-review).",
          "이 페이지가 더하는 것: 데스크톱과 iPhone의 차이, 가격, 데이터 흐름."
        ],
        "note": "2026년 12월 25일에 확인했습니다. PromptQuorum은 Voquill을 설치하거나 테스트하지 않았습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "속성",
          "Voquill"
        ],
        "rows": [
          {
            "속성": "버전",
            "Voquill": "0.0.663(데스크톱), 2026년 12월 7일"
          },
          {
            "속성": "마지막 업데이트",
            "Voquill": "2026년 12월 7일"
          },
          {
            "속성": "라이선스",
            "Voquill": "AGPLv3, enterprise 코드는 별도"
          },
          {
            "속성": "플랫폼",
            "Voquill": "macOS, Windows, Linux, iPhone, Android"
          },
          {
            "속성": "실행 위치",
            "Voquill": "데스크톱: 로컬·클라우드·API, 모바일: 클라우드·API"
          },
          {
            "속성": "CPU 전용 사용",
            "Voquill": "데스크톱에서 가능, GPU는 선택"
          },
          {
            "속성": "로컬 API 서버",
            "Voquill": "문서에 없음"
          },
          {
            "속성": "가격",
            "Voquill": "무료, Pro는 연간 결제 월 8달러"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Voquill의 기능",
        "content": [
          "**Voquill은 단축키를 누르면 듣기 시작해 사용 중인 앱에 글을 입력합니다.** 선택형 AI 정리가 군말과 말실수를 지웁니다.",
          "개인 사전에 고유명사와 바꿈 규칙을 저장하고 문체를 고를 수 있습니다. 음성을 포함한 기록은 컴퓨터에 남습니다.",
          "한국 사용자는 공식 사이트의 [한국어 받아쓰기 페이지](https://voquill.com/ko/dictation/)를 볼 수 있습니다. 데스크톱 앱은 Whisper를 로컬에서 실행하며(GPU 선택), 글 정리에 로컬 Ollama 서버도 쓸 수 있습니다.",
          "Voquill, Inc.는 현재 첫 화면에서 병리 검사실 시스템을 소개하며, 받아쓰기 앱은 별도 페이지에 있습니다."
        ]
      },
      "details": {
        "id": "details",
        "title": "음성은 어디로 갑니까",
        "content": [
          "**개인정보 처리방침에 따르면 로컬 모드의 음성은 기기에 남고, 클라우드 모드에서는 Voquill 서버와 Groq로 전송됩니다.** PromptQuorum은 트래픽을 조사하지 않았습니다."
        ],
        "columns": [
          "모드",
          "처리 방식(개발사)"
        ],
        "rows": [
          {
            "모드": "로컬(데스크톱)",
            "처리 방식(개발사)": "음성을 기기에서 처리하며 외부로 나가지 않음"
          },
          {
            "모드": "클라우드",
            "처리 방식(개발사)": "Voquill과 Groq로 전송한 뒤 폐기"
          },
          {
            "모드": "API 키",
            "처리 방식(개발사)": "기기에서 설정한 제공업체로 직접 전송"
          },
          {
            "모드": "기업용",
            "처리 방식(개발사)": "조직의 자체 서버를 경유"
          },
          {
            "모드": "받아쓰기 기록",
            "처리 방식(개발사)": "음성 파일까지 기기에 저장"
          },
          {
            "모드": "분석",
            "처리 방식(개발사)": "Mixpanel, 기업용에서는 비활성화"
          }
        ],
        "items": [
          "개발사에 따르면 시크릿 모드에서는 받아쓴 내용을 저장하지 않습니다.",
          "클라우드 모드에는 계정이 필요하고 로컬이나 API 키 모드에는 필요 없습니다.",
          "약관의 준거법은 유타주 법입니다. 녹음과 기밀 정보 규정을 확인하십시오. 법률 자문이 아닙니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Voquill와 대안 비교",
        "content": [
          "디렉터리에 있는 받아쓰기 앱입니다. 가격 유형은 각 항목을 따릅니다."
        ],
        "columns": [
          "앱",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "앱": "Voquill",
            "이럴 때 선택": "데스크톱 오픈소스 앱과 휴대폰 키보드를 원할 때",
            "가격": "부분 유료"
          },
          {
            "앱": "[Handy](/ko/power-local-llm/handy-review)",
            "이럴 때 선택": "기기에서 인식하는 무료 MIT 도구를 원할 때",
            "가격": "무료"
          },
          {
            "앱": "[OpenWhispr](/ko/power-local-llm/openwhispr-review)",
            "이럴 때 선택": "iPhone에서도 로컬 모델을 원할 때",
            "가격": "부분 유료"
          },
          {
            "앱": "[Amical](/ko/power-local-llm/amical-review)",
            "이럴 때 선택": "Mac·Windows에서 로컬 입력, 클라우드는 선택으로 원할 때",
            "가격": "부분 유료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Voquill은 무료입니까?",
            "a": "개발사는 로컬 모드와 본인 API 키를 쓰는 무료 Personal 요금제를 안내합니다. Pro는 클라우드 받아쓰기를 더하는 유료 요금제이며, 키로 연결한 제공업체는 직접 요금을 청구합니다."
          },
          {
            "q": "오프라인 사용에는 어떤 요금제가 필요합니까?",
            "a": "무료 Personal 요금제에 데스크톱 오프라인 모드가 있습니다. 모바일 앱 코드에는 기기 내 모드가 없습니다."
          },
          {
            "q": "Linux에서 작동합니까?",
            "a": "예. 최신 데스크톱 버전에 AppImage, DEB, RPM이 있습니다. PromptQuorum은 시험하지 않았습니다."
          },
          {
            "q": "누가 만듭니까?",
            "a": "Voquill, Inc.입니다. 웹사이트는 Y Combinator의 지원을 밝히며 약관은 유타주 법을 따릅니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "Voquill의 장점은 로컬 모드를 갖춘 오픈소스 데스크톱 앱, 제공업체 선택, 세 가지 운영체제 지원입니다.",
          "반면 휴대폰 키보드는 클라우드나 API 키가 필요하고, 로컬 기본 모델은 가장 작으며, 분석이 서비스에 포함됩니다. 정확도는 PromptQuorum이 확인하지 않았습니다.",
          "기밀 받아쓰기는 데스크톱 로컬 모드를 쓰고 결과가 부족하면 더 큰 모델을 고르십시오."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Voquill 받아쓰기 페이지: 기능과 가격](https://voquill.com/ko/dictation/)",
          "[개인정보 처리방침](https://voquill.com/privacy/)",
          "[서비스 약관](https://voquill.com/terms/)",
          "[다운로드 페이지](https://voquill.com/ko/download/)",
          "[GitHub README](https://github.com/voquill/voquill)",
          "[라이선스 파일](https://github.com/voquill/voquill/blob/main/LICENCE)",
          "[모바일 코드: AI 모드](https://github.com/voquill/voquill/blob/main/mobile/lib/model/api_key_model.dart)",
          "[데스크톱 코드: 기본 모델 크기](https://github.com/voquill/voquill/blob/main/apps/desktop/src/types/ai.types.ts)",
          "[데스크톱 0.0.663 릴리스](https://github.com/voquill/voquill/releases/tag/desktop-v0.0.663)",
          "[Issue 500: 글 누락 사용자 보고](https://github.com/voquill/voquill/issues/500)",
          "[App Store 페이지](https://apps.apple.com/kr/app/voquill-ai-voice-keyboard/id6759206881)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 음성·오디오 AI 비교](/ko/power-local-llm/local-llm-voice-audio-compared)",
          "[로컬 AI 앱 디렉터리](/ko/directory)"
        ]
      }
    },
  },
}
