// LocalBrief Review: offline AI meeting recorder for iPhone, iPad and Mac with on-device transcription and briefs
// Slug: localbrief-review
// Facts read 2026-12-22 from localbrief.codecocoa.com (home page, Quick Start Guide, Privacy Policy and Terms of Use, both "Last updated: December 2026") and the App Store listing id6843663380 / iTunes lookup API (version 1.4.0, currentVersionReleaseDate 2026-12-20, first release 2026-12-07, iOS 17.0+, macOS 14.2+, seller Zibo Qixian Network Technology Co., Ltd.). Closed source: no repository. Not hands-on tested, no network capture.
// Stale-project warning is OFF (version 1.4.0 on 2026-12-20). HQ flag UNSET: privacy policy and terms name no company, address, governing law or country (copyright line says CodeCocoa; App Store seller name is Zibo Qixian Network Technology Co., Ltd. but no country is stated); ask Hans. Price amount not typed (website shows a one-time Pro purchase; free starter). Platform roundups n/a: meeting recorder, not a chat/LLM app.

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
    "heroImage": "/images/localbrief-review-hero-en.webp",
    "title": "LocalBrief Review: Offline AI Meeting Recorder for iPhone and Mac with On-Device Transcription and Briefs",
    "seoTitle": "LocalBrief Review: Offline AI Meeting Notes for iPhone, Mac",
    "intro": "LocalBrief is a meeting recorder for iPhone, iPad and Mac that, according to its website, transcribes, summarises and searches your meetings with models that run on your device, with no account and no uploads. It is closed-source software from CodeCocoa, free to start, with a one-time Pro purchase. This review covers the models, the data flow, what Pro unlocks and the recording-consent question.",
    "metaDescription": "LocalBrief is an offline AI meeting recorder for iPhone and Mac: on-device transcription and briefs, no account, free tier plus one-time Pro. Models, privacy and limits checked.",
    "twitterDescription": "LocalBrief review: offline meeting recorder for iPhone and Mac with on-device transcription and briefs, no account according to its policy; closed source. Sources checked, not hands-on tested.",
    "audience": "iPhone and Mac users who record meetings, interviews or lectures and want transcription and summaries on the device, and need to know what stays local, what Pro adds and who is responsible for recording consent.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "localbrief review",
    "targetKeywords": [
      "localbrief review",
      "localbrief offline ai meeting recorder",
      "offline meeting transcription iphone mac",
      "on-device meeting notes app",
      "localbrief privacy"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LocalBrief is a closed-source meeting recorder for iPhone, iPad and Mac (iOS 17 or later, macOS 14.2 or later) that, according to its website and privacy policy, records, transcribes in 99 languages, writes briefs and answers questions across your meetings with models that run on the device, with no account and no telemetry.** The models are downloaded once from public mirrors; Private iCloud sync and local Wi-Fi sync are opt-in. The app is free to start and a one-time Pro purchase unlocks the larger models and extras; the terms put responsibility for recording consent on you, and this review rests on the website, policies and App Store listing, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does LocalBrief process meetings on the device?",
        "answer": "Yes, according to its privacy policy: recording, speech-to-text, local language-model summaries and cross-meeting search run on your Apple device, and the app has no sign-in and no third-party analytics. The speech and language models are downloaded once, when you choose to, from public open-source mirrors such as Hugging Face.",
        "bullets": [
          "Closed source; licensed through the App Store under Apple's standard EULA, free to start with a one-time Pro purchase.",
          "iPhone and iPad need iOS 17 or later; the Mac app needs macOS 14.2 or later, per the App Store listing.",
          "Latest version read: 1.4.0, published on 20 December 2026."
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
        "label": "Get LocalBrief",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-localbrief"
      },
      {
        "label": "Editions and AI",
        "anchor": "models-and-data-flow"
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
            "text": "LocalBrief is a closed-source offline meeting recorder for iPhone, iPad and Mac that transcribes, summarises and searches your meetings with on-device models."
          },
          {
            "type": "plain-terms",
            "text": "You record a meeting on your iPhone or Mac; on the Mac it captures your microphone and the remote call audio on separate tracks, without a meeting bot. Speech models turn the audio into a transcript, a small language model writes a brief with action items, and you can ask questions across past meetings, all on the device according to the policy."
          }
        ],
        "items": [
          "Meeting recorder for iPhone and iPad (iOS 17 or later) and Mac (macOS 14.2 or later); closed source, no account, free to start, one-time Pro purchase.",
          "According to the website and privacy policy, recording, transcription in 99 languages, briefs and cross-meeting search run on the device, with no telemetry, no analytics SDKs and no sign-in.",
          "Speech models (SenseVoice, Whisper) and Qwen3.5 language models are downloaded once from public mirrors; the website lists the smallest models as free and the larger ones, speaker labels and Ask My Meetings under Pro; iCloud and local Wi-Fi sync are opt-in.",
          "Bot-free capture is the main draw, but the terms make you responsible for recording consent under local law, and they warn that AI output can contain inaccuracies."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get LocalBrief",
        "content": [
          "**Install LocalBrief from the App Store on iPhone, iPad or Mac.** One listing covers all three: the website describes a one-time Universal Purchase, and the App Store lists iOS 17.0 or later and macOS 14.2 or later. According to the quick-start guide, the speech and language models are separate downloads inside the app."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[localbrief.codecocoa.com](https://localbrief.codecocoa.com/index_en.html)"
          },
          {
            "Item": "App Store",
            "Link": "[App Store](https://apps.apple.com/us/app/localbrief-offline-ai-notes/id6843663380)"
          },
          {
            "Item": "Licence",
            "Link": "[Licence](https://localbrief.codecocoa.com/terms_en.html)"
          },
          {
            "Item": "Documentation",
            "Link": "[Documentation](https://localbrief.codecocoa.com/guide_en.html)"
          }
        ],
        "note": "The Terms of Use license LocalBrief through the Apple App Store under Apple's standard EULA. The website lists a free starter and a one-time Pro Universal Purchase; the current price is shown on the website and in the App Store."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "LocalBrief"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "LocalBrief": "1.4.0"
          },
          {
            "Attribute": "Released",
            "LocalBrief": "20 December 2026"
          },
          {
            "Attribute": "Last updated",
            "LocalBrief": "App Store listing 20 December 2026"
          },
          {
            "Attribute": "Licence",
            "LocalBrief": "Proprietary (Apple standard EULA)"
          },
          {
            "Attribute": "Platform",
            "LocalBrief": "iOS 17+, iPadOS, macOS 14.2+"
          },
          {
            "Attribute": "Price",
            "LocalBrief": "Free to start; one-time Pro purchase"
          },
          {
            "Attribute": "Maker",
            "LocalBrief": "CodeCocoa"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-localbrief",
        "title": "What LocalBrief Does",
        "content": [
          "**LocalBrief records meetings and turns them into transcripts, briefs and action items on your iPhone, iPad or Mac.** According to the website, the Mac app records your microphone and the remote system audio on separate tracks through Apple's Core Audio Process Tap, so no bot joins the call; on iPhone it records with the screen locked and works with two-microphone wireless kits.",
          "The website also lists live offline captions every few seconds, four brief templates (meeting, interview, one-on-one, lecture), speaker labels, a glossary for domain terms, export as Markdown or A4 PDF, and Ask My Meetings, which answers questions across your archive with citations to the source session."
        ]
      },
      "details": {
        "id": "models-and-data-flow",
        "title": "Models and Data Flow",
        "content": [
          "**LocalBrief keeps the whole pipeline on the device: speech-to-text, the language model that writes briefs and the search across meetings all run locally, according to the privacy policy.** The models are open-weight releases that you download once, and the policy says the app has no sign-in and no external telemetry servers.",
          "PromptQuorum did not install LocalBrief or run its models."
        ],
        "columns": [
          "Item",
          "What the project says"
        ],
        "rows": [
          {
            "Item": "Speech models",
            "What the project says": "SenseVoice and Whisper Small (free); Whisper Large-v3-Turbo (Pro); 99 languages"
          },
          {
            "Item": "Language models",
            "What the project says": "Qwen3.5 0.8B (free); 2B and 4B (Pro); own .gguf import"
          },
          {
            "Item": "Speaker labels",
            "What the project says": "Offline 3D-Speaker diarization (Pro)"
          },
          {
            "Item": "Search",
            "What the project says": "Ask My Meetings: local retrieval with source citations (Pro)"
          },
          {
            "Item": "Sync (optional)",
            "What the project says": "Private iCloud, or 6-digit local Wi-Fi transfer (Pro)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**According to the privacy policy, LocalBrief does not collect, upload, store, track or sell your recordings, transcripts or briefs, requires no sign-in and includes no third-party analytics SDKs or ad trackers.** The policy names three uses of the network: model downloads that you start from public mirrors (Hugging Face and hf-mirror), opt-in Private iCloud sync and local Wi-Fi transfer between your own devices."
        ],
        "items": [
          "Permissions named in the policy: the microphone, system audio capture on the Mac through Apple's Core Audio Process Tap, and the local network for Wi-Fi transfer between your iPhone and Mac.",
          "Private iCloud sync stores records in your own iCloud container through Apple CloudKit; the policy says the developer has no access to that data.",
          "The Pro purchase is processed by Apple through the App Store; the policy says the developer never receives card or billing data.",
          "You can export a SHA-256 verified ZIP of audio, transcripts and briefs, and deleting sessions or the app removes the local files, according to the policy.",
          "The terms make you solely responsible for local recording laws and for obtaining participants' consent where required, and warn that transcripts and briefs may contain inaccuracies, so critical legal, financial or clinical details should be checked against the audio.",
          "The policy and terms name no address, country or governing law, and the software is closed source, so these statements cannot be checked in code. PromptQuorum did not inspect network traffic."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LocalBrief vs. Alternatives",
        "content": [
          "These meeting and transcription tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "LocalBrief",
            "Pick it when": "You want a closed-source offline meeting recorder for iPhone and Mac with a free tier",
            "Price": "Free to start; one-time Pro purchase"
          },
          {
            "Tool": "[MacParakeet](/power-local-llm/macparakeet-review)",
            "Pick it when": "You want a free open-source Mac app for dictation and meeting recording with local speech models",
            "Price": "Free; GPL-3.0"
          },
          {
            "Tool": "[Meetily](/power-local-llm/meetily-review)",
            "Pick it when": "You want an open-source meeting assistant with local transcription and summaries for Mac, Windows and Linux",
            "Price": "Free Community Edition; MIT; paid Pro tier"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is LocalBrief free?",
            "a": "The website lists a free starter with offline recording, live captions, Whisper Small transcription and the smallest language model, and a one-time Pro purchase that unlocks the larger models and extras on iPhone, iPad and Mac; it states no subscription. The current price is shown on the website and in the App Store."
          },
          {
            "q": "Does LocalBrief work offline?",
            "a": "According to the website and policy, yes: once the models are downloaded, recording, transcription, briefs and search work without a network, even in Airplane Mode. The models are downloaded once, when you choose to."
          },
          {
            "q": "Is it legal to record meetings with LocalBrief?",
            "a": "That depends on where you and the other participants are. The Terms of Use make you solely responsible for following local recording laws and obtaining consent where required, and the \"bot-free\" capture does not change that. This is not legal advice; ask a lawyer if you are unsure."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "LocalBrief suits iPhone and Mac users who want to record and summarise meetings with on-device models, without an account, and who accept closed-source software.",
          "The reservations: it is closed source with no repository to inspect, the larger models, speaker labels and Ask My Meetings need the Pro purchase, the Mac app needs macOS 14.2 or later, it first appeared on the App Store on 7 December 2026 so its track record is short, recording consent is your responsibility, and it was not hands-on tested."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[LocalBrief website](https://localbrief.codecocoa.com/index_en.html) — product description, features and pricing tiers.",
          "[Privacy Policy](https://localbrief.codecocoa.com/privacy_en.html) — what runs on the device and what leaves it, dated December 2026.",
          "[Terms of Use](https://localbrief.codecocoa.com/terms_en.html) — licence, recording consent and AI output terms, dated December 2026.",
          "[Quick Start Guide](https://localbrief.codecocoa.com/guide_en.html) — model downloads and setup steps.",
          "[App Store listing](https://apps.apple.com/us/app/localbrief-offline-ai-notes/id6843663380) — version 1.4.0, release dates, platform requirements and price."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[MacParakeet review](/power-local-llm/macparakeet-review) — a free Mac app for dictation and meeting recording.",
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
    "heroImage": "/images/localbrief-review-hero-de.webp",
    "title": "LocalBrief im Test: Offline-KI-Meeting-Recorder für iPhone und Mac mit Transkription und Zusammenfassungen auf dem Gerät",
    "seoTitle": "LocalBrief im Test: Offline-KI-Meeting-Notizen für iPhone und Mac",
    "intro": "LocalBrief ist ein Meeting-Recorder für iPhone, iPad und Mac, der laut Website Meetings mit Modellen auf Ihrem Gerät transkribiert, zusammenfasst und durchsucht, ohne Konto und ohne Uploads. Es ist proprietäre Software von CodeCocoa, kostenlos im Einstieg, mit einem einmaligen Pro-Kauf. Der Test behandelt Modelle, Datenfluss, was Pro freischaltet und die Frage der Aufnahme-Einwilligung.",
    "metaDescription": "LocalBrief ist ein Offline-KI-Meeting-Recorder für iPhone und Mac: Transkription und Zusammenfassungen auf dem Gerät, kein Konto, kostenlose Stufe plus einmaliges Pro. Modelle, Datenschutz und Grenzen geprüft.",
    "twitterDescription": "LocalBrief im Test: Offline-Meeting-Recorder für iPhone und Mac mit Transkription und Zusammenfassungen auf dem Gerät, laut Richtlinie ohne Konto; Closed Source. Quellen geprüft, nicht praktisch getestet.",
    "audience": "iPhone- und Mac-Nutzer, die Meetings, Interviews oder Vorlesungen aufnehmen und Transkription und Zusammenfassungen auf dem Gerät wollen und wissen müssen, was lokal bleibt, was Pro ergänzt und wer für die Einwilligung zur Aufnahme verantwortlich ist.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "localbrief review",
    "targetKeywords": [
      "localbrief test",
      "localbrief offline ki meeting recorder",
      "offline meeting transkription iphone mac",
      "meeting notizen app auf dem gerät",
      "localbrief datenschutz"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LocalBrief ist ein proprietärer Meeting-Recorder für iPhone, iPad und Mac (iOS 17 oder neuer, macOS 14.2 oder neuer), der laut Website und Datenschutzerklärung aufnimmt, in 99 Sprachen transkribiert, Zusammenfassungen schreibt und Fragen über Ihre Meetings beantwortet, mit Modellen auf dem Gerät, ohne Konto und ohne Telemetrie.** Die Modelle werden einmal von öffentlichen Spiegelservern geladen; Private-iCloud-Sync und lokaler WLAN-Sync sind optional. Die App ist kostenlos im Einstieg, und ein einmaliger Pro-Kauf schaltet die größeren Modelle und Extras frei; die Bedingungen legen die Verantwortung für die Einwilligung zur Aufnahme auf Sie, und der Test beruht auf Website, Richtlinien und App-Store-Eintrag, nicht auf einem praktischen Test.",
    "quickAnswerTop": {
      "de": {
        "question": "Verarbeitet LocalBrief Meetings auf dem Gerät?",
        "answer": "Ja, laut Datenschutzerklärung: Aufnahme, Spracherkennung, lokale Zusammenfassungen mit einem Sprachmodell und die Suche über mehrere Meetings laufen auf Ihrem Apple-Gerät, und die App hat keine Anmeldung und keine Analysen von Drittanbietern. Die Sprach- und Sprachmodelle werden einmal geladen, wenn Sie es wollen, von öffentlichen Open-Source-Spiegeln wie Hugging Face.",
        "bullets": [
          "Closed Source; über den App Store unter Apples Standard-EULA lizenziert, kostenlos im Einstieg mit einem einmaligen Pro-Kauf.",
          "iPhone und iPad brauchen iOS 17 oder neuer; die Mac-App braucht laut App-Store-Eintrag macOS 14.2 oder neuer.",
          "Zuletzt gelesene Version: 1.4.0 vom 20. Dezember 2026."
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
        "label": "LocalBrief holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-localbrief"
      },
      {
        "label": "Editionen und KI",
        "anchor": "models-and-data-flow"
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
            "text": "LocalBrief ist ein proprietärer Offline-Meeting-Recorder für iPhone, iPad und Mac, der Meetings mit Modellen auf dem Gerät transkribiert, zusammenfasst und durchsucht."
          },
          {
            "type": "plain-terms",
            "text": "Sie nehmen ein Meeting auf dem iPhone oder Mac auf; auf dem Mac erfasst die App Ihr Mikrofon und den Ton der Gegenseite auf getrennten Spuren, ohne Meeting-Bot. Sprachmodelle machen aus dem Audio ein Transkript, ein kleines Sprachmodell schreibt eine Zusammenfassung mit Aufgaben, und Sie können Fragen über frühere Meetings stellen, laut Richtlinie alles auf dem Gerät."
          }
        ],
        "items": [
          "Meeting-Recorder für iPhone und iPad (iOS 17 oder neuer) und Mac (macOS 14.2 oder neuer); Closed Source, kein Konto, kostenlos im Einstieg, einmaliger Pro-Kauf.",
          "Laut Website und Datenschutzerklärung laufen Aufnahme, Transkription in 99 Sprachen, Zusammenfassungen und Suche über mehrere Meetings auf dem Gerät, ohne Telemetrie, ohne Analyse-SDKs und ohne Anmeldung.",
          "Sprachmodelle (SenseVoice, Whisper) und Qwen3.5-Sprachmodelle werden einmal von öffentlichen Spiegeln geladen; die Website nennt die kleinsten Modelle kostenlos und die größeren, Sprecherkennung und Ask My Meetings unter Pro; iCloud- und lokaler WLAN-Sync sind optional.",
          "Die Aufnahme ohne Bot ist der Hauptreiz, aber die Bedingungen machen Sie für die Einwilligung zur Aufnahme nach lokalem Recht verantwortlich und warnen, dass KI-Ausgaben Ungenauigkeiten enthalten können."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "LocalBrief bekommen",
        "content": [
          "**Installieren Sie LocalBrief aus dem App Store auf iPhone, iPad oder Mac.** Ein Eintrag deckt alle drei ab: Die Website beschreibt einen einmaligen Universal-Kauf, und der App Store nennt iOS 17.0 oder neuer und macOS 14.2 oder neuer. Laut Schnellstartanleitung sind die Sprach- und Sprachmodelle separate Downloads in der App."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[localbrief.codecocoa.com](https://localbrief.codecocoa.com/index_de.html)"
          },
          {
            "Angebot": "App Store",
            "Link": "[App Store](https://apps.apple.com/us/app/localbrief-offline-ai-notes/id6843663380)"
          },
          {
            "Angebot": "Lizenz",
            "Link": "[Lizenz](https://localbrief.codecocoa.com/terms_de.html)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Dokumentation](https://localbrief.codecocoa.com/guide_de.html)"
          }
        ],
        "note": "Die Nutzungsbedingungen lizenzieren LocalBrief über den Apple App Store unter Apples Standard-EULA. Die Website nennt einen kostenlosen Einstieg und einen einmaligen Pro-Universal-Kauf; der aktuelle Preis steht auf der Website und im App Store."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "LocalBrief"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "LocalBrief": "1.4.0"
          },
          {
            "Merkmal": "Veröffentlicht",
            "LocalBrief": "20. Dezember 2026"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "LocalBrief": "App-Store-Eintrag 20. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "LocalBrief": "Proprietär (Apple-Standard-EULA)"
          },
          {
            "Merkmal": "Plattform",
            "LocalBrief": "iOS 17+, iPadOS, macOS 14.2+"
          },
          {
            "Merkmal": "Preis",
            "LocalBrief": "Kostenloser Einstieg; einmaliger Pro-Kauf"
          },
          {
            "Merkmal": "Entwickler",
            "LocalBrief": "CodeCocoa"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-localbrief",
        "title": "Was LocalBrief macht",
        "content": [
          "**LocalBrief nimmt Meetings auf und macht auf Ihrem iPhone, iPad oder Mac Transkripte, Zusammenfassungen und Aufgaben daraus.** Laut Website nimmt die Mac-App Ihr Mikrofon und den System-Ton der Gegenseite über Apples Core Audio Process Tap auf getrennten Spuren auf, sodass kein Bot dem Anruf beitritt; auf dem iPhone nimmt sie bei gesperrtem Bildschirm auf und arbeitet mit drahtlosen Zwei-Mikrofon-Sets.",
          "Die Website nennt außerdem Live-Untertitel offline alle paar Sekunden, vier Vorlagen für Zusammenfassungen (Meeting, Interview, Einzelgespräch, Vorlesung), Sprecherkennung, ein Glossar für Fachbegriffe, Export als Markdown oder A4-PDF und Ask My Meetings, das Fragen über Ihr Archiv mit Quellenangaben zur jeweiligen Sitzung beantwortet."
        ]
      },
      "details": {
        "id": "models-and-data-flow",
        "title": "Modelle und Datenfluss",
        "content": [
          "**LocalBrief hält die ganze Pipeline auf dem Gerät: Spracherkennung, das Sprachmodell für die Zusammenfassungen und die Suche über Meetings laufen laut Datenschutzerklärung lokal.** Die Modelle sind Open-Weight-Veröffentlichungen, die Sie einmal laden, und laut Erklärung hat die App keine Anmeldung und keine externen Telemetrie-Server.",
          "PromptQuorum hat LocalBrief nicht installiert und seine Modelle nicht betrieben."
        ],
        "columns": [
          "Punkt",
          "Laut Projekt"
        ],
        "rows": [
          {
            "Punkt": "Sprachmodelle",
            "Laut Projekt": "SenseVoice und Whisper Small (kostenlos); Whisper Large-v3-Turbo (Pro); 99 Sprachen"
          },
          {
            "Punkt": "Sprachmodelle (LLM)",
            "Laut Projekt": "Qwen3.5 0.8B (kostenlos); 2B und 4B (Pro); eigener .gguf-Import"
          },
          {
            "Punkt": "Sprecherkennung",
            "Laut Projekt": "Offline-Diarisierung mit 3D-Speaker (Pro)"
          },
          {
            "Punkt": "Suche",
            "Laut Projekt": "Ask My Meetings: lokale Suche mit Quellenangaben (Pro)"
          },
          {
            "Punkt": "Sync (optional)",
            "Laut Projekt": "Private iCloud oder lokale WLAN-Übertragung mit 6-stelligem Code (Pro)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Datenschutzerklärung erhebt, lädt hoch, speichert, trackt oder verkauft LocalBrief Ihre Aufnahmen, Transkripte oder Zusammenfassungen nicht, verlangt keine Anmeldung und enthält keine Analyse-SDKs oder Werbetracker von Drittanbietern.** Die Erklärung nennt drei Netzwerknutzungen: von Ihnen gestartete Modell-Downloads von öffentlichen Spiegeln (Hugging Face und hf-mirror), optionale Private-iCloud-Synchronisierung und lokale WLAN-Übertragung zwischen Ihren eigenen Geräten."
        ],
        "items": [
          "Genannte Berechtigungen: das Mikrofon, die System-Audio-Aufnahme auf dem Mac über Apples Core Audio Process Tap und das lokale Netzwerk für die WLAN-Übertragung zwischen iPhone und Mac.",
          "Die Private-iCloud-Synchronisierung speichert Daten in Ihrem eigenen iCloud-Container über Apple CloudKit; laut Erklärung hat der Entwickler darauf keinen Zugriff.",
          "Der Pro-Kauf wird von Apple über den App Store abgewickelt; laut Erklärung erhält der Entwickler nie Karten- oder Rechnungsdaten.",
          "Sie können ein SHA-256-geprüftes ZIP mit Audio, Transkripten und Zusammenfassungen exportieren, und das Löschen von Sitzungen oder der App entfernt laut Erklärung die lokalen Dateien.",
          "Laut Bedingungen sind Sie allein für die örtlichen Aufnahmegesetze und die Einwilligung der Teilnehmenden verantwortlich, wo sie nötig ist; zudem warnen sie, dass Transkripte und Zusammenfassungen Ungenauigkeiten enthalten können, sodass wichtige rechtliche, finanzielle oder klinische Angaben mit dem Audio abzugleichen sind.",
          "Erklärung und Bedingungen nennen weder Adresse, Land noch anwendbares Recht, und die Software ist Closed Source, sodass sich diese Angaben nicht im Code prüfen lassen. PromptQuorum hat den Netzwerkverkehr nicht untersucht."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LocalBrief im Vergleich",
        "content": [
          "Diese Meeting- und Transkriptions-Tools stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "LocalBrief",
            "Wählen, wenn": "Sie wollen einen proprietären Offline-Meeting-Recorder für iPhone und Mac mit kostenloser Stufe",
            "Preis": "Kostenloser Einstieg; einmaliger Pro-Kauf"
          },
          {
            "Tool": "[MacParakeet](/de/power-local-llm/macparakeet-review)",
            "Wählen, wenn": "Sie wollen eine kostenlose Open-Source-Mac-App für Diktat und Meeting-Aufnahme mit lokalen Sprachmodellen",
            "Preis": "Kostenlos; GPL-3.0"
          },
          {
            "Tool": "[Meetily](/de/power-local-llm/meetily-review)",
            "Wählen, wenn": "Sie wollen einen Open-Source-Meeting-Assistenten mit lokaler Transkription und Zusammenfassungen für Mac, Windows und Linux",
            "Preis": "Kostenlose Community Edition; MIT; kostenpflichtige Pro-Stufe"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist LocalBrief kostenlos?",
            "a": "Die Website nennt einen kostenlosen Einstieg mit Offline-Aufnahme, Live-Untertiteln, Whisper-Small-Transkription und dem kleinsten Sprachmodell sowie einen einmaligen Pro-Kauf, der die größeren Modelle und Extras auf iPhone, iPad und Mac freischaltet; ein Abo nennt sie nicht. Der aktuelle Preis steht auf der Website und im App Store."
          },
          {
            "q": "Funktioniert LocalBrief offline?",
            "a": "Laut Website und Erklärung ja: Sobald die Modelle geladen sind, funktionieren Aufnahme, Transkription, Zusammenfassungen und Suche ohne Netzwerk, auch im Flugmodus. Die Modelle werden einmal geladen, wenn Sie es wollen."
          },
          {
            "q": "Darf ich Meetings mit LocalBrief aufnehmen?",
            "a": "Das hängt davon ab, wo Sie und die anderen Teilnehmenden sich befinden. Laut Nutzungsbedingungen sind Sie allein dafür verantwortlich, die örtlichen Aufnahmegesetze einzuhalten und die Einwilligung einzuholen, wo sie nötig ist; die Aufnahme „ohne Bot“ ändert daran nichts. Dies ist keine Rechtsberatung; fragen Sie im Zweifel eine Anwältin oder einen Anwalt."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "LocalBrief eignet sich für iPhone- und Mac-Nutzer, die Meetings mit Modellen auf dem Gerät aufnehmen und zusammenfassen wollen, ohne Konto, und die Closed-Source-Software akzeptieren.",
          "Die Vorbehalte: Es ist Closed Source ohne Repository zur Prüfung, die größeren Modelle, Sprecherkennung und Ask My Meetings brauchen den Pro-Kauf, die Mac-App braucht macOS 14.2 oder neuer, es erschien am 7. Dezember 2026 erstmals im App Store und hat daher wenig Vorgeschichte, die Einwilligung zur Aufnahme liegt bei Ihnen, und es wurde nicht praktisch getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[LocalBrief-Website](https://localbrief.codecocoa.com/index_de.html) — Produktbeschreibung, Funktionen und Preisstufen.",
          "[Datenschutzerklärung](https://localbrief.codecocoa.com/privacy_de.html) — was auf dem Gerät läuft und was es verlässt, Stand Dezember 2026.",
          "[Nutzungsbedingungen](https://localbrief.codecocoa.com/terms_de.html) — Lizenz-, Einwilligungs- und KI-Ausgabe-Bedingungen, Stand Dezember 2026.",
          "[Schnellstartanleitung](https://localbrief.codecocoa.com/guide_de.html) — Modell-Downloads und Einrichtungsschritte.",
          "[App-Store-Eintrag](https://apps.apple.com/us/app/localbrief-offline-ai-notes/id6843663380) — Version 1.4.0, Veröffentlichungsdaten, Systemanforderungen und Preis."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[MacParakeet-Test](/de/power-local-llm/macparakeet-review) — eine kostenlose Mac-App für Diktat und Meeting-Aufnahme.",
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
    "heroImage": "/images/localbrief-review-hero-es.webp",
    "title": "Reseña de LocalBrief: grabadora de reuniones con IA sin conexión para iPhone y Mac con transcripción y resúmenes en el dispositivo",
    "seoTitle": "Reseña de LocalBrief: notas de reuniones con IA offline en iPhone y Mac",
    "intro": "LocalBrief es una grabadora de reuniones para iPhone, iPad y Mac que, según su web, transcribe, resume y busca en tus reuniones con modelos que se ejecutan en tu dispositivo, sin cuenta y sin subidas. Es software de código cerrado de CodeCocoa, gratis para empezar y con una compra única Pro. Esta reseña cubre los modelos, el flujo de datos, lo que desbloquea Pro y la cuestión del consentimiento para grabar.",
    "metaDescription": "LocalBrief es una grabadora de reuniones con IA sin conexión para iPhone y Mac: transcripción y resúmenes en el dispositivo, sin cuenta, nivel gratis y Pro de pago único. Modelos, privacidad y límites revisados.",
    "twitterDescription": "Reseña de LocalBrief: grabadora de reuniones sin conexión para iPhone y Mac con transcripción y resúmenes en el dispositivo, sin cuenta según su política; código cerrado. Fuentes revisadas, sin prueba práctica.",
    "audience": "Usuarios de iPhone y Mac que graban reuniones, entrevistas o clases y quieren transcripción y resúmenes en el dispositivo, y necesitan saber qué se queda en local, qué añade Pro y quién es responsable del consentimiento para grabar.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "localbrief review",
    "targetKeywords": [
      "reseña localbrief",
      "localbrief grabadora de reuniones ia offline",
      "transcripción de reuniones offline iphone mac",
      "app de notas de reuniones en el dispositivo",
      "localbrief privacidad"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LocalBrief es una grabadora de reuniones de código cerrado para iPhone, iPad y Mac (iOS 17 o posterior, macOS 14.2 o posterior) que, según su web y su política de privacidad, graba, transcribe en 99 idiomas, redacta resúmenes y responde preguntas sobre tus reuniones con modelos que se ejecutan en el dispositivo, sin cuenta y sin telemetría.** Los modelos se descargan una vez desde espejos públicos; la sincronización con iCloud privado y la sincronización por Wi-Fi local son opcionales. La app es gratis para empezar y una compra única Pro desbloquea los modelos más grandes y extras; los términos ponen en ti la responsabilidad del consentimiento para grabar, y esta reseña se basa en la web, las políticas y la ficha de App Store, no en una prueba práctica.",
    "quickAnswerTop": {
      "es": {
        "question": "¿LocalBrief procesa las reuniones en el dispositivo?",
        "answer": "Sí, según su política de privacidad: la grabación, la voz a texto, los resúmenes con un modelo de lenguaje local y la búsqueda entre reuniones se ejecutan en tu dispositivo Apple, y la app no tiene inicio de sesión ni analíticas de terceros. Los modelos de voz y de lenguaje se descargan una vez, cuando tú lo decides, desde espejos públicos de código abierto como Hugging Face.",
        "bullets": [
          "Código cerrado; con licencia a través de App Store bajo el EULA estándar de Apple, gratis para empezar con una compra única Pro.",
          "iPhone y iPad requieren iOS 17 o posterior; la app de Mac requiere macOS 14.2 o posterior, según la ficha de App Store.",
          "Última versión leída: 1.4.0, publicada el 20 de diciembre de 2026."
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
        "label": "Obtener LocalBrief",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-localbrief"
      },
      {
        "label": "Ediciones e IA",
        "anchor": "models-and-data-flow"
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
            "text": "LocalBrief es una grabadora de reuniones sin conexión de código cerrado para iPhone, iPad y Mac que transcribe, resume y busca en tus reuniones con modelos en el dispositivo."
          },
          {
            "type": "plain-terms",
            "text": "Grabas una reunión en el iPhone o el Mac; en el Mac captura tu micrófono y el audio remoto de la llamada en pistas separadas, sin bot de reuniones. Los modelos de voz convierten el audio en una transcripción, un modelo de lenguaje pequeño redacta un resumen con tareas y puedes hacer preguntas sobre reuniones pasadas, todo en el dispositivo según la política."
          }
        ],
        "items": [
          "Grabadora de reuniones para iPhone y iPad (iOS 17 o posterior) y Mac (macOS 14.2 o posterior); código cerrado, sin cuenta, gratis para empezar, compra única Pro.",
          "Según la web y la política de privacidad, la grabación, la transcripción en 99 idiomas, los resúmenes y la búsqueda entre reuniones se ejecutan en el dispositivo, sin telemetría, sin SDK de analíticas y sin inicio de sesión.",
          "Los modelos de voz (SenseVoice, Whisper) y los modelos de lenguaje Qwen3.5 se descargan una vez desde espejos públicos; la web lista los modelos más pequeños como gratis y los mayores, las etiquetas de hablante y Ask My Meetings en Pro; iCloud y la sincronización por Wi-Fi local son opcionales.",
          "La captura sin bot es el principal atractivo, pero los términos te hacen responsable del consentimiento para grabar según la ley local y advierten de que la salida de la IA puede contener inexactitudes."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir LocalBrief",
        "content": [
          "**Instala LocalBrief desde App Store en iPhone, iPad o Mac.** Una sola ficha cubre los tres: la web describe una compra universal única, y App Store indica iOS 17.0 o posterior y macOS 14.2 o posterior. Según la guía de inicio rápido, los modelos de voz y de lenguaje son descargas aparte dentro de la app."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[localbrief.codecocoa.com](https://localbrief.codecocoa.com/index_es.html)"
          },
          {
            "Elemento": "App Store",
            "Enlace": "[App Store](https://apps.apple.com/us/app/localbrief-offline-ai-notes/id6843663380)"
          },
          {
            "Elemento": "Licencia",
            "Enlace": "[Licencia](https://localbrief.codecocoa.com/terms_es.html)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación](https://localbrief.codecocoa.com/guide_es.html)"
          }
        ],
        "note": "Los Términos de uso licencian LocalBrief a través de Apple App Store bajo el EULA estándar de Apple. La web lista un nivel gratuito y una compra universal Pro única; el precio actual aparece en la web y en App Store."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "LocalBrief"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "LocalBrief": "1.4.0"
          },
          {
            "Atributo": "Publicada",
            "LocalBrief": "20 de diciembre de 2026"
          },
          {
            "Atributo": "Última actualización",
            "LocalBrief": "Ficha de App Store 20 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "LocalBrief": "Propietaria (EULA estándar de Apple)"
          },
          {
            "Atributo": "Plataforma",
            "LocalBrief": "iOS 17+, iPadOS, macOS 14.2+"
          },
          {
            "Atributo": "Precio",
            "LocalBrief": "Gratis para empezar; compra única Pro"
          },
          {
            "Atributo": "Autor",
            "LocalBrief": "CodeCocoa"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-localbrief",
        "title": "Qué hace LocalBrief",
        "content": [
          "**LocalBrief graba reuniones y las convierte en transcripciones, resúmenes y tareas en tu iPhone, iPad o Mac.** Según la web, la app de Mac graba tu micrófono y el audio remoto del sistema en pistas separadas mediante el Core Audio Process Tap de Apple, de modo que ningún bot se une a la llamada; en iPhone graba con la pantalla bloqueada y funciona con kits inalámbricos de dos micrófonos.",
          "La web también lista subtítulos en directo sin conexión cada pocos segundos, cuatro plantillas de resumen (reunión, entrevista, uno a uno, clase), etiquetas de hablante, un glosario de términos del sector, exportación a Markdown o PDF en A4 y Ask My Meetings, que responde preguntas sobre tu archivo con citas de la sesión de origen."
        ]
      },
      "details": {
        "id": "models-and-data-flow",
        "title": "Modelos y flujo de datos",
        "content": [
          "**LocalBrief mantiene todo el proceso en el dispositivo: la voz a texto, el modelo de lenguaje que redacta los resúmenes y la búsqueda entre reuniones se ejecutan en local, según la política de privacidad.** Los modelos son lanzamientos de pesos abiertos que descargas una vez, y la política dice que la app no tiene inicio de sesión ni servidores de telemetría externos.",
          "PromptQuorum no instaló LocalBrief ni ejecutó sus modelos."
        ],
        "columns": [
          "Elemento",
          "Qué dice el proyecto"
        ],
        "rows": [
          {
            "Elemento": "Modelos de voz",
            "Qué dice el proyecto": "SenseVoice y Whisper Small (gratis); Whisper Large-v3-Turbo (Pro); 99 idiomas"
          },
          {
            "Elemento": "Modelos de lenguaje",
            "Qué dice el proyecto": "Qwen3.5 0.8B (gratis); 2B y 4B (Pro); importación de .gguf propio"
          },
          {
            "Elemento": "Etiquetas de hablante",
            "Qué dice el proyecto": "Diarización 3D-Speaker sin conexión (Pro)"
          },
          {
            "Elemento": "Búsqueda",
            "Qué dice el proyecto": "Ask My Meetings: recuperación local con citas de origen (Pro)"
          },
          {
            "Elemento": "Sincronización (opcional)",
            "Qué dice el proyecto": "iCloud privado, o transferencia por Wi-Fi local con código de 6 dígitos (Pro)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según la política de privacidad, LocalBrief no recopila, sube, almacena, rastrea ni vende tus grabaciones, transcripciones o resúmenes, no exige inicio de sesión y no incluye SDK de analíticas ni rastreadores publicitarios de terceros.** La política nombra tres usos de la red: descargas de modelos que tú inicias desde espejos públicos (Hugging Face y hf-mirror), sincronización opcional con iCloud privado y transferencia por Wi-Fi local entre tus propios dispositivos."
        ],
        "items": [
          "Permisos que nombra la política: el micrófono, la captura de audio del sistema en el Mac mediante el Core Audio Process Tap de Apple y la red local para la transferencia por Wi-Fi entre iPhone y Mac.",
          "La sincronización con iCloud privado guarda los registros en tu propio contenedor de iCloud mediante Apple CloudKit; la política dice que el desarrollador no tiene acceso a esos datos.",
          "La compra Pro la procesa Apple a través de App Store; la política dice que el desarrollador nunca recibe datos de tarjeta ni de facturación.",
          "Puedes exportar un ZIP verificado con SHA-256 de audio, transcripciones y resúmenes, y borrar sesiones o la app elimina los archivos locales, según la política.",
          "Los términos te hacen único responsable de las leyes locales de grabación y de obtener el consentimiento de los participantes cuando sea necesario, y advierten de que las transcripciones y los resúmenes pueden contener inexactitudes, por lo que los datos legales, financieros o clínicos críticos deben contrastarse con el audio.",
          "La política y los términos no nombran dirección, país ni ley aplicable, y el software es de código cerrado, por lo que estas afirmaciones no pueden comprobarse en el código. PromptQuorum no inspeccionó el tráfico de red."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LocalBrief frente a las alternativas",
        "content": [
          "Estas herramientas de reuniones y transcripción también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela cuando",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "LocalBrief",
            "Elígela cuando": "Quieres una grabadora de reuniones sin conexión de código cerrado para iPhone y Mac con nivel gratuito",
            "Precio": "Gratis para empezar; compra única Pro"
          },
          {
            "Herramienta": "[MacParakeet](/es/power-local-llm/macparakeet-review)",
            "Elígela cuando": "Quieres una app de Mac gratuita y de código abierto para dictado y grabación de reuniones con modelos de voz locales",
            "Precio": "Gratis; GPL-3.0"
          },
          {
            "Herramienta": "[Meetily](/es/power-local-llm/meetily-review)",
            "Elígela cuando": "Quieres un asistente de reuniones de código abierto con transcripción y resúmenes locales para Mac, Windows y Linux",
            "Precio": "Community Edition gratis; MIT; nivel Pro de pago"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿LocalBrief es gratis?",
            "a": "La web lista un nivel gratuito con grabación sin conexión, subtítulos en directo, transcripción con Whisper Small y el modelo de lenguaje más pequeño, y una compra única Pro que desbloquea los modelos más grandes y extras en iPhone, iPad y Mac; no menciona suscripción. El precio actual aparece en la web y en App Store."
          },
          {
            "q": "¿LocalBrief funciona sin conexión?",
            "a": "Según la web y la política, sí: una vez descargados los modelos, la grabación, la transcripción, los resúmenes y la búsqueda funcionan sin red, incluso en modo avión. Los modelos se descargan una vez, cuando tú lo decides."
          },
          {
            "q": "¿Es legal grabar reuniones con LocalBrief?",
            "a": "Depende de dónde estéis tú y los demás participantes. Los Términos de uso te hacen único responsable de cumplir las leyes locales de grabación y de obtener el consentimiento cuando sea necesario, y la captura «sin bot» no cambia eso. Esto no es asesoramiento legal; consulta a un abogado si tienes dudas."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "LocalBrief encaja con usuarios de iPhone y Mac que quieren grabar y resumir reuniones con modelos en el dispositivo, sin cuenta, y que aceptan software de código cerrado.",
          "Las reservas: es de código cerrado y no hay repositorio que inspeccionar, los modelos más grandes, las etiquetas de hablante y Ask My Meetings requieren la compra Pro, la app de Mac necesita macOS 14.2 o posterior, apareció por primera vez en App Store el 7 de diciembre de 2026 y su trayectoria es corta, el consentimiento para grabar es tu responsabilidad y no se probó en la práctica."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de LocalBrief](https://localbrief.codecocoa.com/index_es.html) — descripción del producto, funciones y niveles de precio.",
          "[Política de privacidad](https://localbrief.codecocoa.com/privacy_es.html) — qué se ejecuta en el dispositivo y qué sale de él, fechada en diciembre de 2026.",
          "[Términos de uso](https://localbrief.codecocoa.com/terms_es.html) — términos de licencia, consentimiento para grabar y salida de la IA, fechados en diciembre de 2026.",
          "[Guía de inicio rápido](https://localbrief.codecocoa.com/guide_es.html) — descargas de modelos y pasos de configuración.",
          "[Ficha de App Store](https://apps.apple.com/us/app/localbrief-offline-ai-notes/id6843663380) — versión 1.4.0, fechas de publicación, requisitos de plataforma y precio."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de MacParakeet](/es/power-local-llm/macparakeet-review) — una app de Mac gratuita para dictado y grabación de reuniones.",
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
    "heroImage": "/images/localbrief-review-hero-fr.webp",
    "title": "Test de LocalBrief : enregistreur de réunions IA hors ligne pour iPhone et Mac avec transcription et synthèses sur l’appareil",
    "seoTitle": "Test de LocalBrief : notes de réunion IA hors ligne, iPhone et Mac",
    "intro": "LocalBrief est un enregistreur de réunions pour iPhone, iPad et Mac qui, selon son site, transcrit, résume et interroge vos réunions avec des modèles exécutés sur votre appareil, sans compte et sans envoi de données. C’est un logiciel à code fermé de CodeCocoa, gratuit pour commencer, avec un achat unique Pro. Ce test couvre les modèles, le flux de données, ce que Pro débloque et la question du consentement à l’enregistrement.",
    "metaDescription": "LocalBrief est un enregistreur de réunions IA hors ligne pour iPhone et Mac : transcription et synthèses sur l’appareil, sans compte, niveau gratuit et Pro en achat unique. Modèles, confidentialité et limites vérifiés.",
    "twitterDescription": "Test de LocalBrief : enregistreur de réunions hors ligne pour iPhone et Mac avec transcription et synthèses sur l’appareil, sans compte selon sa politique ; code fermé. Sources vérifiées, non testé en pratique.",
    "audience": "Utilisateurs d’iPhone et de Mac qui enregistrent des réunions, entretiens ou cours et veulent la transcription et les synthèses sur l’appareil, et doivent savoir ce qui reste en local, ce qu’ajoute Pro et qui est responsable du consentement à l’enregistrement.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "localbrief review",
    "targetKeywords": [
      "test localbrief",
      "localbrief enregistreur de réunions ia hors ligne",
      "transcription de réunions hors ligne iphone mac",
      "appli de notes de réunion sur l’appareil",
      "localbrief confidentialité"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LocalBrief est un enregistreur de réunions à code fermé pour iPhone, iPad et Mac (iOS 17 ou plus récent, macOS 14.2 ou plus récent) qui, selon son site et sa politique de confidentialité, enregistre, transcrit en 99 langues, rédige des synthèses et répond à des questions sur vos réunions avec des modèles exécutés sur l’appareil, sans compte et sans télémétrie.** Les modèles sont téléchargés une fois depuis des miroirs publics ; la synchronisation iCloud privé et la synchronisation Wi-Fi locale sont facultatives. L’appli est gratuite pour commencer et un achat unique Pro débloque les modèles plus grands et des extras ; les conditions vous rendent responsable du consentement à l’enregistrement, et ce test repose sur le site, les politiques et la fiche App Store, pas sur un test pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "LocalBrief traite-t-il les réunions sur l’appareil ?",
        "answer": "Oui, selon sa politique de confidentialité : l’enregistrement, la reconnaissance vocale, les synthèses par un modèle de langage local et la recherche entre réunions s’exécutent sur votre appareil Apple, et l’appli n’a ni connexion ni outil d’analyse tiers. Les modèles vocaux et de langage sont téléchargés une fois, quand vous le décidez, depuis des miroirs open source publics comme Hugging Face.",
        "bullets": [
          "Code fermé ; sous licence via l’App Store avec le CLUF standard d’Apple, gratuit pour commencer avec un achat unique Pro.",
          "iPhone et iPad exigent iOS 17 ou plus récent ; l’appli Mac exige macOS 14.2 ou plus récent, selon la fiche App Store.",
          "Dernière version lue : 1.4.0, publiée le 20 décembre 2026."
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
        "label": "Obtenir LocalBrief",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait l’appli",
        "anchor": "what-is-localbrief"
      },
      {
        "label": "Éditions et IA",
        "anchor": "models-and-data-flow"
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
            "text": "LocalBrief est un enregistreur de réunions hors ligne à code fermé pour iPhone, iPad et Mac qui transcrit, résume et interroge vos réunions avec des modèles sur l’appareil."
          },
          {
            "type": "plain-terms",
            "text": "Vous enregistrez une réunion sur l’iPhone ou le Mac ; sur Mac, l’appli capte votre micro et le son distant de l’appel sur des pistes séparées, sans robot de réunion. Des modèles vocaux transforment l’audio en transcription, un petit modèle de langage rédige une synthèse avec les actions, et vous pouvez poser des questions sur les réunions passées, le tout sur l’appareil selon la politique."
          }
        ],
        "items": [
          "Enregistreur de réunions pour iPhone et iPad (iOS 17 ou plus récent) et Mac (macOS 14.2 ou plus récent) ; code fermé, sans compte, gratuit pour commencer, achat unique Pro.",
          "Selon le site et la politique de confidentialité, l’enregistrement, la transcription en 99 langues, les synthèses et la recherche entre réunions s’exécutent sur l’appareil, sans télémétrie, sans SDK d’analyse et sans connexion.",
          "Les modèles vocaux (SenseVoice, Whisper) et les modèles de langage Qwen3.5 sont téléchargés une fois depuis des miroirs publics ; le site présente les plus petits modèles comme gratuits et les plus grands, l’identification des locuteurs et Ask My Meetings sous Pro ; iCloud et la synchronisation Wi-Fi locale sont facultatifs.",
          "La capture sans robot est l’atout principal, mais les conditions vous rendent responsable du consentement à l’enregistrement selon la loi locale et préviennent que la sortie de l’IA peut contenir des inexactitudes."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir LocalBrief",
        "content": [
          "**Installez LocalBrief depuis l’App Store sur iPhone, iPad ou Mac.** Une seule fiche couvre les trois : le site décrit un achat universel unique, et l’App Store indique iOS 17.0 ou plus récent et macOS 14.2 ou plus récent. Selon le guide de démarrage rapide, les modèles vocaux et de langage sont des téléchargements distincts dans l’appli."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[localbrief.codecocoa.com](https://localbrief.codecocoa.com/index_fr.html)"
          },
          {
            "Élément": "App Store",
            "Lien": "[App Store](https://apps.apple.com/us/app/localbrief-offline-ai-notes/id6843663380)"
          },
          {
            "Élément": "Licence",
            "Lien": "[Licence](https://localbrief.codecocoa.com/terms_fr.html)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation](https://localbrief.codecocoa.com/guide_fr.html)"
          }
        ],
        "note": "Les Conditions d’utilisation concèdent LocalBrief sous licence via l’Apple App Store avec le CLUF standard d’Apple. Le site présente un niveau gratuit et un achat universel Pro unique ; le prix actuel figure sur le site et dans l’App Store."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "LocalBrief"
        ],
        "rows": [
          {
            "Critère": "Version",
            "LocalBrief": "1.4.0"
          },
          {
            "Critère": "Publiée le",
            "LocalBrief": "20 décembre 2026"
          },
          {
            "Critère": "Dernière mise à jour",
            "LocalBrief": "Fiche App Store 20 décembre 2026"
          },
          {
            "Critère": "Licence",
            "LocalBrief": "Propriétaire (CLUF standard d’Apple)"
          },
          {
            "Critère": "Plateforme",
            "LocalBrief": "iOS 17+, iPadOS, macOS 14.2+"
          },
          {
            "Critère": "Prix",
            "LocalBrief": "Gratuit pour commencer ; achat unique Pro"
          },
          {
            "Critère": "Auteur",
            "LocalBrief": "CodeCocoa"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-localbrief",
        "title": "Ce que fait LocalBrief",
        "content": [
          "**LocalBrief enregistre les réunions et en tire des transcriptions, des synthèses et des actions sur votre iPhone, iPad ou Mac.** Selon le site, l’appli Mac enregistre votre micro et le son système distant sur des pistes séparées via le Core Audio Process Tap d’Apple, de sorte qu’aucun robot ne rejoint l’appel ; sur iPhone, elle enregistre écran verrouillé et fonctionne avec des kits sans fil à deux micros.",
          "Le site indique aussi des sous-titres en direct hors ligne toutes les quelques secondes, quatre modèles de synthèse (réunion, entretien, tête-à-tête, cours), l’identification des locuteurs, un glossaire de termes métier, l’export en Markdown ou en PDF A4 et Ask My Meetings, qui répond à des questions sur vos archives avec des citations de la séance d’origine."
        ]
      },
      "details": {
        "id": "models-and-data-flow",
        "title": "Modèles et flux de données",
        "content": [
          "**LocalBrief garde toute la chaîne sur l’appareil : la reconnaissance vocale, le modèle de langage qui rédige les synthèses et la recherche entre réunions s’exécutent en local, selon la politique de confidentialité.** Les modèles sont des publications à poids ouverts que vous téléchargez une fois, et la politique indique que l’appli n’a ni connexion ni serveur de télémétrie externe.",
          "PromptQuorum n’a pas installé LocalBrief ni exécuté ses modèles."
        ],
        "columns": [
          "Élément",
          "Selon le projet"
        ],
        "rows": [
          {
            "Élément": "Modèles vocaux",
            "Selon le projet": "SenseVoice et Whisper Small (gratuit) ; Whisper Large-v3-Turbo (Pro) ; 99 langues"
          },
          {
            "Élément": "Modèles de langage",
            "Selon le projet": "Qwen3.5 0.8B (gratuit) ; 2B et 4B (Pro) ; import de .gguf personnel"
          },
          {
            "Élément": "Identification des locuteurs",
            "Selon le projet": "Diarisation 3D-Speaker hors ligne (Pro)"
          },
          {
            "Élément": "Recherche",
            "Selon le projet": "Ask My Meetings : recherche locale avec citations des sources (Pro)"
          },
          {
            "Élément": "Synchronisation (facultative)",
            "Selon le projet": "iCloud privé, ou transfert Wi-Fi local avec code à 6 chiffres (Pro)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon la politique de confidentialité, LocalBrief ne collecte, n’envoie, ne stocke, ne suit ni ne vend vos enregistrements, transcriptions ou synthèses, n’exige aucune connexion et n’inclut ni SDK d’analyse ni traceur publicitaire tiers.** La politique cite trois usages du réseau : les téléchargements de modèles que vous lancez depuis des miroirs publics (Hugging Face et hf-mirror), la synchronisation facultative iCloud privé et le transfert Wi-Fi local entre vos propres appareils."
        ],
        "items": [
          "Autorisations citées par la politique : le micro, la capture audio système sur Mac via le Core Audio Process Tap d’Apple et le réseau local pour le transfert Wi-Fi entre iPhone et Mac.",
          "La synchronisation iCloud privé stocke les données dans votre propre conteneur iCloud via Apple CloudKit ; la politique indique que le développeur n’y a pas accès.",
          "L’achat Pro est traité par Apple via l’App Store ; la politique indique que le développeur ne reçoit jamais de données de carte ni de facturation.",
          "Vous pouvez exporter un ZIP vérifié par SHA-256 contenant l’audio, les transcriptions et les synthèses, et supprimer des séances ou l’appli efface les fichiers locaux, selon la politique.",
          "Les conditions vous rendent seul responsable du respect des lois locales sur l’enregistrement et de l’obtention du consentement des participants lorsqu’il est requis, et préviennent que les transcriptions et synthèses peuvent contenir des inexactitudes, de sorte que les informations juridiques, financières ou cliniques critiques doivent être vérifiées avec l’audio.",
          "La politique et les conditions ne citent ni adresse, ni pays, ni droit applicable, et le logiciel est à code fermé, si bien que ces déclarations ne peuvent pas être vérifiées dans le code. PromptQuorum n’a pas inspecté le trafic réseau."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LocalBrief face aux alternatives",
        "content": [
          "Ces outils de réunion et de transcription figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "LocalBrief",
            "À choisir si": "Vous voulez un enregistreur de réunions hors ligne à code fermé pour iPhone et Mac avec un niveau gratuit",
            "Prix": "Gratuit pour commencer ; achat unique Pro"
          },
          {
            "Outil": "[MacParakeet](/fr/power-local-llm/macparakeet-review)",
            "À choisir si": "Vous voulez une appli Mac gratuite et open source pour la dictée et l’enregistrement de réunions avec des modèles vocaux locaux",
            "Prix": "Gratuit ; GPL-3.0"
          },
          {
            "Outil": "[Meetily](/fr/power-local-llm/meetily-review)",
            "À choisir si": "Vous voulez un assistant de réunion open source avec transcription et synthèses locales pour Mac, Windows et Linux",
            "Prix": "Community Edition gratuite ; MIT ; niveau Pro payant"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "LocalBrief est-il gratuit ?",
            "a": "Le site présente un niveau gratuit avec enregistrement hors ligne, sous-titres en direct, transcription Whisper Small et le plus petit modèle de langage, et un achat unique Pro qui débloque les modèles plus grands et des extras sur iPhone, iPad et Mac ; il ne mentionne aucun abonnement. Le prix actuel figure sur le site et dans l’App Store."
          },
          {
            "q": "LocalBrief fonctionne-t-il hors ligne ?",
            "a": "Selon le site et la politique, oui : une fois les modèles téléchargés, l’enregistrement, la transcription, les synthèses et la recherche fonctionnent sans réseau, même en mode avion. Les modèles sont téléchargés une fois, quand vous le décidez."
          },
          {
            "q": "Est-il légal d’enregistrer des réunions avec LocalBrief ?",
            "a": "Cela dépend de l’endroit où vous et les autres participants vous trouvez. Les Conditions d’utilisation vous rendent seul responsable du respect des lois locales sur l’enregistrement et de l’obtention du consentement lorsqu’il est requis, et la capture « sans robot » n’y change rien. Ceci ne constitue pas un conseil juridique ; en cas de doute, consultez un avocat."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "LocalBrief convient aux utilisateurs d’iPhone et de Mac qui veulent enregistrer et résumer des réunions avec des modèles sur l’appareil, sans compte, et qui acceptent un logiciel à code fermé.",
          "Les réserves : il est à code fermé, sans dépôt à examiner, les modèles plus grands, l’identification des locuteurs et Ask My Meetings exigent l’achat Pro, l’appli Mac demande macOS 14.2 ou plus récent, il est apparu sur l’App Store le 7 décembre 2026 et son historique est donc court, le consentement à l’enregistrement relève de vous, et il n’a pas été testé en pratique."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de LocalBrief](https://localbrief.codecocoa.com/index_fr.html) — description du produit, fonctions et niveaux tarifaires.",
          "[Politique de confidentialité](https://localbrief.codecocoa.com/privacy_fr.html) — ce qui s’exécute sur l’appareil et ce qui en sort, datée de décembre 2026.",
          "[Conditions d’utilisation](https://localbrief.codecocoa.com/terms_fr.html) — conditions de licence, de consentement à l’enregistrement et de sortie de l’IA, datées de décembre 2026.",
          "[Guide de démarrage rapide](https://localbrief.codecocoa.com/guide_fr.html) — téléchargements de modèles et étapes de configuration.",
          "[Fiche App Store](https://apps.apple.com/us/app/localbrief-offline-ai-notes/id6843663380) — version 1.4.0, dates de publication, configuration requise et prix."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test de MacParakeet](/fr/power-local-llm/macparakeet-review) — une appli Mac gratuite pour la dictée et l’enregistrement de réunions.",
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
    "heroImage": "/images/localbrief-review-hero-ja.webp",
    "title": "LocalBriefレビュー：iPhoneとMacで使える、端末内で文字起こしと要約を行うオフラインAI会議レコーダー",
    "seoTitle": "LocalBriefレビュー：iPhone・Mac向けオフラインAI会議ノート",
    "intro": "LocalBriefは、iPhone、iPad、Mac向けの会議レコーダーで、公式サイトによると、アカウントなし・アップロードなしで、端末上のモデルで会議の文字起こし、要約、検索を行います。CodeCocoaのクローズドソースのソフトウェアで、無料で始められ、Proは買い切りです。このレビューでは、モデル、データの流れ、Proで解放される機能、録音の同意の問題を扱います。",
    "metaDescription": "LocalBriefはiPhoneとMac向けのオフラインAI会議レコーダー。端末内で文字起こしと要約を行い、アカウント不要、無料枠と買い切りのPro。モデル、プライバシー、制約を確認しました。",
    "twitterDescription": "LocalBriefレビュー：iPhoneとMac向けのオフライン会議レコーダー。端末内で文字起こしと要約を行い、ポリシーによればアカウント不要。クローズドソース。情報源を確認済みで、実機テストは行っていません。",
    "audience": "会議、インタビュー、講義を録音し、文字起こしと要約を端末上で行いたいiPhoneとMacのユーザーで、何がローカルに残り、Proで何が加わり、録音の同意の責任が誰にあるかを知りたい方。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "localbrief review",
    "targetKeywords": [
      "localbrief レビュー",
      "localbrief オフライン AI 会議レコーダー",
      "オフライン 会議 文字起こし iphone mac",
      "端末内 会議ノート アプリ",
      "localbrief プライバシー"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LocalBriefは、iPhone、iPad、Mac（iOS 17以降、macOS 14.2以降）向けのクローズドソースの会議レコーダーで、公式サイトとプライバシーポリシーによると、録音、99言語の文字起こし、要約の作成、会議横断の質問応答を、端末上で動くモデルで、アカウントなし・テレメトリなしで行います。** モデルは公開ミラーから一度だけダウンロードされ、プライベートiCloud同期とローカルWi-Fi同期は任意です。アプリは無料で始められ、買い切りのProで大きなモデルや追加機能が使えるようになります。利用規約は録音の同意の責任を利用者に負わせており、このレビューはサイト、ポリシー、App Storeの掲載情報に基づき、実機テストは行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "LocalBriefは会議を端末上で処理しますか？",
        "answer": "はい。プライバシーポリシーによると、録音、音声認識、ローカル言語モデルによる要約、会議横断の検索はお使いのApple端末上で動き、アプリにはサインインもサードパーティの解析もありません。音声モデルと言語モデルは、利用者が選んだときに一度だけ、Hugging Faceなどの公開オープンソースミラーからダウンロードされます。",
        "bullets": [
          "クローズドソースで、AppleのApp Store標準EULAに基づいて提供され、無料で始められ、Proは買い切りです。",
          "App Storeの掲載情報によると、iPhoneとiPadはiOS 17以降、Mac版はmacOS 14.2以降が必要です。",
          "確認した最新バージョン：1.4.0（2026年12月20日公開）。"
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
        "label": "LocalBriefの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-localbrief"
      },
      {
        "label": "エディションとAI",
        "anchor": "models-and-data-flow"
      },
      {
        "label": "プライバシーと制約",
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
            "text": "LocalBriefは、iPhone、iPad、Mac向けのクローズドソースのオフライン会議レコーダーで、端末内のモデルで会議の文字起こし、要約、検索を行います。"
          },
          {
            "type": "plain-terms",
            "text": "iPhoneまたはMacで会議を録音します。Macではボットなしで、自分のマイクと通話相手の音声を別トラックに記録します。音声モデルが文字起こしを作り、小さな言語モデルがアクションアイテム付きの要約を書き、過去の会議についても質問できます。ポリシーによれば、すべて端末上で行われます。"
          }
        ],
        "items": [
          "iPhoneとiPad（iOS 17以降）およびMac（macOS 14.2以降）向けの会議レコーダー。クローズドソース、アカウント不要、無料で開始でき、Proは買い切りです。",
          "公式サイトとプライバシーポリシーによると、録音、99言語の文字起こし、要約、会議横断の検索は端末上で動き、テレメトリ、解析SDK、サインインはありません。",
          "音声モデル（SenseVoice、Whisper）とQwen3.5言語モデルは公開ミラーから一度だけダウンロードされます。サイトは小さなモデルを無料、大きなモデル、話者ラベル、Ask My MeetingsをProとしています。iCloudとローカルWi-Fi同期は任意です。",
          "ボットなしで録音できる点が最大の魅力ですが、規約は現地の法律に基づく録音の同意の責任を利用者に負わせ、AIの出力には不正確な点が含まれ得ると注意しています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "LocalBriefを入手する",
        "content": [
          "**LocalBriefはiPhone、iPad、MacのApp Storeからインストールします。** 掲載は1つで3つの端末をカバーします。サイトは買い切りのユニバーサル購入を説明し、App StoreはiOS 17.0以降とmacOS 14.2以降を示しています。クイックスタートガイドによると、音声モデルと言語モデルはアプリ内で別途ダウンロードします。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[localbrief.codecocoa.com](https://localbrief.codecocoa.com/index_ja.html)"
          },
          {
            "項目": "App Store",
            "リンク": "[App Store](https://apps.apple.com/us/app/localbrief-offline-ai-notes/id6843663380)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[ライセンス](https://localbrief.codecocoa.com/terms_ja.html)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[ドキュメント](https://localbrief.codecocoa.com/guide_ja.html)"
          }
        ],
        "note": "利用規約は、LocalBriefをApple App Storeを通じてAppleの標準EULAに基づき提供するとしています。サイトは無料のスターターと買い切りのProユニバーサル購入を挙げており、現在の価格はサイトとApp Storeに表示されています。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "LocalBrief"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "LocalBrief": "1.4.0"
          },
          {
            "項目": "公開日",
            "LocalBrief": "2026年12月20日"
          },
          {
            "項目": "最終更新",
            "LocalBrief": "App Store掲載情報 2026年12月20日"
          },
          {
            "項目": "ライセンス",
            "LocalBrief": "プロプライエタリ（Apple標準EULA）"
          },
          {
            "項目": "プラットフォーム",
            "LocalBrief": "iOS 17以降、iPadOS、macOS 14.2以降"
          },
          {
            "項目": "価格",
            "LocalBrief": "無料で開始、Proは買い切り"
          },
          {
            "項目": "作者",
            "LocalBrief": "CodeCocoa"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-localbrief",
        "title": "LocalBriefでできること",
        "content": [
          "**LocalBriefは会議を録音し、iPhone、iPad、Mac上で文字起こし、要約、アクションアイテムにします。** 公式サイトによると、Mac版はAppleのCore Audio Process Tapで自分のマイクと相手側のシステム音声を別トラックに録音するため、通話にボットは参加せず、iPhoneでは画面ロック中も録音でき、2マイクのワイヤレスキットにも対応します。",
          "サイトには、数秒ごとのオフラインのライブ字幕、4種類の要約テンプレート（会議、インタビュー、1対1、講義）、話者ラベル、専門用語の用語集、MarkdownまたはA4のPDFへの書き出し、元のセッションへの引用付きでアーカイブ全体に質問できるAsk My Meetingsも挙げられています。"
        ]
      },
      "details": {
        "id": "models-and-data-flow",
        "title": "モデルとデータの流れ",
        "content": [
          "**LocalBriefはパイプライン全体を端末上に置きます。プライバシーポリシーによると、音声認識、要約を書く言語モデル、会議横断の検索はすべてローカルで動きます。** モデルはオープンウェイトの公開物で、一度ダウンロードします。ポリシーによれば、アプリにはサインインも外部のテレメトリサーバーもありません。",
          "PromptQuorumはLocalBriefをインストールせず、そのモデルも実行していません。"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明"
        ],
        "rows": [
          {
            "項目": "音声モデル",
            "プロジェクトの説明": "SenseVoiceとWhisper Small（無料）、Whisper Large-v3-Turbo（Pro）、99言語"
          },
          {
            "項目": "言語モデル",
            "プロジェクトの説明": "Qwen3.5 0.8B（無料）、2Bと4B（Pro）、独自の.ggufのインポート"
          },
          {
            "項目": "話者ラベル",
            "プロジェクトの説明": "オフラインの3D-Speaker話者分離（Pro）"
          },
          {
            "項目": "検索",
            "プロジェクトの説明": "Ask My Meetings：出典付きのローカル検索（Pro）"
          },
          {
            "項目": "同期（任意）",
            "プロジェクトの説明": "プライベートiCloud、または6桁コードのローカルWi-Fi転送（Pro）"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**プライバシーポリシーによると、LocalBriefは録音、文字起こし、要約を収集、アップロード、保存、追跡、販売せず、サインインを必要とせず、サードパーティの解析SDKや広告トラッカーを含みません。** ポリシーはネットワークの用途を3つ挙げています。利用者が開始する公開ミラー（Hugging Faceとhf-mirror）からのモデルのダウンロード、任意のプライベートiCloud同期、自分の端末間のローカルWi-Fi転送です。"
        ],
        "items": [
          "ポリシーが挙げる権限は、マイク、MacでのAppleのCore Audio Process Tapによるシステム音声のキャプチャ、iPhoneとMac間のWi-Fi転送のためのローカルネットワークです。",
          "プライベートiCloud同期は、Apple CloudKitを通じて利用者自身のiCloudコンテナにデータを保存します。ポリシーによれば、開発者はそのデータにアクセスできません。",
          "Proの購入はApp Storeを通じてAppleが処理します。ポリシーによれば、開発者がカード情報や請求情報を受け取ることはありません。",
          "ポリシーによると、音声、文字起こし、要約をSHA-256で検証されたZIPとして書き出せ、セッションやアプリを削除するとローカルのファイルも削除されます。",
          "規約は、現地の録音に関する法律の順守と、必要な場合の参加者の同意の取得について利用者だけに責任を負わせ、文字起こしや要約に不正確な点が含まれ得るため、法務、財務、医療上の重要な事項は音声で確認するよう注意しています。",
          "ポリシーと規約には住所、国、準拠法の記載がなく、ソフトウェアはクローズドソースのため、これらの記述をコードで確認することはできません。PromptQuorumはネットワーク通信を検査していません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LocalBriefと代替ツールの比較",
        "content": [
          "次の会議・文字起こしツールもディレクトリに掲載しています。"
        ],
        "columns": [
          "ツール",
          "こんなときに",
          "価格"
        ],
        "rows": [
          {
            "ツール": "LocalBrief",
            "こんなときに": "無料枠のあるiPhoneとMac向けのクローズドソースのオフライン会議レコーダーが欲しい",
            "価格": "無料で開始、Proは買い切り"
          },
          {
            "ツール": "[MacParakeet](/ja/power-local-llm/macparakeet-review)",
            "こんなときに": "ローカル音声モデルで音声入力と会議録音ができる、無料のオープンソースMacアプリが欲しい",
            "価格": "無料、GPL-3.0"
          },
          {
            "ツール": "[Meetily](/ja/power-local-llm/meetily-review)",
            "こんなときに": "Mac、Windows、Linuxでローカルの文字起こしと要約ができるオープンソースの会議アシスタントが欲しい",
            "価格": "Community Editionは無料、MIT、有料のProあり"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "LocalBriefは無料ですか？",
            "a": "サイトは、オフライン録音、ライブ字幕、Whisper Smallの文字起こし、最小の言語モデルが使える無料のスターターと、iPhone、iPad、Macで大きなモデルや追加機能が使えるようになる買い切りのProを挙げています。サブスクリプションの記載はありません。現在の価格はサイトとApp Storeに表示されています。"
          },
          {
            "q": "LocalBriefはオフラインで動きますか？",
            "a": "サイトとポリシーによると、はい。モデルのダウンロード後は、録音、文字起こし、要約、検索がネットワークなしで、機内モードでも動きます。モデルは利用者が選んだときに一度だけダウンロードされます。"
          },
          {
            "q": "LocalBriefで会議を録音するのは合法ですか？",
            "a": "利用者や他の参加者がどこにいるかによります。利用規約は、現地の録音に関する法律の順守と、必要な場合の同意の取得について利用者だけに責任を負わせており、「ボットなし」の録音でもそれは変わりません。法的助言ではありません。不明な場合は弁護士にご相談ください。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "LocalBriefは、アカウントなしで端末内のモデルを使って会議を録音、要約したく、クローズドソースのソフトウェアを受け入れられるiPhoneとMacのユーザーに向いています。",
          "留意点：クローズドソースで確認できるリポジトリがないこと、大きなモデル、話者ラベル、Ask My MeetingsにはProの購入が必要なこと、Mac版はmacOS 14.2以降が必要なこと、2026年12月7日にApp Storeに初登場したため実績が短いこと、録音の同意は利用者の責任であること、そして実機テストを行っていないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[LocalBriefのサイト](https://localbrief.codecocoa.com/index_ja.html) — 製品の説明、機能、料金プラン。",
          "[プライバシーポリシー](https://localbrief.codecocoa.com/privacy_ja.html) — 端末上で動くものと端末の外に出るもの。2026年12月付。",
          "[利用規約](https://localbrief.codecocoa.com/terms_ja.html) — ライセンス、録音の同意、AI出力に関する条項。2026年12月付。",
          "[クイックスタートガイド](https://localbrief.codecocoa.com/guide_ja.html) — モデルのダウンロードとセットアップの手順。",
          "[App Storeの掲載情報](https://apps.apple.com/us/app/localbrief-offline-ai-notes/id6843663380) — バージョン1.4.0、公開日、対応環境、価格。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[MacParakeetレビュー](/ja/power-local-llm/macparakeet-review) — 音声入力と会議録音のための無料のMacアプリ。",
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
    "heroImage": "/images/localbrief-review-hero-zh.webp",
    "title": "LocalBrief 评测：适用于 iPhone 和 Mac 的离线 AI 会议录音工具，在设备上完成转写与摘要",
    "seoTitle": "LocalBrief 评测：iPhone 与 Mac 离线 AI 会议笔记",
    "intro": "LocalBrief 是适用于 iPhone、iPad 和 Mac 的会议录音工具，据其官网称，它用运行在设备上的模型转写、总结并检索会议，无需账号，也不上传数据。它是 CodeCocoa 的闭源软件，可免费开始，Pro 为一次性购买。本评测涵盖模型、数据流、Pro 解锁的内容以及录音同意问题。",
    "metaDescription": "LocalBrief 是适用于 iPhone 和 Mac 的离线 AI 会议录音工具：在设备上转写并生成摘要，无需账号，有免费版和一次性购买的 Pro。已核查模型、隐私与限制。",
    "twitterDescription": "LocalBrief 评测：适用于 iPhone 和 Mac 的离线会议录音工具，在设备上转写并生成摘要，据其政策无需账号；闭源。已核查来源，未实际上手测试。",
    "audience": "录制会议、访谈或课程，希望在设备上完成转写和摘要的 iPhone 与 Mac 用户，需要了解哪些数据留在本地、Pro 增加了什么，以及录音同意由谁负责。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "localbrief review",
    "targetKeywords": [
      "localbrief 评测",
      "localbrief 离线 AI 会议录音",
      "iphone mac 离线会议转写",
      "设备端会议笔记应用",
      "localbrief 隐私"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LocalBrief 是适用于 iPhone、iPad 和 Mac（iOS 17 或更高、macOS 14.2 或更高）的闭源会议录音工具，据其官网和隐私政策，它用运行在设备上的模型完成录音、99 种语言的转写、摘要生成和跨会议问答，无需账号，也没有遥测。** 模型从公开镜像下载一次；私人 iCloud 同步和本地 Wi-Fi 同步为可选。应用可免费开始，一次性购买 Pro 可解锁更大的模型和更多功能；条款把录音同意的责任放在用户身上，本评测基于官网、政策和 App Store 页面，而非实际上手测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "LocalBrief 在设备上处理会议吗？",
        "answer": "是的，据其隐私政策：录音、语音转文字、本地语言模型生成的摘要以及跨会议检索都在您的 Apple 设备上运行，应用没有登录，也没有第三方分析。语音模型和语言模型在您选择时从 Hugging Face 等公开开源镜像下载一次。",
        "bullets": [
          "闭源；通过 App Store 按 Apple 标准 EULA 授权，可免费开始，Pro 为一次性购买。",
          "据 App Store 页面，iPhone 和 iPad 需要 iOS 17 或更高；Mac 版需要 macOS 14.2 或更高。",
          "已读取的最新版本：1.4.0，发布于2026年12月20日。"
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
        "label": "获取 LocalBrief",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能概览",
        "anchor": "what-is-localbrief"
      },
      {
        "label": "版本与 AI",
        "anchor": "models-and-data-flow"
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
            "text": "LocalBrief 是适用于 iPhone、iPad 和 Mac 的闭源离线会议录音工具，用设备端模型转写、总结并检索会议。"
          },
          {
            "type": "plain-terms",
            "text": "您在 iPhone 或 Mac 上录制会议；在 Mac 上，它无需会议机器人，把您的麦克风和通话对方的声音录到不同音轨上。语音模型把音频转成文字，小型语言模型写出带待办事项的摘要，您还可以就过往会议提问，据政策这些都在设备上完成。"
          }
        ],
        "items": [
          "适用于 iPhone 和 iPad（iOS 17 或更高）及 Mac（macOS 14.2 或更高）的会议录音工具；闭源，无需账号，可免费开始，Pro 为一次性购买。",
          "据官网和隐私政策，录音、99 种语言的转写、摘要和跨会议检索都在设备上运行，没有遥测、分析 SDK 和登录。",
          "语音模型（SenseVoice、Whisper）和 Qwen3.5 语言模型从公开镜像下载一次；官网把最小的模型列为免费，把更大的模型、说话人标签和 Ask My Meetings 列在 Pro 下；iCloud 和本地 Wi-Fi 同步为可选。",
          "无机器人录音是主要卖点，但条款让您按当地法律对录音同意负责，并提醒 AI 输出可能包含不准确之处。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 LocalBrief",
        "content": [
          "**从 App Store 在 iPhone、iPad 或 Mac 上安装 LocalBrief。** 一个页面涵盖三者：官网介绍的是一次性通用购买，App Store 列出 iOS 17.0 或更高以及 macOS 14.2 或更高。据快速入门指南，语音模型和语言模型是应用内单独下载的。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[localbrief.codecocoa.com](https://localbrief.codecocoa.com/index.html)"
          },
          {
            "项目": "App Store",
            "链接": "[App Store](https://apps.apple.com/us/app/localbrief-offline-ai-notes/id6843663380)"
          },
          {
            "项目": "许可证",
            "链接": "[许可证](https://localbrief.codecocoa.com/terms.html)"
          },
          {
            "项目": "文档",
            "链接": "[文档](https://localbrief.codecocoa.com/guide.html)"
          }
        ],
        "note": "使用条款说明 LocalBrief 通过 Apple App Store 按 Apple 标准 EULA 授权。官网列出免费入门版和一次性购买的 Pro 通用版；当前价格显示在官网和 App Store 上。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "LocalBrief"
        ],
        "rows": [
          {
            "项目": "版本",
            "LocalBrief": "1.4.0"
          },
          {
            "项目": "发布日期",
            "LocalBrief": "2026年12月20日"
          },
          {
            "项目": "最近更新",
            "LocalBrief": "App Store 页面 2026年12月20日"
          },
          {
            "项目": "许可证",
            "LocalBrief": "专有（Apple 标准 EULA）"
          },
          {
            "项目": "平台",
            "LocalBrief": "iOS 17+、iPadOS、macOS 14.2+"
          },
          {
            "项目": "价格",
            "LocalBrief": "可免费开始；Pro 一次性购买"
          },
          {
            "项目": "作者",
            "LocalBrief": "CodeCocoa"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-localbrief",
        "title": "LocalBrief 的功能",
        "content": [
          "**LocalBrief 录制会议，并在您的 iPhone、iPad 或 Mac 上把它们变成转写文本、摘要和待办事项。** 据官网，Mac 版通过 Apple 的 Core Audio Process Tap 把您的麦克风和远端系统音频录到不同音轨，因此没有机器人加入通话；在 iPhone 上锁屏时也能录音，并支持双麦克风无线套装。",
          "官网还列出每隔几秒更新的离线实时字幕、四种摘要模板（会议、访谈、一对一、课程）、说话人标签、专业术语词汇表、导出为 Markdown 或 A4 PDF，以及 Ask My Meetings：它跨整个档案回答问题，并附上来源会话的引用。"
        ]
      },
      "details": {
        "id": "models-and-data-flow",
        "title": "模型与数据流",
        "content": [
          "**LocalBrief 把整条流程都放在设备上：据隐私政策，语音转文字、写摘要的语言模型和跨会议检索都在本地运行。** 这些模型是开放权重的发布版本，只需下载一次；政策称应用没有登录，也没有外部遥测服务器。",
          "PromptQuorum 没有安装 LocalBrief，也没有运行它的模型。"
        ],
        "columns": [
          "项目",
          "项目的说法"
        ],
        "rows": [
          {
            "项目": "语音模型",
            "项目的说法": "SenseVoice 和 Whisper Small（免费）；Whisper Large-v3-Turbo（Pro）；99 种语言"
          },
          {
            "项目": "语言模型",
            "项目的说法": "Qwen3.5 0.8B（免费）；2B 和 4B（Pro）；可导入自己的 .gguf"
          },
          {
            "项目": "说话人标签",
            "项目的说法": "离线 3D-Speaker 说话人分离（Pro）"
          },
          {
            "项目": "检索",
            "项目的说法": "Ask My Meetings：带来源引用的本地检索（Pro）"
          },
          {
            "项目": "同步（可选）",
            "项目的说法": "私人 iCloud，或 6 位代码的本地 Wi-Fi 传输（Pro）"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据隐私政策，LocalBrief 不收集、上传、存储、追踪或出售您的录音、转写文本或摘要，不要求登录，也不包含第三方分析 SDK 或广告追踪器。** 政策列出了三种网络用途：由您发起的从公开镜像（Hugging Face 和 hf-mirror）下载模型、可选的私人 iCloud 同步，以及您自己设备之间的本地 Wi-Fi 传输。"
        ],
        "items": [
          "政策列出的权限：麦克风、Mac 上通过 Apple 的 Core Audio Process Tap 捕获系统音频，以及用于 iPhone 与 Mac 之间 Wi-Fi 传输的本地网络。",
          "私人 iCloud 同步通过 Apple CloudKit 把记录存放在您自己的 iCloud 容器中；政策称开发者无法访问这些数据。",
          "Pro 购买由 Apple 通过 App Store 处理；政策称开发者从不接收银行卡或账单数据。",
          "据政策，您可以导出经 SHA-256 校验的 ZIP，内含音频、转写文本和摘要，删除会话或应用会移除本地文件。",
          "条款让您独自负责遵守当地录音法律，并在需要时取得参与者同意，同时提醒转写文本和摘要可能包含不准确之处，因此重要的法律、财务或医疗细节应对照音频核实。",
          "政策和条款没有写明地址、国家或适用法律，软件又是闭源的，所以这些说法无法在代码中核实。PromptQuorum 没有检查网络流量。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LocalBrief 与替代方案对比",
        "content": [
          "以下会议与转写工具也收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合选它的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "LocalBrief",
            "适合选它的情况": "您想要一款带免费版、适用于 iPhone 和 Mac 的闭源离线会议录音工具",
            "价格": "可免费开始；Pro 一次性购买"
          },
          {
            "工具": "[MacParakeet](/zh/power-local-llm/macparakeet-review)",
            "适合选它的情况": "您想要一款用本地语音模型做听写和会议录音的免费开源 Mac 应用",
            "价格": "免费；GPL-3.0"
          },
          {
            "工具": "[Meetily](/zh/power-local-llm/meetily-review)",
            "适合选它的情况": "您想要一款在 Mac、Windows 和 Linux 上做本地转写和摘要的开源会议助手",
            "价格": "社区版免费；MIT；付费 Pro 版"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "LocalBrief 免费吗？",
            "a": "官网列出一个免费入门版，含离线录音、实时字幕、Whisper Small 转写和最小的语言模型，以及一次性购买的 Pro，可在 iPhone、iPad 和 Mac 上解锁更大的模型和更多功能；官网没有提到订阅。当前价格显示在官网和 App Store 上。"
          },
          {
            "q": "LocalBrief 可以离线使用吗？",
            "a": "据官网和政策，可以：模型下载完成后，录音、转写、摘要和检索无需网络即可使用，飞行模式下也一样。模型在您选择时只下载一次。"
          },
          {
            "q": "用 LocalBrief 录制会议合法吗？",
            "a": "这取决于您和其他参与者所在的地方。使用条款让您独自负责遵守当地录音法律并在需要时取得同意，“无机器人”录音并不改变这一点。这不构成法律建议；如有疑问，请咨询律师。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "LocalBrief 适合想用设备端模型录制并总结会议、不想注册账号、且能接受闭源软件的 iPhone 和 Mac 用户。",
          "保留意见：它是闭源的，没有可检查的代码仓库；更大的模型、说话人标签和 Ask My Meetings 需要购买 Pro；Mac 版需要 macOS 14.2 或更高；它于 2026年12月7日首次出现在 App Store，历史较短；录音同意由您负责；并且未经实际上手测试。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[LocalBrief 官网](https://localbrief.codecocoa.com/index.html) — 产品介绍、功能和价格档位。",
          "[隐私政策](https://localbrief.codecocoa.com/privacy.html) — 哪些在设备上运行、哪些会离开设备，日期为 2026年12月。",
          "[使用条款](https://localbrief.codecocoa.com/terms.html) — 许可、录音同意和 AI 输出方面的条款，日期为 2026年12月。",
          "[快速入门指南](https://localbrief.codecocoa.com/guide.html) — 模型下载和设置步骤。",
          "[App Store 页面](https://apps.apple.com/us/app/localbrief-offline-ai-notes/id6843663380) — 版本 1.4.0、发布日期、平台要求和价格。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[MacParakeet 评测](/zh/power-local-llm/macparakeet-review) — 一款用于听写和会议录音的免费 Mac 应用。",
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
    "heroImage": "/images/localbrief-review-hero-pt.webp",
    "title": "Análise do LocalBrief: gravador de reuniões com IA offline para iPhone e Mac com transcrição e resumos no dispositivo",
    "seoTitle": "Análise do LocalBrief: notas de reunião com IA offline, iPhone e Mac",
    "intro": "O LocalBrief é um gravador de reuniões para iPhone, iPad e Mac que, segundo o site, transcreve, resume e pesquisa suas reuniões com modelos que rodam no seu dispositivo, sem conta e sem envio de dados. É software de código fechado da CodeCocoa, grátis para começar, com uma compra única Pro. Esta análise cobre os modelos, o fluxo de dados, o que o Pro desbloqueia e a questão do consentimento para gravar.",
    "metaDescription": "O LocalBrief é um gravador de reuniões com IA offline para iPhone e Mac: transcrição e resumos no dispositivo, sem conta, nível grátis e Pro de compra única. Modelos, privacidade e limites verificados.",
    "twitterDescription": "Análise do LocalBrief: gravador de reuniões offline para iPhone e Mac com transcrição e resumos no dispositivo, sem conta segundo a política; código fechado. Fontes verificadas, sem teste prático.",
    "audience": "Usuários de iPhone e Mac que gravam reuniões, entrevistas ou aulas e querem transcrição e resumos no dispositivo, e precisam saber o que fica local, o que o Pro acrescenta e quem é responsável pelo consentimento para gravar.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "localbrief review",
    "targetKeywords": [
      "análise localbrief",
      "localbrief gravador de reuniões ia offline",
      "transcrição de reuniões offline iphone mac",
      "app de notas de reunião no dispositivo",
      "localbrief privacidade"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O LocalBrief é um gravador de reuniões de código fechado para iPhone, iPad e Mac (iOS 17 ou posterior, macOS 14.2 ou posterior) que, segundo o site e a política de privacidade, grava, transcreve em 99 idiomas, escreve resumos e responde a perguntas sobre suas reuniões com modelos que rodam no dispositivo, sem conta e sem telemetria.** Os modelos são baixados uma vez de espelhos públicos; a sincronização com o iCloud privado e a sincronização por Wi-Fi local são opcionais. O app é grátis para começar e uma compra única Pro desbloqueia os modelos maiores e extras; os termos colocam em você a responsabilidade pelo consentimento para gravar, e esta análise se baseia no site, nas políticas e na página da App Store, não em um teste prático.",
    "quickAnswerTop": {
      "pt": {
        "question": "O LocalBrief processa as reuniões no dispositivo?",
        "answer": "Sim, segundo a política de privacidade: a gravação, a conversão de fala em texto, os resumos com um modelo de linguagem local e a busca entre reuniões rodam no seu dispositivo Apple, e o app não tem login nem análises de terceiros. Os modelos de fala e de linguagem são baixados uma vez, quando você escolhe, de espelhos públicos de código aberto como o Hugging Face.",
        "bullets": [
          "Código fechado; licenciado pela App Store com o EULA padrão da Apple, grátis para começar com uma compra única Pro.",
          "iPhone e iPad exigem iOS 17 ou posterior; o app para Mac exige macOS 14.2 ou posterior, segundo a página da App Store.",
          "Última versão lida: 1.4.0, publicada em 20 de dezembro de 2026."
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
        "label": "Obter o LocalBrief",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-localbrief"
      },
      {
        "label": "Edições e IA",
        "anchor": "models-and-data-flow"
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
            "text": "O LocalBrief é um gravador de reuniões offline de código fechado para iPhone, iPad e Mac que transcreve, resume e pesquisa suas reuniões com modelos no dispositivo."
          },
          {
            "type": "plain-terms",
            "text": "Você grava uma reunião no iPhone ou no Mac; no Mac, o app captura seu microfone e o áudio remoto da chamada em faixas separadas, sem bot de reunião. Modelos de fala transformam o áudio em transcrição, um modelo de linguagem pequeno escreve um resumo com tarefas e você pode fazer perguntas sobre reuniões passadas, tudo no dispositivo segundo a política."
          }
        ],
        "items": [
          "Gravador de reuniões para iPhone e iPad (iOS 17 ou posterior) e Mac (macOS 14.2 ou posterior); código fechado, sem conta, grátis para começar, compra única Pro.",
          "Segundo o site e a política de privacidade, a gravação, a transcrição em 99 idiomas, os resumos e a busca entre reuniões rodam no dispositivo, sem telemetria, sem SDKs de análise e sem login.",
          "Os modelos de fala (SenseVoice, Whisper) e os modelos de linguagem Qwen3.5 são baixados uma vez de espelhos públicos; o site lista os menores como grátis e os maiores, os rótulos de falantes e o Ask My Meetings no Pro; o iCloud e a sincronização por Wi-Fi local são opcionais.",
          "A captura sem bot é o principal atrativo, mas os termos tornam você responsável pelo consentimento para gravar conforme a lei local e avisam que a saída da IA pode conter imprecisões."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o LocalBrief",
        "content": [
          "**Instale o LocalBrief pela App Store no iPhone, iPad ou Mac.** Uma única página cobre os três: o site descreve uma compra universal única, e a App Store indica iOS 17.0 ou posterior e macOS 14.2 ou posterior. Segundo o guia de início rápido, os modelos de fala e de linguagem são downloads separados dentro do app."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[localbrief.codecocoa.com](https://localbrief.codecocoa.com/index_en.html)"
          },
          {
            "Item": "App Store",
            "Link": "[App Store](https://apps.apple.com/us/app/localbrief-offline-ai-notes/id6843663380)"
          },
          {
            "Item": "Licença",
            "Link": "[Licença](https://localbrief.codecocoa.com/terms_en.html)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação](https://localbrief.codecocoa.com/guide_en.html)"
          }
        ],
        "note": "Os Termos de uso licenciam o LocalBrief pela Apple App Store com o EULA padrão da Apple. O site lista um nível grátis e uma compra universal Pro única; o preço atual aparece no site e na App Store."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "LocalBrief"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "LocalBrief": "1.4.0"
          },
          {
            "Atributo": "Publicada em",
            "LocalBrief": "20 de dezembro de 2026"
          },
          {
            "Atributo": "Última atualização",
            "LocalBrief": "Página da App Store 20 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "LocalBrief": "Proprietária (EULA padrão da Apple)"
          },
          {
            "Atributo": "Plataforma",
            "LocalBrief": "iOS 17+, iPadOS, macOS 14.2+"
          },
          {
            "Atributo": "Preço",
            "LocalBrief": "Grátis para começar; compra única Pro"
          },
          {
            "Atributo": "Autor",
            "LocalBrief": "CodeCocoa"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-localbrief",
        "title": "O que o LocalBrief faz",
        "content": [
          "**O LocalBrief grava reuniões e as transforma em transcrições, resumos e tarefas no seu iPhone, iPad ou Mac.** Segundo o site, o app para Mac grava seu microfone e o áudio remoto do sistema em faixas separadas pelo Core Audio Process Tap da Apple, então nenhum bot entra na chamada; no iPhone ele grava com a tela bloqueada e funciona com kits sem fio de dois microfones.",
          "O site também lista legendas ao vivo offline a cada poucos segundos, quatro modelos de resumo (reunião, entrevista, conversa individual, aula), rótulos de falantes, um glossário de termos do setor, exportação em Markdown ou PDF A4 e o Ask My Meetings, que responde a perguntas sobre seu arquivo com citações da sessão de origem."
        ]
      },
      "details": {
        "id": "models-and-data-flow",
        "title": "Modelos e fluxo de dados",
        "content": [
          "**O LocalBrief mantém todo o processo no dispositivo: a conversão de fala em texto, o modelo de linguagem que escreve os resumos e a busca entre reuniões rodam localmente, segundo a política de privacidade.** Os modelos são lançamentos de pesos abertos que você baixa uma vez, e a política diz que o app não tem login nem servidores de telemetria externos.",
          "A PromptQuorum não instalou o LocalBrief nem executou seus modelos."
        ],
        "columns": [
          "Item",
          "O que o projeto diz"
        ],
        "rows": [
          {
            "Item": "Modelos de fala",
            "O que o projeto diz": "SenseVoice e Whisper Small (grátis); Whisper Large-v3-Turbo (Pro); 99 idiomas"
          },
          {
            "Item": "Modelos de linguagem",
            "O que o projeto diz": "Qwen3.5 0.8B (grátis); 2B e 4B (Pro); importação de .gguf próprio"
          },
          {
            "Item": "Rótulos de falantes",
            "O que o projeto diz": "Diarização 3D-Speaker offline (Pro)"
          },
          {
            "Item": "Busca",
            "O que o projeto diz": "Ask My Meetings: busca local com citações da origem (Pro)"
          },
          {
            "Item": "Sincronização (opcional)",
            "O que o projeto diz": "iCloud privado, ou transferência por Wi-Fi local com código de 6 dígitos (Pro)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo a política de privacidade, o LocalBrief não coleta, envia, armazena, rastreia nem vende suas gravações, transcrições ou resumos, não exige login e não inclui SDKs de análise nem rastreadores de anúncios de terceiros.** A política cita três usos da rede: downloads de modelos que você inicia a partir de espelhos públicos (Hugging Face e hf-mirror), sincronização opcional com o iCloud privado e transferência por Wi-Fi local entre seus próprios dispositivos."
        ],
        "items": [
          "Permissões citadas pela política: o microfone, a captura de áudio do sistema no Mac pelo Core Audio Process Tap da Apple e a rede local para a transferência por Wi-Fi entre iPhone e Mac.",
          "A sincronização com o iCloud privado guarda os registros no seu próprio contêiner do iCloud pelo Apple CloudKit; a política diz que o desenvolvedor não tem acesso a esses dados.",
          "A compra Pro é processada pela Apple por meio da App Store; a política diz que o desenvolvedor nunca recebe dados de cartão ou de cobrança.",
          "Você pode exportar um ZIP verificado com SHA-256 com áudio, transcrições e resumos, e apagar sessões ou o app remove os arquivos locais, segundo a política.",
          "Os termos tornam você o único responsável pelas leis locais de gravação e por obter o consentimento dos participantes quando necessário, e avisam que transcrições e resumos podem conter imprecisões, então detalhes jurídicos, financeiros ou clínicos críticos devem ser conferidos com o áudio.",
          "A política e os termos não citam endereço, país nem lei aplicável, e o software é de código fechado, então essas afirmações não podem ser verificadas no código. A PromptQuorum não inspecionou o tráfego de rede."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LocalBrief e as alternativas",
        "content": [
          "Estas ferramentas de reuniões e transcrição também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "LocalBrief",
            "Escolha quando": "Você quer um gravador de reuniões offline de código fechado para iPhone e Mac com nível grátis",
            "Preço": "Grátis para começar; compra única Pro"
          },
          {
            "Ferramenta": "[MacParakeet](/pt/power-local-llm/macparakeet-review)",
            "Escolha quando": "Você quer um app de Mac grátis e de código aberto para ditado e gravação de reuniões com modelos de fala locais",
            "Preço": "Grátis; GPL-3.0"
          },
          {
            "Ferramenta": "[Meetily](/pt/power-local-llm/meetily-review)",
            "Escolha quando": "Você quer um assistente de reuniões de código aberto com transcrição e resumos locais para Mac, Windows e Linux",
            "Preço": "Community Edition grátis; MIT; nível Pro pago"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O LocalBrief é grátis?",
            "a": "O site lista um nível grátis com gravação offline, legendas ao vivo, transcrição com Whisper Small e o menor modelo de linguagem, e uma compra única Pro que desbloqueia os modelos maiores e extras no iPhone, iPad e Mac; não menciona assinatura. O preço atual aparece no site e na App Store."
          },
          {
            "q": "O LocalBrief funciona offline?",
            "a": "Segundo o site e a política, sim: depois de baixados os modelos, a gravação, a transcrição, os resumos e a busca funcionam sem rede, mesmo no modo avião. Os modelos são baixados uma vez, quando você escolhe."
          },
          {
            "q": "É legal gravar reuniões com o LocalBrief?",
            "a": "Depende de onde você e os outros participantes estão. Os Termos de uso tornam você o único responsável por cumprir as leis locais de gravação e obter o consentimento quando necessário, e a captura “sem bot” não muda isso. Isto não é aconselhamento jurídico; consulte um advogado se tiver dúvidas."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O LocalBrief combina com usuários de iPhone e Mac que querem gravar e resumir reuniões com modelos no dispositivo, sem conta, e que aceitam software de código fechado.",
          "As ressalvas: é de código fechado e não há repositório para inspecionar, os modelos maiores, os rótulos de falantes e o Ask My Meetings exigem a compra Pro, o app para Mac precisa de macOS 14.2 ou posterior, apareceu pela primeira vez na App Store em 7 de dezembro de 2026 e tem pouco histórico, o consentimento para gravar é responsabilidade sua e ele não foi testado na prática."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do LocalBrief](https://localbrief.codecocoa.com/index_en.html) — descrição do produto, recursos e níveis de preço.",
          "[Política de privacidade](https://localbrief.codecocoa.com/privacy_en.html) — o que roda no dispositivo e o que sai dele, datada de dezembro de 2026.",
          "[Termos de uso](https://localbrief.codecocoa.com/terms_en.html) — termos de licença, consentimento para gravar e saída da IA, datados de dezembro de 2026.",
          "[Guia de início rápido](https://localbrief.codecocoa.com/guide_en.html) — downloads de modelos e etapas de configuração.",
          "[Página da App Store](https://apps.apple.com/us/app/localbrief-offline-ai-notes/id6843663380) — versão 1.4.0, datas de lançamento, requisitos de plataforma e preço."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do MacParakeet](/pt/power-local-llm/macparakeet-review) — um app de Mac grátis para ditado e gravação de reuniões.",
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
    "heroImage": "/images/localbrief-review-hero-ar.webp",
    "title": "مراجعة LocalBrief: مسجّل اجتماعات بالذكاء الاصطناعي دون اتصال لـ iPhone وMac مع النسخ والملخصات على الجهاز",
    "seoTitle": "مراجعة LocalBrief: ملاحظات اجتماعات بذكاء اصطناعي دون اتصال",
    "intro": "LocalBrief مسجّل اجتماعات لأجهزة iPhone وiPad وMac، وبحسب موقعه ينسخ اجتماعاتك ويلخّصها ويبحث فيها بنماذج تعمل على جهازك، دون حساب ودون رفع بيانات. هو برنامج مغلق المصدر من CodeCocoa، مجاني للبدء مع شراء Pro لمرة واحدة. تغطي هذه المراجعة النماذج وتدفق البيانات وما يفتحه Pro ومسألة الموافقة على التسجيل.",
    "metaDescription": "LocalBrief مسجّل اجتماعات بالذكاء الاصطناعي دون اتصال لـ iPhone وMac: نسخ وملخصات على الجهاز دون حساب، مع مستوى مجاني وPro بشراء لمرة واحدة. تم فحص النماذج والخصوصية والحدود.",
    "twitterDescription": "مراجعة LocalBrief: مسجّل اجتماعات دون اتصال لـ iPhone وMac مع نسخ وملخصات على الجهاز ودون حساب بحسب سياسته؛ مغلق المصدر. المصادر مفحوصة دون تجربة عملية.",
    "audience": "مستخدمو iPhone وMac الذين يسجلون اجتماعات أو مقابلات أو محاضرات ويريدون النسخ والملخصات على الجهاز، ويحتاجون إلى معرفة ما يبقى محليًا وما يضيفه Pro ومن يتحمل مسؤولية الموافقة على التسجيل.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "localbrief review",
    "targetKeywords": [
      "مراجعة localbrief",
      "localbrief مسجل اجتماعات ذكاء اصطناعي دون اتصال",
      "نسخ الاجتماعات دون اتصال iphone mac",
      "تطبيق ملاحظات اجتماعات على الجهاز",
      "خصوصية localbrief"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LocalBrief مسجّل اجتماعات مغلق المصدر لأجهزة iPhone وiPad وMac (iOS 17 أو أحدث، وmacOS 14.2 أو أحدث) يسجّل وينسخ بـ 99 لغة ويكتب الملخصات ويجيب عن الأسئلة عبر اجتماعاتك، بحسب موقعه وسياسة الخصوصية، بنماذج تعمل على الجهاز دون حساب ودون قياس عن بُعد.** تُنزَّل النماذج مرة واحدة من مرايا عامة؛ ومزامنة iCloud الخاصة ومزامنة Wi-Fi المحلية اختياريتان. التطبيق مجاني للبدء، وشراء Pro لمرة واحدة يفتح النماذج الأكبر وميزات إضافية؛ وتضع الشروط مسؤولية الموافقة على التسجيل عليك، وتستند هذه المراجعة إلى الموقع والسياسات وصفحة App Store لا إلى تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعالج LocalBrief الاجتماعات على الجهاز؟",
        "answer": "نعم، بحسب سياسة الخصوصية: التسجيل وتحويل الكلام إلى نص والملخصات بنموذج لغوي محلي والبحث عبر الاجتماعات تعمل على جهاز Apple الخاص بك، ولا يوجد في التطبيق تسجيل دخول ولا تحليلات من جهات خارجية. تُنزَّل نماذج الكلام واللغة مرة واحدة عندما تختار ذلك من مرايا مفتوحة المصدر عامة مثل Hugging Face.",
        "bullets": [
          "مغلق المصدر؛ مرخّص عبر App Store بموجب اتفاقية الترخيص القياسية من Apple، ومجاني للبدء مع شراء Pro لمرة واحدة.",
          "يتطلب iPhone وiPad نظام iOS 17 أو أحدث؛ ويتطلب تطبيق Mac نظام macOS 14.2 أو أحدث بحسب صفحة App Store.",
          "آخر إصدار تمت قراءته: 1.4.0، نُشر في 20 ديسمبر 2026."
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
        "label": "الحصول على LocalBrief",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-localbrief"
      },
      {
        "label": "الإصدارات والذكاء",
        "anchor": "models-and-data-flow"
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
            "text": "LocalBrief مسجّل اجتماعات مغلق المصدر ودون اتصال لأجهزة iPhone وiPad وMac، ينسخ اجتماعاتك ويلخّصها ويبحث فيها بنماذج على الجهاز."
          },
          {
            "type": "plain-terms",
            "text": "تسجّل اجتماعًا على iPhone أو Mac؛ وعلى Mac يلتقط التطبيق ميكروفونك وصوت الطرف الآخر في المكالمة على مسارين منفصلين دون روبوت اجتماعات. تحوّل نماذج الكلام الصوت إلى نص، ويكتب نموذج لغوي صغير ملخصًا بالمهام، ويمكنك طرح أسئلة عن اجتماعات سابقة، وكل ذلك على الجهاز بحسب السياسة."
          }
        ],
        "items": [
          "مسجّل اجتماعات لأجهزة iPhone وiPad (iOS 17 أو أحدث) وMac (macOS 14.2 أو أحدث)؛ مغلق المصدر، دون حساب، مجاني للبدء، وشراء Pro لمرة واحدة.",
          "بحسب الموقع وسياسة الخصوصية، يعمل التسجيل والنسخ بـ 99 لغة والملخصات والبحث عبر الاجتماعات على الجهاز، دون قياس عن بُعد ودون حزم تحليلات ودون تسجيل دخول.",
          "تُنزَّل نماذج الكلام (SenseVoice وWhisper) ونماذج اللغة Qwen3.5 مرة واحدة من مرايا عامة؛ ويذكر الموقع أن أصغر النماذج مجانية وأن الأكبر منها وتمييز المتحدثين وAsk My Meetings ضمن Pro؛ ومزامنة iCloud وWi-Fi المحلية اختياريتان.",
          "التسجيل دون روبوت هو الميزة الرئيسية، لكن الشروط تحمّلك مسؤولية الموافقة على التسجيل بحسب القانون المحلي، وتحذّر من أن مخرجات الذكاء الاصطناعي قد تحتوي على عدم دقة."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على LocalBrief",
        "content": [
          "**ثبّت LocalBrief من App Store على iPhone أو iPad أو Mac.** صفحة واحدة تغطي الثلاثة: يصف الموقع شراءً عامًا لمرة واحدة، وتذكر App Store نظام iOS 17.0 أو أحدث وmacOS 14.2 أو أحدث. وبحسب دليل البدء السريع، فإن نماذج الكلام واللغة تنزيلات منفصلة داخل التطبيق."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[localbrief.codecocoa.com](https://localbrief.codecocoa.com/index_en.html)"
          },
          {
            "البند": "App Store",
            "الرابط": "[App Store](https://apps.apple.com/us/app/localbrief-offline-ai-notes/id6843663380)"
          },
          {
            "البند": "الترخيص",
            "الرابط": "[الترخيص](https://localbrief.codecocoa.com/terms_en.html)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[التوثيق](https://localbrief.codecocoa.com/guide_en.html)"
          }
        ],
        "note": "ترخّص شروط الاستخدام LocalBrief عبر Apple App Store بموجب اتفاقية الترخيص القياسية من Apple. يذكر الموقع مستوى مجانيًا للبدء وشراء Pro عامًا لمرة واحدة؛ ويظهر السعر الحالي على الموقع وفي App Store."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "LocalBrief"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "LocalBrief": "1.4.0"
          },
          {
            "البند": "تاريخ النشر",
            "LocalBrief": "20 ديسمبر 2026"
          },
          {
            "البند": "آخر تحديث",
            "LocalBrief": "صفحة App Store 20 ديسمبر 2026"
          },
          {
            "البند": "الترخيص",
            "LocalBrief": "مملوك (اتفاقية الترخيص القياسية من Apple)"
          },
          {
            "البند": "المنصة",
            "LocalBrief": "iOS 17+ وiPadOS وmacOS 14.2+"
          },
          {
            "البند": "السعر",
            "LocalBrief": "مجاني للبدء؛ شراء Pro لمرة واحدة"
          },
          {
            "البند": "المطوّر",
            "LocalBrief": "CodeCocoa"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-localbrief",
        "title": "ماذا يفعل LocalBrief",
        "content": [
          "**يسجّل LocalBrief الاجتماعات ويحوّلها إلى نصوص وملخصات ومهام على iPhone أو iPad أو Mac.** بحسب الموقع، يسجّل تطبيق Mac ميكروفونك وصوت النظام البعيد على مسارين منفصلين عبر Core Audio Process Tap من Apple، فلا ينضم أي روبوت إلى المكالمة؛ وعلى iPhone يسجّل والشاشة مقفلة ويعمل مع أطقم ميكروفونين لاسلكية.",
          "يذكر الموقع أيضًا ترجمات فورية دون اتصال كل بضع ثوانٍ، وأربعة قوالب للملخصات (اجتماع، مقابلة، لقاء فردي، محاضرة)، وتمييز المتحدثين، وقاموس مصطلحات، وتصديرًا بصيغة Markdown أو PDF بحجم A4، وAsk My Meetings الذي يجيب عن أسئلة عبر أرشيفك مع إحالات إلى الجلسة المصدر."
        ]
      },
      "details": {
        "id": "models-and-data-flow",
        "title": "النماذج وتدفق البيانات",
        "content": [
          "**يُبقي LocalBrief خط المعالجة كله على الجهاز: تحويل الكلام إلى نص والنموذج اللغوي الذي يكتب الملخصات والبحث عبر الاجتماعات تعمل محليًا بحسب سياسة الخصوصية.** النماذج إصدارات مفتوحة الأوزان تنزّلها مرة واحدة، وتقول السياسة إن التطبيق بلا تسجيل دخول وبلا خوادم قياس عن بُعد خارجية.",
          "لم تثبّت PromptQuorum تطبيق LocalBrief ولم تشغّل نماذجه."
        ],
        "columns": [
          "البند",
          "ما يقوله المشروع"
        ],
        "rows": [
          {
            "البند": "نماذج الكلام",
            "ما يقوله المشروع": "SenseVoice وWhisper Small (مجانًا)؛ Whisper Large-v3-Turbo (Pro)؛ 99 لغة"
          },
          {
            "البند": "النماذج اللغوية",
            "ما يقوله المشروع": "Qwen3.5 0.8B (مجانًا)؛ 2B و4B (Pro)؛ استيراد ملف .gguf خاص"
          },
          {
            "البند": "تمييز المتحدثين",
            "ما يقوله المشروع": "فصل المتحدثين 3D-Speaker دون اتصال (Pro)"
          },
          {
            "البند": "البحث",
            "ما يقوله المشروع": "Ask My Meetings: بحث محلي مع إحالات إلى المصدر (Pro)"
          },
          {
            "البند": "المزامنة (اختيارية)",
            "ما يقوله المشروع": "iCloud الخاص، أو نقل عبر Wi-Fi محلي برمز من 6 أرقام (Pro)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**بحسب سياسة الخصوصية، لا يجمع LocalBrief تسجيلاتك أو نصوصك أو ملخصاتك ولا يرفعها ولا يخزّنها ولا يتتبعها ولا يبيعها، ولا يتطلب تسجيل دخول، ولا يتضمن حزم تحليلات أو متتبعات إعلانية من جهات خارجية.** تذكر السياسة ثلاثة استخدامات للشبكة: تنزيلات النماذج التي تبدأها من مرايا عامة (Hugging Face وhf-mirror)، ومزامنة iCloud الخاصة الاختيارية، والنقل عبر Wi-Fi محلي بين أجهزتك."
        ],
        "items": [
          "الأذونات التي تذكرها السياسة: الميكروفون، والتقاط صوت النظام على Mac عبر Core Audio Process Tap من Apple، والشبكة المحلية للنقل عبر Wi-Fi بين iPhone وMac.",
          "تخزّن مزامنة iCloud الخاصة السجلات في حاوية iCloud الخاصة بك عبر Apple CloudKit؛ وتقول السياسة إن المطوّر لا يملك وصولًا إلى هذه البيانات.",
          "تعالج Apple عملية شراء Pro عبر App Store؛ وتقول السياسة إن المطوّر لا يتلقى أبدًا بيانات البطاقة أو الفوترة.",
          "يمكنك تصدير ملف ZIP متحقَّق منه بـ SHA-256 يضم الصوت والنصوص والملخصات، وحذف الجلسات أو التطبيق يزيل الملفات المحلية، بحسب السياسة.",
          "تجعلك الشروط وحدك مسؤولًا عن قوانين التسجيل المحلية وعن الحصول على موافقة المشاركين عند الاقتضاء، وتحذّر من أن النصوص والملخصات قد تحتوي على عدم دقة، لذا ينبغي مطابقة التفاصيل القانونية أو المالية أو السريرية الحرجة مع الصوت.",
          "لا تذكر السياسة والشروط عنوانًا ولا بلدًا ولا قانونًا واجب التطبيق، والبرنامج مغلق المصدر، ولذلك لا يمكن التحقق من هذه العبارات في الشيفرة. لم تفحص PromptQuorum حركة الشبكة."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LocalBrief مقابل البدائل",
        "content": [
          "هذه أدوات الاجتماعات والنسخ موجودة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اختَرها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "LocalBrief",
            "اختَرها عندما": "تريد مسجّل اجتماعات مغلق المصدر دون اتصال لـ iPhone وMac مع مستوى مجاني",
            "السعر": "مجاني للبدء؛ شراء Pro لمرة واحدة"
          },
          {
            "الأداة": "[MacParakeet](/ar/power-local-llm/macparakeet-review)",
            "اختَرها عندما": "تريد تطبيق Mac مجانيًا ومفتوح المصدر للإملاء وتسجيل الاجتماعات بنماذج كلام محلية",
            "السعر": "مجاني؛ GPL-3.0"
          },
          {
            "الأداة": "[Meetily](/ar/power-local-llm/meetily-review)",
            "اختَرها عندما": "تريد مساعد اجتماعات مفتوح المصدر بنسخ وملخصات محلية لأنظمة Mac وWindows وLinux",
            "السعر": "Community Edition مجانية؛ MIT؛ مستوى Pro مدفوع"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل LocalBrief مجاني؟",
            "a": "يذكر الموقع مستوى مجانيًا يضم التسجيل دون اتصال والترجمات الفورية ونسخ Whisper Small وأصغر نموذج لغوي، وشراء Pro لمرة واحدة يفتح النماذج الأكبر وميزات إضافية على iPhone وiPad وMac؛ ولا يذكر اشتراكًا. يظهر السعر الحالي على الموقع وفي App Store."
          },
          {
            "q": "هل يعمل LocalBrief دون اتصال؟",
            "a": "بحسب الموقع والسياسة، نعم: بعد تنزيل النماذج يعمل التسجيل والنسخ والملخصات والبحث دون شبكة، حتى في وضع الطيران. تُنزَّل النماذج مرة واحدة عندما تختار ذلك."
          },
          {
            "q": "هل تسجيل الاجتماعات بـ LocalBrief قانوني؟",
            "a": "يعتمد ذلك على أماكن وجودك ووجود المشاركين الآخرين. تجعلك شروط الاستخدام وحدك مسؤولًا عن الالتزام بقوانين التسجيل المحلية والحصول على الموافقة عند الاقتضاء، والتسجيل «دون روبوت» لا يغيّر ذلك. لا يُعد هذا استشارة قانونية؛ استشر محاميًا إذا كنت غير متأكد."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب LocalBrief مستخدمي iPhone وMac الذين يريدون تسجيل الاجتماعات وتلخيصها بنماذج على الجهاز دون حساب، ويقبلون برنامجًا مغلق المصدر.",
          "التحفظات: هو مغلق المصدر ولا يوجد مستودع لفحصه، والنماذج الأكبر وتمييز المتحدثين وAsk My Meetings تتطلب شراء Pro، وتطبيق Mac يحتاج إلى macOS 14.2 أو أحدث، وظهر أول مرة في App Store في 7 ديسمبر 2026 فسجله قصير، والموافقة على التسجيل مسؤوليتك، ولم يُجرَّب عمليًا."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع LocalBrief](https://localbrief.codecocoa.com/index_en.html) — وصف المنتج وميزاته ومستويات الأسعار.",
          "[سياسة الخصوصية](https://localbrief.codecocoa.com/privacy_en.html) — ما يعمل على الجهاز وما يغادره، بتاريخ ديسمبر 2026.",
          "[شروط الاستخدام](https://localbrief.codecocoa.com/terms_en.html) — شروط الترخيص والموافقة على التسجيل ومخرجات الذكاء الاصطناعي، بتاريخ ديسمبر 2026.",
          "[دليل البدء السريع](https://localbrief.codecocoa.com/guide_en.html) — تنزيلات النماذج وخطوات الإعداد.",
          "[صفحة App Store](https://apps.apple.com/us/app/localbrief-offline-ai-notes/id6843663380) — الإصدار 1.4.0 وتواريخ الإصدار ومتطلبات المنصة والسعر."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة MacParakeet](/ar/power-local-llm/macparakeet-review) — تطبيق Mac مجاني للإملاء وتسجيل الاجتماعات.",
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
    "heroImage": "/images/localbrief-review-hero-ko.webp",
    "title": "LocalBrief 리뷰: 기기에서 전사와 요약을 처리하는 iPhone·Mac용 오프라인 AI 회의 녹음기",
    "seoTitle": "LocalBrief 리뷰: iPhone·Mac용 오프라인 AI 회의 노트",
    "intro": "LocalBrief는 iPhone, iPad, Mac용 회의 녹음기로, 웹사이트에 따르면 계정과 업로드 없이 기기에서 실행되는 모델로 회의를 전사하고 요약하고 검색합니다. CodeCocoa의 비공개 소스 소프트웨어이며 무료로 시작할 수 있고 Pro는 1회 구매입니다. 이 리뷰는 모델, 데이터 흐름, Pro로 열리는 기능, 녹음 동의 문제를 다룹니다.",
    "metaDescription": "LocalBrief는 iPhone과 Mac용 오프라인 AI 회의 녹음기입니다. 기기에서 전사와 요약을 처리하고, 계정이 필요 없으며, 무료 등급과 1회 구매 Pro가 있습니다. 모델, 개인정보, 한계를 확인했습니다.",
    "twitterDescription": "LocalBrief 리뷰: iPhone과 Mac용 오프라인 회의 녹음기로, 기기에서 전사와 요약을 처리하며 정책상 계정이 필요 없습니다. 비공개 소스. 출처 확인 완료, 직접 테스트하지 않았습니다.",
    "audience": "회의, 인터뷰, 강의를 녹음하고 전사와 요약을 기기에서 처리하려는 iPhone·Mac 사용자로, 무엇이 로컬에 남는지, Pro가 무엇을 더하는지, 녹음 동의의 책임이 누구에게 있는지 알아야 하는 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "localbrief review",
    "targetKeywords": [
      "localbrief 리뷰",
      "localbrief 오프라인 AI 회의 녹음기",
      "오프라인 회의 전사 iphone mac",
      "온디바이스 회의 노트 앱",
      "localbrief 개인정보"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LocalBrief는 iPhone, iPad, Mac(iOS 17 이상, macOS 14.2 이상)용 비공개 소스 회의 녹음기로, 웹사이트와 개인정보처리방침에 따르면 녹음, 99개 언어 전사, 요약 작성, 회의 전체에 걸친 질의응답을 기기에서 실행되는 모델로 처리하며 계정도 텔레메트리도 없습니다.** 모델은 공개 미러에서 한 번만 내려받고, 비공개 iCloud 동기화와 로컬 Wi-Fi 동기화는 선택 사항입니다. 앱은 무료로 시작할 수 있고, 1회 구매 Pro로 더 큰 모델과 추가 기능을 열 수 있습니다. 약관은 녹음 동의의 책임을 사용자에게 두며, 이 리뷰는 웹사이트, 정책, App Store 페이지에 근거하고 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "LocalBrief는 회의를 기기에서 처리하나요?",
        "answer": "네, 개인정보처리방침에 따르면 녹음, 음성 인식, 로컬 언어 모델의 요약, 회의 간 검색이 사용자의 Apple 기기에서 실행되며, 앱에는 로그인도 서드파티 분석도 없습니다. 음성 모델과 언어 모델은 사용자가 선택할 때 Hugging Face 같은 공개 오픈소스 미러에서 한 번만 내려받습니다.",
        "bullets": [
          "비공개 소스이며 Apple 표준 EULA에 따라 App Store로 제공되고, 무료로 시작해 Pro는 1회 구매입니다.",
          "App Store 페이지에 따르면 iPhone과 iPad는 iOS 17 이상, Mac 앱은 macOS 14.2 이상이 필요합니다.",
          "확인한 최신 버전: 1.4.0, 2026년 12월 20일 공개."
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
        "label": "LocalBrief 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "하는 일",
        "anchor": "what-is-localbrief"
      },
      {
        "label": "에디션과 AI",
        "anchor": "models-and-data-flow"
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
            "text": "LocalBrief는 iPhone, iPad, Mac용 비공개 소스 오프라인 회의 녹음기로, 기기의 모델로 회의를 전사하고 요약하고 검색합니다."
          },
          {
            "type": "plain-terms",
            "text": "iPhone이나 Mac에서 회의를 녹음합니다. Mac에서는 회의 봇 없이 내 마이크와 통화 상대의 소리를 별도 트랙에 담습니다. 음성 모델이 오디오를 전사문으로 바꾸고, 작은 언어 모델이 할 일이 담긴 요약을 쓰며, 지난 회의에 대해 질문할 수도 있습니다. 정책에 따르면 모두 기기에서 처리됩니다."
          }
        ],
        "items": [
          "iPhone·iPad(iOS 17 이상)와 Mac(macOS 14.2 이상)용 회의 녹음기이며, 비공개 소스, 계정 불필요, 무료로 시작, Pro는 1회 구매입니다.",
          "웹사이트와 개인정보처리방침에 따르면 녹음, 99개 언어 전사, 요약, 회의 간 검색이 기기에서 실행되며 텔레메트리, 분석 SDK, 로그인이 없습니다.",
          "음성 모델(SenseVoice, Whisper)과 Qwen3.5 언어 모델은 공개 미러에서 한 번만 내려받습니다. 웹사이트는 작은 모델을 무료로, 더 큰 모델, 화자 라벨, Ask My Meetings를 Pro로 안내합니다. iCloud와 로컬 Wi-Fi 동기화는 선택 사항입니다.",
          "봇 없는 녹음이 가장 큰 매력이지만, 약관은 현지 법에 따른 녹음 동의의 책임을 사용자에게 두고 AI 출력에 부정확한 내용이 있을 수 있다고 경고합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "LocalBrief 받기",
        "content": [
          "**App Store에서 iPhone, iPad, Mac에 LocalBrief를 설치하세요.** 하나의 페이지가 셋을 모두 다룹니다. 웹사이트는 1회 구매 유니버설 구매를 설명하고, App Store는 iOS 17.0 이상과 macOS 14.2 이상을 표시합니다. 빠른 시작 가이드에 따르면 음성 모델과 언어 모델은 앱 안에서 별도로 내려받습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[localbrief.codecocoa.com](https://localbrief.codecocoa.com/index_ko.html)"
          },
          {
            "항목": "App Store",
            "링크": "[App Store](https://apps.apple.com/us/app/localbrief-offline-ai-notes/id6843663380)"
          },
          {
            "항목": "라이선스",
            "링크": "[라이선스](https://localbrief.codecocoa.com/terms_ko.html)"
          },
          {
            "항목": "문서",
            "링크": "[문서](https://localbrief.codecocoa.com/guide_ko.html)"
          }
        ],
        "note": "이용약관은 LocalBrief를 Apple App Store를 통해 Apple 표준 EULA에 따라 제공한다고 밝힙니다. 웹사이트는 무료 스타터와 1회 구매 Pro 유니버설 구매를 안내하며, 현재 가격은 웹사이트와 App Store에 표시됩니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "LocalBrief"
        ],
        "rows": [
          {
            "항목": "버전",
            "LocalBrief": "1.4.0"
          },
          {
            "항목": "공개일",
            "LocalBrief": "2026년 12월 20일"
          },
          {
            "항목": "최근 업데이트",
            "LocalBrief": "App Store 페이지 2026년 12월 20일"
          },
          {
            "항목": "라이선스",
            "LocalBrief": "독점 소프트웨어(Apple 표준 EULA)"
          },
          {
            "항목": "플랫폼",
            "LocalBrief": "iOS 17 이상, iPadOS, macOS 14.2 이상"
          },
          {
            "항목": "가격",
            "LocalBrief": "무료로 시작, Pro는 1회 구매"
          },
          {
            "항목": "개발자",
            "LocalBrief": "CodeCocoa"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-localbrief",
        "title": "LocalBrief가 하는 일",
        "content": [
          "**LocalBrief는 회의를 녹음해 iPhone, iPad, Mac에서 전사문, 요약, 할 일로 바꿉니다.** 웹사이트에 따르면 Mac 앱은 Apple의 Core Audio Process Tap으로 내 마이크와 원격 시스템 오디오를 별도 트랙에 녹음하므로 통화에 봇이 참여하지 않으며, iPhone에서는 화면이 잠긴 상태에서도 녹음하고 2마이크 무선 키트와 함께 쓸 수 있습니다.",
          "웹사이트에는 몇 초마다 갱신되는 오프라인 실시간 자막, 요약 템플릿 4종(회의, 인터뷰, 1대1, 강의), 화자 라벨, 전문 용어 사전, Markdown 또는 A4 PDF 내보내기, 원본 세션 인용과 함께 전체 보관함에 질문할 수 있는 Ask My Meetings도 안내되어 있습니다."
        ]
      },
      "details": {
        "id": "models-and-data-flow",
        "title": "모델과 데이터 흐름",
        "content": [
          "**LocalBrief는 전체 처리 과정을 기기에 둡니다. 개인정보처리방침에 따르면 음성 인식, 요약을 쓰는 언어 모델, 회의 간 검색이 모두 로컬에서 실행됩니다.** 모델은 오픈 웨이트로 공개된 것으로 한 번만 내려받으며, 정책에 따르면 앱에는 로그인도 외부 텔레메트리 서버도 없습니다.",
          "PromptQuorum은 LocalBrief를 설치하지 않았고 모델도 실행하지 않았습니다."
        ],
        "columns": [
          "항목",
          "프로젝트의 설명"
        ],
        "rows": [
          {
            "항목": "음성 모델",
            "프로젝트의 설명": "SenseVoice와 Whisper Small(무료), Whisper Large-v3-Turbo(Pro), 99개 언어"
          },
          {
            "항목": "언어 모델",
            "프로젝트의 설명": "Qwen3.5 0.8B(무료), 2B와 4B(Pro), 자체 .gguf 가져오기"
          },
          {
            "항목": "화자 라벨",
            "프로젝트의 설명": "오프라인 3D-Speaker 화자 분리(Pro)"
          },
          {
            "항목": "검색",
            "프로젝트의 설명": "Ask My Meetings: 출처 인용이 있는 로컬 검색(Pro)"
          },
          {
            "항목": "동기화(선택)",
            "프로젝트의 설명": "비공개 iCloud 또는 6자리 코드의 로컬 Wi-Fi 전송(Pro)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**개인정보처리방침에 따르면 LocalBrief는 녹음, 전사문, 요약을 수집, 업로드, 저장, 추적, 판매하지 않으며 로그인을 요구하지 않고 서드파티 분석 SDK나 광고 트래커도 포함하지 않습니다.** 정책은 네트워크 사용 세 가지를 밝힙니다. 사용자가 시작하는 공개 미러(Hugging Face, hf-mirror)에서의 모델 내려받기, 선택적 비공개 iCloud 동기화, 사용자 기기 간 로컬 Wi-Fi 전송입니다."
        ],
        "items": [
          "정책이 밝힌 권한은 마이크, Mac에서 Apple의 Core Audio Process Tap을 통한 시스템 오디오 캡처, iPhone과 Mac 간 Wi-Fi 전송을 위한 로컬 네트워크입니다.",
          "비공개 iCloud 동기화는 Apple CloudKit을 통해 사용자 본인의 iCloud 컨테이너에 기록을 저장하며, 정책에 따르면 개발자는 그 데이터에 접근할 수 없습니다.",
          "Pro 구매는 App Store를 통해 Apple이 처리하며, 정책에 따르면 개발자는 카드나 결제 정보를 받지 않습니다.",
          "정책에 따르면 오디오, 전사문, 요약을 SHA-256으로 검증된 ZIP으로 내보낼 수 있고, 세션이나 앱을 삭제하면 로컬 파일이 지워집니다.",
          "약관은 현지 녹음 관련 법률 준수와 필요한 경우 참가자의 동의를 받을 책임을 전적으로 사용자에게 두며, 전사문과 요약에 부정확한 내용이 있을 수 있으므로 중요한 법률, 재무, 임상 정보는 오디오와 대조하라고 경고합니다.",
          "정책과 약관에는 주소, 국가, 준거법이 적혀 있지 않고 소프트웨어는 비공개 소스여서 이러한 진술을 코드로 확인할 수 없습니다. PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LocalBrief와 대안 비교",
        "content": [
          "다음 회의·전사 도구도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "LocalBrief",
            "이럴 때 선택": "무료 등급이 있는 iPhone·Mac용 비공개 소스 오프라인 회의 녹음기를 원할 때",
            "가격": "무료로 시작, Pro는 1회 구매"
          },
          {
            "도구": "[MacParakeet](/ko/power-local-llm/macparakeet-review)",
            "이럴 때 선택": "로컬 음성 모델로 받아쓰기와 회의 녹음을 하는 무료 오픈소스 Mac 앱을 원할 때",
            "가격": "무료, GPL-3.0"
          },
          {
            "도구": "[Meetily](/ko/power-local-llm/meetily-review)",
            "이럴 때 선택": "Mac, Windows, Linux에서 로컬 전사와 요약을 하는 오픈소스 회의 어시스턴트를 원할 때",
            "가격": "Community Edition 무료, MIT, 유료 Pro 등급"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "LocalBrief는 무료인가요?",
            "a": "웹사이트는 오프라인 녹음, 실시간 자막, Whisper Small 전사, 가장 작은 언어 모델이 포함된 무료 스타터와, iPhone, iPad, Mac에서 더 큰 모델과 추가 기능을 여는 1회 구매 Pro를 안내하며 구독은 언급하지 않습니다. 현재 가격은 웹사이트와 App Store에 표시됩니다."
          },
          {
            "q": "LocalBrief는 오프라인에서 작동하나요?",
            "a": "웹사이트와 정책에 따르면 그렇습니다. 모델을 내려받은 뒤에는 녹음, 전사, 요약, 검색이 네트워크 없이, 비행기 모드에서도 작동합니다. 모델은 사용자가 선택할 때 한 번만 내려받습니다."
          },
          {
            "q": "LocalBrief로 회의를 녹음하는 것은 합법인가요?",
            "a": "사용자와 다른 참가자가 어디에 있는지에 따라 다릅니다. 이용약관은 현지 녹음 관련 법률을 지키고 필요한 경우 동의를 받을 책임을 전적으로 사용자에게 두며, “봇 없는” 녹음이라고 해서 달라지지 않습니다. 법률 자문이 아닙니다. 확실하지 않다면 변호사에게 문의하세요."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "LocalBrief는 계정 없이 기기의 모델로 회의를 녹음하고 요약하려 하며 비공개 소스 소프트웨어를 받아들일 수 있는 iPhone·Mac 사용자에게 어울립니다.",
          "유의할 점: 비공개 소스여서 확인할 저장소가 없고, 더 큰 모델, 화자 라벨, Ask My Meetings에는 Pro 구매가 필요하며, Mac 앱은 macOS 14.2 이상이 필요하고, 2026년 12월 7일에 App Store에 처음 등장해 이력이 짧으며, 녹음 동의는 사용자의 책임이고, 직접 테스트하지 않았습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[LocalBrief 웹사이트](https://localbrief.codecocoa.com/index_ko.html) — 제품 설명, 기능, 가격 등급.",
          "[개인정보처리방침](https://localbrief.codecocoa.com/privacy_ko.html) — 기기에서 실행되는 것과 기기 밖으로 나가는 것, 2026년 12월 기준.",
          "[이용약관](https://localbrief.codecocoa.com/terms_ko.html) — 라이선스, 녹음 동의, AI 출력 관련 조항, 2026년 12월 기준.",
          "[빠른 시작 가이드](https://localbrief.codecocoa.com/guide_ko.html) — 모델 내려받기와 설정 단계.",
          "[App Store 페이지](https://apps.apple.com/us/app/localbrief-offline-ai-notes/id6843663380) — 버전 1.4.0, 출시일, 플랫폼 요구 사항, 가격."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[MacParakeet 리뷰](/ko/power-local-llm/macparakeet-review) — 받아쓰기와 회의 녹음을 위한 무료 Mac 앱.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
