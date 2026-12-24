// Note67 Review: free open-source meeting notes app for Mac and Windows (Whisper transcription, Ollama summaries)
// Slug: note67-review
// Facts read 2026-12-24 from note67.com (home, download, ollama-setup), github.com/ZapYap-com/note67 (README, LICENSE, CHANGELOG, releases, tauri.conf.json, src-tauri sources) and the GitHub API.
// Not hands-on tested, no network capture. Locality, privacy and price statements are the maker's and are attributed.
// Companion to: meetily-review, anarlog-review, minutes-review, aloe-scribe-review

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/note67-review-hero-en.webp",
    "title": "Note67 Review: Open-Source Meeting Notes with Whisper and Ollama",
    "seoTitle": "Note67 Review: Open-Source Meeting Notes for Mac, Windows",
    "intro": "According to its maker, Note67 records a meeting on your Mac or Windows PC, transcribes it with Whisper and writes a summary with a local AI model served by Ollama. This review covers what the maker documents, what goes over the network, what it costs and how it compares.",
    "metaDescription": "Note67 review: open-source meeting notes app for Mac and Windows. The maker says it transcribes with Whisper, summarizes with local AI. Data flow, limits.",
    "twitterDescription": "Note67 review: open-source meeting notes on Mac and Windows with Whisper and Ollama, per the maker. Sources checked, not hands-on tested.",
    "audience": "Mac and Windows users who want open-source meeting notes that, according to the maker, are transcribed and summarized on their own computer.",
    "readTime": "4 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "note67 review",
    "targetKeywords": [
      "note67 review",
      "note67",
      "local meeting notes app",
      "open source meeting notes whisper ollama",
      "offline meeting transcription"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Note67 is a free, open-source meeting notes app for Mac and Windows that transcribes with Whisper models and writes summaries with a local AI model served by Ollama, according to the maker.** It is released under AGPL-3.0, and this review is based on the maker’s pages and repository, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Note67 send meeting audio to the cloud?",
        "answer": "Not according to the maker: the website says all processing happens on your device and that no data is collected. Summaries need Ollama running on the same computer.",
        "bullets": [
          "Free and open source according to the maker; the code is under AGPL-3.0.",
          "macOS 13 or newer (Apple Silicon and Intel) and Windows 10 or 11, 64-bit.",
          "The maker names no minimum RAM; the model you choose sets what the computer needs."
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
        "label": "Get Note67",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What Note67 Does",
        "anchor": "what-is-note67"
      },
      {
        "label": "What Stays Local and What Does Not",
        "anchor": "local-or-cloud"
      },
      {
        "label": "Note67 vs. Alternatives",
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
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Note67 turns recorded meetings into a transcript and a summary on your own computer, according to its maker."
          },
          {
            "type": "plain-terms",
            "text": "It records your microphone and the audio of the call, writes down what was said, labels it “You” and “Others” on a Mac per the README, and asks a local Ollama model for a summary, with no account or subscription, per the maker."
          }
        ],
        "items": [
          "Transcription uses Whisper models that the app downloads; the maker says it runs on your device.",
          "Per the README, summaries, titles and tasks come from a local model in Ollama, which you install separately.",
          "The README labels the microphone “You” and system audio “Others” (its feature list names macOS), with a live transcript, pause and resume.",
          "According to the maker, free and open source under AGPL-3.0, for macOS 13 or newer and Windows 10 or newer.",
          "Version 0.1.31 was released on December 1, 2026; the maker says release 0.2 will remove several note-app features.",
          "PromptQuorum found no company name, privacy policy or terms on note67.com; the code sits in the ZapYap-com GitHub organization."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Note67",
        "content": [
          "**Download the installer for Mac or Windows from the GitHub release page.** The first-run setup helps you pick a Whisper model, and summaries need Ollama and a model of your choice, so allow for downloads."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[note67.com](https://note67.com)"
          },
          {
            "Item": "Source code",
            "Link": "[github.com/ZapYap-com/note67](https://github.com/ZapYap-com/note67)"
          },
          {
            "Item": "macOS",
            "Link": "[0.1.31](https://github.com/ZapYap-com/note67/releases/tag/v0.1.31) (`.dmg`, Apple Silicon and Intel)"
          },
          {
            "Item": "Windows",
            "Link": "[0.1.31](https://github.com/ZapYap-com/note67/releases/tag/v0.1.31) (`.exe` or `.msi`, 64-bit)"
          },
          {
            "Item": "Licence",
            "Link": "[AGPL-3.0](https://github.com/ZapYap-com/note67/blob/main/LICENSE)"
          },
          {
            "Item": "Ollama",
            "Link": "[ollama.com](https://ollama.com)"
          }
        ],
        "note": "The maker’s download page says Free and open source, checked December 24, 2026."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Note67"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Note67": "0.1.31"
          },
          {
            "Attribute": "Last updated",
            "Note67": "December 1, 2026"
          },
          {
            "Attribute": "Licence",
            "Note67": "AGPL-3.0, open source"
          },
          {
            "Attribute": "Platform",
            "Note67": "macOS, Windows"
          },
          {
            "Attribute": "Models",
            "Note67": "Whisper; Ollama for summaries"
          },
          {
            "Attribute": "Speaker names",
            "Note67": "You / Others (macOS)"
          },
          {
            "Attribute": "Live transcript",
            "Note67": "Yes"
          },
          {
            "Attribute": "Outputs",
            "Note67": "Markdown"
          },
          {
            "Attribute": "Minimum RAM",
            "Note67": "Not stated"
          },
          {
            "Attribute": "Price",
            "Note67": "Free, per the maker"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-note67",
        "title": "What Note67 Does",
        "content": [
          "**According to its README, Note67 records the microphone and the system audio of a call, shows a live transcript and, when Ollama is running, writes a summary of the meeting.** Notes are kept in a local SQLite database and can be exported as Markdown.",
          "The README also lists pause and resume, a listen-only mode for system audio, upload of audio files for transcription, retranscription with a different Whisper model, tasks with due dates and AI-generated action items, and a global search. The release notes add a meeting prompt that offers to record when a call starts and can be switched off.",
          "As maker statements from the release notes: on a Mac, transcription runs on the GPU and the Turbo model is about five times faster than before (0.1.30); on Windows it uses AMD, NVIDIA or Intel graphics, with a fallback to the processor (0.1.31). PromptQuorum has not measured any of this.",
          "System requirements from the README: macOS 13 or newer with Screen Recording permission to capture other people’s voices, or Windows 10 or newer, where system audio needs no extra permission. The README lists Linux system audio as not done, and the releases contain no Linux build."
        ]
      },
      "details": {
        "id": "local-or-cloud",
        "title": "What Stays Local and What Does Not",
        "content": [
          "**The maker states that all processing happens on your device, that audio never leaves the machine and that the app collects no data.** PromptQuorum did not inspect the network traffic and found no privacy policy on note67.com."
        ],
        "columns": [
          "Function",
          "Where it runs"
        ],
        "rows": [
          {
            "Function": "Recording and transcription",
            "Where it runs": "On your computer, per the maker"
          },
          {
            "Function": "Summaries, titles and tasks",
            "Where it runs": "Local Ollama model, per the maker"
          },
          {
            "Function": "Ollama and its model",
            "Where it runs": "Separate install; model via `ollama pull`"
          },
          {
            "Function": "Whisper model download",
            "Where it runs": "Hugging Face, per the project source"
          },
          {
            "Function": "Updates",
            "Where it runs": "GitHub releases, per the app configuration"
          }
        ],
        "items": [
          "A meeting recording holds other people’s voices as well as yours. Recording rules differ by country and state; ask for consent where the law requires it. This is not legal advice.",
          "Per the README, notes are stored in a local SQLite database; the 0.1.29 release notes say deleting a note deletes only its own recording."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Note67 vs. Alternatives",
        "content": [
          "These meeting note apps are also in the directory."
        ],
        "columns": [
          "App",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "App": "Note67",
            "Pick it when": "You want an open-source app with Whisper and Ollama on Mac or Windows",
            "Price": "Free (per the maker)"
          },
          {
            "App": "[Meetily](/power-local-llm/meetily-review)",
            "Pick it when": "You want an open-source app that also runs on Linux",
            "Price": "Freemium"
          },
          {
            "App": "[Minutes](/power-local-llm/minutes-review)",
            "Pick it when": "You want a free MIT tool that AI assistants can search",
            "Price": "Free"
          },
          {
            "App": "[Anarlog](/power-local-llm/anarlog-review)",
            "Pick it when": "You want an open-source notepad with optional cloud features",
            "Price": "Freemium"
          },
          {
            "App": "[Aloe Scribe](/power-local-llm/aloe-scribe-review)",
            "Pick it when": "You want bundled models on Mac or Windows and accept closed source",
            "Price": "Paid"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Note67 free?",
            "a": "According to the maker’s download page, yes: it is free and open source, and the website says there are no accounts or subscriptions. The repository’s LICENSE file is AGPL-3.0."
          },
          {
            "q": "Do I need Ollama?",
            "a": "For summaries, titles and AI-generated tasks, yes: the README names Ollama as the engine for local AI summaries. Per the 0.1.27 release notes, recording no longer needs Ollama; a transcription model is enough."
          },
          {
            "q": "Which languages does it transcribe?",
            "a": "The maker publishes no language list. The release notes mention a transcription language setting and fixes for Chinese, Japanese and Korean text in transcripts (0.1.29) and summaries (0.1.27). Check accuracy in your own language before relying on it; PromptQuorum has not tested it."
          },
          {
            "q": "Which operating systems does it support?",
            "a": "macOS 13 or newer, with builds for Apple Silicon and Intel, and Windows 10 or 11, 64-bit. The README lists Linux system audio as not done, and the releases contain no Linux build."
          },
          {
            "q": "Is it still being developed?",
            "a": "GitHub lists releases on August 26, September 19, October 31, November 29 and December 1, 2026. The 0.1.27 release notes say 0.2 will focus on meeting notes and remove the graph view, hashtags, backlinks, the writing sidebar and PDF export; Markdown export stays."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "As the maker presents it, Note67’s case is price and openness: a free app with public source code under AGPL-3.0 that pairs Whisper transcription with summaries from a local Ollama model, on both Mac and Windows.",
          "Weigh that against a two-step setup because Ollama is separate, no Linux build, no named company, privacy policy or terms found on note67.com, and a 0.1.x version with feature removals announced for 0.2. The privacy statements are the maker’s; PromptQuorum has not tested the app.",
          "Check the consent rules before recording calls, and check transcription in your language before relying on it."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[note67.com](https://note67.com/): features and privacy claims.",
          "[Download page](https://note67.com/download): platforms, price and release notes.",
          "[Ollama setup guide](https://note67.com/ollama-setup): how summaries are set up.",
          "[GitHub README](https://github.com/ZapYap-com/note67): features, permissions and requirements.",
          "[LICENSE](https://github.com/ZapYap-com/note67/blob/main/LICENSE): AGPL-3.0 text.",
          "[Releases](https://github.com/ZapYap-com/note67/releases): version 0.1.31 and release dates."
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
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/note67-review-hero-de.webp",
    "title": "Note67 Test: Open-Source-Meeting-Notizen mit Whisper und Ollama",
    "seoTitle": "Note67 Test: Open-Source-Meeting-Notizen für Mac, Windows",
    "intro": "Laut Hersteller nimmt Note67 ein Meeting auf dem Mac oder Windows-PC auf, transkribiert es mit Whisper und erstellt eine Zusammenfassung mit einem lokalen KI-Modell, das Ollama bereitstellt. Dieser Test zeigt, was der Hersteller dokumentiert, was über das Netz geht, was es kostet und welche Alternativen es gibt.",
    "metaDescription": "Note67 Test: Open-Source-App für Meeting-Notizen (Mac, Windows). Laut Hersteller transkribiert sie mit Whisper, fasst mit lokaler KI zusammen. Datenfluss.",
    "twitterDescription": "Note67 Test: Open-Source-Meeting-Notizen auf Mac und Windows mit Whisper und Ollama, laut Hersteller. Quellen geprüft, nicht selbst getestet.",
    "audience": "Mac- und Windows-Nutzer, die Open-Source-Meeting-Notizen möchten, die laut Hersteller auf dem eigenen Rechner transkribiert und zusammengefasst werden.",
    "readTime": "4 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "note67 test",
    "targetKeywords": [
      "note67 test",
      "note67",
      "meeting notizen lokale ki",
      "open source meeting notizen whisper ollama",
      "meetings offline transkribieren"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Note67 ist laut Hersteller eine kostenlose Open-Source-App für Meeting-Notizen auf Mac und Windows, die mit Whisper-Modellen transkribiert und mit einem lokalen KI-Modell über Ollama zusammenfasst.** Sie steht unter AGPL-3.0; dieser Test beruht auf den Seiten und dem Repository des Herstellers, nicht auf eigener Erprobung.",
    "quickAnswerTop": {
      "de": {
        "question": "Schickt Note67 Meeting-Audio in die Cloud?",
        "answer": "Laut Hersteller nicht: Die Website sagt, die gesamte Verarbeitung laufe auf Ihrem Gerät und es würden keine Daten erhoben. Für Zusammenfassungen muss Ollama auf demselben Rechner laufen.",
        "bullets": [
          "Laut Hersteller kostenlos und quelloffen; der Code steht unter AGPL-3.0.",
          "macOS 13 oder neuer (Apple Silicon und Intel) sowie Windows 10 oder 11, 64-Bit.",
          "Einen Mindest-Arbeitsspeicher nennt der Hersteller nicht; das gewählte Modell bestimmt, was der Rechner braucht."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Note67 herunterladen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was Note67 macht",
        "anchor": "what-is-note67"
      },
      {
        "label": "Was lokal bleibt und was nicht",
        "anchor": "local-or-cloud"
      },
      {
        "label": "Note67 und Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufige Fragen",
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
            "text": "Note67 macht laut Hersteller aus aufgenommenen Meetings ein Transkript und eine Zusammenfassung auf dem eigenen Rechner."
          },
          {
            "type": "plain-terms",
            "text": "Es nimmt Mikrofon und Gesprächsaudio auf, schreibt das Gesagte mit, kennzeichnet es laut README auf dem Mac als „You“ und „Others“ und lässt ein lokales Ollama-Modell zusammenfassen, laut Hersteller ohne Konto und Abo."
          }
        ],
        "items": [
          "Die Transkription nutzt Whisper-Modelle, die die App herunterlädt; laut Hersteller läuft sie auf Ihrem Gerät.",
          "Laut README stammen Zusammenfassungen, Titel und Aufgaben von einem lokalen Modell in Ollama, das Sie separat installieren.",
          "Das README kennzeichnet das Mikrofon als „You“ und das Systemaudio als „Others“ (die Funktionsliste nennt macOS), mit Live-Transkript, Pause und Fortsetzen.",
          "Laut Hersteller kostenlos und quelloffen unter AGPL-3.0, für macOS 13 oder neuer und Windows 10 oder neuer.",
          "Version 0.1.31 erschien am 1. Dezember 2026; laut Hersteller entfernt Version 0.2 mehrere Notiz-App-Funktionen.",
          "PromptQuorum fand auf note67.com weder einen Firmennamen noch eine Datenschutzerklärung oder Nutzungsbedingungen; der Code liegt in der GitHub-Organisation ZapYap-com."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Note67 herunterladen",
        "content": [
          "**Laden Sie das Installationsprogramm für Mac oder Windows von der GitHub-Release-Seite herunter.** Die Ersteinrichtung hilft bei der Wahl eines Whisper-Modells; für Zusammenfassungen brauchen Sie Ollama und ein Modell Ihrer Wahl, also rechnen Sie mit Downloads."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[note67.com](https://note67.com)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[github.com/ZapYap-com/note67](https://github.com/ZapYap-com/note67)"
          },
          {
            "Angebot": "macOS",
            "Link": "[0.1.31](https://github.com/ZapYap-com/note67/releases/tag/v0.1.31) (`.dmg`, Apple Silicon und Intel)"
          },
          {
            "Angebot": "Windows",
            "Link": "[0.1.31](https://github.com/ZapYap-com/note67/releases/tag/v0.1.31) (`.exe` oder `.msi`, 64-Bit)"
          },
          {
            "Angebot": "Lizenz",
            "Link": "[AGPL-3.0](https://github.com/ZapYap-com/note67/blob/main/LICENSE)"
          },
          {
            "Angebot": "Ollama",
            "Link": "[ollama.com](https://ollama.com)"
          }
        ],
        "note": "Die Download-Seite des Herstellers nennt „Free and open source“, geprüft am 24. Dezember 2026."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Note67"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Note67": "0.1.31"
          },
          {
            "Merkmal": "Letztes Update",
            "Note67": "1. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Note67": "AGPL-3.0, quelloffen"
          },
          {
            "Merkmal": "Plattform",
            "Note67": "macOS, Windows"
          },
          {
            "Merkmal": "Modelle",
            "Note67": "Whisper; Ollama für Zusammenfassungen"
          },
          {
            "Merkmal": "Sprechernamen",
            "Note67": "You / Others (macOS)"
          },
          {
            "Merkmal": "Live-Transkript",
            "Note67": "Ja"
          },
          {
            "Merkmal": "Ausgaben",
            "Note67": "Markdown"
          },
          {
            "Merkmal": "Mindest-RAM",
            "Note67": "Nicht angegeben"
          },
          {
            "Merkmal": "Preis",
            "Note67": "Kostenlos, laut Hersteller"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-note67",
        "title": "Was Note67 macht",
        "content": [
          "**Laut README nimmt Note67 Mikrofon und Systemaudio eines Gesprächs auf, zeigt ein Live-Transkript und erstellt, wenn Ollama läuft, eine Zusammenfassung des Meetings.** Die Notizen liegen in einer lokalen SQLite-Datenbank und lassen sich als Markdown exportieren.",
          "Das README nennt außerdem Pause und Fortsetzen, einen reinen Mithörmodus für das Systemaudio, den Upload von Audiodateien zur Transkription, erneute Transkription mit einem anderen Whisper-Modell, Aufgaben mit Fälligkeitsdatum samt KI-erzeugten Aufgabenpunkten und eine globale Suche. Laut Versionshinweisen fragt die App beim Start eines Anrufs, ob sie aufnehmen soll; das lässt sich abschalten.",
          "Als Herstellerangaben aus den Versionshinweisen: Auf dem Mac läuft die Transkription auf der GPU, das Turbo-Modell ist etwa fünfmal schneller als zuvor (0.1.30); unter Windows nutzt sie AMD-, NVIDIA- oder Intel-Grafik mit Rückfall auf den Prozessor (0.1.31). PromptQuorum hat davon nichts gemessen.",
          "Systemanforderungen laut README: macOS 13 oder neuer mit Berechtigung zur Bildschirmaufnahme, um die Stimmen anderer aufzuzeichnen, oder Windows 10 oder neuer, wo das Systemaudio keine zusätzliche Berechtigung braucht. Linux-Systemaudio ist laut README nicht umgesetzt, und die Releases enthalten kein Linux-Paket."
        ]
      },
      "details": {
        "id": "local-or-cloud",
        "title": "Was lokal bleibt und was nicht",
        "content": [
          "**Der Hersteller erklärt, dass die gesamte Verarbeitung auf Ihrem Gerät stattfindet, Audio den Rechner nie verlässt und die App keine Daten erhebt.** PromptQuorum hat den Netzwerkverkehr nicht geprüft und auf note67.com keine Datenschutzerklärung gefunden."
        ],
        "columns": [
          "Funktion",
          "Wo sie läuft"
        ],
        "rows": [
          {
            "Funktion": "Aufnahme und Transkription",
            "Wo sie läuft": "Auf dem Rechner, laut Hersteller"
          },
          {
            "Funktion": "Zusammenfassungen, Titel, Aufgaben",
            "Wo sie läuft": "Lokales Ollama-Modell, laut Hersteller"
          },
          {
            "Funktion": "Ollama und sein Modell",
            "Wo sie läuft": "Separat installiert; Modell per `ollama pull`"
          },
          {
            "Funktion": "Download des Whisper-Modells",
            "Wo sie läuft": "Hugging Face, laut Projektquellcode"
          },
          {
            "Funktion": "Updates",
            "Wo sie läuft": "GitHub-Releases, laut App-Konfiguration"
          }
        ],
        "items": [
          "Eine Meeting-Aufnahme enthält neben Ihrer auch die Stimmen anderer. Die Regeln zum Aufzeichnen unterscheiden sich nach Land und Bundesstaat; holen Sie eine Einwilligung ein, wo das Gesetz es verlangt. Das ist keine Rechtsberatung.",
          "Laut README liegen Notizen in einer lokalen SQLite-Datenbank; laut den Versionshinweisen 0.1.29 wird beim Löschen einer Notiz nur deren eigene Aufnahme gelöscht."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Note67 und Alternativen",
        "content": [
          "Diese Apps für Meeting-Notizen stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "App",
          "Passend, wenn",
          "Preis"
        ],
        "rows": [
          {
            "App": "Note67",
            "Passend, wenn": "Sie möchten eine Open-Source-App mit Whisper und Ollama auf Mac oder Windows",
            "Preis": "Kostenlos (laut Hersteller)"
          },
          {
            "App": "[Meetily](/de/power-local-llm/meetily-review)",
            "Passend, wenn": "Sie eine quelloffene App suchen, die auch unter Linux läuft",
            "Preis": "Freemium"
          },
          {
            "App": "[Minutes](/de/power-local-llm/minutes-review)",
            "Passend, wenn": "Sie ein kostenloses MIT-Werkzeug wollen, das KI-Assistenten durchsuchen",
            "Preis": "Kostenlos"
          },
          {
            "App": "[Anarlog](/de/power-local-llm/anarlog-review)",
            "Passend, wenn": "Sie ein quelloffenes Notizwerkzeug mit optionalen Cloud-Funktionen wollen",
            "Preis": "Freemium"
          },
          {
            "App": "[Aloe Scribe](/de/power-local-llm/aloe-scribe-review)",
            "Passend, wenn": "Sie mitgelieferte Modelle für Mac oder Windows wollen und geschlossenen Code akzeptieren",
            "Preis": "Kostenpflichtig"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Note67 kostenlos?",
            "a": "Laut Download-Seite des Herstellers ja: Die App ist kostenlos und quelloffen, und die Website nennt keine Konten oder Abos. Die LICENSE-Datei des Repositorys ist AGPL-3.0."
          },
          {
            "q": "Brauche ich Ollama?",
            "a": "Für Zusammenfassungen, Titel und KI-erzeugte Aufgaben ja: Das README nennt Ollama als Engine für lokale KI-Zusammenfassungen. Laut den Versionshinweisen 0.1.27 braucht die Aufnahme kein Ollama mehr; ein Transkriptionsmodell genügt."
          },
          {
            "q": "Welche Sprachen transkribiert es?",
            "a": "Der Hersteller veröffentlicht keine Sprachliste. Die Versionshinweise erwähnen eine Einstellung für die Transkriptionssprache und Korrekturen für chinesischen, japanischen und koreanischen Text in Transkripten (0.1.29) und Zusammenfassungen (0.1.27). Prüfen Sie die Genauigkeit in Ihrer Sprache, bevor Sie sich darauf verlassen; PromptQuorum hat sie nicht getestet."
          },
          {
            "q": "Welche Betriebssysteme werden unterstützt?",
            "a": "macOS 13 oder neuer mit Builds für Apple Silicon und Intel sowie Windows 10 oder 11, 64-Bit. Linux-Systemaudio ist laut README nicht umgesetzt, und die Releases enthalten kein Linux-Paket."
          },
          {
            "q": "Wird es noch weiterentwickelt?",
            "a": "GitHub listet Releases vom 26. August, 19. September, 31. Oktober, 29. November und 1. Dezember 2026. Laut den Versionshinweisen 0.1.27 konzentriert sich 0.2 auf Meeting-Notizen und entfernt Graphansicht, Hashtags, Backlinks, Schreib-Seitenleiste und PDF-Export; der Markdown-Export bleibt."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Wie der Hersteller es darstellt, sprechen für Note67 Preis und Offenheit: eine kostenlose App mit öffentlichem Quellcode unter AGPL-3.0, die Whisper-Transkription mit Zusammenfassungen eines lokalen Ollama-Modells verbindet, auf Mac und Windows.",
          "Dagegen stehen eine Einrichtung in zwei Schritten, weil Ollama separat ist, kein Linux-Paket, auf note67.com keine genannte Firma, keine Datenschutzerklärung und keine Nutzungsbedingungen sowie eine 0.1.x-Version mit angekündigten Funktionsstreichungen in 0.2. Die Datenschutzangaben stammen vom Hersteller; PromptQuorum hat die App nicht getestet.",
          "Klären Sie die Einwilligungsregeln, bevor Sie Gespräche aufnehmen, und prüfen Sie die Transkription in Ihrer Sprache, bevor Sie sich darauf verlassen."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[note67.com](https://note67.com/): Funktionen und Datenschutzangaben.",
          "[Download-Seite](https://note67.com/download): Plattformen, Preis und Versionshinweise.",
          "[Ollama-Einrichtung](https://note67.com/ollama-setup): wie Zusammenfassungen eingerichtet werden.",
          "[GitHub-README](https://github.com/ZapYap-com/note67): Funktionen, Berechtigungen und Anforderungen.",
          "[LICENSE](https://github.com/ZapYap-com/note67/blob/main/LICENSE): AGPL-3.0-Text.",
          "[Releases](https://github.com/ZapYap-com/note67/releases): Version 0.1.31 und Veröffentlichungsdaten."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Lokale KI für Sprache und Audio im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared)",
          "[Verzeichnis lokaler KI-Apps](/de/directory)"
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
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/note67-review-hero-es.webp",
    "title": "Note67, análisis: notas de reuniones de código abierto con Whisper y Ollama",
    "seoTitle": "Note67, análisis: notas de reuniones abiertas, Mac y Win",
    "intro": "Según su creador, Note67 graba una reunión en tu Mac o PC con Windows, la transcribe con Whisper y escribe un resumen con un modelo de IA local que sirve Ollama. Este análisis recoge lo que documenta el creador, qué viaja por la red, cuánto cuesta y cómo se compara.",
    "metaDescription": "Note67, análisis: app de notas de reuniones de código abierto (Mac, Windows). El creador dice que transcribe con Whisper y resume con IA local.",
    "twitterDescription": "Note67, análisis: notas de reuniones de código abierto en Mac y Windows con Whisper y Ollama, según el creador. Fuentes revisadas, sin prueba práctica.",
    "audience": "Usuarios de Mac y Windows que quieren notas de reuniones de código abierto que, según el creador, se transcriben y resumen en su propio equipo.",
    "readTime": "4 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "note67 análisis",
    "targetKeywords": [
      "note67 análisis",
      "note67",
      "notas de reuniones ia local",
      "notas de reuniones código abierto whisper ollama",
      "transcribir reuniones sin conexión"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Note67 es, según su creador, una app gratuita y de código abierto de notas de reuniones para Mac y Windows que transcribe con modelos Whisper y resume con un modelo de IA local servido por Ollama.** Se publica bajo AGPL-3.0; este análisis se basa en las páginas y el repositorio del creador, no en una prueba práctica.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Note67 envía el audio de las reuniones a la nube?",
        "answer": "No según el creador: el sitio web dice que todo el procesamiento ocurre en tu dispositivo y que no se recogen datos. Los resúmenes necesitan Ollama en el mismo equipo.",
        "bullets": [
          "Gratis y de código abierto según el creador; el código está bajo AGPL-3.0.",
          "macOS 13 o posterior (Apple Silicon e Intel) y Windows 10 u 11, de 64 bits.",
          "El creador no indica una RAM mínima; el modelo que elijas fija lo que necesita el equipo."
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
        "label": "Descargar Note67",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace Note67",
        "anchor": "what-is-note67"
      },
      {
        "label": "Qué se queda en local y qué no",
        "anchor": "local-or-cloud"
      },
      {
        "label": "Note67 frente a las alternativas",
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
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Note67 convierte reuniones grabadas en una transcripción y un resumen en tu propio equipo, según su creador."
          },
          {
            "type": "plain-terms",
            "text": "Graba tu micrófono y el audio de la llamada, anota lo que se dijo, lo etiqueta como «You» y «Others» en Mac según el README y pide un resumen a un modelo local de Ollama, sin cuenta ni suscripción según el creador."
          }
        ],
        "items": [
          "La transcripción usa modelos Whisper que la app descarga; el creador dice que se ejecuta en tu dispositivo.",
          "Según el README, los resúmenes, títulos y tareas vienen de un modelo local en Ollama, que se instala por separado.",
          "El README etiqueta el micrófono como «You» y el audio del sistema como «Others» (su lista de funciones menciona macOS), con transcripción en vivo, pausa y reanudación.",
          "Según el creador, gratis y de código abierto bajo AGPL-3.0, para macOS 13 o posterior y Windows 10 o posterior.",
          "La versión 0.1.31 salió el 1 de diciembre de 2026; según el creador, la versión 0.2 quitará varias funciones de app de notas.",
          "PromptQuorum no encontró en note67.com ningún nombre de empresa, política de privacidad ni condiciones; el código está en la organización de GitHub ZapYap-com."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descargar Note67",
        "content": [
          "**Descarga el instalador para Mac o Windows desde la página de versiones de GitHub.** El asistente del primer inicio ayuda a elegir un modelo Whisper; los resúmenes necesitan Ollama y un modelo a tu elección, así que cuenta con descargas."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[note67.com](https://note67.com)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[github.com/ZapYap-com/note67](https://github.com/ZapYap-com/note67)"
          },
          {
            "Elemento": "macOS",
            "Enlace": "[0.1.31](https://github.com/ZapYap-com/note67/releases/tag/v0.1.31) (`.dmg`, Apple Silicon e Intel)"
          },
          {
            "Elemento": "Windows",
            "Enlace": "[0.1.31](https://github.com/ZapYap-com/note67/releases/tag/v0.1.31) (`.exe` o `.msi`, 64 bits)"
          },
          {
            "Elemento": "Licencia",
            "Enlace": "[AGPL-3.0](https://github.com/ZapYap-com/note67/blob/main/LICENSE)"
          },
          {
            "Elemento": "Ollama",
            "Enlace": "[ollama.com](https://ollama.com)"
          }
        ],
        "note": "La página de descarga del creador dice «Free and open source», comprobado el 24 de diciembre de 2026."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Característica",
          "Note67"
        ],
        "rows": [
          {
            "Característica": "Versión",
            "Note67": "0.1.31"
          },
          {
            "Característica": "Última actualización",
            "Note67": "1 de diciembre de 2026"
          },
          {
            "Característica": "Licencia",
            "Note67": "AGPL-3.0, código abierto"
          },
          {
            "Característica": "Plataforma",
            "Note67": "macOS, Windows"
          },
          {
            "Característica": "Modelos",
            "Note67": "Whisper; Ollama para resúmenes"
          },
          {
            "Característica": "Nombres de hablantes",
            "Note67": "You / Others (macOS)"
          },
          {
            "Característica": "Transcripción en vivo",
            "Note67": "Sí"
          },
          {
            "Característica": "Salidas",
            "Note67": "Markdown"
          },
          {
            "Característica": "RAM mínima",
            "Note67": "No indicada"
          },
          {
            "Característica": "Precio",
            "Note67": "Gratis, según el creador"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-note67",
        "title": "Qué hace Note67",
        "content": [
          "**Según su README, Note67 graba el micrófono y el audio del sistema de una llamada, muestra una transcripción en vivo y, si Ollama está en marcha, escribe un resumen de la reunión.** Las notas se guardan en una base de datos SQLite local y se pueden exportar a Markdown.",
          "El README también menciona pausa y reanudación, un modo solo de escucha para el audio del sistema, la subida de archivos de audio para transcribirlos, la retranscripción con otro modelo Whisper, tareas con fecha límite y acciones generadas por IA, y una búsqueda global. Las notas de versión añaden un aviso que ofrece grabar cuando empieza una llamada y que se puede desactivar.",
          "Como afirmaciones del creador en las notas de versión: en Mac la transcripción se ejecuta en la GPU y el modelo Turbo es unas cinco veces más rápido que antes (0.1.30); en Windows usa gráficos AMD, NVIDIA o Intel, con vuelta al procesador (0.1.31). PromptQuorum no ha medido nada de esto.",
          "Requisitos según el README: macOS 13 o posterior con permiso de grabación de pantalla para captar las voces de los demás, o Windows 10 o posterior, donde el audio del sistema no necesita permisos extra. El README indica que el audio del sistema en Linux no está hecho, y las versiones no incluyen paquete para Linux."
        ]
      },
      "details": {
        "id": "local-or-cloud",
        "title": "Qué se queda en local y qué no",
        "content": [
          "**El creador afirma que todo el procesamiento ocurre en tu dispositivo, que el audio nunca sale del equipo y que la app no recoge datos.** PromptQuorum no inspeccionó el tráfico de red y no encontró política de privacidad en note67.com."
        ],
        "columns": [
          "Función",
          "Dónde se ejecuta"
        ],
        "rows": [
          {
            "Función": "Grabación y transcripción",
            "Dónde se ejecuta": "En tu equipo, según el creador"
          },
          {
            "Función": "Resúmenes, títulos y tareas",
            "Dónde se ejecuta": "Modelo local de Ollama, según el creador"
          },
          {
            "Función": "Ollama y su modelo",
            "Dónde se ejecuta": "Instalación aparte; modelo con `ollama pull`"
          },
          {
            "Función": "Descarga del modelo Whisper",
            "Dónde se ejecuta": "Hugging Face, según el código fuente"
          },
          {
            "Función": "Actualizaciones",
            "Dónde se ejecuta": "Versiones de GitHub, según la configuración"
          }
        ],
        "items": [
          "Una grabación de reunión contiene también las voces de otras personas. Las normas sobre grabar varían según el país y el estado; pide consentimiento donde la ley lo exija. Esto no es asesoramiento jurídico.",
          "Según el README, las notas se guardan en una base SQLite local; según las notas de la versión 0.1.29, borrar una nota solo borra su propia grabación."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Note67 frente a las alternativas",
        "content": [
          "Estas apps de notas de reuniones también están en el directorio."
        ],
        "columns": [
          "Aplicación",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Aplicación": "Note67",
            "Elígela si": "Quieres una app de código abierto con Whisper y Ollama en Mac o Windows",
            "Precio": "Gratis (según el creador)"
          },
          {
            "Aplicación": "[Meetily](/es/power-local-llm/meetily-review)",
            "Elígela si": "Quieres una app de código abierto que también funcione en Linux",
            "Precio": "Freemium"
          },
          {
            "Aplicación": "[Minutes](/es/power-local-llm/minutes-review)",
            "Elígela si": "Quieres una herramienta MIT gratuita que los asistentes de IA puedan consultar",
            "Precio": "Gratis"
          },
          {
            "Aplicación": "[Anarlog](/es/power-local-llm/anarlog-review)",
            "Elígela si": "Quieres un bloc de notas abierto con funciones opcionales en la nube",
            "Precio": "Freemium"
          },
          {
            "Aplicación": "[Aloe Scribe](/es/power-local-llm/aloe-scribe-review)",
            "Elígela si": "Quieres modelos incluidos en Mac o Windows y aceptas el código cerrado",
            "Precio": "De pago"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Note67 es gratis?",
            "a": "Según la página de descarga del creador, sí: es gratis y de código abierto, y el sitio no menciona cuentas ni suscripciones. El archivo LICENSE del repositorio es AGPL-3.0."
          },
          {
            "q": "¿Necesito Ollama?",
            "a": "Para resúmenes, títulos y tareas generadas por IA, sí: el README nombra Ollama como motor de los resúmenes de IA local. Según las notas de la versión 0.1.27, grabar ya no requiere Ollama; basta un modelo de transcripción."
          },
          {
            "q": "¿Qué idiomas transcribe?",
            "a": "El creador no publica una lista de idiomas. Las notas de versión mencionan un ajuste del idioma de transcripción y correcciones para texto en chino, japonés y coreano en las transcripciones (0.1.29) y los resúmenes (0.1.27). Comprueba la precisión en tu idioma antes de fiarte; PromptQuorum no la ha probado."
          },
          {
            "q": "¿Qué sistemas operativos admite?",
            "a": "macOS 13 o posterior, con versiones para Apple Silicon e Intel, y Windows 10 u 11, de 64 bits. El README indica que el audio del sistema en Linux no está hecho, y las versiones no incluyen paquete para Linux."
          },
          {
            "q": "¿Sigue en desarrollo?",
            "a": "GitHub lista versiones del 26 de agosto, 19 de septiembre, 31 de octubre, 29 de noviembre y 1 de diciembre de 2026. Según las notas de la versión 0.1.27, la 0.2 se centrará en las notas de reuniones y quitará la vista de grafo, las etiquetas, los retroenlaces, la barra lateral de escritura y la exportación a PDF; la exportación a Markdown se mantiene."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Tal como lo presenta el creador, el argumento de Note67 es el precio y la apertura: una app gratuita con código público bajo AGPL-3.0 que une la transcripción con Whisper y los resúmenes de un modelo local de Ollama, en Mac y en Windows.",
          "Hay que sopesarlo con una configuración en dos pasos porque Ollama va aparte, la ausencia de paquete para Linux, ninguna empresa nombrada ni política de privacidad ni condiciones en note67.com, y una versión 0.1.x con supresión de funciones anunciada para la 0.2. Las afirmaciones sobre privacidad son del creador; PromptQuorum no ha probado la app.",
          "Comprueba las reglas de consentimiento antes de grabar llamadas y verifica la transcripción en tu idioma antes de fiarte."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[note67.com](https://note67.com/): funciones y afirmaciones de privacidad.",
          "[Página de descarga](https://note67.com/download): plataformas, precio y notas de versión.",
          "[Guía de Ollama](https://note67.com/ollama-setup): cómo se configuran los resúmenes.",
          "[README de GitHub](https://github.com/ZapYap-com/note67): funciones, permisos y requisitos.",
          "[LICENSE](https://github.com/ZapYap-com/note67/blob/main/LICENSE): texto de la AGPL-3.0.",
          "[Versiones](https://github.com/ZapYap-com/note67/releases): versión 0.1.31 y fechas de publicación."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[IA local de voz y audio: comparativa](/es/power-local-llm/local-llm-voice-audio-compared)",
          "[Directorio de aplicaciones de IA local](/es/directory)"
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
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/note67-review-hero-fr.webp",
    "title": "Test Note67 : notes de réunion open source avec Whisper et Ollama",
    "seoTitle": "Test Note67 : notes de réunion open source, Mac et Windows",
    "intro": "Selon son éditeur, Note67 enregistre une réunion sur votre Mac ou votre PC Windows, la transcrit avec Whisper et rédige un résumé avec un modèle d’IA locale servi par Ollama. Ce test présente ce que documente l’éditeur, ce qui transite par le réseau, le prix et les alternatives.",
    "metaDescription": "Test Note67 : appli open source de notes de réunion (Mac, Windows). L’éditeur dit qu’elle transcrit avec Whisper et résume avec une IA locale.",
    "twitterDescription": "Test Note67 : notes de réunion open source sur Mac et Windows avec Whisper et Ollama, selon l’éditeur. Sources vérifiées, non testé en conditions réelles.",
    "audience": "Utilisateurs de Mac et de Windows qui veulent des notes de réunion open source qui, selon l’éditeur, sont transcrites et résumées sur leur propre ordinateur.",
    "readTime": "4 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "test note67",
    "targetKeywords": [
      "test note67",
      "note67",
      "notes de réunion ia locale",
      "notes de réunion open source whisper ollama",
      "transcription de réunion hors ligne"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Note67 est, selon l’éditeur, une appli gratuite et open source de notes de réunion pour Mac et Windows, qui transcrit avec des modèles Whisper et résume avec un modèle d’IA locale servi par Ollama.** Elle est publiée sous AGPL-3.0 ; ce test s’appuie sur les pages et le dépôt de l’éditeur, pas sur un essai pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "Note67 envoie-t-il l’audio des réunions dans le cloud ?",
        "answer": "Pas d’après l’éditeur : le site indique que tout le traitement se fait sur votre appareil et qu’aucune donnée n’est collectée. Les résumés exigent qu’Ollama tourne sur le même ordinateur.",
        "bullets": [
          "Gratuit et open source selon l’éditeur ; le code est sous AGPL-3.0.",
          "macOS 13 ou version ultérieure (Apple Silicon et Intel) et Windows 10 ou 11, 64 bits.",
          "L’éditeur ne cite aucune RAM minimale ; le modèle choisi détermine ce qu’il faut à l’ordinateur."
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
        "label": "Télécharger Note67",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait Note67",
        "anchor": "what-is-note67"
      },
      {
        "label": "Ce qui reste local et ce qui ne le reste pas",
        "anchor": "local-or-cloud"
      },
      {
        "label": "Note67 face aux alternatives",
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
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Note67 transforme des réunions enregistrées en transcription et en résumé sur votre propre ordinateur, selon son éditeur."
          },
          {
            "type": "plain-terms",
            "text": "Il enregistre votre micro et le son de l’appel, note ce qui est dit, l’étiquette « You » et « Others » sur Mac d’après le README, et demande un résumé à un modèle Ollama local, sans compte ni abonnement selon l’éditeur."
          }
        ],
        "items": [
          "La transcription utilise des modèles Whisper que l’appli télécharge ; l’éditeur affirme qu’elle s’exécute sur votre appareil.",
          "D’après le README, résumés, titres et tâches viennent d’un modèle local dans Ollama, à installer séparément.",
          "Le README étiquette le micro « You » et le son système « Others » (sa liste de fonctions cite macOS), avec transcription en direct, pause et reprise.",
          "Selon l’éditeur, gratuit et open source sous AGPL-3.0, pour macOS 13 ou ultérieur et Windows 10 ou ultérieur.",
          "La version 0.1.31 est sortie le 1er décembre 2026 ; selon l’éditeur, la version 0.2 supprimera plusieurs fonctions de prise de notes.",
          "PromptQuorum n’a trouvé sur note67.com ni nom de société, ni politique de confidentialité, ni conditions d’utilisation ; le code se trouve dans l’organisation GitHub ZapYap-com."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Télécharger Note67",
        "content": [
          "**Téléchargez l’installateur pour Mac ou Windows depuis la page de versions GitHub.** L’assistant de premier lancement aide à choisir un modèle Whisper ; les résumés demandent Ollama et un modèle de votre choix, prévoyez donc des téléchargements."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[note67.com](https://note67.com)"
          },
          {
            "Élément": "Code source",
            "Lien": "[github.com/ZapYap-com/note67](https://github.com/ZapYap-com/note67)"
          },
          {
            "Élément": "macOS",
            "Lien": "[0.1.31](https://github.com/ZapYap-com/note67/releases/tag/v0.1.31) (`.dmg`, Apple Silicon et Intel)"
          },
          {
            "Élément": "Windows",
            "Lien": "[0.1.31](https://github.com/ZapYap-com/note67/releases/tag/v0.1.31) (`.exe` ou `.msi`, 64 bits)"
          },
          {
            "Élément": "Licence",
            "Lien": "[AGPL-3.0](https://github.com/ZapYap-com/note67/blob/main/LICENSE)"
          },
          {
            "Élément": "Ollama",
            "Lien": "[ollama.com](https://ollama.com)"
          }
        ],
        "note": "La page de téléchargement de l’éditeur indique « Free and open source », vérifié le 24 décembre 2026."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Note67"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Note67": "0.1.31"
          },
          {
            "Critère": "Dernière mise à jour",
            "Note67": "1er décembre 2026"
          },
          {
            "Critère": "Licence",
            "Note67": "AGPL-3.0, open source"
          },
          {
            "Critère": "Plateforme",
            "Note67": "macOS, Windows"
          },
          {
            "Critère": "Modèles",
            "Note67": "Whisper ; Ollama pour les résumés"
          },
          {
            "Critère": "Noms des intervenants",
            "Note67": "You / Others (macOS)"
          },
          {
            "Critère": "Transcription en direct",
            "Note67": "Oui"
          },
          {
            "Critère": "Sorties",
            "Note67": "Markdown"
          },
          {
            "Critère": "RAM minimale",
            "Note67": "Non précisée"
          },
          {
            "Critère": "Prix",
            "Note67": "Gratuit, selon l’éditeur"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-note67",
        "title": "Ce que fait Note67",
        "content": [
          "**D’après son README, Note67 enregistre le micro et le son système d’un appel, affiche une transcription en direct et, quand Ollama tourne, rédige un résumé de la réunion.** Les notes sont conservées dans une base SQLite locale et s’exportent en Markdown.",
          "Le README cite aussi pause et reprise, un mode écoute seule du son système, l’import de fichiers audio à transcrire, la retranscription avec un autre modèle Whisper, des tâches avec échéance et des actions générées par l’IA, ainsi qu’une recherche globale. Les notes de version ajoutent une invite qui propose d’enregistrer au début d’un appel et qui peut être désactivée.",
          "Affirmations de l’éditeur tirées des notes de version : sur Mac, la transcription s’exécute sur le GPU et le modèle Turbo est environ cinq fois plus rapide qu’avant (0.1.30) ; sous Windows, elle utilise les graphiques AMD, NVIDIA ou Intel, avec repli sur le processeur (0.1.31). PromptQuorum n’a rien mesuré de tout cela.",
          "Configuration requise d’après le README : macOS 13 ou ultérieur avec l’autorisation d’enregistrement de l’écran pour capter les voix des autres, ou Windows 10 ou ultérieur, où le son système ne demande aucune autorisation supplémentaire. Le README indique que le son système sous Linux n’est pas réalisé, et les versions ne contiennent pas de paquet Linux."
        ]
      },
      "details": {
        "id": "local-or-cloud",
        "title": "Ce qui reste local et ce qui ne le reste pas",
        "content": [
          "**L’éditeur déclare que tout le traitement se fait sur votre appareil, que l’audio ne quitte jamais la machine et que l’appli ne collecte aucune donnée.** PromptQuorum n’a pas inspecté le trafic réseau et n’a trouvé aucune politique de confidentialité sur note67.com."
        ],
        "columns": [
          "Fonction",
          "Lieu d’exécution"
        ],
        "rows": [
          {
            "Fonction": "Enregistrement et transcription",
            "Lieu d’exécution": "Sur votre ordinateur, selon l’éditeur"
          },
          {
            "Fonction": "Résumés, titres et tâches",
            "Lieu d’exécution": "Modèle Ollama local, selon l’éditeur"
          },
          {
            "Fonction": "Ollama et son modèle",
            "Lieu d’exécution": "Installé à part ; modèle via `ollama pull`"
          },
          {
            "Fonction": "Téléchargement du modèle Whisper",
            "Lieu d’exécution": "Hugging Face, selon le code source"
          },
          {
            "Fonction": "Mises à jour",
            "Lieu d’exécution": "Versions GitHub, selon la configuration"
          }
        ],
        "items": [
          "Un enregistrement de réunion contient aussi la voix des autres participants. Les règles d’enregistrement varient selon le pays et l’État ; demandez leur consentement là où la loi l’exige. Ce n’est pas un avis juridique.",
          "D’après le README, les notes sont stockées dans une base SQLite locale ; selon les notes de version 0.1.29, supprimer une note ne supprime que son propre enregistrement."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Note67 face aux alternatives",
        "content": [
          "Ces applis de notes de réunion figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Application",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Application": "Note67",
            "À choisir si": "Vous voulez une appli open source avec Whisper et Ollama sur Mac ou Windows",
            "Prix": "Gratuit (selon l’éditeur)"
          },
          {
            "Application": "[Meetily](/fr/power-local-llm/meetily-review)",
            "À choisir si": "Vous voulez une application open source qui tourne aussi sous Linux",
            "Prix": "Freemium"
          },
          {
            "Application": "[Minutes](/fr/power-local-llm/minutes-review)",
            "À choisir si": "Vous voulez un outil MIT gratuit que des assistants IA peuvent interroger",
            "Prix": "Gratuit"
          },
          {
            "Application": "[Anarlog](/fr/power-local-llm/anarlog-review)",
            "À choisir si": "Vous voulez un bloc-notes open source avec des options cloud",
            "Prix": "Freemium"
          },
          {
            "Application": "[Aloe Scribe](/fr/power-local-llm/aloe-scribe-review)",
            "À choisir si": "Vous voulez des modèles fournis sur Mac ou Windows et acceptez le code fermé",
            "Prix": "Payant"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Note67 est-il gratuit ?",
            "a": "Selon la page de téléchargement de l’éditeur, oui : il est gratuit et open source, et le site ne mentionne ni compte ni abonnement. Le fichier LICENSE du dépôt est AGPL-3.0."
          },
          {
            "q": "Faut-il Ollama ?",
            "a": "Pour les résumés, les titres et les tâches générées par l’IA, oui : le README nomme Ollama comme moteur des résumés d’IA locale. Selon les notes de version 0.1.27, l’enregistrement n’exige plus Ollama ; un modèle de transcription suffit."
          },
          {
            "q": "Quelles langues transcrit-il ?",
            "a": "L’éditeur ne publie pas de liste de langues. Les notes de version mentionnent un réglage de la langue de transcription et des corrections pour le texte chinois, japonais et coréen dans les transcriptions (0.1.29) et les résumés (0.1.27). Vérifiez la précision dans votre langue avant de vous y fier ; PromptQuorum ne l’a pas testée."
          },
          {
            "q": "Quels systèmes d’exploitation sont pris en charge ?",
            "a": "macOS 13 ou ultérieur, avec des versions pour Apple Silicon et Intel, et Windows 10 ou 11, 64 bits. Le README indique que le son système sous Linux n’est pas réalisé, et les versions ne contiennent pas de paquet Linux."
          },
          {
            "q": "Est-il toujours développé ?",
            "a": "GitHub liste des versions les 26 août, 19 septembre, 31 octobre, 29 novembre et 1er décembre 2026. Selon les notes de version 0.1.27, la 0.2 se concentrera sur les notes de réunion et supprimera la vue graphe, les hashtags, les rétroliens, la barre latérale d’écriture et l’export PDF ; l’export Markdown reste."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Tel que l’éditeur le présente, l’atout de Note67 est le prix et l’ouverture : une appli gratuite au code source public sous AGPL-3.0, qui associe la transcription Whisper à des résumés d’un modèle Ollama local, sur Mac comme sur Windows.",
          "À mettre en balance : une installation en deux étapes puisqu’Ollama est séparé, pas de paquet Linux, aucune société nommée ni politique de confidentialité ni conditions trouvées sur note67.com, et une version 0.1.x dont la 0.2 annonce des suppressions de fonctions. Les déclarations de confidentialité sont celles de l’éditeur ; PromptQuorum n’a pas testé l’appli.",
          "Vérifiez les règles de consentement avant d’enregistrer des appels, et contrôlez la transcription dans votre langue avant de vous y fier."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[note67.com](https://note67.com/) : fonctions et déclarations de confidentialité.",
          "[Page de téléchargement](https://note67.com/download) : plateformes, prix et notes de version.",
          "[Guide Ollama](https://note67.com/ollama-setup) : mise en place des résumés.",
          "[README GitHub](https://github.com/ZapYap-com/note67) : fonctions, autorisations et prérequis.",
          "[LICENSE](https://github.com/ZapYap-com/note67/blob/main/LICENSE) : texte de l’AGPL-3.0.",
          "[Versions](https://github.com/ZapYap-com/note67/releases) : version 0.1.31 et dates de sortie."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[IA locale pour la voix et l’audio : comparatif](/fr/power-local-llm/local-llm-voice-audio-compared)",
          "[Annuaire des applications d’IA locale](/fr/directory)"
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
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/note67-review-hero-ja.webp",
    "title": "Note67レビュー：WhisperとOllamaで使うオープンソース会議ノート",
    "seoTitle": "Note67レビュー：Mac・Win向け会議ノート",
    "intro": "開発元によると、Note67はMacまたはWindows PCで会議を録音し、Whisperで文字起こしし、Ollamaが動かすローカルAIモデルで要約を作成します。このレビューでは、開発元が公開している内容、通信の有無、料金、他アプリとの違いをまとめます。",
    "metaDescription": "Note67レビュー：Mac・Windows向けのオープンソース会議ノートアプリ。開発元によるとWhisperで文字起こしし、ローカルAIで要約します。データの流れと制限事項を解説。",
    "twitterDescription": "Note67レビュー：WhisperとOllamaを使うMac・Windows向けのオープンソース会議ノート（開発元の説明）。情報源は確認済み、実機テストは未実施。",
    "audience": "開発元によると文字起こしも要約も自分のパソコン上で行われる、オープンソースの会議ノートを使いたいMac・Windowsユーザー。",
    "readTime": "4分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "note67 レビュー",
    "targetKeywords": [
      "note67 レビュー",
      "note67",
      "ローカルAI 会議ノート",
      "オープンソース 会議ノート whisper ollama",
      "会議 文字起こし オフライン"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Note67は、開発元によると、Whisperモデルで文字起こしし、Ollamaが動かすローカルAIモデルで要約するMac・Windows向けの無料オープンソース会議ノートアプリです。** ライセンスはAGPL-3.0で、このレビューは開発元のページとリポジトリに基づくもので、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Note67は会議の音声をクラウドに送りますか。",
        "answer": "開発元によると送りません。公式サイトでは、すべての処理は端末内で行われ、データは収集されないとされています。要約には同じパソコンでOllamaを動かしておく必要があります。",
        "bullets": [
          "開発元によると無料のオープンソースで、コードはAGPL-3.0です。",
          "macOS 13以降（Apple SiliconとIntel）とWindows 10または11（64ビット）。",
          "開発元は最小メモリ容量を示していません。選ぶモデルによって必要な性能が変わります。"
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "ひとことで",
        "anchor": "quick-answer"
      },
      {
        "label": "Note67を入手する",
        "anchor": "get-it"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "Note67でできること",
        "anchor": "what-is-note67"
      },
      {
        "label": "端末内に残るものと外に出るもの",
        "anchor": "local-or-cloud"
      },
      {
        "label": "Note67と代替アプリ",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "総評",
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
            "text": "開発元によると、Note67は録音した会議を自分のパソコン上で文字起こしと要約にします。"
          },
          {
            "type": "plain-terms",
            "text": "マイクと通話の音声を録音して内容を書き起こし、READMEによればMacでは「You」と「Others」に分けて表示し、ローカルのOllamaモデルに要約を依頼します。開発元によると、アカウントもサブスクリプションも不要です。"
          }
        ],
        "items": [
          "文字起こしにはアプリがダウンロードするWhisperモデルを使い、開発元によると端末内で動作します。",
          "READMEによると、要約・タイトル・タスクは、別途インストールするOllamaのローカルモデルが作成します。",
          "READMEではマイクを「You」、システム音声を「Others」と区別します（機能一覧ではmacOSと記載）。リアルタイム文字起こし、一時停止と再開にも対応します。",
          "開発元によると、AGPL-3.0の無料オープンソースで、macOS 13以降とWindows 10以降に対応します。",
          "バージョン0.1.31は2026年12月1日に公開されました。開発元によると、0.2ではノートアプリ向けの機能がいくつか削除されます。",
          "PromptQuorumは、note67.comで運営会社名、プライバシーポリシー、利用規約を見つけられませんでした。コードはGitHubのZapYap-com組織にあります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Note67を入手する",
        "content": [
          "**MacまたはWindows用のインストーラーはGitHubのリリースページからダウンロードします。** 初回セットアップでWhisperモデルを選べます。要約にはOllamaと好みのモデルが必要なので、ダウンロードの時間を見込んでください。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[note67.com](https://note67.com)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[github.com/ZapYap-com/note67](https://github.com/ZapYap-com/note67)"
          },
          {
            "項目": "macOS",
            "リンク": "[0.1.31](https://github.com/ZapYap-com/note67/releases/tag/v0.1.31) （`.dmg`、Apple SiliconとIntel）"
          },
          {
            "項目": "Windows",
            "リンク": "[0.1.31](https://github.com/ZapYap-com/note67/releases/tag/v0.1.31) （`.exe`または`.msi`、64ビット）"
          },
          {
            "項目": "ライセンス",
            "リンク": "[AGPL-3.0](https://github.com/ZapYap-com/note67/blob/main/LICENSE)"
          },
          {
            "項目": "Ollama",
            "リンク": "[ollama.com](https://ollama.com)"
          }
        ],
        "note": "開発元のダウンロードページには「Free and open source」と記載されています（2026年12月24日確認）。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "属性",
          "Note67"
        ],
        "rows": [
          {
            "属性": "バージョン",
            "Note67": "0.1.31"
          },
          {
            "属性": "最終更新",
            "Note67": "2026年12月1日"
          },
          {
            "属性": "ライセンス",
            "Note67": "AGPL-3.0、オープンソース"
          },
          {
            "属性": "対応環境",
            "Note67": "macOS, Windows"
          },
          {
            "属性": "モデル",
            "Note67": "Whisper、要約はOllama"
          },
          {
            "属性": "話者名",
            "Note67": "You / Others（macOS）"
          },
          {
            "属性": "ライブ文字起こし",
            "Note67": "あり"
          },
          {
            "属性": "出力",
            "Note67": "Markdown"
          },
          {
            "属性": "最小メモリ",
            "Note67": "記載なし"
          },
          {
            "属性": "料金",
            "Note67": "無料（開発元の説明）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-note67",
        "title": "Note67でできること",
        "content": [
          "**READMEによると、Note67は通話のマイク音声とシステム音声を録音し、リアルタイムの文字起こしを表示し、Ollamaが動いていれば会議の要約を作成します。** ノートはローカルのSQLiteデータベースに保存され、Markdownで書き出せます。",
          "READMEには、一時停止と再開、システム音声だけを聞く録音モード、音声ファイルのアップロードによる文字起こし、別のWhisperモデルでの再文字起こし、期限付きタスクとAIによるアクション項目の生成、全体検索も挙げられています。リリースノートによれば、通話が始まると録音を提案する通知があり、オフにもできます。",
          "リリースノートにある開発元の説明として、Macでは文字起こしがGPUで動き、Turboモデルは従来の約5倍速くなりました（0.1.30）。WindowsではAMD・NVIDIA・Intelのグラフィックスを使い、使えない場合はプロセッサに切り替わります（0.1.31）。PromptQuorumはこれらを計測していません。",
          "READMEによる動作要件：macOS 13以降（他の参加者の声を取り込むには画面収録の許可が必要）、またはWindows 10以降（システム音声に追加の許可は不要）。Linuxのシステム音声は未対応とREADMEにあり、リリースにLinux版はありません。"
        ]
      },
      "details": {
        "id": "local-or-cloud",
        "title": "端末内に残るものと外に出るもの",
        "content": [
          "**開発元は、すべての処理が端末内で行われ、音声がマシンの外に出ることはなく、アプリはデータを収集しないとしています。** PromptQuorumは通信を検査しておらず、note67.comにプライバシーポリシーは見つかりませんでした。"
        ],
        "columns": [
          "機能",
          "実行場所"
        ],
        "rows": [
          {
            "機能": "録音と文字起こし",
            "実行場所": "自分のパソコン（開発元の説明）"
          },
          {
            "機能": "要約・タイトル・タスク",
            "実行場所": "ローカルのOllamaモデル（開発元の説明）"
          },
          {
            "機能": "Ollamaとそのモデル",
            "実行場所": "別途インストール。モデルは`ollama pull`で取得"
          },
          {
            "機能": "Whisperモデルの取得",
            "実行場所": "Hugging Face（プロジェクトのソースより）"
          },
          {
            "機能": "アップデート",
            "実行場所": "GitHubのリリース（アプリ設定より）"
          }
        ],
        "items": [
          "会議の録音には自分だけでなく他の参加者の声も含まれます。録音に関する規則は国や州によって異なるため、法律で必要な場合は同意を得てください。これは法的助言ではありません。",
          "READMEによると、ノートはローカルのSQLiteデータベースに保存されます。0.1.29のリリースノートでは、ノートを削除するとそのノート自身の録音だけが削除されるとされています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Note67と代替アプリ",
        "content": [
          "次の会議ノートアプリもディレクトリに掲載しています。"
        ],
        "columns": [
          "アプリ",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "アプリ": "Note67",
            "向いている場合": "MacまたはWindowsで、WhisperとOllamaを使うオープンソースアプリが欲しい",
            "料金": "無料（開発元の説明）"
          },
          {
            "アプリ": "[Meetily](/ja/power-local-llm/meetily-review)",
            "向いている場合": "Linuxでも使えるオープンソースアプリがよい",
            "料金": "Freemium"
          },
          {
            "アプリ": "[Minutes](/ja/power-local-llm/minutes-review)",
            "向いている場合": "AIアシスタントから検索できる無料のMITツールがよい",
            "料金": "無料"
          },
          {
            "アプリ": "[Anarlog](/ja/power-local-llm/anarlog-review)",
            "向いている場合": "クラウド機能を任意で使えるオープンソースのメモ帳がよい",
            "料金": "Freemium"
          },
          {
            "アプリ": "[Aloe Scribe](/ja/power-local-llm/aloe-scribe-review)",
            "向いている場合": "MacかWindowsでモデル同梱を重視し、非公開ソースを許容できる",
            "料金": "有料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Note67は無料ですか。",
            "a": "開発元のダウンロードページによると無料のオープンソースで、公式サイトにアカウントやサブスクリプションの記載はありません。リポジトリのLICENSEファイルはAGPL-3.0です。"
          },
          {
            "q": "Ollamaは必要ですか。",
            "a": "要約・タイトル・AIによるタスク生成には必要です。READMEはローカルAI要約のエンジンとしてOllamaを挙げています。0.1.27のリリースノートによれば、録音自体にOllamaは不要で、文字起こしモデルがあれば足ります。"
          },
          {
            "q": "対応する言語は何ですか。",
            "a": "開発元は対応言語の一覧を公開していません。リリースノートには、文字起こし言語の設定があること、中国語・日本語・韓国語の文字を含む文字起こし（0.1.29）と要約（0.1.27）の不具合修正が記載されています。日本語での精度は、頼る前にご自身で確認してください。PromptQuorumは検証していません。"
          },
          {
            "q": "対応OSは何ですか。",
            "a": "macOS 13以降（Apple SiliconとIntel向けのビルド）と、Windows 10または11の64ビットです。Linuxのシステム音声は未対応とREADMEにあり、リリースにLinux版はありません。"
          },
          {
            "q": "開発は続いていますか。",
            "a": "GitHubには2026年8月26日、9月19日、10月31日、11月29日、12月1日のリリースが並んでいます。0.1.27のリリースノートによると、0.2では会議ノートに集中し、グラフビュー、ハッシュタグ、バックリンク、文章作成サイドバー、PDF書き出しを削除します。Markdown書き出しは残ります。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "開発元の説明では、Note67の強みは価格とオープンさです。AGPL-3.0で公開された無料のアプリで、Whisperの文字起こしとローカルOllamaモデルの要約をMacとWindowsで組み合わせられます。",
          "一方で、Ollamaが別なので設定が2段階になること、Linux版がないこと、note67.comに運営会社名・プライバシーポリシー・利用規約が見つからないこと、0.2で機能削除が予告されている0.1.x版であることを考慮してください。プライバシーに関する記述は開発元のものであり、PromptQuorumはアプリを検証していません。",
          "通話を録音する前に同意に関する規則を確認し、ご自身の言語での文字起こしを確かめてから頼るようにしてください。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[note67.com](https://note67.com/)：機能とプライバシーに関する説明。",
          "[ダウンロードページ](https://note67.com/download)：対応環境、料金、リリースノート。",
          "[Ollamaセットアップガイド](https://note67.com/ollama-setup)：要約の設定方法。",
          "[GitHub README](https://github.com/ZapYap-com/note67)：機能、許可、動作要件。",
          "[LICENSE](https://github.com/ZapYap-com/note67/blob/main/LICENSE)：AGPL-3.0の本文。",
          "[リリース](https://github.com/ZapYap-com/note67/releases)：バージョン0.1.31と公開日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカル音声AIの比較](/ja/power-local-llm/local-llm-voice-audio-compared)",
          "[ローカルAIアプリディレクトリ](/ja/directory)"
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
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/note67-review-hero-zh.webp",
    "title": "Note67 评测：用 Whisper 和 Ollama 的开源会议笔记",
    "seoTitle": "Note67 评测：Mac 与 Windows 开源会议笔记应用",
    "intro": "据开发者介绍，Note67 在 Mac 或 Windows 电脑上录制会议，用 Whisper 转写，并用 Ollama 提供的本地 AI 模型生成总结。本评测说明开发者公开了什么、哪些数据会联网、价格如何，以及与同类应用的对比。",
    "metaDescription": "Note67 评测：适用于 Mac 和 Windows 的开源会议笔记应用。据开发者称用 Whisper 转写，用本地 AI 模型生成总结。介绍数据流向、使用限制与同类应用。",
    "twitterDescription": "Note67 评测：Mac 与 Windows 上用 Whisper 和 Ollama 的开源会议笔记（据开发者称）。来源已核对，未做实机测试。",
    "audience": "想使用开源会议笔记的 Mac 和 Windows 用户；据开发者称，转写和总结都在自己的电脑上完成。",
    "readTime": "阅读约4分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "note67 评测",
    "targetKeywords": [
      "note67 评测",
      "note67",
      "本地 AI 会议笔记",
      "开源会议笔记 whisper ollama",
      "离线会议转写"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**据开发者介绍，Note67 是一款适用于 Mac 和 Windows 的免费开源会议笔记应用，用 Whisper 模型转写，并用 Ollama 提供的本地 AI 模型生成总结。** 它以 AGPL-3.0 发布；本评测基于开发者的页面和代码仓库，没有做实机测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Note67 会把会议音频发送到云端吗？",
        "answer": "据开发者称不会：官网说所有处理都在你的设备上完成，并且不收集数据。生成总结需要在同一台电脑上运行 Ollama。",
        "bullets": [
          "据开发者称免费开源，代码采用 AGPL-3.0。",
          "macOS 13 及以上（Apple 芯片和 Intel）以及 Windows 10 或 11（64 位）。",
          "开发者未给出最低内存要求；所选模型决定电脑需要多少资源。"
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
        "label": "获取 Note67",
        "anchor": "get-it"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "Note67 能做什么",
        "anchor": "what-is-note67"
      },
      {
        "label": "哪些留在本机，哪些不会",
        "anchor": "local-or-cloud"
      },
      {
        "label": "Note67 与同类应用",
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
        "label": "延伸阅读",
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
            "text": "据开发者介绍，Note67 在你自己的电脑上把录制的会议变成转写文本和总结。"
          },
          {
            "type": "plain-terms",
            "text": "它录制麦克风和通话音频，记录说话内容，据 README 在 Mac 上标注为“You”和“Others”，并请本地 Ollama 模型生成总结；据开发者称无需账号或订阅。"
          }
        ],
        "items": [
          "转写使用应用下载的 Whisper 模型；开发者称在你的设备上运行。",
          "据 README，总结、标题和任务由 Ollama 中的本地模型生成，Ollama 需单独安装。",
          "README 把麦克风标为“You”、系统音频标为“Others”（功能列表写的是 macOS），支持实时转写、暂停和继续。",
          "据开发者称免费开源，采用 AGPL-3.0，支持 macOS 13 及以上和 Windows 10 及以上。",
          "0.1.31 版于 2026年12月1日发布；开发者称 0.2 版将移除若干笔记应用功能。",
          "PromptQuorum 在 note67.com 上没有找到公司名称、隐私政策或服务条款；代码位于 GitHub 组织 ZapYap-com。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Note67",
        "content": [
          "**从 GitHub 发布页下载 Mac 或 Windows 安装包。** 首次运行向导会帮你选择 Whisper 模型；生成总结需要 Ollama 和你自选的模型，所以请预留下载时间。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[note67.com](https://note67.com)"
          },
          {
            "项目": "源代码",
            "链接": "[github.com/ZapYap-com/note67](https://github.com/ZapYap-com/note67)"
          },
          {
            "项目": "macOS",
            "链接": "[0.1.31](https://github.com/ZapYap-com/note67/releases/tag/v0.1.31) （`.dmg`，Apple 芯片和 Intel）"
          },
          {
            "项目": "Windows",
            "链接": "[0.1.31](https://github.com/ZapYap-com/note67/releases/tag/v0.1.31) （`.exe` 或 `.msi`，64 位）"
          },
          {
            "项目": "许可",
            "链接": "[AGPL-3.0](https://github.com/ZapYap-com/note67/blob/main/LICENSE)"
          },
          {
            "项目": "Ollama",
            "链接": "[ollama.com](https://ollama.com)"
          }
        ],
        "note": "开发者的下载页写明“Free and open source”，2026年12月24日查证。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "Note67"
        ],
        "rows": [
          {
            "属性": "版本",
            "Note67": "0.1.31"
          },
          {
            "属性": "最近更新",
            "Note67": "2026年12月1日"
          },
          {
            "属性": "许可",
            "Note67": "AGPL-3.0，开源"
          },
          {
            "属性": "平台",
            "Note67": "macOS, Windows"
          },
          {
            "属性": "模型",
            "Note67": "Whisper；总结用 Ollama"
          },
          {
            "属性": "说话人命名",
            "Note67": "You / Others（macOS）"
          },
          {
            "属性": "实时转写",
            "Note67": "支持"
          },
          {
            "属性": "输出",
            "Note67": "Markdown"
          },
          {
            "属性": "最低内存",
            "Note67": "未说明"
          },
          {
            "属性": "价格",
            "Note67": "免费（据开发者称）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-note67",
        "title": "Note67 能做什么",
        "content": [
          "**据 README，Note67 录制通话的麦克风和系统音频，显示实时转写，并在 Ollama 运行时生成会议总结。** 笔记保存在本地 SQLite 数据库中，可导出为 Markdown。",
          "README 还列出暂停与继续、只听系统音频的模式、上传音频文件转写、用其他 Whisper 模型重新转写、带截止日期的任务和 AI 生成的待办事项，以及全局搜索。版本说明补充了一个提示：通话开始时询问是否录制，可以关闭。",
          "以下是版本说明中开发者的说法：在 Mac 上转写运行在 GPU 上，Turbo 模型比以前快约五倍（0.1.30）；在 Windows 上使用 AMD、NVIDIA 或 Intel 显卡，没有可用显卡时回退到处理器（0.1.31）。PromptQuorum 没有测量过这些数据。",
          "据 README 的系统要求：macOS 13 及以上，需要屏幕录制权限才能录入他人声音；或 Windows 10 及以上，系统音频无需额外权限。README 把 Linux 系统音频列为未完成，发布页也没有 Linux 版本。"
        ]
      },
      "details": {
        "id": "local-or-cloud",
        "title": "哪些留在本机，哪些不会",
        "content": [
          "**开发者声明所有处理都在你的设备上完成，音频不会离开本机，应用不收集数据。** PromptQuorum 没有检查网络流量，也没有在 note67.com 上找到隐私政策。"
        ],
        "columns": [
          "功能",
          "运行位置"
        ],
        "rows": [
          {
            "功能": "录音与转写",
            "运行位置": "本机运行（开发者称）"
          },
          {
            "功能": "总结、标题和任务",
            "运行位置": "本地 Ollama 模型（开发者称）"
          },
          {
            "功能": "Ollama 及其模型",
            "运行位置": "单独安装；模型用 `ollama pull`"
          },
          {
            "功能": "Whisper 模型下载",
            "运行位置": "Hugging Face（据项目源码）"
          },
          {
            "功能": "更新",
            "运行位置": "GitHub 发布页（据应用配置）"
          }
        ],
        "items": [
          "会议录音中除了你的声音，还有他人的声音。各国和各州的录音规定不同；法律要求时请先征得同意。这不构成法律意见。",
          "据 README，笔记保存在本地 SQLite 数据库中；据 0.1.29 版本说明，删除笔记只会删除该笔记自己的录音。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Note67 与同类应用",
        "content": [
          "以下会议笔记应用也收录在目录中。"
        ],
        "columns": [
          "应用",
          "适合的情况",
          "价格"
        ],
        "rows": [
          {
            "应用": "Note67",
            "适合的情况": "你想在 Mac 或 Windows 上用 Whisper 和 Ollama 的开源应用",
            "价格": "免费（据开发者称）"
          },
          {
            "应用": "[Meetily](/zh/power-local-llm/meetily-review)",
            "适合的情况": "需要同时支持 Linux 的开源应用",
            "价格": "Freemium"
          },
          {
            "应用": "[Minutes](/zh/power-local-llm/minutes-review)",
            "适合的情况": "想要可供 AI 助手检索的免费 MIT 工具",
            "价格": "免费"
          },
          {
            "应用": "[Anarlog](/zh/power-local-llm/anarlog-review)",
            "适合的情况": "想要带可选云功能的开源笔记工具",
            "价格": "Freemium"
          },
          {
            "应用": "[Aloe Scribe](/zh/power-local-llm/aloe-scribe-review)",
            "适合的情况": "想在 Mac 或 Windows 上使用自带模型，并接受闭源",
            "价格": "付费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Note67 免费吗？",
            "a": "据开发者的下载页，免费且开源，官网没有提到账号或订阅。仓库中的 LICENSE 文件为 AGPL-3.0。"
          },
          {
            "q": "需要安装 Ollama 吗？",
            "a": "生成总结、标题和 AI 任务需要：README 把 Ollama 列为本地 AI 总结的引擎。据 0.1.27 版本说明，录音不再需要 Ollama，只要有转写模型即可。"
          },
          {
            "q": "支持转写哪些语言？",
            "a": "开发者没有公布语言列表。版本说明提到有转写语言设置，并修复了转写文本（0.1.29）和总结（0.1.27）中中文、日文、韩文字符的问题。依赖它之前，请先在自己的语言下检查准确度；PromptQuorum 没有测试过。"
          },
          {
            "q": "支持哪些操作系统？",
            "a": "macOS 13 及以上（有 Apple 芯片和 Intel 版本）以及 Windows 10 或 11（64 位）。README 把 Linux 系统音频列为未完成，发布页也没有 Linux 版本。"
          },
          {
            "q": "还在持续开发吗？",
            "a": "GitHub 上有 2026年8月26日、9月19日、10月31日、11月29日和12月1日的发布。据 0.1.27 版本说明，0.2 版将专注会议笔记，并移除图谱视图、话题标签、反向链接、写作侧边栏和 PDF 导出；Markdown 导出保留。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "按开发者的说法，Note67 的优势在于价格和开放：一款免费、源码公开（AGPL-3.0）的应用，在 Mac 和 Windows 上把 Whisper 转写与本地 Ollama 模型的总结结合起来。",
          "需要权衡的是：Ollama 要单独安装，设置分两步；没有 Linux 版本；note67.com 上没有找到公司名称、隐私政策或服务条款；它仍是 0.1.x 版本，且 0.2 已宣布会删除功能。隐私方面的说法来自开发者；PromptQuorum 没有测试这款应用。",
          "录制通话前请先确认同意规则，并在依赖它之前用你的语言检查转写效果。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[note67.com](https://note67.com/)：功能与隐私说法。",
          "[下载页](https://note67.com/download)：平台、价格和版本说明。",
          "[Ollama 设置指南](https://note67.com/ollama-setup)：如何设置总结功能。",
          "[GitHub README](https://github.com/ZapYap-com/note67)：功能、权限和系统要求。",
          "[LICENSE](https://github.com/ZapYap-com/note67/blob/main/LICENSE)：AGPL-3.0 全文。",
          "[发布页](https://github.com/ZapYap-com/note67/releases)：0.1.31 版及发布日期。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[本地语音与音频 AI 对比](/zh/power-local-llm/local-llm-voice-audio-compared)",
          "[本地 AI 应用目录](/zh/directory)"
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
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/note67-review-hero-pt.webp",
    "title": "Note67, análise: notas de reunião de código aberto com Whisper e Ollama",
    "seoTitle": "Note67, análise: notas de reunião abertas, Mac e Windows",
    "intro": "Segundo o criador, o Note67 grava uma reunião no seu Mac ou PC com Windows, transcreve com o Whisper e escreve um resumo com um modelo de IA local servido pelo Ollama. Esta análise mostra o que o criador documenta, o que passa pela rede, quanto custa e como se compara.",
    "metaDescription": "Note67, análise: app de notas de reunião de código aberto (Mac, Windows). O criador diz que transcreve com Whisper e resume com IA local. Dados e limites.",
    "twitterDescription": "Note67, análise: notas de reunião de código aberto no Mac e no Windows com Whisper e Ollama, segundo o criador. Fontes conferidas, sem teste prático.",
    "audience": "Usuários de Mac e Windows que querem notas de reunião de código aberto que, segundo o criador, são transcritas e resumidas no próprio computador.",
    "readTime": "4 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "note67 análise",
    "targetKeywords": [
      "note67 análise",
      "note67",
      "notas de reunião ia local",
      "notas de reunião código aberto whisper ollama",
      "transcrever reuniões offline"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Note67 é, segundo o criador, um app gratuito e de código aberto de notas de reunião para Mac e Windows que transcreve com modelos Whisper e resume com um modelo de IA local servido pelo Ollama.** Ele é publicado sob a AGPL-3.0; esta análise se baseia nas páginas e no repositório do criador, não em teste prático.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Note67 envia o áudio das reuniões para a nuvem?",
        "answer": "Não, segundo o criador: o site diz que todo o processamento acontece no seu dispositivo e que nenhum dado é coletado. Os resumos precisam do Ollama no mesmo computador.",
        "bullets": [
          "Gratuito e de código aberto segundo o criador; o código está sob a AGPL-3.0.",
          "macOS 13 ou mais recente (Apple Silicon e Intel) e Windows 10 ou 11, 64 bits.",
          "O criador não informa RAM mínima; o modelo escolhido define o que o computador precisa."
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
        "label": "Baixar o Note67",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que o Note67 faz",
        "anchor": "what-is-note67"
      },
      {
        "label": "O que fica local e o que não fica",
        "anchor": "local-or-cloud"
      },
      {
        "label": "Note67 e as alternativas",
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
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O Note67 transforma reuniões gravadas em transcrição e resumo no seu próprio computador, segundo o criador."
          },
          {
            "type": "plain-terms",
            "text": "Ele grava seu microfone e o áudio da chamada, anota o que foi dito, rotula como “You” e “Others” no Mac segundo o README e pede um resumo a um modelo local do Ollama, sem conta nem assinatura segundo o criador."
          }
        ],
        "items": [
          "A transcrição usa modelos Whisper que o app baixa; o criador diz que ela roda no seu dispositivo.",
          "Segundo o README, resumos, títulos e tarefas vêm de um modelo local no Ollama, que você instala separadamente.",
          "O README rotula o microfone como “You” e o áudio do sistema como “Others” (a lista de recursos cita o macOS), com transcrição ao vivo, pausa e retomada.",
          "Segundo o criador, gratuito e de código aberto sob a AGPL-3.0, para macOS 13 ou mais recente e Windows 10 ou mais recente.",
          "A versão 0.1.31 saiu em 1 de dezembro de 2026; segundo o criador, a versão 0.2 vai remover vários recursos de app de notas.",
          "O PromptQuorum não encontrou em note67.com nome de empresa, política de privacidade nem termos; o código está na organização do GitHub ZapYap-com."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o Note67",
        "content": [
          "**Baixe o instalador para Mac ou Windows na página de versões do GitHub.** O assistente da primeira execução ajuda a escolher um modelo Whisper; os resumos exigem o Ollama e um modelo à sua escolha, então conte com downloads."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[note67.com](https://note67.com)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[github.com/ZapYap-com/note67](https://github.com/ZapYap-com/note67)"
          },
          {
            "Item": "macOS",
            "Link": "[0.1.31](https://github.com/ZapYap-com/note67/releases/tag/v0.1.31) (`.dmg`, Apple Silicon e Intel)"
          },
          {
            "Item": "Windows",
            "Link": "[0.1.31](https://github.com/ZapYap-com/note67/releases/tag/v0.1.31) (`.exe` ou `.msi`, 64 bits)"
          },
          {
            "Item": "Licença",
            "Link": "[AGPL-3.0](https://github.com/ZapYap-com/note67/blob/main/LICENSE)"
          },
          {
            "Item": "Ollama",
            "Link": "[ollama.com](https://ollama.com)"
          }
        ],
        "note": "A página de download do criador diz “Free and open source”, conferido em 24 de dezembro de 2026."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Note67"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Note67": "0.1.31"
          },
          {
            "Atributo": "Última atualização",
            "Note67": "1 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Note67": "AGPL-3.0, código aberto"
          },
          {
            "Atributo": "Plataforma",
            "Note67": "macOS, Windows"
          },
          {
            "Atributo": "Modelos",
            "Note67": "Whisper; Ollama para resumos"
          },
          {
            "Atributo": "Nomes dos falantes",
            "Note67": "You / Others (macOS)"
          },
          {
            "Atributo": "Transcrição ao vivo",
            "Note67": "Sim"
          },
          {
            "Atributo": "Saídas",
            "Note67": "Markdown"
          },
          {
            "Atributo": "RAM mínima",
            "Note67": "Não informada"
          },
          {
            "Atributo": "Preço",
            "Note67": "Grátis, segundo o criador"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-note67",
        "title": "O que o Note67 faz",
        "content": [
          "**Segundo o README, o Note67 grava o microfone e o áudio do sistema de uma chamada, mostra uma transcrição ao vivo e, com o Ollama em execução, escreve um resumo da reunião.** As notas ficam em um banco SQLite local e podem ser exportadas em Markdown.",
          "O README também cita pausa e retomada, um modo somente de escuta para o áudio do sistema, envio de arquivos de áudio para transcrição, retranscrição com outro modelo Whisper, tarefas com prazo e itens de ação gerados por IA, e uma busca global. As notas de versão acrescentam um aviso que oferece gravar quando uma chamada começa e que pode ser desativado.",
          "Como afirmações do criador nas notas de versão: no Mac a transcrição roda na GPU e o modelo Turbo é cerca de cinco vezes mais rápido que antes (0.1.30); no Windows ela usa gráficos AMD, NVIDIA ou Intel, com retorno ao processador (0.1.31). O PromptQuorum não mediu nada disso.",
          "Requisitos segundo o README: macOS 13 ou mais recente com permissão de gravação de tela para captar a voz dos outros, ou Windows 10 ou mais recente, onde o áudio do sistema não pede permissão extra. O README lista o áudio do sistema no Linux como não feito, e as versões não trazem pacote para Linux."
        ]
      },
      "details": {
        "id": "local-or-cloud",
        "title": "O que fica local e o que não fica",
        "content": [
          "**O criador afirma que todo o processamento acontece no seu dispositivo, que o áudio nunca sai da máquina e que o app não coleta dados.** O PromptQuorum não inspecionou o tráfego de rede e não encontrou política de privacidade em note67.com."
        ],
        "columns": [
          "Função",
          "Onde roda"
        ],
        "rows": [
          {
            "Função": "Gravação e transcrição",
            "Onde roda": "No seu computador, segundo o criador"
          },
          {
            "Função": "Resumos, títulos e tarefas",
            "Onde roda": "Modelo local do Ollama, segundo o criador"
          },
          {
            "Função": "Ollama e seu modelo",
            "Onde roda": "Instalação à parte; modelo via `ollama pull`"
          },
          {
            "Função": "Download do modelo Whisper",
            "Onde roda": "Hugging Face, segundo o código-fonte"
          },
          {
            "Função": "Atualizações",
            "Onde roda": "Versões do GitHub, segundo a configuração"
          }
        ],
        "items": [
          "A gravação de uma reunião contém também a voz de outras pessoas. As regras de gravação variam conforme o país e o estado; peça consentimento onde a lei exigir. Isto não é aconselhamento jurídico.",
          "Segundo o README, as notas ficam em um banco SQLite local; segundo as notas da versão 0.1.29, apagar uma nota apaga apenas a gravação dela."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Note67 e as alternativas",
        "content": [
          "Estes apps de notas de reunião também estão no diretório."
        ],
        "columns": [
          "Aplicativo",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Aplicativo": "Note67",
            "Escolha se": "Você quer um app de código aberto com Whisper e Ollama no Mac ou Windows",
            "Preço": "Grátis (segundo o criador)"
          },
          {
            "Aplicativo": "[Meetily](/pt/power-local-llm/meetily-review)",
            "Escolha se": "Você quer um app de código aberto que também rode no Linux",
            "Preço": "Freemium"
          },
          {
            "Aplicativo": "[Minutes](/pt/power-local-llm/minutes-review)",
            "Escolha se": "Você quer uma ferramenta MIT gratuita que assistentes de IA consultem",
            "Preço": "Grátis"
          },
          {
            "Aplicativo": "[Anarlog](/pt/power-local-llm/anarlog-review)",
            "Escolha se": "Você quer um bloco de notas aberto com recursos opcionais na nuvem",
            "Preço": "Freemium"
          },
          {
            "Aplicativo": "[Aloe Scribe](/pt/power-local-llm/aloe-scribe-review)",
            "Escolha se": "Você quer modelos incluídos no Mac ou Windows e aceita código fechado",
            "Preço": "Pago"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Note67 é gratuito?",
            "a": "Segundo a página de download do criador, sim: é gratuito e de código aberto, e o site não menciona contas nem assinaturas. O arquivo LICENSE do repositório é AGPL-3.0."
          },
          {
            "q": "Preciso do Ollama?",
            "a": "Para resumos, títulos e tarefas geradas por IA, sim: o README cita o Ollama como mecanismo dos resumos de IA local. Segundo as notas da versão 0.1.27, gravar não exige mais o Ollama; um modelo de transcrição basta."
          },
          {
            "q": "Quais idiomas ele transcreve?",
            "a": "O criador não publica uma lista de idiomas. As notas de versão citam uma configuração do idioma de transcrição e correções para texto em chinês, japonês e coreano nas transcrições (0.1.29) e nos resumos (0.1.27). Confira a precisão no seu idioma antes de confiar; o PromptQuorum não a testou."
          },
          {
            "q": "Quais sistemas operacionais ele suporta?",
            "a": "macOS 13 ou mais recente, com versões para Apple Silicon e Intel, e Windows 10 ou 11, 64 bits. O README lista o áudio do sistema no Linux como não feito, e as versões não trazem pacote para Linux."
          },
          {
            "q": "Ele ainda está em desenvolvimento?",
            "a": "O GitHub lista versões de 26 de agosto, 19 de setembro, 31 de outubro, 29 de novembro e 1 de dezembro de 2026. Segundo as notas da versão 0.1.27, a 0.2 vai se concentrar em notas de reunião e remover a visão em grafo, hashtags, backlinks, a barra lateral de escrita e a exportação em PDF; a exportação em Markdown continua."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "Como o criador o apresenta, o argumento do Note67 é preço e abertura: um app gratuito com código público sob a AGPL-3.0 que une a transcrição do Whisper a resumos de um modelo local do Ollama, no Mac e no Windows.",
          "Pese isso contra uma configuração em duas etapas porque o Ollama é separado, a falta de pacote para Linux, nenhuma empresa citada nem política de privacidade nem termos encontrados em note67.com, e uma versão 0.1.x com remoção de recursos anunciada para a 0.2. As declarações de privacidade são do criador; o PromptQuorum não testou o app.",
          "Confira as regras de consentimento antes de gravar chamadas e verifique a transcrição no seu idioma antes de confiar nela."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[note67.com](https://note67.com/): recursos e declarações de privacidade.",
          "[Página de download](https://note67.com/download): plataformas, preço e notas de versão.",
          "[Guia do Ollama](https://note67.com/ollama-setup): como os resumos são configurados.",
          "[README do GitHub](https://github.com/ZapYap-com/note67): recursos, permissões e requisitos.",
          "[LICENSE](https://github.com/ZapYap-com/note67/blob/main/LICENSE): texto da AGPL-3.0.",
          "[Versões](https://github.com/ZapYap-com/note67/releases): versão 0.1.31 e datas de lançamento."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[IA local de voz e áudio comparada](/pt/power-local-llm/local-llm-voice-audio-compared)",
          "[Diretório de apps de IA local](/pt/directory)"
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
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/note67-review-hero-ar.webp",
    "title": "مراجعة Note67: ملاحظات اجتماعات مفتوحة المصدر مع Whisper وOllama",
    "seoTitle": "مراجعة Note67: ملاحظات اجتماعات مفتوحة المصدر",
    "intro": "وفق المطوّر، يسجّل Note67 الاجتماع على جهاز Mac أو حاسوب Windows، وينسخه صوتيًا باستخدام Whisper، ثم يكتب ملخصًا بنموذج ذكاء اصطناعي محلي يقدّمه Ollama. تعرض هذه المراجعة ما يوثّقه المطوّر، وما يمرّ عبر الشبكة، والتكلفة، والمقارنة مع البدائل.",
    "metaDescription": "مراجعة Note67: تطبيق مفتوح المصدر لملاحظات الاجتماعات (Mac وWindows). يقول المطوّر إنه ينسخ بـ Whisper ويلخّص بذكاء اصطناعي محلي. تدفق البيانات.",
    "twitterDescription": "مراجعة Note67: ملاحظات اجتماعات مفتوحة المصدر على Mac وWindows مع Whisper وOllama وفق المطوّر. المصادر مراجَعة دون اختبار عملي.",
    "audience": "مستخدمو Mac وWindows الذين يريدون ملاحظات اجتماعات مفتوحة المصدر تُنسخ وتُلخَّص، وفق المطوّر، على حاسوبهم.",
    "readTime": "4 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة note67",
    "targetKeywords": [
      "مراجعة note67",
      "note67",
      "ملاحظات اجتماعات بالذكاء الاصطناعي المحلي",
      "ملاحظات اجتماعات مفتوحة المصدر whisper ollama",
      "نسخ الاجتماعات دون اتصال"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Note67 تطبيق مجاني ومفتوح المصدر لملاحظات الاجتماعات على Mac وWindows، وفق المطوّر، ينسخ الصوت بنماذج Whisper ويلخّص بنموذج ذكاء اصطناعي محلي يقدّمه Ollama.** يصدر بترخيص AGPL-3.0، وتستند هذه المراجعة إلى صفحات المطوّر ومستودعه، وليس إلى اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يرسل Note67 صوت الاجتماعات إلى السحابة؟",
        "answer": "ليس وفق المطوّر: يقول الموقع إن كل المعالجة تتم على جهازك وإنه لا تُجمع أي بيانات. يحتاج التلخيص إلى تشغيل Ollama على الحاسوب نفسه.",
        "bullets": [
          "مجاني ومفتوح المصدر وفق المطوّر، والشيفرة بترخيص AGPL-3.0.",
          "macOS 13 أو أحدث (Apple Silicon وIntel) وWindows 10 أو 11 بنظام 64 بت.",
          "لا يذكر المطوّر حدًّا أدنى للذاكرة؛ النموذج الذي تختاره يحدد ما يحتاجه الحاسوب."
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
        "label": "تنزيل Note67",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل Note67",
        "anchor": "what-is-note67"
      },
      {
        "label": "ما يبقى محليًا وما لا يبقى",
        "anchor": "local-or-cloud"
      },
      {
        "label": "Note67 مقارنة بالبدائل",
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
            "text": "يحوّل Note67 الاجتماعات المسجّلة إلى نص مكتوب وملخص على حاسوبك، وفق المطوّر."
          },
          {
            "type": "plain-terms",
            "text": "يسجّل الميكروفون وصوت المكالمة، ويدوّن ما قيل، ويصنّفه «You» و«Others» على Mac وفق README، ويطلب ملخصًا من نموذج Ollama محلي، دون حساب أو اشتراك وفق المطوّر."
          }
        ],
        "items": [
          "يستخدم النسخ نماذج Whisper التي ينزّلها التطبيق؛ ويقول المطوّر إنه يعمل على جهازك.",
          "وفق README، تأتي الملخصات والعناوين والمهام من نموذج محلي في Ollama، وتثبّته بشكل منفصل.",
          "يصنّف README الميكروفون «You» وصوت النظام «Others» (وتذكر قائمة الميزات macOS)، مع نسخ مباشر وإيقاف مؤقت واستئناف.",
          "وفق المطوّر، مجاني ومفتوح المصدر بترخيص AGPL-3.0، لنظامي macOS 13 أو أحدث وWindows 10 أو أحدث.",
          "صدر الإصدار 0.1.31 في 1 ديسمبر 2026؛ ويقول المطوّر إن الإصدار 0.2 سيزيل عدة ميزات من تطبيقات الملاحظات.",
          "لم يجد PromptQuorum على note67.com اسم شركة ولا سياسة خصوصية ولا شروطًا؛ والشيفرة في منظمة GitHub باسم ZapYap-com."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "تنزيل Note67",
        "content": [
          "**نزّل مثبّت Mac أو Windows من صفحة الإصدارات على GitHub.** يساعدك معالج الإعداد الأول على اختيار نموذج Whisper؛ أما التلخيص فيحتاج Ollama ونموذجًا من اختيارك، لذا خصّص وقتًا للتنزيلات."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع الرسمي",
            "الرابط": "[note67.com](https://note67.com)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[github.com/ZapYap-com/note67](https://github.com/ZapYap-com/note67)"
          },
          {
            "العنصر": "macOS",
            "الرابط": "[0.1.31](https://github.com/ZapYap-com/note67/releases/tag/v0.1.31) (`.dmg`، Apple Silicon وIntel)"
          },
          {
            "العنصر": "Windows",
            "الرابط": "[0.1.31](https://github.com/ZapYap-com/note67/releases/tag/v0.1.31) (`.exe` أو `.msi`، 64 بت)"
          },
          {
            "العنصر": "الترخيص",
            "الرابط": "[AGPL-3.0](https://github.com/ZapYap-com/note67/blob/main/LICENSE)"
          },
          {
            "العنصر": "Ollama",
            "الرابط": "[ollama.com](https://ollama.com)"
          }
        ],
        "note": "تذكر صفحة التنزيل لدى المطوّر عبارة «Free and open source»، وتم التحقق في 24 ديسمبر 2026."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "الخاصية",
          "Note67"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "Note67": "0.1.31"
          },
          {
            "الخاصية": "آخر تحديث",
            "Note67": "1 ديسمبر 2026"
          },
          {
            "الخاصية": "الترخيص",
            "Note67": "AGPL-3.0، مفتوح المصدر"
          },
          {
            "الخاصية": "المنصة",
            "Note67": "macOS, Windows"
          },
          {
            "الخاصية": "النماذج",
            "Note67": "Whisper؛ وOllama للملخصات"
          },
          {
            "الخاصية": "أسماء المتحدثين",
            "Note67": "You / Others (macOS)"
          },
          {
            "الخاصية": "نسخ مباشر",
            "Note67": "نعم"
          },
          {
            "الخاصية": "المخرجات",
            "Note67": "Markdown"
          },
          {
            "الخاصية": "أدنى ذاكرة",
            "Note67": "غير مذكورة"
          },
          {
            "الخاصية": "السعر",
            "Note67": "مجاني، وفق المطوّر"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-note67",
        "title": "ماذا يفعل Note67",
        "content": [
          "**وفق README، يسجّل Note67 ميكروفون المكالمة وصوت النظام، ويعرض نصًا مباشرًا، ويكتب ملخصًا للاجتماع عندما يكون Ollama قيد التشغيل.** تُحفظ الملاحظات في قاعدة بيانات SQLite محلية ويمكن تصديرها بصيغة Markdown.",
          "يذكر README أيضًا الإيقاف المؤقت والاستئناف، ووضع الاستماع فقط لصوت النظام، ورفع ملفات صوتية لنسخها، وإعادة النسخ بنموذج Whisper آخر، ومهامًّا بمواعيد استحقاق وبنود عمل يولّدها الذكاء الاصطناعي، وبحثًا شاملًا. وتضيف ملاحظات الإصدار تنبيهًا يعرض التسجيل عند بدء مكالمة ويمكن إيقافه.",
          "وفق ما يذكره المطوّر في ملاحظات الإصدار: على Mac يعمل النسخ على وحدة GPU ويصبح نموذج Turbo أسرع بنحو خمس مرات من قبل (0.1.30)؛ وعلى Windows يستخدم رسوميات AMD أو NVIDIA أو Intel مع الرجوع إلى المعالج (0.1.31). لم يقس PromptQuorum أيًّا من ذلك.",
          "متطلبات النظام وفق README: macOS 13 أو أحدث مع إذن تسجيل الشاشة لالتقاط أصوات الآخرين، أو Windows 10 أو أحدث حيث لا يحتاج صوت النظام إلى إذن إضافي. يدرج README صوت النظام على Linux بوصفه غير منجز، ولا تتضمن الإصدارات نسخة Linux."
        ]
      },
      "details": {
        "id": "local-or-cloud",
        "title": "ما يبقى محليًا وما لا يبقى",
        "content": [
          "**يذكر المطوّر أن كل المعالجة تتم على جهازك، وأن الصوت لا يغادر الجهاز أبدًا، وأن التطبيق لا يجمع بيانات.** لم يفحص PromptQuorum حركة الشبكة، ولم يجد سياسة خصوصية على note67.com."
        ],
        "columns": [
          "الوظيفة",
          "مكان التنفيذ"
        ],
        "rows": [
          {
            "الوظيفة": "التسجيل والنسخ",
            "مكان التنفيذ": "على حاسوبك، وفق المطوّر"
          },
          {
            "الوظيفة": "الملخصات والعناوين والمهام",
            "مكان التنفيذ": "نموذج Ollama محلي، وفق المطوّر"
          },
          {
            "الوظيفة": "Ollama ونموذجه",
            "مكان التنفيذ": "تثبيت منفصل؛ النموذج عبر `ollama pull`"
          },
          {
            "الوظيفة": "تنزيل نموذج Whisper",
            "مكان التنفيذ": "Hugging Face، وفق شيفرة المشروع"
          },
          {
            "الوظيفة": "التحديثات",
            "مكان التنفيذ": "إصدارات GitHub، وفق إعدادات التطبيق"
          }
        ],
        "items": [
          "يحتوي تسجيل الاجتماع على أصوات الآخرين إلى جانب صوتك. تختلف قواعد التسجيل بحسب البلد والولاية؛ اطلب الموافقة حيث يشترط القانون ذلك. هذا ليس استشارة قانونية.",
          "وفق README تُحفظ الملاحظات في قاعدة بيانات SQLite محلية؛ ووفق ملاحظات الإصدار 0.1.29 يؤدي حذف ملاحظة إلى حذف تسجيلها هي فقط."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Note67 مقارنة بالبدائل",
        "content": [
          "تطبيقات ملاحظات الاجتماعات هذه موجودة أيضًا في الدليل."
        ],
        "columns": [
          "التطبيق",
          "اختره إذا",
          "السعر"
        ],
        "rows": [
          {
            "التطبيق": "Note67",
            "اختره إذا": "تريد تطبيقًا مفتوح المصدر مع Whisper وOllama على Mac أو Windows",
            "السعر": "مجاني (وفق المطوّر)"
          },
          {
            "التطبيق": "[Meetily](/ar/power-local-llm/meetily-review)",
            "اختره إذا": "تريد تطبيقًا مفتوح المصدر يعمل على Linux أيضًا",
            "السعر": "Freemium"
          },
          {
            "التطبيق": "[Minutes](/ar/power-local-llm/minutes-review)",
            "اختره إذا": "تريد أداة مجانية برخصة MIT يبحث فيها مساعدو الذكاء الاصطناعي",
            "السعر": "مجاني"
          },
          {
            "التطبيق": "[Anarlog](/ar/power-local-llm/anarlog-review)",
            "اختره إذا": "تريد دفترًا مفتوح المصدر بميزات سحابية اختيارية",
            "السعر": "Freemium"
          },
          {
            "التطبيق": "[Aloe Scribe](/ar/power-local-llm/aloe-scribe-review)",
            "اختره إذا": "تريد نماذج مرفقة على Mac أو Windows وتقبل المصدر المغلق",
            "السعر": "مدفوع"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Note67 مجاني؟",
            "a": "وفق صفحة التنزيل لدى المطوّر نعم: هو مجاني ومفتوح المصدر، ولا يذكر الموقع حسابات أو اشتراكات. ملف LICENSE في المستودع هو AGPL-3.0."
          },
          {
            "q": "هل أحتاج إلى Ollama؟",
            "a": "للملخصات والعناوين والمهام التي يولّدها الذكاء الاصطناعي نعم: يذكر README أن Ollama هو محرك ملخصات الذكاء الاصطناعي المحلي. ووفق ملاحظات الإصدار 0.1.27 لم يعد التسجيل يحتاج إلى Ollama؛ يكفي نموذج نسخ."
          },
          {
            "q": "ما اللغات التي ينسخها؟",
            "a": "لا ينشر المطوّر قائمة باللغات. تذكر ملاحظات الإصدار إعدادًا للغة النسخ وإصلاحات لنصوص صينية ويابانية وكورية في النصوص المنسوخة (0.1.29) والملخصات (0.1.27). تحقق من الدقة بلغتك قبل الاعتماد عليه؛ لم يختبره PromptQuorum."
          },
          {
            "q": "ما أنظمة التشغيل المدعومة؟",
            "a": "macOS 13 أو أحدث مع نسختين لـ Apple Silicon وIntel، وWindows 10 أو 11 بنظام 64 بت. يدرج README صوت النظام على Linux بوصفه غير منجز، ولا تتضمن الإصدارات نسخة Linux."
          },
          {
            "q": "هل ما زال قيد التطوير؟",
            "a": "يسرد GitHub إصدارات في 26 أغسطس و19 سبتمبر و31 أكتوبر و29 نوفمبر و1 ديسمبر 2026. ووفق ملاحظات الإصدار 0.1.27 سيركّز الإصدار 0.2 على ملاحظات الاجتماعات ويزيل عرض الرسم البياني والوسوم والروابط الخلفية والشريط الجانبي للكتابة وتصدير PDF؛ ويبقى تصدير Markdown."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "وفق ما يقدّمه المطوّر، حجة Note67 هي السعر والانفتاح: تطبيق مجاني بشيفرة عامة بترخيص AGPL-3.0 يجمع بين نسخ Whisper وملخصات نموذج Ollama محلي، على Mac وWindows.",
          "وازن ذلك مع إعداد على خطوتين لأن Ollama منفصل، وغياب نسخة Linux، وعدم العثور على اسم شركة أو سياسة خصوصية أو شروط على note67.com، وإصدار 0.1.x أُعلن عن إزالة ميزات منه في 0.2. تصريحات الخصوصية من المطوّر؛ ولم يختبر PromptQuorum التطبيق.",
          "تحقق من قواعد الموافقة قبل تسجيل المكالمات، وافحص النسخ بلغتك قبل الاعتماد عليه."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[note67.com](https://note67.com/): الميزات وتصريحات الخصوصية.",
          "[صفحة التنزيل](https://note67.com/download): المنصات والسعر وملاحظات الإصدار.",
          "[دليل إعداد Ollama](https://note67.com/ollama-setup): كيفية إعداد الملخصات.",
          "[README على GitHub](https://github.com/ZapYap-com/note67): الميزات والأذونات والمتطلبات.",
          "[LICENSE](https://github.com/ZapYap-com/note67/blob/main/LICENSE): نص AGPL-3.0.",
          "[الإصدارات](https://github.com/ZapYap-com/note67/releases): الإصدار 0.1.31 وتواريخ الإصدار."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مقارنة الذكاء الاصطناعي المحلي للصوت](/ar/power-local-llm/local-llm-voice-audio-compared)",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory)"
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
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/note67-review-hero-ko.webp",
    "title": "Note67 리뷰: Whisper와 Ollama로 쓰는 오픈소스 회의 노트",
    "seoTitle": "Note67 리뷰: Mac·Windows용 오픈소스 회의 노트 앱",
    "intro": "개발자에 따르면 Note67은 Mac이나 Windows PC에서 회의를 녹음하고 Whisper로 전사한 뒤, Ollama가 제공하는 로컬 AI 모델로 요약을 작성합니다. 이 리뷰는 개발자가 공개한 내용, 네트워크로 나가는 데이터, 가격, 대안 앱과의 비교를 다룹니다.",
    "metaDescription": "Note67 리뷰: Mac·Windows용 오픈소스 회의 노트 앱. 개발자에 따르면 Whisper로 전사하고 로컬 AI로 요약합니다. 데이터 흐름과 제약, 대안을 정리했습니다.",
    "twitterDescription": "Note67 리뷰: Whisper와 Ollama를 쓰는 Mac·Windows용 오픈소스 회의 노트(개발자 설명). 출처 확인 완료, 직접 테스트는 하지 않았습니다.",
    "audience": "개발자에 따르면 전사와 요약을 자기 컴퓨터에서 처리하는 오픈소스 회의 노트를 원하는 Mac·Windows 사용자.",
    "readTime": "4분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "note67 리뷰",
    "targetKeywords": [
      "note67 리뷰",
      "note67",
      "로컬 AI 회의 노트",
      "오픈소스 회의 노트 whisper ollama",
      "회의 전사 오프라인"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**개발자에 따르면 Note67은 Whisper 모델로 전사하고 Ollama가 제공하는 로컬 AI 모델로 요약하는, Mac·Windows용 무료 오픈소스 회의 노트 앱입니다.** AGPL-3.0으로 공개되어 있으며, 이 리뷰는 직접 테스트가 아니라 개발자의 페이지와 저장소를 근거로 합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Note67은 회의 음성을 클라우드로 보내나요?",
        "answer": "개발자에 따르면 보내지 않습니다. 웹사이트는 모든 처리가 사용자 기기에서 이루어지며 데이터를 수집하지 않는다고 밝힙니다. 요약에는 같은 컴퓨터에서 Ollama가 실행 중이어야 합니다.",
        "bullets": [
          "개발자에 따르면 무료 오픈소스이며 코드는 AGPL-3.0입니다.",
          "macOS 13 이상(Apple Silicon·Intel)과 Windows 10 또는 11(64비트).",
          "개발자는 최소 RAM을 밝히지 않았으며, 선택한 모델에 따라 필요한 사양이 달라집니다."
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
        "label": "Note67 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "Note67의 기능",
        "anchor": "what-is-note67"
      },
      {
        "label": "로컬에 남는 것과 그렇지 않은 것",
        "anchor": "local-or-cloud"
      },
      {
        "label": "Note67와 대안 앱",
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
        "label": "함께 읽기",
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
            "text": "개발자에 따르면 Note67은 녹음한 회의를 내 컴퓨터에서 전사문과 요약으로 바꿉니다."
          },
          {
            "type": "plain-terms",
            "text": "마이크와 통화 음성을 녹음해 내용을 받아 적고, README에 따르면 Mac에서는 \"You\"와 \"Others\"로 구분하며, 로컬 Ollama 모델에 요약을 맡깁니다. 개발자에 따르면 계정이나 구독은 필요 없습니다."
          }
        ],
        "items": [
          "전사에는 앱이 내려받는 Whisper 모델을 쓰며, 개발자에 따르면 사용자 기기에서 실행됩니다.",
          "README에 따르면 요약·제목·작업은 별도로 설치하는 Ollama의 로컬 모델이 만듭니다.",
          "README는 마이크를 \"You\", 시스템 오디오를 \"Others\"로 구분하며(기능 목록은 macOS를 언급), 실시간 전사와 일시 정지·재개를 지원합니다.",
          "개발자에 따르면 AGPL-3.0의 무료 오픈소스이며 macOS 13 이상과 Windows 10 이상을 지원합니다.",
          "0.1.31 버전은 2026년 12월 1일에 공개되었고, 개발자에 따르면 0.2에서는 노트 앱 기능 몇 가지가 제거됩니다.",
          "PromptQuorum은 note67.com에서 운영 회사 이름, 개인정보 처리방침, 이용 약관을 찾지 못했습니다. 코드는 GitHub 조직 ZapYap-com에 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Note67 받기",
        "content": [
          "**Mac 또는 Windows용 설치 파일은 GitHub 릴리스 페이지에서 받습니다.** 첫 실행 설정에서 Whisper 모델을 고를 수 있고, 요약에는 Ollama와 원하는 모델이 필요하므로 다운로드 시간을 감안하세요."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "공식 웹사이트",
            "링크": "[note67.com](https://note67.com)"
          },
          {
            "항목": "소스 코드",
            "링크": "[github.com/ZapYap-com/note67](https://github.com/ZapYap-com/note67)"
          },
          {
            "항목": "macOS",
            "링크": "[0.1.31](https://github.com/ZapYap-com/note67/releases/tag/v0.1.31) (`.dmg`, Apple Silicon·Intel)"
          },
          {
            "항목": "Windows",
            "링크": "[0.1.31](https://github.com/ZapYap-com/note67/releases/tag/v0.1.31) (`.exe` 또는 `.msi`, 64비트)"
          },
          {
            "항목": "라이선스",
            "링크": "[AGPL-3.0](https://github.com/ZapYap-com/note67/blob/main/LICENSE)"
          },
          {
            "항목": "Ollama",
            "링크": "[ollama.com](https://ollama.com)"
          }
        ],
        "note": "개발자의 다운로드 페이지에 \"Free and open source\"라고 적혀 있습니다(2026년 12월 24일 확인)."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "속성",
          "Note67"
        ],
        "rows": [
          {
            "속성": "버전",
            "Note67": "0.1.31"
          },
          {
            "속성": "최근 업데이트",
            "Note67": "2026년 12월 1일"
          },
          {
            "속성": "라이선스",
            "Note67": "AGPL-3.0, 오픈소스"
          },
          {
            "속성": "플랫폼",
            "Note67": "macOS, Windows"
          },
          {
            "속성": "모델",
            "Note67": "Whisper, 요약은 Ollama"
          },
          {
            "속성": "화자 이름",
            "Note67": "You / Others (macOS)"
          },
          {
            "속성": "실시간 전사",
            "Note67": "지원"
          },
          {
            "속성": "출력",
            "Note67": "Markdown"
          },
          {
            "속성": "최소 메모리",
            "Note67": "명시 없음"
          },
          {
            "속성": "가격",
            "Note67": "무료(개발자 설명)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-note67",
        "title": "Note67의 기능",
        "content": [
          "**README에 따르면 Note67은 통화의 마이크와 시스템 오디오를 녹음하고 실시간 전사를 보여 주며, Ollama가 실행 중이면 회의 요약을 작성합니다.** 노트는 로컬 SQLite 데이터베이스에 저장되고 Markdown으로 내보낼 수 있습니다.",
          "README에는 일시 정지와 재개, 시스템 오디오만 듣는 모드, 오디오 파일 업로드 전사, 다른 Whisper 모델로 다시 전사, 마감일이 있는 작업과 AI가 만드는 액션 아이템, 전체 검색도 나와 있습니다. 릴리스 노트에 따르면 통화가 시작될 때 녹음을 제안하는 알림이 있으며 끌 수 있습니다.",
          "릴리스 노트에 적힌 개발자의 설명으로, Mac에서는 전사가 GPU에서 실행되고 Turbo 모델이 이전보다 약 5배 빨라졌으며(0.1.30), Windows에서는 AMD·NVIDIA·Intel 그래픽을 쓰고 쓸 수 없으면 프로세서로 돌아갑니다(0.1.31). PromptQuorum은 이를 측정하지 않았습니다.",
          "README의 시스템 요구 사항: macOS 13 이상(다른 사람의 목소리를 담으려면 화면 녹화 권한 필요) 또는 Windows 10 이상(시스템 오디오에 추가 권한 불필요). README는 Linux 시스템 오디오를 미구현으로 표시하며, 릴리스에 Linux 빌드는 없습니다."
        ]
      },
      "details": {
        "id": "local-or-cloud",
        "title": "로컬에 남는 것과 그렇지 않은 것",
        "content": [
          "**개발자는 모든 처리가 사용자 기기에서 이루어지고, 음성이 기기 밖으로 나가지 않으며, 앱이 데이터를 수집하지 않는다고 밝힙니다.** PromptQuorum은 네트워크 트래픽을 점검하지 않았고, note67.com에서 개인정보 처리방침을 찾지 못했습니다."
        ],
        "columns": [
          "기능",
          "실행 위치"
        ],
        "rows": [
          {
            "기능": "녹음과 전사",
            "실행 위치": "내 컴퓨터(개발자 설명)"
          },
          {
            "기능": "요약·제목·작업",
            "실행 위치": "로컬 Ollama 모델(개발자 설명)"
          },
          {
            "기능": "Ollama와 모델",
            "실행 위치": "별도 설치, 모델은 `ollama pull`로 받음"
          },
          {
            "기능": "Whisper 모델 다운로드",
            "실행 위치": "Hugging Face(프로젝트 소스 기준)"
          },
          {
            "기능": "업데이트",
            "실행 위치": "GitHub 릴리스(앱 설정 기준)"
          }
        ],
        "items": [
          "회의 녹음에는 내 목소리뿐 아니라 다른 사람의 목소리도 담깁니다. 녹음 관련 규정은 국가와 주마다 다르므로 법이 요구하는 경우 동의를 구하세요. 법률 자문이 아닙니다.",
          "README에 따르면 노트는 로컬 SQLite 데이터베이스에 저장되며, 0.1.29 릴리스 노트에 따르면 노트를 삭제하면 그 노트의 녹음만 삭제됩니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Note67와 대안 앱",
        "content": [
          "다음 회의 노트 앱도 디렉터리에 있습니다."
        ],
        "columns": [
          "앱",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "앱": "Note67",
            "이럴 때 선택": "Mac 또는 Windows에서 Whisper와 Ollama를 쓰는 오픈소스 앱이 필요할 때",
            "가격": "무료(개발자 설명)"
          },
          {
            "앱": "[Meetily](/ko/power-local-llm/meetily-review)",
            "이럴 때 선택": "Linux에서도 쓰는 오픈소스 앱을 원할 때",
            "가격": "Freemium"
          },
          {
            "앱": "[Minutes](/ko/power-local-llm/minutes-review)",
            "이럴 때 선택": "AI 도우미가 검색할 수 있는 무료 MIT 도구를 원할 때",
            "가격": "무료"
          },
          {
            "앱": "[Anarlog](/ko/power-local-llm/anarlog-review)",
            "이럴 때 선택": "선택형 클라우드 기능이 있는 오픈소스 노트를 원할 때",
            "가격": "Freemium"
          },
          {
            "앱": "[Aloe Scribe](/ko/power-local-llm/aloe-scribe-review)",
            "이럴 때 선택": "Mac이나 Windows에서 모델 내장을 원하고 비공개 소스를 받아들일 때",
            "가격": "유료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Note67은 무료인가요?",
            "a": "개발자의 다운로드 페이지에 따르면 무료 오픈소스이며, 웹사이트에는 계정이나 구독에 관한 언급이 없습니다. 저장소의 LICENSE 파일은 AGPL-3.0입니다."
          },
          {
            "q": "Ollama가 꼭 필요한가요?",
            "a": "요약·제목·AI 작업 생성에는 필요합니다. README는 Ollama를 로컬 AI 요약 엔진으로 명시합니다. 0.1.27 릴리스 노트에 따르면 녹음에는 더 이상 Ollama가 필요 없고 전사 모델만 있으면 됩니다."
          },
          {
            "q": "어떤 언어를 전사하나요?",
            "a": "개발자는 지원 언어 목록을 공개하지 않습니다. 릴리스 노트에는 전사 언어 설정이 있다는 내용과, 중국어·일본어·한국어 문자가 전사문(0.1.29)과 요약(0.1.27)에서 문제를 일으키던 부분을 고쳤다는 내용이 있습니다. 한국어 정확도는 의존하기 전에 직접 확인하세요. PromptQuorum은 테스트하지 않았습니다."
          },
          {
            "q": "어떤 운영체제를 지원하나요?",
            "a": "macOS 13 이상(Apple Silicon·Intel 빌드)과 Windows 10 또는 11(64비트)입니다. README는 Linux 시스템 오디오를 미구현으로 표시하며, 릴리스에 Linux 빌드는 없습니다."
          },
          {
            "q": "아직 개발이 계속되나요?",
            "a": "GitHub에는 2026년 8월 26일, 9월 19일, 10월 31일, 11월 29일, 12월 1일 릴리스가 올라와 있습니다. 0.1.27 릴리스 노트에 따르면 0.2는 회의 노트에 집중하며 그래프 보기, 해시태그, 백링크, 글쓰기 사이드바, PDF 내보내기를 제거합니다. Markdown 내보내기는 유지됩니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "개발자의 설명으로는 Note67의 강점은 가격과 개방성입니다. AGPL-3.0 소스 코드가 공개된 무료 앱으로, Mac과 Windows에서 Whisper 전사와 로컬 Ollama 모델의 요약을 함께 쓸 수 있습니다.",
          "반면 Ollama가 별도라 설정이 두 단계라는 점, Linux 빌드가 없다는 점, note67.com에서 운영 회사·개인정보 처리방침·이용 약관을 찾지 못했다는 점, 0.2에서 기능 제거가 예고된 0.1.x 버전이라는 점을 감안해야 합니다. 개인정보 관련 설명은 개발자의 것이며 PromptQuorum은 앱을 테스트하지 않았습니다.",
          "통화를 녹음하기 전에 동의 규정을 확인하고, 의존하기 전에 사용하는 언어에서 전사 품질을 점검하세요."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[note67.com](https://note67.com/): 기능과 개인정보 관련 설명.",
          "[다운로드 페이지](https://note67.com/download): 플랫폼, 가격, 릴리스 노트.",
          "[Ollama 설정 가이드](https://note67.com/ollama-setup): 요약 설정 방법.",
          "[GitHub README](https://github.com/ZapYap-com/note67): 기능, 권한, 요구 사항.",
          "[LICENSE](https://github.com/ZapYap-com/note67/blob/main/LICENSE): AGPL-3.0 전문.",
          "[릴리스](https://github.com/ZapYap-com/note67/releases): 0.1.31 버전과 공개일."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[로컬 음성·오디오 AI 비교](/ko/power-local-llm/local-llm-voice-audio-compared)",
          "[로컬 AI 앱 디렉터리](/ko/directory)"
        ]
      }
    }
  },
}
