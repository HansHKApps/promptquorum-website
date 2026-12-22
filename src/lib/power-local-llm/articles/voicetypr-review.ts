// VoiceTypr Review: open-source dictation for Mac and Windows with local Whisper and Parakeet models and a one-time price
// Slug: voicetypr-review
// Facts read 2026-12-22 from the GitHub repository (README, LICENSE, releases, API), voicetypr.com (home, privacy policy of 2026-12-04, terms of 2026-11-18). Not hands-on tested, no network capture.
// Stale-project warning is OFF (release 2.1.0 on 2026-12-15, last commit 2026-12-22). HQ US from the terms (Ideaplexa LLC, Wyoming law).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/voicetypr-review-hero-en.webp",
    "title": "VoiceTypr Review: Offline Dictation for Mac and Windows, Pay Once",
    "seoTitle": "VoiceTypr Review: Offline Dictation, AGPL-3.0, $39",
    "intro": "VoiceTypr is a dictation app for macOS and Windows. You press a shortcut, speak, and the text is inserted into the active app, using a Whisper or Parakeet model on your computer by default. This review covers price, privacy limits and alternatives.",
    "metaDescription": "VoiceTypr is a Mac and Windows dictation app with local Whisper and Parakeet models, AGPL-3.0 source and a one-time price from $39. Sources checked.",
    "twitterDescription": "VoiceTypr review: Mac and Windows dictation with local models, a one-time price and optional cloud features. Sources checked, not hands-on tested.",
    "audience": "People on Mac or Windows who want to dictate into any app with transcription on the computer and a one-time price, and who want to know which settings send data out.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "voicetypr review",
    "targetKeywords": [
      "voicetypr review",
      "offline dictation app mac windows",
      "open source dictation one-time price",
      "wispr flow alternative",
      "local speech to text dictation"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**VoiceTypr is a dictation app for macOS and Windows that transcribes on your computer by default and inserts the text into the app you are using.** It uses Whisper and Parakeet models, the source is AGPL-3.0 and the app costs a one-time $39 or more after a 7-day trial. This review is based on the repository and the website, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does VoiceTypr send my audio to the cloud?",
        "answer": "Not by default. According to the project, speech recognition with a downloaded Whisper or Parakeet model runs on the computer. Audio is only sent out if you select a cloud speech provider or another VoiceTypr machine on your network.",
        "bullets": [
          "AGPL-3.0 source; $39 for one device, $69 for two, $99 for four, one time, after a 7-day trial.",
          "Local Whisper and Parakeet models; cloud speech-to-text and AI formatting are optional.",
          "Crash reports and usage analytics are on by default and can be switched off.",
          "Latest release read: 2.1.0, published on 15 December 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get VoiceTypr",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-voicetypr"
      },
      {
        "label": "Models and Limits",
        "anchor": "models-and-limits"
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
            "text": "VoiceTypr is a Mac and Windows dictation app that transcribes on the computer by default and costs a one-time price after a 7-day trial."
          },
          {
            "type": "plain-terms",
            "text": "You press a shortcut, speak, and the text is inserted at the cursor. Optional features send audio or text to a cloud provider or to another computer."
          }
        ],
        "items": [
          "Local models: Whisper on Mac and Windows, Parakeet on Apple Silicon and on supported Windows x64 PCs.",
          "Optional cloud speech-to-text: Soniox, OpenAI, Groq, Deepgram and Cohere.",
          "One-time prices: $39, $69 or $99 for 1, 2 or 4 devices; 7-day trial without a card.",
          "Crash reporting and usage analytics are on by default; the privacy policy says both can be switched off.",
          "Latest release read: 2.1.0, published on 15 December 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get VoiceTypr",
        "content": [
          "**Download VoiceTypr from the website or the GitHub release, or on Windows from the Microsoft Store.** The Mac builds are signed and notarized, for macOS 14 or later."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[voicetypr.com](https://voicetypr.com)"
          },
          {
            "Item": "Download",
            "Link": "[VoiceTypr download](https://voicetypr.com/download)"
          },
          {
            "Item": "Microsoft Store (Windows)",
            "Link": "[Microsoft Store](https://apps.microsoft.com/detail/9p8j3x9b2jg6)"
          },
          {
            "Item": "Source code",
            "Link": "[VoiceTypr on GitHub](https://github.com/ideaplexa/voicetypr)"
          },
          {
            "Item": "Changelog",
            "Link": "[VoiceTypr changelog](https://voicetypr.com/changelog)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Privacy policy](https://voicetypr.com/privacy)"
          }
        ],
        "note": "Windows needs 64-bit Windows 10 build 19041 or later, or Windows 11. Intel Macs get a legacy Whisper-only build; Apple Silicon is the main Mac target."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "VoiceTypr"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "VoiceTypr": "2.1.0"
          },
          {
            "Attribute": "Released",
            "VoiceTypr": "15 December 2026"
          },
          {
            "Attribute": "Last commit",
            "VoiceTypr": "22 December 2026"
          },
          {
            "Attribute": "Licence",
            "VoiceTypr": "AGPL-3.0 source"
          },
          {
            "Attribute": "Platform",
            "VoiceTypr": "macOS 14+, Windows 10/11"
          },
          {
            "Attribute": "Price",
            "VoiceTypr": "$39, $69 or $99 one time"
          },
          {
            "Attribute": "Trial",
            "VoiceTypr": "7 days, no card"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-voicetypr",
        "title": "What VoiceTypr Does",
        "content": [
          "**VoiceTypr is a dictation tool that inserts the transcript into any app at the cursor.** It offers push-to-talk and toggle recording with a global shortcut, and a history of past dictations.",
          "A custom dictionary, corrections and snippets fix names and jargon. Optional spoken punctuation covers English, German, French, Spanish, Italian, Portuguese, Dutch and Polish.",
          "Other features are file transcription, Network Sharing between your own VoiceTypr installations, a command-line interface for scripts and AI agents, and optional AI formatting called Polish."
        ]
      },
      "details": {
        "id": "models-and-limits",
        "title": "Models and Limits",
        "content": [
          "**VoiceTypr runs Whisper and Parakeet models locally and can switch to cloud speech providers.** The website advertises 99 languages; which languages work depends on the model you pick."
        ],
        "columns": [
          "Item",
          "What the project says",
          "Limit"
        ],
        "rows": [
          {
            "Item": "Local models",
            "What the project says": "Whisper; Parakeet on Apple Silicon and Windows x64",
            "Limit": "Intel Macs: legacy Whisper-only build"
          },
          {
            "Item": "Cloud speech",
            "What the project says": "Soniox, OpenAI, Groq, Deepgram, Cohere",
            "Limit": "Audio goes to that provider"
          },
          {
            "Item": "Devices",
            "What the project says": "macOS and Windows",
            "Limit": "No Linux, no mobile app"
          },
          {
            "Item": "Licence",
            "What the project says": "Trial for 7 days, then a licence",
            "Limit": "CLI and hosting need trial or licence"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**Local transcription keeps the audio on the computer, but the app also uses the network.** The points below come from the privacy policy; PromptQuorum did not inspect the traffic."
        ],
        "items": [
          "The privacy policy says local transcription sends neither audio nor transcript to the VoiceTypr API or a speech provider.",
          "Trial and licence checks send a device hash; paid-licence requests can also include the licence key, app version and operating system.",
          "Crash and error reporting and usage analytics are enabled by default in release builds and can be turned off under General, Privacy and diagnostics.",
          "Built-in Polish, on by default for new installs without an AI provider of your own, sends the transcript text to Cloudflare Workers AI; it can be turned off in Settings.",
          "AI formatting with OpenAI, Anthropic, Gemini or a compatible endpoint sends the text to that provider."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "VoiceTypr vs. Alternatives",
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
            "Tool": "VoiceTypr",
            "Pick it when": "You want one dictation app on Mac and Windows with local models",
            "Price": "$39 to $99 once"
          },
          {
            "Tool": "[Handy](/power-local-llm/handy-review)",
            "Pick it when": "You want free desktop dictation on Mac, Windows or Linux",
            "Price": "Free"
          },
          {
            "Tool": "[VoiceInk](/power-local-llm/voiceink-review)",
            "Pick it when": "You only use a Mac and want a one-time-price dictation app",
            "Price": "One-time"
          },
          {
            "Tool": "[Murmure](/power-local-llm/murmure-review)",
            "Pick it when": "You want free dictation that runs on the CPU, for European languages",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is VoiceTypr free?",
            "a": "The source is AGPL-3.0, but the app has a 7-day free trial and then a one-time licence: $39 for one device, $69 for two and $99 for four, according to the website."
          },
          {
            "q": "Does VoiceTypr work offline?",
            "a": "Yes for transcription with a downloaded local model. Licence checks, update checks, optional cloud features and built-in Polish use the network."
          },
          {
            "q": "Does VoiceTypr have telemetry?",
            "a": "Crash and error reporting and usage analytics are on by default according to the privacy policy, and each can be switched off in the app."
          },
          {
            "q": "Which platforms does VoiceTypr run on?",
            "a": "macOS 14 or later and 64-bit Windows 10 or 11. There is no Linux or mobile version."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "VoiceTypr suits people on Mac or Windows who want one dictation app with local models, a one-time price and optional cloud features.",
          "The reservations: it is not free after the trial, crash reporting and analytics are on by default, built-in Polish sends text to a hosted service unless you turn it off, and there is no Linux or mobile version."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/ideaplexa/voicetypr) — README and licence.",
          "[Releases](https://github.com/ideaplexa/voicetypr/releases) — version 2.1.0.",
          "[Privacy policy](https://voicetypr.com/privacy) — data flows.",
          "[Terms](https://voicetypr.com/terms) — licence and governing law.",
          "[voicetypr.com](https://voicetypr.com) — features and prices."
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
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/voicetypr-review-hero-de.webp",
    "title": "VoiceTypr Test: Offline-Diktat für Mac und Windows, einmal zahlen",
    "seoTitle": "VoiceTypr Test: Offline-Diktat, AGPL-3.0, 39 $",
    "intro": "VoiceTypr ist eine Diktier-App für macOS und Windows. Sie drücken ein Tastenkürzel, sprechen, und der Text wird in die aktive App eingefügt, standardmäßig mit einem Whisper- oder Parakeet-Modell auf Ihrem Rechner. Der Test behandelt Preis, Datenschutzgrenzen und Alternativen.",
    "metaDescription": "VoiceTypr ist eine Diktier-App für Mac und Windows mit lokalen Whisper- und Parakeet-Modellen, AGPL-3.0-Quellcode und Einmalpreis ab 39 $. Quellen geprüft.",
    "twitterDescription": "VoiceTypr im Test: Diktat für Mac und Windows mit lokalen Modellen, Einmalpreis und optionalen Cloud-Funktionen. Quellen geprüft, nicht praktisch getestet.",
    "audience": "Nutzer von Mac oder Windows, die in jede App diktieren möchten, mit Transkription auf dem Rechner und Einmalpreis, und wissen wollen, welche Einstellungen Daten nach außen senden.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "voicetypr review",
    "targetKeywords": [
      "voicetypr test",
      "offline diktier app mac windows",
      "open source diktat einmalpreis",
      "wispr flow alternative",
      "lokale spracherkennung diktat"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**VoiceTypr ist eine Diktier-App für macOS und Windows, die standardmäßig auf Ihrem Rechner transkribiert und den Text in die gerade genutzte App einfügt.** Sie nutzt Whisper- und Parakeet-Modelle, der Quellcode steht unter AGPL-3.0, und die App kostet nach einer 7-tägigen Testphase einmalig ab 39 $. Der Test beruht auf Repository und Website, nicht auf praktischem Testen.",
    "quickAnswerTop": {
      "de": {
        "question": "Sendet VoiceTypr meine Audiodaten in die Cloud?",
        "answer": "Nicht standardmäßig. Laut Projekt läuft die Spracherkennung mit einem heruntergeladenen Whisper- oder Parakeet-Modell auf dem Rechner. Audio wird nur gesendet, wenn Sie einen Cloud-Sprachanbieter oder einen anderen VoiceTypr-Rechner im Netzwerk wählen.",
        "bullets": [
          "AGPL-3.0-Quellcode; 39 $ für ein Gerät, 69 $ für zwei, 99 $ für vier, einmalig, nach 7 Tagen Test.",
          "Lokale Whisper- und Parakeet-Modelle; Cloud-Spracherkennung und KI-Formatierung sind optional.",
          "Absturzberichte und Nutzungsanalysen sind standardmäßig an und lassen sich abschalten.",
          "Gelesene aktuelle Version: 2.1.0, veröffentlicht am 15. Dezember 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "VoiceTypr holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-voicetypr"
      },
      {
        "label": "Modelle und Grenzen",
        "anchor": "models-and-limits"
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
            "text": "VoiceTypr ist eine Diktier-App für Mac und Windows, die standardmäßig auf dem Rechner transkribiert und nach 7 Tagen Test einen Einmalpreis kostet."
          },
          {
            "type": "plain-terms",
            "text": "Sie drücken ein Tastenkürzel, sprechen, und der Text wird an der Cursorposition eingefügt. Optionale Funktionen senden Audio oder Text an einen Cloud-Anbieter oder einen anderen Rechner."
          }
        ],
        "items": [
          "Lokale Modelle: Whisper auf Mac und Windows, Parakeet auf Apple Silicon und auf unterstützten Windows-x64-PCs.",
          "Optionale Cloud-Spracherkennung: Soniox, OpenAI, Groq, Deepgram und Cohere.",
          "Einmalpreise: 39 $, 69 $ oder 99 $ für 1, 2 oder 4 Geräte; 7 Tage Test ohne Karte.",
          "Absturzberichte und Nutzungsanalysen sind standardmäßig an; laut Datenschutzerklärung lassen sich beide abschalten.",
          "Gelesene aktuelle Version: 2.1.0, veröffentlicht am 15. Dezember 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "VoiceTypr bekommen",
        "content": [
          "**Laden Sie VoiceTypr von der Website oder dem GitHub-Release herunter, unter Windows auch aus dem Microsoft Store.** Die Mac-Builds sind signiert und notarisiert, für macOS 14 oder neuer."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[voicetypr.com](https://voicetypr.com)"
          },
          {
            "Angebot": "Download",
            "Link": "[VoiceTypr download](https://voicetypr.com/download)"
          },
          {
            "Angebot": "Microsoft Store (Windows)",
            "Link": "[Microsoft Store](https://apps.microsoft.com/detail/9p8j3x9b2jg6)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[VoiceTypr on GitHub](https://github.com/ideaplexa/voicetypr)"
          },
          {
            "Angebot": "Änderungsprotokoll",
            "Link": "[VoiceTypr changelog](https://voicetypr.com/changelog)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Privacy policy](https://voicetypr.com/privacy)"
          }
        ],
        "note": "Windows braucht 64-Bit-Windows 10 ab Build 19041 oder Windows 11. Intel-Macs erhalten einen älteren Build nur mit Whisper; Apple Silicon ist das Hauptziel auf dem Mac."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "VoiceTypr"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "VoiceTypr": "2.1.0"
          },
          {
            "Merkmal": "Veröffentlicht",
            "VoiceTypr": "15. Dezember 2026"
          },
          {
            "Merkmal": "Letzter Commit",
            "VoiceTypr": "22. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "VoiceTypr": "AGPL-3.0-Quellcode"
          },
          {
            "Merkmal": "Plattform",
            "VoiceTypr": "macOS 14+, Windows 10/11"
          },
          {
            "Merkmal": "Preis",
            "VoiceTypr": "39 $, 69 $ oder 99 $ einmalig"
          },
          {
            "Merkmal": "Test",
            "VoiceTypr": "7 Tage, ohne Karte"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-voicetypr",
        "title": "Was VoiceTypr kann",
        "content": [
          "**VoiceTypr ist ein Diktierwerkzeug, das das Transkript an der Cursorposition in jede App einfügt.** Es bietet Push-to-talk und Umschalt-Aufnahme per globalem Tastenkürzel sowie einen Verlauf früherer Diktate.",
          "Ein eigenes Wörterbuch, Korrekturen und Textbausteine beheben Namen und Fachbegriffe. Optionale gesprochene Satzzeichen gibt es für Englisch, Deutsch, Französisch, Spanisch, Italienisch, Portugiesisch, Niederländisch und Polnisch.",
          "Weitere Funktionen sind Dateitranskription, Network Sharing zwischen Ihren eigenen VoiceTypr-Installationen, eine Kommandozeile für Skripte und KI-Agenten sowie die optionale KI-Formatierung Polish."
        ]
      },
      "details": {
        "id": "models-and-limits",
        "title": "Modelle und Grenzen",
        "content": [
          "**VoiceTypr führt Whisper- und Parakeet-Modelle lokal aus und kann auf Cloud-Sprachanbieter umschalten.** Die Website nennt 99 Sprachen; welche Sprachen funktionieren, hängt vom gewählten Modell ab."
        ],
        "columns": [
          "Punkt",
          "Laut Projekt",
          "Grenze"
        ],
        "rows": [
          {
            "Punkt": "Lokale Modelle",
            "Laut Projekt": "Whisper; Parakeet auf Apple Silicon und Windows x64",
            "Grenze": "Intel-Macs: älterer Build nur mit Whisper"
          },
          {
            "Punkt": "Cloud-Sprache",
            "Laut Projekt": "Soniox, OpenAI, Groq, Deepgram, Cohere",
            "Grenze": "Audio geht an diesen Anbieter"
          },
          {
            "Punkt": "Geräte",
            "Laut Projekt": "macOS und Windows",
            "Grenze": "Kein Linux, keine mobile App"
          },
          {
            "Punkt": "Lizenz",
            "Laut Projekt": "7 Tage Test, danach eine Lizenz",
            "Grenze": "CLI und Hosting brauchen Test oder Lizenz"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Die lokale Transkription hält das Audio auf dem Rechner, aber die App nutzt auch das Netz.** Die folgenden Punkte stammen aus der Datenschutzerklärung; PromptQuorum hat den Datenverkehr nicht geprüft."
        ],
        "items": [
          "Laut Datenschutzerklärung sendet die lokale Transkription weder Audio noch Transkript an die VoiceTypr-API oder einen Sprachanbieter.",
          "Test- und Lizenzprüfungen senden einen Geräte-Hash; bei bezahlten Lizenzen können auch Lizenzschlüssel, App-Version und Betriebssystem dazukommen.",
          "Absturz- und Fehlerberichte sowie Nutzungsanalysen sind in Release-Builds standardmäßig aktiv und lassen sich unter Allgemein, Datenschutz und Diagnose abschalten.",
          "Das integrierte Polish, für neue Installationen ohne eigenen KI-Anbieter standardmäßig an, sendet den Transkripttext an Cloudflare Workers AI; es lässt sich in den Einstellungen abschalten.",
          "KI-Formatierung mit OpenAI, Anthropic, Gemini oder einem kompatiblen Endpunkt sendet den Text an diesen Anbieter."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "VoiceTypr im Vergleich",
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
            "Tool": "VoiceTypr",
            "Wählen, wenn": "Sie eine Diktier-App für Mac und Windows mit lokalen Modellen möchten",
            "Preis": "39 bis 99 $ einmalig"
          },
          {
            "Tool": "[Handy](/de/power-local-llm/handy-review)",
            "Wählen, wenn": "Sie kostenloses Desktop-Diktat auf Mac, Windows oder Linux möchten",
            "Preis": "Kostenlos"
          },
          {
            "Tool": "[VoiceInk](/de/power-local-llm/voiceink-review)",
            "Wählen, wenn": "Sie nur einen Mac nutzen und eine Diktier-App zum Einmalpreis möchten",
            "Preis": "Einmalpreis"
          },
          {
            "Tool": "[Murmure](/de/power-local-llm/murmure-review)",
            "Wählen, wenn": "Sie kostenloses Diktat auf der CPU für europäische Sprachen möchten",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist VoiceTypr kostenlos?",
            "a": "Der Quellcode steht unter AGPL-3.0, doch die App hat 7 Tage Test und danach eine Einmallizenz: laut Website 39 $ für ein Gerät, 69 $ für zwei und 99 $ für vier."
          },
          {
            "q": "Funktioniert VoiceTypr offline?",
            "a": "Ja für die Transkription mit einem heruntergeladenen lokalen Modell. Lizenzprüfungen, Update-Prüfungen, optionale Cloud-Funktionen und das integrierte Polish nutzen das Netz."
          },
          {
            "q": "Hat VoiceTypr Telemetrie?",
            "a": "Absturz- und Fehlerberichte sowie Nutzungsanalysen sind laut Datenschutzerklärung standardmäßig an und lassen sich einzeln in der App abschalten."
          },
          {
            "q": "Auf welchen Plattformen läuft VoiceTypr?",
            "a": "macOS 14 oder neuer und 64-Bit-Windows 10 oder 11. Eine Linux- oder mobile Version gibt es nicht."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "VoiceTypr eignet sich für Nutzer von Mac oder Windows, die eine Diktier-App mit lokalen Modellen, Einmalpreis und optionalen Cloud-Funktionen wollen.",
          "Die Vorbehalte: Nach dem Test ist sie nicht kostenlos, Absturzberichte und Analysen sind standardmäßig an, das integrierte Polish sendet Text an einen gehosteten Dienst, solange Sie es nicht abschalten, und es gibt keine Linux- oder mobile Version."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/ideaplexa/voicetypr) — README und Lizenz.",
          "[Releases](https://github.com/ideaplexa/voicetypr/releases) — Version 2.1.0.",
          "[Privacy policy](https://voicetypr.com/privacy) — Datenflüsse.",
          "[Terms](https://voicetypr.com/terms) — Lizenz und anwendbares Recht.",
          "[voicetypr.com](https://voicetypr.com) — Funktionen und Preise."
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
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/voicetypr-review-hero-es.webp",
    "title": "Reseña de VoiceTypr: dictado sin conexión para Mac y Windows, pago único",
    "seoTitle": "Reseña de VoiceTypr: dictado sin conexión, AGPL-3.0",
    "intro": "VoiceTypr es una app de dictado para macOS y Windows. Pulsa un atajo, habla y el texto se inserta en la app activa, por defecto con un modelo Whisper o Parakeet en tu ordenador. La reseña trata precio, límites de privacidad y alternativas.",
    "metaDescription": "VoiceTypr es una app de dictado para Mac y Windows con modelos Whisper y Parakeet locales, código AGPL-3.0 y pago único desde 39 $. Fuentes revisadas.",
    "twitterDescription": "Reseña de VoiceTypr: dictado para Mac y Windows con modelos locales, pago único y funciones en la nube opcionales. Fuentes revisadas, sin prueba práctica.",
    "audience": "Usuarios de Mac o Windows que quieren dictar en cualquier app con transcripción en el ordenador y pago único, y saber qué ajustes envían datos al exterior.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "voicetypr review",
    "targetKeywords": [
      "reseña voicetypr",
      "app de dictado offline mac windows",
      "dictado código abierto pago único",
      "alternativa a wispr flow",
      "dictado local voz a texto"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**VoiceTypr es una app de dictado para macOS y Windows que transcribe por defecto en tu ordenador e inserta el texto en la app que estás usando.** Usa modelos Whisper y Parakeet, el código es AGPL-3.0 y la app cuesta un pago único desde 39 $ tras una prueba de 7 días. La reseña se basa en el repositorio y el sitio web, no en una prueba práctica.",
    "quickAnswerTop": {
      "es": {
        "question": "¿VoiceTypr envía mi audio a la nube?",
        "answer": "No por defecto. Según el proyecto, el reconocimiento con un modelo Whisper o Parakeet descargado se ejecuta en el ordenador. El audio solo sale si eliges un proveedor de voz en la nube u otro equipo con VoiceTypr en tu red.",
        "bullets": [
          "Código AGPL-3.0; 39 $ por un dispositivo, 69 $ por dos, 99 $ por cuatro, pago único, tras 7 días de prueba.",
          "Modelos Whisper y Parakeet locales; la voz en la nube y el formato con IA son opcionales.",
          "Los informes de fallos y la analítica de uso vienen activados y se pueden desactivar.",
          "Última versión leída: 2.1.0, publicada el 15 de diciembre de 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtener VoiceTypr",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-voicetypr"
      },
      {
        "label": "Modelos y límites",
        "anchor": "models-and-limits"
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
            "text": "VoiceTypr es una app de dictado para Mac y Windows que transcribe por defecto en el ordenador y cuesta un pago único tras 7 días de prueba."
          },
          {
            "type": "plain-terms",
            "text": "Pulsas un atajo, hablas y el texto se inserta en el cursor. Las funciones opcionales envían audio o texto a un proveedor en la nube o a otro equipo."
          }
        ],
        "items": [
          "Modelos locales: Whisper en Mac y Windows, Parakeet en Apple Silicon y en PC Windows x64 compatibles.",
          "Voz a texto opcional en la nube: Soniox, OpenAI, Groq, Deepgram y Cohere.",
          "Pagos únicos: 39 $, 69 $ o 99 $ por 1, 2 o 4 dispositivos; 7 días de prueba sin tarjeta.",
          "Los informes de fallos y la analítica de uso vienen activados; según la política de privacidad, ambos se pueden desactivar.",
          "Última versión leída: 2.1.0, publicada el 15 de diciembre de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener VoiceTypr",
        "content": [
          "**Descarga VoiceTypr desde el sitio web o la versión de GitHub, o en Windows desde Microsoft Store.** Las compilaciones para Mac están firmadas y notarizadas, para macOS 14 o posterior."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[voicetypr.com](https://voicetypr.com)"
          },
          {
            "Elemento": "Descarga",
            "Enlace": "[VoiceTypr download](https://voicetypr.com/download)"
          },
          {
            "Elemento": "Microsoft Store (Windows)",
            "Enlace": "[Microsoft Store](https://apps.microsoft.com/detail/9p8j3x9b2jg6)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[VoiceTypr on GitHub](https://github.com/ideaplexa/voicetypr)"
          },
          {
            "Elemento": "Registro de cambios",
            "Enlace": "[VoiceTypr changelog](https://voicetypr.com/changelog)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Privacy policy](https://voicetypr.com/privacy)"
          }
        ],
        "note": "Windows requiere Windows 10 de 64 bits compilación 19041 o posterior, o Windows 11. Los Mac Intel reciben una versión antigua solo con Whisper; Apple Silicon es el objetivo principal en Mac."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "VoiceTypr"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "VoiceTypr": "2.1.0"
          },
          {
            "Atributo": "Publicada",
            "VoiceTypr": "15 de diciembre de 2026"
          },
          {
            "Atributo": "Último commit",
            "VoiceTypr": "22 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "VoiceTypr": "Código AGPL-3.0"
          },
          {
            "Atributo": "Plataforma",
            "VoiceTypr": "macOS 14+, Windows 10/11"
          },
          {
            "Atributo": "Precio",
            "VoiceTypr": "39 $, 69 $ o 99 $ únicos"
          },
          {
            "Atributo": "Prueba",
            "VoiceTypr": "7 días, sin tarjeta"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-voicetypr",
        "title": "Qué hace VoiceTypr",
        "content": [
          "**VoiceTypr es una herramienta de dictado que inserta la transcripción en cualquier app, en el cursor.** Ofrece grabación con pulsar para hablar y con alternar mediante un atajo global, y un historial de dictados.",
          "Un diccionario propio, correcciones y fragmentos arreglan nombres y jerga. La puntuación hablada opcional cubre inglés, alemán, francés, español, italiano, portugués, neerlandés y polaco.",
          "Otras funciones son la transcripción de archivos, Network Sharing entre tus propias instalaciones de VoiceTypr, una interfaz de línea de comandos para scripts y agentes de IA, y el formato opcional con IA llamado Polish."
        ]
      },
      "details": {
        "id": "models-and-limits",
        "title": "Modelos y límites",
        "content": [
          "**VoiceTypr ejecuta modelos Whisper y Parakeet en local y puede cambiar a proveedores de voz en la nube.** El sitio anuncia 99 idiomas; cuáles funcionan depende del modelo elegido."
        ],
        "columns": [
          "Aspecto",
          "Según el proyecto",
          "Límite"
        ],
        "rows": [
          {
            "Aspecto": "Modelos locales",
            "Según el proyecto": "Whisper; Parakeet en Apple Silicon y Windows x64",
            "Límite": "Mac Intel: versión antigua solo Whisper"
          },
          {
            "Aspecto": "Voz en la nube",
            "Según el proyecto": "Soniox, OpenAI, Groq, Deepgram, Cohere",
            "Límite": "El audio va a ese proveedor"
          },
          {
            "Aspecto": "Dispositivos",
            "Según el proyecto": "macOS y Windows",
            "Límite": "Sin Linux ni app móvil"
          },
          {
            "Aspecto": "Licencia",
            "Según el proyecto": "Prueba de 7 días y luego licencia",
            "Límite": "CLI y alojamiento exigen prueba o licencia"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**La transcripción local mantiene el audio en el ordenador, pero la app también usa la red.** Los puntos siguientes proceden de la política de privacidad; PromptQuorum no inspeccionó el tráfico."
        ],
        "items": [
          "Según la política de privacidad, la transcripción local no envía audio ni texto a la API de VoiceTypr ni a un proveedor de voz.",
          "Las comprobaciones de prueba y licencia envían un hash del dispositivo; con licencia de pago pueden incluir también la clave, la versión de la app y el sistema operativo.",
          "Los informes de fallos y errores y la analítica de uso están activados por defecto en las versiones finales y se desactivan en General, Privacidad y diagnóstico.",
          "Polish integrado, activado por defecto en instalaciones nuevas sin proveedor de IA propio, envía el texto transcrito a Cloudflare Workers AI; se puede desactivar en Ajustes.",
          "El formato con IA mediante OpenAI, Anthropic, Gemini o un endpoint compatible envía el texto a ese proveedor."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "VoiceTypr frente a alternativas",
        "content": [
          "Estas herramientas de dictado también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "VoiceTypr",
            "Elígela si": "Quieres una app de dictado para Mac y Windows con modelos locales",
            "Precio": "39 a 99 $ únicos"
          },
          {
            "Herramienta": "[Handy](/es/power-local-llm/handy-review)",
            "Elígela si": "Quieres dictado de escritorio gratis en Mac, Windows o Linux",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[VoiceInk](/es/power-local-llm/voiceink-review)",
            "Elígela si": "Solo usas Mac y quieres una app de dictado de pago único",
            "Precio": "Pago único"
          },
          {
            "Herramienta": "[Murmure](/es/power-local-llm/murmure-review)",
            "Elígela si": "Quieres dictado gratis en la CPU para idiomas europeos",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿VoiceTypr es gratis?",
            "a": "El código es AGPL-3.0, pero la app tiene 7 días de prueba y luego una licencia única: según el sitio, 39 $ por un dispositivo, 69 $ por dos y 99 $ por cuatro."
          },
          {
            "q": "¿VoiceTypr funciona sin conexión?",
            "a": "Sí para la transcripción con un modelo local descargado. Las comprobaciones de licencia y actualización, las funciones opcionales en la nube y Polish integrado usan la red."
          },
          {
            "q": "¿VoiceTypr tiene telemetría?",
            "a": "Según la política de privacidad, los informes de fallos y la analítica de uso vienen activados y cada uno se puede desactivar en la app."
          },
          {
            "q": "¿En qué plataformas funciona VoiceTypr?",
            "a": "macOS 14 o posterior y Windows 10 u 11 de 64 bits. No hay versión para Linux ni móvil."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "VoiceTypr encaja con usuarios de Mac o Windows que quieren una app de dictado con modelos locales, pago único y funciones opcionales en la nube.",
          "Las reservas: tras la prueba no es gratis, los informes de fallos y la analítica vienen activados, Polish integrado envía texto a un servicio alojado salvo que lo desactives, y no hay versión para Linux ni móvil."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/ideaplexa/voicetypr) — README y licencia.",
          "[Releases](https://github.com/ideaplexa/voicetypr/releases) — versión 2.1.0.",
          "[Privacy policy](https://voicetypr.com/privacy) — flujos de datos.",
          "[Terms](https://voicetypr.com/terms) — licencia y ley aplicable.",
          "[voicetypr.com](https://voicetypr.com) — funciones y precios."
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
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/voicetypr-review-hero-fr.webp",
    "title": "Test de VoiceTypr : dictée hors ligne pour Mac et Windows, paiement unique",
    "seoTitle": "Test de VoiceTypr : dictée hors ligne, AGPL-3.0",
    "intro": "VoiceTypr est une appli de dictée pour macOS et Windows. Vous appuyez sur un raccourci, vous parlez, et le texte est inséré dans l’appli active, par défaut avec un modèle Whisper ou Parakeet sur votre ordinateur. Le test couvre le prix, les limites de confidentialité et les alternatives.",
    "metaDescription": "VoiceTypr est une appli de dictée pour Mac et Windows avec modèles Whisper et Parakeet locaux, code AGPL-3.0 et prix unique dès 39 $. Sources vérifiées.",
    "twitterDescription": "Test de VoiceTypr : dictée Mac et Windows avec modèles locaux, prix unique et fonctions cloud facultatives. Sources vérifiées, sans essai pratique.",
    "audience": "Utilisateurs de Mac ou Windows qui veulent dicter dans n’importe quelle appli, avec transcription sur l’ordinateur et prix unique, et savoir quels réglages envoient des données.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "voicetypr review",
    "targetKeywords": [
      "test voicetypr",
      "appli de dictée hors ligne mac windows",
      "dictée open source prix unique",
      "alternative à wispr flow",
      "dictée vocale locale"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**VoiceTypr est une appli de dictée pour macOS et Windows qui transcrit par défaut sur votre ordinateur et insère le texte dans l’appli que vous utilisez.** Elle emploie des modèles Whisper et Parakeet, le code est sous AGPL-3.0 et l’appli coûte un prix unique dès 39 $ après 7 jours d’essai. Le test repose sur le dépôt et le site, pas sur un essai pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "VoiceTypr envoie-t-il mon audio dans le cloud ?",
        "answer": "Pas par défaut. Selon le projet, la reconnaissance avec un modèle Whisper ou Parakeet téléchargé s’exécute sur l’ordinateur. L’audio ne part que si vous choisissez un fournisseur vocal cloud ou un autre poste VoiceTypr de votre réseau.",
        "bullets": [
          "Code AGPL-3.0 ; 39 $ pour un appareil, 69 $ pour deux, 99 $ pour quatre, en une fois, après 7 jours d’essai.",
          "Modèles Whisper et Parakeet locaux ; la voix dans le cloud et la mise en forme par IA sont facultatives.",
          "Les rapports de plantage et les statistiques d’usage sont activés par défaut et peuvent être coupés.",
          "Dernière version lue : 2.1.0, publiée le 15 décembre 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir VoiceTypr",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce qu’elle fait",
        "anchor": "what-is-voicetypr"
      },
      {
        "label": "Modèles et limites",
        "anchor": "models-and-limits"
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
            "text": "VoiceTypr est une appli de dictée Mac et Windows qui transcrit par défaut sur l’ordinateur et coûte un prix unique après 7 jours d’essai."
          },
          {
            "type": "plain-terms",
            "text": "Vous appuyez sur un raccourci, vous parlez, et le texte est inséré au curseur. Des fonctions facultatives envoient audio ou texte à un fournisseur cloud ou à un autre ordinateur."
          }
        ],
        "items": [
          "Modèles locaux : Whisper sur Mac et Windows, Parakeet sur Apple Silicon et sur les PC Windows x64 compatibles.",
          "Reconnaissance vocale cloud facultative : Soniox, OpenAI, Groq, Deepgram et Cohere.",
          "Prix uniques : 39 $, 69 $ ou 99 $ pour 1, 2 ou 4 appareils ; 7 jours d’essai sans carte.",
          "Rapports de plantage et statistiques d’usage activés par défaut ; selon la politique de confidentialité, les deux peuvent être coupés.",
          "Dernière version lue : 2.1.0, publiée le 15 décembre 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir VoiceTypr",
        "content": [
          "**Téléchargez VoiceTypr depuis le site ou la version GitHub, ou sous Windows depuis le Microsoft Store.** Les versions Mac sont signées et notariées, pour macOS 14 ou plus récent."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[voicetypr.com](https://voicetypr.com)"
          },
          {
            "Élément": "Téléchargement",
            "Lien": "[VoiceTypr download](https://voicetypr.com/download)"
          },
          {
            "Élément": "Microsoft Store (Windows)",
            "Lien": "[Microsoft Store](https://apps.microsoft.com/detail/9p8j3x9b2jg6)"
          },
          {
            "Élément": "Code source",
            "Lien": "[VoiceTypr on GitHub](https://github.com/ideaplexa/voicetypr)"
          },
          {
            "Élément": "Journal des modifications",
            "Lien": "[VoiceTypr changelog](https://voicetypr.com/changelog)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Privacy policy](https://voicetypr.com/privacy)"
          }
        ],
        "note": "Windows demande Windows 10 64 bits build 19041 ou plus récent, ou Windows 11. Les Mac Intel reçoivent une ancienne version limitée à Whisper ; Apple Silicon est la cible principale sur Mac."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "VoiceTypr"
        ],
        "rows": [
          {
            "Critère": "Version",
            "VoiceTypr": "2.1.0"
          },
          {
            "Critère": "Publiée",
            "VoiceTypr": "15 décembre 2026"
          },
          {
            "Critère": "Dernier commit",
            "VoiceTypr": "22 décembre 2026"
          },
          {
            "Critère": "Licence",
            "VoiceTypr": "Code AGPL-3.0"
          },
          {
            "Critère": "Plateforme",
            "VoiceTypr": "macOS 14+, Windows 10/11"
          },
          {
            "Critère": "Prix",
            "VoiceTypr": "39 $, 69 $ ou 99 $ en une fois"
          },
          {
            "Critère": "Essai",
            "VoiceTypr": "7 jours, sans carte"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-voicetypr",
        "title": "Ce que fait VoiceTypr",
        "content": [
          "**VoiceTypr est un outil de dictée qui insère la transcription au curseur dans n’importe quelle appli.** Il propose l’enregistrement en appui prolongé ou en bascule avec un raccourci global, et un historique des dictées.",
          "Un dictionnaire personnel, des corrections et des extraits règlent noms et jargon. La ponctuation dictée facultative couvre l’anglais, l’allemand, le français, l’espagnol, l’italien, le portugais, le néerlandais et le polonais.",
          "Autres fonctions : transcription de fichiers, Network Sharing entre vos propres installations VoiceTypr, une ligne de commande pour scripts et agents d’IA, et la mise en forme par IA facultative appelée Polish."
        ]
      },
      "details": {
        "id": "models-and-limits",
        "title": "Modèles et limites",
        "content": [
          "**VoiceTypr exécute des modèles Whisper et Parakeet en local et peut passer à des fournisseurs vocaux cloud.** Le site annonce 99 langues ; les langues disponibles dépendent du modèle choisi."
        ],
        "columns": [
          "Point",
          "Selon le projet",
          "Limite"
        ],
        "rows": [
          {
            "Point": "Modèles locaux",
            "Selon le projet": "Whisper ; Parakeet sur Apple Silicon et Windows x64",
            "Limite": "Mac Intel : ancienne version Whisper seul"
          },
          {
            "Point": "Voix cloud",
            "Selon le projet": "Soniox, OpenAI, Groq, Deepgram, Cohere",
            "Limite": "L’audio part chez ce fournisseur"
          },
          {
            "Point": "Appareils",
            "Selon le projet": "macOS et Windows",
            "Limite": "Ni Linux ni appli mobile"
          },
          {
            "Point": "Licence",
            "Selon le projet": "Essai de 7 jours, puis licence",
            "Limite": "CLI et hébergement exigent essai ou licence"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**La transcription locale garde l’audio sur l’ordinateur, mais l’appli utilise aussi le réseau.** Les points suivants viennent de la politique de confidentialité ; PromptQuorum n’a pas inspecté le trafic."
        ],
        "items": [
          "Selon la politique de confidentialité, la transcription locale n’envoie ni audio ni texte à l’API de VoiceTypr ni à un fournisseur vocal.",
          "Les vérifications d’essai et de licence envoient une empreinte de l’appareil ; avec une licence payante, elles peuvent aussi inclure la clé, la version de l’appli et le système.",
          "Les rapports de plantage et d’erreur et les statistiques d’usage sont activés par défaut dans les versions finales et se coupent dans Général, Confidentialité et diagnostics.",
          "Polish intégré, activé par défaut sur les nouvelles installations sans fournisseur d’IA personnel, envoie le texte transcrit à Cloudflare Workers AI ; il se coupe dans les réglages.",
          "La mise en forme par IA avec OpenAI, Anthropic, Gemini ou un point d’accès compatible envoie le texte à ce fournisseur."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "VoiceTypr face aux alternatives",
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
            "Outil": "VoiceTypr",
            "À choisir si": "Vous voulez une appli de dictée Mac et Windows avec modèles locaux",
            "Prix": "39 à 99 $ en une fois"
          },
          {
            "Outil": "[Handy](/fr/power-local-llm/handy-review)",
            "À choisir si": "Vous voulez une dictée de bureau gratuite sur Mac, Windows ou Linux",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[VoiceInk](/fr/power-local-llm/voiceink-review)",
            "À choisir si": "Vous n’avez qu’un Mac et voulez une dictée à prix unique",
            "Prix": "Prix unique"
          },
          {
            "Outil": "[Murmure](/fr/power-local-llm/murmure-review)",
            "À choisir si": "Vous voulez une dictée gratuite sur processeur pour les langues européennes",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "VoiceTypr est-il gratuit ?",
            "a": "Le code est sous AGPL-3.0, mais l’appli offre 7 jours d’essai puis une licence unique : selon le site, 39 $ pour un appareil, 69 $ pour deux et 99 $ pour quatre."
          },
          {
            "q": "VoiceTypr fonctionne-t-il hors ligne ?",
            "a": "Oui pour la transcription avec un modèle local téléchargé. Les vérifications de licence et de mise à jour, les fonctions cloud facultatives et Polish intégré utilisent le réseau."
          },
          {
            "q": "VoiceTypr a-t-il de la télémétrie ?",
            "a": "Selon la politique de confidentialité, les rapports de plantage et les statistiques d’usage sont activés par défaut, et chacun peut être coupé dans l’appli."
          },
          {
            "q": "Sur quelles plateformes VoiceTypr fonctionne-t-il ?",
            "a": "macOS 14 ou plus récent et Windows 10 ou 11 en 64 bits. Il n’existe pas de version Linux ni mobile."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "VoiceTypr convient aux utilisateurs de Mac ou Windows qui veulent une appli de dictée avec modèles locaux, prix unique et fonctions cloud facultatives.",
          "Les réserves : elle n’est pas gratuite après l’essai, les rapports de plantage et statistiques sont activés par défaut, Polish intégré envoie du texte à un service hébergé tant que vous ne le coupez pas, et il n’y a ni version Linux ni mobile."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/ideaplexa/voicetypr) — README et licence.",
          "[Releases](https://github.com/ideaplexa/voicetypr/releases) — version 2.1.0.",
          "[Privacy policy](https://voicetypr.com/privacy) — flux de données.",
          "[Terms](https://voicetypr.com/terms) — licence et droit applicable.",
          "[voicetypr.com](https://voicetypr.com) — fonctions et prix."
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
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/voicetypr-review-hero-ja.webp",
    "title": "VoiceTyprレビュー：Mac・Windows向けオフライン音声入力、買い切り",
    "seoTitle": "VoiceTyprレビュー：オフライン音声入力、AGPL-3.0",
    "intro": "VoiceTyprはmacOSとWindows向けの音声入力アプリです。ショートカットを押して話すと、使用中のアプリにテキストが入力されます。標準ではお使いのコンピューター上のWhisperまたはParakeetモデルを使います。価格、プライバシー上の限界、代替ツールを解説します。",
    "metaDescription": "VoiceTyprは、ローカルのWhisper・Parakeetモデル、AGPL-3.0のソース、39ドルからの買い切り価格を備えたMac・Windows用音声入力アプリ。情報源を確認済み。",
    "twitterDescription": "VoiceTyprレビュー：ローカルモデルと買い切り価格、任意のクラウド機能を備えたMac・Windows用音声入力。情報源を確認済みで、実機テストは未実施です。",
    "audience": "MacまたはWindowsで、コンピューター上で文字起こしし、買い切り価格で、どのアプリにも音声入力したい人と、どの設定でデータが外部に送られるかを知りたい人。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "voicetypr review",
    "targetKeywords": [
      "voicetypr レビュー",
      "オフライン 音声入力 mac windows",
      "オープンソース 音声入力 買い切り",
      "wispr flow 代替",
      "ローカル 音声認識 ディクテーション"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**VoiceTyprは、標準ではコンピューター上で文字起こしし、使用中のアプリにテキストを入力するmacOS・Windows向けの音声入力アプリです。** WhisperとParakeetのモデルを使い、ソースはAGPL-3.0で、7日間の試用後は39ドルからの買い切りです。このレビューはリポジトリとウェブサイトに基づき、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "VoiceTyprは音声をクラウドに送りますか？",
        "answer": "標準では送りません。プロジェクトによると、ダウンロード済みのWhisperまたはParakeetモデルでの音声認識はコンピューター上で動きます。クラウドの音声認識事業者やネットワーク上の別のVoiceTypr機を選んだ場合に限り、音声が外に出ます。",
        "bullets": [
          "ソースはAGPL-3.0。7日間の試用後、1台39ドル、2台69ドル、4台99ドルの買い切り。",
          "ローカルのWhisper・Parakeetモデル。クラウド音声認識とAI整形は任意。",
          "クラッシュレポートと利用状況の分析は標準でオンで、オフにできます。",
          "確認した最新リリース：2.1.0（2026年12月15日公開）。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "VoiceTyprの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-voicetypr"
      },
      {
        "label": "モデルと制限",
        "anchor": "models-and-limits"
      },
      {
        "label": "プライバシーと制限",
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
            "text": "VoiceTyprは、標準ではコンピューター上で文字起こしし、7日間の試用後は買い切り価格になるMac・Windows用音声入力アプリです。"
          },
          {
            "type": "plain-terms",
            "text": "ショートカットを押して話すと、カーソル位置にテキストが入力されます。任意の機能では、音声またはテキストがクラウド事業者や別のコンピューターに送られます。"
          }
        ],
        "items": [
          "ローカルモデル：MacとWindowsではWhisper、Apple Siliconと対応するWindows x64のPCではParakeet。",
          "任意のクラウド音声認識：Soniox、OpenAI、Groq、Deepgram、Cohere。",
          "買い切り価格：1台39ドル、2台69ドル、4台99ドル。カード不要の7日間試用。",
          "クラッシュレポートと利用状況の分析は標準でオン。プライバシーポリシーによれば、どちらもオフにできます。",
          "確認した最新リリース：2.1.0（2026年12月15日公開）。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "VoiceTyprを入手する",
        "content": [
          "**VoiceTyprはウェブサイトまたはGitHubのリリースから、WindowsではMicrosoft Storeからも入手できます。** Mac版は署名・公証済みで、macOS 14以降が必要です。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "ウェブサイト",
            "リンク": "[voicetypr.com](https://voicetypr.com)"
          },
          {
            "項目": "ダウンロード",
            "リンク": "[VoiceTypr download](https://voicetypr.com/download)"
          },
          {
            "項目": "Microsoft Store（Windows）",
            "リンク": "[Microsoft Store](https://apps.microsoft.com/detail/9p8j3x9b2jg6)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[VoiceTypr on GitHub](https://github.com/ideaplexa/voicetypr)"
          },
          {
            "項目": "変更履歴",
            "リンク": "[VoiceTypr changelog](https://voicetypr.com/changelog)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[Privacy policy](https://voicetypr.com/privacy)"
          }
        ],
        "note": "Windowsは64ビットのWindows 10（ビルド19041以降）またはWindows 11が必要です。Intel Mac向けはWhisperのみの旧ビルドで、Macの主対象はApple Siliconです。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "VoiceTypr"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "VoiceTypr": "2.1.0"
          },
          {
            "項目": "公開日",
            "VoiceTypr": "2026年12月15日"
          },
          {
            "項目": "最新コミット",
            "VoiceTypr": "2026年12月22日"
          },
          {
            "項目": "ライセンス",
            "VoiceTypr": "ソースはAGPL-3.0"
          },
          {
            "項目": "対応環境",
            "VoiceTypr": "macOS 14以降、Windows 10/11"
          },
          {
            "項目": "価格",
            "VoiceTypr": "39ドル・69ドル・99ドル（買い切り）"
          },
          {
            "項目": "試用",
            "VoiceTypr": "7日間、カード不要"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-voicetypr",
        "title": "VoiceTyprでできること",
        "content": [
          "**VoiceTyprは、文字起こしをカーソル位置のどのアプリにも入力する音声入力ツールです。** グローバルショートカットによる押して話す方式と切り替え方式の録音、過去の音声入力の履歴があります。",
          "独自辞書、修正、スニペットで名前や専門用語を直せます。任意の音声句読点は、英語、ドイツ語、フランス語、スペイン語、イタリア語、ポルトガル語、オランダ語、ポーランド語に対応します。",
          "ほかに、ファイルの文字起こし、自分のVoiceTypr間のNetwork Sharing、スクリプトやAIエージェント向けのコマンドライン、任意のAI整形機能Polishがあります。"
        ]
      },
      "details": {
        "id": "models-and-limits",
        "title": "モデルと制限",
        "content": [
          "**VoiceTyprはWhisperとParakeetのモデルをローカルで動かし、クラウドの音声認識に切り替えることもできます。** サイトでは99言語とされていますが、使える言語は選ぶモデルで決まります。"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明",
          "制限"
        ],
        "rows": [
          {
            "項目": "ローカルモデル",
            "プロジェクトの説明": "Whisper。Apple SiliconとWindows x64ではParakeet",
            "制限": "Intel Mac：Whisperのみの旧ビルド"
          },
          {
            "項目": "クラウド音声",
            "プロジェクトの説明": "Soniox、OpenAI、Groq、Deepgram、Cohere",
            "制限": "音声はその事業者に送られる"
          },
          {
            "項目": "対応端末",
            "プロジェクトの説明": "macOSとWindows",
            "制限": "Linuxとモバイルアプリはなし"
          },
          {
            "項目": "ライセンス",
            "プロジェクトの説明": "7日間試用、その後ライセンス",
            "制限": "CLIとホスティングは試用かライセンスが必要"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**ローカルの文字起こしでは音声はコンピューター上に残りますが、アプリはネットワークも使います。** 以下の点はプライバシーポリシーに基づいており、PromptQuorumは通信内容を調べていません。"
        ],
        "items": [
          "プライバシーポリシーによれば、ローカルの文字起こしは音声も文字起こしもVoiceTypr APIや音声認識事業者に送りません。",
          "試用とライセンスの確認ではデバイスのハッシュが送られ、有料ライセンスではライセンスキー、アプリのバージョン、OSも含まれることがあります。",
          "クラッシュ・エラー報告と利用状況の分析は、リリース版では標準で有効で、「一般」の「プライバシーと診断」でオフにできます。",
          "内蔵Polishは、独自のAI事業者を設定していない新規インストールで標準でオンとなり、文字起こしテキストをCloudflare Workers AIに送ります。設定でオフにできます。",
          "OpenAI、Anthropic、Gemini、互換エンドポイントによるAI整形では、テキストがその事業者に送られます。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "VoiceTyprと代替ツール",
        "content": [
          "次の音声入力ツールもディレクトリに掲載しています。"
        ],
        "columns": [
          "ツール",
          "選ぶ場面",
          "価格"
        ],
        "rows": [
          {
            "ツール": "VoiceTypr",
            "選ぶ場面": "ローカルモデルを使うMac・Windows両対応の音声入力アプリがほしい",
            "価格": "39〜99ドル（買い切り）"
          },
          {
            "ツール": "[Handy](/ja/power-local-llm/handy-review)",
            "選ぶ場面": "Mac・Windows・Linuxで無料のデスクトップ音声入力がほしい",
            "価格": "無料"
          },
          {
            "ツール": "[VoiceInk](/ja/power-local-llm/voiceink-review)",
            "選ぶ場面": "Macだけを使い、買い切りの音声入力アプリがほしい",
            "価格": "買い切り"
          },
          {
            "ツール": "[Murmure](/ja/power-local-llm/murmure-review)",
            "選ぶ場面": "欧州言語向けにCPUで動く無料の音声入力がほしい",
            "価格": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "VoiceTyprは無料ですか？",
            "a": "ソースはAGPL-3.0ですが、アプリは7日間の試用の後、買い切りライセンスが必要です。サイトによれば1台39ドル、2台69ドル、4台99ドルです。"
          },
          {
            "q": "VoiceTyprはオフラインで動きますか？",
            "a": "ダウンロード済みのローカルモデルでの文字起こしは動きます。ライセンス確認、更新確認、任意のクラウド機能、内蔵Polishはネットワークを使います。"
          },
          {
            "q": "VoiceTyprにテレメトリーはありますか？",
            "a": "プライバシーポリシーによれば、クラッシュ・エラー報告と利用状況の分析は標準でオンで、アプリ内でそれぞれオフにできます。"
          },
          {
            "q": "VoiceTyprはどのプラットフォームで動きますか？",
            "a": "macOS 14以降と、64ビットのWindows 10または11です。Linuxとモバイルのバージョンはありません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "VoiceTyprは、ローカルモデル、買い切り価格、任意のクラウド機能を備えた音声入力アプリを求めるMacまたはWindowsのユーザーに向いています。",
          "留意点：試用後は無料ではなく、クラッシュレポートと分析は標準でオン、内蔵Polishはオフにしない限りテキストをホスト型サービスに送り、Linuxとモバイルのバージョンはありません。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/ideaplexa/voicetypr) — READMEとライセンス。",
          "[Releases](https://github.com/ideaplexa/voicetypr/releases) — バージョン2.1.0。",
          "[Privacy policy](https://voicetypr.com/privacy) — データの流れ。",
          "[Terms](https://voicetypr.com/terms) — ライセンスと準拠法。",
          "[voicetypr.com](https://voicetypr.com) — 機能と価格。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルLLM音声・オーディオ比較](/ja/power-local-llm/local-llm-voice-audio-compared) — 音声ツールを並べて比較。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/voicetypr-review-hero-zh.webp",
    "title": "VoiceTypr 评测：适用于 Mac 和 Windows 的离线听写，一次买断",
    "seoTitle": "VoiceTypr 评测：离线听写，AGPL-3.0，39 美元起",
    "intro": "VoiceTypr 是适用于 macOS 和 Windows 的听写应用。按下快捷键说话，文字就会插入当前应用；默认使用你电脑上的 Whisper 或 Parakeet 模型。本文介绍价格、隐私限制和替代工具。",
    "metaDescription": "VoiceTypr 是适用于 Mac 和 Windows 的听写应用，默认使用本地 Whisper 与 Parakeet 模型，源码 AGPL-3.0，一次性买断 39 美元起。已核对来源。",
    "twitterDescription": "VoiceTypr 评测：Mac 和 Windows 听写，本地模型、一次性买断、云端功能可选。已核对来源，未做实机测试。",
    "audience": "使用 Mac 或 Windows、希望在任何应用中听写、转写在本机完成、一次性付费，并想知道哪些设置会把数据发出去的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "voicetypr review",
    "targetKeywords": [
      "voicetypr 评测",
      "离线听写应用 mac windows",
      "开源听写 一次性买断",
      "wispr flow 替代",
      "本地语音转文字 听写"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**VoiceTypr 是适用于 macOS 和 Windows 的听写应用，默认在你的电脑上转写，并把文字插入你正在使用的应用。** 它使用 Whisper 和 Parakeet 模型，源码为 AGPL-3.0，7 天试用后一次性买断，39 美元起。本文基于代码仓库和官网，并非实机测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "VoiceTypr 会把我的音频发到云端吗？",
        "answer": "默认不会。据项目介绍，使用已下载的 Whisper 或 Parakeet 模型时，语音识别在本机运行。只有选择云端语音服务商或网络中另一台 VoiceTypr 电脑时，音频才会发出。",
        "bullets": [
          "源码 AGPL-3.0；7 天试用后一次性买断：1 台 39 美元，2 台 69 美元，4 台 99 美元。",
          "本地 Whisper 与 Parakeet 模型；云端语音识别和 AI 润色均为可选。",
          "崩溃报告和使用分析默认开启，可以关闭。",
          "已查阅的最新版本：2.1.0，发布于 2026 年 12 月 15 日。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 VoiceTypr",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能概览",
        "anchor": "what-is-voicetypr"
      },
      {
        "label": "模型与限制",
        "anchor": "models-and-limits"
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
            "text": "VoiceTypr 是适用于 Mac 和 Windows 的听写应用，默认在本机转写，7 天试用后一次性买断。"
          },
          {
            "type": "plain-terms",
            "text": "按下快捷键说话，文字就会插入光标处。可选功能会把音频或文字发送给云端服务商或另一台电脑。"
          }
        ],
        "items": [
          "本地模型：Mac 和 Windows 上用 Whisper，Apple 芯片和受支持的 Windows x64 电脑上用 Parakeet。",
          "可选云端语音识别：Soniox、OpenAI、Groq、Deepgram 和 Cohere。",
          "一次性价格：1、2、4 台设备分别为 39、69、99 美元；7 天试用无需银行卡。",
          "崩溃报告和使用分析默认开启；隐私政策称两者都可以关闭。",
          "已查阅的最新版本：2.1.0，发布于 2026 年 12 月 15 日。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 VoiceTypr",
        "content": [
          "**可从官网或 GitHub 发布页下载 VoiceTypr，Windows 上也可从 Microsoft Store 获取。** Mac 版已签名并经公证，需要 macOS 14 或更高版本。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[voicetypr.com](https://voicetypr.com)"
          },
          {
            "项目": "下载",
            "链接": "[VoiceTypr download](https://voicetypr.com/download)"
          },
          {
            "项目": "Microsoft Store（Windows）",
            "链接": "[Microsoft Store](https://apps.microsoft.com/detail/9p8j3x9b2jg6)"
          },
          {
            "项目": "源代码",
            "链接": "[VoiceTypr on GitHub](https://github.com/ideaplexa/voicetypr)"
          },
          {
            "项目": "更新日志",
            "链接": "[VoiceTypr changelog](https://voicetypr.com/changelog)"
          },
          {
            "项目": "隐私政策",
            "链接": "[Privacy policy](https://voicetypr.com/privacy)"
          }
        ],
        "note": "Windows 需要 64 位 Windows 10（版本 19041 及以上）或 Windows 11。Intel Mac 只有仅含 Whisper 的旧版，Mac 上主要支持 Apple 芯片。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "VoiceTypr"
        ],
        "rows": [
          {
            "项目": "版本",
            "VoiceTypr": "2.1.0"
          },
          {
            "项目": "发布日期",
            "VoiceTypr": "2026 年 12 月 15 日"
          },
          {
            "项目": "最近提交",
            "VoiceTypr": "2026 年 12 月 22 日"
          },
          {
            "项目": "许可证",
            "VoiceTypr": "源码 AGPL-3.0"
          },
          {
            "项目": "平台",
            "VoiceTypr": "macOS 14+、Windows 10/11"
          },
          {
            "项目": "价格",
            "VoiceTypr": "39、69 或 99 美元，一次性"
          },
          {
            "项目": "试用",
            "VoiceTypr": "7 天，无需银行卡"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-voicetypr",
        "title": "VoiceTypr 的功能",
        "content": [
          "**VoiceTypr 是一款听写工具，把转写文字插入光标处的任何应用。** 它支持全局快捷键的按住说话和切换录音，并保存听写历史。",
          "自定义词典、纠错和文本片段可修正人名和行话。可选的口述标点支持英语、德语、法语、西班牙语、意大利语、葡萄牙语、荷兰语和波兰语。",
          "其他功能包括文件转写、你自己的 VoiceTypr 设备之间的 Network Sharing、面向脚本和 AI 代理的命令行，以及可选的 AI 润色功能 Polish。"
        ]
      },
      "details": {
        "id": "models-and-limits",
        "title": "模型与限制",
        "content": [
          "**VoiceTypr 在本地运行 Whisper 和 Parakeet 模型，也可以切换到云端语音服务商。** 官网宣称支持 99 种语言，具体可用的语言取决于所选模型。"
        ],
        "columns": [
          "项目",
          "项目所述",
          "限制"
        ],
        "rows": [
          {
            "项目": "本地模型",
            "项目所述": "Whisper；Apple 芯片和 Windows x64 上有 Parakeet",
            "限制": "Intel Mac：仅含 Whisper 的旧版"
          },
          {
            "项目": "云端语音",
            "项目所述": "Soniox、OpenAI、Groq、Deepgram、Cohere",
            "限制": "音频会发给该服务商"
          },
          {
            "项目": "设备",
            "项目所述": "macOS 和 Windows",
            "限制": "无 Linux，无移动应用"
          },
          {
            "项目": "许可证",
            "项目所述": "7 天试用，之后需许可证",
            "限制": "CLI 和托管需试用或许可证"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**本地转写让音频留在电脑上，但应用也会使用网络。** 以下各点来自隐私政策；PromptQuorum 没有检查其网络流量。"
        ],
        "items": [
          "隐私政策称，本地转写不会把音频或转写文字发给 VoiceTypr API 或语音服务商。",
          "试用和许可证检查会发送设备哈希；付费许可证请求还可能包含许可证密钥、应用版本和操作系统。",
          "崩溃与错误报告和使用分析在正式版中默认开启，可在“通用”中的“隐私与诊断”里关闭。",
          "内置 Polish 在没有自备 AI 服务商的新安装中默认开启，会把转写文字发送给 Cloudflare Workers AI；可在设置中关闭。",
          "使用 OpenAI、Anthropic、Gemini 或兼容接口做 AI 润色时，文字会发送给该服务商。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "VoiceTypr 与替代工具",
        "content": [
          "以下听写工具也收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "VoiceTypr",
            "适合的情况": "想要在 Mac 和 Windows 上使用本地模型的听写应用",
            "价格": "39 至 99 美元，一次性"
          },
          {
            "工具": "[Handy](/zh/power-local-llm/handy-review)",
            "适合的情况": "想在 Mac、Windows 或 Linux 上免费听写",
            "价格": "免费"
          },
          {
            "工具": "[VoiceInk](/zh/power-local-llm/voiceink-review)",
            "适合的情况": "只用 Mac，想要一次性买断的听写应用",
            "价格": "一次性买断"
          },
          {
            "工具": "[Murmure](/zh/power-local-llm/murmure-review)",
            "适合的情况": "想要在 CPU 上运行、面向欧洲语言的免费听写",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "VoiceTypr 免费吗？",
            "a": "源码是 AGPL-3.0，但应用有 7 天试用，之后需购买一次性许可证：据官网，1 台 39 美元，2 台 69 美元，4 台 99 美元。"
          },
          {
            "q": "VoiceTypr 能离线使用吗？",
            "a": "使用已下载的本地模型转写时可以。许可证检查、更新检查、可选的云端功能和内置 Polish 会使用网络。"
          },
          {
            "q": "VoiceTypr 有遥测吗？",
            "a": "据隐私政策，崩溃与错误报告和使用分析默认开启，可在应用中分别关闭。"
          },
          {
            "q": "VoiceTypr 支持哪些平台？",
            "a": "macOS 14 或更高版本，以及 64 位 Windows 10 或 11。没有 Linux 或移动版本。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "VoiceTypr 适合使用 Mac 或 Windows、想要本地模型、一次性买断和可选云端功能的听写应用的用户。",
          "保留意见：试用后不免费，崩溃报告和分析默认开启，内置 Polish 在不关闭时会把文字发给托管服务，且没有 Linux 或移动版本。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/ideaplexa/voicetypr) — README 与许可证。",
          "[Releases](https://github.com/ideaplexa/voicetypr/releases) — 版本 2.1.0。",
          "[Privacy policy](https://voicetypr.com/privacy) — 数据流向。",
          "[Terms](https://voicetypr.com/terms) — 许可证与适用法律。",
          "[voicetypr.com](https://voicetypr.com) — 功能与价格。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地 LLM 语音与音频对比](/zh/power-local-llm/local-llm-voice-audio-compared) — 语音工具并排对比。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/voicetypr-review-hero-pt.webp",
    "title": "Análise do VoiceTypr: ditado offline para Mac e Windows, pagamento único",
    "seoTitle": "Análise do VoiceTypr: ditado offline, AGPL-3.0",
    "intro": "O VoiceTypr é um app de ditado para macOS e Windows. Você aperta um atalho, fala, e o texto é inserido no app ativo, por padrão com um modelo Whisper ou Parakeet no seu computador. A análise trata de preço, limites de privacidade e alternativas.",
    "metaDescription": "O VoiceTypr é um app de ditado para Mac e Windows com modelos Whisper e Parakeet locais, código AGPL-3.0 e preço único a partir de US$ 39. Fontes verificadas.",
    "twitterDescription": "Análise do VoiceTypr: ditado para Mac e Windows com modelos locais, preço único e recursos de nuvem opcionais. Fontes verificadas, sem teste prático.",
    "audience": "Quem usa Mac ou Windows e quer ditar em qualquer app com transcrição no computador e preço único, e saber quais ajustes enviam dados para fora.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "voicetypr review",
    "targetKeywords": [
      "análise voicetypr",
      "app de ditado offline mac windows",
      "ditado código aberto preço único",
      "alternativa ao wispr flow",
      "ditado local fala para texto"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O VoiceTypr é um app de ditado para macOS e Windows que, por padrão, transcreve no seu computador e insere o texto no app que você está usando.** Ele usa modelos Whisper e Parakeet, o código é AGPL-3.0 e o app custa um preço único a partir de US$ 39 após 7 dias de teste. A análise se baseia no repositório e no site, não em teste prático.",
    "quickAnswerTop": {
      "pt": {
        "question": "O VoiceTypr envia meu áudio para a nuvem?",
        "answer": "Não por padrão. Segundo o projeto, o reconhecimento com um modelo Whisper ou Parakeet baixado roda no computador. O áudio só sai se você escolher um provedor de voz na nuvem ou outro computador com VoiceTypr na sua rede.",
        "bullets": [
          "Código AGPL-3.0; US$ 39 por um dispositivo, US$ 69 por dois, US$ 99 por quatro, pagamento único, após 7 dias de teste.",
          "Modelos Whisper e Parakeet locais; voz na nuvem e formatação com IA são opcionais.",
          "Relatórios de falhas e análise de uso vêm ativados e podem ser desligados.",
          "Última versão lida: 2.1.0, publicada em 15 de dezembro de 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o VoiceTypr",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-voicetypr"
      },
      {
        "label": "Modelos e limites",
        "anchor": "models-and-limits"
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
            "text": "O VoiceTypr é um app de ditado para Mac e Windows que transcreve por padrão no computador e custa um preço único após 7 dias de teste."
          },
          {
            "type": "plain-terms",
            "text": "Você aperta um atalho, fala, e o texto é inserido no cursor. Recursos opcionais enviam áudio ou texto a um provedor de nuvem ou a outro computador."
          }
        ],
        "items": [
          "Modelos locais: Whisper no Mac e no Windows, Parakeet no Apple Silicon e em PCs Windows x64 compatíveis.",
          "Fala para texto opcional na nuvem: Soniox, OpenAI, Groq, Deepgram e Cohere.",
          "Preços únicos: US$ 39, US$ 69 ou US$ 99 para 1, 2 ou 4 dispositivos; 7 dias de teste sem cartão.",
          "Relatórios de falhas e análise de uso vêm ativados; segundo a política de privacidade, ambos podem ser desligados.",
          "Última versão lida: 2.1.0, publicada em 15 de dezembro de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o VoiceTypr",
        "content": [
          "**Baixe o VoiceTypr no site ou na versão do GitHub, ou no Windows pela Microsoft Store.** As versões para Mac são assinadas e notarizadas, para macOS 14 ou posterior."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[voicetypr.com](https://voicetypr.com)"
          },
          {
            "Item": "Download",
            "Link": "[VoiceTypr download](https://voicetypr.com/download)"
          },
          {
            "Item": "Microsoft Store (Windows)",
            "Link": "[Microsoft Store](https://apps.microsoft.com/detail/9p8j3x9b2jg6)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[VoiceTypr on GitHub](https://github.com/ideaplexa/voicetypr)"
          },
          {
            "Item": "Registro de alterações",
            "Link": "[VoiceTypr changelog](https://voicetypr.com/changelog)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Privacy policy](https://voicetypr.com/privacy)"
          }
        ],
        "note": "O Windows exige Windows 10 de 64 bits build 19041 ou posterior, ou Windows 11. Macs Intel recebem uma versão antiga só com Whisper; o Apple Silicon é o alvo principal no Mac."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "VoiceTypr"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "VoiceTypr": "2.1.0"
          },
          {
            "Atributo": "Publicada",
            "VoiceTypr": "15 de dezembro de 2026"
          },
          {
            "Atributo": "Último commit",
            "VoiceTypr": "22 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "VoiceTypr": "Código AGPL-3.0"
          },
          {
            "Atributo": "Plataforma",
            "VoiceTypr": "macOS 14+, Windows 10/11"
          },
          {
            "Atributo": "Preço",
            "VoiceTypr": "US$ 39, US$ 69 ou US$ 99 únicos"
          },
          {
            "Atributo": "Teste",
            "VoiceTypr": "7 dias, sem cartão"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-voicetypr",
        "title": "O que o VoiceTypr faz",
        "content": [
          "**O VoiceTypr é uma ferramenta de ditado que insere a transcrição em qualquer app, no cursor.** Oferece gravação com segurar para falar ou alternar por atalho global, e um histórico de ditados.",
          "Um dicionário próprio, correções e trechos acertam nomes e jargões. A pontuação falada opcional cobre inglês, alemão, francês, espanhol, italiano, português, holandês e polonês.",
          "Outros recursos são transcrição de arquivos, Network Sharing entre suas próprias instalações do VoiceTypr, uma linha de comando para scripts e agentes de IA e a formatação opcional com IA chamada Polish."
        ]
      },
      "details": {
        "id": "models-and-limits",
        "title": "Modelos e limites",
        "content": [
          "**O VoiceTypr roda modelos Whisper e Parakeet localmente e pode trocar para provedores de voz na nuvem.** O site anuncia 99 idiomas; quais funcionam depende do modelo escolhido."
        ],
        "columns": [
          "Item",
          "Segundo o projeto",
          "Limite"
        ],
        "rows": [
          {
            "Item": "Modelos locais",
            "Segundo o projeto": "Whisper; Parakeet no Apple Silicon e Windows x64",
            "Limite": "Mac Intel: versão antiga só Whisper"
          },
          {
            "Item": "Voz na nuvem",
            "Segundo o projeto": "Soniox, OpenAI, Groq, Deepgram, Cohere",
            "Limite": "O áudio vai para esse provedor"
          },
          {
            "Item": "Dispositivos",
            "Segundo o projeto": "macOS e Windows",
            "Limite": "Sem Linux nem app móvel"
          },
          {
            "Item": "Licença",
            "Segundo o projeto": "Teste de 7 dias, depois licença",
            "Limite": "CLI e hospedagem exigem teste ou licença"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**A transcrição local mantém o áudio no computador, mas o app também usa a rede.** Os pontos abaixo vêm da política de privacidade; o PromptQuorum não inspecionou o tráfego."
        ],
        "items": [
          "Segundo a política de privacidade, a transcrição local não envia áudio nem texto para a API do VoiceTypr nem para um provedor de voz.",
          "As verificações de teste e licença enviam um hash do dispositivo; com licença paga, podem incluir também a chave, a versão do app e o sistema operacional.",
          "Os relatórios de falhas e erros e a análise de uso vêm ativados por padrão nas versões finais e são desligados em Geral, Privacidade e diagnóstico.",
          "O Polish integrado, ativado por padrão em instalações novas sem provedor de IA próprio, envia o texto transcrito à Cloudflare Workers AI; pode ser desligado nas configurações.",
          "A formatação com IA via OpenAI, Anthropic, Gemini ou um endpoint compatível envia o texto a esse provedor."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "VoiceTypr vs. alternativas",
        "content": [
          "Estas ferramentas de ditado também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "VoiceTypr",
            "Escolha se": "Você quer um app de ditado para Mac e Windows com modelos locais",
            "Preço": "US$ 39 a 99, único"
          },
          {
            "Ferramenta": "[Handy](/pt/power-local-llm/handy-review)",
            "Escolha se": "Você quer ditado de desktop grátis no Mac, Windows ou Linux",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[VoiceInk](/pt/power-local-llm/voiceink-review)",
            "Escolha se": "Você só usa Mac e quer um app de ditado de preço único",
            "Preço": "Preço único"
          },
          {
            "Ferramenta": "[Murmure](/pt/power-local-llm/murmure-review)",
            "Escolha se": "Você quer ditado grátis na CPU para idiomas europeus",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O VoiceTypr é grátis?",
            "a": "O código é AGPL-3.0, mas o app tem 7 dias de teste e depois uma licença única: segundo o site, US$ 39 por um dispositivo, US$ 69 por dois e US$ 99 por quatro."
          },
          {
            "q": "O VoiceTypr funciona offline?",
            "a": "Sim para a transcrição com um modelo local baixado. Verificações de licença e de atualização, recursos opcionais de nuvem e o Polish integrado usam a rede."
          },
          {
            "q": "O VoiceTypr tem telemetria?",
            "a": "Segundo a política de privacidade, relatórios de falhas e análise de uso vêm ativados por padrão e cada um pode ser desligado no app."
          },
          {
            "q": "Em quais plataformas o VoiceTypr roda?",
            "a": "macOS 14 ou posterior e Windows 10 ou 11 de 64 bits. Não há versão para Linux nem móvel."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O VoiceTypr serve a quem usa Mac ou Windows e quer um app de ditado com modelos locais, preço único e recursos opcionais de nuvem.",
          "As ressalvas: depois do teste não é grátis, relatórios de falhas e análise vêm ativados, o Polish integrado envia texto a um serviço hospedado enquanto você não o desliga, e não há versão para Linux nem móvel."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/ideaplexa/voicetypr) — README e licença.",
          "[Releases](https://github.com/ideaplexa/voicetypr/releases) — versão 2.1.0.",
          "[Privacy policy](https://voicetypr.com/privacy) — fluxos de dados.",
          "[Terms](https://voicetypr.com/terms) — licença e lei aplicável.",
          "[voicetypr.com](https://voicetypr.com) — recursos e preços."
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
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/voicetypr-review-hero-ar.webp",
    "title": "مراجعة VoiceTypr: إملاء دون اتصال لماك وويندوز بدفعة واحدة",
    "seoTitle": "مراجعة VoiceTypr: إملاء دون اتصال، AGPL-3.0",
    "intro": "VoiceTypr تطبيق إملاء لنظامي macOS وويندوز. تضغط اختصارًا وتتحدث فيُدرَج النص في التطبيق النشط، وبشكل افتراضي بنموذج Whisper أو Parakeet على حاسوبك. تتناول المراجعة السعر وحدود الخصوصية والبدائل.",
    "metaDescription": "VoiceTypr تطبيق إملاء لماك وويندوز بنماذج Whisper وParakeet محلية وشيفرة AGPL-3.0 وسعر لمرة واحدة يبدأ من 39 دولارًا. تم التحقق من المصادر.",
    "twitterDescription": "مراجعة VoiceTypr: إملاء لماك وويندوز بنماذج محلية وسعر لمرة واحدة وميزات سحابية اختيارية. تم التحقق من المصادر دون اختبار عملي.",
    "audience": "مستخدمو ماك أو ويندوز الراغبون في الإملاء داخل أي تطبيق مع تفريغ على الحاسوب وسعر لمرة واحدة، والراغبون في معرفة الإعدادات التي ترسل البيانات إلى الخارج.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "voicetypr review",
    "targetKeywords": [
      "مراجعة voicetypr",
      "تطبيق إملاء دون اتصال ماك ويندوز",
      "إملاء مفتوح المصدر سعر لمرة واحدة",
      "بديل wispr flow",
      "تحويل الكلام إلى نص محليًا"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**VoiceTypr تطبيق إملاء لنظامي macOS وويندوز يفرّغ الكلام افتراضيًا على حاسوبك ويدرج النص في التطبيق الذي تستخدمه.** يعتمد نماذج Whisper وParakeet، وشيفرته بترخيص AGPL-3.0، وسعره دفعة واحدة تبدأ من 39 دولارًا بعد تجربة مدتها 7 أيام. تستند المراجعة إلى المستودع والموقع، لا إلى اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يرسل VoiceTypr صوتي إلى السحابة؟",
        "answer": "ليس افتراضيًا. بحسب المشروع، يعمل التعرف على الكلام بنموذج Whisper أو Parakeet منزَّل على الحاسوب. لا يخرج الصوت إلا إذا اخترت مزوّد كلام سحابيًا أو حاسوب VoiceTypr آخر على شبكتك.",
        "bullets": [
          "شيفرة AGPL-3.0؛ 39 دولارًا لجهاز واحد و69 لجهازين و99 لأربعة أجهزة، دفعة واحدة بعد تجربة 7 أيام.",
          "نماذج Whisper وParakeet محلية؛ الكلام السحابي وتنسيق الذكاء الاصطناعي اختياريان.",
          "تقارير الأعطال وتحليلات الاستخدام مفعّلة افتراضيًا ويمكن إيقافها.",
          "آخر إصدار اطلعنا عليه: 2.1.0، نُشر في 15 ديسمبر 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على VoiceTypr",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما يفعله",
        "anchor": "what-is-voicetypr"
      },
      {
        "label": "النماذج والحدود",
        "anchor": "models-and-limits"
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
            "text": "VoiceTypr تطبيق إملاء لماك وويندوز يفرّغ الكلام افتراضيًا على الحاسوب وبسعر لمرة واحدة بعد تجربة 7 أيام."
          },
          {
            "type": "plain-terms",
            "text": "تضغط اختصارًا وتتحدث فيُدرَج النص عند المؤشر. وترسل الميزات الاختيارية الصوت أو النص إلى مزوّد سحابي أو إلى حاسوب آخر."
          }
        ],
        "items": [
          "النماذج المحلية: Whisper على ماك وويندوز، وParakeet على أبل سيليكون وأجهزة ويندوز x64 المدعومة.",
          "تحويل الكلام إلى نص سحابيًا (اختياري): Soniox وOpenAI وGroq وDeepgram وCohere.",
          "أسعار لمرة واحدة: 39 أو 69 أو 99 دولارًا لجهاز أو جهازين أو أربعة؛ تجربة 7 أيام دون بطاقة.",
          "تقارير الأعطال وتحليلات الاستخدام مفعّلة افتراضيًا؛ وتقول سياسة الخصوصية إنه يمكن إيقاف كليهما.",
          "آخر إصدار اطلعنا عليه: 2.1.0، نُشر في 15 ديسمبر 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "احصل على VoiceTypr",
        "content": [
          "**نزّل VoiceTypr من الموقع أو من إصدار GitHub، أو على ويندوز من Microsoft Store.** إصدارات ماك موقّعة وموثّقة، وتتطلب macOS 14 أو أحدث."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[voicetypr.com](https://voicetypr.com)"
          },
          {
            "البند": "التنزيل",
            "الرابط": "[VoiceTypr download](https://voicetypr.com/download)"
          },
          {
            "البند": "Microsoft Store (ويندوز)",
            "الرابط": "[Microsoft Store](https://apps.microsoft.com/detail/9p8j3x9b2jg6)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[VoiceTypr on GitHub](https://github.com/ideaplexa/voicetypr)"
          },
          {
            "البند": "سجل التغييرات",
            "الرابط": "[VoiceTypr changelog](https://voicetypr.com/changelog)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[Privacy policy](https://voicetypr.com/privacy)"
          }
        ],
        "note": "يتطلب ويندوز نظام Windows 10 بإصدار 64 بت (البنية 19041 أو أحدث) أو Windows 11. تحصل أجهزة ماك إنتل على إصدار قديم بنموذج Whisper فقط، وأبل سيليكون هو الهدف الرئيسي على ماك."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "VoiceTypr"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "VoiceTypr": "2.1.0"
          },
          {
            "البند": "تاريخ النشر",
            "VoiceTypr": "15 ديسمبر 2026"
          },
          {
            "البند": "آخر إيداع",
            "VoiceTypr": "22 ديسمبر 2026"
          },
          {
            "البند": "الترخيص",
            "VoiceTypr": "شيفرة AGPL-3.0"
          },
          {
            "البند": "المنصة",
            "VoiceTypr": "macOS 14+ وWindows 10/11"
          },
          {
            "البند": "السعر",
            "VoiceTypr": "39 أو 69 أو 99 دولارًا لمرة واحدة"
          },
          {
            "البند": "التجربة",
            "VoiceTypr": "7 أيام دون بطاقة"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-voicetypr",
        "title": "ما يفعله VoiceTypr",
        "content": [
          "**VoiceTypr أداة إملاء تدرج النص المفرَّغ عند المؤشر في أي تطبيق.** يوفّر تسجيلًا بالضغط المستمر أو بالتبديل عبر اختصار عام، وسجلًا للإملاءات السابقة.",
          "يصحح القاموس المخصص والتصويبات والمقتطفات الأسماء والمصطلحات. وتغطي علامات الترقيم المنطوقة الاختيارية الإنجليزية والألمانية والفرنسية والإسبانية والإيطالية والبرتغالية والهولندية والبولندية.",
          "ومن الميزات الأخرى تفريغ الملفات، وNetwork Sharing بين تثبيتاتك الخاصة من VoiceTypr، وواجهة سطر أوامر للسكربتات ووكلاء الذكاء الاصطناعي، وتنسيق اختياري بالذكاء الاصطناعي يسمى Polish."
        ]
      },
      "details": {
        "id": "models-and-limits",
        "title": "النماذج والحدود",
        "content": [
          "**يشغّل VoiceTypr نماذج Whisper وParakeet محليًا ويمكنه التحويل إلى مزوّدي كلام سحابيين.** يعلن الموقع دعم 99 لغة؛ واللغات العاملة فعلًا تعتمد على النموذج المختار."
        ],
        "columns": [
          "البند",
          "بحسب المشروع",
          "الحد"
        ],
        "rows": [
          {
            "البند": "النماذج المحلية",
            "بحسب المشروع": "Whisper؛ وParakeet على أبل سيليكون وويندوز x64",
            "الحد": "ماك إنتل: إصدار قديم بـ Whisper فقط"
          },
          {
            "البند": "الكلام السحابي",
            "بحسب المشروع": "Soniox وOpenAI وGroq وDeepgram وCohere",
            "الحد": "يذهب الصوت إلى ذلك المزوّد"
          },
          {
            "البند": "الأجهزة",
            "بحسب المشروع": "macOS وويندوز",
            "الحد": "لا لينكس ولا تطبيق جوال"
          },
          {
            "البند": "الترخيص",
            "بحسب المشروع": "تجربة 7 أيام ثم ترخيص",
            "الحد": "CLI والاستضافة تتطلبان تجربة أو ترخيصًا"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**يبقي التفريغ المحلي الصوت على الحاسوب، لكن التطبيق يستخدم الشبكة أيضًا.** النقاط التالية مأخوذة من سياسة الخصوصية؛ ولم تفحص PromptQuorum حركة الشبكة."
        ],
        "items": [
          "تقول سياسة الخصوصية إن التفريغ المحلي لا يرسل الصوت ولا النص إلى واجهة VoiceTypr البرمجية ولا إلى مزوّد كلام.",
          "تُرسل فحوص التجربة والترخيص بصمة الجهاز؛ وقد تشمل طلبات الترخيص المدفوع أيضًا مفتاح الترخيص وإصدار التطبيق ونظام التشغيل.",
          "تقارير الأعطال والأخطاء وتحليلات الاستخدام مفعّلة افتراضيًا في الإصدارات النهائية ويمكن إيقافها من عام، ثم الخصوصية والتشخيص.",
          "يرسل Polish المدمج، المفعّل افتراضيًا في التثبيتات الجديدة دون مزوّد ذكاء اصطناعي خاص بك، نص التفريغ إلى Cloudflare Workers AI؛ ويمكن إيقافه من الإعدادات.",
          "يرسل التنسيق بالذكاء الاصطناعي عبر OpenAI أو Anthropic أو Gemini أو نقطة متوافقة النص إلى ذلك المزوّد."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "VoiceTypr مقابل البدائل",
        "content": [
          "أدوات الإملاء التالية موجودة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "VoiceTypr",
            "اخترها إذا": "تريد تطبيق إملاء لماك وويندوز بنماذج محلية",
            "السعر": "39 إلى 99 دولارًا لمرة واحدة"
          },
          {
            "الأداة": "[Handy](/ar/power-local-llm/handy-review)",
            "اخترها إذا": "تريد إملاءً مجانيًا على سطح المكتب في ماك أو ويندوز أو لينكس",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[VoiceInk](/ar/power-local-llm/voiceink-review)",
            "اخترها إذا": "تستخدم ماك فقط وتريد تطبيق إملاء بسعر لمرة واحدة",
            "السعر": "سعر لمرة واحدة"
          },
          {
            "الأداة": "[Murmure](/ar/power-local-llm/murmure-review)",
            "اخترها إذا": "تريد إملاءً مجانيًا على المعالج للغات الأوروبية",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل VoiceTypr مجاني؟",
            "a": "الشيفرة بترخيص AGPL-3.0، لكن للتطبيق تجربة 7 أيام ثم ترخيص لمرة واحدة: بحسب الموقع 39 دولارًا لجهاز واحد و69 لجهازين و99 لأربعة."
          },
          {
            "q": "هل يعمل VoiceTypr دون اتصال؟",
            "a": "نعم للتفريغ بنموذج محلي منزَّل. أما فحوص الترخيص والتحديث والميزات السحابية الاختيارية وPolish المدمج فتستخدم الشبكة."
          },
          {
            "q": "هل في VoiceTypr قياس عن بُعد؟",
            "a": "بحسب سياسة الخصوصية، تقارير الأعطال وتحليلات الاستخدام مفعّلة افتراضيًا ويمكن إيقاف كل منهما داخل التطبيق."
          },
          {
            "q": "على أي منصات يعمل VoiceTypr؟",
            "a": "macOS 14 أو أحدث، وWindows 10 أو 11 بنظام 64 بت. لا يوجد إصدار للينكس أو للجوال."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب VoiceTypr مستخدمي ماك أو ويندوز الراغبين في تطبيق إملاء بنماذج محلية وسعر لمرة واحدة وميزات سحابية اختيارية.",
          "التحفظات: ليس مجانيًا بعد التجربة، وتقارير الأعطال والتحليلات مفعّلة افتراضيًا، وPolish المدمج يرسل النص إلى خدمة مستضافة ما لم توقفه، ولا يوجد إصدار للينكس أو للجوال."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/ideaplexa/voicetypr) — README والترخيص.",
          "[Releases](https://github.com/ideaplexa/voicetypr/releases) — الإصدار 2.1.0.",
          "[Privacy policy](https://voicetypr.com/privacy) — تدفقات البيانات.",
          "[Terms](https://voicetypr.com/terms) — الترخيص والقانون الواجب التطبيق.",
          "[voicetypr.com](https://voicetypr.com) — الميزات والأسعار."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[نماذج LLM المحلية للصوت: مقارنة](/ar/power-local-llm/local-llm-voice-audio-compared) — أدوات الصوت جنبًا إلى جنب.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/voicetypr-review-hero-ko.webp",
    "title": "VoiceTypr 리뷰: Mac·Windows용 오프라인 받아쓰기, 1회 결제",
    "seoTitle": "VoiceTypr 리뷰: 오프라인 받아쓰기, AGPL-3.0",
    "intro": "VoiceTypr는 macOS와 Windows용 받아쓰기 앱입니다. 단축키를 누르고 말하면 사용 중인 앱에 텍스트가 입력되며, 기본값은 내 컴퓨터의 Whisper 또는 Parakeet 모델입니다. 가격, 개인정보 보호의 한계, 대안을 다룹니다.",
    "metaDescription": "VoiceTypr는 로컬 Whisper·Parakeet 모델, AGPL-3.0 소스, 39달러부터의 1회 결제 가격을 갖춘 Mac·Windows용 받아쓰기 앱입니다. 출처를 확인했습니다.",
    "twitterDescription": "VoiceTypr 리뷰: 로컬 모델과 1회 결제, 선택형 클라우드 기능을 갖춘 Mac·Windows 받아쓰기. 출처는 확인했으며 직접 테스트는 하지 않았습니다.",
    "audience": "Mac이나 Windows에서 컴퓨터 안에서 변환하고 1회 결제로 어느 앱에서나 받아쓰려는 사용자, 어떤 설정이 데이터를 밖으로 보내는지 알고 싶은 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "voicetypr review",
    "targetKeywords": [
      "voicetypr 리뷰",
      "오프라인 받아쓰기 앱 mac windows",
      "오픈소스 받아쓰기 1회 결제",
      "wispr flow 대안",
      "로컬 음성 인식 받아쓰기"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**VoiceTypr는 기본적으로 내 컴퓨터에서 음성을 변환해 사용 중인 앱에 텍스트를 넣어 주는 macOS·Windows용 받아쓰기 앱입니다.** Whisper와 Parakeet 모델을 쓰고, 소스는 AGPL-3.0이며, 7일 체험 뒤에는 39달러부터 1회 결제입니다. 이 리뷰는 저장소와 웹사이트를 바탕으로 하며 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "VoiceTypr는 내 음성을 클라우드로 보내나요?",
        "answer": "기본값은 아닙니다. 프로젝트에 따르면 내려받은 Whisper 또는 Parakeet 모델로 하는 음성 인식은 컴퓨터에서 실행됩니다. 클라우드 음성 서비스나 네트워크의 다른 VoiceTypr 컴퓨터를 선택할 때만 음성이 밖으로 나갑니다.",
        "bullets": [
          "소스는 AGPL-3.0. 7일 체험 뒤 1대 39달러, 2대 69달러, 4대 99달러의 1회 결제.",
          "로컬 Whisper·Parakeet 모델. 클라우드 음성 인식과 AI 다듬기는 선택 사항.",
          "충돌 보고와 사용 분석은 기본으로 켜져 있으며 끌 수 있습니다.",
          "확인한 최신 릴리스: 2.1.0(2026년 12월 15일 공개)."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "VoiceTypr 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "기능 소개",
        "anchor": "what-is-voicetypr"
      },
      {
        "label": "모델과 한계",
        "anchor": "models-and-limits"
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
            "text": "VoiceTypr는 기본적으로 컴퓨터에서 변환하고, 7일 체험 뒤 1회 결제 가격이 드는 Mac·Windows용 받아쓰기 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "단축키를 누르고 말하면 커서 위치에 텍스트가 입력됩니다. 선택 기능은 음성이나 텍스트를 클라우드 서비스나 다른 컴퓨터로 보냅니다."
          }
        ],
        "items": [
          "로컬 모델: Mac과 Windows에서는 Whisper, Apple Silicon과 지원되는 Windows x64 PC에서는 Parakeet.",
          "선택형 클라우드 음성 인식: Soniox, OpenAI, Groq, Deepgram, Cohere.",
          "1회 결제 가격: 1대 39달러, 2대 69달러, 4대 99달러. 카드 없이 7일 체험.",
          "충돌 보고와 사용 분석은 기본으로 켜져 있으며, 개인정보 처리방침에 따르면 둘 다 끌 수 있습니다.",
          "확인한 최신 릴리스: 2.1.0(2026년 12월 15일 공개)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "VoiceTypr 받기",
        "content": [
          "**VoiceTypr는 웹사이트나 GitHub 릴리스에서, Windows에서는 Microsoft Store에서도 내려받을 수 있습니다.** Mac 빌드는 서명과 공증을 거쳤으며 macOS 14 이상이 필요합니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[voicetypr.com](https://voicetypr.com)"
          },
          {
            "항목": "다운로드",
            "링크": "[VoiceTypr download](https://voicetypr.com/download)"
          },
          {
            "항목": "Microsoft Store(Windows)",
            "링크": "[Microsoft Store](https://apps.microsoft.com/detail/9p8j3x9b2jg6)"
          },
          {
            "항목": "소스 코드",
            "링크": "[VoiceTypr on GitHub](https://github.com/ideaplexa/voicetypr)"
          },
          {
            "항목": "변경 내역",
            "링크": "[VoiceTypr changelog](https://voicetypr.com/changelog)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[Privacy policy](https://voicetypr.com/privacy)"
          }
        ],
        "note": "Windows는 64비트 Windows 10(빌드 19041 이상) 또는 Windows 11이 필요합니다. Intel Mac은 Whisper만 되는 이전 빌드를 받으며, Mac의 주 대상은 Apple Silicon입니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "VoiceTypr"
        ],
        "rows": [
          {
            "항목": "버전",
            "VoiceTypr": "2.1.0"
          },
          {
            "항목": "공개일",
            "VoiceTypr": "2026년 12월 15일"
          },
          {
            "항목": "마지막 커밋",
            "VoiceTypr": "2026년 12월 22일"
          },
          {
            "항목": "라이선스",
            "VoiceTypr": "소스 AGPL-3.0"
          },
          {
            "항목": "플랫폼",
            "VoiceTypr": "macOS 14 이상, Windows 10/11"
          },
          {
            "항목": "가격",
            "VoiceTypr": "39·69·99달러, 1회 결제"
          },
          {
            "항목": "체험",
            "VoiceTypr": "7일, 카드 불필요"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-voicetypr",
        "title": "VoiceTypr의 기능",
        "content": [
          "**VoiceTypr는 변환한 텍스트를 커서 위치의 어느 앱에나 넣어 주는 받아쓰기 도구입니다.** 전역 단축키로 누르고 말하기와 전환 녹음을 지원하며 받아쓰기 기록을 남깁니다.",
          "사용자 사전, 교정, 스니펫으로 이름과 전문 용어를 바로잡습니다. 선택형 음성 구두점은 영어, 독일어, 프랑스어, 스페인어, 이탈리아어, 포르투갈어, 네덜란드어, 폴란드어를 지원합니다.",
          "그 밖에 파일 변환, 내 VoiceTypr 설치끼리의 Network Sharing, 스크립트와 AI 에이전트용 명령줄, 선택형 AI 다듬기 기능 Polish가 있습니다."
        ]
      },
      "details": {
        "id": "models-and-limits",
        "title": "모델과 한계",
        "content": [
          "**VoiceTypr는 Whisper와 Parakeet 모델을 로컬에서 실행하며 클라우드 음성 서비스로 바꿀 수도 있습니다.** 웹사이트는 99개 언어를 내세우지만 실제로 쓸 수 있는 언어는 고른 모델에 따라 다릅니다."
        ],
        "columns": [
          "항목",
          "프로젝트 설명",
          "한계"
        ],
        "rows": [
          {
            "항목": "로컬 모델",
            "프로젝트 설명": "Whisper. Apple Silicon·Windows x64에서는 Parakeet",
            "한계": "Intel Mac: Whisper만 되는 이전 빌드"
          },
          {
            "항목": "클라우드 음성",
            "프로젝트 설명": "Soniox, OpenAI, Groq, Deepgram, Cohere",
            "한계": "음성이 해당 서비스로 전송됨"
          },
          {
            "항목": "기기",
            "프로젝트 설명": "macOS와 Windows",
            "한계": "Linux와 모바일 앱 없음"
          },
          {
            "항목": "라이선스",
            "프로젝트 설명": "7일 체험 뒤 라이선스",
            "한계": "CLI와 호스팅은 체험 또는 라이선스 필요"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**로컬 변환은 음성을 컴퓨터에 남기지만 앱은 네트워크도 사용합니다.** 아래 내용은 개인정보 처리방침에 근거하며, PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다."
        ],
        "items": [
          "개인정보 처리방침에 따르면 로컬 변환은 음성도 텍스트도 VoiceTypr API나 음성 서비스로 보내지 않습니다.",
          "체험과 라이선스 확인은 기기 해시를 보내며, 유료 라이선스 요청에는 라이선스 키, 앱 버전, 운영체제가 포함될 수 있습니다.",
          "충돌·오류 보고와 사용 분석은 릴리스 빌드에서 기본으로 켜져 있으며 일반의 개인정보 및 진단에서 끌 수 있습니다.",
          "자체 AI 서비스를 설정하지 않은 새 설치에서 기본으로 켜지는 내장 Polish는 변환된 텍스트를 Cloudflare Workers AI로 보내며, 설정에서 끌 수 있습니다.",
          "OpenAI, Anthropic, Gemini 또는 호환 엔드포인트로 하는 AI 다듬기는 텍스트를 해당 서비스로 보냅니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "VoiceTypr와 대안 비교",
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
            "도구": "VoiceTypr",
            "이럴 때 선택": "로컬 모델을 쓰는 Mac·Windows 겸용 받아쓰기 앱이 필요할 때",
            "가격": "39~99달러, 1회 결제"
          },
          {
            "도구": "[Handy](/ko/power-local-llm/handy-review)",
            "이럴 때 선택": "Mac·Windows·Linux에서 무료 데스크톱 받아쓰기가 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[VoiceInk](/ko/power-local-llm/voiceink-review)",
            "이럴 때 선택": "Mac만 쓰고 1회 결제 받아쓰기 앱을 원할 때",
            "가격": "1회 결제"
          },
          {
            "도구": "[Murmure](/ko/power-local-llm/murmure-review)",
            "이럴 때 선택": "유럽 언어용으로 CPU에서 도는 무료 받아쓰기를 원할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "VoiceTypr는 무료인가요?",
            "a": "소스는 AGPL-3.0이지만 앱은 7일 체험 뒤 1회 결제 라이선스가 필요합니다. 웹사이트에 따르면 1대 39달러, 2대 69달러, 4대 99달러입니다."
          },
          {
            "q": "VoiceTypr는 오프라인에서 작동하나요?",
            "a": "내려받은 로컬 모델로 하는 변환은 가능합니다. 라이선스 확인, 업데이트 확인, 선택형 클라우드 기능, 내장 Polish는 네트워크를 사용합니다."
          },
          {
            "q": "VoiceTypr에 원격 측정이 있나요?",
            "a": "개인정보 처리방침에 따르면 충돌·오류 보고와 사용 분석은 기본으로 켜져 있으며 앱에서 각각 끌 수 있습니다."
          },
          {
            "q": "VoiceTypr는 어떤 플랫폼에서 실행되나요?",
            "a": "macOS 14 이상과 64비트 Windows 10 또는 11입니다. Linux나 모바일 버전은 없습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "VoiceTypr는 로컬 모델, 1회 결제 가격, 선택형 클라우드 기능을 갖춘 받아쓰기 앱을 원하는 Mac·Windows 사용자에게 어울립니다.",
          "유의점: 체험 뒤에는 무료가 아니고, 충돌 보고와 분석이 기본으로 켜져 있으며, 내장 Polish는 끄지 않으면 텍스트를 호스팅 서비스로 보내고, Linux나 모바일 버전은 없습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/ideaplexa/voicetypr) — README와 라이선스.",
          "[Releases](https://github.com/ideaplexa/voicetypr/releases) — 버전 2.1.0.",
          "[Privacy policy](https://voicetypr.com/privacy) — 데이터 흐름.",
          "[Terms](https://voicetypr.com/terms) — 라이선스와 준거법.",
          "[voicetypr.com](https://voicetypr.com) — 기능과 가격."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 LLM 음성·오디오 비교](/ko/power-local-llm/local-llm-voice-audio-compared) — 음성 도구를 나란히 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
