// OpenOats Review: open-source Mac meeting recorder
// Slug: openoats-review
// Sources read 2026-12-25 (no hands-on testing): openoats.com and openoats.com/privacy (dated 2026-12-13), github.com/yazinsai/OpenOats (README,
// release v2.6.0, docs/release-notes-2.0.md). No country named in the privacy policy. No pictures (owner rule 2026-12-25).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://openoats.com/",
    "nugget": {
      "angle": "usage stats are on by default",
      "fact": "Version 2.6.0 added anonymous usage stats sent to PostHog (random ID, app version, language and region, length and language of each recording) that are on by default and can be turned off in Settings, Advanced.",
      "sourceUrl": "https://openoats.com/privacy",
      "readDate": "2026-12-25"
    },
    "title": "OpenOats Review: Check the Usage Stats Setting First",
    "seoTitle": "OpenOats Review: Check the Usage Stats Setting First",
    "intro": "OpenOats is a free, MIT-licensed meeting recorder for Apple Silicon Macs: press Start, press Stop, and you get one markdown file with the transcript. Transcription runs on the Mac by default. One thing to check early: the [privacy policy](https://openoats.com/privacy) says anonymous usage stats go to PostHog, and they are on until you turn them off. This review is based on the project site, the privacy policy, the repository and the release notes, read on 25 December 2026. PromptQuorum has not installed or tested OpenOats.",
    "metaDescription": "OpenOats review: free MIT meeting recorder for Apple Silicon Macs that transcribes on the device. Usage stats are on by default. What to check first.",
    "twitterDescription": "OpenOats review: on-device meeting transcription on the Mac, one markdown file per meeting, and usage stats that are on until you switch them off.",
    "audience": "Mac users who record meetings and want to know what stays on the machine, what is sent by default and what changed in version 2.0.",
    "readTime": "4 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenOats review",
    "targetKeywords": [
      "openoats review",
      "openoats mac",
      "open source meeting recorder mac",
      "local meeting transcription",
      "openoats privacy",
      "openoats ollama"
    ],
    "current_models_mentioned": [
      "Parakeet v3",
      "Whisper large-v3-turbo"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**OpenOats is a free, open-source Mac app that records a meeting and writes one markdown file.** **Speech is transcribed on the Mac by default; notes need a language model you choose, local or cloud.**",
    "quickAnswerTop": {
      "en": {
        "question": "Is OpenOats a local meeting recorder?",
        "answer": "Yes for recording and, by default, transcription. Notes are optional and can use Ollama, LM Studio, MLX or llama.cpp. The app does send anonymous usage stats unless you turn them off.",
        "bullets": [
          "Free under the MIT licence, with no OpenOats account.",
          "Version 2.6.0 was published on 13 December 2026.",
          "Needs an Apple Silicon Mac with macOS 14.2 or later."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is OpenOats?",
        "anchor": "what-is-openoats"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "What We Could Not Verify",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Competitors and Alternatives",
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
        "id": "tldr",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "OpenOats is a Mac meeting recorder that transcribes microphone and system audio on the device after you press Stop."
          },
          {
            "type": "plain-terms",
            "text": "Think of it as a tape recorder that hands you a written page afterwards, with a summary only if you connect a model."
          }
        ],
        "items": [
          "Version: 2.6.0 (13 December 2026).",
          "Transcription: Parakeet v3 for 25 European languages, Whisper large-v3-turbo for others.",
          "Usage stats: on by default, switch off in Settings, Advanced.",
          "Version 2.0 removed the live transcript and live suggestions of 1.x."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the project site, privacy policy, README and release notes. PromptQuorum has not installed or tested OpenOats."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install OpenOats",
        "content": "**Decide about usage stats and recording consent before the first meeting.**",
        "items": [
          "Easy to miss: version 2.6.0 added anonymous usage stats that are on by default ([release notes](https://github.com/yazinsai/OpenOats/releases/tag/v2.6.0)).",
          "Known limit: version 2.0 dropped the live transcript, live suggestions, knowledge base and webhooks ([2.0 notes](https://github.com/yazinsai/OpenOats/blob/main/docs/release-notes-2.0.md)).",
          "Be careful: many places require consent before recording; the maker says that is your responsibility.",
          "Alternatives: [Meetily](/power-local-llm/meetily-review) and [Anarlog](/power-local-llm/anarlog-review) also run on Windows and Linux.",
          "What this page adds: the default data flows and the 2.0 changes in one place."
        ],
        "note": "Read on 25 December 2026. Maker statements about data handling are not independently verified. This is not legal advice; check the recording rules where you are."
      },
      "overview": {
        "id": "what-is-openoats",
        "title": "What Is OpenOats?",
        "content": [
          "**OpenOats records your microphone and your Mac's audio as two separate tracks, marked as you and them, and transcribes after the call.** Nothing is transcribed while you talk.",
          "It is developed in the open at [yazinsai/OpenOats](https://github.com/yazinsai/OpenOats). The README names Recall.ai, a hosted recording API, as a sponsor. It works with Zoom, Google Meet, Teams or anything else that plays sound, without a bot joining the call."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Download OpenOats.dmg from the [2.6.0 release](https://github.com/yazinsai/OpenOats/releases/tag/v2.6.0) or use Homebrew.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "macOS",
            "How to get it": ".dmg or Homebrew cask from the project tap"
          },
          {
            "Option": "Requirements",
            "How to get it": "Apple Silicon, macOS 14.2 or later"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub](https://github.com/yazinsai/OpenOats) (MIT)"
          },
          {
            "Option": "Website",
            "How to get it": "[openoats.com](https://openoats.com/)"
          },
          {
            "Option": "1.x users",
            "How to get it": "Stay on the 1.x release if you need live features"
          }
        ],
        "note": "The app is free. A cloud provider you add may charge for use."
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": [
          "**Features per the [README](https://github.com/yazinsai/OpenOats#readme).**"
        ],
        "items": [
          "**Start and Stop.** Menu bar icon or a keyboard shortcut.",
          "**Markdown output.** Notes on top, timestamped transcript below.",
          "**Crash recovery.** Audio is written to disk during the call.",
          "**Import and command line.** Drop in an audio file or use the bundled `oats` tool.",
          "**Extras.** A separate, off-by-default companion adds screenshots, a call assistant using Claude and a teleprompter."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Per the [privacy policy](https://openoats.com/privacy), there are no OpenOats servers or accounts, and recordings and transcripts stay on the Mac by default.** A cloud provider you choose receives audio or transcript text directly. Keys are kept in the macOS Keychain."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Usage stats hold a random ID, app version, language and region, and recording length and language, not content. An optional Google connection, off by default, reads calendar events to name meetings and can upload meeting files to Drive. The app also checks GitHub for updates."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Mac users who want a file, not a dashboard.** One markdown file per meeting.",
          "**People who want on-device transcription** with no subscription.",
          "**Obsidian users** who like plain markdown with task fields."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Transcription quality.** No meeting was recorded for this review.",
          "**Maker figures.** Speed, CPU and memory claims were not measured.",
          "**Network traffic.** The data flows are taken from the policy, not observed.",
          "**Intel, Windows, Linux.** The requirements list only Apple Silicon Macs."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / licence",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Meetily](/power-local-llm/meetily-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / licence": "Freemium / MIT",
            "Key difference": "Live transcription and speaker separation"
          },
          {
            "App": "[Anarlog](/power-local-llm/anarlog-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / licence": "Freemium / MIT",
            "Key difference": "Markdown meeting notes, paid cloud tier"
          }
        ],
        "note": "Check current platforms, price and licence on each project's own page. None was tested against OpenOats."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does OpenOats join my call as a bot?",
            "a": "No. It records the microphone and system audio on your Mac, so no extra participant appears."
          },
          {
            "q": "Can OpenOats work fully offline?",
            "a": "Recording and on-device transcription run on the Mac, so they should once the model is downloaded; this was not tested. Notes need a local backend for that. Updates and usage stats use the network; stats can be turned off."
          },
          {
            "q": "Does it label individual speakers?",
            "a": "The documented split is two tracks, your microphone and the computer audio. Separate names for several remote speakers are not documented."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "OpenOats suits Mac users who want a small recorder that ends in a readable file and does not ask for an account. Turn off usage stats if you want no telemetry, and get consent before recording. If you need live text during the call or another operating system, look at Meetily or Anarlog."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[OpenOats website](https://openoats.com/)",
          "[Privacy policy](https://openoats.com/privacy)",
          "[README](https://github.com/yazinsai/OpenOats#readme)",
          "[Release 2.6.0](https://github.com/yazinsai/OpenOats/releases/tag/v2.6.0)",
          "[Release notes 2.0](https://github.com/yazinsai/OpenOats/blob/main/docs/release-notes-2.0.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Meetily](/power-local-llm/meetily-review) — local meeting assistant with live transcription.",
          "[Anarlog](/power-local-llm/anarlog-review) — open-source meeting notes app.",
          "[Local AI Software Directory](/directory) — the catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "OpenOats Review: Check the Usage Stats Setting First",
      "description": "OpenOats review: free MIT meeting recorder for Apple Silicon Macs that transcribes on the device. Usage stats are on by default. What to check first.",
      "url": "https://www.promptquorum.com/power-local-llm/openoats-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorRef(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "about": [
        {
          "@type": "Thing",
          "name": "OpenOats"
        },
        {
          "@type": "Thing",
          "name": "Meeting recorder"
        },
        {
          "@type": "Thing",
          "name": "macOS"
        },
        {
          "@type": "Thing",
          "name": "Speech-to-text"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/openoats-review"
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "OpenOats Review",
          "item": "https://www.promptquorum.com/power-local-llm/openoats-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "OpenOats Review: Erst die Nutzungsstatistik prüfen",
    "seoTitle": "OpenOats Review: Erst die Nutzungsstatistik prüfen",
    "intro": "OpenOats ist ein kostenloser Meeting-Rekorder unter MIT-Lizenz für Macs mit Apple Silicon: Start drücken, Stop drücken, und Sie erhalten eine Markdown-Datei mit Transkript. Transkribiert wird ab Werk auf dem Mac. Früh prüfen sollten Sie eines: Laut [Datenschutzerklärung](https://openoats.com/privacy) gehen anonyme Nutzungsstatistiken an PostHog, und zwar bis Sie sie abschalten. Grundlage sind Website, Datenschutzerklärung, Repository und Release Notes, gelesen am 25. Dezember 2026. PromptQuorum hat OpenOats weder installiert noch getestet.",
    "metaDescription": "OpenOats Review: kostenloser MIT-Meeting-Rekorder für Macs mit Apple Silicon, Transkription auf dem Gerät. Statistik ist ab Werk an. Das vorab prüfen.",
    "twitterDescription": "OpenOats Review: Transkription auf dem Mac, eine Markdown-Datei je Meeting und Nutzungsstatistik, die bis zum Abschalten aktiv ist.",
    "audience": "Mac-Nutzer, die Meetings aufzeichnen und wissen wollen, was lokal bleibt, was ab Werk gesendet wird und was sich mit Version 2.0 geändert hat.",
    "readTime": "4 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenOats Review",
    "targetKeywords": [
      "openoats review",
      "openoats mac",
      "open source meeting rekorder mac",
      "lokale meeting transkription",
      "openoats datenschutz",
      "openoats ollama"
    ],
    "current_models_mentioned": [
      "Parakeet v3",
      "Whisper large-v3-turbo"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**OpenOats ist eine kostenlose Open-Source-App für den Mac, die ein Meeting aufnimmt und eine Markdown-Datei schreibt.** **Sprache wird ab Werk auf dem Mac transkribiert; Notizen brauchen ein Sprachmodell Ihrer Wahl, lokal oder in der Cloud.**",
    "quickAnswerTop": {
      "de": {
        "question": "Ist OpenOats ein lokaler Meeting-Rekorder?",
        "answer": "Für die Aufnahme und ab Werk für die Transkription ja. Notizen sind optional und laufen auch mit Ollama, LM Studio, MLX oder llama.cpp. Anonyme Nutzungsstatistiken werden aber gesendet, bis Sie sie abschalten.",
        "bullets": [
          "Kostenlos unter MIT-Lizenz, ohne OpenOats-Konto.",
          "Version 2.6.0 erschien am 13. Dezember 2026.",
          "Benötigt einen Mac mit Apple Silicon und macOS 14.2 oder neuer."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist OpenOats?",
        "anchor": "what-is-openoats"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen es passt",
        "anchor": "who-should-use"
      },
      {
        "label": "Was wir nicht prüfen konnten",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Alternativen im Vergleich",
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
        "id": "tldr",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "OpenOats ist ein Meeting-Rekorder für den Mac, der Mikrofon- und Systemton nach dem Stoppen auf dem Gerät transkribiert."
          },
          {
            "type": "plain-terms",
            "text": "Wie ein Aufnahmegerät, das Ihnen danach eine beschriebene Seite reicht, mit Zusammenfassung nur, wenn Sie ein Modell anschließen."
          }
        ],
        "items": [
          "Version: 2.6.0 (13. Dezember 2026).",
          "Transkription: Parakeet v3 für 25 europäische Sprachen, sonst Whisper large-v3-turbo.",
          "Nutzungsstatistik: ab Werk an, unter Einstellungen, Advanced abschaltbar.",
          "Version 2.0 hat Live-Transkript und Live-Vorschläge aus 1.x entfernt."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Website, Datenschutzerklärung, README und Release Notes. PromptQuorum hat OpenOats nicht installiert oder getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie OpenOats installieren",
        "content": "**Entscheiden Sie vor dem ersten Meeting über Statistik und Aufnahme-Einwilligung.**",
        "items": [
          "Leicht zu übersehen: Version 2.6.0 brachte anonyme Nutzungsstatistiken, die ab Werk an sind ([Release Notes](https://github.com/yazinsai/OpenOats/releases/tag/v2.6.0)).",
          "Bekannte Grenze: Version 2.0 strich Live-Transkript, Live-Vorschläge, Wissensbasis und Webhooks ([Hinweise zu 2.0](https://github.com/yazinsai/OpenOats/blob/main/docs/release-notes-2.0.md)).",
          "Vorsicht: Vielerorts braucht eine Aufnahme Einwilligung; laut Hersteller liegt das in Ihrer Verantwortung.",
          "Alternativen: [Meetily](/de/power-local-llm/meetily-review) und [Anarlog](/de/power-local-llm/anarlog-review) laufen auch unter Windows und Linux.",
          "Was diese Seite ergänzt: die Standard-Datenflüsse und die 2.0-Änderungen an einem Ort."
        ],
        "note": "Gelesen am 25. Dezember 2026. Herstellerangaben zum Umgang mit Daten sind nicht unabhängig überprüft. Dies ist keine Rechtsberatung; prüfen Sie die Regeln zu Aufnahmen an Ihrem Ort."
      },
      "overview": {
        "id": "what-is-openoats",
        "title": "Was ist OpenOats?",
        "content": [
          "**OpenOats nimmt Mikrofon und Mac-Ton als zwei getrennte Spuren auf, als Sie und die anderen markiert, und transkribiert nach dem Gespräch.** Während des Gesprächs wird nichts transkribiert.",
          "Entwickelt wird offen unter [yazinsai/OpenOats](https://github.com/yazinsai/OpenOats). Die README nennt Recall.ai, eine gehostete Aufnahme-API, als Sponsor. Die App arbeitet mit Zoom, Google Meet, Teams und allem, was Ton abspielt, ohne Bot im Anruf."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**OpenOats.dmg gibt es im [Release 2.6.0](https://github.com/yazinsai/OpenOats/releases/tag/v2.6.0) oder per Homebrew.**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "macOS",
            "So bekommen Sie es": ".dmg oder Homebrew-Cask aus dem Projekt-Tap"
          },
          {
            "Option": "Voraussetzung",
            "So bekommen Sie es": "Apple Silicon, macOS 14.2 oder neuer"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[GitHub](https://github.com/yazinsai/OpenOats) (MIT)"
          },
          {
            "Option": "Website",
            "So bekommen Sie es": "[openoats.com](https://openoats.com/)"
          },
          {
            "Option": "1.x-Nutzer",
            "So bekommen Sie es": "Wer Live-Funktionen braucht, bleibt auf 1.x"
          }
        ],
        "note": "Die App ist kostenlos. Ein hinzugefügter Cloud-Anbieter kann Gebühren verlangen."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": [
          "**Funktionen laut [README](https://github.com/yazinsai/OpenOats#readme).**"
        ],
        "items": [
          "**Start und Stop.** Über das Menüleistensymbol oder ein Tastenkürzel.",
          "**Markdown-Ausgabe.** Notizen oben, Transkript mit Zeitmarken darunter.",
          "**Absturzschutz.** Audio wird während des Gesprächs auf die Platte geschrieben.",
          "**Import und Kommandozeile.** Audiodatei hineinziehen oder das Werkzeug `oats` nutzen.",
          "**Extras.** Eine getrennte, ab Werk ausgeschaltete Begleit-App bringt Screenshots, einen Gesprächsassistenten mit Claude und einen Teleprompter."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut [Datenschutzerklärung](https://openoats.com/privacy) gibt es keine OpenOats-Server und keine Konten; Aufnahmen und Transkripte bleiben ab Werk auf dem Mac.** Ein gewählter Cloud-Anbieter erhält Audio oder Text direkt. Schlüssel liegen im macOS-Schlüsselbund."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Die Statistik enthält eine Zufalls-ID, App-Version, Sprache und Region sowie Länge und Sprache der Aufnahme, keine Inhalte. Eine optionale, ab Werk deaktivierte Google-Verbindung liest Kalendereinträge zur Benennung und kann Dateien zu Drive hochladen. Die App prüft außerdem bei GitHub auf Updates."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es passt",
        "items": [
          "**Mac-Nutzer, die eine Datei statt eines Dashboards wollen.** Eine Markdown-Datei je Meeting.",
          "**Wer Transkription auf dem Gerät** ohne Abo möchte.",
          "**Obsidian-Nutzer**, die reines Markdown mit Aufgabenfeldern mögen."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht prüfen konnten",
        "items": [
          "**Transkriptqualität.** Für diesen Test wurde kein Meeting aufgenommen.",
          "**Herstellerwerte.** Tempo-, CPU- und Speicherangaben wurden nicht gemessen.",
          "**Netzwerkverkehr.** Die Datenflüsse stammen aus der Erklärung, nicht aus Beobachtung.",
          "**Intel, Windows, Linux.** Genannt sind nur Macs mit Apple Silicon."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativen im Vergleich",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Meetily](/de/power-local-llm/meetily-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / MIT",
            "Wichtigster Unterschied": "Live-Transkription und Sprechertrennung"
          },
          {
            "App": "[Anarlog](/de/power-local-llm/anarlog-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / MIT",
            "Wichtigster Unterschied": "Markdown-Notizen, kostenpflichtige Cloud-Stufe"
          }
        ],
        "note": "Prüfen Sie Plattformen, Preis und Lizenz auf den Projektseiten. Keine der Apps wurde gegen OpenOats getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Tritt OpenOats als Bot meinem Anruf bei?",
            "a": "Nein. Es nimmt Mikrofon und Systemton auf dem Mac auf, es erscheint kein zusätzlicher Teilnehmer."
          },
          {
            "q": "Geht OpenOats komplett offline?",
            "a": "Aufnahme und Transkription laufen auf dem Mac und sollten es nach dem Modell-Download; getestet wurde das nicht. Notizen brauchen dafür ein lokales Backend. Updates und Statistik nutzen das Netz; die Statistik ist abschaltbar."
          },
          {
            "q": "Werden einzelne Sprecher benannt?",
            "a": "Dokumentiert ist die Trennung in zwei Spuren, Mikrofon und Computerton. Namen für mehrere entfernte Sprecher sind nicht dokumentiert."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "OpenOats passt zu Mac-Nutzern, die einen kleinen Rekorder mit lesbarer Ergebnisdatei ohne Konto wollen. Schalten Sie die Statistik ab, wenn Sie keine Telemetrie möchten, und holen Sie vor der Aufnahme Einwilligungen ein. Für Live-Text oder ein anderes Betriebssystem lohnen Meetily oder Anarlog."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Website von OpenOats](https://openoats.com/)",
          "[Datenschutzerklärung](https://openoats.com/privacy)",
          "[README](https://github.com/yazinsai/OpenOats#readme)",
          "[Release 2.6.0](https://github.com/yazinsai/OpenOats/releases/tag/v2.6.0)",
          "[Release Notes 2.0](https://github.com/yazinsai/OpenOats/blob/main/docs/release-notes-2.0.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Meetily](/de/power-local-llm/meetily-review) — lokaler Meeting-Assistent mit Live-Transkription.",
          "[Anarlog](/de/power-local-llm/anarlog-review) — quelloffene App für Meeting-Notizen.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — der Katalog lokaler KI-Werkzeuge."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Avis OpenOats : vérifiez d’abord les statistiques",
    "seoTitle": "Avis OpenOats : vérifiez d’abord les statistiques",
    "intro": "OpenOats est un enregistreur de réunions gratuit sous licence MIT pour les Mac Apple Silicon : Start, Stop, et vous obtenez un fichier markdown avec la transcription. Celle-ci se fait par défaut sur le Mac. À vérifier tôt : selon la [politique de confidentialité](https://openoats.com/privacy), des statistiques d’usage anonymes partent vers PostHog tant que vous ne les coupez pas. Cet avis s’appuie sur le site, la politique, le dépôt et les notes de version, lus le 25 décembre 2026. PromptQuorum n’a ni installé ni testé OpenOats.",
    "metaDescription": "Avis OpenOats : enregistreur de réunions gratuit sous MIT pour Mac Apple Silicon, transcription sur l’appareil. Des statistiques sont actives par défaut.",
    "twitterDescription": "Avis OpenOats : transcription sur le Mac, un fichier markdown par réunion et des statistiques d’usage actives jusqu’à désactivation.",
    "audience": "Utilisateurs de Mac qui enregistrent des réunions et veulent savoir ce qui reste sur la machine, ce qui est envoyé et ce qu’a changé la 2.0.",
    "readTime": "4 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis OpenOats",
    "targetKeywords": [
      "avis openoats",
      "openoats mac",
      "enregistreur de réunion open source mac",
      "transcription de réunion locale",
      "openoats confidentialité",
      "openoats ollama"
    ],
    "current_models_mentioned": [
      "Parakeet v3",
      "Whisper large-v3-turbo"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**OpenOats est une application Mac gratuite et open source qui enregistre une réunion et écrit un fichier markdown.** **La parole est transcrite par défaut sur le Mac ; les notes demandent un modèle de langue de votre choix, local ou cloud.**",
    "quickAnswerTop": {
      "fr": {
        "question": "OpenOats est-il un enregistreur local ?",
        "answer": "Oui pour l’enregistrement et, par défaut, la transcription. Les notes sont facultatives et fonctionnent aussi avec Ollama, LM Studio, MLX ou llama.cpp. Des statistiques anonymes partent toutefois tant que vous ne les coupez pas.",
        "bullets": [
          "Gratuit sous licence MIT, sans compte OpenOats.",
          "La version 2.6.0 a été publiée le 13 décembre 2026.",
          "Exige un Mac Apple Silicon sous macOS 14.2 ou plus."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que OpenOats ?",
        "anchor": "what-is-openoats"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "À qui il convient",
        "anchor": "who-should-use"
      },
      {
        "label": "Ce que nous n’avons pas pu vérifier",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Alternatives",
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
        "id": "tldr",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "OpenOats est un enregistreur de réunions pour Mac qui transcrit sur l’appareil le micro et le son système après l’arrêt."
          },
          {
            "type": "plain-terms",
            "text": "Comme un magnétophone qui vous rend ensuite une page écrite, avec un résumé seulement si vous branchez un modèle."
          }
        ],
        "items": [
          "Version : 2.6.0 (13 décembre 2026).",
          "Transcription : Parakeet v3 pour 25 langues européennes, Whisper large-v3-turbo sinon.",
          "Statistiques : actives par défaut, à couper dans Réglages, Advanced.",
          "La 2.0 a supprimé la transcription en direct et les suggestions de la 1.x."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le site, la politique, le README et les notes de version. PromptQuorum n’a ni installé ni testé OpenOats."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer OpenOats",
        "content": "**Décidez des statistiques et du consentement avant la première réunion.**",
        "items": [
          "Facile à manquer : la 2.6.0 a ajouté des statistiques d’usage anonymes actives par défaut ([notes de version](https://github.com/yazinsai/OpenOats/releases/tag/v2.6.0)).",
          "Limite connue : la 2.0 a retiré transcription en direct, suggestions, base de connaissances et webhooks ([notes 2.0](https://github.com/yazinsai/OpenOats/blob/main/docs/release-notes-2.0.md)).",
          "Prudence : de nombreux lieux exigent un consentement ; l’éditeur précise que cela vous incombe.",
          "Alternatives : [Meetily](/fr/power-local-llm/meetily-review) et [Anarlog](/fr/power-local-llm/anarlog-review) tournent aussi sous Windows et Linux.",
          "Ce que cette page ajoute : les flux de données par défaut et les changements de la 2.0 réunis."
        ],
        "note": "Lu le 25 décembre 2026. Les déclarations de l’éditeur sur les données ne sont pas vérifiées de façon indépendante. Ceci n’est pas un conseil juridique ; vérifiez les règles d’enregistrement qui s’appliquent à vous."
      },
      "overview": {
        "id": "what-is-openoats",
        "title": "Qu’est-ce que OpenOats ?",
        "content": [
          "**OpenOats enregistre le micro et le son du Mac sur deux pistes distinctes, vous et les autres, puis transcrit après l’appel.** Rien n’est transcrit pendant la conversation.",
          "Le projet est public sur [yazinsai/OpenOats](https://github.com/yazinsai/OpenOats). Le README cite Recall.ai, une API d’enregistrement hébergée, comme sponsor. L’application fonctionne avec Zoom, Google Meet, Teams ou tout ce qui produit du son, sans bot dans l’appel."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**OpenOats.dmg se télécharge dans la [version 2.6.0](https://github.com/yazinsai/OpenOats/releases/tag/v2.6.0) ou via Homebrew.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "macOS",
            "Comment l’obtenir": ".dmg ou cask Homebrew du projet"
          },
          {
            "Option": "Prérequis",
            "Comment l’obtenir": "Apple Silicon, macOS 14.2 ou plus"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/yazinsai/OpenOats) (MIT)"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[openoats.com](https://openoats.com/)"
          },
          {
            "Option": "Utilisateurs 1.x",
            "Comment l’obtenir": "Rester en 1.x pour les fonctions en direct"
          }
        ],
        "note": "L’application est gratuite. Un fournisseur cloud ajouté peut facturer son usage."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": [
          "**Fonctions d’après le [README](https://github.com/yazinsai/OpenOats#readme).**"
        ],
        "items": [
          "**Start et Stop.** Icône de la barre des menus ou raccourci clavier.",
          "**Sortie markdown.** Notes en haut, transcription horodatée ensuite.",
          "**Reprise après plantage.** L’audio est écrit sur le disque pendant l’appel.",
          "**Import et ligne de commande.** Déposez un fichier audio ou utilisez l’outil `oats`.",
          "**Extras.** Un compagnon distinct, désactivé par défaut, ajoute captures, assistant d’appel avec Claude et prompteur."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon la [politique de confidentialité](https://openoats.com/privacy), il n’y a ni serveur ni compte OpenOats, et enregistrements et textes restent par défaut sur le Mac.** Un fournisseur cloud choisi reçoit directement audio ou texte. Les clés sont dans le trousseau macOS."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Les statistiques contiennent un identifiant aléatoire, la version, la langue et la région, la durée et la langue de l’enregistrement, pas de contenu. Une connexion Google facultative, désactivée par défaut, lit l’agenda pour nommer les réunions et peut envoyer les fichiers sur Drive. L’application consulte aussi GitHub pour les mises à jour."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il convient",
        "items": [
          "**Les utilisateurs de Mac qui veulent un fichier, pas un tableau de bord.** Un markdown par réunion.",
          "**Ceux qui veulent transcrire sur l’appareil** sans abonnement.",
          "**Les utilisateurs d’Obsidian** qui aiment le markdown simple avec champs de tâches."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Qualité de transcription.** Aucune réunion n’a été enregistrée pour cet avis.",
          "**Chiffres de l’éditeur.** Vitesse, processeur et mémoire non mesurés.",
          "**Trafic réseau.** Les flux viennent de la politique, pas d’une observation.",
          "**Intel, Windows, Linux.** Seuls les Mac Apple Silicon sont cités."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Meetily](/fr/power-local-llm/meetily-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Freemium / MIT",
            "Différence principale": "Transcription en direct et séparation des voix"
          },
          {
            "Application": "[Anarlog](/fr/power-local-llm/anarlog-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Freemium / MIT",
            "Différence principale": "Notes markdown, offre cloud payante"
          }
        ],
        "note": "Vérifiez plateformes, prix et licence sur la page de chaque projet. Aucune n’a été comparée en test à OpenOats."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "OpenOats rejoint-il l’appel comme bot ?",
            "a": "Non. Il enregistre le micro et le son système sur le Mac, sans participant supplémentaire."
          },
          {
            "q": "OpenOats marche-t-il hors ligne ?",
            "a": "L’enregistrement et la transcription tournent sur le Mac et devraient donc fonctionner une fois le modèle téléchargé ; non testé. Les notes exigent alors un moteur local. Mises à jour et statistiques utilisent le réseau ; ces dernières se coupent."
          },
          {
            "q": "Les intervenants sont-ils nommés ?",
            "a": "La séparation documentée est à deux pistes, micro et son de l’ordinateur. Des noms pour plusieurs interlocuteurs distants ne sont pas documentés."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "OpenOats convient aux utilisateurs de Mac qui veulent un petit enregistreur sans compte produisant un fichier lisible. Coupez les statistiques si vous ne voulez aucune télémétrie et recueillez le consentement. Pour du texte en direct ou un autre système, regardez Meetily ou Anarlog."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site d’OpenOats](https://openoats.com/)",
          "[Politique de confidentialité](https://openoats.com/privacy)",
          "[README](https://github.com/yazinsai/OpenOats#readme)",
          "[Version 2.6.0](https://github.com/yazinsai/OpenOats/releases/tag/v2.6.0)",
          "[Notes de la 2.0](https://github.com/yazinsai/OpenOats/blob/main/docs/release-notes-2.0.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Meetily](/fr/power-local-llm/meetily-review) — assistant de réunion local avec transcription en direct.",
          "[Anarlog](/fr/power-local-llm/anarlog-review) — application open source de notes de réunion.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue des outils d’IA locale."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Reseña de OpenOats: revisa primero las estadísticas",
    "seoTitle": "Reseña de OpenOats: revisa primero las estadísticas",
    "intro": "OpenOats es una grabadora de reuniones gratuita con licencia MIT para Mac con Apple Silicon: pulsas Start, pulsas Stop y obtienes un archivo markdown con la transcripción. Por defecto se transcribe en el Mac. Conviene revisar algo pronto: según la [política de privacidad](https://openoats.com/privacy), se envían estadísticas de uso anónimas a PostHog hasta que las desactives. La reseña se basa en el sitio, la política, el repositorio y las notas de versión, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado OpenOats.",
    "metaDescription": "Reseña de OpenOats: grabadora de reuniones gratuita MIT para Mac con Apple Silicon que transcribe en el equipo. Las estadísticas vienen activadas.",
    "twitterDescription": "Reseña de OpenOats: transcripción en el Mac, un archivo markdown por reunión y estadísticas de uso activas hasta que las apagues.",
    "audience": "Usuarios de Mac que graban reuniones y quieren saber qué se queda en el equipo, qué se envía por defecto y qué cambió en la 2.0.",
    "readTime": "4 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de OpenOats",
    "targetKeywords": [
      "reseña openoats",
      "openoats mac",
      "grabadora de reuniones open source mac",
      "transcripción local de reuniones",
      "openoats privacidad",
      "openoats ollama"
    ],
    "current_models_mentioned": [
      "Parakeet v3",
      "Whisper large-v3-turbo"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**OpenOats es una app de Mac gratuita y de código abierto que graba una reunión y escribe un archivo markdown.** **La voz se transcribe por defecto en el Mac; las notas necesitan un modelo de lenguaje que elijas, local o en la nube.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Es OpenOats una grabadora local?",
        "answer": "Sí para grabar y, por defecto, para transcribir. Las notas son opcionales y funcionan también con Ollama, LM Studio, MLX o llama.cpp. Aun así envía estadísticas anónimas hasta que las desactivas.",
        "bullets": [
          "Gratis con licencia MIT y sin cuenta de OpenOats.",
          "La versión 2.6.0 se publicó el 13 de diciembre de 2026.",
          "Requiere un Mac con Apple Silicon y macOS 14.2 o posterior."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es OpenOats?",
        "anchor": "what-is-openoats"
      },
      {
        "label": "Dónde conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
      },
      {
        "label": "Lo que no pudimos verificar",
        "anchor": "who-should-not-use"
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
        "id": "tldr",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "OpenOats es una grabadora de reuniones para Mac que transcribe en el equipo el micrófono y el audio del sistema al detenerla."
          },
          {
            "type": "plain-terms",
            "text": "Como una grabadora que luego te entrega una página escrita, con resumen solo si conectas un modelo."
          }
        ],
        "items": [
          "Versión: 2.6.0 (13 de diciembre de 2026).",
          "Transcripción: Parakeet v3 para 25 idiomas europeos y Whisper large-v3-turbo para el resto.",
          "Estadísticas: activas por defecto, se apagan en Ajustes, Advanced.",
          "La 2.0 quitó la transcripción en directo y las sugerencias de la 1.x."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el sitio, la política, el README y las notas de versión. PromptQuorum no ha instalado ni probado OpenOats."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar OpenOats",
        "content": "**Decide sobre las estadísticas y el consentimiento antes de la primera reunión.**",
        "items": [
          "Fácil de pasar por alto: la 2.6.0 añadió estadísticas de uso anónimas activas por defecto ([notas de versión](https://github.com/yazinsai/OpenOats/releases/tag/v2.6.0)).",
          "Límite conocido: la 2.0 eliminó transcripción en directo, sugerencias, base de conocimiento y webhooks ([notas 2.0](https://github.com/yazinsai/OpenOats/blob/main/docs/release-notes-2.0.md)).",
          "Precaución: en muchos lugares se exige consentimiento para grabar; el autor dice que es tu responsabilidad.",
          "Alternativas: [Meetily](/es/power-local-llm/meetily-review) y [Anarlog](/es/power-local-llm/anarlog-review) también funcionan en Windows y Linux.",
          "Qué añade esta página: los flujos de datos por defecto y los cambios de la 2.0 juntos."
        ],
        "note": "Leído el 25 de diciembre de 2026. Las afirmaciones del autor sobre los datos no están verificadas de forma independiente. Esto no es asesoramiento legal; consulta las normas de grabación de tu país."
      },
      "overview": {
        "id": "what-is-openoats",
        "title": "¿Qué es OpenOats?",
        "content": [
          "**OpenOats graba tu micrófono y el audio del Mac en dos pistas separadas, tú y ellos, y transcribe después de la llamada.** No transcribe nada mientras hablas.",
          "Se desarrolla en abierto en [yazinsai/OpenOats](https://github.com/yazinsai/OpenOats). El README nombra como patrocinador a Recall.ai, una API de grabación alojada. Funciona con Zoom, Google Meet, Teams o cualquier cosa con sonido, sin bot en la llamada."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dónde conseguirlo",
        "content": [
          "**OpenOats.dmg está en la [versión 2.6.0](https://github.com/yazinsai/OpenOats/releases/tag/v2.6.0) o vía Homebrew.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "macOS",
            "Cómo conseguirlo": ".dmg o cask de Homebrew del proyecto"
          },
          {
            "Opción": "Requisitos",
            "Cómo conseguirlo": "Apple Silicon, macOS 14.2 o posterior"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[GitHub](https://github.com/yazinsai/OpenOats) (MIT)"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[openoats.com](https://openoats.com/)"
          },
          {
            "Opción": "Usuarios de 1.x",
            "Cómo conseguirlo": "Quedarse en 1.x si necesitan funciones en directo"
          }
        ],
        "note": "La app es gratuita. Un proveedor en la nube que añadas puede cobrar."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": [
          "**Funciones según el [README](https://github.com/yazinsai/OpenOats#readme).**"
        ],
        "items": [
          "**Start y Stop.** Icono de la barra de menús o atajo de teclado.",
          "**Salida en markdown.** Notas arriba y transcripción con marcas de tiempo debajo.",
          "**Recuperación tras fallos.** El audio se escribe en disco durante la llamada.",
          "**Importar y línea de comandos.** Suelta un audio o usa la herramienta `oats`.",
          "**Extras.** Un complemento aparte, apagado por defecto, añade capturas, un asistente de llamada con Claude y un teleprompter."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según la [política de privacidad](https://openoats.com/privacy), no hay servidores ni cuentas de OpenOats, y grabaciones y textos se quedan por defecto en el Mac.** Un proveedor en la nube que elijas recibe directamente audio o texto. Las claves se guardan en el llavero de macOS."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Las estadísticas incluyen un identificador aleatorio, la versión, idioma y región, y la duración e idioma de cada grabación, sin contenido. Una conexión opcional con Google, apagada por defecto, lee el calendario para nombrar reuniones y puede subir archivos a Drive. La app también consulta GitHub para actualizaciones."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Usuarios de Mac que quieren un archivo, no un panel.** Un markdown por reunión.",
          "**Quien quiere transcripción en el equipo** sin suscripción.",
          "**Usuarios de Obsidian** a quienes gusta el markdown simple con campos de tareas."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Calidad de transcripción.** No se grabó ninguna reunión para esta reseña.",
          "**Cifras del autor.** Velocidad, CPU y memoria no se midieron.",
          "**Tráfico de red.** Los flujos salen de la política, no de la observación.",
          "**Intel, Windows, Linux.** Los requisitos solo citan Mac con Apple Silicon."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[Meetily](/es/power-local-llm/meetily-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / MIT",
            "Diferencia principal": "Transcripción en directo y separación de voces"
          },
          {
            "App": "[Anarlog](/es/power-local-llm/anarlog-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / MIT",
            "Diferencia principal": "Notas en markdown, nivel en la nube de pago"
          }
        ],
        "note": "Comprueba plataformas, precio y licencia en la página de cada proyecto. Ninguna se probó frente a OpenOats."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿OpenOats entra en la llamada como bot?",
            "a": "No. Graba micrófono y audio del sistema en el Mac, sin participante adicional."
          },
          {
            "q": "¿Funciona sin conexión?",
            "a": "La grabación y la transcripción se ejecutan en el Mac, así que deberían funcionar con el modelo descargado; no se probó. Las notas necesitan un motor local. Actualizaciones y estadísticas usan la red; estas se pueden apagar."
          },
          {
            "q": "¿Identifica a cada hablante?",
            "a": "La separación documentada es de dos pistas, micrófono y audio del equipo. No se documentan nombres para varios interlocutores remotos."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "OpenOats encaja para usuarios de Mac que quieren una grabadora pequeña sin cuenta que acabe en un archivo legible. Apaga las estadísticas si no quieres telemetría y pide consentimiento antes de grabar. Si necesitas texto en directo u otro sistema, mira Meetily o Anarlog."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio de OpenOats](https://openoats.com/)",
          "[Política de privacidad](https://openoats.com/privacy)",
          "[README](https://github.com/yazinsai/OpenOats#readme)",
          "[Versión 2.6.0](https://github.com/yazinsai/OpenOats/releases/tag/v2.6.0)",
          "[Notas de la 2.0](https://github.com/yazinsai/OpenOats/blob/main/docs/release-notes-2.0.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Meetily](/es/power-local-llm/meetily-review) — asistente local de reuniones con transcripción en directo.",
          "[Anarlog](/es/power-local-llm/anarlog-review) — app de código abierto para notas de reuniones.",
          "[Directorio de software de IA local](/es/directory) — el catálogo de herramientas de IA local."
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Análise do OpenOats: confira as estatísticas antes",
    "seoTitle": "Análise do OpenOats: confira as estatísticas antes",
    "intro": "O OpenOats é um gravador de reuniões gratuito com licença MIT para Macs com Apple Silicon: aperte Start, aperte Stop e receba um arquivo markdown com a transcrição. Por padrão a transcrição é feita no Mac. Vale conferir cedo: segundo a [política de privacidade](https://openoats.com/privacy), estatísticas anônimas de uso vão para o PostHog até você desligar. A análise se baseia no site, na política, no repositório e nas notas de versão, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o OpenOats.",
    "metaDescription": "Análise do OpenOats: gravador de reuniões gratuito MIT para Mac com Apple Silicon que transcreve no aparelho. As estatísticas vêm ligadas por padrão.",
    "twitterDescription": "Análise do OpenOats: transcrição no Mac, um arquivo markdown por reunião e estatísticas de uso ligadas até você desativar.",
    "audience": "Usuários de Mac que gravam reuniões e querem saber o que fica no computador, o que é enviado por padrão e o que mudou na 2.0.",
    "readTime": "4 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do OpenOats",
    "targetKeywords": [
      "openoats análise",
      "openoats mac",
      "gravador de reunião código aberto mac",
      "transcrição local de reuniões",
      "openoats privacidade",
      "openoats ollama"
    ],
    "current_models_mentioned": [
      "Parakeet v3",
      "Whisper large-v3-turbo"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**O OpenOats é um app de Mac gratuito e de código aberto que grava uma reunião e escreve um arquivo markdown.** **A fala é transcrita por padrão no Mac; as notas exigem um modelo de linguagem à sua escolha, local ou na nuvem.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O OpenOats é um gravador local?",
        "answer": "Sim para gravar e, por padrão, para transcrever. As notas são opcionais e também funcionam com Ollama, LM Studio, MLX ou llama.cpp. Ainda assim envia estatísticas anônimas até você desligar.",
        "bullets": [
          "Gratuito sob licença MIT e sem conta OpenOats.",
          "A versão 2.6.0 saiu em 13 de dezembro de 2026.",
          "Exige Mac com Apple Silicon e macOS 14.2 ou superior."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o OpenOats?",
        "anchor": "what-is-openoats"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Para quem serve",
        "anchor": "who-should-use"
      },
      {
        "label": "O que não conseguimos verificar",
        "anchor": "who-should-not-use"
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
        "label": "Leitura relacionada",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O OpenOats é um gravador de reuniões para Mac que transcreve no aparelho o microfone e o áudio do sistema depois que você para."
          },
          {
            "type": "plain-terms",
            "text": "Como um gravador que depois entrega uma página escrita, com resumo só se você conectar um modelo."
          }
        ],
        "items": [
          "Versão: 2.6.0 (13 de dezembro de 2026).",
          "Transcrição: Parakeet v3 para 25 idiomas europeus e Whisper large-v3-turbo para os demais.",
          "Estatísticas: ligadas por padrão, desligue em Ajustes, Advanced.",
          "A 2.0 removeu a transcrição ao vivo e as sugestões da 1.x."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado no site, na política, no README e nas notas de versão. A PromptQuorum não instalou nem testou o OpenOats."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o OpenOats",
        "content": "**Decida sobre as estatísticas e o consentimento antes da primeira reunião.**",
        "items": [
          "Fácil de não ver: a 2.6.0 adicionou estatísticas anônimas de uso ligadas por padrão ([notas de versão](https://github.com/yazinsai/OpenOats/releases/tag/v2.6.0)).",
          "Limite conhecido: a 2.0 removeu transcrição ao vivo, sugestões, base de conhecimento e webhooks ([notas da 2.0](https://github.com/yazinsai/OpenOats/blob/main/docs/release-notes-2.0.md)).",
          "Atenção: muitos lugares exigem consentimento para gravar; o autor diz que a responsabilidade é sua.",
          "Alternativas: [Meetily](/pt/power-local-llm/meetily-review) e [Anarlog](/pt/power-local-llm/anarlog-review) também rodam em Windows e Linux.",
          "O que esta página acrescenta: os fluxos de dados padrão e as mudanças da 2.0 reunidos."
        ],
        "note": "Lido em 25 de dezembro de 2026. As declarações do autor sobre dados não foram verificadas de forma independente. Isto não é aconselhamento jurídico; confira as regras de gravação do seu local."
      },
      "overview": {
        "id": "what-is-openoats",
        "title": "O que é o OpenOats?",
        "content": [
          "**O OpenOats grava o microfone e o áudio do Mac em duas faixas separadas, você e os outros, e transcreve depois da chamada.** Nada é transcrito enquanto você fala.",
          "É desenvolvido abertamente em [yazinsai/OpenOats](https://github.com/yazinsai/OpenOats). O README cita como patrocinador a Recall.ai, uma API de gravação hospedada. Funciona com Zoom, Google Meet, Teams ou qualquer coisa que toque som, sem bot na chamada."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**OpenOats.dmg está na [versão 2.6.0](https://github.com/yazinsai/OpenOats/releases/tag/v2.6.0) ou via Homebrew.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "macOS",
            "Como obter": ".dmg ou cask do Homebrew do projeto"
          },
          {
            "Opção": "Requisitos",
            "Como obter": "Apple Silicon, macOS 14.2 ou superior"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/yazinsai/OpenOats) (MIT)"
          },
          {
            "Opção": "Site",
            "Como obter": "[openoats.com](https://openoats.com/)"
          },
          {
            "Opção": "Usuários da 1.x",
            "Como obter": "Ficar na 1.x se precisar de recursos ao vivo"
          }
        ],
        "note": "O app é gratuito. Um provedor de nuvem adicionado pode cobrar."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": [
          "**Funções segundo o [README](https://github.com/yazinsai/OpenOats#readme).**"
        ],
        "items": [
          "**Start e Stop.** Ícone da barra de menus ou atalho de teclado.",
          "**Saída em markdown.** Notas em cima, transcrição com horários abaixo.",
          "**Recuperação após falhas.** O áudio é gravado em disco durante a chamada.",
          "**Importação e linha de comando.** Solte um arquivo de áudio ou use a ferramenta `oats`.",
          "**Extras.** Um complemento separado, desligado por padrão, traz capturas, assistente de chamada com Claude e teleprompter."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo a [política de privacidade](https://openoats.com/privacy), não há servidores nem contas do OpenOats, e gravações e textos ficam por padrão no Mac.** Um provedor de nuvem escolhido recebe áudio ou texto diretamente. As chaves ficam no Chaveiro do macOS."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "As estatísticas contêm um ID aleatório, a versão, idioma e região e a duração e o idioma de cada gravação, sem conteúdo. Uma conexão opcional com o Google, desligada por padrão, lê a agenda para nomear reuniões e pode enviar arquivos ao Drive. O app também consulta o GitHub para atualizações."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Usuários de Mac que querem um arquivo, não um painel.** Um markdown por reunião.",
          "**Quem quer transcrição no aparelho** sem assinatura.",
          "**Usuários de Obsidian** que gostam de markdown simples com campos de tarefas."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Qualidade da transcrição.** Nenhuma reunião foi gravada para esta análise.",
          "**Números do autor.** Velocidade, CPU e memória não foram medidos.",
          "**Tráfego de rede.** Os fluxos vêm da política, não de observação.",
          "**Intel, Windows, Linux.** Os requisitos citam só Macs com Apple Silicon."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[Meetily](/pt/power-local-llm/meetily-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Freemium / MIT",
            "Principal diferença": "Transcrição ao vivo e separação de vozes"
          },
          {
            "App": "[Anarlog](/pt/power-local-llm/anarlog-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Freemium / MIT",
            "Principal diferença": "Notas em markdown, nível de nuvem pago"
          }
        ],
        "note": "Confira plataformas, preço e licença na página de cada projeto. Nenhum foi testado contra o OpenOats."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O OpenOats entra na chamada como bot?",
            "a": "Não. Ele grava o microfone e o áudio do sistema no Mac, sem participante extra."
          },
          {
            "q": "Funciona offline?",
            "a": "Gravação e transcrição rodam no Mac e devem funcionar com o modelo baixado; isso não foi testado. As notas exigem um mecanismo local. Atualizações e estatísticas usam a rede; estas podem ser desligadas."
          },
          {
            "q": "Identifica cada participante?",
            "a": "A separação documentada é de duas faixas, microfone e áudio do computador. Nomes para vários participantes remotos não são documentados."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O OpenOats serve a usuários de Mac que querem um gravador pequeno, sem conta, que termina num arquivo legível. Desligue as estatísticas se não quiser telemetria e peça consentimento antes de gravar. Se precisa de texto ao vivo ou de outro sistema, veja Meetily ou Anarlog."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do OpenOats](https://openoats.com/)",
          "[Política de privacidade](https://openoats.com/privacy)",
          "[README](https://github.com/yazinsai/OpenOats#readme)",
          "[Versão 2.6.0](https://github.com/yazinsai/OpenOats/releases/tag/v2.6.0)",
          "[Notas da 2.0](https://github.com/yazinsai/OpenOats/blob/main/docs/release-notes-2.0.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Meetily](/pt/power-local-llm/meetily-review) — assistente local de reuniões com transcrição ao vivo.",
          "[Anarlog](/pt/power-local-llm/anarlog-review) — app de código aberto para notas de reunião.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo de ferramentas de IA local."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "OpenOatsレビュー：まず利用統計の設定を確認",
    "seoTitle": "OpenOatsレビュー：まず利用統計の設定を確認",
    "intro": "OpenOatsはMITライセンスの無料のAppleシリコンMac向け会議録音アプリです。Startを押し、Stopを押すと、書き起こし入りのmarkdownファイルが1つできます。標準では書き起こしはMac上で行われます。早めに確認したい点があります。[プライバシーポリシー](https://openoats.com/privacy)によると、匿名の利用統計は停止するまでPostHogに送られます。本レビューは2026年12月25日に確認した公式サイト、ポリシー、リポジトリ、リリースノートに基づきます。PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "OpenOatsレビュー：MITの無料Mac会議録音アプリで、端末上で書き起こします。利用統計は初期状態で有効です。最初の会議の前に確認すべき点をまとめます。",
    "twitterDescription": "OpenOatsレビュー：Mac上で書き起こし、会議ごとにmarkdownを1つ作成。利用統計は停止するまで有効です。",
    "audience": "会議を録音し、何が端末に残り、何が初期状態で送られ、2.0で何が変わったかを知りたいMac利用者向けです。",
    "readTime": "4分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenOats レビュー",
    "targetKeywords": [
      "openoats レビュー",
      "openoats mac",
      "オープンソース 会議録音 mac",
      "ローカル 会議 文字起こし",
      "openoats プライバシー",
      "openoats ollama"
    ],
    "current_models_mentioned": [
      "Parakeet v3",
      "Whisper large-v3-turbo"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**OpenOatsは会議を録音してmarkdownファイルを書き出す、無料のオープンソースMacアプリです。** **音声は標準でMac上で書き起こされ、要約には自分で選ぶ言語モデル（ローカルかクラウド）が必要です。**",
    "quickAnswerTop": {
      "ja": {
        "question": "OpenOatsはローカルの会議録音アプリですか？",
        "answer": "録音と、標準では書き起こしもローカルです。要約は任意で、OllamaやLM Studio、MLX、llama.cppでも動きます。ただし匿名の利用統計は停止するまで送信されます。",
        "bullets": [
          "MITライセンスで無料、OpenOatsのアカウントは不要です。",
          "バージョン2.6.0は2026年12月13日に公開されました。",
          "macOS 14.2以降のAppleシリコンMacが必要です。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "すぐわかる回答",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "OpenOatsとは",
        "anchor": "what-is-openoats"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "確認できなかったこと",
        "anchor": "who-should-not-use"
      },
      {
        "label": "代替アプリ",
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
        "id": "tldr",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "OpenOatsは停止後にマイクとシステム音声を端末上で書き起こすMac向け会議録音アプリです。"
          },
          {
            "type": "plain-terms",
            "text": "録音後に文章のページを渡してくれる録音機のようなもので、要約はモデルを接続した場合だけです。"
          }
        ],
        "items": [
          "バージョン：2.6.0（2026年12月13日）。",
          "書き起こし：欧州25言語はParakeet v3、その他はWhisper large-v3-turbo。",
          "利用統計：初期状態で有効。設定のAdvancedで停止できます。",
          "2.0で1.xのライブ書き起こしと提案機能は削除されました。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "公式サイト、ポリシー、README、リリースノートに基づきます。PromptQuorumはインストールもテストもしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "OpenOatsをインストールする前に",
        "content": "**最初の会議の前に、利用統計と録音の同意について決めてください。**",
        "items": [
          "見落としやすい点：2.6.0で匿名の利用統計が初期状態で有効になりました（[リリースノート](https://github.com/yazinsai/OpenOats/releases/tag/v2.6.0)）。",
          "既知の制限：2.0でライブ書き起こし、提案、ナレッジベース、Webhookが削除されました（[2.0の説明](https://github.com/yazinsai/OpenOats/blob/main/docs/release-notes-2.0.md)）。",
          "注意：多くの地域で録音には同意が必要で、開発者は利用者の責任としています。",
          "代替：[Meetily](/ja/power-local-llm/meetily-review)と[Anarlog](/ja/power-local-llm/anarlog-review)はWindowsとLinuxでも動きます。",
          "このページで補う点：初期状態のデータの流れと2.0の変更をまとめました。"
        ],
        "note": "2026年12月25日に確認。データの扱いに関する開発者の説明は独立した検証をしていません。これは法的助言ではありません。お住まいの地域の録音に関するルールを確認してください。"
      },
      "overview": {
        "id": "what-is-openoats",
        "title": "OpenOatsとは",
        "content": [
          "**OpenOatsはマイクとMacの音声を「自分」と「相手」の2トラックで録音し、通話後に書き起こします。** 会話中は何も書き起こしません。",
          "[yazinsai/OpenOats](https://github.com/yazinsai/OpenOats)で公開開発されています。READMEはホスト型録音APIのRecall.aiをスポンサーとして挙げています。Zoom、Google Meet、Teamsなど音が出るものと使え、ボットは通話に参加しません。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**OpenOats.dmgは[リリース2.6.0](https://github.com/yazinsai/OpenOats/releases/tag/v2.6.0)かHomebrewで入手します。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "macOS",
            "入手方法": ".dmg、またはプロジェクトのHomebrew cask"
          },
          {
            "項目": "要件",
            "入手方法": "Appleシリコン、macOS 14.2以降"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHub](https://github.com/yazinsai/OpenOats)（MIT）"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[openoats.com](https://openoats.com/)"
          },
          {
            "項目": "1.xの利用者",
            "入手方法": "ライブ機能が必要なら1.xに留まる"
          }
        ],
        "note": "アプリは無料です。追加したクラウド事業者は利用料を請求する場合があります。"
      },
      "features": {
        "id": "key-features",
        "title": "機能",
        "content": [
          "**以下は[README](https://github.com/yazinsai/OpenOats#readme)に基づく機能です。**"
        ],
        "items": [
          "**StartとStop。** メニューバーのアイコンかショートカットで操作します。",
          "**markdown出力。** 上に要約、下にタイムスタンプ付きの書き起こし。",
          "**クラッシュ対策。** 音声は通話中にディスクへ書き込みます。",
          "**読み込みとコマンドライン。** 音声ファイルを投入するか同梱の`oats`を使います。",
          "**追加機能。** 初期状態でオフの別アプリで、画面キャプチャ、Claudeを使う通話アシスタント、プロンプターが使えます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**[プライバシーポリシー](https://openoats.com/privacy)によると、OpenOatsのサーバーもアカウントもなく、録音と文章は標準でMacに残ります。** 選んだクラウド事業者には音声や文章が直接送られます。キーはmacOSキーチェーンに保存されます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "利用統計はランダムなID、バージョン、言語と地域、録音の長さと言語で、内容は含みません。任意のGoogle連携（初期状態はオフ）は会議名のためにカレンダーを読み、ファイルをDriveに送れます。更新確認のためGitHubにも接続します。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**ダッシュボードではなくファイルが欲しいMac利用者。** 会議ごとにmarkdown1つ。",
          "**サブスクなしで端末上の書き起こし**をしたい方。",
          "**タスク欄付きの素のmarkdownを好むObsidian利用者。**"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかったこと",
        "items": [
          "**書き起こし品質。** 本レビューでは会議を録音していません。",
          "**開発者の数値。** 速度、CPU、メモリは測定していません。",
          "**通信内容。** データの流れはポリシーによるもので、観測ではありません。",
          "**Intel、Windows、Linux。** 要件はAppleシリコンMacのみです。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "代替アプリ",
        "columns": [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Meetily](/ja/power-local-llm/meetily-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格／ライセンス": "フリーミアム／MIT",
            "主な違い": "ライブ書き起こしと話者分離"
          },
          {
            "アプリ": "[Anarlog](/ja/power-local-llm/anarlog-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格／ライセンス": "フリーミアム／MIT",
            "主な違い": "markdownの議事録、有料クラウドあり"
          }
        ],
        "note": "対応OS・価格・ライセンスは各プロジェクトのページで確認してください。OpenOatsとの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "OpenOatsは通話にボットとして参加しますか？",
            "a": "いいえ。Mac上でマイクとシステム音声を録音するため、参加者は増えません。"
          },
          {
            "q": "オフラインで使えますか？",
            "a": "録音と書き起こしはMac上で動くため、モデル取得後は使えるはずですが、試していません。要約にはローカルの仕組みが必要です。更新と統計は通信を使い、統計は停止できます。"
          },
          {
            "q": "話者ごとの名前は付きますか？",
            "a": "文書化されているのはマイクとコンピュータ音声の2トラックです。複数の相手の名前分けは記載がありません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "OpenOatsは、アカウント不要の小さな録音アプリと読みやすいファイルを求めるMac利用者に向きます。テレメトリが不要なら統計を停止し、録音前に同意を得てください。ライブ表示や他のOSが必要ならMeetilyやAnarlogを検討してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[OpenOats公式サイト](https://openoats.com/)",
          "[プライバシーポリシー](https://openoats.com/privacy)",
          "[README](https://github.com/yazinsai/OpenOats#readme)",
          "[リリース2.6.0](https://github.com/yazinsai/OpenOats/releases/tag/v2.6.0)",
          "[2.0リリースノート](https://github.com/yazinsai/OpenOats/blob/main/docs/release-notes-2.0.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Meetily](/ja/power-local-llm/meetily-review) — ライブ書き起こし対応のローカル会議アシスタント。",
          "[Anarlog](/ja/power-local-llm/anarlog-review) — オープンソースの議事録アプリ。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールのカタログです。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "OpenOats 评测：先检查使用统计设置是否开启",
    "seoTitle": "OpenOats 评测：先检查使用统计设置是否开启",
    "intro": "OpenOats 是一款 MIT 许可的免费会议录音应用，面向 Apple 芯片 Mac：按 Start，再按 Stop，就得到一个带转写文字的 markdown 文件。默认在 Mac 上完成转写。有一点应尽早检查：按[隐私政策](https://openoats.com/privacy)，匿名使用统计会发送给 PostHog，直到你关闭。本文依据 2026 年 12 月 25 日读取的官网、政策、代码仓库和发布说明。PromptQuorum 未安装也未测试过 OpenOats。",
    "metaDescription": "OpenOats 评测：MIT 许可的免费 Mac 会议录音应用，在本机完成转写。使用统计默认开启。本文说明首次开会前应检查什么，以及 2.0 版本删去了哪些功能。",
    "twitterDescription": "OpenOats 评测：在 Mac 上转写，每场会议一个 markdown 文件，使用统计默认开启直到关闭。",
    "audience": "需要录会议，并想了解什么留在本机、默认发送什么、2.0 改了什么的 Mac 用户。",
    "readTime": "阅读约4分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenOats 评测",
    "targetKeywords": [
      "openoats 评测",
      "openoats mac",
      "开源会议录音 mac",
      "本地会议转写",
      "openoats 隐私",
      "openoats ollama"
    ],
    "current_models_mentioned": [
      "Parakeet v3",
      "Whisper large-v3-turbo"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**OpenOats 是免费开源的 Mac 应用，录制会议并写出一个 markdown 文件。** **默认在 Mac 上转写语音；生成纪要需要你选择的语言模型，本地或云端均可。**",
    "quickAnswerTop": {
      "zh": {
        "question": "OpenOats 是本地会议录音应用吗？",
        "answer": "录音是本地的，默认转写也是。纪要为可选功能，也可用 Ollama、LM Studio、MLX 或 llama.cpp。但匿名使用统计会一直发送，直到关闭。",
        "bullets": [
          "MIT 许可，免费，无需 OpenOats 账号。",
          "2.6.0 版发布于 2026 年 12 月 13 日。",
          "需要 Apple 芯片 Mac 和 macOS 14.2 或更高版本。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装前须知",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 OpenOats？",
        "anchor": "what-is-openoats"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "我们无法核实的内容",
        "anchor": "who-should-not-use"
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
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "OpenOats 是 Mac 会议录音应用，停止后在本机转写麦克风和系统声音。"
          },
          {
            "type": "plain-terms",
            "text": "像一台事后给你一页文字稿的录音机，只有接入模型时才给摘要。"
          }
        ],
        "items": [
          "版本：2.6.0（2026 年 12 月 13 日）。",
          "转写：25 种欧洲语言用 Parakeet v3，其他语言用 Whisper large-v3-turbo。",
          "使用统计：默认开启，可在设置的 Advanced 中关闭。",
          "2.0 删除了 1.x 的实时转写和实时建议。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据官网、隐私政策、README 和发布说明。PromptQuorum 未安装也未测试过 OpenOats。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 OpenOats 之前",
        "content": "**首次开会前，先决定使用统计和录音同意事宜。**",
        "items": [
          "容易忽略：2.6.0 增加了默认开启的匿名使用统计（[发布说明](https://github.com/yazinsai/OpenOats/releases/tag/v2.6.0)）。",
          "已知限制：2.0 移除了实时转写、实时建议、知识库和 webhook（[2.0 说明](https://github.com/yazinsai/OpenOats/blob/main/docs/release-notes-2.0.md)）。",
          "注意：很多地区录音需要同意，开发者称这由用户负责。",
          "替代方案：[Meetily](/zh/power-local-llm/meetily-review) 和 [Anarlog](/zh/power-local-llm/anarlog-review) 也支持 Windows 和 Linux。",
          "本页补充：把默认数据流向和 2.0 的变化放在一处。"
        ],
        "note": "读取于 2026 年 12 月 25 日。开发者关于数据处理的说法未经独立核实。本文不构成法律建议，请核实所在地的录音规定。"
      },
      "overview": {
        "id": "what-is-openoats",
        "title": "什么是 OpenOats？",
        "content": [
          "**OpenOats 把麦克风和 Mac 声音分成“你”和“对方”两条音轨，通话后转写。** 通话过程中不做转写。",
          "项目在 [yazinsai/OpenOats](https://github.com/yazinsai/OpenOats) 公开开发。README 将托管录音 API 服务 Recall.ai 列为赞助方。可配合 Zoom、Google Meet、Teams 或任何发声软件使用，没有机器人加入通话。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**在 [2.6.0 版本](https://github.com/yazinsai/OpenOats/releases/tag/v2.6.0)下载 OpenOats.dmg，或使用 Homebrew。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "macOS",
            "获取方式": ".dmg 或项目的 Homebrew cask"
          },
          {
            "项目": "系统要求",
            "获取方式": "Apple 芯片，macOS 14.2 及以上"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub](https://github.com/yazinsai/OpenOats)（MIT）"
          },
          {
            "项目": "官网",
            "获取方式": "[openoats.com](https://openoats.com/)"
          },
          {
            "项目": "1.x 用户",
            "获取方式": "需要实时功能就留在 1.x"
          }
        ],
        "note": "应用免费。你添加的云服务商可能收费。"
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": [
          "**功能依据 [README](https://github.com/yazinsai/OpenOats#readme)。**"
        ],
        "items": [
          "**开始与停止。** 菜单栏图标或快捷键。",
          "**markdown 输出。** 纪要在上，带时间戳的转写在下。",
          "**崩溃恢复。** 通话中音频持续写入磁盘。",
          "**导入与命令行。** 拖入音频文件，或用自带的 `oats` 工具。",
          "**附加功能。** 默认关闭的独立配套应用提供截图、基于 Claude 的通话助手和提词器。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**按[隐私政策](https://openoats.com/privacy)，没有 OpenOats 服务器或账号，录音和文字默认留在 Mac。** 所选云服务商会直接收到音频或文字。密钥保存在 macOS 钥匙串。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "使用统计包含随机 ID、版本、语言与地区、每次录音的时长和语言，不含内容。可选的 Google 连接默认关闭，会读取日历来命名会议，并可把文件上传到 Drive。应用还会连接 GitHub 检查更新。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**想要文件而不是仪表盘的 Mac 用户。** 每场会议一个 markdown。",
          "**想在本机转写且不订阅**的人。",
          "**喜欢带任务字段的纯 markdown 的 Obsidian 用户。**"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法核实的内容",
        "items": [
          "**转写质量。** 本评测没有录制任何会议。",
          "**开发者数字。** 速度、CPU 和内存数据未测量。",
          "**网络流量。** 数据流向来自政策，并非实际观测。",
          "**Intel、Windows、Linux。** 系统要求只列出 Apple 芯片 Mac。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "替代方案",
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Meetily](/zh/power-local-llm/meetily-review)",
            "平台": "Mac、Windows、Linux",
            "价格／许可证": "免费增值／MIT",
            "主要区别": "实时转写和说话人区分"
          },
          {
            "应用": "[Anarlog](/zh/power-local-llm/anarlog-review)",
            "平台": "Mac、Windows、Linux",
            "价格／许可证": "免费增值／MIT",
            "主要区别": "markdown 会议纪要，含付费云端档"
          }
        ],
        "note": "请在各项目页面核对平台、价格和许可证。未与 OpenOats 做过对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "OpenOats 会以机器人身份加入通话吗？",
            "a": "不会。它在 Mac 上录麦克风和系统声音，不会多出参会者。"
          },
          {
            "q": "可以离线使用吗？",
            "a": "录音和转写在 Mac 上运行，模型下载后应可离线，但未经测试；纪要需要本地引擎。更新和统计会联网，统计可关闭。"
          },
          {
            "q": "能区分每个说话人吗？",
            "a": "文档记载的是麦克风和电脑声音两条音轨。对多位远端说话人分别命名没有记载。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "OpenOats 适合想要无需账号、最终得到可读文件的小型录音应用的 Mac 用户。不想要遥测就关闭统计，录音前取得同意。需要实时文字或其他操作系统，可看 Meetily 或 Anarlog。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[OpenOats 官网](https://openoats.com/)",
          "[隐私政策](https://openoats.com/privacy)",
          "[README](https://github.com/yazinsai/OpenOats#readme)",
          "[2.6.0 版本](https://github.com/yazinsai/OpenOats/releases/tag/v2.6.0)",
          "[2.0 发布说明](https://github.com/yazinsai/OpenOats/blob/main/docs/release-notes-2.0.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Meetily](/zh/power-local-llm/meetily-review) — 带实时转写的本地会议助手。",
          "[Anarlog](/zh/power-local-llm/anarlog-review) — 开源会议纪要应用。",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具汇总。"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "مراجعة OpenOats: افحص إعداد إحصاءات الاستخدام أولًا",
    "seoTitle": "مراجعة OpenOats: افحص إعداد إحصاءات الاستخدام أولًا",
    "intro": "OpenOats مسجّل اجتماعات مجاني برخصة MIT لأجهزة Mac بمعالجات Apple: اضغط Start ثم Stop فتحصل على ملف markdown يضم النص المفرّغ. ويتم التفريغ على الجهاز افتراضيًا. وهناك أمر يستحق التحقق مبكرًا: وفق [سياسة الخصوصية](https://openoats.com/privacy) تُرسل إحصاءات استخدام مجهولة إلى PostHog إلى أن توقفها. تعتمد المراجعة على الموقع والسياسة والمستودع وملاحظات الإصدار كما قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum تطبيق OpenOats ولم تختبره.",
    "metaDescription": "مراجعة OpenOats: مسجّل اجتماعات مجاني برخصة MIT يفرّغ الصوت على الجهاز. إحصاءات الاستخدام مفعّلة افتراضيًا. ما ينبغي فحصه قبل أول اجتماع.",
    "twitterDescription": "مراجعة OpenOats: تفريغ على جهاز Mac وملف markdown لكل اجتماع، وإحصاءات استخدام مفعّلة إلى أن توقفها.",
    "audience": "مستخدمو Mac الذين يسجلون الاجتماعات ويريدون معرفة ما يبقى على الجهاز وما يُرسل افتراضيًا وما تغيّر في 2.0.",
    "readTime": "4 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة OpenOats",
    "targetKeywords": [
      "مراجعة openoats",
      "openoats على mac",
      "مسجّل اجتماعات مفتوح المصدر",
      "تفريغ الاجتماعات محليًا",
      "خصوصية openoats",
      "openoats ollama"
    ],
    "current_models_mentioned": [
      "Parakeet v3",
      "Whisper large-v3-turbo"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**OpenOats تطبيق Mac مجاني مفتوح المصدر يسجّل الاجتماع ويكتب ملف markdown.** **يُفرَّغ الكلام على الجهاز افتراضيًا، أما الملاحظات فتحتاج نموذجًا لغويًا تختاره، محليًا أو سحابيًا.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل OpenOats مسجّل اجتماعات محلي؟",
        "answer": "نعم في التسجيل، وافتراضيًا في التفريغ. الملاحظات اختيارية وتعمل أيضًا مع Ollama أو LM Studio أو MLX أو llama.cpp. لكنه يرسل إحصاءات مجهولة إلى أن توقفها.",
        "bullets": [
          "مجاني برخصة MIT دون حساب OpenOats.",
          "صدر الإصدار 2.6.0 في 13 ديسمبر 2026.",
          "يتطلب Mac بمعالج Apple ونظام macOS 14.2 أو أحدث."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل التثبيت",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو OpenOats؟",
        "anchor": "what-is-openoats"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "ما لم نتمكن من التحقق منه",
        "anchor": "who-should-not-use"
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
        "label": "قراءة ذات صلة",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "OpenOats مسجّل اجتماعات لـMac يفرّغ صوت الميكروفون والنظام على الجهاز بعد الإيقاف."
          },
          {
            "type": "plain-terms",
            "text": "كأنه جهاز تسجيل يسلّمك بعدها صفحة مكتوبة، مع ملخص فقط إن وصلت نموذجًا."
          }
        ],
        "items": [
          "الإصدار: 2.6.0 (13 ديسمبر 2026).",
          "التفريغ: Parakeet v3 لـ25 لغة أوروبية وWhisper large-v3-turbo للباقي.",
          "الإحصاءات: مفعّلة افتراضيًا وتوقف من الإعدادات ثم Advanced.",
          "أزال 2.0 التفريغ المباشر والاقتراحات التي كانت في 1.x."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى الموقع والسياسة وREADME وملاحظات الإصدار. لم تثبّت PromptQuorum تطبيق OpenOats ولم تختبره."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت OpenOats",
        "content": "**قرّر أمر الإحصاءات وموافقة التسجيل قبل أول اجتماع.**",
        "items": [
          "يسهل إغفاله: أضاف 2.6.0 إحصاءات استخدام مجهولة مفعّلة افتراضيًا ([ملاحظات الإصدار](https://github.com/yazinsai/OpenOats/releases/tag/v2.6.0)).",
          "قيد معروف: أزال 2.0 التفريغ المباشر والاقتراحات وقاعدة المعرفة وwebhooks ([ملاحظات 2.0](https://github.com/yazinsai/OpenOats/blob/main/docs/release-notes-2.0.md)).",
          "احذر: تشترط أماكن كثيرة الموافقة قبل التسجيل، ويقول المطوّر إن ذلك مسؤوليتك.",
          "البدائل: [Meetily](/ar/power-local-llm/meetily-review) و[Anarlog](/ar/power-local-llm/anarlog-review) يعملان أيضًا على Windows وLinux.",
          "ما تضيفه هذه الصفحة: تدفقات البيانات الافتراضية وتغييرات 2.0 في مكان واحد."
        ],
        "note": "قُرئ في 25 ديسمبر 2026. تصريحات المطوّر عن معالجة البيانات لم يُتحقق منها بشكل مستقل. هذا ليس استشارة قانونية؛ تحقق من قواعد التسجيل في بلدك."
      },
      "overview": {
        "id": "what-is-openoats",
        "title": "ما هو OpenOats؟",
        "content": [
          "**يسجّل OpenOats الميكروفون وصوت الجهاز في مسارين منفصلين، أنت والطرف الآخر، ويفرّغ بعد المكالمة.** لا يُفرَّغ شيء أثناء الحديث.",
          "يُطوَّر علنًا في [yazinsai/OpenOats](https://github.com/yazinsai/OpenOats). ويذكر README أن Recall.ai، وهي واجهة تسجيل مستضافة، راعية للمشروع. يعمل مع Zoom وGoogle Meet وTeams أو أي برنامج يصدر صوتًا دون روبوت في المكالمة."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**ملف OpenOats.dmg في [الإصدار 2.6.0](https://github.com/yazinsai/OpenOats/releases/tag/v2.6.0) أو عبر Homebrew.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "macOS",
            "طريقة الحصول عليه": "ملف ‎.dmg أو cask من Homebrew للمشروع"
          },
          {
            "الخيار": "المتطلبات",
            "طريقة الحصول عليه": "معالج Apple ونظام macOS 14.2 أو أحدث"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[GitHub](https://github.com/yazinsai/OpenOats) (MIT)"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول عليه": "[openoats.com](https://openoats.com/)"
          },
          {
            "الخيار": "مستخدمو 1.x",
            "طريقة الحصول عليه": "البقاء على 1.x لمن يحتاج الميزات المباشرة"
          }
        ],
        "note": "التطبيق مجاني، وقد يفرض مزوّد سحابي تضيفه رسومًا."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": [
          "**المزايا وفق [README](https://github.com/yazinsai/OpenOats#readme).**"
        ],
        "items": [
          "**بدء وإيقاف.** أيقونة شريط القوائم أو اختصار لوحة المفاتيح.",
          "**مخرجات markdown.** الملاحظات أعلى والنص الموقّت أسفلها.",
          "**استرجاع بعد الانهيار.** يُكتب الصوت على القرص أثناء المكالمة.",
          "**استيراد وسطر أوامر.** أفلت ملفًا صوتيًا أو استخدم أداة `oats`.",
          "**إضافات.** تطبيق مرافق منفصل معطّل افتراضيًا يضيف لقطات ومساعد مكالمات يعتمد Claude وملقّنًا."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**وفق [سياسة الخصوصية](https://openoats.com/privacy) لا توجد خوادم ولا حسابات لـOpenOats، وتبقى التسجيلات والنصوص على الجهاز افتراضيًا.** ويتلقى المزوّد السحابي الذي تختاره الصوت أو النص مباشرة. تُحفظ المفاتيح في سلسلة مفاتيح macOS."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تتضمن الإحصاءات معرّفًا عشوائيًا وإصدار التطبيق واللغة والمنطقة ومدة كل تسجيل ولغته دون محتوى. ويقرأ ربط Google الاختياري المعطّل افتراضيًا أحداث التقويم لتسمية الاجتماعات ويمكنه رفع الملفات إلى Drive. ويتصل التطبيق بـGitHub للتحقق من التحديثات."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مستخدمو Mac الذين يريدون ملفًا لا لوحة تحكم.** ملف markdown لكل اجتماع.",
          "**من يريد تفريغًا على الجهاز** دون اشتراك.",
          "**مستخدمو Obsidian** المحبّون لـmarkdown بحقول مهام."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**جودة التفريغ.** لم يُسجَّل أي اجتماع لهذه المراجعة.",
          "**أرقام المطوّر.** لم تُقس السرعة والمعالج والذاكرة.",
          "**حركة الشبكة.** التدفقات مأخوذة من السياسة لا من الرصد.",
          "**Intel وWindows وLinux.** المتطلبات تذكر أجهزة Apple فقط."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "البدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "أبرز فرق"
        ],
        "rows": [
          {
            "التطبيق": "[Meetily](/ar/power-local-llm/meetily-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني جزئيًا / MIT",
            "أبرز فرق": "تفريغ مباشر وتمييز المتحدثين"
          },
          {
            "التطبيق": "[Anarlog](/ar/power-local-llm/anarlog-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني جزئيًا / MIT",
            "أبرز فرق": "ملاحظات markdown وطبقة سحابية مدفوعة"
          }
        ],
        "note": "تحقق من المنصات والسعر والترخيص في صفحة كل مشروع. لم يُختبر أي منها مقابل OpenOats."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل ينضم OpenOats إلى المكالمة كروبوت؟",
            "a": "لا. يسجّل الميكروفون وصوت النظام على جهازك فلا يظهر مشارك إضافي."
          },
          {
            "q": "هل يعمل دون اتصال؟",
            "a": "التسجيل والتفريغ يعملان على الجهاز، فيُفترض أن يعملا بعد تنزيل النموذج، ولم يُختبر ذلك. وتحتاج الملاحظات إلى محرك محلي. تستخدم التحديثات والإحصاءات الشبكة ويمكن إيقاف الأخيرة."
          },
          {
            "q": "هل يميّز كل متحدث؟",
            "a": "الموثَّق هو مساران، الميكروفون وصوت الحاسوب. لا توجد توثيق لتسمية عدة متحدثين بعيدين."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب OpenOats مستخدمي Mac الذين يريدون مسجّلًا صغيرًا دون حساب ينتهي بملف مقروء. أوقف الإحصاءات إن لم ترغب في القياس عن بُعد، واحصل على الموافقة قبل التسجيل. وإن احتجت نصًا مباشرًا أو نظامًا آخر فانظر Meetily أو Anarlog."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع OpenOats](https://openoats.com/)",
          "[سياسة الخصوصية](https://openoats.com/privacy)",
          "[README](https://github.com/yazinsai/OpenOats#readme)",
          "[الإصدار 2.6.0](https://github.com/yazinsai/OpenOats/releases/tag/v2.6.0)",
          "[ملاحظات 2.0](https://github.com/yazinsai/OpenOats/blob/main/docs/release-notes-2.0.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءة ذات صلة",
        "items": [
          "[Meetily](/ar/power-local-llm/meetily-review) — مساعد اجتماعات محلي مع تفريغ مباشر.",
          "[Anarlog](/ar/power-local-llm/anarlog-review) — تطبيق مفتوح المصدر لملاحظات الاجتماعات.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — فهرس أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "OpenOats 리뷰: 사용 통계 설정부터 확인하세요",
    "seoTitle": "OpenOats 리뷰: 사용 통계 설정부터 확인하세요",
    "intro": "OpenOats는 MIT 라이선스의 무료 Apple 실리콘 Mac용 회의 녹음 앱입니다. Start를 누르고 Stop을 누르면 받아쓴 글이 담긴 markdown 파일 하나가 생깁니다. 기본적으로 변환은 Mac에서 이뤄집니다. 일찍 확인할 점이 있습니다. [개인정보 처리방침](https://openoats.com/privacy)에 따르면 익명 사용 통계가 끄기 전까지 PostHog로 전송됩니다. 이 리뷰는 2026년 12월 25일에 확인한 웹사이트, 처리방침, 저장소, 릴리스 노트를 바탕으로 합니다. PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "OpenOats 리뷰: 기기에서 변환하는 MIT 라이선스의 무료 Mac 회의 녹음 앱입니다. 사용 통계는 기본으로 켜져 있습니다. 첫 회의 전에 확인할 점을 정리합니다.",
    "twitterDescription": "OpenOats 리뷰: Mac에서 변환, 회의마다 markdown 파일 하나, 끄기 전까지 켜져 있는 사용 통계.",
    "audience": "회의를 녹음하며 무엇이 기기에 남고 무엇이 기본으로 전송되며 2.0에서 무엇이 바뀌었는지 알고 싶은 Mac 사용자를 위한 글입니다.",
    "readTime": "4분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenOats 리뷰",
    "targetKeywords": [
      "openoats 리뷰",
      "openoats mac",
      "오픈소스 회의 녹음 mac",
      "로컬 회의 받아쓰기",
      "openoats 개인정보",
      "openoats ollama"
    ],
    "current_models_mentioned": [
      "Parakeet v3",
      "Whisper large-v3-turbo"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**OpenOats는 회의를 녹음해 markdown 파일 하나를 써 주는 무료 오픈소스 Mac 앱입니다.** **음성은 기본으로 Mac에서 변환하며, 회의록에는 직접 고른 로컬 또는 클라우드 언어 모델이 필요합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "OpenOats는 로컬 회의 녹음 앱입니까?",
        "answer": "녹음은 로컬이고 기본 설정의 변환도 그렇습니다. 회의록은 선택이며 Ollama, LM Studio, MLX, llama.cpp로도 됩니다. 다만 익명 통계는 끄기 전까지 전송됩니다.",
        "bullets": [
          "MIT 라이선스로 무료이며 OpenOats 계정이 없습니다.",
          "2.6.0은 2026년 12월 13일에 공개됐습니다.",
          "macOS 14.2 이상의 Apple 실리콘 Mac이 필요합니다."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "OpenOats란?",
        "anchor": "what-is-openoats"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "확인하지 못한 사항",
        "anchor": "who-should-not-use"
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
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "OpenOats는 중지한 뒤 마이크와 시스템 소리를 기기에서 변환하는 Mac 회의 녹음 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "녹음이 끝나면 글로 된 한 장을 건네주는 녹음기이며, 모델을 연결할 때만 요약이 붙습니다."
          }
        ],
        "items": [
          "버전: 2.6.0(2026년 12월 13일).",
          "변환: 유럽 25개 언어는 Parakeet v3, 그 외는 Whisper large-v3-turbo.",
          "사용 통계: 기본으로 켜져 있으며 설정의 Advanced에서 끕니다.",
          "2.0에서 1.x의 실시간 자막과 제안 기능이 제거됐습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "웹사이트, 처리방침, README, 릴리스 노트를 바탕으로 합니다. PromptQuorum은 설치하거나 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "OpenOats 설치 전에 확인할 것",
        "content": "**첫 회의 전에 통계 설정과 녹음 동의를 정하십시오.**",
        "items": [
          "놓치기 쉬운 점: 2.6.0에서 기본으로 켜진 익명 사용 통계가 추가됐습니다([릴리스 노트](https://github.com/yazinsai/OpenOats/releases/tag/v2.6.0)).",
          "알려진 제한: 2.0은 실시간 자막, 제안, 지식 베이스, webhook을 제거했습니다([2.0 안내](https://github.com/yazinsai/OpenOats/blob/main/docs/release-notes-2.0.md)).",
          "주의: 많은 지역에서 녹음 전에 동의가 필요하며 개발자는 이를 사용자 책임이라고 밝힙니다.",
          "대안: [Meetily](/ko/power-local-llm/meetily-review)와 [Anarlog](/ko/power-local-llm/anarlog-review)는 Windows와 Linux에서도 작동합니다.",
          "이 페이지가 더하는 것: 기본 데이터 흐름과 2.0 변경점을 한곳에 모았습니다."
        ],
        "note": "2026년 12월 25일 확인. 데이터 처리에 관한 개발자 설명은 독립적으로 검증되지 않았습니다. 법률 자문이 아니므로 거주 지역의 녹음 규정을 확인하십시오."
      },
      "overview": {
        "id": "what-is-openoats",
        "title": "OpenOats란?",
        "content": [
          "**OpenOats는 마이크와 Mac 소리를 나와 상대의 두 트랙으로 녹음하고 통화 후에 변환합니다.** 대화 중에는 아무것도 변환하지 않습니다.",
          "[yazinsai/OpenOats](https://github.com/yazinsai/OpenOats)에서 공개 개발됩니다. README는 호스팅 녹음 API인 Recall.ai를 후원사로 밝힙니다. Zoom, Google Meet, Teams 등 소리가 나는 모든 것과 함께 쓰며 봇이 통화에 들어오지 않습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**[2.6.0 릴리스](https://github.com/yazinsai/OpenOats/releases/tag/v2.6.0)의 OpenOats.dmg 또는 Homebrew로 받습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "macOS",
            "받는 방법": ".dmg 또는 프로젝트의 Homebrew cask"
          },
          {
            "항목": "요구 사항",
            "받는 방법": "Apple 실리콘, macOS 14.2 이상"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GitHub](https://github.com/yazinsai/OpenOats) (MIT)"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[openoats.com](https://openoats.com/)"
          },
          {
            "항목": "1.x 사용자",
            "받는 방법": "실시간 기능이 필요하면 1.x 유지"
          }
        ],
        "note": "앱은 무료입니다. 추가한 클라우드 업체는 요금을 청구할 수 있습니다."
      },
      "features": {
        "id": "key-features",
        "title": "기능",
        "content": [
          "**[README](https://github.com/yazinsai/OpenOats#readme) 기준 기능입니다.**"
        ],
        "items": [
          "**시작과 중지.** 메뉴 막대 아이콘이나 단축키를 씁니다.",
          "**markdown 출력.** 위에 회의록, 아래에 타임스탬프 받아쓰기.",
          "**충돌 복구.** 통화 중 오디오를 디스크에 씁니다.",
          "**가져오기와 명령줄.** 음성 파일을 끌어 놓거나 `oats` 도구를 씁니다.",
          "**추가 기능.** 기본으로 꺼진 별도 앱이 화면 캡처, Claude 기반 통화 도우미, 프롬프터를 제공합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**[개인정보 처리방침](https://openoats.com/privacy)에 따르면 OpenOats 서버와 계정이 없고 녹음과 글은 기본으로 Mac에 남습니다.** 선택한 클라우드 업체는 음성이나 글을 직접 받습니다. 키는 macOS 키체인에 저장됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "통계에는 임의 ID, 버전, 언어와 지역, 녹음 길이와 언어가 담기며 내용은 없습니다. 선택 기능인 Google 연결은 기본으로 꺼져 있고 회의 이름을 정하려 일정을 읽으며 파일을 Drive에 올릴 수 있습니다. 업데이트 확인을 위해 GitHub에도 접속합니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**대시보드 대신 파일이 필요한 Mac 사용자.** 회의당 markdown 하나.",
          "**구독 없이 기기 내 변환**을 원하는 분.",
          "**작업 필드가 있는 순수 markdown을 좋아하는 Obsidian 사용자.**"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 사항",
        "items": [
          "**변환 품질.** 이 리뷰를 위해 회의를 녹음하지 않았습니다.",
          "**개발자 수치.** 속도, CPU, 메모리는 측정하지 않았습니다.",
          "**네트워크 트래픽.** 데이터 흐름은 처리방침 기준이며 관찰한 것이 아닙니다.",
          "**Intel, Windows, Linux.** 요구 사항에는 Apple 실리콘 Mac만 있습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Meetily](/ko/power-local-llm/meetily-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "프리미엄 요금제 / MIT",
            "주요 차이": "실시간 자막과 화자 분리"
          },
          {
            "앱": "[Anarlog](/ko/power-local-llm/anarlog-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "프리미엄 요금제 / MIT",
            "주요 차이": "markdown 회의록, 유료 클라우드 단계"
          }
        ],
        "note": "플랫폼, 가격, 라이선스는 각 프로젝트 페이지에서 확인하십시오. OpenOats와 비교 테스트한 앱은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "OpenOats가 봇으로 통화에 참여합니까?",
            "a": "아니요. Mac에서 마이크와 시스템 소리를 녹음하므로 참가자가 늘지 않습니다."
          },
          {
            "q": "오프라인에서도 됩니까?",
            "a": "녹음과 변환은 Mac에서 실행되므로 모델을 받은 뒤에는 될 것으로 보이지만 시험하지 않았습니다. 회의록에는 로컬 엔진이 필요합니다. 업데이트와 통계는 네트워크를 쓰며 통계는 끌 수 있습니다."
          },
          {
            "q": "화자별 이름이 붙습니까?",
            "a": "문서에는 마이크와 컴퓨터 소리의 두 트랙만 나옵니다. 여러 원격 화자의 이름 구분은 기재돼 있지 않습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "OpenOats는 계정 없이 읽기 좋은 파일을 남기는 작은 녹음 앱을 원하는 Mac 사용자에게 맞습니다. 원격 측정을 원치 않으면 통계를 끄고, 녹음 전에 동의를 받으십시오. 실시간 글이나 다른 운영체제가 필요하면 Meetily나 Anarlog를 살펴보십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[OpenOats 웹사이트](https://openoats.com/)",
          "[개인정보 처리방침](https://openoats.com/privacy)",
          "[README](https://github.com/yazinsai/OpenOats#readme)",
          "[2.6.0 릴리스](https://github.com/yazinsai/OpenOats/releases/tag/v2.6.0)",
          "[2.0 릴리스 노트](https://github.com/yazinsai/OpenOats/blob/main/docs/release-notes-2.0.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Meetily](/ko/power-local-llm/meetily-review) — 실시간 자막을 지원하는 로컬 회의 도우미.",
          "[Anarlog](/ko/power-local-llm/anarlog-review) — 오픈소스 회의록 앱.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 목록입니다."
        ]
      }
    }
  },
}
