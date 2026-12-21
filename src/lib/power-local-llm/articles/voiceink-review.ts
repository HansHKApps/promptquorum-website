// VoiceInk Review: open-source dictation for Mac with local speech models, plus a separate iPhone app
// Slug: voiceink-review
// Facts read 2026-12-21 from the GitHub repository (README, LICENSE, API, releases), tryvoiceink.com (home, pricing, FAQ, terms, privacy, iOS page) and the App Store lookup (v1.43). Not hands-on tested, no network capture.
// Stale-project warning is OFF (repository push 2026-12-21, release v2.30 on 2026-12-08).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Overview & Reference",
    "heroImage": "/images/voiceink-review-hero-en.webp",
    "title": "VoiceInk Review: Dictation for Mac With Local Models",
    "seoTitle": "VoiceInk Review: Mac Dictation, GPL-3.0, One-Time Price",
    "intro": "VoiceInk is a native Mac dictation app that turns speech into text at your cursor in any app, using speech models that run on the Mac. Its source code is GPL-3.0, and the signed app is a one-time purchase. This review covers features, prices, privacy limits and alternatives.",
    "metaDescription": "VoiceInk is a Mac dictation app with local speech models (Whisper, Parakeet). GPL-3.0 source, one-time price from $25, optional cloud providers. Sources checked.",
    "twitterDescription": "VoiceInk review: open-source Mac dictation with local speech models, one-time price, separate iPhone app. Sources checked, not hands-on tested.",
    "audience": "Mac users who want to dictate into any app with speech models on the machine, and who want to know what the one-time price covers and which options go online.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "voiceink review",
    "targetKeywords": [
      "voiceink review",
      "mac dictation app",
      "open source dictation mac",
      "local speech to text mac",
      "superwhisper alternative"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**VoiceInk is a native macOS dictation app that transcribes your voice with local speech models and pastes the text at your cursor.** The source is on GitHub under GPL-3.0; the signed app with updates is a one-time purchase. A separate iPhone and iPad app exists. This review is based on the repository, the website and the store listing, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does VoiceInk send my audio to the cloud?",
        "answer": "With a local speech model, audio is transcribed on the Mac. Cloud transcription and AI enhancement are optional and only run if you add a provider key and select it.",
        "bullets": [
          "Needs macOS 15 or later; local models work best on Apple Silicon.",
          "One-time price from $25 for one Mac, with a 7-day free trial.",
          "The iPhone and iPad app is separate; a Mac licence covers Macs only."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get VoiceInk",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-voiceink"
      },
      {
        "label": "Mac App and iOS App",
        "anchor": "mac-and-ios"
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
            "text": "VoiceInk is a Mac app that dictates text into any app using local speech models."
          },
          {
            "type": "plain-terms",
            "text": "You hold a shortcut, speak, and the text appears where your cursor is. Optional AI steps can clean up or rewrite the text."
          }
        ],
        "items": [
          "Local models include Whisper, Parakeet and SenseVoice; cloud providers are optional.",
          "Source code is GPL-3.0; the compiled app is sold under a commercial licence.",
          "Latest release read: v2.30, published on 8 December 2026.",
          "Price: $25 (1 Mac), $39 (2 Macs), $49 (3 Macs), $159 (10 Macs), one time.",
          "Requires macOS 15 or later; Intel Macs are advised to use cloud transcription."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get VoiceInk",
        "content": [
          "**Download the app from the website for a 7-day free trial, install it with Homebrew, or build it from the public source.** The iPhone and iPad version is a separate App Store app."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[tryvoiceink.com](https://tryvoiceink.com)"
          },
          {
            "Item": "Mac download (free trial)",
            "Link": "[VoiceInk download](https://tryvoiceink.com)"
          },
          {
            "Item": "Homebrew",
            "Link": "[Homebrew cask](https://formulae.brew.sh/cask/voiceink)"
          },
          {
            "Item": "iPhone and iPad",
            "Link": "[App Store](https://apps.apple.com/us/app/voiceink-ai-dictation/id6751431158)"
          },
          {
            "Item": "Source code",
            "Link": "[VoiceInk on GitHub](https://github.com/Beingpax/VoiceInk)"
          },
          {
            "Item": "Release notes",
            "Link": "[VoiceInk releases](https://github.com/Beingpax/VoiceInk/releases)"
          },
          {
            "Item": "Plans and prices",
            "Link": "[tryvoiceink.com/#pricing](https://tryvoiceink.com/#pricing)"
          }
        ],
        "note": "Minimum is macOS 15. The website advises cloud transcription on Intel Macs and says the Apple Speech engine needs macOS 26 or later. Model download sizes depend on the model you pick."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "VoiceInk"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "VoiceInk": "2.30 (Mac); 1.43 (iOS)"
          },
          {
            "Attribute": "Last updated",
            "VoiceInk": "21 December 2026 (repository)"
          },
          {
            "Attribute": "Licence",
            "VoiceInk": "GPL-3.0 source; compiled app commercial"
          },
          {
            "Attribute": "Platform",
            "VoiceInk": "macOS 15+; iPhone, iPad separately"
          },
          {
            "Attribute": "Processing",
            "VoiceInk": "Local models; cloud optional"
          },
          {
            "Attribute": "Price",
            "VoiceInk": "$25–$49 once; $159 for 10 Macs"
          },
          {
            "Attribute": "Maker",
            "VoiceInk": "Pax (indie developer)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-voiceink",
        "title": "What VoiceInk Does",
        "content": [
          "**VoiceInk records while you hold a shortcut, transcribes the speech and pastes the text into the app you are using.** It works in editors, browsers, terminals and chat boxes.",
          "Modes apply different settings per app or website. A personal dictionary and text replacements keep names and phrases spelled the way you want.",
          "Optional AI enhancement can remove filler words, reformat text or rewrite a selection. It can use a cloud provider you set up or a local option."
        ]
      },
      "details": {
        "id": "mac-and-ios",
        "title": "Mac App and iOS App",
        "content": [
          "**The Mac app and the iPhone app are two separate products with separate pricing.** The Mac licence does not cover iPhone or iPad."
        ],
        "columns": [
          "Item",
          "Mac app",
          "iPhone and iPad app"
        ],
        "rows": [
          {
            "Item": "Platform",
            "Mac app": "macOS 15 or later",
            "iPhone and iPad app": "iOS and iPadOS 17 or later"
          },
          {
            "Item": "Price",
            "Mac app": "$25–$49 once",
            "iPhone and iPad app": "Free during beta, one-time purchase later"
          },
          {
            "Item": "Speech models",
            "Mac app": "Local or cloud",
            "iPhone and iPad app": "On-device or optional cloud"
          },
          {
            "Item": "Version read",
            "Mac app": "2.30",
            "iPhone and iPad app": "1.43 (App Store)"
          },
          {
            "Item": "Distribution",
            "Mac app": "Website, Homebrew, source",
            "iPhone and iPad app": "App Store"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**Local transcription keeps audio on the Mac; every cloud option sends data to the provider you choose.** PromptQuorum did not inspect the traffic."
        ],
        "items": [
          "The privacy policy says transcriptions, enhanced text and optional audio recordings are stored on the device.",
          "Cloud transcription sends your audio to the selected provider; AI enhancement sends the transcript text.",
          "Clipboard or window content is only sent if you enable those context features.",
          "API keys are stored in the device Keychain and are not sent to VoiceInk servers, according to the policy."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "VoiceInk vs. Alternatives",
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
            "Tool": "VoiceInk",
            "Pick it when": "You want Mac dictation with open source code",
            "Price": "$25–$49 once"
          },
          {
            "Tool": "[Handy](/power-local-llm/handy-review)",
            "Pick it when": "You want free desktop dictation into any app",
            "Price": "Free"
          },
          {
            "Tool": "[FluidVoice](/power-local-llm/fluidvoice-review)",
            "Pick it when": "You want another Mac dictation app with local models",
            "Price": "See review"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "How much does VoiceInk cost?",
            "a": "The Mac app is a one-time purchase: $25 for 1 Mac, $39 for 2, $49 for 3 and $159 for 10, with a 7-day trial and a 14-day refund window."
          },
          {
            "q": "Is VoiceInk open source?",
            "a": "The source code is GPL-3.0 on GitHub and can be built for free. The signed app with automatic updates and support is sold under a commercial licence."
          },
          {
            "q": "Does VoiceInk work offline?",
            "a": "Yes, once you download a local model such as Whisper or Parakeet, with AI enhancement off or set to a local option."
          },
          {
            "q": "Is there an iPhone app?",
            "a": "Yes, a separate App Store app for iOS and iPadOS 17 or later. A Mac licence does not cover it."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "VoiceInk suits Mac users who want dictation with local models, readable source code and a one-time price.",
          "The reservations: it needs macOS 15, Intel Macs are advised to use cloud models, the iPhone app is bought separately and the website names no company country."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/Beingpax/VoiceInk) — README, licence and API.",
          "[Releases](https://github.com/Beingpax/VoiceInk/releases) — version v2.30.",
          "[App Store](https://apps.apple.com/us/app/voiceink-ai-dictation/id6751431158) — version 1.43.",
          "[tryvoiceink.com](https://tryvoiceink.com) — pricing, FAQ and iOS page.",
          "[Terms](https://tryvoiceink.com/terms) — licence terms.",
          "[Privacy policy](https://tryvoiceink.com/privacy) — data handling."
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
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Overview & Reference",
    "heroImage": "/images/voiceink-review-hero-de.webp",
    "title": "VoiceInk Test: Diktat für den Mac mit lokalen Modellen",
    "seoTitle": "VoiceInk Test: Mac-Diktat, GPL-3.0, Einmalpreis",
    "intro": "VoiceInk ist eine native Mac-Diktier-App, die Sprache mit Modellen auf dem Mac in Text an der Cursorposition jeder App umwandelt. Der Quellcode steht unter GPL-3.0, die signierte App ist ein Einmalkauf. Der Test behandelt Funktionen, Preise, Datenschutzgrenzen und Alternativen.",
    "metaDescription": "VoiceInk ist eine Mac-Diktier-App mit lokalen Sprachmodellen (Whisper, Parakeet). GPL-3.0-Quellcode, Einmalpreis ab 25 $, optionale Cloud-Anbieter. Quellen geprüft.",
    "twitterDescription": "VoiceInk im Test: Open-Source-Diktat für den Mac mit lokalen Sprachmodellen, Einmalpreis, eigene iPhone-App. Quellen geprüft, nicht praktisch getestet.",
    "audience": "Mac-Nutzer, die mit Sprachmodellen auf dem Rechner in jede App diktieren möchten und wissen wollen, was der Einmalpreis abdeckt und welche Optionen online gehen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "voiceink review",
    "targetKeywords": [
      "voiceink test",
      "mac diktier app",
      "open source diktat mac",
      "lokale spracherkennung mac",
      "superwhisper alternative"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**VoiceInk ist eine native macOS-Diktier-App, die Ihre Stimme mit lokalen Sprachmodellen transkribiert und den Text an der Cursorposition einfügt.** Der Quellcode liegt unter GPL-3.0 auf GitHub; die signierte App mit Updates ist ein Einmalkauf. Eine eigene iPhone- und iPad-App gibt es auch. Der Test beruht auf Repository, Website und Store-Eintrag, nicht auf praktischem Testen.",
    "quickAnswerTop": {
      "de": {
        "question": "Sendet VoiceInk meine Audiodaten in die Cloud?",
        "answer": "Mit einem lokalen Sprachmodell wird das Audio auf dem Mac transkribiert. Cloud-Transkription und KI-Aufbereitung sind optional und laufen nur, wenn Sie einen Anbieter-Schlüssel hinterlegen und auswählen.",
        "bullets": [
          "Erfordert macOS 15 oder neuer; lokale Modelle laufen am besten auf Apple Silicon.",
          "Einmalpreis ab 25 $ für einen Mac, mit 7 Tagen Probezeit.",
          "Die iPhone- und iPad-App ist separat; die Mac-Lizenz gilt nur für Macs."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "VoiceInk holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-voiceink"
      },
      {
        "label": "Mac-App und iOS-App",
        "anchor": "mac-and-ios"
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
            "text": "VoiceInk ist eine Mac-App, die mit lokalen Sprachmodellen in jede App diktiert."
          },
          {
            "type": "plain-terms",
            "text": "Sie halten ein Tastenkürzel, sprechen, und der Text erscheint an der Cursorposition. Optionale KI-Schritte können den Text glätten oder umschreiben."
          }
        ],
        "items": [
          "Lokale Modelle: Whisper, Parakeet und SenseVoice; Cloud-Anbieter sind optional.",
          "Der Quellcode steht unter GPL-3.0; die kompilierte App wird unter einer kommerziellen Lizenz verkauft.",
          "Gelesene aktuelle Version: v2.30, veröffentlicht am 8. Dezember 2026.",
          "Preis: 25 $ (1 Mac), 39 $ (2 Macs), 49 $ (3 Macs), 159 $ (10 Macs), einmalig.",
          "Erfordert macOS 15 oder neuer; auf Intel-Macs wird Cloud-Transkription empfohlen."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "VoiceInk bekommen",
        "content": [
          "**Laden Sie die App mit 7 Tagen Probezeit von der Website, installieren Sie sie mit Homebrew oder bauen Sie sie aus dem öffentlichen Quellcode.** Die iPhone- und iPad-Version ist eine eigene App im App Store."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[tryvoiceink.com](https://tryvoiceink.com)"
          },
          {
            "Angebot": "Mac-Download (Probezeit)",
            "Link": "[VoiceInk download](https://tryvoiceink.com)"
          },
          {
            "Angebot": "Homebrew",
            "Link": "[Homebrew cask](https://formulae.brew.sh/cask/voiceink)"
          },
          {
            "Angebot": "iPhone und iPad",
            "Link": "[App Store](https://apps.apple.com/us/app/voiceink-ai-dictation/id6751431158)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[VoiceInk on GitHub](https://github.com/Beingpax/VoiceInk)"
          },
          {
            "Angebot": "Versionshinweise",
            "Link": "[VoiceInk releases](https://github.com/Beingpax/VoiceInk/releases)"
          },
          {
            "Angebot": "Pläne und Preise",
            "Link": "[tryvoiceink.com/#pricing](https://tryvoiceink.com/#pricing)"
          }
        ],
        "note": "Mindestens macOS 15. Die Website empfiehlt auf Intel-Macs Cloud-Transkription und nennt macOS 26 oder neuer für die Apple-Spracherkennung. Die Downloadgröße hängt vom gewählten Modell ab."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "VoiceInk"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "VoiceInk": "2.30 (Mac); 1.43 (iOS)"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "VoiceInk": "21. Dezember 2026 (Repository)"
          },
          {
            "Merkmal": "Lizenz",
            "VoiceInk": "GPL-3.0-Quellcode; kompilierte App kommerziell"
          },
          {
            "Merkmal": "Plattform",
            "VoiceInk": "macOS 15+; iPhone, iPad separat"
          },
          {
            "Merkmal": "Verarbeitung",
            "VoiceInk": "Lokale Modelle; Cloud optional"
          },
          {
            "Merkmal": "Preis",
            "VoiceInk": "25–49 $ einmalig; 159 $ für 10 Macs"
          },
          {
            "Merkmal": "Entwickler",
            "VoiceInk": "Pax (Einzelentwickler)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-voiceink",
        "title": "Was VoiceInk kann",
        "content": [
          "**VoiceInk nimmt auf, solange Sie ein Tastenkürzel halten, transkribiert die Sprache und fügt den Text in die aktive App ein.** Das funktioniert in Editoren, Browsern, Terminals und Chatfeldern.",
          "Modi wenden je App oder Website andere Einstellungen an. Ein persönliches Wörterbuch und Textersetzungen halten Namen und Wendungen in der gewünschten Schreibweise.",
          "Optionale KI-Aufbereitung kann Füllwörter entfernen, Text umformatieren oder eine Auswahl umschreiben. Sie nutzt einen selbst eingerichteten Cloud-Anbieter oder eine lokale Option."
        ]
      },
      "details": {
        "id": "mac-and-ios",
        "title": "Mac-App und iOS-App",
        "content": [
          "**Mac-App und iPhone-App sind zwei getrennte Produkte mit eigener Preisgestaltung.** Die Mac-Lizenz gilt nicht für iPhone oder iPad."
        ],
        "columns": [
          "Punkt",
          "Mac-App",
          "iPhone- und iPad-App"
        ],
        "rows": [
          {
            "Punkt": "Plattform",
            "Mac-App": "macOS 15 oder neuer",
            "iPhone- und iPad-App": "iOS und iPadOS 17 oder neuer"
          },
          {
            "Punkt": "Preis",
            "Mac-App": "25–49 $ einmalig",
            "iPhone- und iPad-App": "In der Beta kostenlos, später Einmalkauf"
          },
          {
            "Punkt": "Sprachmodelle",
            "Mac-App": "Lokal oder Cloud",
            "iPhone- und iPad-App": "Auf dem Gerät oder optional Cloud"
          },
          {
            "Punkt": "Gelesene Version",
            "Mac-App": "2.30",
            "iPhone- und iPad-App": "1.43 (App Store)"
          },
          {
            "Punkt": "Vertrieb",
            "Mac-App": "Website, Homebrew, Quellcode",
            "iPhone- und iPad-App": "App Store"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Lokale Transkription hält das Audio auf dem Mac; jede Cloud-Option sendet Daten an den gewählten Anbieter.** PromptQuorum hat den Datenverkehr nicht geprüft."
        ],
        "items": [
          "Laut Datenschutzerklärung werden Transkriptionen, aufbereitete Texte und optionale Audioaufnahmen auf dem Gerät gespeichert.",
          "Cloud-Transkription sendet Ihr Audio an den gewählten Anbieter; die KI-Aufbereitung sendet den Transkripttext.",
          "Inhalte aus Zwischenablage oder Fenster werden nur gesendet, wenn Sie diese Kontextfunktionen aktivieren.",
          "API-Schlüssel liegen laut Erklärung im Schlüsselbund des Geräts und gehen nicht an VoiceInk-Server."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "VoiceInk im Vergleich",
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
            "Tool": "VoiceInk",
            "Wählen, wenn": "Sie Mac-Diktat mit Open-Source-Code möchten",
            "Preis": "25–49 $ einmalig"
          },
          {
            "Tool": "[Handy](/de/power-local-llm/handy-review)",
            "Wählen, wenn": "Sie kostenloses Desktop-Diktat in jede App möchten",
            "Preis": "Kostenlos"
          },
          {
            "Tool": "[FluidVoice](/de/power-local-llm/fluidvoice-review)",
            "Wählen, wenn": "Sie eine weitere Mac-Diktier-App mit lokalen Modellen möchten",
            "Preis": "Siehe Test"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Was kostet VoiceInk?",
            "a": "Die Mac-App ist ein Einmalkauf: 25 $ für 1 Mac, 39 $ für 2, 49 $ für 3 und 159 $ für 10, mit 7 Tagen Probezeit und 14 Tagen Rückgaberecht."
          },
          {
            "q": "Ist VoiceInk Open Source?",
            "a": "Der Quellcode steht unter GPL-3.0 auf GitHub und lässt sich kostenlos bauen. Die signierte App mit automatischen Updates und Support wird unter einer kommerziellen Lizenz verkauft."
          },
          {
            "q": "Funktioniert VoiceInk offline?",
            "a": "Ja, sobald Sie ein lokales Modell wie Whisper oder Parakeet geladen haben und die KI-Aufbereitung aus oder auf eine lokale Option gestellt ist."
          },
          {
            "q": "Gibt es eine iPhone-App?",
            "a": "Ja, eine eigene App im App Store für iOS und iPadOS 17 oder neuer. Die Mac-Lizenz gilt dafür nicht."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "VoiceInk eignet sich für Mac-Nutzer, die Diktat mit lokalen Modellen, lesbarem Quellcode und Einmalpreis wollen.",
          "Die Vorbehalte: Es braucht macOS 15, auf Intel-Macs wird Cloud empfohlen, die iPhone-App wird separat gekauft und die Website nennt kein Firmenland."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/Beingpax/VoiceInk) — README, Lizenz und API.",
          "[Releases](https://github.com/Beingpax/VoiceInk/releases) — Version v2.30.",
          "[App Store](https://apps.apple.com/us/app/voiceink-ai-dictation/id6751431158) — Version 1.43.",
          "[tryvoiceink.com](https://tryvoiceink.com) — Preise, FAQ und iOS-Seite.",
          "[Terms](https://tryvoiceink.com/terms) — Lizenzbedingungen.",
          "[Privacy policy](https://tryvoiceink.com/privacy) — Datenverarbeitung."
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
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Overview & Reference",
    "heroImage": "/images/voiceink-review-hero-es.webp",
    "title": "Reseña de VoiceInk: dictado en Mac con modelos locales",
    "seoTitle": "Reseña de VoiceInk: dictado en Mac, GPL-3.0, pago único",
    "intro": "VoiceInk es una app nativa de dictado para Mac que convierte la voz en texto en el cursor de cualquier app, con modelos de voz que se ejecutan en el Mac. Su código es GPL-3.0 y la app firmada es una compra única. La reseña cubre funciones, precios, límites de privacidad y alternativas.",
    "metaDescription": "VoiceInk es una app de dictado para Mac con modelos de voz locales (Whisper, Parakeet). Código GPL-3.0, pago único desde 25 $, proveedores en la nube opcionales. Fuentes revisadas.",
    "twitterDescription": "Reseña de VoiceInk: dictado de código abierto para Mac con modelos locales, pago único y app de iPhone aparte. Fuentes revisadas, sin prueba práctica.",
    "audience": "Usuarios de Mac que quieren dictar en cualquier app con modelos de voz en el equipo y saber qué cubre el pago único y qué opciones usan internet.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "voiceink review",
    "targetKeywords": [
      "reseña voiceink",
      "app de dictado para mac",
      "dictado código abierto mac",
      "voz a texto local mac",
      "alternativa a superwhisper"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**VoiceInk es una app nativa de dictado para macOS que transcribe tu voz con modelos locales y pega el texto en el cursor.** El código está en GitHub bajo GPL-3.0; la app firmada con actualizaciones es una compra única. Existe además una app aparte para iPhone y iPad. Esta reseña se basa en el repositorio, la web y la ficha de la tienda, no en pruebas prácticas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿VoiceInk envía mi audio a la nube?",
        "answer": "Con un modelo de voz local, el audio se transcribe en el Mac. La transcripción en la nube y la mejora con IA son opcionales y solo funcionan si añades la clave de un proveedor y lo seleccionas.",
        "bullets": [
          "Requiere macOS 15 o posterior; los modelos locales rinden mejor en Apple Silicon.",
          "Pago único desde 25 $ por un Mac, con 7 días de prueba.",
          "La app de iPhone y iPad es aparte; la licencia de Mac solo cubre Macs."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtener VoiceInk",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-voiceink"
      },
      {
        "label": "App de Mac y app de iOS",
        "anchor": "mac-and-ios"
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
            "text": "VoiceInk es una app de Mac que dicta en cualquier app con modelos de voz locales."
          },
          {
            "type": "plain-terms",
            "text": "Mantienes un atajo, hablas y el texto aparece donde está el cursor. Pasos opcionales de IA pueden pulir o reescribir el texto."
          }
        ],
        "items": [
          "Modelos locales: Whisper, Parakeet y SenseVoice; los proveedores en la nube son opcionales.",
          "El código es GPL-3.0; la app compilada se vende con licencia comercial.",
          "Última versión leída: v2.30, publicada el 8 de diciembre de 2026.",
          "Precio: 25 $ (1 Mac), 39 $ (2 Macs), 49 $ (3 Macs), 159 $ (10 Macs), pago único.",
          "Requiere macOS 15 o posterior; en Macs Intel se aconseja la transcripción en la nube."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir VoiceInk",
        "content": [
          "**Descarga la app desde la web con 7 días de prueba, instálala con Homebrew o compílala desde el código público.** La versión de iPhone y iPad es una app aparte en la App Store."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Web",
            "Enlace": "[tryvoiceink.com](https://tryvoiceink.com)"
          },
          {
            "Elemento": "Descarga para Mac (prueba)",
            "Enlace": "[VoiceInk download](https://tryvoiceink.com)"
          },
          {
            "Elemento": "Homebrew",
            "Enlace": "[Homebrew cask](https://formulae.brew.sh/cask/voiceink)"
          },
          {
            "Elemento": "iPhone y iPad",
            "Enlace": "[App Store](https://apps.apple.com/us/app/voiceink-ai-dictation/id6751431158)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[VoiceInk on GitHub](https://github.com/Beingpax/VoiceInk)"
          },
          {
            "Elemento": "Notas de versión",
            "Enlace": "[VoiceInk releases](https://github.com/Beingpax/VoiceInk/releases)"
          },
          {
            "Elemento": "Planes y precios",
            "Enlace": "[tryvoiceink.com/#pricing](https://tryvoiceink.com/#pricing)"
          }
        ],
        "note": "El mínimo es macOS 15. La web aconseja transcripción en la nube en Macs Intel y dice que el motor de voz de Apple requiere macOS 26 o posterior. El tamaño de descarga depende del modelo elegido."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "VoiceInk"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "VoiceInk": "2.30 (Mac); 1.43 (iOS)"
          },
          {
            "Atributo": "Última actualización",
            "VoiceInk": "21 de diciembre de 2026 (repositorio)"
          },
          {
            "Atributo": "Licencia",
            "VoiceInk": "Código GPL-3.0; app compilada comercial"
          },
          {
            "Atributo": "Plataforma",
            "VoiceInk": "macOS 15+; iPhone e iPad aparte"
          },
          {
            "Atributo": "Procesamiento",
            "VoiceInk": "Modelos locales; nube opcional"
          },
          {
            "Atributo": "Precio",
            "VoiceInk": "25–49 $ único; 159 $ por 10 Macs"
          },
          {
            "Atributo": "Autor",
            "VoiceInk": "Pax (desarrollador independiente)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-voiceink",
        "title": "Qué hace VoiceInk",
        "content": [
          "**VoiceInk graba mientras mantienes un atajo, transcribe la voz y pega el texto en la app que usas.** Sirve en editores, navegadores, terminales y cuadros de chat.",
          "Los modos aplican ajustes distintos por app o sitio web. Un diccionario personal y reemplazos de texto mantienen los nombres y frases como quieres.",
          "La mejora con IA opcional puede quitar muletillas, dar formato o reescribir una selección. Usa un proveedor en la nube que configures tú o una opción local."
        ]
      },
      "details": {
        "id": "mac-and-ios",
        "title": "App de Mac y app de iOS",
        "content": [
          "**La app de Mac y la de iPhone son dos productos distintos con precio propio.** La licencia de Mac no cubre iPhone ni iPad."
        ],
        "columns": [
          "Elemento",
          "App de Mac",
          "App de iPhone y iPad"
        ],
        "rows": [
          {
            "Elemento": "Plataforma",
            "App de Mac": "macOS 15 o posterior",
            "App de iPhone y iPad": "iOS y iPadOS 17 o posterior"
          },
          {
            "Elemento": "Precio",
            "App de Mac": "25–49 $ único",
            "App de iPhone y iPad": "Gratis en beta, compra única después"
          },
          {
            "Elemento": "Modelos de voz",
            "App de Mac": "Locales o nube",
            "App de iPhone y iPad": "En el dispositivo o nube opcional"
          },
          {
            "Elemento": "Versión leída",
            "App de Mac": "2.30",
            "App de iPhone y iPad": "1.43 (App Store)"
          },
          {
            "Elemento": "Distribución",
            "App de Mac": "Web, Homebrew, código",
            "App de iPhone y iPad": "App Store"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**La transcripción local mantiene el audio en el Mac; toda opción en la nube envía datos al proveedor que elijas.** PromptQuorum no inspeccionó el tráfico."
        ],
        "items": [
          "La política de privacidad dice que las transcripciones, el texto mejorado y las grabaciones opcionales se guardan en el dispositivo.",
          "La transcripción en la nube envía tu audio al proveedor elegido; la mejora con IA envía el texto transcrito.",
          "El contenido del portapapeles o de la ventana solo se envía si activas esas funciones de contexto.",
          "Las claves de API se guardan en el llavero del dispositivo y no se envían a servidores de VoiceInk, según la política."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "VoiceInk frente a alternativas",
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
            "Herramienta": "VoiceInk",
            "Elígela cuando": "Quieres dictado en Mac con código abierto",
            "Precio": "25–49 $ único"
          },
          {
            "Herramienta": "[Handy](/es/power-local-llm/handy-review)",
            "Elígela cuando": "Quieres dictado de escritorio gratis en cualquier app",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[FluidVoice](/es/power-local-llm/fluidvoice-review)",
            "Elígela cuando": "Quieres otra app de dictado para Mac con modelos locales",
            "Precio": "Ver reseña"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Cuánto cuesta VoiceInk?",
            "a": "La app de Mac es una compra única: 25 $ por 1 Mac, 39 $ por 2, 49 $ por 3 y 159 $ por 10, con 7 días de prueba y 14 días para reembolso."
          },
          {
            "q": "¿VoiceInk es de código abierto?",
            "a": "El código es GPL-3.0 en GitHub y se puede compilar gratis. La app firmada con actualizaciones automáticas y soporte se vende con licencia comercial."
          },
          {
            "q": "¿VoiceInk funciona sin conexión?",
            "a": "Sí, una vez descargado un modelo local como Whisper o Parakeet y con la mejora con IA desactivada o en una opción local."
          },
          {
            "q": "¿Hay app para iPhone?",
            "a": "Sí, una app aparte en la App Store para iOS y iPadOS 17 o posterior. La licencia de Mac no la cubre."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "VoiceInk encaja con usuarios de Mac que quieren dictado con modelos locales, código legible y pago único.",
          "Las reservas: requiere macOS 15, en Macs Intel se aconseja la nube, la app de iPhone se compra aparte y la web no indica el país de la empresa."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/Beingpax/VoiceInk) — README, licencia y API.",
          "[Releases](https://github.com/Beingpax/VoiceInk/releases) — versión v2.30.",
          "[App Store](https://apps.apple.com/us/app/voiceink-ai-dictation/id6751431158) — versión 1.43.",
          "[tryvoiceink.com](https://tryvoiceink.com) — precios, FAQ y página de iOS.",
          "[Terms](https://tryvoiceink.com/terms) — condiciones de licencia.",
          "[Privacy policy](https://tryvoiceink.com/privacy) — tratamiento de datos."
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
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Overview & Reference",
    "heroImage": "/images/voiceink-review-hero-fr.webp",
    "title": "Test de VoiceInk : dictée sur Mac avec modèles locaux",
    "seoTitle": "Test de VoiceInk : dictée Mac, GPL-3.0, prix unique",
    "intro": "VoiceInk est une application de dictée native pour Mac qui transforme la voix en texte au curseur de n’importe quelle appli, avec des modèles vocaux exécutés sur le Mac. Le code source est sous GPL-3.0 et l’appli signée s’achète une fois. Ce test couvre fonctions, prix, limites de confidentialité et alternatives.",
    "metaDescription": "VoiceInk est une appli de dictée Mac avec modèles vocaux locaux (Whisper, Parakeet). Code GPL-3.0, prix unique dès 25 $, fournisseurs cloud optionnels. Sources vérifiées.",
    "twitterDescription": "Test de VoiceInk : dictée open source sur Mac avec modèles locaux, prix unique, appli iPhone distincte. Sources vérifiées, non testé en pratique.",
    "audience": "Utilisateurs de Mac qui veulent dicter dans n’importe quelle appli avec des modèles vocaux sur la machine et savoir ce que couvre le prix unique et quelles options passent par Internet.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "voiceink review",
    "targetKeywords": [
      "test voiceink",
      "appli de dictée mac",
      "dictée open source mac",
      "reconnaissance vocale locale mac",
      "alternative à superwhisper"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**VoiceInk est une appli de dictée native macOS qui transcrit votre voix avec des modèles locaux et colle le texte au curseur.** Le code est sur GitHub sous GPL-3.0 ; l’appli signée avec mises à jour s’achète une fois. Une appli distincte existe pour iPhone et iPad. Ce test repose sur le dépôt, le site et la fiche de la boutique, pas sur un essai pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "VoiceInk envoie-t-il mon audio dans le cloud ?",
        "answer": "Avec un modèle vocal local, l’audio est transcrit sur le Mac. La transcription cloud et l’amélioration par IA sont optionnelles et ne fonctionnent que si vous ajoutez une clé de fournisseur et le sélectionnez.",
        "bullets": [
          "Requiert macOS 15 ou plus ; les modèles locaux fonctionnent mieux sur Apple Silicon.",
          "Prix unique dès 25 $ pour un Mac, avec 7 jours d’essai.",
          "L’appli iPhone et iPad est distincte ; la licence Mac ne couvre que les Mac."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir VoiceInk",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait l’appli",
        "anchor": "what-is-voiceink"
      },
      {
        "label": "Appli Mac et appli iOS",
        "anchor": "mac-and-ios"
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
            "text": "VoiceInk est une appli Mac qui dicte dans n’importe quelle appli avec des modèles vocaux locaux."
          },
          {
            "type": "plain-terms",
            "text": "Vous maintenez un raccourci, vous parlez, et le texte apparaît au curseur. Des étapes d’IA optionnelles peuvent nettoyer ou réécrire le texte."
          }
        ],
        "items": [
          "Modèles locaux : Whisper, Parakeet et SenseVoice ; fournisseurs cloud optionnels.",
          "Le code est sous GPL-3.0 ; l’appli compilée est vendue sous licence commerciale.",
          "Dernière version lue : v2.30, publiée le 8 décembre 2026.",
          "Prix : 25 $ (1 Mac), 39 $ (2 Mac), 49 $ (3 Mac), 159 $ (10 Mac), en une fois.",
          "Requiert macOS 15 ou plus ; sur Mac Intel, la transcription cloud est conseillée."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir VoiceInk",
        "content": [
          "**Téléchargez l’appli sur le site avec 7 jours d’essai, installez-la avec Homebrew ou compilez-la depuis le code public.** La version iPhone et iPad est une appli distincte sur l’App Store."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[tryvoiceink.com](https://tryvoiceink.com)"
          },
          {
            "Élément": "Téléchargement Mac (essai)",
            "Lien": "[VoiceInk download](https://tryvoiceink.com)"
          },
          {
            "Élément": "Homebrew",
            "Lien": "[Homebrew cask](https://formulae.brew.sh/cask/voiceink)"
          },
          {
            "Élément": "iPhone et iPad",
            "Lien": "[App Store](https://apps.apple.com/us/app/voiceink-ai-dictation/id6751431158)"
          },
          {
            "Élément": "Code source",
            "Lien": "[VoiceInk on GitHub](https://github.com/Beingpax/VoiceInk)"
          },
          {
            "Élément": "Notes de version",
            "Lien": "[VoiceInk releases](https://github.com/Beingpax/VoiceInk/releases)"
          },
          {
            "Élément": "Offres et prix",
            "Lien": "[tryvoiceink.com/#pricing](https://tryvoiceink.com/#pricing)"
          }
        ],
        "note": "Le minimum est macOS 15. Le site conseille la transcription cloud sur Mac Intel et indique que le moteur vocal d’Apple requiert macOS 26 ou plus. La taille du téléchargement dépend du modèle choisi."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "VoiceInk"
        ],
        "rows": [
          {
            "Critère": "Version",
            "VoiceInk": "2.30 (Mac) ; 1.43 (iOS)"
          },
          {
            "Critère": "Dernière mise à jour",
            "VoiceInk": "21 décembre 2026 (dépôt)"
          },
          {
            "Critère": "Licence",
            "VoiceInk": "Code GPL-3.0 ; appli compilée commerciale"
          },
          {
            "Critère": "Plateforme",
            "VoiceInk": "macOS 15+ ; iPhone, iPad à part"
          },
          {
            "Critère": "Traitement",
            "VoiceInk": "Modèles locaux ; cloud optionnel"
          },
          {
            "Critère": "Prix",
            "VoiceInk": "25–49 $ une fois ; 159 $ pour 10 Mac"
          },
          {
            "Critère": "Auteur",
            "VoiceInk": "Pax (développeur indépendant)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-voiceink",
        "title": "Ce que fait VoiceInk",
        "content": [
          "**VoiceInk enregistre tant que vous maintenez un raccourci, transcrit la voix et colle le texte dans l’appli utilisée.** Cela marche dans les éditeurs, navigateurs, terminaux et zones de chat.",
          "Les modes appliquent des réglages différents par appli ou site. Un dictionnaire personnel et des remplacements de texte gardent noms et expressions comme vous le voulez.",
          "L’amélioration par IA, optionnelle, peut retirer les mots de remplissage, reformater ou réécrire une sélection. Elle utilise un fournisseur cloud que vous configurez ou une option locale."
        ]
      },
      "details": {
        "id": "mac-and-ios",
        "title": "Appli Mac et appli iOS",
        "content": [
          "**L’appli Mac et l’appli iPhone sont deux produits distincts, avec des prix propres.** La licence Mac ne couvre ni l’iPhone ni l’iPad."
        ],
        "columns": [
          "Élément",
          "Appli Mac",
          "Appli iPhone et iPad"
        ],
        "rows": [
          {
            "Élément": "Plateforme",
            "Appli Mac": "macOS 15 ou plus",
            "Appli iPhone et iPad": "iOS et iPadOS 17 ou plus"
          },
          {
            "Élément": "Prix",
            "Appli Mac": "25–49 $ une fois",
            "Appli iPhone et iPad": "Gratuit en bêta, achat unique ensuite"
          },
          {
            "Élément": "Modèles vocaux",
            "Appli Mac": "Locaux ou cloud",
            "Appli iPhone et iPad": "Sur l’appareil ou cloud optionnel"
          },
          {
            "Élément": "Version lue",
            "Appli Mac": "2.30",
            "Appli iPhone et iPad": "1.43 (App Store)"
          },
          {
            "Élément": "Distribution",
            "Appli Mac": "Site, Homebrew, code",
            "Appli iPhone et iPad": "App Store"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**La transcription locale garde l’audio sur le Mac ; toute option cloud envoie des données au fournisseur choisi.** PromptQuorum n’a pas inspecté le trafic."
        ],
        "items": [
          "La politique de confidentialité indique que transcriptions, textes améliorés et enregistrements audio optionnels sont stockés sur l’appareil.",
          "La transcription cloud envoie votre audio au fournisseur choisi ; l’amélioration par IA envoie le texte transcrit.",
          "Le contenu du presse-papiers ou de la fenêtre n’est envoyé que si vous activez ces fonctions de contexte.",
          "Les clés d’API sont stockées dans le trousseau de l’appareil et ne sont pas envoyées aux serveurs de VoiceInk, selon la politique."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "VoiceInk face aux alternatives",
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
            "Outil": "VoiceInk",
            "À choisir si": "Vous voulez une dictée Mac à code ouvert",
            "Prix": "25–49 $ une fois"
          },
          {
            "Outil": "[Handy](/fr/power-local-llm/handy-review)",
            "À choisir si": "Vous voulez une dictée de bureau gratuite dans toute appli",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[FluidVoice](/fr/power-local-llm/fluidvoice-review)",
            "À choisir si": "Vous voulez une autre appli de dictée Mac à modèles locaux",
            "Prix": "Voir le test"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Combien coûte VoiceInk ?",
            "a": "L’appli Mac s’achète une fois : 25 $ pour 1 Mac, 39 $ pour 2, 49 $ pour 3 et 159 $ pour 10, avec 7 jours d’essai et 14 jours pour un remboursement."
          },
          {
            "q": "VoiceInk est-il open source ?",
            "a": "Le code est sous GPL-3.0 sur GitHub et se compile gratuitement. L’appli signée avec mises à jour automatiques et support est vendue sous licence commerciale."
          },
          {
            "q": "VoiceInk fonctionne-t-il hors ligne ?",
            "a": "Oui, une fois un modèle local comme Whisper ou Parakeet téléchargé, avec l’amélioration par IA désactivée ou réglée sur une option locale."
          },
          {
            "q": "Existe-t-il une appli iPhone ?",
            "a": "Oui, une appli distincte sur l’App Store pour iOS et iPadOS 17 ou plus. La licence Mac ne la couvre pas."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "VoiceInk convient aux utilisateurs de Mac qui veulent une dictée à modèles locaux, un code lisible et un prix unique.",
          "Les réserves : macOS 15 requis, cloud conseillé sur Mac Intel, appli iPhone achetée à part et aucun pays d’entreprise indiqué sur le site."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/Beingpax/VoiceInk) — README, licence et API.",
          "[Releases](https://github.com/Beingpax/VoiceInk/releases) — version v2.30.",
          "[App Store](https://apps.apple.com/us/app/voiceink-ai-dictation/id6751431158) — version 1.43.",
          "[tryvoiceink.com](https://tryvoiceink.com) — prix, FAQ et page iOS.",
          "[Terms](https://tryvoiceink.com/terms) — conditions de licence.",
          "[Privacy policy](https://tryvoiceink.com/privacy) — traitement des données."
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
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Overview & Reference",
    "heroImage": "/images/voiceink-review-hero-ja.webp",
    "title": "VoiceInkレビュー：ローカルモデルで使うMac用音声入力",
    "seoTitle": "VoiceInkレビュー：Mac音声入力、GPL-3.0、買い切り",
    "intro": "VoiceInkは、Mac上で動く音声モデルを使い、どのアプリでもカーソル位置に音声をテキスト化するMac専用の音声入力アプリです。ソースコードはGPL-3.0で、署名済みアプリは買い切りです。機能、価格、プライバシー上の限界、代替ツールを扱います。",
    "metaDescription": "VoiceInkはローカル音声モデル（Whisper、Parakeet）を使うMac用音声入力アプリ。GPL-3.0、25ドルからの買い切り、クラウドは任意。情報源を確認済み。",
    "twitterDescription": "VoiceInkレビュー：ローカルモデルで動くオープンソースのMac音声入力。買い切り、iPhone版は別アプリ。情報源を確認、実機テストは未実施。",
    "audience": "Mac上の音声モデルでどのアプリにも音声入力したい方、買い切り価格の範囲とオンラインになる機能を知りたい方向けです。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "voiceink review",
    "targetKeywords": [
      "voiceink レビュー",
      "mac 音声入力アプリ",
      "オープンソース 音声入力 mac",
      "ローカル 文字起こし mac",
      "superwhisper 代替"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**VoiceInkは、ローカルの音声モデルで声を文字起こしし、カーソル位置にテキストを貼り付けるmacOSネイティブの音声入力アプリです。** ソースはGitHubでGPL-3.0、更新付きの署名済みアプリは買い切りです。iPhone・iPad版は別アプリです。本レビューはリポジトリ、公式サイト、ストア掲載情報に基づき、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "VoiceInkは音声をクラウドへ送りますか？",
        "answer": "ローカル音声モデルを使う場合、音声はMac上で文字起こしされます。クラウド文字起こしとAI整形は任意で、プロバイダーのキーを追加して選んだ場合だけ動きます。",
        "bullets": [
          "macOS 15以降が必要。ローカルモデルはApple Siliconで最も快適です。",
          "Mac 1台で25ドルからの買い切り、7日間の無料体験あり。",
          "iPhone・iPad版は別アプリで、Mac用ライセンスはMacのみが対象です。"
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "VoiceInkの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-voiceink"
      },
      {
        "label": "Mac版とiOS版",
        "anchor": "mac-and-ios"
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
            "text": "VoiceInkは、ローカル音声モデルでどのアプリにも入力できるMac用アプリです。"
          },
          {
            "type": "plain-terms",
            "text": "ショートカットを押して話すと、カーソル位置にテキストが入ります。任意のAI処理で文章を整えたり書き直したりできます。"
          }
        ],
        "items": [
          "ローカルモデルはWhisper、Parakeet、SenseVoice。クラウドは任意です。",
          "ソースコードはGPL-3.0。コンパイル済みアプリは商用ライセンスで販売されます。",
          "確認した最新版はv2.30（2026年12月8日公開）です。",
          "価格は1台25ドル、2台39ドル、3台49ドル、10台159ドルの買い切りです。",
          "macOS 15以降が必要。Intel Macではクラウド文字起こしが推奨されています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "VoiceInkを入手する",
        "content": [
          "**公式サイトから7日間の無料体験付きでダウンロードするか、Homebrewで入れるか、公開ソースからビルドします。** iPhone・iPad版はApp Storeの別アプリです。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[tryvoiceink.com](https://tryvoiceink.com)"
          },
          {
            "項目": "Mac版ダウンロード（体験版）",
            "リンク": "[VoiceInk download](https://tryvoiceink.com)"
          },
          {
            "項目": "Homebrew",
            "リンク": "[Homebrew cask](https://formulae.brew.sh/cask/voiceink)"
          },
          {
            "項目": "iPhone・iPad",
            "リンク": "[App Store](https://apps.apple.com/us/app/voiceink-ai-dictation/id6751431158)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[VoiceInk on GitHub](https://github.com/Beingpax/VoiceInk)"
          },
          {
            "項目": "リリースノート",
            "リンク": "[VoiceInk releases](https://github.com/Beingpax/VoiceInk/releases)"
          },
          {
            "項目": "プランと価格",
            "リンク": "[tryvoiceink.com/#pricing](https://tryvoiceink.com/#pricing)"
          }
        ],
        "note": "最低要件はmacOS 15です。公式サイトはIntel Macではクラウド文字起こしを勧め、Appleの音声認識エンジンにはmacOS 26以降が必要としています。ダウンロードサイズは選ぶモデルで変わります。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "VoiceInk"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "VoiceInk": "2.30（Mac）、1.43（iOS）"
          },
          {
            "項目": "最終更新",
            "VoiceInk": "2026年12月21日（リポジトリ）"
          },
          {
            "項目": "ライセンス",
            "VoiceInk": "ソースはGPL-3.0、コンパイル版は商用"
          },
          {
            "項目": "対応環境",
            "VoiceInk": "macOS 15以降、iPhone・iPadは別"
          },
          {
            "項目": "処理",
            "VoiceInk": "ローカルモデル、クラウドは任意"
          },
          {
            "項目": "価格",
            "VoiceInk": "25〜49ドル買い切り、10台159ドル"
          },
          {
            "項目": "開発者",
            "VoiceInk": "Pax（個人開発者）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-voiceink",
        "title": "VoiceInkでできること",
        "content": [
          "**VoiceInkはショートカットを押している間録音し、音声を文字起こしして使用中のアプリに貼り付けます。** エディタ、ブラウザ、ターミナル、チャット欄で使えます。",
          "モードを使うと、アプリやWebサイトごとに設定を切り替えられます。個人辞書とテキスト置換で、名前や言い回しを思い通りの表記に保てます。",
          "任意のAI整形では、言い淀みの除去、書式の整理、選択範囲の書き直しができます。自分で設定したクラウドのプロバイダーか、ローカルの選択肢を使います。"
        ]
      },
      "details": {
        "id": "mac-and-ios",
        "title": "Mac版とiOS版",
        "content": [
          "**Mac版とiPhone版は別製品で、価格も別です。** Mac用ライセンスはiPhoneやiPadには使えません。"
        ],
        "columns": [
          "項目",
          "Mac版",
          "iPhone・iPad版"
        ],
        "rows": [
          {
            "項目": "対応環境",
            "Mac版": "macOS 15以降",
            "iPhone・iPad版": "iOS・iPadOS 17以降"
          },
          {
            "項目": "価格",
            "Mac版": "25〜49ドル買い切り",
            "iPhone・iPad版": "ベータ中は無料、のち買い切り"
          },
          {
            "項目": "音声モデル",
            "Mac版": "ローカルまたはクラウド",
            "iPhone・iPad版": "端末内、または任意でクラウド"
          },
          {
            "項目": "確認した版",
            "Mac版": "2.30",
            "iPhone・iPad版": "1.43（App Store）"
          },
          {
            "項目": "配布",
            "Mac版": "公式サイト、Homebrew、ソース",
            "iPhone・iPad版": "App Store"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと限界",
        "content": [
          "**ローカル文字起こしなら音声はMacの中にとどまりますが、クラウドの選択肢は選んだプロバイダーにデータを送ります。** PromptQuorumは通信内容を調べていません。"
        ],
        "items": [
          "プライバシーポリシーによると、文字起こし、整形後テキスト、任意の音声録音は端末に保存されます。",
          "クラウド文字起こしは選んだプロバイダーに音声を送り、AI整形は文字起こしテキストを送ります。",
          "クリップボードやウィンドウの内容は、そのコンテキスト機能を有効にした場合だけ送られます。",
          "ポリシーによれば、APIキーは端末のキーチェーンに保存され、VoiceInkのサーバーには送られません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "VoiceInkと代替ツールの比較",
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
            "ツール": "VoiceInk",
            "向いている場合": "オープンソースのMac音声入力が欲しい",
            "価格": "25〜49ドル買い切り"
          },
          {
            "ツール": "[Handy](/ja/power-local-llm/handy-review)",
            "向いている場合": "どのアプリにも使える無料のデスクトップ音声入力が欲しい",
            "価格": "無料"
          },
          {
            "ツール": "[FluidVoice](/ja/power-local-llm/fluidvoice-review)",
            "向いている場合": "ローカルモデルの別のMac音声入力アプリが欲しい",
            "価格": "レビュー参照"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "VoiceInkの価格は？",
            "a": "Mac版は買い切りで、1台25ドル、2台39ドル、3台49ドル、10台159ドル。7日間の体験と14日間の返金期間があります。"
          },
          {
            "q": "VoiceInkはオープンソースですか？",
            "a": "ソースコードはGitHubでGPL-3.0として公開され、無料でビルドできます。自動更新とサポート付きの署名済みアプリは商用ライセンスで販売されます。"
          },
          {
            "q": "VoiceInkはオフラインで使えますか？",
            "a": "はい。WhisperやParakeetなどのローカルモデルをダウンロードし、AI整形をオフまたはローカルにすれば使えます。"
          },
          {
            "q": "iPhone版はありますか？",
            "a": "はい。iOS・iPadOS 17以降向けのApp Storeの別アプリです。Mac用ライセンスは対象外です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "VoiceInkは、ローカルモデルの音声入力、読めるソースコード、買い切り価格を求めるMacユーザーに向いています。",
          "留意点は、macOS 15が必要なこと、Intel Macではクラウドが推奨されること、iPhone版は別購入であること、公式サイトに会社所在国の記載がないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/Beingpax/VoiceInk) — README、ライセンス、API。",
          "[Releases](https://github.com/Beingpax/VoiceInk/releases) — バージョンv2.30。",
          "[App Store](https://apps.apple.com/us/app/voiceink-ai-dictation/id6751431158) — バージョン1.43。",
          "[tryvoiceink.com](https://tryvoiceink.com) — 価格、FAQ、iOSページ。",
          "[Terms](https://tryvoiceink.com/terms) — ライセンス条件。",
          "[Privacy policy](https://tryvoiceink.com/privacy) — データの扱い。"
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
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Overview & Reference",
    "heroImage": "/images/voiceink-review-hero-zh.webp",
    "title": "VoiceInk 评测：用本地模型在 Mac 上听写",
    "seoTitle": "VoiceInk 评测：Mac 听写、GPL-3.0、一次性买断",
    "intro": "VoiceInk 是原生 Mac 听写应用，用运行在本机的语音模型把语音转成文字，并粘贴到任意应用的光标处。源代码采用 GPL-3.0，签名版应用为一次性买断。本文介绍功能、价格、隐私限制和替代方案。",
    "metaDescription": "VoiceInk 是使用本地语音模型（Whisper、Parakeet）的 Mac 听写应用。GPL-3.0 源码，25 美元起一次性买断，云端为可选项。已核对来源。",
    "twitterDescription": "VoiceInk 评测：开源 Mac 听写，本地模型，一次性买断，iPhone 版为独立应用。已核对来源，未实测。",
    "audience": "想用本机语音模型在任意应用中听写的 Mac 用户，以及想了解买断价格包含什么、哪些选项会联网的读者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "voiceink review",
    "targetKeywords": [
      "voiceink 评测",
      "mac 听写应用",
      "开源听写 mac",
      "本地语音转文字 mac",
      "superwhisper 替代"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**VoiceInk 是原生 macOS 听写应用，用本地语音模型转写你的声音，并把文字粘贴到光标处。** 源码在 GitHub 上采用 GPL-3.0；带更新的签名版应用为一次性买断。另有独立的 iPhone 和 iPad 应用。本文依据代码仓库、官网和商店页面，并非实测。",
    "quickAnswerTop": {
      "zh": {
        "question": "VoiceInk 会把我的音频发到云端吗？",
        "answer": "使用本地语音模型时，音频在 Mac 上转写。云端转写和 AI 润色为可选项，只有在你添加服务商密钥并选择后才会运行。",
        "bullets": [
          "需要 macOS 15 或更高版本；本地模型在 Apple 芯片上表现最佳。",
          "1 台 Mac 25 美元起一次性买断，提供 7 天试用。",
          "iPhone 和 iPad 应用是独立的；Mac 授权仅适用于 Mac。"
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 VoiceInk",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-voiceink"
      },
      {
        "label": "Mac 版与 iOS 版",
        "anchor": "mac-and-ios"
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
            "text": "VoiceInk 是用本地语音模型在任意应用中听写的 Mac 应用。"
          },
          {
            "type": "plain-terms",
            "text": "按住快捷键说话，文字就出现在光标处。可选的 AI 步骤能整理或改写文字。"
          }
        ],
        "items": [
          "本地模型包括 Whisper、Parakeet 和 SenseVoice；云端服务商为可选。",
          "源码为 GPL-3.0；编译版应用以商业授权销售。",
          "已读到的最新版本为 v2.30，发布于 2026 年 12 月 8 日。",
          "价格：1 台 25 美元、2 台 39 美元、3 台 49 美元、10 台 159 美元，一次性付费。",
          "需要 macOS 15 或更高版本；Intel Mac 建议使用云端转写。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 VoiceInk",
        "content": [
          "**可在官网下载并享 7 天试用，也可用 Homebrew 安装，或从公开源码自行编译。** iPhone 和 iPad 版是 App Store 上的独立应用。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[tryvoiceink.com](https://tryvoiceink.com)"
          },
          {
            "项目": "Mac 下载（试用）",
            "链接": "[VoiceInk download](https://tryvoiceink.com)"
          },
          {
            "项目": "Homebrew",
            "链接": "[Homebrew cask](https://formulae.brew.sh/cask/voiceink)"
          },
          {
            "项目": "iPhone 和 iPad",
            "链接": "[App Store](https://apps.apple.com/us/app/voiceink-ai-dictation/id6751431158)"
          },
          {
            "项目": "源代码",
            "链接": "[VoiceInk on GitHub](https://github.com/Beingpax/VoiceInk)"
          },
          {
            "项目": "发布说明",
            "链接": "[VoiceInk releases](https://github.com/Beingpax/VoiceInk/releases)"
          },
          {
            "项目": "方案与价格",
            "链接": "[tryvoiceink.com/#pricing](https://tryvoiceink.com/#pricing)"
          }
        ],
        "note": "最低要求为 macOS 15。官网建议 Intel Mac 使用云端转写，并称 Apple 语音引擎需要 macOS 26 或更高版本。下载大小取决于所选模型。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "VoiceInk"
        ],
        "rows": [
          {
            "项目": "版本",
            "VoiceInk": "2.30（Mac）；1.43（iOS）"
          },
          {
            "项目": "最近更新",
            "VoiceInk": "2026 年 12 月 21 日（代码仓库）"
          },
          {
            "项目": "许可",
            "VoiceInk": "源码 GPL-3.0；编译版为商业许可"
          },
          {
            "项目": "平台",
            "VoiceInk": "macOS 15+；iPhone、iPad 另计"
          },
          {
            "项目": "处理方式",
            "VoiceInk": "本地模型；云端可选"
          },
          {
            "项目": "价格",
            "VoiceInk": "25–49 美元买断；10 台 159 美元"
          },
          {
            "项目": "开发者",
            "VoiceInk": "Pax（独立开发者）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-voiceink",
        "title": "VoiceInk 能做什么",
        "content": [
          "**VoiceInk 在你按住快捷键时录音，转写语音，并把文字粘贴到当前使用的应用。** 可用于编辑器、浏览器、终端和聊天框。",
          "模式可按应用或网站应用不同设置。个人词典和文本替换能让姓名和短语保持你想要的写法。",
          "可选的 AI 润色能去除口头禅、调整格式或改写所选文字。它使用你自行配置的云端服务商，或本地选项。"
        ]
      },
      "details": {
        "id": "mac-and-ios",
        "title": "Mac 版与 iOS 版",
        "content": [
          "**Mac 应用和 iPhone 应用是两个独立产品，定价各自独立。** Mac 授权不包含 iPhone 或 iPad。"
        ],
        "columns": [
          "项目",
          "Mac 应用",
          "iPhone 和 iPad 应用"
        ],
        "rows": [
          {
            "项目": "平台",
            "Mac 应用": "macOS 15 或更高",
            "iPhone 和 iPad 应用": "iOS 和 iPadOS 17 或更高"
          },
          {
            "项目": "价格",
            "Mac 应用": "25–49 美元买断",
            "iPhone 和 iPad 应用": "测试期免费，之后一次性买断"
          },
          {
            "项目": "语音模型",
            "Mac 应用": "本地或云端",
            "iPhone 和 iPad 应用": "设备端，或可选云端"
          },
          {
            "项目": "已读版本",
            "Mac 应用": "2.30",
            "iPhone 和 iPad 应用": "1.43（App Store）"
          },
          {
            "项目": "分发",
            "Mac 应用": "官网、Homebrew、源码",
            "iPhone 和 iPad 应用": "App Store"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**本地转写让音频留在 Mac 上；任何云端选项都会把数据发给你选择的服务商。** PromptQuorum 没有检查网络流量。"
        ],
        "items": [
          "隐私政策称，转写文本、润色后的文本和可选的录音都存储在设备上。",
          "云端转写会把音频发给所选服务商；AI 润色会发送转写文本。",
          "只有启用相应的上下文功能，剪贴板或窗口内容才会被发送。",
          "据政策所述，API 密钥保存在设备钥匙串中，不会发送到 VoiceInk 服务器。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "VoiceInk 与替代方案",
        "content": [
          "目录中还收录了这些听写工具。"
        ],
        "columns": [
          "工具",
          "适合的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "VoiceInk",
            "适合的情况": "想要开源的 Mac 听写",
            "价格": "25–49 美元买断"
          },
          {
            "工具": "[Handy](/zh/power-local-llm/handy-review)",
            "适合的情况": "想要可用于任意应用的免费桌面听写",
            "价格": "免费"
          },
          {
            "工具": "[FluidVoice](/zh/power-local-llm/fluidvoice-review)",
            "适合的情况": "想要另一款使用本地模型的 Mac 听写应用",
            "价格": "见评测"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "VoiceInk 多少钱？",
            "a": "Mac 应用为一次性买断：1 台 25 美元、2 台 39 美元、3 台 49 美元、10 台 159 美元，含 7 天试用和 14 天退款期。"
          },
          {
            "q": "VoiceInk 是开源的吗？",
            "a": "源码在 GitHub 上采用 GPL-3.0，可免费编译。带自动更新和支持的签名版应用以商业许可销售。"
          },
          {
            "q": "VoiceInk 能离线使用吗？",
            "a": "可以，下载 Whisper 或 Parakeet 等本地模型，并关闭 AI 润色或改用本地选项即可。"
          },
          {
            "q": "有 iPhone 版吗？",
            "a": "有，是 App Store 上面向 iOS 和 iPadOS 17 或更高版本的独立应用。Mac 授权不包含它。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "VoiceInk 适合想要本地模型听写、源码可读、一次性买断的 Mac 用户。",
          "需要留意：需要 macOS 15，Intel Mac 建议用云端，iPhone 版需另行购买，官网也未标明公司所在国家。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/Beingpax/VoiceInk) — README、许可和 API。",
          "[Releases](https://github.com/Beingpax/VoiceInk/releases) — 版本 v2.30。",
          "[App Store](https://apps.apple.com/us/app/voiceink-ai-dictation/id6751431158) — 版本 1.43。",
          "[tryvoiceink.com](https://tryvoiceink.com) — 价格、FAQ 和 iOS 页面。",
          "[Terms](https://tryvoiceink.com/terms) — 许可条款。",
          "[Privacy policy](https://tryvoiceink.com/privacy) — 数据处理。"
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
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Overview & Reference",
    "heroImage": "/images/voiceink-review-hero-pt.webp",
    "title": "Análise do VoiceInk: ditado no Mac com modelos locais",
    "seoTitle": "Análise do VoiceInk: ditado no Mac, GPL-3.0, preço único",
    "intro": "O VoiceInk é um app nativo de ditado para Mac que transforma a fala em texto no cursor de qualquer app, com modelos de voz executados no Mac. O código-fonte é GPL-3.0 e o app assinado é uma compra única. A análise cobre recursos, preços, limites de privacidade e alternativas.",
    "metaDescription": "O VoiceInk é um app de ditado para Mac com modelos de voz locais (Whisper, Parakeet). Código GPL-3.0, preço único a partir de US$ 25, provedores na nuvem opcionais. Fontes verificadas.",
    "twitterDescription": "Análise do VoiceInk: ditado de código aberto no Mac com modelos locais, preço único e app de iPhone separado. Fontes verificadas, sem teste prático.",
    "audience": "Usuários de Mac que querem ditar em qualquer app com modelos de voz na máquina e saber o que o preço único cobre e quais opções usam a internet.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "voiceink review",
    "targetKeywords": [
      "análise voiceink",
      "app de ditado para mac",
      "ditado código aberto mac",
      "voz para texto local mac",
      "alternativa ao superwhisper"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O VoiceInk é um app nativo de ditado para macOS que transcreve sua voz com modelos locais e cola o texto no cursor.** O código está no GitHub sob GPL-3.0; o app assinado com atualizações é uma compra única. Existe também um app separado para iPhone e iPad. Esta análise se baseia no repositório, no site e na página da loja, não em teste prático.",
    "quickAnswerTop": {
      "pt": {
        "question": "O VoiceInk envia meu áudio para a nuvem?",
        "answer": "Com um modelo de voz local, o áudio é transcrito no Mac. A transcrição na nuvem e o aprimoramento por IA são opcionais e só funcionam se você adicionar a chave de um provedor e selecioná-lo.",
        "bullets": [
          "Requer macOS 15 ou posterior; os modelos locais funcionam melhor em Apple Silicon.",
          "Preço único a partir de US$ 25 por um Mac, com 7 dias de teste.",
          "O app de iPhone e iPad é separado; a licença do Mac cobre só Macs."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o VoiceInk",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-voiceink"
      },
      {
        "label": "App de Mac e app de iOS",
        "anchor": "mac-and-ios"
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
            "text": "O VoiceInk é um app de Mac que dita em qualquer app com modelos de voz locais."
          },
          {
            "type": "plain-terms",
            "text": "Você segura um atalho, fala e o texto aparece onde está o cursor. Etapas opcionais de IA podem limpar ou reescrever o texto."
          }
        ],
        "items": [
          "Modelos locais: Whisper, Parakeet e SenseVoice; provedores na nuvem são opcionais.",
          "O código é GPL-3.0; o app compilado é vendido sob licença comercial.",
          "Última versão lida: v2.30, publicada em 8 de dezembro de 2026.",
          "Preço: US$ 25 (1 Mac), US$ 39 (2 Macs), US$ 49 (3 Macs), US$ 159 (10 Macs), pagamento único.",
          "Requer macOS 15 ou posterior; em Macs Intel recomenda-se a transcrição na nuvem."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o VoiceInk",
        "content": [
          "**Baixe o app no site com 7 dias de teste, instale com o Homebrew ou compile a partir do código público.** A versão para iPhone e iPad é um app separado na App Store."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[tryvoiceink.com](https://tryvoiceink.com)"
          },
          {
            "Item": "Download para Mac (teste)",
            "Link": "[VoiceInk download](https://tryvoiceink.com)"
          },
          {
            "Item": "Homebrew",
            "Link": "[Homebrew cask](https://formulae.brew.sh/cask/voiceink)"
          },
          {
            "Item": "iPhone e iPad",
            "Link": "[App Store](https://apps.apple.com/us/app/voiceink-ai-dictation/id6751431158)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[VoiceInk on GitHub](https://github.com/Beingpax/VoiceInk)"
          },
          {
            "Item": "Notas de versão",
            "Link": "[VoiceInk releases](https://github.com/Beingpax/VoiceInk/releases)"
          },
          {
            "Item": "Planos e preços",
            "Link": "[tryvoiceink.com/#pricing](https://tryvoiceink.com/#pricing)"
          }
        ],
        "note": "O mínimo é macOS 15. O site recomenda transcrição na nuvem em Macs Intel e diz que o mecanismo de voz da Apple exige macOS 26 ou posterior. O tamanho do download depende do modelo escolhido."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "VoiceInk"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "VoiceInk": "2.30 (Mac); 1.43 (iOS)"
          },
          {
            "Atributo": "Última atualização",
            "VoiceInk": "21 de dezembro de 2026 (repositório)"
          },
          {
            "Atributo": "Licença",
            "VoiceInk": "Código GPL-3.0; app compilado comercial"
          },
          {
            "Atributo": "Plataforma",
            "VoiceInk": "macOS 15+; iPhone e iPad à parte"
          },
          {
            "Atributo": "Processamento",
            "VoiceInk": "Modelos locais; nuvem opcional"
          },
          {
            "Atributo": "Preço",
            "VoiceInk": "US$ 25–49 único; US$ 159 para 10 Macs"
          },
          {
            "Atributo": "Autor",
            "VoiceInk": "Pax (desenvolvedor independente)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-voiceink",
        "title": "O que o VoiceInk faz",
        "content": [
          "**O VoiceInk grava enquanto você segura um atalho, transcreve a fala e cola o texto no app em uso.** Funciona em editores, navegadores, terminais e caixas de chat.",
          "Os modos aplicam ajustes diferentes por app ou site. Um dicionário pessoal e substituições de texto mantêm nomes e frases como você quer.",
          "O aprimoramento por IA opcional pode remover vícios de fala, reformatar ou reescrever uma seleção. Ele usa um provedor na nuvem que você configura ou uma opção local."
        ]
      },
      "details": {
        "id": "mac-and-ios",
        "title": "App de Mac e app de iOS",
        "content": [
          "**O app de Mac e o de iPhone são dois produtos separados, com preços próprios.** A licença do Mac não cobre iPhone nem iPad."
        ],
        "columns": [
          "Item",
          "App de Mac",
          "App de iPhone e iPad"
        ],
        "rows": [
          {
            "Item": "Plataforma",
            "App de Mac": "macOS 15 ou posterior",
            "App de iPhone e iPad": "iOS e iPadOS 17 ou posterior"
          },
          {
            "Item": "Preço",
            "App de Mac": "US$ 25–49 único",
            "App de iPhone e iPad": "Grátis no beta, compra única depois"
          },
          {
            "Item": "Modelos de voz",
            "App de Mac": "Locais ou nuvem",
            "App de iPhone e iPad": "No dispositivo ou nuvem opcional"
          },
          {
            "Item": "Versão lida",
            "App de Mac": "2.30",
            "App de iPhone e iPad": "1.43 (App Store)"
          },
          {
            "Item": "Distribuição",
            "App de Mac": "Site, Homebrew, código",
            "App de iPhone e iPad": "App Store"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**A transcrição local mantém o áudio no Mac; toda opção na nuvem envia dados ao provedor escolhido.** A PromptQuorum não inspecionou o tráfego."
        ],
        "items": [
          "A política de privacidade diz que transcrições, textos aprimorados e gravações opcionais ficam armazenados no dispositivo.",
          "A transcrição na nuvem envia seu áudio ao provedor escolhido; o aprimoramento por IA envia o texto transcrito.",
          "O conteúdo da área de transferência ou da janela só é enviado se você ativar esses recursos de contexto.",
          "As chaves de API ficam no chaveiro do dispositivo e não vão para servidores do VoiceInk, segundo a política."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "VoiceInk vs. alternativas",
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
            "Ferramenta": "VoiceInk",
            "Escolha quando": "Você quer ditado no Mac com código aberto",
            "Preço": "US$ 25–49 único"
          },
          {
            "Ferramenta": "[Handy](/pt/power-local-llm/handy-review)",
            "Escolha quando": "Você quer ditado de desktop grátis em qualquer app",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[FluidVoice](/pt/power-local-llm/fluidvoice-review)",
            "Escolha quando": "Você quer outro app de ditado para Mac com modelos locais",
            "Preço": "Veja a análise"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Quanto custa o VoiceInk?",
            "a": "O app de Mac é uma compra única: US$ 25 por 1 Mac, US$ 39 por 2, US$ 49 por 3 e US$ 159 por 10, com 7 dias de teste e 14 dias para reembolso."
          },
          {
            "q": "O VoiceInk é de código aberto?",
            "a": "O código é GPL-3.0 no GitHub e pode ser compilado de graça. O app assinado com atualizações automáticas e suporte é vendido sob licença comercial."
          },
          {
            "q": "O VoiceInk funciona offline?",
            "a": "Sim, depois de baixar um modelo local como Whisper ou Parakeet, com o aprimoramento por IA desligado ou em uma opção local."
          },
          {
            "q": "Existe app para iPhone?",
            "a": "Sim, um app separado na App Store para iOS e iPadOS 17 ou posterior. A licença do Mac não o cobre."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O VoiceInk serve a usuários de Mac que querem ditado com modelos locais, código legível e preço único.",
          "As ressalvas: exige macOS 15, em Macs Intel recomenda-se a nuvem, o app de iPhone é comprado à parte e o site não informa o país da empresa."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/Beingpax/VoiceInk) — README, licença e API.",
          "[Releases](https://github.com/Beingpax/VoiceInk/releases) — versão v2.30.",
          "[App Store](https://apps.apple.com/us/app/voiceink-ai-dictation/id6751431158) — versão 1.43.",
          "[tryvoiceink.com](https://tryvoiceink.com) — preços, FAQ e página de iOS.",
          "[Terms](https://tryvoiceink.com/terms) — termos de licença.",
          "[Privacy policy](https://tryvoiceink.com/privacy) — tratamento de dados."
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
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Overview & Reference",
    "heroImage": "/images/voiceink-review-hero-ar.webp",
    "title": "مراجعة VoiceInk: إملاء على ماك بنماذج محلية",
    "seoTitle": "مراجعة VoiceInk: إملاء ماك، GPL-3.0، سعر لمرة واحدة",
    "intro": "VoiceInk تطبيق إملاء أصلي لنظام ماك يحوّل الكلام إلى نص عند المؤشر في أي تطبيق، باستخدام نماذج صوتية تعمل على الجهاز. الشيفرة المصدرية بترخيص GPL-3.0 والتطبيق الموقّع يُشترى مرة واحدة. تغطي المراجعة الميزات والأسعار وحدود الخصوصية والبدائل.",
    "metaDescription": "VoiceInk تطبيق إملاء لماك بنماذج صوتية محلية (Whisper وParakeet). شيفرة GPL-3.0 وسعر لمرة واحدة من 25 دولارًا ومزوّدو سحابة اختياريون. تم التحقق من المصادر.",
    "twitterDescription": "مراجعة VoiceInk: إملاء مفتوح المصدر على ماك بنماذج محلية وسعر لمرة واحدة وتطبيق iPhone منفصل. تم التحقق من المصادر دون اختبار عملي.",
    "audience": "مستخدمو ماك الذين يريدون الإملاء في أي تطبيق بنماذج صوتية على جهازهم ويريدون معرفة ما يغطيه السعر الواحد وأي الخيارات تتصل بالإنترنت.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "voiceink review",
    "targetKeywords": [
      "مراجعة voiceink",
      "تطبيق إملاء لماك",
      "إملاء مفتوح المصدر ماك",
      "تحويل الكلام إلى نص محلي ماك",
      "بديل superwhisper"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**VoiceInk تطبيق إملاء أصلي لنظام macOS يفرّغ صوتك بنماذج محلية ويلصق النص عند المؤشر.** الشيفرة على GitHub بترخيص GPL-3.0، والتطبيق الموقّع مع التحديثات يُشترى مرة واحدة. ويوجد تطبيق منفصل لـ iPhone وiPad. تستند المراجعة إلى المستودع والموقع وصفحة المتجر، لا إلى اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يرسل VoiceInk صوتي إلى السحابة؟",
        "answer": "عند استخدام نموذج صوتي محلي يُفرَّغ الصوت على الجهاز. التفريغ السحابي والتحسين بالذكاء الاصطناعي اختياريان ولا يعملان إلا إذا أضفت مفتاح مزوّد واخترته.",
        "bullets": [
          "يتطلب macOS 15 أو أحدث؛ وتعمل النماذج المحلية بأفضل شكل على Apple Silicon.",
          "سعر لمرة واحدة من 25 دولارًا لجهاز ماك واحد مع تجربة مجانية 7 أيام.",
          "تطبيق iPhone وiPad منفصل، ورخصة ماك تغطي أجهزة ماك فقط."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على VoiceInk",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما يفعله",
        "anchor": "what-is-voiceink"
      },
      {
        "label": "تطبيق ماك وتطبيق iOS",
        "anchor": "mac-and-ios"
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
            "text": "VoiceInk تطبيق ماك يُملي في أي تطبيق باستخدام نماذج صوتية محلية."
          },
          {
            "type": "plain-terms",
            "text": "تضغط اختصارًا وتتكلم فيظهر النص عند المؤشر. يمكن لخطوات اختيارية بالذكاء الاصطناعي تنقيح النص أو إعادة صياغته."
          }
        ],
        "items": [
          "النماذج المحلية: Whisper وParakeet وSenseVoice، ومزوّدو السحابة اختياريون.",
          "الشيفرة المصدرية بترخيص GPL-3.0، والتطبيق المترجَم يُباع بترخيص تجاري.",
          "أحدث إصدار قُرئ: v2.30 نُشر في 8 ديسمبر 2026.",
          "السعر: 25 دولارًا (جهاز)، 39 (جهازان)، 49 (3 أجهزة)، 159 (10 أجهزة)، مرة واحدة.",
          "يتطلب macOS 15 أو أحدث؛ يُنصح بالتفريغ السحابي على أجهزة Intel."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على VoiceInk",
        "content": [
          "**نزّل التطبيق من الموقع مع تجربة 7 أيام، أو ثبّته عبر Homebrew، أو ابنِه من الشيفرة العامة.** نسخة iPhone وiPad تطبيق منفصل في App Store."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[tryvoiceink.com](https://tryvoiceink.com)"
          },
          {
            "البند": "تنزيل ماك (تجربة)",
            "الرابط": "[VoiceInk download](https://tryvoiceink.com)"
          },
          {
            "البند": "Homebrew",
            "الرابط": "[Homebrew cask](https://formulae.brew.sh/cask/voiceink)"
          },
          {
            "البند": "iPhone وiPad",
            "الرابط": "[App Store](https://apps.apple.com/us/app/voiceink-ai-dictation/id6751431158)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[VoiceInk on GitHub](https://github.com/Beingpax/VoiceInk)"
          },
          {
            "البند": "ملاحظات الإصدار",
            "الرابط": "[VoiceInk releases](https://github.com/Beingpax/VoiceInk/releases)"
          },
          {
            "البند": "الخطط والأسعار",
            "الرابط": "[tryvoiceink.com/#pricing](https://tryvoiceink.com/#pricing)"
          }
        ],
        "note": "الحد الأدنى هو macOS 15. ينصح الموقع بالتفريغ السحابي على أجهزة Intel ويذكر أن محرك الكلام من Apple يتطلب macOS 26 أو أحدث. يعتمد حجم التنزيل على النموذج المختار."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "VoiceInk"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "VoiceInk": "2.30 (ماك)؛ 1.43 (iOS)"
          },
          {
            "البند": "آخر تحديث",
            "VoiceInk": "21 ديسمبر 2026 (المستودع)"
          },
          {
            "البند": "الترخيص",
            "VoiceInk": "شيفرة GPL-3.0؛ التطبيق المترجَم تجاري"
          },
          {
            "البند": "المنصة",
            "VoiceInk": "macOS 15+؛ iPhone وiPad منفصلان"
          },
          {
            "البند": "المعالجة",
            "VoiceInk": "نماذج محلية؛ السحابة اختيارية"
          },
          {
            "البند": "السعر",
            "VoiceInk": "25–49 دولارًا مرة واحدة؛ 159 لـ10 أجهزة"
          },
          {
            "البند": "المطوّر",
            "VoiceInk": "Pax (مطوّر مستقل)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-voiceink",
        "title": "ما يفعله VoiceInk",
        "content": [
          "**يسجّل VoiceInk ما دمت تضغط الاختصار، ويفرّغ الكلام ويلصق النص في التطبيق الذي تستخدمه.** يعمل في المحررات والمتصفحات والطرفيات ومربعات الدردشة.",
          "تطبّق الأوضاع إعدادات مختلفة لكل تطبيق أو موقع. ويحافظ قاموس شخصي واستبدالات نصية على كتابة الأسماء والعبارات كما تريد.",
          "يمكن للتحسين الاختياري بالذكاء الاصطناعي إزالة حشو الكلام أو إعادة التنسيق أو إعادة صياغة نص محدد. ويستخدم مزوّد سحابة تضبطه بنفسك أو خيارًا محليًا."
        ]
      },
      "details": {
        "id": "mac-and-ios",
        "title": "تطبيق ماك وتطبيق iOS",
        "content": [
          "**تطبيق ماك وتطبيق iPhone منتجان منفصلان بسعرين منفصلين.** رخصة ماك لا تغطي iPhone أو iPad."
        ],
        "columns": [
          "البند",
          "تطبيق ماك",
          "تطبيق iPhone وiPad"
        ],
        "rows": [
          {
            "البند": "المنصة",
            "تطبيق ماك": "macOS 15 أو أحدث",
            "تطبيق iPhone وiPad": "iOS وiPadOS 17 أو أحدث"
          },
          {
            "البند": "السعر",
            "تطبيق ماك": "25–49 دولارًا مرة واحدة",
            "تطبيق iPhone وiPad": "مجاني في الإصدار التجريبي ثم شراء لمرة واحدة"
          },
          {
            "البند": "النماذج الصوتية",
            "تطبيق ماك": "محلية أو سحابية",
            "تطبيق iPhone وiPad": "على الجهاز أو سحابة اختيارية"
          },
          {
            "البند": "الإصدار المقروء",
            "تطبيق ماك": "2.30",
            "تطبيق iPhone وiPad": "1.43 (App Store)"
          },
          {
            "البند": "التوزيع",
            "تطبيق ماك": "الموقع وHomebrew والشيفرة",
            "تطبيق iPhone وiPad": "App Store"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**التفريغ المحلي يُبقي الصوت على ماك؛ وكل خيار سحابي يرسل البيانات إلى المزوّد الذي تختاره.** لم تفحص PromptQuorum حركة الشبكة."
        ],
        "items": [
          "تقول سياسة الخصوصية إن التفريغات والنصوص المحسّنة والتسجيلات الصوتية الاختيارية تُخزَّن على الجهاز.",
          "التفريغ السحابي يرسل صوتك إلى المزوّد المختار، والتحسين بالذكاء الاصطناعي يرسل نص التفريغ.",
          "لا يُرسل محتوى الحافظة أو النافذة إلا إذا فعّلت ميزات السياق هذه.",
          "بحسب السياسة تُخزَّن مفاتيح API في سلسلة مفاتيح الجهاز ولا تُرسل إلى خوادم VoiceInk."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "VoiceInk مقابل البدائل",
        "content": [
          "هذه أدوات الإملاء موجودة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "VoiceInk",
            "اخترها عندما": "تريد إملاءً على ماك بشيفرة مفتوحة",
            "السعر": "25–49 دولارًا مرة واحدة"
          },
          {
            "الأداة": "[Handy](/ar/power-local-llm/handy-review)",
            "اخترها عندما": "تريد إملاءً مجانيًا لسطح المكتب في أي تطبيق",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[FluidVoice](/ar/power-local-llm/fluidvoice-review)",
            "اخترها عندما": "تريد تطبيق إملاء آخر لماك بنماذج محلية",
            "السعر": "انظر المراجعة"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "كم يكلّف VoiceInk؟",
            "a": "تطبيق ماك يُشترى مرة واحدة: 25 دولارًا لجهاز و39 لجهازين و49 لثلاثة و159 لعشرة، مع تجربة 7 أيام وفترة استرداد 14 يومًا."
          },
          {
            "q": "هل VoiceInk مفتوح المصدر؟",
            "a": "الشيفرة بترخيص GPL-3.0 على GitHub ويمكن بناؤها مجانًا. أما التطبيق الموقّع مع التحديثات التلقائية والدعم فيُباع بترخيص تجاري."
          },
          {
            "q": "هل يعمل VoiceInk دون اتصال؟",
            "a": "نعم، بعد تنزيل نموذج محلي مثل Whisper أو Parakeet مع إيقاف التحسين بالذكاء الاصطناعي أو ضبطه على خيار محلي."
          },
          {
            "q": "هل يوجد تطبيق iPhone؟",
            "a": "نعم، تطبيق منفصل في App Store لنظامي iOS وiPadOS 17 أو أحدث. ورخصة ماك لا تغطيه."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب VoiceInk مستخدمي ماك الذين يريدون إملاءً بنماذج محلية وشيفرة مقروءة وسعرًا لمرة واحدة.",
          "التحفظات: يتطلب macOS 15، ويُنصح بالسحابة على أجهزة Intel، وتطبيق iPhone يُشترى منفصلًا، ولا يذكر الموقع بلد الشركة."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/Beingpax/VoiceInk) — README والترخيص وAPI.",
          "[Releases](https://github.com/Beingpax/VoiceInk/releases) — الإصدار v2.30.",
          "[App Store](https://apps.apple.com/us/app/voiceink-ai-dictation/id6751431158) — الإصدار 1.43.",
          "[tryvoiceink.com](https://tryvoiceink.com) — الأسعار والأسئلة الشائعة وصفحة iOS.",
          "[Terms](https://tryvoiceink.com/terms) — شروط الترخيص.",
          "[Privacy policy](https://tryvoiceink.com/privacy) — معالجة البيانات."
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
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Overview & Reference",
    "heroImage": "/images/voiceink-review-hero-ko.webp",
    "title": "VoiceInk 리뷰: 로컬 모델로 쓰는 Mac 받아쓰기",
    "seoTitle": "VoiceInk 리뷰: Mac 받아쓰기, GPL-3.0, 1회 결제",
    "intro": "VoiceInk는 Mac에서 실행되는 음성 모델로 말을 텍스트로 바꿔 모든 앱의 커서 위치에 붙여 넣는 Mac 전용 받아쓰기 앱입니다. 소스 코드는 GPL-3.0이고 서명된 앱은 1회 결제입니다. 기능, 가격, 개인정보 한계, 대안을 다룹니다.",
    "metaDescription": "VoiceInk는 로컬 음성 모델(Whisper, Parakeet)을 쓰는 Mac 받아쓰기 앱입니다. GPL-3.0, 25달러부터 1회 결제, 클라우드는 선택. 출처 확인 완료.",
    "twitterDescription": "VoiceInk 리뷰: 로컬 모델의 오픈소스 Mac 받아쓰기, 1회 결제, iPhone 앱은 별도. 출처 확인, 직접 테스트는 하지 않았습니다.",
    "audience": "Mac의 음성 모델로 모든 앱에서 받아쓰기를 하려는 사용자와, 1회 결제 가격의 범위와 온라인으로 나가는 기능이 궁금한 분을 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "voiceink review",
    "targetKeywords": [
      "voiceink 리뷰",
      "mac 받아쓰기 앱",
      "오픈소스 받아쓰기 mac",
      "로컬 음성 인식 mac",
      "superwhisper 대안"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**VoiceInk는 로컬 음성 모델로 목소리를 받아 적고 커서 위치에 텍스트를 붙여 넣는 macOS 네이티브 받아쓰기 앱입니다.** 소스는 GitHub에서 GPL-3.0으로 공개되어 있고, 업데이트가 포함된 서명 앱은 1회 결제입니다. iPhone·iPad 앱은 별도입니다. 이 리뷰는 저장소, 웹사이트, 스토어 정보를 바탕으로 하며 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "VoiceInk는 내 음성을 클라우드로 보내나요?",
        "answer": "로컬 음성 모델을 쓰면 음성은 Mac에서 변환됩니다. 클라우드 받아쓰기와 AI 다듬기는 선택 사항이며, 제공업체 키를 추가하고 선택했을 때만 작동합니다.",
        "bullets": [
          "macOS 15 이상이 필요하며, 로컬 모델은 Apple Silicon에서 가장 잘 동작합니다.",
          "Mac 1대에 25달러부터 1회 결제, 7일 무료 체험이 있습니다.",
          "iPhone·iPad 앱은 별도이며 Mac 라이선스는 Mac에만 적용됩니다."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "VoiceInk 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "하는 일",
        "anchor": "what-is-voiceink"
      },
      {
        "label": "Mac 앱과 iOS 앱",
        "anchor": "mac-and-ios"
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
            "text": "VoiceInk는 로컬 음성 모델로 모든 앱에 받아쓰는 Mac 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "단축키를 누르고 말하면 커서 위치에 텍스트가 나타납니다. 선택형 AI 단계로 글을 다듬거나 다시 쓸 수 있습니다."
          }
        ],
        "items": [
          "로컬 모델은 Whisper, Parakeet, SenseVoice이며 클라우드 제공업체는 선택입니다.",
          "소스 코드는 GPL-3.0이고 컴파일된 앱은 상용 라이선스로 판매됩니다.",
          "확인한 최신 버전은 v2.30으로 2026년 12월 8일에 공개되었습니다.",
          "가격은 1대 25달러, 2대 39달러, 3대 49달러, 10대 159달러이며 1회 결제입니다.",
          "macOS 15 이상이 필요하며 Intel Mac에서는 클라우드 변환이 권장됩니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "VoiceInk 받기",
        "content": [
          "**웹사이트에서 7일 체험판을 내려받거나, Homebrew로 설치하거나, 공개된 소스로 직접 빌드할 수 있습니다.** iPhone·iPad 버전은 App Store의 별도 앱입니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[tryvoiceink.com](https://tryvoiceink.com)"
          },
          {
            "항목": "Mac 다운로드(체험판)",
            "링크": "[VoiceInk download](https://tryvoiceink.com)"
          },
          {
            "항목": "Homebrew",
            "링크": "[Homebrew cask](https://formulae.brew.sh/cask/voiceink)"
          },
          {
            "항목": "iPhone·iPad",
            "링크": "[App Store](https://apps.apple.com/us/app/voiceink-ai-dictation/id6751431158)"
          },
          {
            "항목": "소스 코드",
            "링크": "[VoiceInk on GitHub](https://github.com/Beingpax/VoiceInk)"
          },
          {
            "항목": "릴리스 노트",
            "링크": "[VoiceInk releases](https://github.com/Beingpax/VoiceInk/releases)"
          },
          {
            "항목": "요금제와 가격",
            "링크": "[tryvoiceink.com/#pricing](https://tryvoiceink.com/#pricing)"
          }
        ],
        "note": "최소 요구 사양은 macOS 15입니다. 웹사이트는 Intel Mac에서 클라우드 변환을 권하고, Apple 음성 엔진은 macOS 26 이상이 필요하다고 안내합니다. 내려받는 크기는 고른 모델에 따라 다릅니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "VoiceInk"
        ],
        "rows": [
          {
            "항목": "버전",
            "VoiceInk": "2.30(Mac), 1.43(iOS)"
          },
          {
            "항목": "최근 업데이트",
            "VoiceInk": "2026년 12월 21일(저장소)"
          },
          {
            "항목": "라이선스",
            "VoiceInk": "소스 GPL-3.0, 컴파일 앱은 상용"
          },
          {
            "항목": "플랫폼",
            "VoiceInk": "macOS 15 이상, iPhone·iPad 별도"
          },
          {
            "항목": "처리 방식",
            "VoiceInk": "로컬 모델, 클라우드 선택"
          },
          {
            "항목": "가격",
            "VoiceInk": "25~49달러 1회, 10대 159달러"
          },
          {
            "항목": "개발자",
            "VoiceInk": "Pax(개인 개발자)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-voiceink",
        "title": "VoiceInk가 하는 일",
        "content": [
          "**VoiceInk는 단축키를 누르는 동안 녹음하고, 음성을 받아 적어 사용 중인 앱에 붙여 넣습니다.** 편집기, 브라우저, 터미널, 채팅 입력창에서 쓸 수 있습니다.",
          "모드를 쓰면 앱이나 웹사이트별로 설정을 다르게 적용할 수 있습니다. 개인 사전과 텍스트 치환으로 이름과 표현을 원하는 표기로 유지합니다.",
          "선택형 AI 다듬기는 군말 제거, 서식 정리, 선택 영역 다시 쓰기를 할 수 있습니다. 직접 설정한 클라우드 제공업체나 로컬 옵션을 사용합니다."
        ]
      },
      "details": {
        "id": "mac-and-ios",
        "title": "Mac 앱과 iOS 앱",
        "content": [
          "**Mac 앱과 iPhone 앱은 가격도 따로인 별개의 제품입니다.** Mac 라이선스는 iPhone이나 iPad에 적용되지 않습니다."
        ],
        "columns": [
          "항목",
          "Mac 앱",
          "iPhone·iPad 앱"
        ],
        "rows": [
          {
            "항목": "플랫폼",
            "Mac 앱": "macOS 15 이상",
            "iPhone·iPad 앱": "iOS·iPadOS 17 이상"
          },
          {
            "항목": "가격",
            "Mac 앱": "25~49달러 1회",
            "iPhone·iPad 앱": "베타 중 무료, 이후 1회 결제"
          },
          {
            "항목": "음성 모델",
            "Mac 앱": "로컬 또는 클라우드",
            "iPhone·iPad 앱": "기기 내 또는 선택형 클라우드"
          },
          {
            "항목": "확인한 버전",
            "Mac 앱": "2.30",
            "iPhone·iPad 앱": "1.43(App Store)"
          },
          {
            "항목": "배포",
            "Mac 앱": "웹사이트, Homebrew, 소스",
            "iPhone·iPad 앱": "App Store"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**로컬 변환은 음성을 Mac 안에 두지만, 클라우드 옵션은 선택한 제공업체로 데이터를 보냅니다.** PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다."
        ],
        "items": [
          "개인정보 처리방침에 따르면 받아 적은 글, 다듬은 텍스트, 선택형 녹음 파일은 기기에 저장됩니다.",
          "클라우드 받아쓰기는 선택한 제공업체로 음성을 보내고, AI 다듬기는 받아 적은 텍스트를 보냅니다.",
          "클립보드나 창 내용은 해당 컨텍스트 기능을 켰을 때만 전송됩니다.",
          "방침에 따르면 API 키는 기기 키체인에 저장되며 VoiceInk 서버로 전송되지 않습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "VoiceInk와 대안 비교",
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
            "도구": "VoiceInk",
            "이럴 때 선택": "오픈소스 Mac 받아쓰기를 원할 때",
            "가격": "25~49달러 1회"
          },
          {
            "도구": "[Handy](/ko/power-local-llm/handy-review)",
            "이럴 때 선택": "모든 앱에 쓰는 무료 데스크톱 받아쓰기를 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[FluidVoice](/ko/power-local-llm/fluidvoice-review)",
            "이럴 때 선택": "로컬 모델을 쓰는 다른 Mac 받아쓰기 앱을 원할 때",
            "가격": "리뷰 참조"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "VoiceInk 가격은 얼마인가요?",
            "a": "Mac 앱은 1회 결제입니다. 1대 25달러, 2대 39달러, 3대 49달러, 10대 159달러이며 7일 체험과 14일 환불 기간이 있습니다."
          },
          {
            "q": "VoiceInk는 오픈소스인가요?",
            "a": "소스 코드는 GitHub에서 GPL-3.0으로 공개되어 무료로 빌드할 수 있습니다. 자동 업데이트와 지원이 포함된 서명 앱은 상용 라이선스로 판매됩니다."
          },
          {
            "q": "VoiceInk는 오프라인에서 되나요?",
            "a": "네. Whisper나 Parakeet 같은 로컬 모델을 내려받고 AI 다듬기를 끄거나 로컬 옵션으로 두면 됩니다."
          },
          {
            "q": "iPhone 앱이 있나요?",
            "a": "네. iOS·iPadOS 17 이상용 App Store 별도 앱이며, Mac 라이선스는 적용되지 않습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "VoiceInk는 로컬 모델 받아쓰기, 읽을 수 있는 소스 코드, 1회 결제 가격을 원하는 Mac 사용자에게 맞습니다.",
          "유의할 점은 macOS 15가 필요하고, Intel Mac에서는 클라우드가 권장되며, iPhone 앱은 따로 구매해야 하고, 웹사이트에 회사 소재 국가가 없다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/Beingpax/VoiceInk) — README, 라이선스, API.",
          "[Releases](https://github.com/Beingpax/VoiceInk/releases) — 버전 v2.30.",
          "[App Store](https://apps.apple.com/us/app/voiceink-ai-dictation/id6751431158) — 버전 1.43.",
          "[tryvoiceink.com](https://tryvoiceink.com) — 가격, FAQ, iOS 페이지.",
          "[Terms](https://tryvoiceink.com/terms) — 라이선스 약관.",
          "[Privacy policy](https://tryvoiceink.com/privacy) — 데이터 처리."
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
