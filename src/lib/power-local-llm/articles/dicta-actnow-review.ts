// Dicta (ActNow) Review: paid Mac meeting recorder, transcriber and summariser with on-device models (closed source, one-time licence)
// Slug: dicta-actnow-review
// Facts read 2026-12-22 from actnow.dev/dicta, /changelog, /download/dicta, /legal/privacy, /legal/dicta-recorder, /legal/terms. Not hands-on tested, no network capture. Re-read 2026-12-28 and 2026-12-29 (full claim re-check, claim-check file docs/seo-tracking/claim-checks/power-local-llm--dicta-actnow-review.md) after the maker's correction (actnow.dev/dicta, /changelog, /download/dicta, /legal/dicta-recorder, App Store listing apps.apple.com/app/id6833270634): Dicta Recorder for iPhone is no longer a TestFlight beta, it is free on the App Store (iOS 17 or later).
// Several unrelated products are also called Dicta; this review covers only the ActNow app.
// Stale-project warning is OFF (stable 0.1.1 released 2026-12-21; beta 0.1.2-beta.1 on 2026-12-24; changelog is the primary source). Review text still describes stable 0.1.1 and names the beta.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://actnow.dev/dicta",
    "nugget": {
      "angle": "meeting notes without a bot on the call",
      "fact": "Dicta records the meeting app's audio and your microphone on your Mac, so nobody else sees a bot join, and the maker says transcription, speakers, summaries, chat and translation run on the Mac's GPU.",
      "sourceUrl": "https://actnow.dev/dicta",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/dicta-actnow-review-hero-en.webp",
    "title": "Dicta (ActNow) Review: Mac Meeting Notes With On-Device Models",
    "seoTitle": "Dicta (ActNow) Review: On-Device Mac Meeting Notes",
    "intro": "Dicta is a paid Mac app from ActNow that records meetings, transcribes recordings, files and pasted links, labels speakers and writes summaries. According to the developer, every model runs on the Mac. This review covers features, privacy limits, recording consent and alternatives.",
    "metaDescription": "Dicta by ActNow is a paid Mac app for meeting recording, transcripts and summaries with models that run on the Mac, per the developer. Sources checked.",
    "twitterDescription": "Dicta (ActNow) review: paid Mac app for meeting notes with on-device models, per the developer. Sources checked, not hands-on tested.",
    "audience": "Mac users with an Apple silicon chip who want meeting notes, transcripts and summaries made on their own Mac, and who want to know what the developer says still goes online.",
    "readTime": "7 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "dicta actnow review",
    "targetKeywords": [
      "dicta actnow review",
      "mac meeting notes app local",
      "offline meeting transcription mac",
      "dicta mac app",
      "on-device meeting summary mac"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Dicta is a paid, closed-source Mac app from ActNow that records meetings, transcribes audio, video and links, and writes summaries with models that, according to the developer, run on the Mac.** It needs macOS 15 and Apple silicon. This review is based on the developer's website, changelog and policies, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Dicta send my meetings to the cloud?",
        "answer": "According to the developer, no: transcription, speaker detection, summaries, chat and translation run on the Mac. The internet is used to download models, fetch pasted links, check for updates and check trial or licence codes. If you enable Agents, what an agent reads goes to that agent's AI provider.",
        "bullets": [
          "Paid one-time licence with a 15-day free trial per Mac, according to the developer.",
          "Needs macOS 15 or later and an Apple silicon Mac.",
          "Version 0.1.1 was released on 21 December 2026."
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
        "label": "Get Dicta",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-dicta"
      },
      {
        "label": "Models and Limits",
        "anchor": "models-and-limits"
      },
      {
        "label": "Privacy, Recording and Limits",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "From the Maker",
        "anchor": "from-the-maker"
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
            "text": "Dicta is a paid Mac app from ActNow that records and transcribes meetings and writes summaries with models that, according to the developer, run on the Mac."
          },
          {
            "type": "plain-terms",
            "text": "When a call app such as Zoom or Teams starts using the microphone, Dicta records the call audio and your microphone after a short delay, then shows a transcript with speakers and a summary; no bot joins the call, according to the developer."
          }
        ],
        "items": [
          "Records meetings and transcribes recordings, files and pasted links, with speaker labels and summary templates.",
          "Models run on the Mac with MLX, according to the developer; it names Whisper for multilingual transcription.",
          "Also offers chat, a library-wide Ask search, translation and export to SRT, VTT, Markdown, CSV, JSON, text and PDF.",
          "Closed source; one-time licence for 2 or 3 Macs, with a 15-day free trial per Mac.",
          "Latest stable version read: 0.1.1, released on 21 December 2026; the changelog also lists beta 0.1.2-beta.1 from 24 December 2026.",
          "Needs macOS 15 or later and Apple silicon; 16 GB RAM is recommended."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Dicta",
        "content": [
          "**Download Dicta from the developer's site after signing in with a free ActNow account.** According to the developer, the models are downloaded once (about 8 GB for the recommended set) and shared with the other ActNow apps."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[actnow.dev/dicta](https://actnow.dev/dicta)"
          },
          {
            "Item": "Mac download",
            "Link": "[Dicta download (free ActNow account)](https://actnow.dev/download/dicta)"
          },
          {
            "Item": "Release notes",
            "Link": "[ActNow changelog](https://actnow.dev/changelog)"
          },
          {
            "Item": "iPhone companion",
            "Link": "[Dicta Recorder on the App Store](https://apps.apple.com/app/id6833270634)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[ActNow privacy policy](https://actnow.dev/legal/privacy)"
          },
          {
            "Item": "iPhone app policy",
            "Link": "[Dicta Recorder privacy policy](https://actnow.dev/legal/dicta-recorder)"
          },
          {
            "Item": "Terms",
            "Link": "[ActNow terms of service](https://actnow.dev/legal/terms)"
          }
        ],
        "note": "As read on 1 January 2027, a one-time licence costs $8.99 for 2 Macs or $11.99 for 3 Macs, with updates included. Each Mac has a 15-day free trial. Dicta Recorder for iPhone is free on the App Store and needs iOS 17 or later."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Dicta"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Dicta": "0.1.1 (stable)"
          },
          {
            "Attribute": "Released",
            "Dicta": "21 December 2026"
          },
          {
            "Attribute": "Licence",
            "Dicta": "Proprietary, closed source"
          },
          {
            "Attribute": "Platform",
            "Dicta": "macOS 15+, Apple silicon only"
          },
          {
            "Attribute": "Memory",
            "Dicta": "16 GB recommended; 8 GB with lighter models"
          },
          {
            "Attribute": "Processing",
            "Dicta": "On-device models, per the developer"
          },
          {
            "Attribute": "Price",
            "Dicta": "One-time licence, 15-day trial"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-dicta",
        "title": "What Dicta Does",
        "content": [
          "**Dicta records meetings, transcribes files and links, and receives recordings from an iPhone.** It starts recording about two seconds after a call app such as Zoom, Teams, Slack, Discord, Webex or FaceTime begins using the microphone and, according to the developer, notifies the user. Browser calls, such as Google Meet in Chrome, ask first.",
          "Each transcript can get speaker labels and a summary with key points, decisions and action items. Templates cover meeting notes, one-to-ones, interviews, lectures, podcast show notes and sales calls. A chat works on one transcript, and Ask searches the whole library with citations.",
          "Other features include live captions and translation of Mac audio, a stop timer, batch and watched-folder transcription, and export to SRT, VTT, Markdown, CSV, JSON, text and PDF. With Agents, programs such as Claude, Codex and Cursor can read transcripts over MCP on the same Mac."
        ]
      },
      "details": {
        "id": "models-and-limits",
        "title": "Models and Limits",
        "content": [
          "**According to the developer, Dicta chooses a transcription model per language: Standard for seven languages, Fast for about 30 and multilingual (Whisper) for 99.** PromptQuorum did not test accuracy, speed or summary quality."
        ],
        "columns": [
          "Item",
          "What the developer says",
          "Note"
        ],
        "rows": [
          {
            "Item": "Standard transcription",
            "What the developer says": "Chinese, English, Japanese, Korean, German, French, Spanish",
            "Note": "With speaker labels"
          },
          {
            "Item": "Fast transcription",
            "What the developer says": "About 30 languages and Chinese dialects",
            "Note": "Dicta picks the model"
          },
          {
            "Item": "Multilingual (Whisper)",
            "What the developer says": "99 languages",
            "Note": "No custom vocabulary"
          },
          {
            "Item": "Disk space",
            "What the developer says": "About 8 GB recommended, 5.6 GB lighter models",
            "Note": "Shared with other ActNow apps"
          },
          {
            "Item": "Memory",
            "What the developer says": "16 GB recommended",
            "Note": "8 GB works with lighter models"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy, Recording and Limits",
        "content": [
          "**According to the developer, transcription and summaries stay on the Mac, but the app still uses the internet for models, links, updates and licence checks.** PromptQuorum did not inspect the network traffic."
        ],
        "items": [
          "The privacy policy says the apps keep data on your computer unless you use a feature that sends it to a service you choose, and collect no usage statistics or send crash reports by themselves; Dicta sends actnow.dev an identifier of the computer for the free trial and the licence.",
          "Licence checks send the code, app version, Mac name, model identifier, macOS version and a hashed hardware ID to actnow.dev about weekly, according to the policy; for free trials the policy lists the app version, a hashed Mac ID, a hashed IP address, the start and last check-in times, and the country and network.",
          "Update checks run about once a day. Models and tools are downloaded from Hugging Face and GitHub or their mirrors.",
          "If you turn on Agents, the developer says what an agent reads goes to that agent's AI provider, and Dicta itself sends nothing.",
          "Dicta Recorder for iPhone collects no data, according to its policy; paired recordings go to the Mac over the local network, encrypted, not through an internet server.",
          "According to the developer, Dicta records the audio of the app you choose and your microphone without a bot. The pages read do not say whether other participants are notified.",
          "Recording other people needs their consent, so tell participants before you record. This is not legal advice."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Dicta vs. Alternatives",
        "content": [
          "These meeting-notes tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Dicta (ActNow)",
            "Pick it when": "You want a paid one-time Mac app with automatic meeting start",
            "Price": "One-time licence"
          },
          {
            "Tool": "[MacParakeet](/power-local-llm/macparakeet-review)",
            "Pick it when": "You want a free open-source Mac app for dictation and meetings",
            "Price": "Free"
          },
          {
            "Tool": "[Meetily](/power-local-llm/meetily-review)",
            "Pick it when": "You want open-source meeting notes on Mac, Windows or Linux",
            "Price": "Free edition; paid Pro tier"
          },
          {
            "Tool": "[Wafflenote](/power-local-llm/wafflenote-review)",
            "Pick it when": "You want meeting notes on Windows and Mac with a free plan",
            "Price": "Free plan; paid Pro plan"
          }
        ]
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "From the Maker",
        "content": [
          "York of ActNow sent this note on 29 December 2026. It is the maker’s own words, not PromptQuorum’s independent assessment. On 1 January 2027 York sent the current prices.",
          "“Dicta is for people who want a written record of a meeting without inviting a bot to the call. It transcribes, tells speakers apart and writes the summary with models that run on the Mac. You try it for 15 days, then buy it once; there is no subscription.”"
        ],
        "note": "— York (ActNow), maker of Dicta"
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Dicta free?",
            "a": "No. Each Mac has a 15-day free trial, then a one-time licence code is needed, with updates included, according to the developer. The current price is in the Get Dicta section."
          },
          {
            "q": "Does Dicta work on Intel Macs or Windows?",
            "a": "No. It needs macOS 15 or later and an Apple silicon Mac. The pages read list no Windows, Linux or Intel version."
          },
          {
            "q": "Does Dicta work offline?",
            "a": "According to the developer, yes once the models are downloaded; only pasted links need the internet. The licence checks in with actnow.dev about weekly."
          },
          {
            "q": "Does a bot join my calls?",
            "a": "According to the developer, no bot joins the call: Dicta captures the audio of the chosen call app and your microphone on the Mac."
          },
          {
            "q": "Do I need consent to record a meeting?",
            "a": "Recording other people needs their consent. Tell participants before you record. The pages read do not say whether Dicta notifies them, and this is not legal advice."
          },
          {
            "q": "Which languages does Dicta transcribe?",
            "a": "The developer lists Chinese, English, Japanese, Korean, German, French and Spanish for Standard transcription, about 30 languages for Fast and 99 for multilingual transcription with Whisper."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Dicta suits Apple silicon Mac users who want meeting notes, transcripts and summaries from models that, according to the developer, run on the Mac, and who accept a paid, closed-source app.",
          "The reservations: the changelog lists beta builds before a first stable release on 16 December 2026, no public source code was found, the privacy statements come from the developer and were not tested, the download needs an account, and the pages name no company address or country. It does not run on Intel Macs."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dicta product page](https://actnow.dev/dicta) — features, models, requirements and price.",
          "[Changelog](https://actnow.dev/changelog) — version 0.1.1 and release dates.",
          "[Privacy policy](https://actnow.dev/legal/privacy) — data handling and network use.",
          "[Dicta Recorder on the App Store](https://apps.apple.com/app/id6833270634) — price and requirements of the iPhone app.",
          "[Dicta Recorder privacy policy](https://actnow.dev/legal/dicta-recorder) — iPhone app and pairing.",
          "[Terms of service](https://actnow.dev/legal/terms) — licence terms.",
          "[Download page](https://actnow.dev/download/dicta) — account requirement."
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
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/dicta-actnow-review-hero-de.webp",
    "title": "Dicta (ActNow) Test: Mac-Meeting-Notizen mit Modellen auf dem Gerät",
    "seoTitle": "Dicta (ActNow) Test: Meeting-Notizen lokal auf dem Mac",
    "intro": "Dicta ist eine kostenpflichtige Mac-App von ActNow, die Meetings aufnimmt, Aufnahmen, Dateien und eingefügte Links transkribiert, Sprecher kennzeichnet und Zusammenfassungen schreibt. Laut Entwickler läuft jedes Modell auf dem Mac. Der Test behandelt Funktionen, Datenschutzgrenzen, Aufnahme-Einwilligung und Alternativen.",
    "metaDescription": "Dicta von ActNow ist eine kostenpflichtige Mac-App für Meeting-Aufnahmen, Transkripte und Zusammenfassungen mit Modellen auf dem Mac, laut Entwickler.",
    "twitterDescription": "Dicta (ActNow) im Test: kostenpflichtige Mac-App für Meeting-Notizen mit Modellen auf dem Gerät, laut Entwickler. Quellen geprüft, nicht praktisch getestet.",
    "audience": "Mac-Nutzer mit Apple-Silicon-Chip, die Meeting-Notizen, Transkripte und Zusammenfassungen auf dem eigenen Mac erstellen möchten und wissen wollen, was laut Entwickler trotzdem online geht.",
    "readTime": "7 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "dicta actnow review",
    "targetKeywords": [
      "dicta actnow test",
      "mac meeting notizen app lokal",
      "meeting transkription offline mac",
      "dicta mac app",
      "meeting zusammenfassung mac auf dem gerät"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Dicta ist eine kostenpflichtige Mac-App von ActNow mit geschlossenem Quellcode, die Meetings aufnimmt, Audio, Video und Links transkribiert und Zusammenfassungen mit Modellen schreibt, die laut Entwickler auf dem Mac laufen.** Sie braucht macOS 15 und Apple Silicon. Der Test beruht auf Website, Changelog und Richtlinien des Entwicklers, nicht auf praktischem Testen.",
    "quickAnswerTop": {
      "de": {
        "question": "Sendet Dicta meine Meetings in die Cloud?",
        "answer": "Laut Entwickler nein: Transkription, Sprechererkennung, Zusammenfassungen, Chat und Übersetzung laufen auf dem Mac. Das Internet dient zum Laden von Modellen, eingefügten Links, Update-Prüfungen und der Prüfung von Test- oder Lizenzcodes. Wenn Sie Agents aktivieren, geht das, was ein Agent liest, an dessen KI-Anbieter.",
        "bullets": [
          "Einmalige Lizenz mit 15 Tagen Testzeit pro Mac, laut Entwickler.",
          "Erfordert macOS 15 oder neuer und einen Apple-Silicon-Mac.",
          "Version 0.1.1 erschien am 21. Dezember 2026."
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
        "label": "Dicta holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-dicta"
      },
      {
        "label": "Modelle und Grenzen",
        "anchor": "models-and-limits"
      },
      {
        "label": "Datenschutz, Aufnahme und Grenzen",
        "anchor": "privacy"
      },
      {
        "label": "Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Vom Entwickler",
        "anchor": "from-the-maker"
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
            "text": "Dicta ist eine kostenpflichtige Mac-App von ActNow, die Meetings aufnimmt und transkribiert und Zusammenfassungen mit Modellen schreibt, die laut Entwickler auf dem Mac laufen."
          },
          {
            "type": "plain-terms",
            "text": "Sobald eine Anruf-App wie Zoom oder Teams das Mikrofon nutzt, nimmt Dicta nach kurzer Verzögerung den Anrufton und Ihr Mikrofon auf und zeigt danach ein Transkript mit Sprechern und eine Zusammenfassung; laut Entwickler tritt kein Bot dem Anruf bei."
          }
        ],
        "items": [
          "Nimmt Meetings auf und transkribiert Aufnahmen, Dateien und eingefügte Links, mit Sprecherkennzeichnung und Zusammenfassungsvorlagen.",
          "Die Modelle laufen laut Entwickler mit MLX auf dem Mac; für mehrsprachige Transkription nennt er Whisper.",
          "Dazu kommen Chat, eine Ask-Suche über die ganze Bibliothek, Übersetzung und Export als SRT, VTT, Markdown, CSV, JSON, Text und PDF.",
          "Geschlossener Quellcode; einmalige Lizenz für 2 oder 3 Macs, mit 15 Tagen Testzeit pro Mac.",
          "Gelesene aktuelle stabile Version: 0.1.1, veröffentlicht am 21. Dezember 2026; der Changelog nennt außerdem die Beta 0.1.2-beta.1 vom 24. Dezember 2026.",
          "Erfordert macOS 15 oder neuer und Apple Silicon; empfohlen sind 16 GB RAM."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dicta bekommen",
        "content": [
          "**Laden Sie Dicta von der Website des Entwicklers, nachdem Sie sich mit einem kostenlosen ActNow-Konto angemeldet haben.** Laut Entwickler werden die Modelle einmal geladen (etwa 8 GB für die empfohlenen) und mit den anderen ActNow-Apps geteilt."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[actnow.dev/dicta](https://actnow.dev/dicta)"
          },
          {
            "Angebot": "Mac-Download",
            "Link": "[Dicta-Download (kostenloses ActNow-Konto)](https://actnow.dev/download/dicta)"
          },
          {
            "Angebot": "Versionshinweise",
            "Link": "[ActNow-Changelog](https://actnow.dev/changelog)"
          },
          {
            "Angebot": "iPhone-Begleiter",
            "Link": "[Dicta Recorder im App Store](https://apps.apple.com/app/id6833270634)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[ActNow-Datenschutzerklärung](https://actnow.dev/legal/privacy)"
          },
          {
            "Angebot": "iPhone-App-Richtlinie",
            "Link": "[Datenschutzerklärung Dicta Recorder](https://actnow.dev/legal/dicta-recorder)"
          },
          {
            "Angebot": "Nutzungsbedingungen",
            "Link": "[ActNow-Nutzungsbedingungen](https://actnow.dev/legal/terms)"
          }
        ],
        "note": "Stand 1. Januar 2027 kostet die Einmallizenz 8,99 $ für 2 Macs oder 11,99 $ für 3 Macs, Updates inklusive. Jeder Mac hat 15 Tage Testzeit. Dicta Recorder für das iPhone ist kostenlos im App Store erhältlich und braucht iOS 17 oder neuer. Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Dicta"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Dicta": "0.1.1 (stabil)"
          },
          {
            "Merkmal": "Veröffentlicht",
            "Dicta": "21. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Dicta": "Proprietär, geschlossener Quellcode"
          },
          {
            "Merkmal": "Plattform",
            "Dicta": "macOS 15+, nur Apple Silicon"
          },
          {
            "Merkmal": "Speicher",
            "Dicta": "16 GB empfohlen; 8 GB mit leichteren Modellen"
          },
          {
            "Merkmal": "Verarbeitung",
            "Dicta": "Modelle auf dem Gerät, laut Entwickler"
          },
          {
            "Merkmal": "Preis",
            "Dicta": "Einmalige Lizenz, 15 Tage Test"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-dicta",
        "title": "Was Dicta kann",
        "content": [
          "**Dicta nimmt Meetings auf, transkribiert Dateien und Links und empfängt Aufnahmen vom iPhone.** Es startet die Aufnahme etwa zwei Sekunden, nachdem eine Anruf-App wie Zoom, Teams, Slack, Discord, Webex oder FaceTime das Mikrofon nutzt, und benachrichtigt laut Entwickler den Nutzer. Browser-Anrufe, etwa Google Meet in Chrome, fragen zuerst nach.",
          "Jedes Transkript kann Sprecherkennzeichnungen und eine Zusammenfassung mit Kernpunkten, Entscheidungen und Aufgaben erhalten. Vorlagen gibt es für Meeting-Notizen, Einzelgespräche, Interviews, Vorlesungen, Podcast-Shownotes und Verkaufsgespräche. Ein Chat bezieht sich auf ein Transkript, Ask durchsucht die ganze Bibliothek mit Quellenverweisen.",
          "Weitere Funktionen sind Live-Untertitel und Übersetzung von Mac-Audio, ein Stopp-Timer, Stapel- und Ordnerüberwachung sowie Export als SRT, VTT, Markdown, CSV, JSON, Text und PDF. Mit Agents können Programme wie Claude, Codex und Cursor Transkripte über MCP auf demselben Mac lesen."
        ]
      },
      "details": {
        "id": "models-and-limits",
        "title": "Modelle und Grenzen",
        "content": [
          "**Laut Entwickler wählt Dicta pro Sprache ein Transkriptionsmodell: Standard für sieben Sprachen, Schnell für etwa 30 und mehrsprachig (Whisper) für 99.** PromptQuorum hat Genauigkeit, Tempo und Qualität der Zusammenfassungen nicht getestet."
        ],
        "columns": [
          "Punkt",
          "Laut Entwickler",
          "Hinweis"
        ],
        "rows": [
          {
            "Punkt": "Standard-Transkription",
            "Laut Entwickler": "Chinesisch, Englisch, Japanisch, Koreanisch, Deutsch, Französisch, Spanisch",
            "Hinweis": "Mit Sprecherkennung"
          },
          {
            "Punkt": "Schnelle Transkription",
            "Laut Entwickler": "Etwa 30 Sprachen und chinesische Dialekte",
            "Hinweis": "Dicta wählt das Modell"
          },
          {
            "Punkt": "Mehrsprachig (Whisper)",
            "Laut Entwickler": "99 Sprachen",
            "Hinweis": "Kein eigenes Vokabular"
          },
          {
            "Punkt": "Speicherplatz",
            "Laut Entwickler": "Etwa 8 GB empfohlen, 5,6 GB leichtere Modelle",
            "Hinweis": "Geteilt mit anderen ActNow-Apps"
          },
          {
            "Punkt": "Arbeitsspeicher",
            "Laut Entwickler": "16 GB empfohlen",
            "Hinweis": "8 GB reichen mit leichteren Modellen"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz, Aufnahme und Grenzen",
        "content": [
          "**Laut Entwickler bleiben Transkription und Zusammenfassungen auf dem Mac, doch die App nutzt das Internet für Modelle, Links, Updates und Lizenzprüfungen.** PromptQuorum hat den Datenverkehr nicht geprüft."
        ],
        "items": [
          "Laut Datenschutzerklärung behalten die Apps Daten auf Ihrem Computer, außer Sie nutzen eine Funktion, die sie an einen von Ihnen gewählten Dienst sendet, und erfassen keine Nutzungsstatistiken und senden von sich aus keine Absturzberichte; Dicta sendet für Testphase und Lizenz eine Kennung des Computers an actnow.dev.",
          "Laut Erklärung senden Lizenzprüfungen etwa wöchentlich Code, App-Version, Mac-Name, Modellkennung, macOS-Version und eine gehashte Hardware-ID an actnow.dev; für Testphasen nennt die Erklärung App-Version, eine gehashte Mac-ID, eine gehashte IP-Adresse, Start- und letzten Prüfzeitpunkt sowie Land und Netzwerk.",
          "Update-Prüfungen laufen etwa einmal täglich. Modelle und Werkzeuge werden von Hugging Face und GitHub oder deren Spiegeln geladen.",
          "Wenn Sie Agents einschalten, geht laut Entwickler das, was ein Agent liest, an dessen KI-Anbieter, und Dicta selbst sendet nichts.",
          "Dicta Recorder für das iPhone erfasst laut Richtlinie keine Daten; gekoppelte Aufnahmen gehen verschlüsselt über das lokale Netz an den Mac, nicht über einen Internet-Server.",
          "Laut Entwickler nimmt Dicta den Ton der gewählten App und Ihr Mikrofon ohne Bot auf. Die gelesenen Seiten sagen nicht, ob andere Teilnehmende benachrichtigt werden.",
          "Die Aufnahme anderer Personen braucht deren Einwilligung; informieren Sie die Teilnehmenden vor der Aufnahme. Das ist keine Rechtsberatung."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Dicta im Vergleich",
        "content": [
          "Diese Meeting-Notizen-Tools stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "Dicta (ActNow)",
            "Wählen, wenn": "Sie eine einmalig bezahlte Mac-App mit automatischem Meeting-Start möchten",
            "Preis": "Einmalige Lizenz"
          },
          {
            "Tool": "[MacParakeet](/de/power-local-llm/macparakeet-review)",
            "Wählen, wenn": "Sie eine kostenlose Open-Source-Mac-App für Diktat und Meetings möchten",
            "Preis": "Kostenlos"
          },
          {
            "Tool": "[Meetily](/de/power-local-llm/meetily-review)",
            "Wählen, wenn": "Sie Open-Source-Meeting-Notizen auf Mac, Windows oder Linux möchten",
            "Preis": "Gratis-Edition; Pro bezahlt"
          },
          {
            "Tool": "[Wafflenote](/de/power-local-llm/wafflenote-review)",
            "Wählen, wenn": "Sie Meeting-Notizen auf Windows und Mac mit Gratis-Tarif möchten",
            "Preis": "Gratis-Tarif; Pro bezahlt"
          }
        ]
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "Vom Entwickler",
        "content": [
          "York von ActNow hat diese Notiz am 29. Dezember 2026 geschickt. Sie gibt die Worte des Entwicklers wieder, keine unabhängige Bewertung von PromptQuorum. Am 1. Januar 2027 hat York die aktuellen Preise geschickt.",
          "„Dicta ist für Menschen, die ein schriftliches Protokoll ihrer Besprechung wollen, ohne einen Bot in den Call einzuladen. Die App transkribiert, unterscheidet die Sprechenden und schreibt die Zusammenfassung mit Modellen, die auf dem Mac laufen. Sie testen 15 Tage lang und kaufen dann einmalig; es gibt kein Abo.“"
        ],
        "note": "— York (ActNow), Entwickler von Dicta"
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Dicta kostenlos?",
            "a": "Nein. Jeder Mac hat 15 Tage Testzeit, danach ist laut Entwickler ein einmaliger Lizenzcode nötig, Updates inklusive. Der aktuelle Preis steht im Abschnitt „Dicta bekommen“."
          },
          {
            "q": "Läuft Dicta auf Intel-Macs oder Windows?",
            "a": "Nein. Es braucht macOS 15 oder neuer und einen Apple-Silicon-Mac. Die gelesenen Seiten nennen keine Windows-, Linux- oder Intel-Version."
          },
          {
            "q": "Funktioniert Dicta offline?",
            "a": "Laut Entwickler ja, sobald die Modelle geladen sind; nur eingefügte Links brauchen das Internet. Die Lizenz meldet sich etwa wöchentlich bei actnow.dev."
          },
          {
            "q": "Tritt ein Bot meinen Anrufen bei?",
            "a": "Laut Entwickler tritt kein Bot dem Anruf bei: Dicta nimmt den Ton der gewählten Anruf-App und Ihr Mikrofon auf dem Mac auf."
          },
          {
            "q": "Brauche ich eine Einwilligung, um ein Meeting aufzunehmen?",
            "a": "Die Aufnahme anderer Personen braucht deren Einwilligung; informieren Sie die Teilnehmenden vor der Aufnahme. Die gelesenen Seiten sagen nicht, ob Dicta sie benachrichtigt. Das ist keine Rechtsberatung."
          },
          {
            "q": "Welche Sprachen transkribiert Dicta?",
            "a": "Der Entwickler nennt Chinesisch, Englisch, Japanisch, Koreanisch, Deutsch, Französisch und Spanisch für die Standard-Transkription, etwa 30 Sprachen für Schnell und 99 für mehrsprachige Transkription mit Whisper."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Dicta eignet sich für Nutzer von Apple-Silicon-Macs, die Meeting-Notizen, Transkripte und Zusammenfassungen von Modellen wollen, die laut Entwickler auf dem Mac laufen, und eine kostenpflichtige App mit geschlossenem Quellcode akzeptieren.",
          "Die Vorbehalte: Der Changelog nennt Beta-Builds vor einer ersten stabilen Version am 16. Dezember 2026, es wurde kein öffentlicher Quellcode gefunden, die Datenschutzangaben stammen vom Entwickler und wurden nicht getestet, der Download braucht ein Konto, und die Seiten nennen weder Firmenadresse noch Land. Auf Intel-Macs läuft es nicht."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Dicta-Produktseite](https://actnow.dev/dicta) — Funktionen, Modelle, Anforderungen und Preis.",
          "[Changelog](https://actnow.dev/changelog) — Version 0.1.1 und Veröffentlichungsdaten.",
          "[Datenschutzerklärung](https://actnow.dev/legal/privacy) — Datenverarbeitung und Netznutzung.",
          "[Dicta Recorder im App Store](https://apps.apple.com/app/id6833270634) — Preis und Voraussetzungen der iPhone-App.",
          "[Datenschutzerklärung Dicta Recorder](https://actnow.dev/legal/dicta-recorder) — iPhone-App und Kopplung.",
          "[Nutzungsbedingungen](https://actnow.dev/legal/terms) — Lizenzbedingungen.",
          "[Download-Seite](https://actnow.dev/download/dicta) — Kontopflicht."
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
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/dicta-actnow-review-hero-es.webp",
    "title": "Reseña de Dicta (ActNow): notas de reuniones en Mac con modelos en el dispositivo",
    "seoTitle": "Reseña de Dicta (ActNow): notas de reuniones en Mac",
    "intro": "Dicta es una app de pago para Mac de ActNow que graba reuniones, transcribe grabaciones, archivos y enlaces pegados, identifica a los hablantes y escribe resúmenes. Según el desarrollador, todos los modelos se ejecutan en el Mac. La reseña cubre funciones, límites de privacidad, consentimiento para grabar y alternativas.",
    "metaDescription": "Dicta de ActNow es una app de pago para Mac: graba reuniones y crea transcripciones y resúmenes con modelos que, según el desarrollador, corren en el Mac.",
    "twitterDescription": "Reseña de Dicta (ActNow): app de pago para Mac con notas de reuniones y modelos en el dispositivo, según el desarrollador. Fuentes revisadas, sin prueba práctica.",
    "audience": "Usuarios de Mac con chip Apple silicon que quieren notas, transcripciones y resúmenes de reuniones hechos en su propio Mac y saber qué sigue saliendo a internet según el desarrollador.",
    "readTime": "7 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "dicta actnow review",
    "targetKeywords": [
      "reseña dicta actnow",
      "app notas de reuniones mac local",
      "transcripción de reuniones offline mac",
      "dicta app mac",
      "resumen de reuniones en el dispositivo mac"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Dicta es una app de pago y de código cerrado para Mac, de ActNow, que graba reuniones, transcribe audio, vídeo y enlaces y escribe resúmenes con modelos que, según el desarrollador, se ejecutan en el Mac.** Requiere macOS 15 y Apple silicon. La reseña se basa en el sitio web, el changelog y las políticas del desarrollador, no en pruebas prácticas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Dicta envía mis reuniones a la nube?",
        "answer": "Según el desarrollador, no: la transcripción, la detección de hablantes, los resúmenes, el chat y la traducción se ejecutan en el Mac. Internet se usa para descargar modelos, traer enlaces pegados, buscar actualizaciones y comprobar códigos de prueba o licencia. Si activas Agents, lo que lee un agente va al proveedor de IA de ese agente.",
        "bullets": [
          "Licencia de pago único con 15 días de prueba por Mac, según el desarrollador.",
          "Requiere macOS 15 o posterior y un Mac con Apple silicon.",
          "La versión 0.1.1 se publicó el 21 de diciembre de 2026."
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
        "label": "Obtener Dicta",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-dicta"
      },
      {
        "label": "Modelos y límites",
        "anchor": "models-and-limits"
      },
      {
        "label": "Privacidad, grabación y límites",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Del desarrollador",
        "anchor": "from-the-maker"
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
            "text": "Dicta es una app de pago para Mac de ActNow que graba y transcribe reuniones y escribe resúmenes con modelos que, según el desarrollador, se ejecutan en el Mac."
          },
          {
            "type": "plain-terms",
            "text": "Cuando una app de llamadas como Zoom o Teams empieza a usar el micrófono, Dicta graba el audio de la llamada y tu micrófono tras una breve demora y luego muestra una transcripción con hablantes y un resumen; según el desarrollador, ningún bot se une a la llamada."
          }
        ],
        "items": [
          "Graba reuniones y transcribe grabaciones, archivos y enlaces pegados, con etiquetas de hablante y plantillas de resumen.",
          "Los modelos se ejecutan en el Mac con MLX, según el desarrollador; para la transcripción multilingüe nombra Whisper.",
          "Ofrece además chat, una búsqueda Ask en toda la biblioteca, traducción y exportación a SRT, VTT, Markdown, CSV, JSON, texto y PDF.",
          "Código cerrado; licencia de pago único para 2 o 3 Mac, con 15 días de prueba por Mac.",
          "Última versión estable leída: 0.1.1, publicada el 21 de diciembre de 2026; el changelog lista además la beta 0.1.2-beta.1 del 24 de diciembre de 2026.",
          "Requiere macOS 15 o posterior y Apple silicon; se recomiendan 16 GB de RAM."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener Dicta",
        "content": [
          "**Descarga Dicta desde el sitio del desarrollador tras iniciar sesión con una cuenta ActNow gratuita.** Según el desarrollador, los modelos se descargan una vez (unos 8 GB los recomendados) y se comparten con las otras apps de ActNow."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[actnow.dev/dicta](https://actnow.dev/dicta)"
          },
          {
            "Elemento": "Descarga para Mac",
            "Enlace": "[Descarga de Dicta (cuenta ActNow gratuita)](https://actnow.dev/download/dicta)"
          },
          {
            "Elemento": "Notas de versión",
            "Enlace": "[Changelog de ActNow](https://actnow.dev/changelog)"
          },
          {
            "Elemento": "Compañera para iPhone",
            "Enlace": "[Dicta Recorder en la App Store](https://apps.apple.com/app/id6833270634)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad de ActNow](https://actnow.dev/legal/privacy)"
          },
          {
            "Elemento": "Política de la app de iPhone",
            "Enlace": "[Política de privacidad de Dicta Recorder](https://actnow.dev/legal/dicta-recorder)"
          },
          {
            "Elemento": "Términos",
            "Enlace": "[Términos de servicio de ActNow](https://actnow.dev/legal/terms)"
          }
        ],
        "note": "Según lo leído el 1 de enero de 2027, la licencia de pago único cuesta $8.99 para 2 Mac o $11.99 para 3 Mac, con actualizaciones incluidas. Cada Mac tiene 15 días de prueba. Dicta Recorder para iPhone es gratis en la App Store y requiere iOS 17 o posterior. Los precios en tu país pueden variar según impuestos locales."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Dicta"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Dicta": "0.1.1 (estable)"
          },
          {
            "Atributo": "Publicada",
            "Dicta": "21 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Dicta": "Propietaria, código cerrado"
          },
          {
            "Atributo": "Plataforma",
            "Dicta": "macOS 15+, solo Apple silicon"
          },
          {
            "Atributo": "Memoria",
            "Dicta": "16 GB recomendados; 8 GB con modelos ligeros"
          },
          {
            "Atributo": "Procesamiento",
            "Dicta": "Modelos en el dispositivo, según el desarrollador"
          },
          {
            "Atributo": "Precio",
            "Dicta": "Licencia única, 15 días de prueba"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-dicta",
        "title": "Qué hace Dicta",
        "content": [
          "**Dicta graba reuniones, transcribe archivos y enlaces y recibe grabaciones desde un iPhone.** Empieza a grabar unos dos segundos después de que una app de llamadas como Zoom, Teams, Slack, Discord, Webex o FaceTime empiece a usar el micrófono y, según el desarrollador, avisa al usuario. Las llamadas en el navegador, como Google Meet en Chrome, preguntan primero.",
          "Cada transcripción puede tener etiquetas de hablante y un resumen con puntos clave, decisiones y tareas. Hay plantillas para notas de reunión, reuniones individuales, entrevistas, clases, notas de podcast y llamadas de ventas. Un chat trabaja sobre una transcripción y Ask busca en toda la biblioteca con citas.",
          "Otras funciones son subtítulos en directo y traducción del audio del Mac, un temporizador de parada, transcripción por lotes y de carpetas vigiladas, y exportación a SRT, VTT, Markdown, CSV, JSON, texto y PDF. Con Agents, programas como Claude, Codex y Cursor pueden leer transcripciones por MCP en el mismo Mac."
        ]
      },
      "details": {
        "id": "models-and-limits",
        "title": "Modelos y límites",
        "content": [
          "**Según el desarrollador, Dicta elige un modelo de transcripción por idioma: Estándar para siete idiomas, Rápido para unos 30 y multilingüe (Whisper) para 99.** PromptQuorum no probó la precisión, la velocidad ni la calidad de los resúmenes."
        ],
        "columns": [
          "Elemento",
          "Según el desarrollador",
          "Nota"
        ],
        "rows": [
          {
            "Elemento": "Transcripción estándar",
            "Según el desarrollador": "Chino, inglés, japonés, coreano, alemán, francés, español",
            "Nota": "Con etiquetas de hablante"
          },
          {
            "Elemento": "Transcripción rápida",
            "Según el desarrollador": "Unos 30 idiomas y dialectos chinos",
            "Nota": "Dicta elige el modelo"
          },
          {
            "Elemento": "Multilingüe (Whisper)",
            "Según el desarrollador": "99 idiomas",
            "Nota": "Sin vocabulario propio"
          },
          {
            "Elemento": "Espacio en disco",
            "Según el desarrollador": "Unos 8 GB recomendado, 5.6 GB ligeros",
            "Nota": "Compartido con otras apps de ActNow"
          },
          {
            "Elemento": "Memoria",
            "Según el desarrollador": "16 GB recomendados",
            "Nota": "8 GB sirven con modelos ligeros"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad, grabación y límites",
        "content": [
          "**Según el desarrollador, la transcripción y los resúmenes se quedan en el Mac, pero la app usa internet para modelos, enlaces, actualizaciones y comprobaciones de licencia.** PromptQuorum no inspeccionó el tráfico de red."
        ],
        "items": [
          "La política de privacidad dice que las apps guardan los datos en tu ordenador salvo que uses una función que los envíe a un servicio que elijas, y no recogen estadísticas de uso ni envían informes de fallos por sí solas; Dicta envía a actnow.dev un identificador del ordenador para la prueba gratuita y la licencia.",
          "Según la política, las comprobaciones de licencia envían cada semana, aproximadamente, el código, la versión de la app, el nombre del Mac, el identificador del modelo, la versión de macOS y un ID de hardware con hash a actnow.dev; para las pruebas gratuitas, la política menciona la versión de la app, un ID del Mac con hash, una dirección IP con hash, las fechas de inicio y de la última comprobación, y el país y la red.",
          "Las comprobaciones de actualizaciones se hacen una vez al día aproximadamente. Los modelos y herramientas se descargan de Hugging Face y GitHub o de sus réplicas.",
          "Si activas Agents, el desarrollador dice que lo que lee un agente va al proveedor de IA de ese agente y que Dicta no envía nada.",
          "Dicta Recorder para iPhone no recoge datos, según su política; las grabaciones emparejadas van al Mac por la red local, cifradas, no por un servidor de internet.",
          "Según el desarrollador, Dicta graba el audio de la app que elijas y tu micrófono sin bot. Las páginas leídas no dicen si se avisa a los demás participantes.",
          "Grabar a otras personas requiere su consentimiento, así que avísales antes de grabar. Esto no es asesoramiento legal."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Dicta frente a alternativas",
        "content": [
          "Estas herramientas de notas de reuniones también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Dicta (ActNow)",
            "Elígela si": "Quieres una app de Mac de pago único con inicio automático de reuniones",
            "Precio": "Licencia única"
          },
          {
            "Herramienta": "[MacParakeet](/es/power-local-llm/macparakeet-review)",
            "Elígela si": "Quieres una app de Mac gratuita y de código abierto para dictado y reuniones",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Meetily](/es/power-local-llm/meetily-review)",
            "Elígela si": "Quieres notas de reuniones de código abierto en Mac, Windows o Linux",
            "Precio": "Edición gratis; Pro de pago"
          },
          {
            "Herramienta": "[Wafflenote](/es/power-local-llm/wafflenote-review)",
            "Elígela si": "Quieres notas de reuniones en Windows y Mac con plan gratuito",
            "Precio": "Plan gratis; Pro de pago"
          }
        ]
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "Del desarrollador",
        "content": [
          "York, de ActNow, envió esta nota el 29 de diciembre de 2026. Son las palabras del desarrollador, no una valoración independiente de PromptQuorum. El 1 de enero de 2027, York envió los precios actuales.",
          "“Dicta es para quienes quieren un registro escrito de una reunión sin invitar a un bot a la llamada. Transcribe, distingue a los participantes y escribe el resumen con modelos que se ejecutan en el Mac. Lo pruebas durante 15 días y luego lo compras una sola vez; no hay suscripción.”"
        ],
        "note": "— York (ActNow), desarrollador de Dicta"
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Dicta es gratis?",
            "a": "No. Cada Mac tiene 15 días de prueba y después hace falta un código de licencia de pago único, con actualizaciones incluidas, según el desarrollador. El precio actual está en la sección «Obtener Dicta»."
          },
          {
            "q": "¿Dicta funciona en Mac con Intel o en Windows?",
            "a": "No. Requiere macOS 15 o posterior y un Mac con Apple silicon. Las páginas leídas no indican versión para Windows, Linux ni Intel."
          },
          {
            "q": "¿Dicta funciona sin conexión?",
            "a": "Según el desarrollador, sí una vez descargados los modelos; solo los enlaces pegados necesitan internet. La licencia se comprueba con actnow.dev cada semana, aproximadamente."
          },
          {
            "q": "¿Se une un bot a mis llamadas?",
            "a": "Según el desarrollador, ningún bot se une a la llamada: Dicta captura en el Mac el audio de la app de llamadas elegida y tu micrófono."
          },
          {
            "q": "¿Necesito consentimiento para grabar una reunión?",
            "a": "Grabar a otras personas requiere su consentimiento; avísales antes de grabar. Las páginas leídas no dicen si Dicta les avisa. Esto no es asesoramiento legal."
          },
          {
            "q": "¿Qué idiomas transcribe Dicta?",
            "a": "El desarrollador indica chino, inglés, japonés, coreano, alemán, francés y español para la transcripción estándar, unos 30 idiomas para la rápida y 99 para la multilingüe con Whisper."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Dicta encaja con usuarios de Mac con Apple silicon que quieren notas, transcripciones y resúmenes de reuniones con modelos que, según el desarrollador, se ejecutan en el Mac, y que aceptan una app de pago y de código cerrado.",
          "Las reservas: el changelog lista versiones beta antes de una primera versión estable el 16 de diciembre de 2026, no se encontró código fuente público, las afirmaciones de privacidad vienen del desarrollador y no se probaron, la descarga requiere una cuenta y las páginas no indican dirección de empresa ni país. No funciona en Mac con Intel."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página del producto Dicta](https://actnow.dev/dicta) — funciones, modelos, requisitos y precio.",
          "[Changelog](https://actnow.dev/changelog) — versión 0.1.1 y fechas de publicación.",
          "[Política de privacidad](https://actnow.dev/legal/privacy) — tratamiento de datos y uso de red.",
          "[Dicta Recorder en la App Store](https://apps.apple.com/app/id6833270634) — precio y requisitos de la app de iPhone.",
          "[Política de privacidad de Dicta Recorder](https://actnow.dev/legal/dicta-recorder) — app de iPhone y emparejamiento.",
          "[Términos de servicio](https://actnow.dev/legal/terms) — condiciones de la licencia.",
          "[Página de descarga](https://actnow.dev/download/dicta) — requisito de cuenta."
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
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/dicta-actnow-review-hero-fr.webp",
    "title": "Test de Dicta (ActNow) : notes de réunion sur Mac avec modèles sur l’appareil",
    "seoTitle": "Test de Dicta (ActNow) : notes de réunion sur Mac",
    "intro": "Dicta est une appli Mac payante d’ActNow qui enregistre les réunions, transcrit enregistrements, fichiers et liens collés, identifie les intervenants et rédige des résumés. Selon le développeur, chaque modèle tourne sur le Mac. Le test couvre les fonctions, les limites de confidentialité, le consentement à l’enregistrement et les alternatives.",
    "metaDescription": "Dicta d’ActNow : appli Mac payante qui enregistre les réunions et rédige transcriptions et résumés ; les modèles tournent sur le Mac, selon le développeur.",
    "twitterDescription": "Test de Dicta (ActNow) : appli Mac payante de notes de réunion avec modèles sur l’appareil, selon le développeur. Sources vérifiées, sans test pratique.",
    "audience": "Utilisateurs de Mac à puce Apple silicon qui veulent des notes, transcriptions et résumés de réunion produits sur leur propre Mac et savoir ce qui passe encore par Internet selon le développeur.",
    "readTime": "7 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "dicta actnow review",
    "targetKeywords": [
      "test dicta actnow",
      "appli notes de réunion mac locale",
      "transcription de réunion hors ligne mac",
      "dicta appli mac",
      "résumé de réunion sur l’appareil mac"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Dicta est une appli Mac payante à code fermé d’ActNow qui enregistre les réunions, transcrit audio, vidéo et liens et rédige des résumés avec des modèles qui, selon le développeur, tournent sur le Mac.** Elle exige macOS 15 et Apple silicon. Le test repose sur le site, le changelog et les politiques du développeur, pas sur un test pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "Dicta envoie-t-elle mes réunions dans le cloud ?",
        "answer": "Selon le développeur, non : la transcription, la détection des intervenants, les résumés, le chat et la traduction tournent sur le Mac. Internet sert à télécharger des modèles, récupérer les liens collés, vérifier les mises à jour et contrôler les codes d’essai ou de licence. Si vous activez Agents, ce qu’un agent lit part chez le fournisseur d’IA de cet agent.",
        "bullets": [
          "Licence payée une fois avec 15 jours d’essai par Mac, selon le développeur.",
          "Exige macOS 15 ou plus récent et un Mac Apple silicon.",
          "La version 0.1.1 est sortie le 21 décembre 2026."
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
        "label": "Obtenir Dicta",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait l’appli",
        "anchor": "what-is-dicta"
      },
      {
        "label": "Modèles et limites",
        "anchor": "models-and-limits"
      },
      {
        "label": "Confidentialité, enregistrement et limites",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Le mot du développeur",
        "anchor": "from-the-maker"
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
            "text": "Dicta est une appli Mac payante d’ActNow qui enregistre et transcrit les réunions et rédige des résumés avec des modèles qui, selon le développeur, tournent sur le Mac."
          },
          {
            "type": "plain-terms",
            "text": "Quand une appli d’appel comme Zoom ou Teams se met à utiliser le micro, Dicta enregistre après un court délai le son de l’appel et votre micro, puis affiche une transcription avec les intervenants et un résumé ; selon le développeur, aucun bot ne rejoint l’appel."
          }
        ],
        "items": [
          "Enregistre les réunions et transcrit enregistrements, fichiers et liens collés, avec étiquettes d’intervenant et modèles de résumé.",
          "Les modèles tournent sur le Mac avec MLX, selon le développeur ; il cite Whisper pour la transcription multilingue.",
          "Propose aussi un chat, une recherche Ask sur toute la bibliothèque, la traduction et l’export en SRT, VTT, Markdown, CSV, JSON, texte et PDF.",
          "Code fermé ; licence unique pour 2 ou 3 Mac, avec 15 jours d’essai par Mac.",
          "Dernière version stable lue : 0.1.1, sortie le 21 décembre 2026 ; le changelog liste aussi la bêta 0.1.2-beta.1 du 24 décembre 2026.",
          "Exige macOS 15 ou plus récent et Apple silicon ; 16 Go de RAM recommandés."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Dicta",
        "content": [
          "**Téléchargez Dicta depuis le site du développeur après vous être connecté avec un compte ActNow gratuit.** D’après le développeur, les modèles sont téléchargés une seule fois (environ 8 Go pour ceux recommandés) et partagés avec les autres applis ActNow."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[actnow.dev/dicta](https://actnow.dev/dicta)"
          },
          {
            "Élément": "Téléchargement Mac",
            "Lien": "[Téléchargement de Dicta (compte ActNow gratuit)](https://actnow.dev/download/dicta)"
          },
          {
            "Élément": "Notes de version",
            "Lien": "[Changelog d’ActNow](https://actnow.dev/changelog)"
          },
          {
            "Élément": "Compagnon iPhone",
            "Lien": "[Dicta Recorder sur l’App Store](https://apps.apple.com/app/id6833270634)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité d’ActNow](https://actnow.dev/legal/privacy)"
          },
          {
            "Élément": "Politique de l’appli iPhone",
            "Lien": "[Politique de confidentialité de Dicta Recorder](https://actnow.dev/legal/dicta-recorder)"
          },
          {
            "Élément": "Conditions",
            "Lien": "[Conditions d’utilisation d’ActNow](https://actnow.dev/legal/terms)"
          }
        ],
        "note": "D’après la lecture du 1er janvier 2027, la licence à achat unique coûte 8,99 $ pour 2 Mac ou 11,99 $ pour 3 Mac, mises à jour comprises. Chaque Mac a 15 jours d’essai. Dicta Recorder pour iPhone est gratuit sur l’App Store et exige iOS 17 ou plus récent. Prix en dollars US ; les prix en France peuvent varier."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Attribut",
          "Dicta"
        ],
        "rows": [
          {
            "Attribut": "Version",
            "Dicta": "0.1.1 (stable)"
          },
          {
            "Attribut": "Sortie",
            "Dicta": "21 décembre 2026"
          },
          {
            "Attribut": "Licence",
            "Dicta": "Propriétaire, code fermé"
          },
          {
            "Attribut": "Plateforme",
            "Dicta": "macOS 15+, Apple silicon uniquement"
          },
          {
            "Attribut": "Mémoire",
            "Dicta": "16 Go recommandés ; 8 Go avec modèles légers"
          },
          {
            "Attribut": "Traitement",
            "Dicta": "Modèles sur l’appareil, selon le développeur"
          },
          {
            "Attribut": "Prix",
            "Dicta": "Licence unique, 15 jours d’essai"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-dicta",
        "title": "Ce que fait Dicta",
        "content": [
          "**Dicta enregistre les réunions, transcrit fichiers et liens et reçoit les enregistrements d’un iPhone.** Elle lance l’enregistrement environ deux secondes après qu’une appli d’appel comme Zoom, Teams, Slack, Discord, Webex ou FaceTime commence à utiliser le micro, et, selon le développeur, prévient l’utilisateur. Les appels dans le navigateur, comme Google Meet dans Chrome, demandent d’abord.",
          "Chaque transcription peut recevoir des étiquettes d’intervenant et un résumé avec points clés, décisions et actions. Des modèles couvrent notes de réunion, entretiens individuels, interviews, cours, notes d’épisode de podcast et appels commerciaux. Un chat porte sur une transcription et Ask interroge toute la bibliothèque avec des citations.",
          "Parmi les autres fonctions : sous-titres en direct et traduction de l’audio du Mac, minuteur d’arrêt, transcription par lots et de dossiers surveillés, export en SRT, VTT, Markdown, CSV, JSON, texte et PDF. Avec Agents, des programmes comme Claude, Codex et Cursor peuvent lire les transcriptions via MCP sur le même Mac."
        ]
      },
      "details": {
        "id": "models-and-limits",
        "title": "Modèles et limites",
        "content": [
          "**Selon le développeur, Dicta choisit un modèle de transcription par langue : Standard pour sept langues, Rapide pour une trentaine et multilingue (Whisper) pour 99.** PromptQuorum n’a testé ni la précision, ni la vitesse, ni la qualité des résumés."
        ],
        "columns": [
          "Élément",
          "Selon le développeur",
          "Remarque"
        ],
        "rows": [
          {
            "Élément": "Transcription standard",
            "Selon le développeur": "Chinois, anglais, japonais, coréen, allemand, français, espagnol",
            "Remarque": "Avec étiquettes d’intervenant"
          },
          {
            "Élément": "Transcription rapide",
            "Selon le développeur": "Une trentaine de langues et dialectes chinois",
            "Remarque": "Dicta choisit le modèle"
          },
          {
            "Élément": "Multilingue (Whisper)",
            "Selon le développeur": "99 langues",
            "Remarque": "Pas de vocabulaire perso"
          },
          {
            "Élément": "Espace disque",
            "Selon le développeur": "Environ 8 Go recommandés, 5.6 Go légers",
            "Remarque": "Partagé avec d’autres applis ActNow"
          },
          {
            "Élément": "Mémoire",
            "Selon le développeur": "16 Go recommandés",
            "Remarque": "8 Go suffisent avec modèles légers"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité, enregistrement et limites",
        "content": [
          "**Selon le développeur, la transcription et les résumés restent sur le Mac, mais l’appli utilise Internet pour les modèles, les liens, les mises à jour et les contrôles de licence.** PromptQuorum n’a pas inspecté le trafic réseau."
        ],
        "items": [
          "La politique de confidentialité indique que les applis gardent les données sur votre ordinateur, sauf si vous utilisez une fonction qui les envoie à un service de votre choix, qu’elles ne collectent pas de statistiques d’usage et n’envoient pas d’elles-mêmes de rapports de plantage ; Dicta envoie à actnow.dev un identifiant de l’ordinateur pour l’essai gratuit et la licence.",
          "Selon la politique, les contrôles de licence envoient environ chaque semaine le code, la version de l’appli, le nom du Mac, l’identifiant du modèle, la version de macOS et un ID matériel haché à actnow.dev ; pour les essais gratuits, la politique cite la version de l’appli, un ID du Mac haché, une adresse IP hachée, les dates de début et de dernière vérification, ainsi que le pays et le réseau.",
          "Les vérifications de mise à jour ont lieu environ une fois par jour. Les modèles et outils sont téléchargés depuis Hugging Face et GitHub ou leurs miroirs.",
          "Si vous activez Agents, le développeur indique que ce qu’un agent lit part chez le fournisseur d’IA de cet agent et que Dicta n’envoie rien elle-même.",
          "Dicta Recorder pour iPhone ne collecte aucune donnée, selon sa politique ; les enregistrements appairés vont au Mac par le réseau local, chiffrés, sans passer par un serveur Internet.",
          "Selon le développeur, Dicta enregistre le son de l’appli choisie et votre micro sans bot. Les pages lues ne disent pas si les autres participants sont prévenus.",
          "Enregistrer d’autres personnes exige leur consentement ; prévenez les participants avant d’enregistrer. Ce n’est pas un conseil juridique."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Dicta face aux alternatives",
        "content": [
          "Ces outils de notes de réunion figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Dicta (ActNow)",
            "À choisir si": "Vous voulez une appli Mac payée une fois avec démarrage automatique des réunions",
            "Prix": "Licence unique"
          },
          {
            "Outil": "[MacParakeet](/fr/power-local-llm/macparakeet-review)",
            "À choisir si": "Vous voulez une appli Mac libre et gratuite pour la dictée et les réunions",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Meetily](/fr/power-local-llm/meetily-review)",
            "À choisir si": "Vous voulez des notes de réunion libres sur Mac, Windows ou Linux",
            "Prix": "Édition gratuite ; Pro payant"
          },
          {
            "Outil": "[Wafflenote](/fr/power-local-llm/wafflenote-review)",
            "À choisir si": "Vous voulez des notes de réunion sur Windows et Mac avec offre gratuite",
            "Prix": "Offre gratuite ; Pro payant"
          }
        ]
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "Le mot du développeur",
        "content": [
          "York, d’ActNow, a envoyé cette note le 29 décembre 2026. Ce sont les mots du développeur, et non une évaluation indépendante de PromptQuorum. Le 1er janvier 2027, York a envoyé les prix actuels.",
          "“Dicta s’adresse à ceux qui veulent un compte rendu écrit d’une réunion sans inviter un bot à l’appel. Elle transcrit, distingue les intervenants et rédige le résumé avec des modèles qui tournent sur le Mac. Vous l’essayez pendant 15 jours, puis vous l’achetez une seule fois ; il n’y a pas d’abonnement.”"
        ],
        "note": "— York (ActNow), développeur de Dicta"
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Dicta est-elle gratuite ?",
            "a": "Non. Chaque Mac a 15 jours d’essai, puis un code de licence unique est nécessaire, mises à jour comprises, selon le développeur. Le prix actuel figure dans la section « Obtenir Dicta »."
          },
          {
            "q": "Dicta fonctionne-t-elle sur Mac Intel ou Windows ?",
            "a": "Non. Elle exige macOS 15 ou plus récent et un Mac Apple silicon. Les pages lues n’indiquent aucune version Windows, Linux ou Intel."
          },
          {
            "q": "Dicta fonctionne-t-elle hors ligne ?",
            "a": "Selon le développeur, oui une fois les modèles téléchargés ; seuls les liens collés demandent Internet. La licence se vérifie auprès d’actnow.dev environ chaque semaine."
          },
          {
            "q": "Un bot rejoint-il mes appels ?",
            "a": "Selon le développeur, aucun bot ne rejoint l’appel : Dicta capte sur le Mac le son de l’appli d’appel choisie et votre micro."
          },
          {
            "q": "Ai-je besoin d’un consentement pour enregistrer une réunion ?",
            "a": "Enregistrer d’autres personnes exige leur consentement ; prévenez-les avant d’enregistrer. Les pages lues ne disent pas si Dicta les prévient. Ce n’est pas un conseil juridique."
          },
          {
            "q": "Quelles langues Dicta transcrit-elle ?",
            "a": "Le développeur cite chinois, anglais, japonais, coréen, allemand, français et espagnol pour la transcription standard, une trentaine de langues pour la rapide et 99 pour la multilingue avec Whisper."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Dicta convient aux utilisateurs de Mac Apple silicon qui veulent des notes, transcriptions et résumés de réunion issus de modèles qui, selon le développeur, tournent sur le Mac, et qui acceptent une appli payante à code fermé.",
          "Les réserves : le changelog liste des versions bêta avant une première version stable le 16 décembre 2026, aucun code source public n’a été trouvé, les déclarations de confidentialité viennent du développeur et n’ont pas été testées, le téléchargement exige un compte et les pages n’indiquent ni adresse d’entreprise ni pays. Elle ne tourne pas sur Mac Intel."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page produit de Dicta](https://actnow.dev/dicta) — fonctions, modèles, prérequis et prix.",
          "[Changelog](https://actnow.dev/changelog) — version 0.1.1 et dates de sortie.",
          "[Politique de confidentialité](https://actnow.dev/legal/privacy) — traitement des données et usage du réseau.",
          "[Dicta Recorder sur l’App Store](https://apps.apple.com/app/id6833270634) — prix et prérequis de l’appli iPhone.",
          "[Politique de confidentialité de Dicta Recorder](https://actnow.dev/legal/dicta-recorder) — appli iPhone et appairage.",
          "[Conditions d’utilisation](https://actnow.dev/legal/terms) — conditions de la licence.",
          "[Page de téléchargement](https://actnow.dev/download/dicta) — exigence de compte."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[LLM locaux pour la voix et l’audio comparés](/fr/power-local-llm/local-llm-voice-audio-compared) — outils vocaux côte à côte.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/dicta-actnow-review-hero-ja.webp",
    "title": "Dicta (ActNow) レビュー：端末上のモデルで使うMac会議ノート",
    "seoTitle": "Dicta (ActNow)レビュー：Macで完結する会議ノート",
    "intro": "Dictaは、ActNowが提供する有料のMacアプリです。会議の録音、録音・ファイル・貼り付けたリンクの文字起こし、話者の区別、要約の作成ができます。開発元によると、すべてのモデルはMac上で動作します。このレビューでは機能、プライバシー上の限界、録音の同意、代替ツールを扱います。",
    "metaDescription": "ActNowのDictaは、開発元によるとMac上で動くモデルで会議の録音、文字起こし、要約を行う有料Macアプリです。公式情報を確認済み。",
    "twitterDescription": "Dicta (ActNow) レビュー：開発元によると端末上のモデルで会議ノートを作る有料Macアプリ。情報源は確認済み、実機テストなし。",
    "audience": "Apple Siliconを搭載したMacで、会議ノート・文字起こし・要約を自分のMac上で作りたい方と、開発元の説明で何がオンラインに出るのかを知りたい方向けです。",
    "readTime": "読了7分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "dicta actnow review",
    "targetKeywords": [
      "dicta actnow レビュー",
      "mac 会議 議事録 アプリ ローカル",
      "オフライン 会議 文字起こし mac",
      "dicta macアプリ",
      "端末上 会議 要約 mac"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Dictaは、ActNowが提供する有料でクローズドソースのMacアプリで、会議を録音し、音声・動画・リンクを文字起こしして、開発元によるとMac上で動くモデルで要約を作成します。** macOS 15とApple Siliconが必要です。このレビューは開発元のサイト、変更履歴、ポリシーに基づくもので、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Dictaは会議の内容をクラウドに送りますか？",
        "answer": "開発元によると送りません。文字起こし、話者検出、要約、チャット、翻訳はMac上で動作します。インターネットはモデルのダウンロード、貼り付けたリンクの取得、更新確認、試用・ライセンスコードの確認に使われます。Agentsを有効にすると、エージェントが読んだ内容はそのエージェントのAIプロバイダーに送られます。",
        "bullets": [
          "開発元によると、買い切りライセンスで、Macごとに15日間の無料試用があります。",
          "macOS 15以降とApple Silicon搭載Macが必要です。",
          "バージョン0.1.1は2026年12月21日に公開されました。"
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
        "label": "Dictaの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-dicta"
      },
      {
        "label": "モデルと限界",
        "anchor": "models-and-limits"
      },
      {
        "label": "プライバシー・録音・限界",
        "anchor": "privacy"
      },
      {
        "label": "代替候補",
        "anchor": "vs-alternatives"
      },
      {
        "label": "開発者から",
        "anchor": "from-the-maker"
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
            "text": "Dictaは、ActNowが提供する有料のMacアプリで、開発元によるとMac上で動くモデルを使い、会議の録音・文字起こし・要約を行います。"
          },
          {
            "type": "plain-terms",
            "text": "ZoomやTeamsなどの通話アプリがマイクを使い始めると、Dictaは少し遅れて通話音声とマイクを録音し、話者付きの文字起こしと要約を表示します。開発元によると、通話にボットは参加しません。"
          }
        ],
        "items": [
          "会議を録音し、録音・ファイル・貼り付けたリンクを文字起こしします。話者ラベルと要約テンプレートに対応します。",
          "開発元によると、モデルはMLXでMac上で動作します。多言語の文字起こしにはWhisperを挙げています。",
          "チャット、ライブラリ全体を検索するAsk、翻訳、SRT・VTT・Markdown・CSV・JSON・テキスト・PDFへの書き出しもあります。",
          "クローズドソースで、2台または3台のMac向けの買い切りライセンスです。Macごとに15日間の無料試用があります。",
          "確認した最新の安定版は0.1.1で、2026年12月21日に公開されました。変更履歴には2026年12月24日のベータ版0.1.2-beta.1も載っています。",
          "macOS 15以降とApple Siliconが必要で、RAMは16 GBが推奨です。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dictaの入手",
        "content": [
          "**無料のActNowアカウントでサインインしたうえで、開発元のサイトからDictaをダウンロードします。** 開発元によると、モデルは一度だけダウンロードされ（推奨モデルで約8GB）、ほかのActNowアプリと共有されます。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[actnow.dev/dicta](https://actnow.dev/dicta)"
          },
          {
            "項目": "Mac版ダウンロード",
            "リンク": "[Dictaのダウンロード（無料のActNowアカウントが必要）](https://actnow.dev/download/dicta)"
          },
          {
            "項目": "リリースノート",
            "リンク": "[ActNowの変更履歴](https://actnow.dev/changelog)"
          },
          {
            "項目": "iPhone連携アプリ",
            "リンク": "[App StoreのDicta Recorder](https://apps.apple.com/app/id6833270634)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[ActNowのプライバシーポリシー](https://actnow.dev/legal/privacy)"
          },
          {
            "項目": "iPhoneアプリのポリシー",
            "リンク": "[Dicta Recorderのプライバシーポリシー](https://actnow.dev/legal/dicta-recorder)"
          },
          {
            "項目": "利用規約",
            "リンク": "[ActNowの利用規約](https://actnow.dev/legal/terms)"
          }
        ],
        "note": "2027年1月1日に確認した時点で、買い切りライセンスは2台用が8.99ドル、3台用が11.99ドルで、アップデート込みです。各Macに15日間の無料試用があります。iPhone向けのDicta RecorderはApp Storeで無料で、iOS 17以降が必要です。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Dicta"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Dicta": "0.1.1（安定版）"
          },
          {
            "項目": "公開日",
            "Dicta": "2026年12月21日"
          },
          {
            "項目": "ライセンス",
            "Dicta": "独自ライセンス、クローズドソース"
          },
          {
            "項目": "対応環境",
            "Dicta": "macOS 15以降、Apple Silicon専用"
          },
          {
            "項目": "メモリ",
            "Dicta": "16 GB推奨、軽量モデルなら8 GB"
          },
          {
            "項目": "処理",
            "Dicta": "開発元によると端末上のモデル"
          },
          {
            "項目": "価格",
            "Dicta": "買い切り、15日間の試用"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-dicta",
        "title": "Dictaでできること",
        "content": [
          "**Dictaは会議の録音、ファイルやリンクの文字起こし、iPhoneからの録音の受け取りができます。** ZoomやTeams、Slack、Discord、Webex、FaceTimeなどの通話アプリがマイクを使い始めてから約2秒後に録音を始め、開発元によるとユーザーに通知します。ChromeのGoogle Meetなどブラウザ通話では、先に確認が出ます。",
          "各文字起こしには、話者ラベルと、要点・決定事項・タスクを含む要約を付けられます。テンプレートは、会議ノート、1on1、インタビュー、講義、ポッドキャストの番組ノート、営業通話に対応します。チャットは1件の文字起こしを対象にし、Askはライブラリ全体を引用付きで検索します。",
          "そのほか、Mac音声のライブ字幕と翻訳、停止タイマー、一括・監視フォルダの文字起こし、SRT・VTT・Markdown・CSV・JSON・テキスト・PDFへの書き出しがあります。Agentsを使うと、Claude、Codex、Cursorなどのプログラムが同じMac上でMCP経由で文字起こしを読めます。"
        ]
      },
      "details": {
        "id": "models-and-limits",
        "title": "モデルと限界",
        "content": [
          "**開発元によると、Dictaは言語ごとに文字起こしモデルを選びます。標準は7言語、高速は約30言語、多言語（Whisper）は99言語です。** PromptQuorumは精度、速度、要約の品質をテストしていません。"
        ],
        "columns": [
          "項目",
          "開発元の説明",
          "備考"
        ],
        "rows": [
          {
            "項目": "標準の文字起こし",
            "開発元の説明": "中国語、英語、日本語、韓国語、ドイツ語、フランス語、スペイン語",
            "備考": "話者ラベル付き"
          },
          {
            "項目": "高速の文字起こし",
            "開発元の説明": "約30言語と中国語の方言",
            "備考": "Dictaがモデルを選択"
          },
          {
            "項目": "多言語（Whisper）",
            "開発元の説明": "99言語",
            "備考": "カスタム語彙は非対応"
          },
          {
            "項目": "ディスク容量",
            "開発元の説明": "推奨モデルで約8 GB、軽量モデルで5.6 GB",
            "備考": "他のActNowアプリと共有"
          },
          {
            "項目": "メモリ",
            "開発元の説明": "16 GB推奨",
            "備考": "軽量モデルなら8 GBで動作"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシー・録音・限界",
        "content": [
          "**開発元によると、文字起こしと要約はMac上にとどまりますが、モデル、リンク、更新、ライセンス確認のためにアプリはインターネットを使います。** PromptQuorumは通信内容を調べていません。"
        ],
        "items": [
          "プライバシーポリシーによると、選んだサービスにデータを送る機能を使わない限り、アプリはデータをコンピューター上に保存し、利用統計の収集やクラッシュレポートの自動送信は行いません。Dictaは無料試用とライセンスのためにコンピューターの識別子をactnow.devに送ります。",
          "ポリシーによると、ライセンス確認ではコード、アプリのバージョン、Mac名、モデル識別子、macOSのバージョン、ハッシュ化したハードウェアIDが約週1回actnow.devに送られます。無料試用については、アプリのバージョン、ハッシュ化したMacの識別子、ハッシュ化したIPアドレス、開始日時と最後の確認日時、国とネットワークがポリシーに挙げられています。",
          "更新の確認は約1日1回です。モデルとツールはHugging FaceとGitHub、またはそのミラーからダウンロードされます。",
          "Agentsを有効にすると、開発元によればエージェントが読んだ内容はそのエージェントのAIプロバイダーに送られ、Dicta自身は何も送りません。",
          "iPhone向けのDicta Recorderは、そのポリシーによるとデータを収集しません。ペアリングした録音は暗号化され、ローカルネットワーク経由でMacに送られ、インターネット上のサーバーは通りません。",
          "開発元によると、Dictaは選んだアプリの音声とマイクをボットなしで録音します。確認したページには、他の参加者に通知されるかどうかの記載がありません。",
          "他の人を録音するには、その人の同意が必要です。録音の前に参加者へ伝えてください。これは法的助言ではありません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Dictaと代替ツールの比較",
        "content": [
          "次の会議ノートツールもディレクトリに掲載しています。"
        ],
        "columns": [
          "ツール",
          "選ぶ場面",
          "価格"
        ],
        "rows": [
          {
            "ツール": "Dicta (ActNow)",
            "選ぶ場面": "会議の自動開始に対応した買い切りのMacアプリが欲しい",
            "価格": "買い切りライセンス"
          },
          {
            "ツール": "[MacParakeet](/ja/power-local-llm/macparakeet-review)",
            "選ぶ場面": "音声入力と会議向けの無料オープンソースMacアプリが欲しい",
            "価格": "無料"
          },
          {
            "ツール": "[Meetily](/ja/power-local-llm/meetily-review)",
            "選ぶ場面": "Mac・Windows・Linuxで使えるオープンソースの会議ノートが欲しい",
            "価格": "無料版、有料Proあり"
          },
          {
            "ツール": "[Wafflenote](/ja/power-local-llm/wafflenote-review)",
            "選ぶ場面": "WindowsとMacで使える無料プラン付きの会議ノートが欲しい",
            "価格": "無料プラン、有料Proあり"
          }
        ]
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "開発者から",
        "content": [
          "ActNowのYork氏が2026年12月29日にこのメモを送ってくれました。開発者本人の言葉であり、PromptQuorumによる独立した評価ではありません。2027年1月1日には、York氏から現在の価格が届きました。",
          "“Dictaは、通話にボットを招かずに会議の文字記録を残したい人のためのアプリです。文字起こし、話者の区別、要約の作成を、Mac上で動作するモデルで行います。15日間お試しいただき、その後は買い切りで購入できます。サブスクリプションはありません。”"
        ],
        "note": "— York氏（ActNow）、Dicta開発者"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Dictaは無料ですか？",
            "a": "いいえ。開発元によると、Macごとに15日間の無料試用があり、その後は買い切りのライセンスコードが必要です。アップデートは含まれます。現在の価格は「Dictaの入手」の節にあります。"
          },
          {
            "q": "DictaはIntel MacやWindowsで動きますか？",
            "a": "いいえ。macOS 15以降とApple Silicon搭載Macが必要です。確認したページにWindows、Linux、Intel向けのバージョンの記載はありません。"
          },
          {
            "q": "Dictaはオフラインで使えますか？",
            "a": "開発元によると、モデルをダウンロードした後は使えます。インターネットが必要なのは貼り付けたリンクだけです。ライセンスは約週1回actnow.devで確認されます。"
          },
          {
            "q": "通話にボットは参加しますか？",
            "a": "開発元によると、通話にボットは参加しません。DictaはMac上で選んだ通話アプリの音声とマイクを取り込みます。"
          },
          {
            "q": "会議を録音するのに同意は必要ですか？",
            "a": "他の人を録音するには、その人の同意が必要です。録音の前に参加者へ伝えてください。Dictaが参加者に通知するかどうかは、確認したページに記載がありません。これは法的助言ではありません。"
          },
          {
            "q": "Dictaは何語を文字起こしできますか？",
            "a": "日本語は、開発元が標準の文字起こしの対象として挙げる7言語（中国語、英語、日本語、韓国語、ドイツ語、フランス語、スペイン語）に含まれます。高速は約30言語、Whisperによる多言語は99言語です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Dictaは、開発元によるとMac上で動くモデルで会議ノート、文字起こし、要約を作りたく、有料のクローズドソースアプリで構わないApple Silicon搭載Macユーザー向けです。",
          "留意点は次のとおりです。変更履歴には、ベータ版に続く最初の安定版が2026年12月16日と記載されています。公開されたソースコードは見つかりませんでした。プライバシーに関する説明は開発元によるもので、検証していません。ダウンロードにはアカウントが必要です。ページには会社の住所も国も記載がありません。Intel Macでは動きません。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Dictaの製品ページ](https://actnow.dev/dicta) — 機能、モデル、要件、価格。",
          "[変更履歴](https://actnow.dev/changelog) — バージョン0.1.1と公開日。",
          "[プライバシーポリシー](https://actnow.dev/legal/privacy) — データの扱いとネットワーク利用。",
          "[App StoreのDicta Recorder](https://apps.apple.com/app/id6833270634) — iPhoneアプリの価格と動作要件。",
          "[Dicta Recorderのプライバシーポリシー](https://actnow.dev/legal/dicta-recorder) — iPhoneアプリとペアリング。",
          "[利用規約](https://actnow.dev/legal/terms) — ライセンス条件。",
          "[ダウンロードページ](https://actnow.dev/download/dicta) — アカウントの要件。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルLLMの音声・オーディオ比較](/ja/power-local-llm/local-llm-voice-audio-compared) — 音声ツールを並べて比較。",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/dicta-actnow-review-hero-zh.webp",
    "title": "Dicta (ActNow) 评测：用设备端模型做会议纪要的 Mac 应用",
    "seoTitle": "Dicta (ActNow) 评测：Mac 本地生成会议纪要",
    "intro": "Dicta 是 ActNow 推出的付费 Mac 应用，可录制会议，转写录音、文件和粘贴的链接，区分说话人并生成摘要。据开发者称，所有模型都在 Mac 上运行。本评测涵盖功能、隐私限制、录音同意和替代方案。",
    "metaDescription": "ActNow 的 Dicta 是付费 Mac 应用，据开发者称，它用在 Mac 上运行的模型录制会议，并生成转写和摘要。已核对其官网公开资料。",
    "twitterDescription": "Dicta (ActNow) 评测：据开发者称用设备端模型做会议纪要的付费 Mac 应用。已核对来源，未实测。",
    "audience": "使用 Apple 芯片 Mac、希望在自己的 Mac 上生成会议纪要、转写和摘要，并想知道开发者称哪些内容仍会联网的用户。",
    "readTime": "阅读约7分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "dicta actnow review",
    "targetKeywords": [
      "dicta actnow 评测",
      "mac 会议纪要 应用 本地",
      "离线 会议转写 mac",
      "dicta mac 应用",
      "设备端 会议摘要 mac"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Dicta 是 ActNow 推出的付费闭源 Mac 应用，可录制会议、转写音频、视频和链接，并用据开发者称在 Mac 上运行的模型生成摘要。** 需要 macOS 15 和 Apple 芯片。本评测基于开发者的网站、更新日志和政策，没有实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Dicta 会把我的会议发送到云端吗？",
        "answer": "据开发者称不会：转写、说话人识别、摘要、聊天和翻译都在 Mac 上运行。联网用于下载模型、获取粘贴的链接、检查更新以及验证试用或授权码。如果启用 Agents，智能体读取的内容会发送给该智能体的 AI 提供方。",
        "bullets": [
          "据开发者称，一次性授权，每台 Mac 有 15 天免费试用。",
          "需要 macOS 15 或更高版本以及 Apple 芯片 Mac。",
          "0.1.1 版发布于 2026年12月21日。"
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
        "label": "获取 Dicta",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-dicta"
      },
      {
        "label": "模型与限制",
        "anchor": "models-and-limits"
      },
      {
        "label": "隐私、录音与限制",
        "anchor": "privacy"
      },
      {
        "label": "同类工具",
        "anchor": "vs-alternatives"
      },
      {
        "label": "开发者的话",
        "anchor": "from-the-maker"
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
            "text": "Dicta 是 ActNow 推出的付费 Mac 应用，据开发者称用在 Mac 上运行的模型录制并转写会议、生成摘要。"
          },
          {
            "type": "plain-terms",
            "text": "当 Zoom 或 Teams 等通话应用开始使用麦克风时，Dicta 会稍作延迟后录下通话音频和你的麦克风，然后显示带说话人的转写和摘要；据开发者称，没有机器人加入通话。"
          }
        ],
        "items": [
          "录制会议，转写录音、文件和粘贴的链接，带说话人标签和摘要模板。",
          "据开发者称，模型通过 MLX 在 Mac 上运行；多语言转写提到的是 Whisper。",
          "另有聊天、覆盖整个资料库的 Ask 搜索、翻译，以及导出为 SRT、VTT、Markdown、CSV、JSON、文本和 PDF。",
          "闭源；2 台或 3 台 Mac 的一次性授权，每台 Mac 有 15 天免费试用。",
          "已核对的最新稳定版本：0.1.1，发布于 2026年12月21日；更新日志还列出 2026年12月24日的测试版 0.1.2-beta.1。",
          "需要 macOS 15 或更高版本和 Apple 芯片；推荐 16 GB 内存。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Dicta",
        "content": [
          "**用免费的 ActNow 账号登录后，从开发者网站下载 Dicta。** 据开发者所述，模型只下载一次（推荐模型约 8 GB），并与 ActNow 的其他应用共享。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "网站",
            "链接": "[actnow.dev/dicta](https://actnow.dev/dicta)"
          },
          {
            "项目": "Mac 下载",
            "链接": "[Dicta 下载（需免费 ActNow 账号）](https://actnow.dev/download/dicta)"
          },
          {
            "项目": "发布说明",
            "链接": "[ActNow 更新日志](https://actnow.dev/changelog)"
          },
          {
            "项目": "iPhone 配套应用",
            "链接": "[App Store 上的 Dicta Recorder](https://apps.apple.com/app/id6833270634)"
          },
          {
            "项目": "隐私政策",
            "链接": "[ActNow 隐私政策](https://actnow.dev/legal/privacy)"
          },
          {
            "项目": "iPhone 应用政策",
            "链接": "[Dicta Recorder 隐私政策](https://actnow.dev/legal/dicta-recorder)"
          },
          {
            "项目": "服务条款",
            "链接": "[ActNow 服务条款](https://actnow.dev/legal/terms)"
          }
        ],
        "note": "截至 2027年1月1日查阅时，一次性授权价格为 2 台 Mac $8.99、3 台 Mac $11.99，含更新。每台 Mac 有 15 天免费试用。iPhone 版 Dicta Recorder 可在 App Store 免费获取，需要 iOS 17 或更高版本。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "属性",
          "Dicta"
        ],
        "rows": [
          {
            "属性": "版本",
            "Dicta": "0.1.1（稳定版）"
          },
          {
            "属性": "发布日期",
            "Dicta": "2026年12月21日"
          },
          {
            "属性": "许可证",
            "Dicta": "专有，闭源"
          },
          {
            "属性": "平台",
            "Dicta": "macOS 15+，仅限 Apple 芯片"
          },
          {
            "属性": "内存",
            "Dicta": "推荐 16 GB；轻量模型 8 GB"
          },
          {
            "属性": "处理方式",
            "Dicta": "设备端模型（据开发者称）"
          },
          {
            "属性": "价格",
            "Dicta": "一次性授权，15 天试用"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-dicta",
        "title": "Dicta 能做什么",
        "content": [
          "**Dicta 可以录制会议、转写文件和链接，并接收来自 iPhone 的录音。** 当 Zoom、Teams、Slack、Discord、Webex 或 FaceTime 等通话应用开始使用麦克风约两秒后，它开始录音，据开发者称会通知用户。浏览器通话（如 Chrome 中的 Google Meet）会先询问。",
          "每份转写都可以加说话人标签，并生成包含要点、决定和待办事项的摘要。模板涵盖会议纪要、一对一、访谈、讲座、播客节目笔记和销售通话。聊天针对单份转写，Ask 则在整个资料库中搜索并给出引用。",
          "其他功能包括 Mac 音频的实时字幕和翻译、停止计时器、批量和监视文件夹转写，以及导出为 SRT、VTT、Markdown、CSV、JSON、文本和 PDF。启用 Agents 后，Claude、Codex、Cursor 等程序可在同一台 Mac 上通过 MCP 读取转写。"
        ]
      },
      "details": {
        "id": "models-and-limits",
        "title": "模型与限制",
        "content": [
          "**据开发者称，Dicta 按语言选择转写模型：标准支持 7 种语言，快速约 30 种，多语言（Whisper）99 种。** PromptQuorum 没有测试准确度、速度或摘要质量。"
        ],
        "columns": [
          "项目",
          "开发者的说法",
          "备注"
        ],
        "rows": [
          {
            "项目": "标准转写",
            "开发者的说法": "中文、英语、日语、韩语、德语、法语、西班牙语",
            "备注": "带说话人标签"
          },
          {
            "项目": "快速转写",
            "开发者的说法": "约 30 种语言和中文方言",
            "备注": "由 Dicta 选择模型"
          },
          {
            "项目": "多语言（Whisper）",
            "开发者的说法": "99 种语言",
            "备注": "不支持自定义词汇"
          },
          {
            "项目": "磁盘空间",
            "开发者的说法": "推荐模型约 8 GB，轻量模型 5.6 GB",
            "备注": "与其他 ActNow 应用共享"
          },
          {
            "项目": "内存",
            "开发者的说法": "推荐 16 GB",
            "备注": "轻量模型 8 GB 可用"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私、录音与限制",
        "content": [
          "**据开发者称，转写和摘要保留在 Mac 上，但应用仍会为模型、链接、更新和授权检查联网。** PromptQuorum 没有检查网络流量。"
        ],
        "items": [
          "隐私政策称，除非你使用把数据发送到所选服务的功能，这些应用把数据保存在你的电脑上，不收集使用统计，也不会自行发送崩溃报告；Dicta 会为免费试用和授权向 actnow.dev 发送电脑标识。",
          "据政策所述，授权检查约每周一次，会把授权码、应用版本、Mac 名称、型号标识、macOS 版本和经哈希处理的硬件 ID 发送到 actnow.dev；对于免费试用，政策列出应用版本、经哈希处理的 Mac 标识、经哈希处理的 IP 地址、开始时间和最近一次检查时间，以及国家和网络。",
          "更新检查约每天一次。模型和工具从 Hugging Face 和 GitHub 或其镜像下载。",
          "如果启用 Agents，开发者称智能体读取的内容会发送给该智能体的 AI 提供方，Dicta 自身不发送任何内容。",
          "据其政策，iPhone 版 Dicta Recorder 不收集数据；配对后的录音经加密通过本地网络发送到 Mac，不经过互联网服务器。",
          "据开发者称，Dicta 无需机器人即可录制所选应用的音频和你的麦克风。已查阅的页面没有说明其他参会者是否会收到通知。",
          "录制他人需要征得其同意，请在录音前告知参会者。这不是法律意见。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Dicta 与同类工具对比",
        "content": [
          "以下会议纪要工具也收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Dicta (ActNow)",
            "适合场景": "想要一次性付费、可自动开始录制会议的 Mac 应用",
            "价格": "一次性授权"
          },
          {
            "工具": "[MacParakeet](/zh/power-local-llm/macparakeet-review)",
            "适合场景": "想要免费开源、可听写和录会议的 Mac 应用",
            "价格": "免费"
          },
          {
            "工具": "[Meetily](/zh/power-local-llm/meetily-review)",
            "适合场景": "想在 Mac、Windows 或 Linux 上用开源会议纪要",
            "价格": "免费版；付费 Pro"
          },
          {
            "工具": "[Wafflenote](/zh/power-local-llm/wafflenote-review)",
            "适合场景": "想在 Windows 和 Mac 上用带免费方案的会议纪要",
            "价格": "免费方案；付费 Pro"
          }
        ]
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "开发者的话",
        "content": [
          "ActNow 的 York 于 2026 年 12 月 29 日发来这段说明。以下是开发者本人的话，并非 PromptQuorum 的独立评价。2027 年 1 月 1 日，York 又发来了当前价格。",
          "“Dicta 适合想要留下会议文字记录、又不想邀请机器人加入通话的人。它用在 Mac 上运行的模型完成转写、区分说话人并生成摘要。你可以先试用 15 天，之后一次性买断，没有订阅。”"
        ],
        "note": "— York（ActNow），Dicta 开发者"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Dicta 免费吗？",
            "a": "不免费。据开发者称，每台 Mac 有 15 天免费试用，之后需要一次性授权码，含更新。当前价格见“获取 Dicta”一节。"
          },
          {
            "q": "Dicta 能在 Intel Mac 或 Windows 上运行吗？",
            "a": "不能。它需要 macOS 15 或更高版本和 Apple 芯片 Mac。已查阅的页面没有列出 Windows、Linux 或 Intel 版本。"
          },
          {
            "q": "Dicta 可以离线使用吗？",
            "a": "据开发者称，下载模型后可以；只有粘贴的链接需要联网。授权约每周与 actnow.dev 核对一次。"
          },
          {
            "q": "会有机器人加入我的通话吗？",
            "a": "据开发者称，没有机器人加入通话：Dicta 在 Mac 上捕获所选通话应用的音频和你的麦克风。"
          },
          {
            "q": "录制会议需要征得同意吗？",
            "a": "录制他人需要征得其同意，请在录音前告知参会者。已查阅的页面没有说明 Dicta 是否会通知他们。这不是法律意见。"
          },
          {
            "q": "Dicta 支持转写哪些语言？",
            "a": "开发者列出标准转写支持中文、英语、日语、韩语、德语、法语和西班牙语，快速转写约 30 种语言，使用 Whisper 的多语言转写为 99 种。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Dicta 适合使用 Apple 芯片 Mac、希望用据开发者称在 Mac 上运行的模型生成会议纪要、转写和摘要，并能接受付费闭源应用的用户。",
          "保留意见：更新日志列出了多个测试版，首个稳定版发布于 2026年12月16日；未找到公开源代码；隐私说明来自开发者且未经测试；下载需要账号；页面没有给出公司地址或国家。它不能在 Intel Mac 上运行。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Dicta 产品页](https://actnow.dev/dicta) — 功能、模型、要求和价格。",
          "[更新日志](https://actnow.dev/changelog) — 0.1.1 版本和发布日期。",
          "[隐私政策](https://actnow.dev/legal/privacy) — 数据处理和网络使用。",
          "[App Store 上的 Dicta Recorder](https://apps.apple.com/app/id6833270634) — iPhone 应用的价格和系统要求。",
          "[Dicta Recorder 隐私政策](https://actnow.dev/legal/dicta-recorder) — iPhone 应用和配对。",
          "[服务条款](https://actnow.dev/legal/terms) — 授权条款。",
          "[下载页面](https://actnow.dev/download/dicta) — 账号要求。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地 LLM 语音与音频工具对比](/zh/power-local-llm/local-llm-voice-audio-compared) — 语音工具并排比较。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/dicta-actnow-review-hero-pt.webp",
    "title": "Análise do Dicta (ActNow): notas de reuniões no Mac com modelos no dispositivo",
    "seoTitle": "Análise do Dicta (ActNow): notas de reuniões no Mac",
    "intro": "O Dicta é um app pago para Mac da ActNow que grava reuniões, transcreve gravações, arquivos e links colados, identifica quem fala e escreve resumos. Segundo o desenvolvedor, todos os modelos rodam no Mac. A análise cobre recursos, limites de privacidade, consentimento para gravar e alternativas.",
    "metaDescription": "O Dicta, da ActNow, é um app pago para Mac que grava reuniões e gera transcrições e resumos com modelos que, segundo o desenvolvedor, rodam no Mac.",
    "twitterDescription": "Análise do Dicta (ActNow): app pago para Mac de notas de reuniões com modelos no dispositivo, segundo o desenvolvedor. Fontes conferidas, sem teste prático.",
    "audience": "Usuários de Mac com chip Apple silicon que querem notas, transcrições e resumos de reuniões feitos no próprio Mac e saber o que, segundo o desenvolvedor, ainda vai para a internet.",
    "readTime": "7 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "dicta actnow review",
    "targetKeywords": [
      "análise dicta actnow",
      "app notas de reunião mac local",
      "transcrição de reunião offline mac",
      "dicta app mac",
      "resumo de reunião no dispositivo mac"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Dicta é um app pago e de código fechado para Mac, da ActNow, que grava reuniões, transcreve áudio, vídeo e links e escreve resumos com modelos que, segundo o desenvolvedor, rodam no Mac.** Exige macOS 15 e Apple silicon. A análise se baseia no site, no changelog e nas políticas do desenvolvedor, não em teste prático.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Dicta envia minhas reuniões para a nuvem?",
        "answer": "Segundo o desenvolvedor, não: transcrição, detecção de falantes, resumos, chat e tradução rodam no Mac. A internet serve para baixar modelos, buscar links colados, verificar atualizações e conferir códigos de teste ou de licença. Se você ativar o Agents, o que um agente lê vai para o provedor de IA desse agente.",
        "bullets": [
          "Licença paga uma única vez, com 15 dias de teste por Mac, segundo o desenvolvedor.",
          "Exige macOS 15 ou posterior e um Mac com Apple silicon.",
          "A versão 0.1.1 foi lançada em 21 de dezembro de 2026."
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
        "label": "Obter o Dicta",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-dicta"
      },
      {
        "label": "Modelos e limites",
        "anchor": "models-and-limits"
      },
      {
        "label": "Privacidade, gravação e limites",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Do desenvolvedor",
        "anchor": "from-the-maker"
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
            "text": "O Dicta é um app pago para Mac da ActNow que grava e transcreve reuniões e escreve resumos com modelos que, segundo o desenvolvedor, rodam no Mac."
          },
          {
            "type": "plain-terms",
            "text": "Quando um app de chamadas como Zoom ou Teams começa a usar o microfone, o Dicta grava, após um breve atraso, o áudio da chamada e o seu microfone e depois mostra uma transcrição com falantes e um resumo; segundo o desenvolvedor, nenhum bot entra na chamada."
          }
        ],
        "items": [
          "Grava reuniões e transcreve gravações, arquivos e links colados, com rótulos de falantes e modelos de resumo.",
          "Os modelos rodam no Mac com MLX, segundo o desenvolvedor; para a transcrição multilíngue ele cita o Whisper.",
          "Também oferece chat, uma busca Ask em toda a biblioteca, tradução e exportação para SRT, VTT, Markdown, CSV, JSON, texto e PDF.",
          "Código fechado; licença paga uma vez para 2 ou 3 Macs, com 15 dias de teste por Mac.",
          "Última versão estável lida: 0.1.1, lançada em 21 de dezembro de 2026; o changelog também lista o beta 0.1.2-beta.1 de 24 de dezembro de 2026.",
          "Exige macOS 15 ou posterior e Apple silicon; são recomendados 16 GB de RAM."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Dicta",
        "content": [
          "**Baixe o Dicta no site do desenvolvedor depois de entrar com uma conta ActNow gratuita.** Segundo o desenvolvedor, os modelos são baixados uma vez (cerca de 8 GB os recomendados) e compartilhados com os outros apps da ActNow."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[actnow.dev/dicta](https://actnow.dev/dicta)"
          },
          {
            "Item": "Download para Mac",
            "Link": "[Download do Dicta (conta ActNow gratuita)](https://actnow.dev/download/dicta)"
          },
          {
            "Item": "Notas de versão",
            "Link": "[Changelog da ActNow](https://actnow.dev/changelog)"
          },
          {
            "Item": "Companheiro para iPhone",
            "Link": "[Dicta Recorder na App Store](https://apps.apple.com/app/id6833270634)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade da ActNow](https://actnow.dev/legal/privacy)"
          },
          {
            "Item": "Política do app para iPhone",
            "Link": "[Política de privacidade do Dicta Recorder](https://actnow.dev/legal/dicta-recorder)"
          },
          {
            "Item": "Termos",
            "Link": "[Termos de serviço da ActNow](https://actnow.dev/legal/terms)"
          }
        ],
        "note": "Conforme lido em 1º de janeiro de 2027, a licença de pagamento único custa US$ 8,99 para 2 Macs ou US$ 11,99 para 3 Macs, com atualizações incluídas. Cada Mac tem 15 dias de teste. O Dicta Recorder para iPhone é gratuito na App Store e exige iOS 17 ou posterior. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Dicta"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Dicta": "0.1.1 (estável)"
          },
          {
            "Atributo": "Lançamento",
            "Dicta": "21 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Dicta": "Proprietária, código fechado"
          },
          {
            "Atributo": "Plataforma",
            "Dicta": "macOS 15+, somente Apple silicon"
          },
          {
            "Atributo": "Memória",
            "Dicta": "16 GB recomendados; 8 GB com modelos leves"
          },
          {
            "Atributo": "Processamento",
            "Dicta": "Modelos no dispositivo, segundo o desenvolvedor"
          },
          {
            "Atributo": "Preço",
            "Dicta": "Licença única, 15 dias de teste"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-dicta",
        "title": "O que o Dicta faz",
        "content": [
          "**O Dicta grava reuniões, transcreve arquivos e links e recebe gravações de um iPhone.** Ele começa a gravar cerca de dois segundos depois que um app de chamadas como Zoom, Teams, Slack, Discord, Webex ou FaceTime passa a usar o microfone e, segundo o desenvolvedor, avisa o usuário. Chamadas no navegador, como o Google Meet no Chrome, perguntam antes.",
          "Cada transcrição pode receber rótulos de falantes e um resumo com pontos principais, decisões e tarefas. Há modelos para notas de reunião, conversas individuais, entrevistas, aulas, notas de episódio de podcast e ligações de vendas. Um chat trabalha sobre uma transcrição, e o Ask busca em toda a biblioteca com citações.",
          "Outros recursos incluem legendas ao vivo e tradução do áudio do Mac, temporizador de parada, transcrição em lote e de pastas monitoradas, e exportação para SRT, VTT, Markdown, CSV, JSON, texto e PDF. Com o Agents, programas como Claude, Codex e Cursor podem ler transcrições via MCP no mesmo Mac."
        ]
      },
      "details": {
        "id": "models-and-limits",
        "title": "Modelos e limites",
        "content": [
          "**Segundo o desenvolvedor, o Dicta escolhe um modelo de transcrição por idioma: Padrão para sete idiomas, Rápida para cerca de 30 e multilíngue (Whisper) para 99.** O PromptQuorum não testou a precisão, a velocidade nem a qualidade dos resumos."
        ],
        "columns": [
          "Item",
          "Segundo o desenvolvedor",
          "Nota"
        ],
        "rows": [
          {
            "Item": "Transcrição padrão",
            "Segundo o desenvolvedor": "Chinês, inglês, japonês, coreano, alemão, francês, espanhol",
            "Nota": "Com rótulos de falantes"
          },
          {
            "Item": "Transcrição rápida",
            "Segundo o desenvolvedor": "Cerca de 30 idiomas e dialetos chineses",
            "Nota": "O Dicta escolhe o modelo"
          },
          {
            "Item": "Multilíngue (Whisper)",
            "Segundo o desenvolvedor": "99 idiomas",
            "Nota": "Sem vocabulário próprio"
          },
          {
            "Item": "Espaço em disco",
            "Segundo o desenvolvedor": "Cerca de 8 GB recomendados, 5.6 GB leves",
            "Nota": "Compartilhado com outros apps da ActNow"
          },
          {
            "Item": "Memória",
            "Segundo o desenvolvedor": "16 GB recomendados",
            "Nota": "8 GB servem com modelos leves"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade, gravação e limites",
        "content": [
          "**Segundo o desenvolvedor, a transcrição e os resumos ficam no Mac, mas o app usa a internet para modelos, links, atualizações e verificações de licença.** O PromptQuorum não inspecionou o tráfego de rede."
        ],
        "items": [
          "A política de privacidade diz que os apps guardam os dados no seu computador, a menos que você use um recurso que os envie a um serviço escolhido por você, e não coletam estatísticas de uso nem enviam relatórios de falhas por conta própria; o Dicta envia à actnow.dev um identificador do computador para o teste gratuito e a licença.",
          "Segundo a política, as verificações de licença enviam, cerca de uma vez por semana, o código, a versão do app, o nome do Mac, o identificador do modelo, a versão do macOS e um ID de hardware com hash para actnow.dev; para os testes gratuitos, a política lista a versão do app, um ID do Mac com hash, um endereço IP com hash, as datas de início e da última verificação, e o país e a rede.",
          "As verificações de atualização ocorrem cerca de uma vez por dia. Modelos e ferramentas são baixados do Hugging Face e do GitHub ou de seus espelhos.",
          "Se você ativar o Agents, o desenvolvedor diz que o que um agente lê vai para o provedor de IA desse agente e que o próprio Dicta não envia nada.",
          "O Dicta Recorder para iPhone não coleta dados, segundo sua política; as gravações pareadas vão para o Mac pela rede local, criptografadas, sem passar por um servidor na internet.",
          "Segundo o desenvolvedor, o Dicta grava o áudio do app escolhido e o seu microfone sem bot. As páginas lidas não dizem se os outros participantes são avisados.",
          "Gravar outras pessoas exige o consentimento delas; avise os participantes antes de gravar. Isto não é aconselhamento jurídico."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Dicta vs. alternativas",
        "content": [
          "Estas ferramentas de notas de reuniões também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Dicta (ActNow)",
            "Escolha quando": "Você quer um app de Mac pago uma vez, com início automático de reuniões",
            "Preço": "Licença única"
          },
          {
            "Ferramenta": "[MacParakeet](/pt/power-local-llm/macparakeet-review)",
            "Escolha quando": "Você quer um app de Mac gratuito e de código aberto para ditado e reuniões",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Meetily](/pt/power-local-llm/meetily-review)",
            "Escolha quando": "Você quer notas de reunião de código aberto no Mac, Windows ou Linux",
            "Preço": "Edição grátis; Pro pago"
          },
          {
            "Ferramenta": "[Wafflenote](/pt/power-local-llm/wafflenote-review)",
            "Escolha quando": "Você quer notas de reunião no Windows e no Mac com plano gratuito",
            "Preço": "Plano grátis; Pro pago"
          }
        ]
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "Do desenvolvedor",
        "content": [
          "York, da ActNow, enviou esta nota em 29 de dezembro de 2026. São as palavras do desenvolvedor, não uma avaliação independente do PromptQuorum. Em 1º de janeiro de 2027, York enviou os preços atuais.",
          "“O Dicta é para quem quer um registro escrito de uma reunião sem convidar um bot para a chamada. Ele transcreve, distingue os falantes e escreve o resumo com modelos que rodam no Mac. Você testa por 15 dias e depois compra uma única vez; não há assinatura.”"
        ],
        "note": "— York (ActNow), desenvolvedor do Dicta"
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Dicta é gratuito?",
            "a": "Não. Cada Mac tem 15 dias de teste e depois é preciso um código de licença pago uma vez, com atualizações incluídas, segundo o desenvolvedor. O preço atual está na seção “Obter o Dicta”."
          },
          {
            "q": "O Dicta funciona em Macs Intel ou no Windows?",
            "a": "Não. Exige macOS 15 ou posterior e um Mac com Apple silicon. As páginas lidas não listam versão para Windows, Linux ou Intel."
          },
          {
            "q": "O Dicta funciona offline?",
            "a": "Segundo o desenvolvedor, sim, depois de baixar os modelos; só os links colados precisam da internet. A licença é verificada com actnow.dev cerca de uma vez por semana."
          },
          {
            "q": "Um bot entra nas minhas chamadas?",
            "a": "Segundo o desenvolvedor, nenhum bot entra na chamada: o Dicta captura no Mac o áudio do app de chamadas escolhido e o seu microfone."
          },
          {
            "q": "Preciso de consentimento para gravar uma reunião?",
            "a": "Gravar outras pessoas exige o consentimento delas; avise os participantes antes de gravar. As páginas lidas não dizem se o Dicta os avisa. Isto não é aconselhamento jurídico."
          },
          {
            "q": "Quais idiomas o Dicta transcreve?",
            "a": "O desenvolvedor lista chinês, inglês, japonês, coreano, alemão, francês e espanhol para a transcrição padrão, cerca de 30 idiomas para a rápida e 99 para a multilíngue com Whisper."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Dicta serve para usuários de Mac com Apple silicon que querem notas, transcrições e resumos de reuniões com modelos que, segundo o desenvolvedor, rodam no Mac, e que aceitam um app pago e de código fechado.",
          "As ressalvas: o changelog lista versões beta antes de uma primeira versão estável em 16 de dezembro de 2026, não foi encontrado código-fonte público, as declarações de privacidade vêm do desenvolvedor e não foram testadas, o download exige uma conta e as páginas não informam endereço de empresa nem país. Não roda em Macs Intel."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página do produto Dicta](https://actnow.dev/dicta) — recursos, modelos, requisitos e preço.",
          "[Changelog](https://actnow.dev/changelog) — versão 0.1.1 e datas de lançamento.",
          "[Política de privacidade](https://actnow.dev/legal/privacy) — tratamento de dados e uso de rede.",
          "[Dicta Recorder na App Store](https://apps.apple.com/app/id6833270634) — preço e requisitos do app para iPhone.",
          "[Política de privacidade do Dicta Recorder](https://actnow.dev/legal/dicta-recorder) — app para iPhone e pareamento.",
          "[Termos de serviço](https://actnow.dev/legal/terms) — condições da licença.",
          "[Página de download](https://actnow.dev/download/dicta) — exigência de conta."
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
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/dicta-actnow-review-hero-ar.webp",
    "title": "مراجعة Dicta (ActNow): ملاحظات اجتماعات على ماك بنماذج على الجهاز",
    "seoTitle": "مراجعة Dicta (ActNow): ملاحظات اجتماعات على ماك",
    "intro": "Dicta تطبيق ماك مدفوع من ActNow يسجّل الاجتماعات وينسخ التسجيلات والملفات والروابط الملصقة ويميّز المتحدثين ويكتب الملخصات. بحسب المطوّر، تعمل جميع النماذج على جهاز ماك. تغطي المراجعة الميزات وحدود الخصوصية وموافقة التسجيل والبدائل.",
    "metaDescription": "Dicta من ActNow تطبيق ماك مدفوع يسجّل الاجتماعات وينتج نصوصًا وملخصات بنماذج تعمل على ماك بحسب المطوّر. المصادر مراجَعة.",
    "twitterDescription": "مراجعة Dicta (ActNow): تطبيق ماك مدفوع لملاحظات الاجتماعات بنماذج على الجهاز بحسب المطوّر. المصادر مراجَعة ودون اختبار عملي.",
    "audience": "مستخدمو ماك بشريحة Apple silicon الذين يريدون ملاحظات اجتماعات ونصوصًا وملخصات على جهازهم، ويريدون معرفة ما يذهب إلى الإنترنت بحسب المطوّر.",
    "readTime": "قراءة 7 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "dicta actnow review",
    "targetKeywords": [
      "مراجعة dicta actnow",
      "تطبيق ملاحظات اجتماعات ماك محلي",
      "تفريغ اجتماعات دون إنترنت ماك",
      "تطبيق dicta ماك",
      "ملخص اجتماعات على الجهاز ماك"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Dicta تطبيق ماك مدفوع ومغلق المصدر من ActNow، يسجّل الاجتماعات وينسخ الصوت والفيديو والروابط ويكتب ملخصات بنماذج تعمل، بحسب المطوّر، على ماك.** يحتاج إلى macOS 15 وApple silicon. تستند المراجعة إلى موقع المطوّر وسجل التغييرات وسياساته، لا إلى اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يرسل Dicta اجتماعاتي إلى السحابة؟",
        "answer": "بحسب المطوّر، لا: يعمل النسخ الكتابي والتعرّف على المتحدثين والملخصات والدردشة والترجمة على ماك. يُستخدم الإنترنت لتنزيل النماذج وجلب الروابط الملصقة والتحقق من التحديثات ومن رموز التجربة أو الترخيص. إذا فعّلت Agents فإن ما يقرؤه الوكيل يذهب إلى مزوّد الذكاء الاصطناعي الخاص بذلك الوكيل.",
        "bullets": [
          "ترخيص بدفعة واحدة مع تجربة مجانية 15 يومًا لكل جهاز ماك، بحسب المطوّر.",
          "يحتاج إلى macOS 15 أو أحدث وجهاز ماك بشريحة Apple silicon.",
          "صدر الإصدار 0.1.1 في 21 ديسمبر 2026."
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
        "label": "الحصول على Dicta",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما يفعله",
        "anchor": "what-is-dicta"
      },
      {
        "label": "النماذج والحدود",
        "anchor": "models-and-limits"
      },
      {
        "label": "الخصوصية والتسجيل والحدود",
        "anchor": "privacy"
      },
      {
        "label": "البدائل",
        "anchor": "vs-alternatives"
      },
      {
        "label": "من المطوّر",
        "anchor": "from-the-maker"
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
            "text": "Dicta تطبيق ماك مدفوع من ActNow يسجّل الاجتماعات وينسخها ويكتب الملخصات بنماذج تعمل، بحسب المطوّر، على ماك."
          },
          {
            "type": "plain-terms",
            "text": "عندما يبدأ تطبيق مكالمات مثل Zoom أو Teams باستخدام الميكروفون، يسجّل Dicta بعد تأخير قصير صوت المكالمة وميكروفونك، ثم يعرض نصًّا بأسماء المتحدثين وملخصًا؛ وبحسب المطوّر لا ينضم أي روبوت إلى المكالمة."
          }
        ],
        "items": [
          "يسجّل الاجتماعات وينسخ التسجيلات والملفات والروابط الملصقة، مع تسميات المتحدثين وقوالب الملخصات.",
          "تعمل النماذج على ماك عبر MLX بحسب المطوّر، ويذكر Whisper للنسخ متعدد اللغات.",
          "يوفّر أيضًا دردشة وبحث Ask في المكتبة كلها وترجمة وتصديرًا إلى SRT وVTT وMarkdown وCSV وJSON ونص وPDF.",
          "مغلق المصدر؛ ترخيص بدفعة واحدة لجهازي ماك أو ثلاثة، مع تجربة مجانية 15 يومًا لكل جهاز.",
          "أحدث إصدار مستقر قرأناه: 0.1.1، صدر في 21 ديسمبر 2026؛ ويسرد سجل التغييرات أيضًا الإصدار التجريبي 0.1.2-beta.1 بتاريخ 24 ديسمبر 2026.",
          "يحتاج إلى macOS 15 أو أحدث وApple silicon؛ يُوصى بذاكرة 16 GB."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Dicta",
        "content": [
          "**نزّل Dicta من موقع المطوّر بعد تسجيل الدخول بحساب ActNow مجاني.** بحسب المطوّر، تُنزَّل النماذج مرة واحدة (نحو 8 جيجابايت للنماذج الموصى بها) وتُشارَك مع تطبيقات ActNow الأخرى."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[actnow.dev/dicta](https://actnow.dev/dicta)"
          },
          {
            "البند": "تنزيل ماك",
            "الرابط": "[تنزيل Dicta (حساب ActNow مجاني)](https://actnow.dev/download/dicta)"
          },
          {
            "البند": "ملاحظات الإصدار",
            "الرابط": "[سجل تغييرات ActNow](https://actnow.dev/changelog)"
          },
          {
            "البند": "رفيق آيفون",
            "الرابط": "[Dicta Recorder على App Store](https://apps.apple.com/app/id6833270634)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[سياسة خصوصية ActNow](https://actnow.dev/legal/privacy)"
          },
          {
            "البند": "سياسة تطبيق آيفون",
            "الرابط": "[سياسة خصوصية Dicta Recorder](https://actnow.dev/legal/dicta-recorder)"
          },
          {
            "البند": "الشروط",
            "الرابط": "[شروط خدمة ActNow](https://actnow.dev/legal/terms)"
          }
        ],
        "note": "بحسب ما قرأناه في 1 يناير 2027، سعر الترخيص لمرة واحدة $8.99 لجهازي ماك أو $11.99 لثلاثة أجهزة، ويشمل التحديثات. لكل جهاز ماك تجربة مجانية 15 يومًا. Dicta Recorder لآيفون مجاني على App Store ويتطلب iOS 17 أو أحدث."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "الخاصية",
          "Dicta"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "Dicta": "0.1.1 (مستقر)"
          },
          {
            "الخاصية": "تاريخ الإصدار",
            "Dicta": "21 ديسمبر 2026"
          },
          {
            "الخاصية": "الترخيص",
            "Dicta": "مملوك، مغلق المصدر"
          },
          {
            "الخاصية": "المنصة",
            "Dicta": "macOS 15+، Apple silicon فقط"
          },
          {
            "الخاصية": "الذاكرة",
            "Dicta": "16 GB موصى بها؛ 8 GB مع نماذج أخف"
          },
          {
            "الخاصية": "المعالجة",
            "Dicta": "نماذج على الجهاز بحسب المطوّر"
          },
          {
            "الخاصية": "السعر",
            "Dicta": "ترخيص لمرة واحدة، تجربة 15 يومًا"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-dicta",
        "title": "ما يفعله Dicta",
        "content": [
          "**يسجّل Dicta الاجتماعات وينسخ الملفات والروابط ويستقبل التسجيلات من آيفون.** يبدأ التسجيل بعد نحو ثانيتين من بدء تطبيق مكالمات مثل Zoom أو Teams أو Slack أو Discord أو Webex أو FaceTime استخدام الميكروفون، وبحسب المطوّر ينبّه المستخدم. أما مكالمات المتصفح مثل Google Meet في Chrome فتطلب التأكيد أولًا.",
          "يمكن أن يحصل كل نص على تسميات للمتحدثين وملخص يتضمن النقاط الرئيسية والقرارات والمهام. تشمل القوالب ملاحظات الاجتماعات واللقاءات الفردية والمقابلات والمحاضرات وملاحظات حلقات البودكاست ومكالمات المبيعات. تعمل الدردشة على نص واحد، ويبحث Ask في المكتبة كلها مع اقتباسات.",
          "من الميزات الأخرى ترجمة وتسمية حية لصوت ماك ومؤقت إيقاف ونسخ دفعي ولمجلد مراقَب وتصدير إلى SRT وVTT وMarkdown وCSV وJSON ونص وPDF. ومع Agents يمكن لبرامج مثل Claude وCodex وCursor قراءة النصوص عبر MCP على الجهاز نفسه."
        ]
      },
      "details": {
        "id": "models-and-limits",
        "title": "النماذج والحدود",
        "content": [
          "**بحسب المطوّر، يختار Dicta نموذج النسخ لكل لغة: القياسي لسبع لغات، والسريع لنحو 30 لغة، ومتعدد اللغات (Whisper) لـ 99 لغة.** لم تختبر PromptQuorum الدقة ولا السرعة ولا جودة الملخصات."
        ],
        "columns": [
          "البند",
          "بحسب المطوّر",
          "ملاحظة"
        ],
        "rows": [
          {
            "البند": "النسخ القياسي",
            "بحسب المطوّر": "الصينية والإنجليزية واليابانية والكورية والألمانية والفرنسية والإسبانية",
            "ملاحظة": "مع تسميات المتحدثين"
          },
          {
            "البند": "النسخ السريع",
            "بحسب المطوّر": "نحو 30 لغة ولهجات صينية",
            "ملاحظة": "يختار Dicta النموذج"
          },
          {
            "البند": "متعدد اللغات (Whisper)",
            "بحسب المطوّر": "99 لغة",
            "ملاحظة": "لا مفردات مخصصة"
          },
          {
            "البند": "مساحة القرص",
            "بحسب المطوّر": "نحو 8 GB موصى بها، و5.6 GB للأخف",
            "ملاحظة": "مشتركة مع تطبيقات ActNow الأخرى"
          },
          {
            "البند": "الذاكرة",
            "بحسب المطوّر": "16 GB موصى بها",
            "ملاحظة": "8 GB تكفي مع النماذج الأخف"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والتسجيل والحدود",
        "content": [
          "**بحسب المطوّر، يبقى النسخ والملخصات على ماك، لكن التطبيق يستخدم الإنترنت للنماذج والروابط والتحديثات وفحوص الترخيص.** لم تفحص PromptQuorum حركة الشبكة."
        ],
        "items": [
          "تقول سياسة الخصوصية إن التطبيقات تحفظ البيانات على حاسوبك ما لم تستخدم ميزة ترسلها إلى خدمة تختارها، ولا تجمع إحصاءات استخدام ولا ترسل تقارير أعطال من تلقاء نفسها؛ ويرسل Dicta إلى actnow.dev معرّفًا للحاسوب من أجل التجربة المجانية والرخصة.",
          "بحسب السياسة، ترسل فحوص الترخيص نحو مرة أسبوعيًا الرمز وإصدار التطبيق واسم الجهاز ومعرّف الطراز وإصدار macOS ومعرّف عتاد مشفّرًا بالتجزئة إلى actnow.dev؛ وفي التجارب المجانية تذكر السياسة إصدار التطبيق ومعرّف الـ Mac المشفّر بالتجزئة وعنوان IP مشفّرًا بالتجزئة ووقتي البدء وآخر فحص والبلد والشبكة.",
          "تجري فحوص التحديث نحو مرة يوميًا. تُنزَّل النماذج والأدوات من Hugging Face وGitHub أو من مرايا لهما.",
          "إذا فعّلت Agents، يقول المطوّر إن ما يقرؤه الوكيل يذهب إلى مزوّد الذكاء الاصطناعي الخاص به، وإن Dicta نفسه لا يرسل شيئًا.",
          "بحسب سياسته، لا يجمع Dicta Recorder لآيفون أي بيانات؛ وتنتقل التسجيلات المقترنة إلى ماك عبر الشبكة المحلية مشفّرة، لا عبر خادم على الإنترنت.",
          "بحسب المطوّر، يسجّل Dicta صوت التطبيق الذي تختاره وميكروفونك دون روبوت. لا تذكر الصفحات التي قرأناها ما إذا كان المشاركون الآخرون يُنبَّهون.",
          "تسجيل الآخرين يحتاج إلى موافقتهم، فأخبر المشاركين قبل التسجيل. هذه ليست استشارة قانونية."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Dicta مقابل البدائل",
        "content": [
          "أدوات ملاحظات الاجتماعات هذه موجودة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Dicta (ActNow)",
            "اخترها عندما": "تريد تطبيق ماك بدفعة واحدة مع بدء تلقائي للاجتماعات",
            "السعر": "ترخيص لمرة واحدة"
          },
          {
            "الأداة": "[MacParakeet](/ar/power-local-llm/macparakeet-review)",
            "اخترها عندما": "تريد تطبيق ماك مجانيًا ومفتوح المصدر للإملاء والاجتماعات",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Meetily](/ar/power-local-llm/meetily-review)",
            "اخترها عندما": "تريد ملاحظات اجتماعات مفتوحة المصدر على ماك أو ويندوز أو لينكس",
            "السعر": "نسخة مجانية؛ Pro مدفوعة"
          },
          {
            "الأداة": "[Wafflenote](/ar/power-local-llm/wafflenote-review)",
            "اخترها عندما": "تريد ملاحظات اجتماعات على ويندوز وماك مع خطة مجانية",
            "السعر": "خطة مجانية؛ Pro مدفوعة"
          }
        ]
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "من المطوّر",
        "content": [
          "أرسل York من ActNow هذه الملاحظة في 29 ديسمبر 2026. وهي كلمات المطوّر نفسه، لا تقييم مستقل من PromptQuorum. وفي 1 يناير 2027 أرسل York الأسعار الحالية.",
          "“Dicta موجَّه لمن يريد سجلًا مكتوبًا للاجتماع دون دعوة روبوت إلى المكالمة. يفرّغ الصوت نصًّا، ويميّز بين المتحدثين، ويكتب الملخص بنماذج تعمل على جهاز Mac. تجرّبه 15 يومًا ثم تشتريه مرة واحدة؛ ولا يوجد اشتراك.”"
        ],
        "note": "— York (ActNow)، مطوّر Dicta"
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Dicta مجاني؟",
            "a": "لا. لكل جهاز ماك تجربة مجانية 15 يومًا، ثم يلزم رمز ترخيص بدفعة واحدة مع التحديثات، بحسب المطوّر. السعر الحالي في قسم «الحصول على Dicta»."
          },
          {
            "q": "هل يعمل Dicta على ماك بمعالج Intel أو على ويندوز؟",
            "a": "لا. يحتاج إلى macOS 15 أو أحدث وجهاز ماك بشريحة Apple silicon. لا تذكر الصفحات التي قرأناها إصدارًا لويندوز أو لينكس أو Intel."
          },
          {
            "q": "هل يعمل Dicta دون اتصال بالإنترنت؟",
            "a": "بحسب المطوّر، نعم بعد تنزيل النماذج؛ فقط الروابط الملصقة تحتاج إلى الإنترنت. يتحقق الترخيص من actnow.dev نحو مرة أسبوعيًا."
          },
          {
            "q": "هل ينضم روبوت إلى مكالماتي؟",
            "a": "بحسب المطوّر، لا ينضم أي روبوت إلى المكالمة: يلتقط Dicta على ماك صوت تطبيق المكالمات الذي تختاره وميكروفونك."
          },
          {
            "q": "هل أحتاج إلى موافقة لتسجيل اجتماع؟",
            "a": "تسجيل الآخرين يحتاج إلى موافقتهم؛ أخبر المشاركين قبل التسجيل. لا تذكر الصفحات التي قرأناها ما إذا كان Dicta ينبّههم. هذه ليست استشارة قانونية."
          },
          {
            "q": "ما اللغات التي ينسخها Dicta؟",
            "a": "يذكر المطوّر الصينية والإنجليزية واليابانية والكورية والألمانية والفرنسية والإسبانية للنسخ القياسي، ونحو 30 لغة للسريع، و99 لغة للنسخ متعدد اللغات عبر Whisper."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Dicta مستخدمي ماك بشريحة Apple silicon الذين يريدون ملاحظات اجتماعات ونصوصًا وملخصات بنماذج تعمل، بحسب المطوّر، على ماك، ويقبلون تطبيقًا مدفوعًا ومغلق المصدر.",
          "التحفظات: يسرد سجل التغييرات إصدارات تجريبية سبقت أول إصدار مستقر في 16 ديسمبر 2026، ولم نعثر على شيفرة مصدرية عامة، وتصريحات الخصوصية من المطوّر ولم تُختبر، والتنزيل يحتاج إلى حساب، ولا تذكر الصفحات عنوان شركة ولا بلدًا. ولا يعمل على أجهزة ماك بمعالج Intel."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[صفحة منتج Dicta](https://actnow.dev/dicta) — الميزات والنماذج والمتطلبات والسعر.",
          "[سجل التغييرات](https://actnow.dev/changelog) — الإصدار 0.1.1 وتواريخ الإصدار.",
          "[سياسة الخصوصية](https://actnow.dev/legal/privacy) — معالجة البيانات واستخدام الشبكة.",
          "[Dicta Recorder على App Store](https://apps.apple.com/app/id6833270634) — سعر تطبيق آيفون ومتطلباته.",
          "[سياسة خصوصية Dicta Recorder](https://actnow.dev/legal/dicta-recorder) — تطبيق آيفون والاقتران.",
          "[شروط الخدمة](https://actnow.dev/legal/terms) — شروط الترخيص.",
          "[صفحة التنزيل](https://actnow.dev/download/dicta) — اشتراط الحساب."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مقارنة نماذج LLM المحلية للصوت والكلام](/ar/power-local-llm/local-llm-voice-audio-compared) — أدوات الصوت جنبًا إلى جنب.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/dicta-actnow-review-hero-ko.webp",
    "title": "Dicta (ActNow) 리뷰: 기기 내 모델로 만드는 Mac 회의 노트",
    "seoTitle": "Dicta (ActNow) 리뷰: Mac에서 만드는 회의 노트",
    "intro": "Dicta는 ActNow의 유료 Mac 앱으로, 회의를 녹음하고 녹음·파일·붙여넣은 링크를 변환하며 화자를 구분하고 요약을 작성합니다. 개발사에 따르면 모든 모델이 Mac에서 실행됩니다. 이 리뷰는 기능, 개인정보 한계, 녹음 동의, 대안을 다룹니다.",
    "metaDescription": "ActNow의 Dicta는 개발사에 따르면 Mac에서 실행되는 모델로 회의 녹음, 전사, 요약을 만드는 유료 Mac 앱입니다. 출처를 확인했습니다.",
    "twitterDescription": "Dicta (ActNow) 리뷰: 개발사에 따르면 기기 내 모델로 회의 노트를 만드는 유료 Mac 앱. 출처 확인, 직접 테스트 아님.",
    "audience": "Apple Silicon Mac에서 회의 노트, 전사, 요약을 내 Mac에서 만들고 싶고, 개발사 설명으로 무엇이 여전히 온라인으로 나가는지 알고 싶은 사용자를 위한 리뷰입니다.",
    "readTime": "7분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "dicta actnow review",
    "targetKeywords": [
      "dicta actnow 리뷰",
      "mac 회의록 앱 로컬",
      "오프라인 회의 전사 mac",
      "dicta mac 앱",
      "기기 내 회의 요약 mac"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Dicta는 ActNow의 유료 클로즈드 소스 Mac 앱으로, 회의를 녹음하고 오디오·영상·링크를 전사하며, 개발사에 따르면 Mac에서 실행되는 모델로 요약을 작성합니다.** macOS 15와 Apple Silicon이 필요합니다. 이 리뷰는 개발사의 웹사이트, 변경 내역, 정책을 바탕으로 하며 직접 테스트한 것이 아닙니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Dicta는 내 회의를 클라우드로 보내나요?",
        "answer": "개발사에 따르면 보내지 않습니다. 전사, 화자 감지, 요약, 채팅, 번역은 Mac에서 실행됩니다. 인터넷은 모델 다운로드, 붙여넣은 링크 가져오기, 업데이트 확인, 체험·라이선스 코드 확인에 쓰입니다. Agents를 켜면 에이전트가 읽은 내용은 해당 에이전트의 AI 제공업체로 전달됩니다.",
        "bullets": [
          "개발사에 따르면 일회성 라이선스이며 Mac마다 15일 무료 체험이 있습니다.",
          "macOS 15 이상과 Apple Silicon Mac이 필요합니다.",
          "버전 0.1.1은 2026년 12월 21일에 출시되었습니다."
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
        "label": "Dicta 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "하는 일",
        "anchor": "what-is-dicta"
      },
      {
        "label": "모델과 한계",
        "anchor": "models-and-limits"
      },
      {
        "label": "개인정보·녹음·한계",
        "anchor": "privacy"
      },
      {
        "label": "대안",
        "anchor": "vs-alternatives"
      },
      {
        "label": "개발자의 말",
        "anchor": "from-the-maker"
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
            "text": "Dicta는 ActNow의 유료 Mac 앱으로, 개발사에 따르면 Mac에서 실행되는 모델로 회의를 녹음·전사하고 요약을 작성합니다."
          },
          {
            "type": "plain-terms",
            "text": "Zoom이나 Teams 같은 통화 앱이 마이크를 쓰기 시작하면 Dicta가 잠시 후 통화 오디오와 내 마이크를 녹음하고, 화자가 표시된 전사와 요약을 보여 줍니다. 개발사에 따르면 통화에 봇이 참여하지 않습니다."
          }
        ],
        "items": [
          "회의를 녹음하고 녹음·파일·붙여넣은 링크를 전사하며, 화자 라벨과 요약 템플릿을 제공합니다.",
          "개발사에 따르면 모델은 MLX로 Mac에서 실행되며, 다국어 전사에는 Whisper를 언급합니다.",
          "채팅, 라이브러리 전체를 검색하는 Ask, 번역, SRT·VTT·Markdown·CSV·JSON·텍스트·PDF 내보내기도 있습니다.",
          "클로즈드 소스이며 Mac 2대 또는 3대용 일회성 라이선스이고, Mac마다 15일 무료 체험이 있습니다.",
          "확인한 최신 안정 버전은 0.1.1이며 2026년 12월 21일에 출시되었습니다. 변경 내역에는 2026년 12월 24일의 베타 0.1.2-beta.1도 나와 있습니다.",
          "macOS 15 이상과 Apple Silicon이 필요하며 RAM 16 GB를 권장합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dicta 받기",
        "content": [
          "**무료 ActNow 계정으로 로그인한 뒤 개발사 사이트에서 Dicta를 내려받습니다.** 개발사에 따르면 모델은 한 번만 내려받으며(권장 모델은 약 8GB) 다른 ActNow 앱과 공유됩니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[actnow.dev/dicta](https://actnow.dev/dicta)"
          },
          {
            "항목": "Mac 다운로드",
            "링크": "[Dicta 다운로드(무료 ActNow 계정 필요)](https://actnow.dev/download/dicta)"
          },
          {
            "항목": "릴리스 노트",
            "링크": "[ActNow 변경 내역](https://actnow.dev/changelog)"
          },
          {
            "항목": "iPhone 연동 앱",
            "링크": "[App Store의 Dicta Recorder](https://apps.apple.com/app/id6833270634)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[ActNow 개인정보 처리방침](https://actnow.dev/legal/privacy)"
          },
          {
            "항목": "iPhone 앱 정책",
            "링크": "[Dicta Recorder 개인정보 처리방침](https://actnow.dev/legal/dicta-recorder)"
          },
          {
            "항목": "이용 약관",
            "링크": "[ActNow 서비스 약관](https://actnow.dev/legal/terms)"
          }
        ],
        "note": "2027년 1월 1일에 확인한 기준으로 1회 결제 라이선스는 Mac 2대 8.99달러, 3대 11.99달러이며 업데이트가 포함됩니다. Mac마다 15일 무료 체험이 있습니다. iPhone용 Dicta Recorder는 App Store에서 무료이며 iOS 17 이상이 필요합니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Dicta"
        ],
        "rows": [
          {
            "항목": "버전",
            "Dicta": "0.1.1(안정)"
          },
          {
            "항목": "출시일",
            "Dicta": "2026년 12월 21일"
          },
          {
            "항목": "라이선스",
            "Dicta": "독점, 클로즈드 소스"
          },
          {
            "항목": "플랫폼",
            "Dicta": "macOS 15 이상, Apple Silicon 전용"
          },
          {
            "항목": "메모리",
            "Dicta": "16 GB 권장, 가벼운 모델은 8 GB"
          },
          {
            "항목": "처리 방식",
            "Dicta": "개발사에 따르면 기기 내 모델"
          },
          {
            "항목": "가격",
            "Dicta": "일회성 라이선스, 15일 체험"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-dicta",
        "title": "Dicta가 하는 일",
        "content": [
          "**Dicta는 회의를 녹음하고, 파일과 링크를 전사하며, iPhone에서 보낸 녹음을 받습니다.** Zoom, Teams, Slack, Discord, Webex, FaceTime 같은 통화 앱이 마이크를 쓰기 시작하고 약 2초 뒤에 녹음을 시작하며, 개발사에 따르면 사용자에게 알립니다. Chrome의 Google Meet 같은 브라우저 통화는 먼저 확인을 요청합니다.",
          "각 전사에는 화자 라벨과 핵심 내용, 결정 사항, 할 일이 담긴 요약을 붙일 수 있습니다. 템플릿은 회의 노트, 1:1 면담, 인터뷰, 강의, 팟캐스트 쇼 노트, 영업 통화를 지원합니다. 채팅은 전사 하나를 대상으로 하고, Ask는 라이브러리 전체를 인용과 함께 검색합니다.",
          "그 밖에 Mac 오디오의 실시간 자막과 번역, 정지 타이머, 일괄·감시 폴더 전사, SRT·VTT·Markdown·CSV·JSON·텍스트·PDF 내보내기가 있습니다. Agents를 쓰면 Claude, Codex, Cursor 같은 프로그램이 같은 Mac에서 MCP로 전사를 읽을 수 있습니다."
        ]
      },
      "details": {
        "id": "models-and-limits",
        "title": "모델과 한계",
        "content": [
          "**개발사에 따르면 Dicta는 언어마다 전사 모델을 고릅니다. 표준은 7개 언어, 빠른 모드는 약 30개 언어, 다국어(Whisper)는 99개 언어입니다.** PromptQuorum은 정확도, 속도, 요약 품질을 테스트하지 않았습니다."
        ],
        "columns": [
          "항목",
          "개발사 설명",
          "비고"
        ],
        "rows": [
          {
            "항목": "표준 전사",
            "개발사 설명": "중국어, 영어, 일본어, 한국어, 독일어, 프랑스어, 스페인어",
            "비고": "화자 라벨 포함"
          },
          {
            "항목": "빠른 전사",
            "개발사 설명": "약 30개 언어와 중국어 방언",
            "비고": "Dicta가 모델 선택"
          },
          {
            "항목": "다국어(Whisper)",
            "개발사 설명": "99개 언어",
            "비고": "사용자 어휘 미지원"
          },
          {
            "항목": "디스크 공간",
            "개발사 설명": "권장 모델 약 8 GB, 가벼운 모델 5.6 GB",
            "비고": "다른 ActNow 앱과 공유"
          },
          {
            "항목": "메모리",
            "개발사 설명": "16 GB 권장",
            "비고": "가벼운 모델은 8 GB로 동작"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보·녹음·한계",
        "content": [
          "**개발사에 따르면 전사와 요약은 Mac에 머물지만, 앱은 모델, 링크, 업데이트, 라이선스 확인을 위해 인터넷을 사용합니다.** PromptQuorum은 네트워크 트래픽을 점검하지 않았습니다."
        ],
        "items": [
          "개인정보 처리방침에 따르면 선택한 서비스로 데이터를 보내는 기능을 쓰지 않는 한 앱은 데이터를 사용자의 컴퓨터에 보관하고, 사용 통계를 수집하지 않으며 충돌 보고서를 자동으로 보내지 않습니다. Dicta는 무료 체험과 라이선스를 위해 컴퓨터 식별자를 actnow.dev에 보냅니다.",
          "정책에 따르면 라이선스 확인은 약 주 1회 코드, 앱 버전, Mac 이름, 모델 식별자, macOS 버전, 해시된 하드웨어 ID를 actnow.dev로 보내며, 무료 체험에 대해서는 앱 버전, 해시된 Mac 식별자, 해시된 IP 주소, 시작 시각과 마지막 확인 시각, 국가와 네트워크를 정책이 명시합니다.",
          "업데이트 확인은 약 하루 한 번 이뤄집니다. 모델과 도구는 Hugging Face와 GitHub 또는 그 미러에서 내려받습니다.",
          "Agents를 켜면 개발사는 에이전트가 읽은 내용이 해당 에이전트의 AI 제공업체로 전달되며 Dicta 자체는 아무것도 보내지 않는다고 설명합니다.",
          "iPhone용 Dicta Recorder는 정책에 따르면 데이터를 수집하지 않으며, 페어링한 녹음은 암호화되어 로컬 네트워크로 Mac에 전달되고 인터넷 서버를 거치지 않습니다.",
          "개발사에 따르면 Dicta는 선택한 앱의 오디오와 내 마이크를 봇 없이 녹음합니다. 확인한 페이지에는 다른 참가자에게 알림이 가는지 설명이 없습니다.",
          "다른 사람을 녹음하려면 그 사람의 동의가 필요하므로 녹음 전에 참가자에게 알리세요. 법률 자문이 아닙니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Dicta와 대안 비교",
        "content": [
          "다음 회의 노트 도구도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Dicta (ActNow)",
            "이럴 때 선택": "회의 자동 시작을 지원하는 일회성 유료 Mac 앱을 원할 때",
            "가격": "일회성 라이선스"
          },
          {
            "도구": "[MacParakeet](/ko/power-local-llm/macparakeet-review)",
            "이럴 때 선택": "받아쓰기와 회의용 무료 오픈소스 Mac 앱을 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Meetily](/ko/power-local-llm/meetily-review)",
            "이럴 때 선택": "Mac, Windows, Linux에서 쓰는 오픈소스 회의 노트를 원할 때",
            "가격": "무료판, 유료 Pro"
          },
          {
            "도구": "[Wafflenote](/ko/power-local-llm/wafflenote-review)",
            "이럴 때 선택": "Windows와 Mac에서 무료 요금제가 있는 회의 노트를 원할 때",
            "가격": "무료 요금제, 유료 Pro"
          }
        ]
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "개발자의 말",
        "content": [
          "ActNow의 York 님이 2026년 12월 29일에 이 메모를 보내 주셨습니다. 개발자 본인의 말씀이며 PromptQuorum의 독립적인 평가가 아닙니다. 2027년 1월 1일에는 York 님이 현재 가격을 알려 주셨습니다.",
          "“Dicta는 통화에 봇을 초대하지 않고 회의 기록을 글로 남기고 싶은 분들을 위한 앱입니다. Mac에서 실행되는 모델로 받아쓰기, 화자 구분, 요약 작성을 처리합니다. 15일 동안 사용해 본 뒤 한 번만 구매하시면 되며, 구독은 없습니다.”"
        ],
        "note": "— York(ActNow), Dicta 개발자"
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Dicta는 무료인가요?",
            "a": "아닙니다. 개발사에 따르면 Mac마다 15일 무료 체험이 있고, 이후에는 일회성 라이선스 코드가 필요하며 업데이트가 포함됩니다. 현재 가격은 “Dicta 받기” 절에 있습니다."
          },
          {
            "q": "Dicta는 Intel Mac이나 Windows에서 동작하나요?",
            "a": "아니요. macOS 15 이상과 Apple Silicon Mac이 필요합니다. 확인한 페이지에는 Windows, Linux, Intel용 버전이 없습니다."
          },
          {
            "q": "Dicta는 오프라인에서 쓸 수 있나요?",
            "a": "개발사에 따르면 모델을 내려받은 뒤에는 가능하며, 붙여넣은 링크만 인터넷이 필요합니다. 라이선스는 약 주 1회 actnow.dev에서 확인됩니다."
          },
          {
            "q": "통화에 봇이 참여하나요?",
            "a": "개발사에 따르면 통화에 봇이 참여하지 않습니다. Dicta는 Mac에서 선택한 통화 앱의 오디오와 내 마이크를 캡처합니다."
          },
          {
            "q": "회의를 녹음하려면 동의가 필요한가요?",
            "a": "다른 사람을 녹음하려면 그 사람의 동의가 필요하므로 녹음 전에 참가자에게 알리세요. 확인한 페이지에는 Dicta가 참가자에게 알리는지 설명이 없습니다. 법률 자문이 아닙니다."
          },
          {
            "q": "Dicta는 어떤 언어를 전사하나요?",
            "a": "한국어는 개발사가 표준 전사 대상으로 밝힌 7개 언어(중국어, 영어, 일본어, 한국어, 독일어, 프랑스어, 스페인어)에 들어 있습니다. 빠른 모드는 약 30개 언어, Whisper 기반 다국어 전사는 99개 언어입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Dicta는 개발사에 따르면 Mac에서 실행되는 모델로 회의 노트, 전사, 요약을 만들고 싶고 유료 클로즈드 소스 앱을 받아들일 수 있는 Apple Silicon Mac 사용자에게 맞습니다.",
          "유의할 점은 다음과 같습니다. 변경 내역에는 베타 빌드가 이어진 뒤 첫 안정 버전이 2026년 12월 16일에 나온 것으로 나와 있습니다. 공개된 소스 코드는 찾지 못했습니다. 개인정보 설명은 개발사가 한 것이며 검증하지 않았습니다. 다운로드에 계정이 필요합니다. 페이지에는 회사 주소도 국가도 나와 있지 않습니다. Intel Mac에서는 동작하지 않습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Dicta 제품 페이지](https://actnow.dev/dicta) — 기능, 모델, 요구 사항, 가격.",
          "[변경 내역](https://actnow.dev/changelog) — 버전 0.1.1과 출시일.",
          "[개인정보 처리방침](https://actnow.dev/legal/privacy) — 데이터 처리와 네트워크 사용.",
          "[App Store의 Dicta Recorder](https://apps.apple.com/app/id6833270634) — iPhone 앱의 가격과 요구 사항.",
          "[Dicta Recorder 개인정보 처리방침](https://actnow.dev/legal/dicta-recorder) — iPhone 앱과 페어링.",
          "[서비스 약관](https://actnow.dev/legal/terms) — 라이선스 조건.",
          "[다운로드 페이지](https://actnow.dev/download/dicta) — 계정 요구 사항."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 LLM 음성·오디오 도구 비교](/ko/power-local-llm/local-llm-voice-audio-compared) — 음성 도구를 나란히 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
