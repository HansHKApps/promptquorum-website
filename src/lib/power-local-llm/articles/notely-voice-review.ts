// Notely Voice Review: voice notes and live translation for iPhone and Android, with an open-source Android build
// Slug: notely-voice-review
// Facts read 2026-12-21 from the GitHub repository (README, docs, releases, API), notelyvoice.ai (pricing, FAQ, privacy), the App Store lookup (v2.0.8) and the F-Droid listing (1.3.5). Not hands-on tested, no network capture.
// Stale-project warning is OFF (App Store release 2026-12-19, repo push 2026-12-20).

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
    "heroImage": "/images/notely-voice-review-hero-en.webp",
    "title": "Notely Voice Review: Voice Notes on Your Phone and Live Translator",
    "seoTitle": "Notely Voice Review: On-Device Voice Notes for Phones",
    "intro": "Notely Voice is a voice note taker for iPhone and Android that transcribes on the device, with a live translator that uses the cloud. It exists as an open-source Android build and as a proprietary store version. This review covers both versions, prices, what stays on the phone and what to compare.",
    "metaDescription": "Notely Voice transcribes voice notes on your phone in 100+ languages; live translation uses the cloud. GPL-3.0 F-Droid build, store version, prices, privacy.",
    "twitterDescription": "Notely Voice review: on-device voice notes for iPhone and Android, cloud live translation. Sources checked, not hands-on tested.",
    "audience": "People who want to dictate and transcribe notes on a phone, with transcription on the device, and who want to know which parts of the app go online.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "notely voice review",
    "targetKeywords": [
      "notely voice review",
      "on device voice notes",
      "private transcription app",
      "open source voice notes android",
      "live translator app"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Notely Voice is a voice note taker for iPhone and Android that transcribes on the device and adds a live translator that runs through the cloud.** There are two versions: a GPL-3.0 build on F-Droid and a proprietary store version. This review is based on the repository, the website and the store listings, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Notely Voice keep my audio on the phone?",
        "answer": "Note taking, on-device transcription and Face to face translation stay on the phone. Cloud transcription, summaries, Conference and Conversation sessions and connected AI assistants send data online.",
        "bullets": [
          "The open-source build (GPL-3.0) is Android only; the store version also runs on iPhone.",
          "Free tier available; a one-time purchase costs $49.99 and subscriptions cost more.",
          "Live Translator is only in the proprietary store version."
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
        "label": "Get Notely Voice",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-notely-voice"
      },
      {
        "label": "Two Versions",
        "anchor": "two-versions"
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
            "text": "Notely Voice is a phone app that records and transcribes voice notes on the device and offers a live translator."
          },
          {
            "type": "plain-terms",
            "text": "You record or import audio, get a transcript and a summary, and can show a live translation to other people in their language."
          }
        ],
        "items": [
          "On-device transcription in 100+ languages, according to the project.",
          "Live Translator has three modes: Face to face (offline), Conference and Conversation (cloud).",
          "The GPL-3.0 build on F-Droid has no Live Translator; the store version does.",
          "App Store version 2.0.8 was released on 19 December 2026; F-Droid lists version 1.3.5.",
          "Notes can be exported as PDF, DOCX or TXT."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Notely Voice",
        "content": [
          "**Install the store version from the App Store or Google Play, or the open-source Android build from F-Droid.** Guests of a live session need no app: they open a web page and enter a code."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[notelyvoice.ai](https://notelyvoice.ai)"
          },
          {
            "Item": "iPhone",
            "Link": "[App Store listing](https://apps.apple.com/us/app/notely-voice-ai-voice-to-text/id6745835691)"
          },
          {
            "Item": "Android",
            "Link": "[Google Play listing](https://play.google.com/store/apps/details?id=com.module.notelycompose.android)"
          },
          {
            "Item": "Android (open source)",
            "Link": "[F-Droid listing](https://f-droid.org/en/packages/com.module.notelycompose.android)"
          },
          {
            "Item": "Source code",
            "Link": "[Notely Voice on GitHub](https://github.com/Notely-Voice/NotelyVoice)"
          },
          {
            "Item": "Guest page",
            "Link": "[app.notelyvoice.ai](https://app.notelyvoice.ai)"
          },
          {
            "Item": "Plans and prices",
            "Link": "[Pricing page](https://notelyvoice.ai/pricing)"
          }
        ],
        "note": "The pages read name no minimum phone specification or model size. On-device transcription needs a language model downloaded once."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Notely Voice"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Notely Voice": "2.0.8 (App Store); 1.3.5 (F-Droid)"
          },
          {
            "Attribute": "Last updated",
            "Notely Voice": "19 December 2026"
          },
          {
            "Attribute": "Licence",
            "Notely Voice": "GPL-3.0 open-source build; store version proprietary"
          },
          {
            "Attribute": "Platform",
            "Notely Voice": "iPhone, Android"
          },
          {
            "Attribute": "Processing",
            "Notely Voice": "On-device transcription; cloud for live sessions"
          },
          {
            "Attribute": "Price",
            "Notely Voice": "Free tier; $49.99 once; subscriptions"
          },
          {
            "Attribute": "Company",
            "Notely Voice": "Notely Voice, Inc. (App Store seller)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-notely-voice",
        "title": "What Notely Voice Does",
        "content": [
          "**Notely Voice records or imports audio, transcribes it on the phone and organises the notes.** It also offers summaries, folders, search, reminders and export to PDF, DOCX or TXT.",
          "Live Translator lets you speak in one language while guests read along in theirs. Guests join with a QR code or PIN at a web page; Conference mode supports up to 50 guests on the Cloud AI plan.",
          "Notes can be connected to ChatGPT, Claude and other assistants through an MCP connection, with your permission."
        ]
      },
      "details": {
        "id": "two-versions",
        "title": "Open-Source Build and Store Version",
        "content": [
          "**The project ships two different apps under one name.** The README says the F-Droid build is a separate, older codebase and that the store version was rebuilt from scratch with a new design."
        ],
        "columns": [
          "Item",
          "F-Droid build",
          "Store version"
        ],
        "rows": [
          {
            "Item": "Licence",
            "F-Droid build": "GPL-3.0, open source",
            "Store version": "Proprietary"
          },
          {
            "Item": "Platform",
            "F-Droid build": "Android",
            "Store version": "iPhone and Android"
          },
          {
            "Item": "Live Translator",
            "F-Droid build": "No",
            "Store version": "Yes"
          },
          {
            "Item": "Price",
            "F-Droid build": "Free",
            "Store version": "Free tier, purchase, subscriptions"
          },
          {
            "Item": "Version read",
            "F-Droid build": "1.3.5",
            "Store version": "2.0.8 (App Store)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**On-device features keep audio and text on the phone; several other features do not.** PromptQuorum did not inspect the traffic."
        ],
        "items": [
          "The privacy policy says notes are stored in a local database on the device.",
          "Connecting an AI assistant syncs notes, transcripts, summaries and folders to the company's cloud servers so the assistant can search them.",
          "Cloud transcription, cloud summaries, Conference and Conversation send audio or text online.",
          "The policy states that it uses no cookies or similar tracking technologies in the app, on the website or on the guest page.",
          "The privacy and terms pages read name no company country, so no headquarters flag is shown."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Notely Voice vs. Alternatives",
        "content": [
          "These voice tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Notely Voice",
            "Pick it when": "You want phone voice notes with optional live translation",
            "Price": "Free tier; $49.99 once"
          },
          {
            "Tool": "[Whisper Notes](/power-local-llm/whisper-notes-review)",
            "Pick it when": "You want offline voice notes on iPhone and Mac",
            "Price": "Paid app"
          },
          {
            "Tool": "[Handy](/power-local-llm/handy-review)",
            "Pick it when": "You want free desktop dictation into any app",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Notely Voice free?",
            "a": "There is a free tier with note taking, import and export and one hour of free live sessions. Private AI and Cloud AI are paid, and a one-time purchase costs $49.99."
          },
          {
            "q": "Is Notely Voice open source?",
            "a": "Only the Android build on F-Droid, under GPL-3.0. The App Store and Google Play version is proprietary."
          },
          {
            "q": "Does Live Translator work offline?",
            "a": "Face to face mode does. Conference and Conversation need an internet connection."
          },
          {
            "q": "How many languages are supported?",
            "a": "The project lists on-device transcription in 100+ languages and live translation readable in 100+ languages."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Notely Voice suits people who want voice notes transcribed on the phone and, optionally, live translation for groups, and who accept that the translator and cloud AI go online.",
          "The reservations: there are two different apps under one name, the open-source build lacks the translator and the subscription prices are not listed on the pages read."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/Notely-Voice/NotelyVoice) — README, licence and documentation.",
          "[F-Droid](https://f-droid.org/en/packages/com.module.notelycompose.android) — open-source build version.",
          "[App Store](https://apps.apple.com/us/app/notely-voice-ai-voice-to-text/id6745835691) — version 2.0.8.",
          "[Pricing](https://notelyvoice.ai/pricing) — plans and features.",
          "[FAQ](https://notelyvoice.ai/faq) — Live Translator modes.",
          "[Privacy policy](https://notelyvoice.ai/privacy) — data handling."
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
    "heroImage": "/images/notely-voice-review-hero-de.webp",
    "title": "Notely Voice Test: Sprachnotizen auf dem Handy und Live-Übersetzer",
    "seoTitle": "Notely Voice Test: Sprachnotizen auf dem Gerät",
    "intro": "Notely Voice ist eine Sprachnotiz-App für iPhone und Android, die auf dem Gerät transkribiert, plus ein Live-Übersetzer, der die Cloud nutzt. Es gibt sie als Open-Source-Build für Android und als proprietäre Store-Version. Dieser Test behandelt beide Versionen, Preise, was auf dem Handy bleibt und was sich zum Vergleich lohnt.",
    "metaDescription": "Notely Voice transkribiert Sprachnotizen auf dem Handy in 100+ Sprachen; der Live-Übersetzer nutzt die Cloud. GPL-3.0-Build, Store-Version, Preise, Datenschutz.",
    "twitterDescription": "Notely Voice im Test: Sprachnotizen auf dem Gerät für iPhone und Android, Live-Übersetzung per Cloud. Quellen geprüft, nicht selbst getestet.",
    "audience": "Menschen, die Notizen auf dem Handy diktieren und transkribieren wollen, mit Transkription auf dem Gerät, und wissen möchten, welche Teile der App online gehen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "notely voice review",
    "targetKeywords": [
      "notely voice test",
      "sprachnotizen auf dem gerät",
      "private transkription app",
      "open source sprachnotizen android",
      "live übersetzer app"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Notely Voice ist eine Sprachnotiz-App für iPhone und Android, die auf dem Gerät transkribiert und einen Live-Übersetzer über die Cloud ergänzt.** Es gibt zwei Versionen: einen GPL-3.0-Build auf F-Droid und eine proprietäre Store-Version. Dieser Test stützt sich auf Repository, Website und Store-Einträge, nicht auf eigene Praxistests.",
    "quickAnswerTop": {
      "de": {
        "question": "Bleibt mein Audio mit Notely Voice auf dem Handy?",
        "answer": "Notizen, Transkription auf dem Gerät und die Face-to-face-Übersetzung bleiben auf dem Handy. Cloud-Transkription, Zusammenfassungen, Conference- und Conversation-Sitzungen sowie verbundene KI-Assistenten senden Daten online.",
        "bullets": [
          "Der Open-Source-Build (GPL-3.0) gibt es nur für Android; die Store-Version läuft auch auf dem iPhone.",
          "Es gibt eine kostenlose Stufe; ein Einmalkauf kostet 49,99 USD, Abos kosten mehr.",
          "Der Live-Übersetzer steckt nur in der proprietären Store-Version."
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
        "label": "Notely Voice holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-notely-voice"
      },
      {
        "label": "Zwei Versionen",
        "anchor": "two-versions"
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
            "text": "Notely Voice ist eine Handy-App, die Sprachnotizen auf dem Gerät aufnimmt und transkribiert und einen Live-Übersetzer bietet."
          },
          {
            "type": "plain-terms",
            "text": "Sie nehmen Audio auf oder importieren es, erhalten Transkript und Zusammenfassung und können anderen eine Live-Übersetzung in deren Sprache zeigen."
          }
        ],
        "items": [
          "Transkription auf dem Gerät in über 100 Sprachen, laut Projekt.",
          "Der Live-Übersetzer hat drei Modi: Face to face (offline), Conference und Conversation (Cloud).",
          "Der GPL-3.0-Build auf F-Droid hat keinen Live-Übersetzer; die Store-Version schon.",
          "Die App-Store-Version 2.0.8 erschien am 19. Dezember 2026; F-Droid listet Version 1.3.5.",
          "Notizen lassen sich als PDF, DOCX oder TXT exportieren."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Notely Voice holen",
        "content": [
          "**Installieren Sie die Store-Version aus dem App Store oder von Google Play, oder den Open-Source-Build für Android über F-Droid.** Gäste einer Live-Sitzung brauchen keine App: Sie öffnen eine Webseite und geben einen Code ein."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[notelyvoice.ai](https://notelyvoice.ai)"
          },
          {
            "Angebot": "iPhone",
            "Link": "[App-Store-Eintrag](https://apps.apple.com/us/app/notely-voice-ai-voice-to-text/id6745835691)"
          },
          {
            "Angebot": "Android",
            "Link": "[Google-Play-Eintrag](https://play.google.com/store/apps/details?id=com.module.notelycompose.android)"
          },
          {
            "Angebot": "Android (Open Source)",
            "Link": "[F-Droid-Eintrag](https://f-droid.org/en/packages/com.module.notelycompose.android)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Notely Voice auf GitHub](https://github.com/Notely-Voice/NotelyVoice)"
          },
          {
            "Angebot": "Gästeseite",
            "Link": "[app.notelyvoice.ai](https://app.notelyvoice.ai)"
          },
          {
            "Angebot": "Tarife und Preise",
            "Link": "[Preisseite](https://notelyvoice.ai/pricing)"
          }
        ],
        "note": "Die gelesenen Seiten nennen keine Mindestausstattung des Handys und keine Modellgröße. Für die Transkription auf dem Gerät wird einmalig ein Sprachmodell heruntergeladen."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Notely Voice"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Notely Voice": "2.0.8 (App Store); 1.3.5 (F-Droid)"
          },
          {
            "Merkmal": "Letztes Update",
            "Notely Voice": "19. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Notely Voice": "Open-Source-Build GPL-3.0; Store-Version proprietär"
          },
          {
            "Merkmal": "Plattform",
            "Notely Voice": "iPhone, Android"
          },
          {
            "Merkmal": "Verarbeitung",
            "Notely Voice": "Transkription auf dem Gerät; Cloud für Live-Sitzungen"
          },
          {
            "Merkmal": "Preis",
            "Notely Voice": "Kostenlose Stufe; 49,99 USD einmalig; Abos"
          },
          {
            "Merkmal": "Firma",
            "Notely Voice": "Notely Voice, Inc. (Verkäufer im App Store)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-notely-voice",
        "title": "Was Notely Voice macht",
        "content": [
          "**Notely Voice nimmt Audio auf oder importiert es, transkribiert es auf dem Handy und ordnet die Notizen.** Dazu kommen Zusammenfassungen, Ordner, Suche, Erinnerungen und der Export als PDF, DOCX oder TXT.",
          "Der Live-Übersetzer lässt Sie in einer Sprache sprechen, während Gäste in ihrer mitlesen. Gäste treten per QR-Code oder PIN auf einer Webseite bei; im Tarif Cloud AI sind im Conference-Modus bis zu 50 Gäste möglich.",
          "Notizen lassen sich mit Ihrer Erlaubnis über eine MCP-Verbindung mit ChatGPT, Claude und anderen Assistenten verbinden."
        ]
      },
      "details": {
        "id": "two-versions",
        "title": "Open-Source-Build und Store-Version",
        "content": [
          "**Das Projekt liefert unter einem Namen zwei verschiedene Apps.** Laut README ist der F-Droid-Build eine eigene, ältere Codebasis, während die Store-Version von Grund auf neu mit neuem Design gebaut wurde."
        ],
        "columns": [
          "Merkmal",
          "F-Droid-Build",
          "Store-Version"
        ],
        "rows": [
          {
            "Merkmal": "Lizenz",
            "F-Droid-Build": "GPL-3.0, Open Source",
            "Store-Version": "Proprietär"
          },
          {
            "Merkmal": "Plattform",
            "F-Droid-Build": "Android",
            "Store-Version": "iPhone und Android"
          },
          {
            "Merkmal": "Live-Übersetzer",
            "F-Droid-Build": "Nein",
            "Store-Version": "Ja"
          },
          {
            "Merkmal": "Preis",
            "F-Droid-Build": "Kostenlos",
            "Store-Version": "Gratisstufe, Kauf, Abos"
          },
          {
            "Merkmal": "Gelesene Version",
            "F-Droid-Build": "1.3.5",
            "Store-Version": "2.0.8 (App Store)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Funktionen auf dem Gerät halten Audio und Text auf dem Handy; mehrere andere Funktionen tun das nicht.** PromptQuorum hat den Datenverkehr nicht untersucht."
        ],
        "items": [
          "Laut Datenschutzerklärung liegen Notizen in einer lokalen Datenbank auf dem Gerät.",
          "Wer einen KI-Assistenten verbindet, synchronisiert Notizen, Transkripte, Zusammenfassungen und Ordner mit den Cloud-Servern des Unternehmens, damit der Assistent sie durchsuchen kann.",
          "Cloud-Transkription, Cloud-Zusammenfassungen, Conference und Conversation senden Audio oder Text online.",
          "Die Erklärung sagt, dass in der App, auf der Website und auf der Gästeseite keine Cookies oder ähnliche Tracking-Technologien verwendet werden.",
          "Die gelesenen Datenschutz- und Nutzungsseiten nennen kein Sitzland des Unternehmens, daher gibt es keine Länderflagge."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Notely Voice im Vergleich mit Alternativen",
        "content": [
          "Auch diese Sprachwerkzeuge stehen im Verzeichnis."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Notely Voice",
            "Sinnvoll, wenn": "Sie Sprachnotizen am Handy mit optionaler Live-Übersetzung wollen",
            "Preis": "Gratisstufe; 49,99 USD einmalig"
          },
          {
            "Werkzeug": "[Whisper Notes](/de/power-local-llm/whisper-notes-review)",
            "Sinnvoll, wenn": "Sie Offline-Sprachnotizen für iPhone und Mac wollen",
            "Preis": "Bezahlte App"
          },
          {
            "Werkzeug": "[Handy](/de/power-local-llm/handy-review)",
            "Sinnvoll, wenn": "Sie kostenloses Diktat am Desktop in jede App wollen",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Notely Voice kostenlos?",
            "a": "Es gibt eine kostenlose Stufe mit Notizen, Import und Export sowie einer Stunde Live-Sitzungen. Private AI und Cloud AI sind kostenpflichtig, ein Einmalkauf kostet 49,99 USD."
          },
          {
            "q": "Ist Notely Voice Open Source?",
            "a": "Nur der Android-Build auf F-Droid, unter GPL-3.0. Die Version im App Store und bei Google Play ist proprietär."
          },
          {
            "q": "Funktioniert der Live-Übersetzer offline?",
            "a": "Der Modus Face to face schon. Conference und Conversation brauchen eine Internetverbindung."
          },
          {
            "q": "Wie viele Sprachen werden unterstützt?",
            "a": "Das Projekt nennt Transkription auf dem Gerät in über 100 Sprachen und Live-Übersetzung, lesbar in über 100 Sprachen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Notely Voice passt zu Menschen, die Sprachnotizen auf dem Handy transkribieren und optional Gruppen live übersetzen wollen und akzeptieren, dass Übersetzer und Cloud-KI online laufen.",
          "Die Vorbehalte: Unter einem Namen gibt es zwei verschiedene Apps, dem Open-Source-Build fehlt der Übersetzer und die Abopreise standen auf den gelesenen Seiten nicht."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/Notely-Voice/NotelyVoice) — README, Lizenz und Dokumentation.",
          "[F-Droid](https://f-droid.org/en/packages/com.module.notelycompose.android) — Version des Open-Source-Builds.",
          "[App Store](https://apps.apple.com/us/app/notely-voice-ai-voice-to-text/id6745835691) — Version 2.0.8.",
          "[Pricing](https://notelyvoice.ai/pricing) — Tarife und Funktionen.",
          "[FAQ](https://notelyvoice.ai/faq) — Modi des Live-Übersetzers.",
          "[Privacy policy](https://notelyvoice.ai/privacy) — Umgang mit Daten."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Lokale KI für Sprache und Audio im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared) — Sprachwerkzeuge nebeneinander.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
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
    "heroImage": "/images/notely-voice-review-hero-es.webp",
    "title": "Reseña de Notely Voice: notas de voz en el móvil y traductor en vivo",
    "seoTitle": "Notely Voice: notas de voz en el propio móvil",
    "intro": "Notely Voice es una app de notas de voz para iPhone y Android que transcribe en el dispositivo, con un traductor en vivo que usa la nube. Existe como build de código abierto para Android y como versión propietaria de las tiendas. Esta reseña cubre ambas versiones, los precios, qué se queda en el móvil y qué comparar.",
    "metaDescription": "Notely Voice transcribe notas de voz en tu móvil en más de 100 idiomas; la traducción en vivo usa la nube. Build GPL-3.0, versión de tienda, precios, privacidad.",
    "twitterDescription": "Reseña de Notely Voice: notas de voz en el dispositivo para iPhone y Android, traducción en vivo en la nube. Fuentes revisadas, sin pruebas prácticas.",
    "audience": "Personas que quieren dictar y transcribir notas en el móvil, con transcripción en el dispositivo, y saber qué partes de la app van a internet.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "notely voice review",
    "targetKeywords": [
      "reseña notely voice",
      "notas de voz en el dispositivo",
      "app de transcripción privada",
      "notas de voz open source android",
      "app de traductor en vivo"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Notely Voice es una app de notas de voz para iPhone y Android que transcribe en el dispositivo y añade un traductor en vivo que funciona en la nube.** Hay dos versiones: un build GPL-3.0 en F-Droid y una versión propietaria de las tiendas. Esta reseña se basa en el repositorio, el sitio web y las fichas de las tiendas, no en pruebas prácticas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Notely Voice mantiene mi audio en el móvil?",
        "answer": "Las notas, la transcripción en el dispositivo y la traducción cara a cara se quedan en el móvil. La transcripción en la nube, los resúmenes, las sesiones Conference y Conversation y los asistentes de IA conectados envían datos a internet.",
        "bullets": [
          "El build de código abierto (GPL-3.0) es solo para Android; la versión de tienda también funciona en iPhone.",
          "Hay un nivel gratuito; una compra única cuesta 49.99 USD y las suscripciones cuestan más.",
          "El traductor en vivo solo está en la versión propietaria de las tiendas."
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
        "label": "Obtener Notely Voice",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-notely-voice"
      },
      {
        "label": "Dos versiones",
        "anchor": "two-versions"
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
            "text": "Notely Voice es una app para móvil que graba y transcribe notas de voz en el dispositivo y ofrece un traductor en vivo."
          },
          {
            "type": "plain-terms",
            "text": "Grabas o importas audio, obtienes una transcripción y un resumen, y puedes mostrar una traducción en vivo a otras personas en su idioma."
          }
        ],
        "items": [
          "Transcripción en el dispositivo en más de 100 idiomas, según el proyecto.",
          "El traductor en vivo tiene tres modos: Face to face (sin conexión), Conference y Conversation (nube).",
          "El build GPL-3.0 de F-Droid no incluye el traductor en vivo; la versión de tienda sí.",
          "La versión 2.0.8 de la App Store salió el 19 de diciembre de 2026; F-Droid lista la 1.3.5.",
          "Las notas se pueden exportar como PDF, DOCX o TXT."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener Notely Voice",
        "content": [
          "**Instala la versión de tienda desde la App Store o Google Play, o el build de código abierto para Android desde F-Droid.** Los invitados de una sesión en vivo no necesitan la app: abren una página web e introducen un código."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[notelyvoice.ai](https://notelyvoice.ai)"
          },
          {
            "Elemento": "iPhone",
            "Enlace": "[Ficha de la App Store](https://apps.apple.com/us/app/notely-voice-ai-voice-to-text/id6745835691)"
          },
          {
            "Elemento": "Android",
            "Enlace": "[Ficha de Google Play](https://play.google.com/store/apps/details?id=com.module.notelycompose.android)"
          },
          {
            "Elemento": "Android (código abierto)",
            "Enlace": "[Ficha de F-Droid](https://f-droid.org/en/packages/com.module.notelycompose.android)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Notely Voice en GitHub](https://github.com/Notely-Voice/NotelyVoice)"
          },
          {
            "Elemento": "Página de invitados",
            "Enlace": "[app.notelyvoice.ai](https://app.notelyvoice.ai)"
          },
          {
            "Elemento": "Planes y precios",
            "Enlace": "[Página de precios](https://notelyvoice.ai/pricing)"
          }
        ],
        "note": "Las páginas leídas no indican requisitos mínimos del teléfono ni el tamaño del modelo. La transcripción en el dispositivo necesita descargar una vez un modelo de idioma."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Notely Voice"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Notely Voice": "2.0.8 (App Store); 1.3.5 (F-Droid)"
          },
          {
            "Atributo": "Última actualización",
            "Notely Voice": "19 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Notely Voice": "Build de código abierto GPL-3.0; versión de tienda propietaria"
          },
          {
            "Atributo": "Plataforma",
            "Notely Voice": "iPhone, Android"
          },
          {
            "Atributo": "Procesamiento",
            "Notely Voice": "Transcripción en el dispositivo; nube para sesiones en vivo"
          },
          {
            "Atributo": "Precio",
            "Notely Voice": "Nivel gratuito; 49.99 USD una vez; suscripciones"
          },
          {
            "Atributo": "Empresa",
            "Notely Voice": "Notely Voice, Inc. (vendedor en la App Store)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-notely-voice",
        "title": "Qué hace Notely Voice",
        "content": [
          "**Notely Voice graba o importa audio, lo transcribe en el móvil y organiza las notas.** También ofrece resúmenes, carpetas, búsqueda, recordatorios y exportación a PDF, DOCX o TXT.",
          "El traductor en vivo te permite hablar en un idioma mientras los invitados leen en el suyo. Los invitados entran con un código QR o un PIN en una página web; el modo Conference admite hasta 50 invitados con el plan Cloud AI.",
          "Las notas se pueden conectar, con tu permiso, a ChatGPT, Claude y otros asistentes mediante una conexión MCP."
        ]
      },
      "details": {
        "id": "two-versions",
        "title": "Build de código abierto y versión de tienda",
        "content": [
          "**El proyecto ofrece dos apps distintas con el mismo nombre.** Según el README, el build de F-Droid es una base de código aparte y más antigua, y la versión de tienda se reconstruyó desde cero con un diseño nuevo."
        ],
        "columns": [
          "Elemento",
          "Build de F-Droid",
          "Versión de tienda"
        ],
        "rows": [
          {
            "Elemento": "Licencia",
            "Build de F-Droid": "GPL-3.0, código abierto",
            "Versión de tienda": "Propietaria"
          },
          {
            "Elemento": "Plataforma",
            "Build de F-Droid": "Android",
            "Versión de tienda": "iPhone y Android"
          },
          {
            "Elemento": "Traductor en vivo",
            "Build de F-Droid": "No",
            "Versión de tienda": "Sí"
          },
          {
            "Elemento": "Precio",
            "Build de F-Droid": "Gratis",
            "Versión de tienda": "Nivel gratuito, compra, suscripciones"
          },
          {
            "Elemento": "Versión leída",
            "Build de F-Droid": "1.3.5",
            "Versión de tienda": "2.0.8 (App Store)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Las funciones en el dispositivo mantienen el audio y el texto en el móvil; varias otras no.** PromptQuorum no inspeccionó el tráfico."
        ],
        "items": [
          "La política de privacidad dice que las notas se guardan en una base de datos local del dispositivo.",
          "Conectar un asistente de IA sincroniza notas, transcripciones, resúmenes y carpetas con los servidores en la nube de la empresa para que el asistente pueda buscarlos.",
          "La transcripción en la nube, los resúmenes en la nube, Conference y Conversation envían audio o texto a internet.",
          "La política afirma que no usa cookies ni tecnologías de seguimiento similares en la app, en el sitio web ni en la página de invitados.",
          "Las páginas de privacidad y condiciones leídas no nombran el país de la empresa, así que no se muestra bandera de sede."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Notely Voice frente a alternativas",
        "content": [
          "Estas herramientas de voz también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Notely Voice",
            "Elígela si": "Quieres notas de voz en el móvil con traducción en vivo opcional",
            "Precio": "Nivel gratuito; 49.99 USD una vez"
          },
          {
            "Herramienta": "[Whisper Notes](/es/power-local-llm/whisper-notes-review)",
            "Elígela si": "Quieres notas de voz sin conexión en iPhone y Mac",
            "Precio": "App de pago"
          },
          {
            "Herramienta": "[Handy](/es/power-local-llm/handy-review)",
            "Elígela si": "Quieres dictado gratis en el escritorio hacia cualquier app",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Notely Voice es gratis?",
            "a": "Hay un nivel gratuito con notas, importación y exportación y una hora de sesiones en vivo. Private AI y Cloud AI son de pago, y una compra única cuesta 49.99 USD."
          },
          {
            "q": "¿Notely Voice es de código abierto?",
            "a": "Solo el build de Android en F-Droid, con licencia GPL-3.0. La versión de la App Store y Google Play es propietaria."
          },
          {
            "q": "¿El traductor en vivo funciona sin conexión?",
            "a": "El modo Face to face sí. Conference y Conversation necesitan conexión a internet."
          },
          {
            "q": "¿Cuántos idiomas admite?",
            "a": "El proyecto indica transcripción en el dispositivo en más de 100 idiomas y traducción en vivo legible en más de 100 idiomas."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Notely Voice encaja con quien quiere transcribir notas de voz en el móvil y, de forma opcional, traducir en vivo para grupos, y acepta que el traductor y la IA en la nube se conectan a internet.",
          "Las reservas: hay dos apps distintas con el mismo nombre, el build de código abierto no incluye el traductor y los precios de las suscripciones no aparecían en las páginas leídas."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/Notely-Voice/NotelyVoice) — README, licencia y documentación.",
          "[F-Droid](https://f-droid.org/en/packages/com.module.notelycompose.android) — versión del build de código abierto.",
          "[App Store](https://apps.apple.com/us/app/notely-voice-ai-voice-to-text/id6745835691) — versión 2.0.8.",
          "[Pricing](https://notelyvoice.ai/pricing) — planes y funciones.",
          "[FAQ](https://notelyvoice.ai/faq) — modos del traductor en vivo.",
          "[Privacy policy](https://notelyvoice.ai/privacy) — tratamiento de datos."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Voz y audio con IA local, comparados](/es/power-local-llm/local-llm-voice-audio-compared) — herramientas de voz lado a lado.",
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
    "heroImage": "/images/notely-voice-review-hero-fr.webp",
    "title": "Test de Notely Voice : notes vocales sur le téléphone et traducteur en direct",
    "seoTitle": "Notely Voice : notes vocales sur l’appareil",
    "intro": "Notely Voice est une appli de notes vocales pour iPhone et Android qui transcrit sur l’appareil, avec un traducteur en direct qui passe par le cloud. Elle existe en build open source pour Android et en version propriétaire des stores. Ce test couvre les deux versions, les prix, ce qui reste sur le téléphone et ce qu’il faut comparer.",
    "metaDescription": "Notely Voice transcrit vos notes vocales sur le téléphone en plus de 100 langues ; la traduction en direct passe par le cloud. Build GPL-3.0, version store, prix.",
    "twitterDescription": "Test de Notely Voice : notes vocales sur l’appareil pour iPhone et Android, traduction en direct via le cloud. Sources vérifiées, pas d’essai pratique.",
    "audience": "Personnes qui veulent dicter et transcrire des notes sur téléphone, avec une transcription sur l’appareil, et savoir quelles parties de l’appli passent par Internet.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "notely voice review",
    "targetKeywords": [
      "test notely voice",
      "notes vocales sur l’appareil",
      "appli de transcription privée",
      "notes vocales open source android",
      "appli traducteur en direct"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Notely Voice est une appli de notes vocales pour iPhone et Android qui transcrit sur l’appareil et ajoute un traducteur en direct qui passe par le cloud.** Il existe deux versions : un build GPL-3.0 sur F-Droid et une version propriétaire des stores. Ce test s’appuie sur le dépôt, le site web et les fiches des stores, pas sur un essai pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "Notely Voice garde-t-il mon audio sur le téléphone ?",
        "answer": "Les notes, la transcription sur l’appareil et la traduction en face à face restent sur le téléphone. La transcription cloud, les résumés, les sessions Conference et Conversation et les assistants d’IA connectés envoient des données en ligne.",
        "bullets": [
          "Le build open source (GPL-3.0) n’existe que pour Android ; la version store fonctionne aussi sur iPhone.",
          "Une offre gratuite existe ; un achat unique coûte 49.99 USD et les abonnements coûtent plus.",
          "Le traducteur en direct n’est que dans la version propriétaire des stores."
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
        "label": "Obtenir Notely Voice",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctions",
        "anchor": "what-is-notely-voice"
      },
      {
        "label": "Deux versions",
        "anchor": "two-versions"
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
            "text": "Notely Voice est une appli mobile qui enregistre et transcrit des notes vocales sur l’appareil et propose un traducteur en direct."
          },
          {
            "type": "plain-terms",
            "text": "Vous enregistrez ou importez de l’audio, obtenez une transcription et un résumé, et pouvez montrer une traduction en direct à d’autres personnes dans leur langue."
          }
        ],
        "items": [
          "Transcription sur l’appareil dans plus de 100 langues, selon le projet.",
          "Le traducteur en direct a trois modes : Face to face (hors ligne), Conference et Conversation (cloud).",
          "Le build GPL-3.0 de F-Droid n’a pas le traducteur en direct ; la version store l’a.",
          "La version 2.0.8 de l’App Store est sortie le 19 décembre 2026 ; F-Droid indique la 1.3.5.",
          "Les notes s’exportent en PDF, DOCX ou TXT."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Notely Voice",
        "content": [
          "**Installez la version store depuis l’App Store ou Google Play, ou le build open source pour Android depuis F-Droid.** Les invités d’une session en direct n’ont pas besoin de l’appli : ils ouvrent une page web et saisissent un code."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[notelyvoice.ai](https://notelyvoice.ai)"
          },
          {
            "Élément": "iPhone",
            "Lien": "[Fiche App Store](https://apps.apple.com/us/app/notely-voice-ai-voice-to-text/id6745835691)"
          },
          {
            "Élément": "Android",
            "Lien": "[Fiche Google Play](https://play.google.com/store/apps/details?id=com.module.notelycompose.android)"
          },
          {
            "Élément": "Android (open source)",
            "Lien": "[Fiche F-Droid](https://f-droid.org/en/packages/com.module.notelycompose.android)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Notely Voice sur GitHub](https://github.com/Notely-Voice/NotelyVoice)"
          },
          {
            "Élément": "Page des invités",
            "Lien": "[app.notelyvoice.ai](https://app.notelyvoice.ai)"
          },
          {
            "Élément": "Offres et prix",
            "Lien": "[Page des tarifs](https://notelyvoice.ai/pricing)"
          }
        ],
        "note": "Les pages lues n’indiquent ni configuration minimale du téléphone ni taille de modèle. La transcription sur l’appareil exige de télécharger une fois un modèle de langue."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Notely Voice"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Notely Voice": "2.0.8 (App Store) ; 1.3.5 (F-Droid)"
          },
          {
            "Critère": "Dernière mise à jour",
            "Notely Voice": "19 décembre 2026"
          },
          {
            "Critère": "Licence",
            "Notely Voice": "Build open source GPL-3.0 ; version store propriétaire"
          },
          {
            "Critère": "Plateforme",
            "Notely Voice": "iPhone, Android"
          },
          {
            "Critère": "Traitement",
            "Notely Voice": "Transcription sur l’appareil ; cloud pour les sessions en direct"
          },
          {
            "Critère": "Prix",
            "Notely Voice": "Offre gratuite ; 49.99 USD une fois ; abonnements"
          },
          {
            "Critère": "Entreprise",
            "Notely Voice": "Notely Voice, Inc. (vendeur sur l’App Store)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-notely-voice",
        "title": "Ce que fait Notely Voice",
        "content": [
          "**Notely Voice enregistre ou importe de l’audio, le transcrit sur le téléphone et organise les notes.** Elle propose aussi des résumés, des dossiers, une recherche, des rappels et l’export en PDF, DOCX ou TXT.",
          "Le traducteur en direct vous laisse parler dans une langue pendant que les invités lisent dans la leur. Ils rejoignent la session par QR code ou PIN sur une page web ; le mode Conference accueille jusqu’à 50 invités avec l’offre Cloud AI.",
          "Les notes peuvent, avec votre autorisation, être reliées à ChatGPT, Claude et d’autres assistants par une connexion MCP."
        ]
      },
      "details": {
        "id": "two-versions",
        "title": "Build open source et version store",
        "content": [
          "**Le projet propose deux applis différentes sous un même nom.** Selon le README, le build F-Droid est une base de code distincte et plus ancienne, et la version store a été reconstruite de zéro avec un nouveau design."
        ],
        "columns": [
          "Élément",
          "Build F-Droid",
          "Version store"
        ],
        "rows": [
          {
            "Élément": "Licence",
            "Build F-Droid": "GPL-3.0, open source",
            "Version store": "Propriétaire"
          },
          {
            "Élément": "Plateforme",
            "Build F-Droid": "Android",
            "Version store": "iPhone et Android"
          },
          {
            "Élément": "Traducteur en direct",
            "Build F-Droid": "Non",
            "Version store": "Oui"
          },
          {
            "Élément": "Prix",
            "Build F-Droid": "Gratuit",
            "Version store": "Offre gratuite, achat, abonnements"
          },
          {
            "Élément": "Version lue",
            "Build F-Droid": "1.3.5",
            "Version store": "2.0.8 (App Store)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Les fonctions sur l’appareil gardent l’audio et le texte sur le téléphone ; plusieurs autres non.** PromptQuorum n’a pas inspecté le trafic."
        ],
        "items": [
          "La politique de confidentialité indique que les notes sont stockées dans une base de données locale sur l’appareil.",
          "Connecter un assistant d’IA synchronise notes, transcriptions, résumés et dossiers vers les serveurs cloud de l’entreprise pour que l’assistant puisse les consulter.",
          "La transcription cloud, les résumés cloud, Conference et Conversation envoient de l’audio ou du texte en ligne.",
          "La politique précise qu’elle n’utilise ni cookies ni technologies de suivi similaires dans l’appli, sur le site ou sur la page des invités.",
          "Les pages de confidentialité et de conditions lues ne nomment aucun pays pour l’entreprise ; aucun drapeau de siège n’est donc affiché."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Notely Voice face aux alternatives",
        "content": [
          "Ces outils vocaux figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Notely Voice",
            "À choisir si": "Vous voulez des notes vocales sur téléphone avec traduction en direct facultative",
            "Prix": "Offre gratuite ; 49.99 USD une fois"
          },
          {
            "Outil": "[Whisper Notes](/fr/power-local-llm/whisper-notes-review)",
            "À choisir si": "Vous voulez des notes vocales hors ligne sur iPhone et Mac",
            "Prix": "Appli payante"
          },
          {
            "Outil": "[Handy](/fr/power-local-llm/handy-review)",
            "À choisir si": "Vous voulez une dictée gratuite sur ordinateur vers toute appli",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Notely Voice est-il gratuit ?",
            "a": "Une offre gratuite comprend la prise de notes, l’import, l’export et une heure de sessions en direct. Private AI et Cloud AI sont payants, et un achat unique coûte 49.99 USD."
          },
          {
            "q": "Notely Voice est-il open source ?",
            "a": "Seul le build Android de F-Droid l’est, sous GPL-3.0. La version de l’App Store et de Google Play est propriétaire."
          },
          {
            "q": "Le traducteur en direct fonctionne-t-il hors ligne ?",
            "a": "Le mode Face to face, oui. Conference et Conversation exigent une connexion Internet."
          },
          {
            "q": "Combien de langues sont prises en charge ?",
            "a": "Le projet indique une transcription sur l’appareil dans plus de 100 langues et une traduction en direct lisible dans plus de 100 langues."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Notely Voice convient à ceux qui veulent transcrire des notes vocales sur leur téléphone et, en option, traduire en direct pour des groupes, et qui acceptent que le traducteur et l’IA cloud passent par Internet.",
          "Les réserves : deux applis différentes portent le même nom, le build open source n’a pas le traducteur et les prix des abonnements ne figuraient pas sur les pages lues."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/Notely-Voice/NotelyVoice) — README, licence et documentation.",
          "[F-Droid](https://f-droid.org/en/packages/com.module.notelycompose.android) — version du build open source.",
          "[App Store](https://apps.apple.com/us/app/notely-voice-ai-voice-to-text/id6745835691) — version 2.0.8.",
          "[Pricing](https://notelyvoice.ai/pricing) — offres et fonctions.",
          "[FAQ](https://notelyvoice.ai/faq) — modes du traducteur en direct.",
          "[Privacy policy](https://notelyvoice.ai/privacy) — traitement des données."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Voix et audio en IA locale : comparatif](/fr/power-local-llm/local-llm-voice-audio-compared) — outils vocaux côte à côte.",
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
    "heroImage": "/images/notely-voice-review-hero-ja.webp",
    "title": "Notely Voiceレビュー：スマホの音声メモとライブ翻訳",
    "seoTitle": "Notely Voiceレビュー：端末内で文字起こしする音声メモ",
    "intro": "Notely VoiceはiPhoneとAndroid向けの音声メモアプリで、文字起こしを端末内で行い、ライブ翻訳はクラウドを使います。オープンソースのAndroid版と、プロプライエタリのストア版があります。このレビューでは両バージョン、料金、端末に残るデータ、比較対象を整理します。",
    "metaDescription": "Notely Voiceは音声メモを端末内で100以上の言語で文字起こしし、ライブ翻訳はクラウドを使います。GPL-3.0版、ストア版、料金、プライバシーを解説します。",
    "twitterDescription": "Notely Voiceレビュー：iPhoneとAndroidの端末内音声メモ、ライブ翻訳はクラウド。出典を確認済みで、実機テストはしていません。",
    "audience": "スマートフォンでメモを音声入力して文字起こししたい方で、端末内で文字起こしできること、アプリのどの部分がオンラインになるかを知りたい方向けです。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "notely voice review",
    "targetKeywords": [
      "Notely Voice レビュー",
      "端末内 音声メモ",
      "プライベート 文字起こし アプリ",
      "オープンソース 音声メモ Android",
      "ライブ翻訳 アプリ"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Notely VoiceはiPhoneとAndroid向けの音声メモアプリで、端末内で文字起こしを行い、クラウド経由のライブ翻訳を備えます。** バージョンは2種類あり、F-DroidのGPL-3.0版と、プロプライエタリのストア版です。このレビューはリポジトリ、公式サイト、ストアの掲載情報に基づくもので、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Notely Voiceは音声を端末内にとどめますか？",
        "answer": "メモ作成、端末内の文字起こし、対面翻訳は端末内で完結します。クラウドの文字起こし、要約、Conference／Conversationセッション、連携したAIアシスタントはデータをオンラインに送ります。",
        "bullets": [
          "オープンソース版（GPL-3.0）はAndroidのみで、ストア版はiPhoneでも動きます。",
          "無料プランがあり、買い切りは49.99ドル、サブスクリプションはそれ以上です。",
          "ライブ翻訳はプロプライエタリのストア版にだけあります。"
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
        "label": "Notely Voiceの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-notely-voice"
      },
      {
        "label": "2つのバージョン",
        "anchor": "two-versions"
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
            "text": "Notely Voiceは、音声メモを端末内で録音・文字起こしし、ライブ翻訳も備えたスマートフォンアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "音声を録音または取り込むと、文字起こしと要約が得られ、ほかの人に相手の言語でライブ翻訳を見せることもできます。"
          }
        ],
        "items": [
          "プロジェクトによると、端末内の文字起こしは100以上の言語に対応します。",
          "ライブ翻訳は3モードで、Face to face（オフライン）、ConferenceとConversation（クラウド）です。",
          "F-DroidのGPL-3.0版にはライブ翻訳がなく、ストア版にはあります。",
          "App Store版2.0.8は2026年12月19日に公開され、F-Droidは1.3.5を掲載しています。",
          "メモはPDF、DOCX、TXTでエクスポートできます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Notely Voiceの入手",
        "content": [
          "**ストア版はApp StoreまたはGoogle Playから、オープンソースのAndroid版はF-Droidからインストールします。** ライブセッションのゲストはアプリ不要で、Webページを開いてコードを入力します。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[notelyvoice.ai](https://notelyvoice.ai)"
          },
          {
            "項目": "iPhone",
            "リンク": "[App Storeの掲載ページ](https://apps.apple.com/us/app/notely-voice-ai-voice-to-text/id6745835691)"
          },
          {
            "項目": "Android",
            "リンク": "[Google Playの掲載ページ](https://play.google.com/store/apps/details?id=com.module.notelycompose.android)"
          },
          {
            "項目": "Android（オープンソース）",
            "リンク": "[F-Droidの掲載ページ](https://f-droid.org/en/packages/com.module.notelycompose.android)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのNotely Voice](https://github.com/Notely-Voice/NotelyVoice)"
          },
          {
            "項目": "ゲスト用ページ",
            "リンク": "[app.notelyvoice.ai](https://app.notelyvoice.ai)"
          },
          {
            "項目": "プランと料金",
            "リンク": "[料金ページ](https://notelyvoice.ai/pricing)"
          }
        ],
        "note": "確認したページには、スマートフォンの最低要件もモデルサイズも記載がありません。端末内の文字起こしには、言語モデルを一度ダウンロードする必要があります。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Notely Voice"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Notely Voice": "2.0.8（App Store）、1.3.5（F-Droid）"
          },
          {
            "項目": "最終更新",
            "Notely Voice": "2026年12月19日"
          },
          {
            "項目": "ライセンス",
            "Notely Voice": "オープンソース版はGPL-3.0、ストア版はプロプライエタリ"
          },
          {
            "項目": "対応環境",
            "Notely Voice": "iPhone、Android"
          },
          {
            "項目": "処理",
            "Notely Voice": "文字起こしは端末内、ライブセッションはクラウド"
          },
          {
            "項目": "料金",
            "Notely Voice": "無料プランあり、買い切り49.99ドル、サブスクリプション"
          },
          {
            "項目": "運営会社",
            "Notely Voice": "Notely Voice, Inc.（App Storeの販売元）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-notely-voice",
        "title": "Notely Voiceでできること",
        "content": [
          "**Notely Voiceは、音声を録音または取り込み、スマートフォン上で文字起こしし、メモを整理します。** 要約、フォルダー、検索、リマインダー、PDF・DOCX・TXTへのエクスポートも備えます。",
          "ライブ翻訳では、あなたが一つの言語で話すあいだ、ゲストは自分の言語で読み進められます。ゲストはWebページでQRコードまたはPINから参加し、Conferenceモードはクラウド AIプランで最大50人のゲストに対応します。",
          "許可すれば、MCP接続でメモをChatGPT、Claudeなどのアシスタントにつなげられます。"
        ]
      },
      "details": {
        "id": "two-versions",
        "title": "オープンソース版とストア版",
        "content": [
          "**このプロジェクトは、同じ名前で2つの別のアプリを提供しています。** READMEによると、F-Droid版は別の古いコードベースで、ストア版は新しいデザインでゼロから作り直されました。"
        ],
        "columns": [
          "項目",
          "F-Droid版",
          "ストア版"
        ],
        "rows": [
          {
            "項目": "ライセンス",
            "F-Droid版": "GPL-3.0、オープンソース",
            "ストア版": "プロプライエタリ"
          },
          {
            "項目": "対応環境",
            "F-Droid版": "Android",
            "ストア版": "iPhoneとAndroid"
          },
          {
            "項目": "ライブ翻訳",
            "F-Droid版": "なし",
            "ストア版": "あり"
          },
          {
            "項目": "料金",
            "F-Droid版": "無料",
            "ストア版": "無料プラン、買い切り、サブスク"
          },
          {
            "項目": "確認したバージョン",
            "F-Droid版": "1.3.5",
            "ストア版": "2.0.8（App Store）"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**端末内の機能では音声とテキストが端末に残りますが、そうでない機能もいくつかあります。** PromptQuorumは通信内容を調べていません。"
        ],
        "items": [
          "プライバシーポリシーは、メモが端末内のローカルデータベースに保存されると述べています。",
          "AIアシスタントを連携すると、メモ、文字起こし、要約、フォルダーが、アシスタントが検索できるように同社のクラウドサーバーへ同期されます。",
          "クラウドの文字起こし、クラウドの要約、ConferenceとConversationは音声またはテキストをオンラインに送ります。",
          "ポリシーは、アプリ、Webサイト、ゲスト用ページでCookieや同様の追跡技術を使わないと明記しています。",
          "確認したプライバシーと利用規約のページには会社の所在国が書かれていないため、本社の国旗は表示していません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Notely Voiceと代替ツールの比較",
        "content": [
          "ディレクトリには、次の音声ツールも掲載されています。"
        ],
        "columns": [
          "ツール",
          "選ぶ場面",
          "料金"
        ],
        "rows": [
          {
            "ツール": "Notely Voice",
            "選ぶ場面": "スマホの音声メモと任意のライブ翻訳がほしい",
            "料金": "無料プランあり、買い切り49.99ドル"
          },
          {
            "ツール": "[Whisper Notes](/ja/power-local-llm/whisper-notes-review)",
            "選ぶ場面": "iPhoneとMacでオフラインの音声メモがほしい",
            "料金": "有料アプリ"
          },
          {
            "ツール": "[Handy](/ja/power-local-llm/handy-review)",
            "選ぶ場面": "任意のアプリに入力できる無料のデスクトップ音声入力がほしい",
            "料金": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Notely Voiceは無料ですか？",
            "a": "メモ作成、取り込み、エクスポートと1時間分のライブセッションを含む無料プランがあります。Private AIとCloud AIは有料で、買い切りは49.99ドルです。"
          },
          {
            "q": "Notely Voiceはオープンソースですか？",
            "a": "F-DroidのAndroid版だけがGPL-3.0のオープンソースです。App StoreとGoogle Play版はプロプライエタリです。"
          },
          {
            "q": "ライブ翻訳はオフラインで使えますか？",
            "a": "Face to faceモードは使えます。ConferenceとConversationにはインターネット接続が必要です。"
          },
          {
            "q": "対応言語はいくつですか？",
            "a": "プロジェクトは、端末内の文字起こしが100以上の言語、ライブ翻訳が100以上の言語で読めると記しています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Notely Voiceは、スマートフォンで音声メモを文字起こしし、必要に応じてグループ向けにライブ翻訳もしたい方で、翻訳機能とクラウドAIがオンラインになることを受け入れられる方に向いています。",
          "留意点は、同じ名前で2つの別アプリがあること、オープンソース版には翻訳機能がないこと、サブスクリプション料金が確認したページに載っていなかったことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/Notely-Voice/NotelyVoice) — README、ライセンス、ドキュメント。",
          "[F-Droid](https://f-droid.org/en/packages/com.module.notelycompose.android) — オープンソース版のバージョン。",
          "[App Store](https://apps.apple.com/us/app/notely-voice-ai-voice-to-text/id6745835691) — バージョン2.0.8。",
          "[Pricing](https://notelyvoice.ai/pricing) — プランと機能。",
          "[FAQ](https://notelyvoice.ai/faq) — ライブ翻訳のモード。",
          "[Privacy policy](https://notelyvoice.ai/privacy) — データの扱い。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルAIの音声・オーディオツール比較](/ja/power-local-llm/local-llm-voice-audio-compared) — 音声ツールを並べて比較。",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール。"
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
    "heroImage": "/images/notely-voice-review-hero-zh.webp",
    "title": "Notely Voice 评测：手机语音笔记与实时翻译",
    "seoTitle": "Notely Voice 评测：在手机上转写的语音笔记",
    "intro": "Notely Voice 是面向 iPhone 和 Android 的语音笔记应用，在设备上转写，实时翻译则走云端。它有开源的 Android 版本，也有专有的应用商店版本。本文介绍两个版本、价格、哪些数据留在手机上，以及可对比的工具。",
    "metaDescription": "Notely Voice 在手机上以 100 多种语言转写语音笔记，实时翻译使用云端。GPL-3.0 版本、商店版本、价格与隐私一文讲清。",
    "twitterDescription": "Notely Voice 评测：iPhone 与 Android 设备端语音笔记，实时翻译走云端。已核对来源，未亲自上手测试。",
    "audience": "想在手机上口述并转写笔记、希望在设备上完成转写，并想知道应用哪些部分会联网的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "notely voice review",
    "targetKeywords": [
      "Notely Voice 评测",
      "设备端 语音笔记",
      "私密 转写 应用",
      "开源 语音笔记 Android",
      "实时翻译 应用"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Notely Voice 是面向 iPhone 和 Android 的语音笔记应用，在设备上转写，并增加了通过云端运行的实时翻译。** 它有两个版本：F-Droid 上的 GPL-3.0 版本和专有的商店版本。本文依据代码仓库、官网和商店页面撰写，未亲自上手测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Notely Voice 会把我的音频留在手机上吗？",
        "answer": "记笔记、设备端转写和面对面翻译都留在手机上。云端转写、摘要、Conference 与 Conversation 会话以及已连接的 AI 助手会把数据发送到网上。",
        "bullets": [
          "开源版本（GPL-3.0）仅限 Android；商店版本也支持 iPhone。",
          "有免费档；一次性购买为 49.99 美元，订阅价格更高。",
          "实时翻译只在专有的商店版本中。"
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
        "label": "获取 Notely Voice",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-notely-voice"
      },
      {
        "label": "两个版本",
        "anchor": "two-versions"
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
            "text": "Notely Voice 是一款手机应用，在设备上录制并转写语音笔记，并提供实时翻译。"
          },
          {
            "type": "plain-terms",
            "text": "你录制或导入音频，得到转写和摘要，还可以向他人展示他们语言的实时翻译。"
          }
        ],
        "items": [
          "据项目介绍，设备端转写支持 100 多种语言。",
          "实时翻译有三种模式：Face to face（离线）、Conference 和 Conversation（云端）。",
          "F-Droid 上的 GPL-3.0 版本没有实时翻译，商店版本有。",
          "App Store 版本 2.0.8 发布于 2026 年 12 月 19 日；F-Droid 列出的是 1.3.5。",
          "笔记可导出为 PDF、DOCX 或 TXT。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Notely Voice",
        "content": [
          "**从 App Store 或 Google Play 安装商店版本，或从 F-Droid 安装开源的 Android 版本。** 实时会话的嘉宾无需安装应用：打开网页并输入代码即可。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[notelyvoice.ai](https://notelyvoice.ai)"
          },
          {
            "项目": "iPhone",
            "链接": "[App Store 页面](https://apps.apple.com/us/app/notely-voice-ai-voice-to-text/id6745835691)"
          },
          {
            "项目": "Android",
            "链接": "[Google Play 页面](https://play.google.com/store/apps/details?id=com.module.notelycompose.android)"
          },
          {
            "项目": "Android（开源）",
            "链接": "[F-Droid 页面](https://f-droid.org/en/packages/com.module.notelycompose.android)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 Notely Voice](https://github.com/Notely-Voice/NotelyVoice)"
          },
          {
            "项目": "嘉宾页面",
            "链接": "[app.notelyvoice.ai](https://app.notelyvoice.ai)"
          },
          {
            "项目": "方案与价格",
            "链接": "[价格页面](https://notelyvoice.ai/pricing)"
          }
        ],
        "note": "所读页面没有给出手机最低配置或模型大小。设备端转写需要先下载一次语言模型。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Notely Voice"
        ],
        "rows": [
          {
            "项目": "版本",
            "Notely Voice": "2.0.8（App Store）；1.3.5（F-Droid）"
          },
          {
            "项目": "最近更新",
            "Notely Voice": "2026 年 12 月 19 日"
          },
          {
            "项目": "许可证",
            "Notely Voice": "开源版本 GPL-3.0；商店版本为专有"
          },
          {
            "项目": "平台",
            "Notely Voice": "iPhone、Android"
          },
          {
            "项目": "处理方式",
            "Notely Voice": "设备端转写；实时会话走云端"
          },
          {
            "项目": "价格",
            "Notely Voice": "有免费档；一次性 49.99 美元；订阅"
          },
          {
            "项目": "公司",
            "Notely Voice": "Notely Voice, Inc.（App Store 卖家）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-notely-voice",
        "title": "Notely Voice 能做什么",
        "content": [
          "**Notely Voice 录制或导入音频，在手机上转写，并整理笔记。** 它还提供摘要、文件夹、搜索、提醒，以及导出为 PDF、DOCX 或 TXT。",
          "实时翻译让你用一种语言说话，嘉宾用自己的语言阅读。嘉宾在网页上通过二维码或 PIN 加入；在 Cloud AI 方案中，Conference 模式最多支持 50 位嘉宾。",
          "经你许可，笔记可通过 MCP 连接到 ChatGPT、Claude 等助手。"
        ]
      },
      "details": {
        "id": "two-versions",
        "title": "开源版本与商店版本",
        "content": [
          "**项目在同一名称下提供两个不同的应用。** 据 README，F-Droid 版本是独立的较早代码库，商店版本则以全新设计从头重建。"
        ],
        "columns": [
          "项目",
          "F-Droid 版本",
          "商店版本"
        ],
        "rows": [
          {
            "项目": "许可证",
            "F-Droid 版本": "GPL-3.0，开源",
            "商店版本": "专有"
          },
          {
            "项目": "平台",
            "F-Droid 版本": "Android",
            "商店版本": "iPhone 和 Android"
          },
          {
            "项目": "实时翻译",
            "F-Droid 版本": "无",
            "商店版本": "有"
          },
          {
            "项目": "价格",
            "F-Droid 版本": "免费",
            "商店版本": "免费档、购买、订阅"
          },
          {
            "项目": "所读版本",
            "F-Droid 版本": "1.3.5",
            "商店版本": "2.0.8（App Store）"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**设备端功能让音频和文字留在手机上，但另有几项功能并非如此。** PromptQuorum 没有检查网络流量。"
        ],
        "items": [
          "隐私政策称，笔记存储在设备上的本地数据库中。",
          "连接 AI 助手后，笔记、转写、摘要和文件夹会同步到公司的云服务器，以便助手搜索。",
          "云端转写、云端摘要、Conference 和 Conversation 会把音频或文字发送到网上。",
          "政策声明，应用、网站和嘉宾页面不使用 Cookie 或类似的追踪技术。",
          "所读的隐私与条款页面没有写明公司所在国家，因此不显示总部旗帜。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Notely Voice 与同类工具对比",
        "content": [
          "以下语音工具同样收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Notely Voice",
            "适合场景": "想要手机语音笔记并可选实时翻译",
            "价格": "有免费档；一次性 49.99 美元"
          },
          {
            "工具": "[Whisper Notes](/zh/power-local-llm/whisper-notes-review)",
            "适合场景": "想要 iPhone 和 Mac 上的离线语音笔记",
            "价格": "付费应用"
          },
          {
            "工具": "[Handy](/zh/power-local-llm/handy-review)",
            "适合场景": "想要免费的桌面语音输入，可输入任意应用",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Notely Voice 免费吗？",
            "a": "有免费档，包含记笔记、导入、导出和 1 小时的实时会话。Private AI 与 Cloud AI 为付费，一次性购买为 49.99 美元。"
          },
          {
            "q": "Notely Voice 是开源的吗？",
            "a": "只有 F-Droid 上的 Android 版本是开源的，采用 GPL-3.0。App Store 和 Google Play 版本是专有的。"
          },
          {
            "q": "实时翻译能离线使用吗？",
            "a": "Face to face 模式可以。Conference 和 Conversation 需要联网。"
          },
          {
            "q": "支持多少种语言？",
            "a": "项目称设备端转写支持 100 多种语言，实时翻译可读 100 多种语言。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Notely Voice 适合想在手机上转写语音笔记、并可选为群体做实时翻译，同时接受翻译功能和云端 AI 会联网的用户。",
          "需要注意：同名下有两个不同的应用，开源版本没有翻译功能，所读页面也没有列出订阅价格。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/Notely-Voice/NotelyVoice) — README、许可证与文档。",
          "[F-Droid](https://f-droid.org/en/packages/com.module.notelycompose.android) — 开源版本的版本号。",
          "[App Store](https://apps.apple.com/us/app/notely-voice-ai-voice-to-text/id6745835691) — 2.0.8 版本。",
          "[Pricing](https://notelyvoice.ai/pricing) — 方案与功能。",
          "[FAQ](https://notelyvoice.ai/faq) — 实时翻译模式。",
          "[Privacy policy](https://notelyvoice.ai/privacy) — 数据处理。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地 AI 语音与音频工具对比](/zh/power-local-llm/local-llm-voice-audio-compared) — 语音工具并排比较。",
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
    "heroImage": "/images/notely-voice-review-hero-pt.webp",
    "title": "Análise do Notely Voice: notas de voz no celular e tradutor ao vivo",
    "seoTitle": "Notely Voice: notas de voz transcritas no celular",
    "intro": "O Notely Voice é um app de notas de voz para iPhone e Android que transcreve no dispositivo, com um tradutor ao vivo que usa a nuvem. Existe como build de código aberto para Android e como versão proprietária das lojas. Esta análise cobre as duas versões, os preços, o que fica no celular e o que comparar.",
    "metaDescription": "O Notely Voice transcreve notas de voz no celular em mais de 100 idiomas; a tradução ao vivo usa a nuvem. Build GPL-3.0, versão das lojas, preços e privacidade.",
    "twitterDescription": "Análise do Notely Voice: notas de voz no dispositivo para iPhone e Android, tradução ao vivo na nuvem. Fontes conferidas, sem teste prático.",
    "audience": "Pessoas que querem ditar e transcrever notas no celular, com transcrição no dispositivo, e saber quais partes do app vão para a internet.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "notely voice review",
    "targetKeywords": [
      "análise notely voice",
      "notas de voz no dispositivo",
      "app de transcrição privada",
      "notas de voz open source android",
      "app tradutor ao vivo"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Notely Voice é um app de notas de voz para iPhone e Android que transcreve no dispositivo e acrescenta um tradutor ao vivo que funciona pela nuvem.** Há duas versões: um build GPL-3.0 no F-Droid e uma versão proprietária das lojas. Esta análise se baseia no repositório, no site e nas páginas das lojas, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Notely Voice mantém meu áudio no celular?",
        "answer": "As notas, a transcrição no dispositivo e a tradução cara a cara ficam no celular. A transcrição na nuvem, os resumos, as sessões Conference e Conversation e os assistentes de IA conectados enviam dados para a internet.",
        "bullets": [
          "O build de código aberto (GPL-3.0) é só para Android; a versão das lojas também roda no iPhone.",
          "Há um nível gratuito; uma compra única custa 49.99 USD e as assinaturas custam mais.",
          "O tradutor ao vivo existe apenas na versão proprietária das lojas."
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
        "label": "Obter o Notely Voice",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-notely-voice"
      },
      {
        "label": "Duas versões",
        "anchor": "two-versions"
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
            "text": "O Notely Voice é um app de celular que grava e transcreve notas de voz no dispositivo e oferece um tradutor ao vivo."
          },
          {
            "type": "plain-terms",
            "text": "Você grava ou importa áudio, recebe uma transcrição e um resumo, e pode mostrar uma tradução ao vivo para outras pessoas no idioma delas."
          }
        ],
        "items": [
          "Transcrição no dispositivo em mais de 100 idiomas, segundo o projeto.",
          "O tradutor ao vivo tem três modos: Face to face (offline), Conference e Conversation (nuvem).",
          "O build GPL-3.0 do F-Droid não tem o tradutor ao vivo; a versão das lojas tem.",
          "A versão 2.0.8 da App Store saiu em 19 de dezembro de 2026; o F-Droid lista a 1.3.5.",
          "As notas podem ser exportadas em PDF, DOCX ou TXT."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Notely Voice",
        "content": [
          "**Instale a versão das lojas pela App Store ou Google Play, ou o build de código aberto para Android pelo F-Droid.** Os convidados de uma sessão ao vivo não precisam do app: abrem uma página web e digitam um código."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[notelyvoice.ai](https://notelyvoice.ai)"
          },
          {
            "Item": "iPhone",
            "Link": "[Página na App Store](https://apps.apple.com/us/app/notely-voice-ai-voice-to-text/id6745835691)"
          },
          {
            "Item": "Android",
            "Link": "[Página no Google Play](https://play.google.com/store/apps/details?id=com.module.notelycompose.android)"
          },
          {
            "Item": "Android (código aberto)",
            "Link": "[Página no F-Droid](https://f-droid.org/en/packages/com.module.notelycompose.android)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Notely Voice no GitHub](https://github.com/Notely-Voice/NotelyVoice)"
          },
          {
            "Item": "Página dos convidados",
            "Link": "[app.notelyvoice.ai](https://app.notelyvoice.ai)"
          },
          {
            "Item": "Planos e preços",
            "Link": "[Página de preços](https://notelyvoice.ai/pricing)"
          }
        ],
        "note": "As páginas lidas não informam requisitos mínimos do celular nem o tamanho do modelo. A transcrição no dispositivo exige baixar uma vez um modelo de idioma."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Notely Voice"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Notely Voice": "2.0.8 (App Store); 1.3.5 (F-Droid)"
          },
          {
            "Atributo": "Última atualização",
            "Notely Voice": "19 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Notely Voice": "Build de código aberto GPL-3.0; versão das lojas proprietária"
          },
          {
            "Atributo": "Plataforma",
            "Notely Voice": "iPhone, Android"
          },
          {
            "Atributo": "Processamento",
            "Notely Voice": "Transcrição no dispositivo; nuvem para sessões ao vivo"
          },
          {
            "Atributo": "Preço",
            "Notely Voice": "Nível gratuito; 49.99 USD uma vez; assinaturas"
          },
          {
            "Atributo": "Empresa",
            "Notely Voice": "Notely Voice, Inc. (vendedor na App Store)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-notely-voice",
        "title": "O que o Notely Voice faz",
        "content": [
          "**O Notely Voice grava ou importa áudio, transcreve no celular e organiza as notas.** Também oferece resumos, pastas, busca, lembretes e exportação para PDF, DOCX ou TXT.",
          "O tradutor ao vivo permite que você fale em um idioma enquanto os convidados leem no deles. Eles entram por QR code ou PIN em uma página web; o modo Conference comporta até 50 convidados no plano Cloud AI.",
          "Com a sua permissão, as notas podem ser conectadas ao ChatGPT, ao Claude e a outros assistentes por uma conexão MCP."
        ]
      },
      "details": {
        "id": "two-versions",
        "title": "Build de código aberto e versão das lojas",
        "content": [
          "**O projeto entrega dois apps diferentes com o mesmo nome.** Segundo o README, o build do F-Droid é uma base de código separada e mais antiga, e a versão das lojas foi reconstruída do zero com um novo design."
        ],
        "columns": [
          "Item",
          "Build do F-Droid",
          "Versão das lojas"
        ],
        "rows": [
          {
            "Item": "Licença",
            "Build do F-Droid": "GPL-3.0, código aberto",
            "Versão das lojas": "Proprietária"
          },
          {
            "Item": "Plataforma",
            "Build do F-Droid": "Android",
            "Versão das lojas": "iPhone e Android"
          },
          {
            "Item": "Tradutor ao vivo",
            "Build do F-Droid": "Não",
            "Versão das lojas": "Sim"
          },
          {
            "Item": "Preço",
            "Build do F-Droid": "Grátis",
            "Versão das lojas": "Nível gratuito, compra, assinaturas"
          },
          {
            "Item": "Versão lida",
            "Build do F-Droid": "1.3.5",
            "Versão das lojas": "2.0.8 (App Store)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Os recursos no dispositivo mantêm áudio e texto no celular; vários outros não.** O PromptQuorum não inspecionou o tráfego."
        ],
        "items": [
          "A política de privacidade diz que as notas ficam em um banco de dados local no dispositivo.",
          "Conectar um assistente de IA sincroniza notas, transcrições, resumos e pastas com os servidores em nuvem da empresa, para que o assistente possa pesquisá-los.",
          "A transcrição na nuvem, os resumos na nuvem, o Conference e o Conversation enviam áudio ou texto para a internet.",
          "A política afirma que não usa cookies nem tecnologias de rastreamento semelhantes no app, no site e na página dos convidados.",
          "As páginas de privacidade e de termos lidas não citam o país da empresa, por isso nenhuma bandeira de sede é exibida."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Notely Voice e alternativas",
        "content": [
          "Estas ferramentas de voz também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Notely Voice",
            "Escolha se": "Você quer notas de voz no celular com tradução ao vivo opcional",
            "Preço": "Nível gratuito; 49.99 USD uma vez"
          },
          {
            "Ferramenta": "[Whisper Notes](/pt/power-local-llm/whisper-notes-review)",
            "Escolha se": "Você quer notas de voz offline no iPhone e no Mac",
            "Preço": "App pago"
          },
          {
            "Ferramenta": "[Handy](/pt/power-local-llm/handy-review)",
            "Escolha se": "Você quer ditado grátis no desktop para qualquer app",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Notely Voice é gratuito?",
            "a": "Há um nível gratuito com notas, importação e exportação e uma hora de sessões ao vivo. Private AI e Cloud AI são pagos, e uma compra única custa 49.99 USD."
          },
          {
            "q": "O Notely Voice é de código aberto?",
            "a": "Apenas o build para Android no F-Droid, sob GPL-3.0. A versão da App Store e do Google Play é proprietária."
          },
          {
            "q": "O tradutor ao vivo funciona offline?",
            "a": "O modo Face to face funciona. Conference e Conversation precisam de conexão com a internet."
          },
          {
            "q": "Quantos idiomas são aceitos?",
            "a": "O projeto cita transcrição no dispositivo em mais de 100 idiomas e tradução ao vivo legível em mais de 100 idiomas."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Notely Voice serve para quem quer transcrever notas de voz no celular e, opcionalmente, traduzir ao vivo para grupos, e aceita que o tradutor e a IA na nuvem usem a internet.",
          "As ressalvas: há dois apps diferentes com o mesmo nome, o build de código aberto não tem o tradutor e os preços das assinaturas não apareciam nas páginas lidas."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/Notely-Voice/NotelyVoice) — README, licença e documentação.",
          "[F-Droid](https://f-droid.org/en/packages/com.module.notelycompose.android) — versão do build de código aberto.",
          "[App Store](https://apps.apple.com/us/app/notely-voice-ai-voice-to-text/id6745835691) — versão 2.0.8.",
          "[Pricing](https://notelyvoice.ai/pricing) — planos e recursos.",
          "[FAQ](https://notelyvoice.ai/faq) — modos do tradutor ao vivo.",
          "[Privacy policy](https://notelyvoice.ai/privacy) — tratamento de dados."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Voz e áudio com IA local, comparados](/pt/power-local-llm/local-llm-voice-audio-compared) — ferramentas de voz lado a lado.",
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
    "heroImage": "/images/notely-voice-review-hero-ar.webp",
    "title": "مراجعة Notely Voice: ملاحظات صوتية على الهاتف ومترجم فوري",
    "seoTitle": "مراجعة Notely Voice: ملاحظات صوتية تُفرَّغ على الهاتف",
    "intro": "Notely Voice تطبيق ملاحظات صوتية لـ iPhone وAndroid يفرّغ الصوت إلى نص على الجهاز، ومعه مترجم فوري يستخدم السحابة. يتوفر كنسخة مفتوحة المصدر لـ Android وكنسخة مغلقة المصدر في المتاجر. تغطي هذه المراجعة النسختين والأسعار وما يبقى على الهاتف وما تستحق مقارنته.",
    "metaDescription": "يفرّغ Notely Voice الملاحظات الصوتية على هاتفك بأكثر من 100 لغة، وتستخدم الترجمة الفورية السحابة. نسخة GPL-3.0 ونسخة المتاجر والأسعار والخصوصية.",
    "twitterDescription": "مراجعة Notely Voice: ملاحظات صوتية على الجهاز لـ iPhone وAndroid وترجمة فورية عبر السحابة. المصادر مراجعة دون تجربة عملية.",
    "audience": "من يريدون إملاء الملاحظات وتفريغها على الهاتف مع تفريغ يتم على الجهاز، ويريدون معرفة أي أجزاء من التطبيق تتصل بالإنترنت.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "notely voice review",
    "targetKeywords": [
      "مراجعة Notely Voice",
      "ملاحظات صوتية على الجهاز",
      "تطبيق تفريغ صوتي خاص",
      "ملاحظات صوتية مفتوحة المصدر Android",
      "تطبيق ترجمة فورية"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Notely Voice تطبيق ملاحظات صوتية لـ iPhone وAndroid يفرّغ الصوت على الجهاز ويضيف مترجمًا فوريًا يعمل عبر السحابة.** له نسختان: بناء GPL-3.0 على F-Droid ونسخة مغلقة المصدر في المتاجر. تستند هذه المراجعة إلى المستودع والموقع وصفحات المتاجر، لا إلى تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يُبقي Notely Voice الصوت على الهاتف؟",
        "answer": "تبقى الملاحظات والتفريغ على الجهاز والترجمة وجهًا لوجه على الهاتف. أما التفريغ السحابي والملخصات وجلسات Conference وConversation ومساعدو الذكاء الاصطناعي المتصلون فترسل بيانات عبر الإنترنت.",
        "bullets": [
          "النسخة مفتوحة المصدر (GPL-3.0) لـ Android فقط، ونسخة المتاجر تعمل أيضًا على iPhone.",
          "توجد فئة مجانية؛ الشراء لمرة واحدة بسعر 49.99 دولارًا والاشتراكات أغلى.",
          "المترجم الفوري موجود فقط في نسخة المتاجر المغلقة المصدر."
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
        "label": "الحصول على Notely Voice",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-is-notely-voice"
      },
      {
        "label": "نسختان",
        "anchor": "two-versions"
      },
      {
        "label": "الخصوصية والقيود",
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
            "text": "Notely Voice تطبيق للهاتف يسجّل الملاحظات الصوتية ويفرّغها على الجهاز ويوفّر مترجمًا فوريًا."
          },
          {
            "type": "plain-terms",
            "text": "تسجّل الصوت أو تستورده، فتحصل على نص وملخص، ويمكنك عرض ترجمة فورية للآخرين بلغتهم."
          }
        ],
        "items": [
          "تفريغ على الجهاز بأكثر من 100 لغة، بحسب المشروع.",
          "للمترجم الفوري ثلاثة أوضاع: Face to face (دون اتصال) وConference وConversation (سحابي).",
          "نسخة GPL-3.0 على F-Droid بلا مترجم فوري، ونسخة المتاجر تتضمنه.",
          "صدرت نسخة App Store رقم 2.0.8 في 19 ديسمبر 2026، ويعرض F-Droid النسخة 1.3.5.",
          "يمكن تصدير الملاحظات بصيغة PDF أو DOCX أو TXT."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Notely Voice",
        "content": [
          "**ثبّت نسخة المتاجر من App Store أو Google Play، أو النسخة مفتوحة المصدر لـ Android من F-Droid.** لا يحتاج ضيوف الجلسة المباشرة إلى التطبيق: يفتحون صفحة ويب ويُدخلون رمزًا."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[notelyvoice.ai](https://notelyvoice.ai)"
          },
          {
            "البند": "iPhone",
            "الرابط": "[صفحة App Store](https://apps.apple.com/us/app/notely-voice-ai-voice-to-text/id6745835691)"
          },
          {
            "البند": "Android",
            "الرابط": "[صفحة Google Play](https://play.google.com/store/apps/details?id=com.module.notelycompose.android)"
          },
          {
            "البند": "Android (مفتوح المصدر)",
            "الرابط": "[صفحة F-Droid](https://f-droid.org/en/packages/com.module.notelycompose.android)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[Notely Voice على GitHub](https://github.com/Notely-Voice/NotelyVoice)"
          },
          {
            "البند": "صفحة الضيوف",
            "الرابط": "[app.notelyvoice.ai](https://app.notelyvoice.ai)"
          },
          {
            "البند": "الخطط والأسعار",
            "الرابط": "[صفحة الأسعار](https://notelyvoice.ai/pricing)"
          }
        ],
        "note": "لا تذكر الصفحات التي قرأناها حدًّا أدنى لمواصفات الهاتف ولا حجم النموذج. يتطلب التفريغ على الجهاز تنزيل نموذج لغة مرة واحدة."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Notely Voice"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Notely Voice": "2.0.8 (App Store)؛ 1.3.5 (F-Droid)"
          },
          {
            "البند": "آخر تحديث",
            "Notely Voice": "19 ديسمبر 2026"
          },
          {
            "البند": "الترخيص",
            "Notely Voice": "النسخة المفتوحة GPL-3.0؛ نسخة المتاجر مغلقة المصدر"
          },
          {
            "البند": "المنصات",
            "Notely Voice": "iPhone وAndroid"
          },
          {
            "البند": "المعالجة",
            "Notely Voice": "التفريغ على الجهاز؛ السحابة للجلسات المباشرة"
          },
          {
            "البند": "السعر",
            "Notely Voice": "فئة مجانية؛ 49.99 دولارًا مرة واحدة؛ اشتراكات"
          },
          {
            "البند": "الشركة",
            "Notely Voice": "Notely Voice, Inc. (البائع في App Store)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-notely-voice",
        "title": "ماذا يفعل Notely Voice",
        "content": [
          "**يسجّل Notely Voice الصوت أو يستورده، ويفرّغه على الهاتف، وينظّم الملاحظات.** ويقدّم أيضًا ملخصات ومجلدات وبحثًا وتذكيرات وتصديرًا إلى PDF أو DOCX أو TXT.",
          "يتيح المترجم الفوري أن تتحدث بلغة بينما يقرأ الضيوف بلغتهم. ينضم الضيوف برمز QR أو PIN في صفحة ويب، ويدعم وضع Conference حتى 50 ضيفًا في خطة Cloud AI.",
          "يمكن ربط الملاحظات، بإذنك، بـ ChatGPT وClaude ومساعدين آخرين عبر اتصال MCP."
        ]
      },
      "details": {
        "id": "two-versions",
        "title": "النسخة المفتوحة ونسخة المتاجر",
        "content": [
          "**يقدّم المشروع تطبيقين مختلفين باسم واحد.** بحسب README، بناء F-Droid قاعدة شيفرة منفصلة وأقدم، أما نسخة المتاجر فأُعيد بناؤها من الصفر بتصميم جديد."
        ],
        "columns": [
          "البند",
          "بناء F-Droid",
          "نسخة المتاجر"
        ],
        "rows": [
          {
            "البند": "الترخيص",
            "بناء F-Droid": "GPL-3.0، مفتوح المصدر",
            "نسخة المتاجر": "مغلق المصدر"
          },
          {
            "البند": "المنصات",
            "بناء F-Droid": "Android",
            "نسخة المتاجر": "iPhone وAndroid"
          },
          {
            "البند": "المترجم الفوري",
            "بناء F-Droid": "لا",
            "نسخة المتاجر": "نعم"
          },
          {
            "البند": "السعر",
            "بناء F-Droid": "مجاني",
            "نسخة المتاجر": "فئة مجانية وشراء واشتراكات"
          },
          {
            "البند": "الإصدار المقروء",
            "بناء F-Droid": "1.3.5",
            "نسخة المتاجر": "2.0.8 (App Store)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**تُبقي ميزات الجهاز الصوت والنص على الهاتف، لكن عدة ميزات أخرى لا تفعل.** لم يفحص PromptQuorum حركة البيانات."
        ],
        "items": [
          "تقول سياسة الخصوصية إن الملاحظات تُخزَّن في قاعدة بيانات محلية على الجهاز.",
          "يؤدي ربط مساعد ذكاء اصطناعي إلى مزامنة الملاحظات والنصوص والملخصات والمجلدات مع خوادم الشركة السحابية ليتمكن المساعد من البحث فيها.",
          "يرسل التفريغ السحابي والملخصات السحابية وConference وConversation صوتًا أو نصًا عبر الإنترنت.",
          "تنص السياسة على أنها لا تستخدم ملفات تعريف الارتباط ولا تقنيات تتبع مشابهة في التطبيق والموقع وصفحة الضيوف.",
          "لا تذكر صفحتا الخصوصية والشروط اللتان قرأناهما دولة الشركة، لذا لا يُعرض علم للمقر."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Notely Voice مقابل البدائل",
        "content": [
          "هذه الأدوات الصوتية مدرجة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اختره إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Notely Voice",
            "اختره إذا": "تريد ملاحظات صوتية على الهاتف مع ترجمة فورية اختيارية",
            "السعر": "فئة مجانية؛ 49.99 دولارًا مرة واحدة"
          },
          {
            "الأداة": "[Whisper Notes](/ar/power-local-llm/whisper-notes-review)",
            "اختره إذا": "تريد ملاحظات صوتية دون اتصال على iPhone وMac",
            "السعر": "تطبيق مدفوع"
          },
          {
            "الأداة": "[Handy](/ar/power-local-llm/handy-review)",
            "اختره إذا": "تريد إملاءً مجانيًا على سطح المكتب في أي تطبيق",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Notely Voice مجاني؟",
            "a": "توجد فئة مجانية تشمل تدوين الملاحظات والاستيراد والتصدير وساعة من الجلسات المباشرة. Private AI وCloud AI مدفوعتان، والشراء لمرة واحدة بسعر 49.99 دولارًا."
          },
          {
            "q": "هل Notely Voice مفتوح المصدر؟",
            "a": "فقط بناء Android على F-Droid، بترخيص GPL-3.0. أما نسخة App Store وGoogle Play فمغلقة المصدر."
          },
          {
            "q": "هل يعمل المترجم الفوري دون اتصال؟",
            "a": "وضع Face to face يعمل دون اتصال. أما Conference وConversation فتحتاجان إلى الإنترنت."
          },
          {
            "q": "كم لغة يدعم؟",
            "a": "يذكر المشروع تفريغًا على الجهاز بأكثر من 100 لغة وترجمة فورية قابلة للقراءة بأكثر من 100 لغة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Notely Voice من يريد تفريغ الملاحظات الصوتية على الهاتف، وترجمة فورية اختيارية للمجموعات، ويقبل أن يتصل المترجم والذكاء الاصطناعي السحابي بالإنترنت.",
          "التحفظات: هناك تطبيقان مختلفان باسم واحد، والنسخة المفتوحة بلا مترجم، وأسعار الاشتراكات لم تظهر في الصفحات التي قرأناها."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/Notely-Voice/NotelyVoice) — README والترخيص والوثائق.",
          "[F-Droid](https://f-droid.org/en/packages/com.module.notelycompose.android) — إصدار النسخة المفتوحة.",
          "[App Store](https://apps.apple.com/us/app/notely-voice-ai-voice-to-text/id6745835691) — الإصدار 2.0.8.",
          "[Pricing](https://notelyvoice.ai/pricing) — الخطط والميزات.",
          "[FAQ](https://notelyvoice.ai/faq) — أوضاع المترجم الفوري.",
          "[Privacy policy](https://notelyvoice.ai/privacy) — معالجة البيانات."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مقارنة أدوات الصوت والكلام بالذكاء الاصطناعي المحلي](/ar/power-local-llm/local-llm-voice-audio-compared) — أدوات الصوت جنبًا إلى جنب.",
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
    "heroImage": "/images/notely-voice-review-hero-ko.webp",
    "title": "Notely Voice 리뷰: 휴대폰 음성 노트와 실시간 번역",
    "seoTitle": "Notely Voice 리뷰: 기기에서 받아쓰는 음성 노트",
    "intro": "Notely Voice는 기기에서 받아쓰기를 처리하는 iPhone·Android용 음성 노트 앱이며, 클라우드를 쓰는 실시간 번역기를 갖췄습니다. 오픈소스 Android 빌드와 독점 스토어 버전이 있습니다. 이 리뷰는 두 버전, 가격, 휴대폰에 남는 데이터, 비교할 도구를 다룹니다.",
    "metaDescription": "Notely Voice는 음성 노트를 휴대폰에서 100개 이상 언어로 받아쓰며, 실시간 번역은 클라우드를 씁니다. GPL-3.0 빌드, 스토어 버전, 가격, 개인정보.",
    "twitterDescription": "Notely Voice 리뷰: iPhone·Android 기기 내 음성 노트, 클라우드 실시간 번역. 출처 확인, 직접 사용 테스트는 하지 않았습니다.",
    "audience": "휴대폰에서 노트를 말로 입력해 받아쓰고 싶고, 받아쓰기는 기기에서 처리하길 원하며, 앱의 어느 부분이 온라인으로 연결되는지 알고 싶은 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "notely voice review",
    "targetKeywords": [
      "Notely Voice 리뷰",
      "기기 내 음성 노트",
      "프라이빗 받아쓰기 앱",
      "오픈소스 음성 노트 안드로이드",
      "실시간 번역 앱"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Notely Voice는 기기에서 받아쓰기를 처리하고 클라우드로 동작하는 실시간 번역기를 더한 iPhone·Android용 음성 노트 앱입니다.** 버전은 두 가지로, F-Droid의 GPL-3.0 빌드와 독점 스토어 버전입니다. 이 리뷰는 저장소, 웹사이트, 스토어 정보를 바탕으로 했으며 직접 사용 테스트는 하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Notely Voice는 오디오를 휴대폰에 남깁니까?",
        "answer": "노트 작성, 기기 내 받아쓰기, 대면 번역은 휴대폰에 남습니다. 클라우드 받아쓰기, 요약, Conference·Conversation 세션, 연결한 AI 어시스턴트는 데이터를 온라인으로 보냅니다.",
        "bullets": [
          "오픈소스 빌드(GPL-3.0)는 Android 전용이고, 스토어 버전은 iPhone에서도 동작합니다.",
          "무료 등급이 있으며 일회성 구매는 49.99달러, 구독은 그보다 비쌉니다.",
          "실시간 번역은 독점 스토어 버전에만 있습니다."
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
        "label": "Notely Voice 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-notely-voice"
      },
      {
        "label": "두 가지 버전",
        "anchor": "two-versions"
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
            "text": "Notely Voice는 음성 노트를 기기에서 녹음하고 받아쓰며 실시간 번역기도 제공하는 휴대폰 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "오디오를 녹음하거나 가져오면 받아쓰기와 요약이 나오고, 다른 사람에게 그들의 언어로 실시간 번역을 보여줄 수 있습니다."
          }
        ],
        "items": [
          "프로젝트에 따르면 기기 내 받아쓰기는 100개 이상 언어를 지원합니다.",
          "실시간 번역기는 Face to face(오프라인), Conference, Conversation(클라우드)의 세 모드입니다.",
          "F-Droid의 GPL-3.0 빌드에는 실시간 번역이 없고, 스토어 버전에는 있습니다.",
          "App Store 버전 2.0.8은 2026년 12월 19일에 나왔고, F-Droid는 1.3.5를 표시합니다.",
          "노트는 PDF, DOCX, TXT로 내보낼 수 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Notely Voice 받기",
        "content": [
          "**스토어 버전은 App Store나 Google Play에서, 오픈소스 Android 빌드는 F-Droid에서 설치하십시오.** 실시간 세션의 게스트는 앱이 필요 없고 웹 페이지를 열어 코드를 입력하면 됩니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[notelyvoice.ai](https://notelyvoice.ai)"
          },
          {
            "항목": "iPhone",
            "링크": "[App Store 페이지](https://apps.apple.com/us/app/notely-voice-ai-voice-to-text/id6745835691)"
          },
          {
            "항목": "Android",
            "링크": "[Google Play 페이지](https://play.google.com/store/apps/details?id=com.module.notelycompose.android)"
          },
          {
            "항목": "Android(오픈소스)",
            "링크": "[F-Droid 페이지](https://f-droid.org/en/packages/com.module.notelycompose.android)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 Notely Voice](https://github.com/Notely-Voice/NotelyVoice)"
          },
          {
            "항목": "게스트 페이지",
            "링크": "[app.notelyvoice.ai](https://app.notelyvoice.ai)"
          },
          {
            "항목": "요금제와 가격",
            "링크": "[가격 페이지](https://notelyvoice.ai/pricing)"
          }
        ],
        "note": "확인한 페이지에는 휴대폰 최소 사양도 모델 크기도 나와 있지 않습니다. 기기 내 받아쓰기에는 언어 모델을 한 번 내려받아야 합니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Notely Voice"
        ],
        "rows": [
          {
            "항목": "버전",
            "Notely Voice": "2.0.8(App Store), 1.3.5(F-Droid)"
          },
          {
            "항목": "최근 업데이트",
            "Notely Voice": "2026년 12월 19일"
          },
          {
            "항목": "라이선스",
            "Notely Voice": "오픈소스 빌드는 GPL-3.0, 스토어 버전은 독점"
          },
          {
            "항목": "플랫폼",
            "Notely Voice": "iPhone, Android"
          },
          {
            "항목": "처리 방식",
            "Notely Voice": "받아쓰기는 기기에서, 실시간 세션은 클라우드"
          },
          {
            "항목": "가격",
            "Notely Voice": "무료 등급, 일회성 49.99달러, 구독"
          },
          {
            "항목": "회사",
            "Notely Voice": "Notely Voice, Inc.(App Store 판매자)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-notely-voice",
        "title": "Notely Voice가 하는 일",
        "content": [
          "**Notely Voice는 오디오를 녹음하거나 가져와 휴대폰에서 받아쓰고 노트를 정리합니다.** 요약, 폴더, 검색, 알림, PDF·DOCX·TXT 내보내기도 제공합니다.",
          "실시간 번역기를 쓰면 한 언어로 말하는 동안 게스트가 자기 언어로 읽습니다. 게스트는 웹 페이지에서 QR 코드나 PIN으로 참여하며, Cloud AI 요금제에서 Conference 모드는 최대 50명의 게스트를 지원합니다.",
          "허용하면 MCP 연결로 노트를 ChatGPT, Claude 등의 어시스턴트와 연결할 수 있습니다."
        ]
      },
      "details": {
        "id": "two-versions",
        "title": "오픈소스 빌드와 스토어 버전",
        "content": [
          "**이 프로젝트는 같은 이름으로 서로 다른 두 앱을 제공합니다.** README에 따르면 F-Droid 빌드는 별도의 더 오래된 코드베이스이고, 스토어 버전은 새 디자인으로 처음부터 다시 만들었습니다."
        ],
        "columns": [
          "항목",
          "F-Droid 빌드",
          "스토어 버전"
        ],
        "rows": [
          {
            "항목": "라이선스",
            "F-Droid 빌드": "GPL-3.0, 오픈소스",
            "스토어 버전": "독점"
          },
          {
            "항목": "플랫폼",
            "F-Droid 빌드": "Android",
            "스토어 버전": "iPhone과 Android"
          },
          {
            "항목": "실시간 번역",
            "F-Droid 빌드": "없음",
            "스토어 버전": "있음"
          },
          {
            "항목": "가격",
            "F-Droid 빌드": "무료",
            "스토어 버전": "무료 등급, 구매, 구독"
          },
          {
            "항목": "확인한 버전",
            "F-Droid 빌드": "1.3.5",
            "스토어 버전": "2.0.8(App Store)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**기기 내 기능은 오디오와 텍스트를 휴대폰에 남기지만, 그렇지 않은 기능도 여럿 있습니다.** PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다."
        ],
        "items": [
          "개인정보 처리방침은 노트가 기기의 로컬 데이터베이스에 저장된다고 밝힙니다.",
          "AI 어시스턴트를 연결하면 어시스턴트가 검색할 수 있도록 노트, 전사본, 요약, 폴더가 회사의 클라우드 서버로 동기화됩니다.",
          "클라우드 받아쓰기, 클라우드 요약, Conference, Conversation은 오디오나 텍스트를 온라인으로 보냅니다.",
          "방침은 앱, 웹사이트, 게스트 페이지에서 쿠키나 유사한 추적 기술을 쓰지 않는다고 밝힙니다.",
          "확인한 개인정보·약관 페이지에는 회사 소재 국가가 나와 있지 않아 본사 국기를 표시하지 않습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Notely Voice와 대안 비교",
        "content": [
          "다음 음성 도구도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Notely Voice",
            "이럴 때 선택": "휴대폰 음성 노트와 선택형 실시간 번역이 필요할 때",
            "가격": "무료 등급, 일회성 49.99달러"
          },
          {
            "도구": "[Whisper Notes](/ko/power-local-llm/whisper-notes-review)",
            "이럴 때 선택": "iPhone과 Mac에서 오프라인 음성 노트가 필요할 때",
            "가격": "유료 앱"
          },
          {
            "도구": "[Handy](/ko/power-local-llm/handy-review)",
            "이럴 때 선택": "어떤 앱에든 입력되는 무료 데스크톱 받아쓰기가 필요할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Notely Voice는 무료입니까?",
            "a": "노트 작성, 가져오기, 내보내기와 1시간의 실시간 세션이 포함된 무료 등급이 있습니다. Private AI와 Cloud AI는 유료이며 일회성 구매는 49.99달러입니다."
          },
          {
            "q": "Notely Voice는 오픈소스입니까?",
            "a": "F-Droid의 Android 빌드만 GPL-3.0 오픈소스입니다. App Store와 Google Play 버전은 독점입니다."
          },
          {
            "q": "실시간 번역은 오프라인에서 작동합니까?",
            "a": "Face to face 모드는 작동합니다. Conference와 Conversation은 인터넷 연결이 필요합니다."
          },
          {
            "q": "몇 개 언어를 지원합니까?",
            "a": "프로젝트는 기기 내 받아쓰기가 100개 이상 언어, 실시간 번역이 100개 이상 언어로 읽힌다고 밝힙니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Notely Voice는 휴대폰에서 음성 노트를 받아쓰고 필요하면 그룹을 위한 실시간 번역도 하고 싶으며, 번역기와 클라우드 AI가 온라인으로 연결된다는 점을 받아들이는 분에게 맞습니다.",
          "유의할 점은 같은 이름의 앱이 두 가지라는 것, 오픈소스 빌드에는 번역기가 없다는 것, 확인한 페이지에 구독 가격이 나와 있지 않았다는 점입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/Notely-Voice/NotelyVoice) — README, 라이선스, 문서.",
          "[F-Droid](https://f-droid.org/en/packages/com.module.notelycompose.android) — 오픈소스 빌드 버전.",
          "[App Store](https://apps.apple.com/us/app/notely-voice-ai-voice-to-text/id6745835691) — 버전 2.0.8.",
          "[Pricing](https://notelyvoice.ai/pricing) — 요금제와 기능.",
          "[FAQ](https://notelyvoice.ai/faq) — 실시간 번역 모드.",
          "[Privacy policy](https://notelyvoice.ai/privacy) — 데이터 처리."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 AI 음성·오디오 도구 비교](/ko/power-local-llm/local-llm-voice-audio-compared) — 음성 도구를 나란히 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
