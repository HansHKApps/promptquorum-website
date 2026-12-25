// OpenCreator Review
// Slug: opencreator-review
// Sources read 2026-12-25 (no hands-on testing): see docs/name-search-facts/opencreator.md
// No pictures (owner rule 2026-12-25). No amounts of money are stated, so no currency localisation applies.

import { authorRef } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://github.com/krillinai/OpenCreator",
    "nugget": {
      "angle": "Usage Data Is On by Default",
      "fact": "The desktop source code sets telemetryEnabled to true by default, and official builds send usage data to a developer server unless it is switched off.",
      "sourceUrl": "https://github.com/krillinai/OpenCreator/blob/master/apps/desktop/src/main/settings-store.ts",
      "readDate": "2026-12-25"
    },
    "title": "OpenCreator Review: Usage Data Sharing Is On by Default",
    "seoTitle": "OpenCreator Review: Usage Data Sharing Is On by Default",
    "intro": "OpenCreator, formerly KrillinAI, is an Apache-2.0 desktop studio for video translation, subtitles, dubbing, downloads and generation. This review is based on the [README](https://github.com/krillinai/OpenCreator), source code and release pages, checked on 25 December 2026; PromptQuorum has not installed or tested it.",
    "metaDescription": "OpenCreator translates, subtitles and dubs video in a desktop app. Its source code turns usage reporting on by default, so check Settings before use.",
    "twitterDescription": "OpenCreator review: open-source video translation and creator studio. Usage reporting is on by default in the source code.",
    "audience": "Video creators who translate, subtitle and dub clips on macOS or Windows and want to know what the app reports and which cloud models it calls.",
    "readTime": "7 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "opencreator video translation",
    "targetKeywords": [
      "opencreator video translation",
      "opencreator review",
      "krillinai opencreator",
      "opencreator telemetry",
      "open source video dubbing app"
    ],
    "current_models_mentioned": [
      "Whisper",
      "FunASR"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenCreator is a local-first creator app from the KrillinAI project that handles video translation, subtitles, dubbing and AI generation.** **Its desktop source code enables usage reporting by default, which you can switch off in Settings.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can OpenCreator work with local models?",
        "answer": "Partly. The README lists local transcription engines and OpenAI-compatible providers, while video and image generation rely on cloud models.",
        "bullets": [
          "Version 3.3.9, released 25 December 2026.",
          "Apache 2.0 licence.",
          "Desktop installers for macOS and Windows x64.",
          "Free app with your own keys; paid plans and credits exist."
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
        "label": "Before You Install OpenCreator",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is OpenCreator?",
        "anchor": "what-is-opencreator"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features Stated by the Sources",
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
        "label": "Limits and Open Questions",
        "anchor": "limits"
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
            "text": "OpenCreator is a desktop workspace that turns a video into translated subtitles or dubbing, with extra tools for downloading and generating media."
          },
          {
            "type": "plain-terms",
            "text": "You give it a video or a link, pick languages and voices, edit the subtitles and export the result."
          }
        ],
        "items": [
          "Maintenance: version 3.3.9 and the latest commits are dated 25 December 2026, so no stale-project warning applies.",
          "Translation: 123 source languages and 124 target options per the README, with coverage depending on the model.",
          "Transcription: Whisper or FunASR, with local engines where available.",
          "Extras: video downloader, text to speech, video and image generation, Skills and MCP."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Local-first storage does not mean offline: the content a request needs goes to the chosen provider."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install OpenCreator",
        "content": "**Check the data setting and pick your providers before processing private footage.**",
        "items": [
          "What the README privacy bullet does not mention: the [default settings](https://github.com/krillinai/OpenCreator/blob/master/apps/desktop/src/main/settings-store.ts) set usage reporting on, and official builds send data to a developer server until you turn off \"Send data to help us improve\".",
          "Extra cost or risk: official cloud models use trial credits, then paid plans; your own API keys are billed by their providers. The README also names paid sponsors, including a video API and a proxy service.",
          "Known limit: [an open user report](https://github.com/krillinai/OpenCreator/issues/381) describes a startup hang on Windows x64 in versions 3.3.3 and 3.3.4; we found no confirmation of a fix.",
          "Alternatives: [VideoLingo](/power-local-llm/videolingo-review) or [SmartSub](/power-local-llm/smartsub-review) if you only need subtitles and dubbing.",
          "What this page adds: the default data setting, the two sign-in modes and local options in one place."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not tested OpenCreator."
      },
      "overview": {
        "id": "what-is-opencreator",
        "title": "What Is OpenCreator?",
        "content": [
          "**OpenCreator is an open-source AI creator studio built on the Codex CLI agent.** Visual workspaces and a chat agent act on the same project.",
          "It can analyse and download videos from ten platforms, transcribe, translate and edit subtitles, dub, clip and generate video or images."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**The desktop app is free to download; you choose between sign-in mode and local mode.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "macOS (Apple Silicon or Intel)",
            "How to get it": "[OpenCreator 3.3.9](https://github.com/krillinai/OpenCreator/releases/tag/v3.3.9) (`.dmg`)"
          },
          {
            "Option": "Windows x64",
            "How to get it": "[OpenCreator 3.3.9](https://github.com/krillinai/OpenCreator/releases/tag/v3.3.9) (`.exe`)"
          },
          {
            "Option": "From source",
            "How to get it": "Node.js 22+, pnpm 9.15.0, Codex CLI"
          },
          {
            "Option": "Plans and credits",
            "How to get it": "[open-creator.ai](https://www.open-creator.ai/pricing)"
          },
          {
            "Option": "Website",
            "How to get it": "[open-creator.ai](https://www.open-creator.ai)"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub](https://github.com/krillinai/OpenCreator)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "None found on the website or in the repository"
          }
        ],
        "note": "Sign-in mode offers 100 free trial credits; local mode uses a ChatGPT sign-in, a Codex API key or an OpenAI-compatible provider."
      },
      "features": {
        "id": "key-features",
        "title": "Features Stated by the Sources",
        "content": [
          "**Features as stated by the project; none was tested.**"
        ],
        "items": [
          "**Video translation.** Bilingual subtitles, a waveform subtitle editor, AI dubbing and 9:16 export.",
          "**Local transcription.** faster-whisper, WhisperKit, whisper.cpp or a FunASR server you run, where available.",
          "**Voices.** Text to speech, including Edge TTS without a key.",
          "**Extensibility.** Skills and Codex-native MCP; interface in 43 languages."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Projects and media stay on your computer by default, but usage data and provider requests leave it.** The [telemetry code](https://github.com/krillinai/OpenCreator/blob/master/apps/desktop/src/main/telemetry.ts) sends an install id, launch count, active minutes, app version and operating system, plus task events that can include an account id.",
          "Switch it off in Settings under \"Send data to help us improve\". Cloud transcription, translation and generation send the needed content to the provider you use."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum found no privacy policy and has not inspected network traffic."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Creators** who localise videos and want subtitle editing with dubbing.",
          "**Users of Codex or OpenAI-compatible APIs** who want a visual front end.",
          "**Privacy-aware users** only after switching reporting off and choosing local transcription."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limits and Open Questions",
        "items": [
          "**Rights.** Downloading and reusing videos depends on the platform terms and copyright; that is your responsibility.",
          "**Linux.** No desktop installer is listed; the CLI and server binaries include Linux.",
          "**Cloud reliance.** Generation features call hosted models.",
          "**Policies.** No privacy policy or terms page was found."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "License",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[VideoLingo](/power-local-llm/videolingo-review)",
            "Platforms": "Windows / macOS / Linux",
            "License": "Apache-2.0",
            "Key difference": "Video translation with bilingual subtitles, optional dubbing and local speech recognition"
          },
          {
            "App": "[pyVideoTrans](/power-local-llm/pyvideotrans-review)",
            "Platforms": "Windows / macOS / Linux",
            "License": "GPL-3.0",
            "Key difference": "A dubbing pipeline with local or cloud engines"
          },
          {
            "App": "[SmartSub](/power-local-llm/smartsub-review)",
            "Platforms": "Windows / macOS / Linux",
            "License": "MIT",
            "Key difference": "Desktop subtitles, translation and dubbing with local Whisper-family transcription"
          }
        ],
        "note": "Check each project's page for current details; none was compared by test."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is OpenCreator free?",
            "a": "The source code is Apache 2.0 and the app works with your own keys. Official cloud models cost credits after the trial."
          },
          {
            "q": "Is it the same as KrillinAI?",
            "a": "The project was formerly called KrillinAI, and the KrillinAI command-line and server builds are still released."
          },
          {
            "q": "Can I turn usage reporting off?",
            "a": "Yes. The setting \"Send data to help us improve\" is in Settings."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "OpenCreator is worth a look if you want translation, subtitles and dubbing in one desktop app and are comfortable choosing providers. Turn off the data setting if you prefer not to report, use local transcription for sensitive footage and check the rights to anything you download."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[OpenCreator README](https://github.com/krillinai/OpenCreator#readme) — features, modes, downloader, sponsors and privacy bullet",
          "[settings-store.ts](https://github.com/krillinai/OpenCreator/blob/master/apps/desktop/src/main/settings-store.ts) — default settings",
          "[telemetry.ts](https://github.com/krillinai/OpenCreator/blob/master/apps/desktop/src/main/telemetry.ts) — what usage reporting sends",
          "[Release v3.3.9](https://github.com/krillinai/OpenCreator/releases/tag/v3.3.9) — version, date and installers",
          "[Pricing page](https://www.open-creator.ai/pricing) — plans and credits",
          "[Issue 381](https://github.com/krillinai/OpenCreator/issues/381) — the Windows startup report"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[VideoLingo](/power-local-llm/videolingo-review) — Video translation with bilingual subtitles, optional dubbing and local speech recognition.",
          "[pyVideoTrans](/power-local-llm/pyvideotrans-review) — A dubbing pipeline with local or cloud engines.",
          "[SmartSub](/power-local-llm/smartsub-review) — Desktop subtitles, translation and dubbing with local Whisper-family transcription.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "OpenCreator Review: Usage Data Sharing Is On by Default",
      "description": "OpenCreator translates, subtitles and dubs video in a desktop app. Its source code turns usage reporting on by default, so check Settings before use.",
      "url": "https://www.promptquorum.com/power-local-llm/opencreator-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "about": [
        {
          "@type": "Thing",
          "name": "OpenCreator"
        },
        {
          "@type": "Thing",
          "name": "Video translation and creator studio"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/opencreator-review"
      },
      "author": authorRef()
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
          "name": "OpenCreator Review",
          "item": "https://www.promptquorum.com/power-local-llm/opencreator-review"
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
    "title": "OpenCreator Review: Nutzungsmeldung ist voreingestellt",
    "seoTitle": "OpenCreator Review: Nutzungsmeldung ist voreingestellt",
    "intro": "OpenCreator, früher KrillinAI, ist ein Desktop-Studio unter Apache 2.0 für Videoübersetzung, Untertitel, Synchronisation, Downloads und Generierung. Diese Review stützt sich auf die [README](https://github.com/krillinai/OpenCreator/blob/master/docs/de/README.md), den Quellcode und die Versionsseiten, geprüft am 25. Dezember 2026. PromptQuorum hat die App weder installiert noch getestet.",
    "metaDescription": "OpenCreator übersetzt, untertitelt und synchronisiert Videos am Desktop. Laut Quellcode ist die Nutzungsmeldung voreingestellt; prüfen Sie die Option.",
    "twitterDescription": "OpenCreator Review: Open-Source-Studio für Videoübersetzung. Die Nutzungsmeldung ist laut Quellcode standardmäßig aktiv.",
    "audience": "Für Videomacher, die auf macOS oder Windows übersetzen, untertiteln und synchronisieren und wissen wollen, was die App meldet und welche Cloud-Modelle sie aufruft.",
    "readTime": "7 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "opencreator videoübersetzung",
    "targetKeywords": [
      "opencreator videoübersetzung",
      "opencreator review",
      "krillinai opencreator",
      "opencreator telemetrie",
      "open source video synchronisation"
    ],
    "current_models_mentioned": [
      "Whisper",
      "FunASR"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenCreator ist eine lokal ausgerichtete Kreativ-App des KrillinAI-Projekts für Videoübersetzung, Untertitel, Synchronisation und KI-Generierung.** **Der Desktop-Quellcode aktiviert die Nutzungsmeldung standardmäßig; in den Einstellungen lässt sie sich abschalten.**",
    "quickAnswerTop": {
      "de": {
        "question": "Arbeitet OpenCreator mit lokalen Modellen?",
        "answer": "Teilweise. Die README nennt lokale Transkriptions-Engines und OpenAI-kompatible Anbieter, während Video- und Bildgenerierung Cloud-Modelle nutzen.",
        "bullets": [
          "Version 3.3.9, erschienen am 25. Dezember 2026.",
          "Apache-2.0-Lizenz.",
          "Desktop-Installer für macOS und Windows x64.",
          "Die App ist mit eigenen Schlüsseln kostenlos; es gibt Tarife und Guthaben."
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
        "label": "Vor der Installation von OpenCreator",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist OpenCreator?",
        "anchor": "what-is-opencreator"
      },
      {
        "label": "Bezug und Installation",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen laut den Quellen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen geeignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Grenzen und offene Fragen",
        "anchor": "limits"
      },
      {
        "label": "Konkurrenz und Alternativen",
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
            "text": "OpenCreator ist eine Desktop-Arbeitsumgebung, die aus einem Video übersetzte Untertitel oder eine Synchronfassung macht und Werkzeuge zum Laden und Erzeugen von Medien bietet."
          },
          {
            "type": "plain-terms",
            "text": "Sie geben ein Video oder einen Link an, wählen Sprachen und Stimmen, bearbeiten die Untertitel und exportieren das Ergebnis."
          }
        ],
        "items": [
          "Pflege: Version 3.3.9 und die letzten Commits stammen vom 25. Dezember 2026; eine Inaktivitätswarnung ist nicht nötig.",
          "Übersetzung: laut README 123 Ausgangssprachen und 124 Zieloptionen, die Abdeckung hängt vom Modell ab.",
          "Transkription: Whisper oder FunASR, lokale Engines soweit verfügbar.",
          "Extras: Video-Downloader, Sprachausgabe, Video- und Bildgenerierung, Skills und MCP."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Lokale Speicherung heißt nicht offline: Was eine Anfrage braucht, geht an den gewählten Anbieter."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von OpenCreator",
        "content": "**Prüfen Sie die Dateneinstellung und wählen Sie Anbieter, bevor Sie private Aufnahmen verarbeiten.**",
        "items": [
          "Was der Datenschutz-Punkt der README nicht erwähnt: Die [Standardeinstellungen](https://github.com/krillinai/OpenCreator/blob/master/apps/desktop/src/main/settings-store.ts) aktivieren die Nutzungsmeldung, und offizielle Builds senden Daten an einen Entwicklerserver, bis Sie „Send data to help us improve“ abschalten.",
          "Zusatzkosten oder Risiko: Offizielle Cloud-Modelle nutzen Testguthaben, danach kostenpflichtige Tarife; eigene API-Schlüssel rechnen deren Anbieter ab. Die README nennt zudem bezahlte Sponsoren, darunter eine Video-API und einen Proxy-Dienst.",
          "Bekannte Grenze: [Eine offene Nutzermeldung](https://github.com/krillinai/OpenCreator/issues/381) beschreibt ein Hängen beim Start unter Windows x64 in 3.3.3 und 3.3.4; eine Bestätigung der Behebung haben wir nicht gefunden.",
          "Alternativen: [VideoLingo](/de/power-local-llm/videolingo-review) oder [SmartSub](/de/power-local-llm/smartsub-review), wenn Sie nur Untertitel und Synchronisation brauchen.",
          "Was diese Seite ergänzt: die Voreinstellung zu Daten, die beiden Anmeldemodi und lokale Optionen an einem Ort."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat OpenCreator nicht getestet."
      },
      "overview": {
        "id": "what-is-opencreator",
        "title": "Was ist OpenCreator?",
        "content": [
          "**OpenCreator ist ein Open-Source-KI-Studio, das auf dem Agenten Codex CLI aufbaut.** Visuelle Arbeitsbereiche und ein Chat-Agent arbeiten am selben Projekt.",
          "Es analysiert und lädt Videos von zehn Plattformen, transkribiert, übersetzt und bearbeitet Untertitel, synchronisiert, schneidet Clips und erzeugt Videos oder Bilder."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug und Installation",
        "content": [
          "**Die Desktop-App ist kostenlos ladbar; Sie wählen zwischen Anmelde- und lokalem Modus.**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "macOS (Apple Silicon oder Intel)",
            "So bekommen Sie es": "[OpenCreator 3.3.9](https://github.com/krillinai/OpenCreator/releases/tag/v3.3.9) (`.dmg`)"
          },
          {
            "Option": "Windows x64",
            "So bekommen Sie es": "[OpenCreator 3.3.9](https://github.com/krillinai/OpenCreator/releases/tag/v3.3.9) (`.exe`)"
          },
          {
            "Option": "Aus dem Quellcode",
            "So bekommen Sie es": "Node.js 22+, pnpm 9.15.0, Codex CLI"
          },
          {
            "Option": "Tarife und Guthaben",
            "So bekommen Sie es": "[open-creator.ai](https://www.open-creator.ai/pricing)"
          },
          {
            "Option": "Website",
            "So bekommen Sie es": "[open-creator.ai](https://www.open-creator.ai)"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[GitHub](https://github.com/krillinai/OpenCreator/blob/master/docs/de/README.md)"
          },
          {
            "Option": "Datenschutzerklärung",
            "So bekommen Sie es": "Weder auf der Website noch im Repository gefunden"
          }
        ],
        "note": "Der Anmeldemodus bietet 100 kostenlose Testguthaben; der lokale Modus nutzt eine ChatGPT-Anmeldung, einen Codex-API-Schlüssel oder einen OpenAI-kompatiblen Anbieter."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut den Quellen",
        "content": [
          "**Funktionen laut Projekt; keine wurde getestet.**"
        ],
        "items": [
          "**Videoübersetzung.** Zweisprachige Untertitel, ein Wellenform-Editor, KI-Synchronisation und 9:16-Export.",
          "**Lokale Transkription.** faster-whisper, WhisperKit, whisper.cpp oder ein selbst betriebener FunASR-Server, soweit verfügbar.",
          "**Stimmen.** Sprachausgabe, darunter Edge TTS ohne Schlüssel.",
          "**Erweiterbarkeit.** Skills und Codex-eigenes MCP; Oberfläche in 43 Sprachen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Projekte und Medien bleiben standardmäßig auf Ihrem Rechner, Nutzungsdaten und Anfragen an Anbieter verlassen ihn.** Der [Telemetrie-Code](https://github.com/krillinai/OpenCreator/blob/master/apps/desktop/src/main/telemetry.ts) sendet eine Installations-ID, Startanzahl, aktive Minuten, App-Version und Betriebssystem sowie Aufgabenereignisse, die eine Konto-ID enthalten können.",
          "Abschalten können Sie dies in den Einstellungen unter „Send data to help us improve“. Cloud-Transkription, -Übersetzung und -Generierung schicken die nötigen Inhalte an Ihren Anbieter."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat keine Datenschutzerklärung gefunden und den Netzwerkverkehr nicht untersucht."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Creator**, die Videos lokalisieren und Untertitelbearbeitung mit Synchronisation wollen.",
          "**Nutzer von Codex oder OpenAI-kompatiblen APIs**, die eine visuelle Oberfläche wünschen.",
          "**Datenschutzbewusste** erst nach Abschalten der Meldung und mit lokaler Transkription."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Grenzen und offene Fragen",
        "items": [
          "**Rechte.** Herunterladen und Weiterverwenden hängt von Plattformbedingungen und Urheberrecht ab; das verantworten Sie.",
          "**Linux.** Ein Desktop-Installer ist nicht aufgeführt; CLI- und Server-Binärdateien gibt es auch für Linux.",
          "**Cloud-Abhängigkeit.** Die Generierung nutzt gehostete Modelle.",
          "**Richtlinien.** Weder Datenschutzerklärung noch Nutzungsbedingungen wurden gefunden."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Konkurrenz und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[VideoLingo](/de/power-local-llm/videolingo-review)",
            "Plattformen": "Windows / macOS / Linux",
            "Lizenz": "Apache-2.0",
            "Wichtigster Unterschied": "Videoübersetzung mit zweisprachigen Untertiteln, optionaler Synchronisation und lokaler Spracherkennung"
          },
          {
            "App": "[pyVideoTrans](/de/power-local-llm/pyvideotrans-review)",
            "Plattformen": "Windows / macOS / Linux",
            "Lizenz": "GPL-3.0",
            "Wichtigster Unterschied": "Eine Synchronisations-Pipeline mit lokalen oder Cloud-Engines"
          },
          {
            "App": "[SmartSub](/de/power-local-llm/smartsub-review)",
            "Plattformen": "Windows / macOS / Linux",
            "Lizenz": "MIT",
            "Wichtigster Unterschied": "Desktop-Untertitel, Übersetzung und Synchronisation mit lokaler Whisper-Transkription"
          }
        ],
        "note": "Aktuelle Angaben stehen auf den Seiten der Projekte; verglichen wurde nicht per Test."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist OpenCreator kostenlos?",
            "a": "Der Quellcode steht unter Apache 2.0, die App läuft mit eigenen Schlüsseln. Offizielle Cloud-Modelle kosten nach dem Test Guthaben."
          },
          {
            "q": "Ist es dasselbe wie KrillinAI?",
            "a": "Das Projekt hieß früher KrillinAI; die KrillinAI-Builds für Kommandozeile und Server erscheinen weiterhin."
          },
          {
            "q": "Kann ich die Nutzungsmeldung abschalten?",
            "a": "Ja. Die Option „Send data to help us improve“ liegt in den Einstellungen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "OpenCreator lohnt einen Blick, wenn Sie Übersetzung, Untertitel und Synchronisation in einer Desktop-App wollen und Anbieter selbst wählen. Schalten Sie die Datenoption ab, wenn Sie nichts melden möchten, transkribieren Sie heikles Material lokal und prüfen Sie die Rechte an Downloads."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[OpenCreator README](https://github.com/krillinai/OpenCreator#readme) — Funktionen, Modi, Downloader, Sponsoren und Datenschutz-Punkt",
          "[settings-store.ts](https://github.com/krillinai/OpenCreator/blob/master/apps/desktop/src/main/settings-store.ts) — Standardeinstellungen",
          "[telemetry.ts](https://github.com/krillinai/OpenCreator/blob/master/apps/desktop/src/main/telemetry.ts) — was die Nutzungsmeldung sendet",
          "[Release v3.3.9](https://github.com/krillinai/OpenCreator/releases/tag/v3.3.9) — Version, Datum und Installer",
          "[Pricing page](https://www.open-creator.ai/pricing) — Tarife und Guthaben",
          "[Issue 381](https://github.com/krillinai/OpenCreator/issues/381) — die Windows-Startmeldung"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[VideoLingo](/de/power-local-llm/videolingo-review) — Videoübersetzung mit zweisprachigen Untertiteln, optionaler Synchronisation und lokaler Spracherkennung.",
          "[pyVideoTrans](/de/power-local-llm/pyvideotrans-review) — Eine Synchronisations-Pipeline mit lokalen oder Cloud-Engines.",
          "[SmartSub](/de/power-local-llm/smartsub-review) — Desktop-Untertitel, Übersetzung und Synchronisation mit lokaler Whisper-Transkription.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der komplette Katalog lokaler KI-Werkzeuge."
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
    "title": "OpenCreator : l'envoi de données est activé d'office",
    "seoTitle": "OpenCreator : l'envoi de données est activé d'office",
    "intro": "OpenCreator, ex-KrillinAI, est un studio de bureau sous licence Apache 2.0 pour la traduction vidéo, les sous-titres, le doublage, le téléchargement et la génération. Cet avis s'appuie sur le [README](https://github.com/krillinai/OpenCreator/blob/master/docs/fr/README.md), le code source et les pages de version, consultés le 25 décembre 2026. PromptQuorum ne l'a ni installée ni testée.",
    "metaDescription": "OpenCreator traduit, sous-titre et double des vidéos sur ordinateur. Selon le code source, l'envoi de données d'usage est activé d'office : vérifiez.",
    "twitterDescription": "Avis sur OpenCreator : studio open source de traduction vidéo. L'envoi de données d'usage est activé par défaut dans le code.",
    "audience": "Pour les vidéastes qui traduisent, sous-titrent et doublent sur macOS ou Windows et veulent savoir ce que l'application transmet et quels modèles cloud elle appelle.",
    "readTime": "7 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "opencreator traduction vidéo",
    "targetKeywords": [
      "opencreator traduction vidéo",
      "opencreator avis",
      "krillinai opencreator",
      "opencreator télémétrie",
      "application open source de doublage"
    ],
    "current_models_mentioned": [
      "Whisper",
      "FunASR"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenCreator est une application créative à priorité locale, issue du projet KrillinAI, pour la traduction vidéo, les sous-titres, le doublage et la génération par IA.** **Son code de bureau active l'envoi de données d'usage par défaut ; il se désactive dans les réglages.**",
    "quickAnswerTop": {
      "fr": {
        "question": "OpenCreator fonctionne-t-il avec des modèles locaux ?",
        "answer": "En partie. Le README cite des moteurs de transcription locaux et des fournisseurs compatibles OpenAI, tandis que la génération de vidéo et d'image utilise des modèles cloud.",
        "bullets": [
          "Version 3.3.9, publiée le 25 décembre 2026.",
          "Licence Apache 2.0.",
          "Installateurs pour macOS et Windows x64.",
          "Application gratuite avec vos clés ; offres et crédits payants."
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
        "label": "Avant d'installer OpenCreator",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu'est-ce que OpenCreator ?",
        "anchor": "what-is-opencreator"
      },
      {
        "label": "Où le trouver",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions annoncées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Pour qui",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites et questions ouvertes",
        "anchor": "limits"
      },
      {
        "label": "Concurrents et alternatives",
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
            "text": "OpenCreator est un espace de travail de bureau qui transforme une vidéo en sous-titres traduits ou en doublage, avec des outils de téléchargement et de génération."
          },
          {
            "type": "plain-terms",
            "text": "Vous donnez une vidéo ou un lien, choisissez langues et voix, corrigez les sous-titres et exportez le résultat."
          }
        ],
        "items": [
          "Entretien : la version 3.3.9 et les derniers commits datent du 25 décembre 2026 ; aucune alerte de projet inactif.",
          "Traduction : 123 langues source et 124 cibles selon le README, la couverture dépendant du modèle.",
          "Transcription : Whisper ou FunASR, moteurs locaux quand ils sont disponibles.",
          "En plus : téléchargeur vidéo, synthèse vocale, génération vidéo et image, Skills et MCP."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Stockage local ne veut pas dire hors ligne : le contenu nécessaire à une requête part chez le fournisseur choisi."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d'installer OpenCreator",
        "content": "**Vérifiez le réglage des données et choisissez vos fournisseurs avant de traiter des images privées.**",
        "items": [
          "Ce que le point confidentialité du README ne mentionne pas : les [réglages par défaut](https://github.com/krillinai/OpenCreator/blob/master/apps/desktop/src/main/settings-store.ts) activent l'envoi d'usage, et les versions officielles envoient des données à un serveur du développeur tant que « Send data to help us improve » reste actif.",
          "Coût ou risque supplémentaire : les modèles cloud officiels consomment des crédits d'essai puis des offres payantes ; vos clés sont facturées par leurs fournisseurs. Le README cite aussi des sponsors payants, dont une API vidéo et un service de proxy.",
          "Limite connue : [un signalement ouvert](https://github.com/krillinai/OpenCreator/issues/381) décrit un blocage au démarrage sous Windows x64 en 3.3.3 et 3.3.4 ; nous n'avons pas trouvé de confirmation de correction.",
          "Alternatives : [VideoLingo](/fr/power-local-llm/videolingo-review) ou [SmartSub](/fr/power-local-llm/smartsub-review) si vous ne voulez que sous-titres et doublage.",
          "L'apport de cette page : le réglage par défaut des données, les deux modes de connexion et les options locales au même endroit."
        ],
        "note": "Consulté le 25 décembre 2026 ; PromptQuorum n'a pas testé OpenCreator."
      },
      "overview": {
        "id": "what-is-opencreator",
        "title": "Qu'est-ce que OpenCreator ?",
        "content": [
          "**OpenCreator est un studio de création IA open source construit sur l'agent Codex CLI.** Espaces visuels et agent de discussion travaillent sur le même projet.",
          "Il analyse et télécharge des vidéos de dix plateformes, transcrit, traduit et édite les sous-titres, double, découpe et génère vidéos ou images."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où le trouver",
        "content": [
          "**L'application se télécharge gratuitement ; vous choisissez le mode avec connexion ou le mode local.**"
        ],
        "columns": [
          "Option",
          "Comment l'obtenir"
        ],
        "rows": [
          {
            "Option": "macOS (Apple Silicon ou Intel)",
            "Comment l'obtenir": "[OpenCreator 3.3.9](https://github.com/krillinai/OpenCreator/releases/tag/v3.3.9) (`.dmg`)"
          },
          {
            "Option": "Windows x64",
            "Comment l'obtenir": "[OpenCreator 3.3.9](https://github.com/krillinai/OpenCreator/releases/tag/v3.3.9) (`.exe`)"
          },
          {
            "Option": "Depuis les sources",
            "Comment l'obtenir": "Node.js 22+, pnpm 9.15.0, Codex CLI"
          },
          {
            "Option": "Offres et crédits",
            "Comment l'obtenir": "[open-creator.ai](https://www.open-creator.ai/pricing)"
          },
          {
            "Option": "Site web",
            "Comment l'obtenir": "[open-creator.ai](https://www.open-creator.ai)"
          },
          {
            "Option": "Code source",
            "Comment l'obtenir": "[GitHub](https://github.com/krillinai/OpenCreator/blob/master/docs/fr/README.md)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l'obtenir": "Aucune trouvée sur le site ni dans le dépôt"
          }
        ],
        "note": "Le mode avec connexion offre 100 crédits d'essai ; le mode local utilise une connexion ChatGPT, une clé API Codex ou un fournisseur compatible OpenAI."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions annoncées par les sources",
        "content": [
          "**Fonctions annoncées par le projet ; aucune n'a été testée.**"
        ],
        "items": [
          "**Traduction vidéo.** Sous-titres bilingues, éditeur en forme d’onde, doublage IA et export 9:16.",
          "**Transcription locale.** faster-whisper, WhisperKit, whisper.cpp ou un serveur FunASR que vous exécutez, selon disponibilité.",
          "**Voix.** Synthèse vocale, dont Edge TTS sans clé.",
          "**Extensions.** Skills et MCP natif de Codex ; interface en 43 langues."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Projets et médias restent par défaut sur votre ordinateur, mais les données d'usage et les requêtes aux fournisseurs en sortent.** Le [code de télémétrie](https://github.com/krillinai/OpenCreator/blob/master/apps/desktop/src/main/telemetry.ts) envoie un identifiant d'installation, le nombre de lancements, les minutes actives, la version et le système, ainsi que des événements de tâches pouvant inclure un identifiant de compte.",
          "Désactivez-le dans les réglages sous « Send data to help us improve ». La transcription, la traduction et la génération cloud envoient le contenu nécessaire au fournisseur utilisé."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n'a trouvé aucune politique de confidentialité et n'a pas examiné le trafic réseau."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Les créateurs** qui localisent des vidéos et veulent édition de sous-titres et doublage.",
          "**Les utilisateurs de Codex ou d’API compatibles OpenAI** qui cherchent une interface visuelle.",
          "**Les prudents sur la vie privée** seulement après désactivation et avec transcription locale."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites et questions ouvertes",
        "items": [
          "**Droits.** Télécharger et réutiliser dépend des conditions des plateformes et du droit d'auteur ; c'est votre responsabilité.",
          "**Linux.** Aucun installateur de bureau ; les binaires CLI et serveur existent pour Linux.",
          "**Dépendance au cloud.** La génération appelle des modèles hébergés.",
          "**Documents.** Ni politique de confidentialité ni conditions trouvées."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[VideoLingo](/fr/power-local-llm/videolingo-review)",
            "Plateformes": "Windows / macOS / Linux",
            "Licence": "Apache-2.0",
            "Différence principale": "Traduction vidéo avec sous-titres bilingues, doublage en option et reconnaissance vocale locale"
          },
          {
            "Application": "[pyVideoTrans](/fr/power-local-llm/pyvideotrans-review)",
            "Plateformes": "Windows / macOS / Linux",
            "Licence": "GPL-3.0",
            "Différence principale": "Une chaîne de doublage avec moteurs locaux ou cloud"
          },
          {
            "Application": "[SmartSub](/fr/power-local-llm/smartsub-review)",
            "Plateformes": "Windows / macOS / Linux",
            "Licence": "MIT",
            "Différence principale": "Sous-titres, traduction et doublage de bureau avec transcription Whisper locale"
          }
        ],
        "note": "Vérifiez les détails sur la page de chaque projet ; aucune comparaison par test."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "OpenCreator est-il gratuit ?",
            "a": "Le code est sous Apache 2.0 et l'application fonctionne avec vos clés. Les modèles cloud officiels coûtent des crédits après l'essai."
          },
          {
            "q": "Est-ce la même chose que KrillinAI ?",
            "a": "Le projet s'appelait auparavant KrillinAI ; les versions ligne de commande et serveur KrillinAI sont toujours publiées."
          },
          {
            "q": "Peut-on désactiver l’envoi de données ?",
            "a": "Oui, avec « Send data to help us improve » dans les réglages."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "OpenCreator mérite l'attention si vous voulez traduction, sous-titres et doublage dans une seule application et acceptez de choisir vos fournisseurs. Désactivez l'envoi de données si vous préférez, transcrivez localement les images sensibles et vérifiez vos droits sur les téléchargements."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[OpenCreator README](https://github.com/krillinai/OpenCreator#readme) — fonctions, modes, téléchargeur, sponsors et confidentialité",
          "[settings-store.ts](https://github.com/krillinai/OpenCreator/blob/master/apps/desktop/src/main/settings-store.ts) — réglages par défaut",
          "[telemetry.ts](https://github.com/krillinai/OpenCreator/blob/master/apps/desktop/src/main/telemetry.ts) — ce que la télémétrie envoie",
          "[Release v3.3.9](https://github.com/krillinai/OpenCreator/releases/tag/v3.3.9) — version, date et installateurs",
          "[Pricing page](https://www.open-creator.ai/pricing) — offres et crédits",
          "[Issue 381](https://github.com/krillinai/OpenCreator/issues/381) — le signalement de démarrage sous Windows"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[VideoLingo](/fr/power-local-llm/videolingo-review) — Traduction vidéo avec sous-titres bilingues, doublage en option et reconnaissance vocale locale.",
          "[pyVideoTrans](/fr/power-local-llm/pyvideotrans-review) — Une chaîne de doublage avec moteurs locaux ou cloud.",
          "[SmartSub](/fr/power-local-llm/smartsub-review) — Sous-titres, traduction et doublage de bureau avec transcription Whisper locale.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d'IA locale."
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
    "title": "OpenCreator: el envío de datos viene activado de serie",
    "seoTitle": "OpenCreator: el envío de datos viene activado de serie",
    "intro": "OpenCreator, antes KrillinAI, es un estudio de escritorio con licencia Apache 2.0 para traducir vídeo, subtitular, doblar, descargar y generar contenido. Este análisis se basa en el [README](https://github.com/krillinai/OpenCreator/blob/master/docs/es/README.md), el código fuente y las páginas de versiones, consultados el 25 de diciembre de 2026. PromptQuorum no lo ha instalado ni probado.",
    "metaDescription": "OpenCreator traduce, subtitula y dobla vídeos en el escritorio. Según su código, el envío de datos de uso viene activado; revísalo en los ajustes.",
    "twitterDescription": "Análisis de OpenCreator: estudio de traducción de vídeo de código abierto. El código activa el envío de datos por defecto.",
    "audience": "Para creadores que traducen, subtitulan y doblan en macOS o Windows y quieren saber qué informa la aplicación y qué modelos en la nube usa.",
    "readTime": "7 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "opencreator traducción de vídeo",
    "targetKeywords": [
      "opencreator traducción de vídeo",
      "opencreator análisis",
      "krillinai opencreator",
      "opencreator telemetría",
      "doblaje de vídeo código abierto"
    ],
    "current_models_mentioned": [
      "Whisper",
      "FunASR"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenCreator es una aplicación creativa con prioridad local, del proyecto KrillinAI, para traducir vídeo, subtitular, doblar y generar con IA.** **Su código de escritorio activa por defecto el envío de datos de uso, que puedes desactivar en los ajustes.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede OpenCreator trabajar con modelos locales?",
        "answer": "En parte. El README cita motores de transcripción locales y proveedores compatibles con OpenAI, mientras que la generación de vídeo e imagen usa modelos en la nube.",
        "bullets": [
          "Versión 3.3.9, publicada el 25 de diciembre de 2026.",
          "Licencia Apache 2.0.",
          "Instaladores para macOS y Windows x64.",
          "Aplicación gratuita con tus claves; hay planes y créditos de pago."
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
        "label": "Antes de instalar OpenCreator",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es OpenCreator?",
        "anchor": "what-is-opencreator"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones que indican las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "A quién le sirve",
        "anchor": "who-should-use"
      },
      {
        "label": "Límites y preguntas abiertas",
        "anchor": "limits"
      },
      {
        "label": "Competidores y alternativas",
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
            "text": "OpenCreator es un espacio de trabajo de escritorio que convierte un vídeo en subtítulos traducidos o doblaje, con herramientas para descargar y generar."
          },
          {
            "type": "plain-terms",
            "text": "Das un vídeo o un enlace, eliges idiomas y voces, corriges los subtítulos y exportas el resultado."
          }
        ],
        "items": [
          "Mantenimiento: la versión 3.3.9 y los últimos commits son del 25 de diciembre de 2026; no corresponde aviso de proyecto parado.",
          "Traducción: 123 idiomas de origen y 124 de destino según el README; la cobertura depende del modelo.",
          "Transcripción: Whisper o FunASR, motores locales cuando estén disponibles.",
          "Extras: descargador de vídeo, texto a voz, generación de vídeo e imagen, Skills y MCP."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Guardar en local no significa sin conexión: lo que necesita una petición va al proveedor elegido."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar OpenCreator",
        "content": "**Revisa el ajuste de datos y elige proveedores antes de procesar material privado.**",
        "items": [
          "Lo que el punto de privacidad del README no menciona: los [ajustes por defecto](https://github.com/krillinai/OpenCreator/blob/master/apps/desktop/src/main/settings-store.ts) activan el envío de uso, y las compilaciones oficiales mandan datos a un servidor del desarrollador hasta que desactives «Send data to help us improve».",
          "Coste o riesgo adicional: los modelos en la nube oficiales gastan créditos de prueba y luego planes de pago; tus claves las facturan sus proveedores. El README nombra además patrocinadores de pago, entre ellos una API de vídeo y un servicio de proxy.",
          "Límite conocido: [un informe abierto de un usuario](https://github.com/krillinai/OpenCreator/issues/381) describe un bloqueo al arrancar en Windows x64 en 3.3.3 y 3.3.4; no encontramos confirmación de arreglo.",
          "Alternativas: [VideoLingo](/es/power-local-llm/videolingo-review) o [SmartSub](/es/power-local-llm/smartsub-review) si solo necesitas subtítulos y doblaje.",
          "Lo que aporta esta página: el ajuste de datos por defecto, los dos modos de acceso y las opciones locales en un solo sitio."
        ],
        "note": "Consultado el 25 de diciembre de 2026; PromptQuorum no ha probado OpenCreator."
      },
      "overview": {
        "id": "what-is-opencreator",
        "title": "¿Qué es OpenCreator?",
        "content": [
          "**OpenCreator es un estudio de creación con IA de código abierto construido sobre el agente Codex CLI.** Los espacios visuales y el agente de chat actúan sobre el mismo proyecto.",
          "Analiza y descarga vídeos de diez plataformas, transcribe, traduce y edita subtítulos, dobla, recorta y genera vídeo o imágenes."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**La aplicación se descarga gratis; eliges entre modo con cuenta o modo local.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "macOS (Apple Silicon o Intel)",
            "Cómo conseguirlo": "[OpenCreator 3.3.9](https://github.com/krillinai/OpenCreator/releases/tag/v3.3.9) (`.dmg`)"
          },
          {
            "Opción": "Windows x64",
            "Cómo conseguirlo": "[OpenCreator 3.3.9](https://github.com/krillinai/OpenCreator/releases/tag/v3.3.9) (`.exe`)"
          },
          {
            "Opción": "Desde el código",
            "Cómo conseguirlo": "Node.js 22+, pnpm 9.15.0, Codex CLI"
          },
          {
            "Opción": "Planes y créditos",
            "Cómo conseguirlo": "[open-creator.ai](https://www.open-creator.ai/pricing)"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[open-creator.ai](https://www.open-creator.ai)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[GitHub](https://github.com/krillinai/OpenCreator/blob/master/docs/es/README.md)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "No se encontró en el sitio ni en el repositorio"
          }
        ],
        "note": "El modo con cuenta ofrece 100 créditos de prueba; el local usa un inicio de sesión de ChatGPT, una clave API de Codex o un proveedor compatible con OpenAI."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones que indican las fuentes",
        "content": [
          "**Funciones declaradas por el proyecto; ninguna se probó.**"
        ],
        "items": [
          "**Traducción de vídeo.** Subtítulos bilingües, editor de forma de onda, doblaje con IA y exportación 9:16.",
          "**Transcripción local.** faster-whisper, WhisperKit, whisper.cpp o un servidor FunASR propio, según disponibilidad.",
          "**Voces.** Texto a voz, incluido Edge TTS sin clave.",
          "**Ampliación.** Skills y MCP nativo de Codex; interfaz en 43 idiomas."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Proyectos y medios quedan por defecto en tu equipo, pero los datos de uso y las peticiones a proveedores salen de él.** El [código de telemetría](https://github.com/krillinai/OpenCreator/blob/master/apps/desktop/src/main/telemetry.ts) envía un identificador de instalación, número de arranques, minutos activos, versión y sistema operativo, además de eventos de tareas que pueden incluir un identificador de cuenta.",
          "Desactívalo en los ajustes con «Send data to help us improve». La transcripción, traducción y generación en la nube envían el contenido necesario al proveedor que uses."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no encontró política de privacidad ni ha inspeccionado el tráfico de red."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "A quién le sirve",
        "items": [
          "**Creadores** que localizan vídeos y quieren editar subtítulos y doblar.",
          "**Usuarios de Codex o APIs compatibles con OpenAI** que buscan una interfaz visual.",
          "**Quien cuida su privacidad**, solo tras desactivar el envío y usar transcripción local."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Límites y preguntas abiertas",
        "items": [
          "**Derechos.** Descargar y reutilizar depende de las condiciones de cada plataforma y de los derechos de autor; es tu responsabilidad.",
          "**Linux.** No figura instalador de escritorio; los binarios de CLI y servidor sí incluyen Linux.",
          "**Dependencia de la nube.** La generación usa modelos alojados.",
          "**Políticas.** No se encontró política de privacidad ni condiciones."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Aplicación",
          "Plataformas",
          "Licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[VideoLingo](/es/power-local-llm/videolingo-review)",
            "Plataformas": "Windows / macOS / Linux",
            "Licencia": "Apache-2.0",
            "Diferencia principal": "Traducción de vídeo con subtítulos bilingües, doblaje opcional y reconocimiento de voz local"
          },
          {
            "Aplicación": "[pyVideoTrans](/es/power-local-llm/pyvideotrans-review)",
            "Plataformas": "Windows / macOS / Linux",
            "Licencia": "GPL-3.0",
            "Diferencia principal": "Una cadena de doblaje con motores locales o en la nube"
          },
          {
            "Aplicación": "[SmartSub](/es/power-local-llm/smartsub-review)",
            "Plataformas": "Windows / macOS / Linux",
            "Licencia": "MIT",
            "Diferencia principal": "Subtítulos, traducción y doblaje de escritorio con transcripción Whisper local"
          }
        ],
        "note": "Consulta los detalles en la página de cada proyecto; no se comparó con pruebas."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿OpenCreator es gratis?",
            "a": "El código usa Apache 2.0 y la app funciona con tus claves. Los modelos en la nube oficiales cuestan créditos tras la prueba."
          },
          {
            "q": "¿Es lo mismo que KrillinAI?",
            "a": "El proyecto se llamaba KrillinAI; las versiones de línea de comandos y servidor de KrillinAI siguen publicándose."
          },
          {
            "q": "¿Puedo desactivar el envío de datos?",
            "a": "Sí, con «Send data to help us improve» en los ajustes."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "OpenCreator merece una mirada si quieres traducción, subtítulos y doblaje en una sola aplicación y no te importa elegir proveedores. Desactiva el envío de datos si lo prefieres, transcribe en local el material sensible y comprueba los derechos de lo que descargues."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[OpenCreator README](https://github.com/krillinai/OpenCreator#readme) — funciones, modos, descargador, patrocinadores y privacidad",
          "[settings-store.ts](https://github.com/krillinai/OpenCreator/blob/master/apps/desktop/src/main/settings-store.ts) — ajustes por defecto",
          "[telemetry.ts](https://github.com/krillinai/OpenCreator/blob/master/apps/desktop/src/main/telemetry.ts) — qué envía la telemetría",
          "[Release v3.3.9](https://github.com/krillinai/OpenCreator/releases/tag/v3.3.9) — versión, fecha e instaladores",
          "[Pricing page](https://www.open-creator.ai/pricing) — planes y créditos",
          "[Issue 381](https://github.com/krillinai/OpenCreator/issues/381) — el informe de arranque en Windows"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[VideoLingo](/es/power-local-llm/videolingo-review) — Traducción de vídeo con subtítulos bilingües, doblaje opcional y reconocimiento de voz local.",
          "[pyVideoTrans](/es/power-local-llm/pyvideotrans-review) — Una cadena de doblaje con motores locales o en la nube.",
          "[SmartSub](/es/power-local-llm/smartsub-review) — Subtítulos, traducción y doblaje de escritorio con transcripción Whisper local.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "title": "OpenCreator: o envio de dados já vem ativado no app",
    "seoTitle": "OpenCreator: o envio de dados já vem ativado no app",
    "intro": "O OpenCreator, antes KrillinAI, é um estúdio de desktop sob licença Apache 2.0 para tradução de vídeo, legendas, dublagem, downloads e geração. Esta análise se baseia no [README](https://github.com/krillinai/OpenCreator/blob/master/docs/pt/README.md), no código-fonte e nas páginas de versão, consultados em 25 de dezembro de 2026. A PromptQuorum não o instalou nem testou.",
    "metaDescription": "O OpenCreator traduz, legenda e dubla vídeos no computador. Pelo código-fonte, o envio de dados de uso vem ativado; confira nos ajustes antes.",
    "twitterDescription": "Análise do OpenCreator: estúdio de tradução de vídeo de código aberto. O envio de dados vem ativado no código.",
    "audience": "Para criadores que traduzem, legendam e dublam no macOS ou Windows e querem saber o que o aplicativo informa e quais modelos em nuvem usa.",
    "readTime": "7 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "opencreator tradução de vídeo",
    "targetKeywords": [
      "opencreator tradução de vídeo",
      "opencreator análise",
      "krillinai opencreator",
      "opencreator telemetria",
      "dublagem de vídeo código aberto"
    ],
    "current_models_mentioned": [
      "Whisper",
      "FunASR"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O OpenCreator é um aplicativo criativo com prioridade local, do projeto KrillinAI, para tradução de vídeo, legendas, dublagem e geração com IA.** **O código do desktop ativa por padrão o envio de dados de uso, que dá para desligar nos ajustes.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O OpenCreator funciona com modelos locais?",
        "answer": "Em parte. O README cita motores de transcrição locais e provedores compatíveis com OpenAI, enquanto a geração de vídeo e imagem usa modelos em nuvem.",
        "bullets": [
          "Versão 3.3.9, lançada em 25 de dezembro de 2026.",
          "Licença Apache 2.0.",
          "Instaladores para macOS e Windows x64.",
          "App grátis com suas chaves; há planos e créditos pagos."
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
        "label": "Antes de instalar o OpenCreator",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o OpenCreator?",
        "anchor": "what-is-opencreator"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos informados pelas fontes",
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
        "label": "Limites e perguntas em aberto",
        "anchor": "limits"
      },
      {
        "label": "Concorrentes e alternativas",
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
            "text": "O OpenCreator é um ambiente de desktop que transforma um vídeo em legendas traduzidas ou dublagem, com ferramentas para baixar e gerar mídia."
          },
          {
            "type": "plain-terms",
            "text": "Você informa um vídeo ou link, escolhe idiomas e vozes, ajusta as legendas e exporta o resultado."
          }
        ],
        "items": [
          "Manutenção: a versão 3.3.9 e os últimos commits são de 25 de dezembro de 2026; não cabe aviso de projeto parado.",
          "Tradução: 123 idiomas de origem e 124 de destino segundo o README; a cobertura depende do modelo.",
          "Transcrição: Whisper ou FunASR, motores locais quando disponíveis.",
          "Extras: baixador de vídeo, texto para fala, geração de vídeo e imagem, Skills e MCP."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Armazenar localmente não é o mesmo que offline: o que um pedido precisa vai para o provedor escolhido."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o OpenCreator",
        "content": "**Confira a opção de dados e escolha os provedores antes de processar material privado.**",
        "items": [
          "O que o item de privacidade do README não menciona: as [configurações padrão](https://github.com/krillinai/OpenCreator/blob/master/apps/desktop/src/main/settings-store.ts) ligam o envio de uso, e as versões oficiais mandam dados a um servidor do desenvolvedor até você desligar “Send data to help us improve”.",
          "Custo ou risco extra: os modelos oficiais em nuvem gastam créditos de teste e depois planos pagos; suas chaves são cobradas pelos provedores. O README também cita patrocinadores pagos, entre eles uma API de vídeo e um serviço de proxy.",
          "Limite conhecido: [um relato aberto de usuário](https://github.com/krillinai/OpenCreator/issues/381) descreve travamento na inicialização no Windows x64 nas versões 3.3.3 e 3.3.4; não encontramos confirmação de correção.",
          "Alternativas: [VideoLingo](/pt/power-local-llm/videolingo-review) ou [SmartSub](/pt/power-local-llm/smartsub-review), se você só precisa de legendas e dublagem.",
          "O que esta página acrescenta: a opção de dados padrão, os dois modos de acesso e as opções locais em um só lugar."
        ],
        "note": "Consultado em 25 de dezembro de 2026; a PromptQuorum não testou o OpenCreator."
      },
      "overview": {
        "id": "what-is-opencreator",
        "title": "O que é o OpenCreator?",
        "content": [
          "**O OpenCreator é um estúdio de criação com IA de código aberto feito sobre o agente Codex CLI.** Áreas visuais e um agente de chat atuam no mesmo projeto.",
          "Ele analisa e baixa vídeos de dez plataformas, transcreve, traduz e edita legendas, dubla, corta e gera vídeos ou imagens."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O app é gratuito para baixar; você escolhe entre o modo com login e o modo local.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "macOS (Apple Silicon ou Intel)",
            "Como obter": "[OpenCreator 3.3.9](https://github.com/krillinai/OpenCreator/releases/tag/v3.3.9) (`.dmg`)"
          },
          {
            "Opção": "Windows x64",
            "Como obter": "[OpenCreator 3.3.9](https://github.com/krillinai/OpenCreator/releases/tag/v3.3.9) (`.exe`)"
          },
          {
            "Opção": "A partir do código",
            "Como obter": "Node.js 22+, pnpm 9.15.0, Codex CLI"
          },
          {
            "Opção": "Planos e créditos",
            "Como obter": "[open-creator.ai](https://www.open-creator.ai/pricing)"
          },
          {
            "Opção": "Site",
            "Como obter": "[open-creator.ai](https://www.open-creator.ai)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/krillinai/OpenCreator/blob/master/docs/pt/README.md)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "Nenhuma encontrada no site ou no repositório"
          }
        ],
        "note": "O modo com login oferece 100 créditos de teste; o local usa login do ChatGPT, chave de API do Codex ou provedor compatível com OpenAI."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos informados pelas fontes",
        "content": [
          "**Recursos declarados pelo projeto; nenhum foi testado.**"
        ],
        "items": [
          "**Tradução de vídeo.** Legendas bilíngues, editor por forma de onda, dublagem com IA e exportação 9:16.",
          "**Transcrição local.** faster-whisper, WhisperKit, whisper.cpp ou um servidor FunASR seu, quando disponíveis.",
          "**Vozes.** Texto para fala, inclusive Edge TTS sem chave.",
          "**Extensões.** Skills e MCP nativo do Codex; interface em 43 idiomas."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Projetos e mídias ficam no computador por padrão, mas os dados de uso e os pedidos aos provedores saem dele.** O [código de telemetria](https://github.com/krillinai/OpenCreator/blob/master/apps/desktop/src/main/telemetry.ts) envia um id de instalação, número de aberturas, minutos ativos, versão e sistema, além de eventos de tarefas que podem incluir um id de conta.",
          "Desligue nos ajustes em “Send data to help us improve”. Transcrição, tradução e geração em nuvem enviam o conteúdo necessário ao provedor usado."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não encontrou política de privacidade nem inspecionou o tráfego de rede."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Criadores** que localizam vídeos e querem editar legendas e dublar.",
          "**Usuários do Codex ou de APIs compatíveis com OpenAI** que querem uma interface visual.",
          "**Quem cuida da privacidade**, só depois de desligar o envio e usar transcrição local."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites e perguntas em aberto",
        "items": [
          "**Direitos.** Baixar e reutilizar depende dos termos das plataformas e dos direitos autorais; a responsabilidade é sua.",
          "**Linux.** Não há instalador de desktop listado; os binários de CLI e servidor incluem Linux.",
          "**Dependência da nuvem.** A geração usa modelos hospedados.",
          "**Políticas.** Não foram encontradas política de privacidade nem termos."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Aplicativo",
          "Plataformas",
          "Licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[VideoLingo](/pt/power-local-llm/videolingo-review)",
            "Plataformas": "Windows / macOS / Linux",
            "Licença": "Apache-2.0",
            "Principal diferença": "Tradução de vídeo com legendas bilíngues, dublagem opcional e reconhecimento de fala local"
          },
          {
            "Aplicativo": "[pyVideoTrans](/pt/power-local-llm/pyvideotrans-review)",
            "Plataformas": "Windows / macOS / Linux",
            "Licença": "GPL-3.0",
            "Principal diferença": "Uma cadeia de dublagem com motores locais ou em nuvem"
          },
          {
            "Aplicativo": "[SmartSub](/pt/power-local-llm/smartsub-review)",
            "Plataformas": "Windows / macOS / Linux",
            "Licença": "MIT",
            "Principal diferença": "Legendas, tradução e dublagem no desktop com transcrição Whisper local"
          }
        ],
        "note": "Confira os detalhes na página de cada projeto; não houve comparação por teste."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O OpenCreator é gratuito?",
            "a": "O código usa Apache 2.0 e o app funciona com suas chaves. Os modelos oficiais em nuvem custam créditos após o teste."
          },
          {
            "q": "É o mesmo que o KrillinAI?",
            "a": "O projeto se chamava KrillinAI; as versões de linha de comando e servidor do KrillinAI continuam sendo lançadas."
          },
          {
            "q": "Posso desligar o envio de dados?",
            "a": "Sim, em “Send data to help us improve” nos ajustes."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O OpenCreator vale a atenção se você quer tradução, legendas e dublagem em um só aplicativo e não se incomoda em escolher provedores. Desligue o envio de dados se preferir, transcreva localmente o material sensível e verifique os direitos do que baixar."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[OpenCreator README](https://github.com/krillinai/OpenCreator#readme) — recursos, modos, baixador, patrocinadores e privacidade",
          "[settings-store.ts](https://github.com/krillinai/OpenCreator/blob/master/apps/desktop/src/main/settings-store.ts) — configurações padrão",
          "[telemetry.ts](https://github.com/krillinai/OpenCreator/blob/master/apps/desktop/src/main/telemetry.ts) — o que a telemetria envia",
          "[Release v3.3.9](https://github.com/krillinai/OpenCreator/releases/tag/v3.3.9) — versão, data e instaladores",
          "[Pricing page](https://www.open-creator.ai/pricing) — planos e créditos",
          "[Issue 381](https://github.com/krillinai/OpenCreator/issues/381) — o relato de inicialização no Windows"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[VideoLingo](/pt/power-local-llm/videolingo-review) — Tradução de vídeo com legendas bilíngues, dublagem opcional e reconhecimento de fala local.",
          "[pyVideoTrans](/pt/power-local-llm/pyvideotrans-review) — Uma cadeia de dublagem com motores locais ou em nuvem.",
          "[SmartSub](/pt/power-local-llm/smartsub-review) — Legendas, tradução e dublagem no desktop com transcrição Whisper local.",
          "[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "title": "OpenCreatorレビュー：利用データ送信は標準で有効",
    "seoTitle": "OpenCreatorレビュー：利用データ送信は標準で有効",
    "intro": "OpenCreator（旧KrillinAI）は、動画翻訳、字幕、吹き替え、ダウンロード、生成を行うApache 2.0のデスクトップスタジオです。このレビューは2026年12月25日に確認した[README](https://github.com/krillinai/OpenCreator/blob/master/docs/ja/README.md)、ソースコード、リリースページに基づきます。PromptQuorumは導入も検証もしていません。",
    "metaDescription": "OpenCreatorは動画の翻訳、字幕、吹き替えを行うデスクトップアプリです。ソースコードでは利用データ送信が既定で有効なため、設定を確認してください。",
    "twitterDescription": "OpenCreatorレビュー：オープンソースの動画翻訳スタジオ。ソースコードでは利用データ送信が既定で有効です。",
    "audience": "macOSやWindowsで動画を翻訳、字幕化、吹き替えし、アプリが何を送信し、どのクラウドモデルを呼ぶか知りたい制作者向けです。",
    "readTime": "7分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "opencreator 動画翻訳",
    "targetKeywords": [
      "opencreator 動画翻訳",
      "opencreator レビュー",
      "krillinai opencreator",
      "opencreator テレメトリ",
      "オープンソース 吹き替え アプリ"
    ],
    "current_models_mentioned": [
      "Whisper",
      "FunASR"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenCreatorはKrillinAIプロジェクトのローカル優先の制作アプリで、動画翻訳、字幕、吹き替え、AI生成を扱います。** **デスクトップ版のソースコードでは利用データ送信が既定で有効で、設定で無効にできます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "OpenCreatorはローカルモデルで使えますか？",
        "answer": "一部可能です。READMEはローカル文字起こしエンジンとOpenAI互換の提供元を挙げていますが、動画と画像の生成はクラウドモデルを使います。",
        "bullets": [
          "バージョン3.3.9、2026年12月25日公開。",
          "Apache 2.0ライセンス。",
          "macOSとWindows x64用インストーラー。",
          "自分のキーなら無料。有料プランとクレジットもあります。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡易回答",
        "anchor": "quick-answer"
      },
      {
        "label": "OpenCreatorをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "OpenCreatorとは",
        "anchor": "what-is-opencreator"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "情報源に記載された機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "こんな人向け",
        "anchor": "who-should-use"
      },
      {
        "label": "制限と未解決の点",
        "anchor": "limits"
      },
      {
        "label": "競合と代替",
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
        "id": "tldr",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "OpenCreatorは、動画を翻訳字幕や吹き替えに変え、ダウンロードや生成の機能も持つデスクトップ作業環境です。"
          },
          {
            "type": "plain-terms",
            "text": "動画かリンクを指定し、言語と声を選び、字幕を直して書き出します。"
          }
        ],
        "items": [
          "更新状況：3.3.9と最新コミットは2026年12月25日で、更新停止の警告は不要です。",
          "翻訳：READMEによると原語123、訳語124の選択肢。対応範囲はモデル次第です。",
          "文字起こし：WhisperまたはFunASR。利用可能ならローカルエンジン。",
          "その他：動画ダウンローダー、音声合成、動画・画像生成、SkillsとMCP。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "ローカル保存はオフラインという意味ではありません。処理に必要な内容は選んだ提供元に送られます。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "OpenCreatorをインストールする前に",
        "content": "**非公開の映像を扱う前に、データ設定を確認し、提供元を選んでください。**",
        "items": [
          "READMEのプライバシー項目に書かれていない点：[既定の設定](https://github.com/krillinai/OpenCreator/blob/master/apps/desktop/src/main/settings-store.ts)では利用データ送信が有効で、公式ビルドは「Send data to help us improve」をオフにするまで開発者のサーバーに送信します。",
          "追加の費用とリスク：公式クラウドモデルは試用クレジットの後は有料で、自分のAPIキーは各提供元が課金します。READMEには動画APIやプロキシサービスなどの有料スポンサーも掲載されています。",
          "既知の限界：[未解決の利用者報告](https://github.com/krillinai/OpenCreator/issues/381)はWindows x64の3.3.3と3.3.4で起動時に固まるとしています。修正の確認は見つかりませんでした。",
          "代替：字幕と吹き替えだけなら[VideoLingo](/ja/power-local-llm/videolingo-review)や[SmartSub](/ja/power-local-llm/smartsub-review)があります。",
          "このページの補足：既定のデータ設定、2つの利用モード、ローカル利用の選択肢を1か所にまとめています。"
        ],
        "note": "2026年12月25日に確認。PromptQuorumはOpenCreatorを検証していません。"
      },
      "overview": {
        "id": "what-is-opencreator",
        "title": "OpenCreatorとは",
        "content": [
          "**OpenCreatorはCodex CLIエージェントを土台にしたオープンソースのAI制作スタジオです。** 視覚的な作業画面とチャットエージェントが同じプロジェクトを操作します。",
          "10のプラットフォームの動画解析とダウンロード、文字起こし、字幕の翻訳と編集、吹き替え、切り抜き、動画や画像の生成ができます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**デスクトップ版は無料で入手でき、サインインモードかローカルモードを選びます。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "macOS（Apple Silicon / Intel）",
            "入手方法": "[OpenCreator 3.3.9](https://github.com/krillinai/OpenCreator/releases/tag/v3.3.9) (`.dmg`)"
          },
          {
            "項目": "Windows x64",
            "入手方法": "[OpenCreator 3.3.9](https://github.com/krillinai/OpenCreator/releases/tag/v3.3.9) (`.exe`)"
          },
          {
            "項目": "ソースから",
            "入手方法": "Node.js 22+, pnpm 9.15.0, Codex CLI"
          },
          {
            "項目": "プランとクレジット",
            "入手方法": "[open-creator.ai](https://www.open-creator.ai/pricing)"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[open-creator.ai](https://www.open-creator.ai)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHub](https://github.com/krillinai/OpenCreator/blob/master/docs/ja/README.md)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "公式サイトとリポジトリに見つかりません"
          }
        ],
        "note": "サインインモードは試用クレジット100付き。ローカルモードはChatGPTのサインイン、Codex APIキー、OpenAI互換の提供元を使います。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源に記載された機能",
        "content": [
          "**以下はプロジェクトの記載で、未検証です。**"
        ],
        "items": [
          "**動画翻訳。** 二言語字幕、波形字幕エディター、AI吹き替え、9:16書き出し。",
          "**ローカル文字起こし。** faster-whisper、WhisperKit、whisper.cpp、自分で動かすFunASRサーバー（利用可能な場合）。",
          "**音声。** キー不要のEdge TTSを含む音声合成。",
          "**拡張。** SkillsとCodex標準のMCP。画面は43言語。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**プロジェクトと素材は既定でPCに残りますが、利用データと提供元への要求は外に出ます。** [テレメトリのコード](https://github.com/krillinai/OpenCreator/blob/master/apps/desktop/src/main/telemetry.ts)は、インストールID、起動回数、利用分数、アプリのバージョン、OSと、アカウントIDを含み得るタスクの記録を送信します。",
          "設定の「Send data to help us improve」で無効にできます。クラウドでの文字起こし、翻訳、生成は、必要な内容を利用中の提供元に送ります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはプライバシーポリシーを見つけられず、通信内容も調べていません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "こんな人向け",
        "items": [
          "**制作者**：動画の多言語化で字幕編集と吹き替えをしたい人。",
          "**CodexやOpenAI互換APIの利用者**：画面操作したい人。",
          "**プライバシー重視の人**：送信を無効にし、ローカル文字起こしを使う場合のみ。"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "制限と未解決の点",
        "items": [
          "**権利。** ダウンロードと再利用は各サービスの規約と著作権次第で、利用者の責任です。",
          "**Linux。** デスクトップ版の記載はなく、CLIとサーバーのバイナリはLinux版があります。",
          "**クラウド依存。** 生成機能はホスト型モデルを使います。",
          "**規約類。** プライバシーポリシーも利用規約も見つかりません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替",
        "columns": [
          "アプリ",
          "対応環境",
          "ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[VideoLingo](/ja/power-local-llm/videolingo-review)",
            "対応環境": "Windows / macOS / Linux",
            "ライセンス": "Apache-2.0",
            "主な違い": "二言語字幕、任意の吹き替え、ローカル音声認識を備えた動画翻訳"
          },
          {
            "アプリ": "[pyVideoTrans](/ja/power-local-llm/pyvideotrans-review)",
            "対応環境": "Windows / macOS / Linux",
            "ライセンス": "GPL-3.0",
            "主な違い": "ローカルまたはクラウドのエンジンを使う吹き替え処理"
          },
          {
            "アプリ": "[SmartSub](/ja/power-local-llm/smartsub-review)",
            "対応環境": "Windows / macOS / Linux",
            "ライセンス": "MIT",
            "主な違い": "ローカルのWhisper系文字起こしを使うデスクトップ字幕・翻訳・吹き替え"
          }
        ],
        "note": "詳細は各プロジェクトのページで確認してください。比較検証はしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "OpenCreatorは無料ですか？",
            "a": "コードはApache 2.0で、自分のキーで使えます。公式クラウドモデルは試用後にクレジットが必要です。"
          },
          {
            "q": "KrillinAIと同じですか？",
            "a": "旧名称がKrillinAIで、KrillinAIのCLI版とサーバー版も引き続き公開されています。"
          },
          {
            "q": "利用データ送信は止められますか？",
            "a": "はい。設定の「Send data to help us improve」で止められます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "OpenCreatorは、翻訳、字幕、吹き替えを1つのアプリで行いたく、提供元を自分で選べる人に向いています。送信を望まなければ設定を無効にし、機微な映像はローカルで文字起こしし、ダウンロード素材の権利を確認してください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[OpenCreator README](https://github.com/krillinai/OpenCreator#readme) — 機能、モード、ダウンローダー、スポンサー、プライバシー",
          "[settings-store.ts](https://github.com/krillinai/OpenCreator/blob/master/apps/desktop/src/main/settings-store.ts) — 既定の設定",
          "[telemetry.ts](https://github.com/krillinai/OpenCreator/blob/master/apps/desktop/src/main/telemetry.ts) — 利用データの送信内容",
          "[Release v3.3.9](https://github.com/krillinai/OpenCreator/releases/tag/v3.3.9) — バージョン、日付、インストーラー",
          "[Pricing page](https://www.open-creator.ai/pricing) — プランとクレジット",
          "[Issue 381](https://github.com/krillinai/OpenCreator/issues/381) — Windows起動の報告"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[VideoLingo](/ja/power-local-llm/videolingo-review) — 二言語字幕、任意の吹き替え、ローカル音声認識を備えた動画翻訳。",
          "[pyVideoTrans](/ja/power-local-llm/pyvideotrans-review) — ローカルまたはクラウドのエンジンを使う吹き替え処理。",
          "[SmartSub](/ja/power-local-llm/smartsub-review) — ローカルのWhisper系文字起こしを使うデスクトップ字幕・翻訳・吹き替え。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。"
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
    "title": "OpenCreator 评测：使用数据默认开启发送",
    "seoTitle": "OpenCreator 评测：使用数据默认开启发送",
    "intro": "OpenCreator（原名 KrillinAI）是采用 Apache 2.0 许可证的桌面创作工具，涵盖视频翻译、字幕、配音、下载和生成。本评测依据 2026年12月25日 查阅的 [README](https://github.com/krillinai/OpenCreator/blob/master/docs/zh/README.md)、源代码和发布页面。PromptQuorum 未安装或测试该应用。",
    "metaDescription": "OpenCreator 是用于视频翻译、字幕和配音的桌面应用。源代码显示使用数据上报默认开启，处理私密素材前，请先检查设置、关闭不需要的上报，并选择合适的提供方。",
    "twitterDescription": "OpenCreator 评测：开源视频翻译创作工具。源代码中使用数据上报默认开启。",
    "audience": "适合在 macOS 或 Windows 上做视频翻译、字幕和配音，并想知道应用上报什么、调用哪些云模型的创作者。",
    "readTime": "阅读约7分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "opencreator 视频翻译",
    "targetKeywords": [
      "opencreator 视频翻译",
      "opencreator 评测",
      "krillinai opencreator",
      "opencreator 遥测",
      "开源 视频配音 应用"
    ],
    "current_models_mentioned": [
      "Whisper",
      "FunASR"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenCreator 是 KrillinAI 项目推出的本地优先创作应用，支持视频翻译、字幕、配音和 AI 生成。** **其桌面端源代码默认启用使用数据上报，可在设置中关闭。**",
    "quickAnswerTop": {
      "zh": {
        "question": "OpenCreator 能用本地模型吗？",
        "answer": "部分可以。README 列出了本地转写引擎和兼容 OpenAI 的提供方，但视频和图像生成依赖云端模型。",
        "bullets": [
          "版本 3.3.9，发布于 2026年12月25日。",
          "Apache 2.0 许可证。",
          "提供 macOS 和 Windows x64 安装包。",
          "使用自己的密钥免费，另有付费套餐和积分。"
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
        "label": "安装 OpenCreator 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 OpenCreator？",
        "anchor": "what-is-opencreator"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "来源中说明的功能",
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
        "label": "限制与未解问题",
        "anchor": "limits"
      },
      {
        "label": "同类产品与替代方案",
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
            "text": "OpenCreator 是一款桌面工作台，把视频变成翻译字幕或配音，还带下载和生成工具。"
          },
          {
            "type": "plain-terms",
            "text": "给出视频或链接，选择语言和声音，修改字幕后导出。"
          }
        ],
        "items": [
          "维护情况：3.3.9 版和最新提交均为 2026年12月25日，无需停更提示。",
          "翻译：README 称有 123 种源语言和 124 个目标选项，实际覆盖取决于模型。",
          "转写：Whisper 或 FunASR，部分情况下可用本地引擎。",
          "其他：视频下载、文本转语音、视频与图像生成、Skills 和 MCP。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本地保存不等于离线：请求所需内容会发送给所选提供方。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 OpenCreator 之前",
        "content": "**处理私密素材前，先检查数据设置并选好提供方。**",
        "items": [
          "README 的隐私条目没有提到的一点：[默认设置](https://github.com/krillinai/OpenCreator/blob/master/apps/desktop/src/main/settings-store.ts)开启了使用数据上报，官方构建会向开发者服务器发送数据，直到你关闭 “Send data to help us improve”。",
          "额外费用与风险：官方云模型先用试用积分，之后需付费套餐；自带 API 密钥由提供方计费。README 还列有付费赞助商，包括视频接口和代理服务。",
          "已知局限：[一条未关闭的用户报告](https://github.com/krillinai/OpenCreator/issues/381)描述 Windows x64 上 3.3.3 和 3.3.4 启动卡死；我们未找到已修复的确认。",
          "替代方案：若只需字幕和配音，可看 [VideoLingo](/zh/power-local-llm/videolingo-review) 或 [SmartSub](/zh/power-local-llm/smartsub-review)。",
          "本页补充：把默认数据设置、两种登录模式和本地选项放在一处说明。"
        ],
        "note": "查阅日期 2026年12月25日；PromptQuorum 未测试 OpenCreator。"
      },
      "overview": {
        "id": "what-is-opencreator",
        "title": "什么是 OpenCreator？",
        "content": [
          "**OpenCreator 是基于 Codex CLI 代理的开源 AI 创作工作室。** 可视化工作区和聊天代理操作同一个项目。",
          "它能解析并下载十个平台的视频，进行转写、字幕翻译与编辑、配音、剪辑以及视频和图像生成。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**桌面应用可免费下载，可选登录模式或本地模式。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "macOS（Apple Silicon 或 Intel）",
            "获取方式": "[OpenCreator 3.3.9](https://github.com/krillinai/OpenCreator/releases/tag/v3.3.9) (`.dmg`)"
          },
          {
            "项目": "Windows x64",
            "获取方式": "[OpenCreator 3.3.9](https://github.com/krillinai/OpenCreator/releases/tag/v3.3.9) (`.exe`)"
          },
          {
            "项目": "源码运行",
            "获取方式": "Node.js 22+, pnpm 9.15.0, Codex CLI"
          },
          {
            "项目": "套餐与积分",
            "获取方式": "[open-creator.ai](https://www.open-creator.ai/zh/pricing)"
          },
          {
            "项目": "官方网站",
            "获取方式": "[open-creator.ai](https://www.open-creator.ai)"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub](https://github.com/krillinai/OpenCreator/blob/master/docs/zh/README.md)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "官网和仓库中均未找到"
          }
        ],
        "note": "登录模式赠送 100 试用积分；本地模式使用 ChatGPT 登录、Codex API 密钥或兼容 OpenAI 的提供方。"
      },
      "features": {
        "id": "key-features",
        "title": "来源中说明的功能",
        "content": [
          "**以下为项目声明，未经测试。**"
        ],
        "items": [
          "**视频翻译。** 双语字幕、波形字幕编辑器、AI 配音和 9:16 导出。",
          "**本地转写。** faster-whisper、WhisperKit、whisper.cpp 或自行运行的 FunASR 服务器（视可用性）。",
          "**声音。** 文本转语音，包括无需密钥的 Edge TTS。",
          "**扩展。** Skills 与 Codex 原生 MCP；界面支持 43 种语言。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**项目和素材默认留在本机，但使用数据和发给提供方的请求会离开本机。** [遥测代码](https://github.com/krillinai/OpenCreator/blob/master/apps/desktop/src/main/telemetry.ts)发送安装 ID、启动次数、活跃分钟数、应用版本和操作系统，以及可能包含账户 ID 的任务事件。",
          "可在设置中关闭 “Send data to help us improve”。云端转写、翻译和生成会把所需内容发给你使用的提供方。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未找到隐私政策，也未检查网络流量。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**创作者**：做视频本地化，需要字幕编辑和配音。",
          "**Codex 或兼容 OpenAI 接口的用户**：想要图形界面。",
          "**重视隐私的人**：仅在关闭上报并使用本地转写后。"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "限制与未解问题",
        "items": [
          "**版权。** 下载和再利用取决于平台条款和著作权，责任在你。",
          "**Linux。** 未列出桌面安装包；命令行和服务器二进制提供 Linux 版。",
          "**依赖云端。** 生成功能调用托管模型。",
          "**政策文件。** 未找到隐私政策或服务条款。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类产品与替代方案",
        "columns": [
          "应用",
          "平台",
          "许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[VideoLingo](/zh/power-local-llm/videolingo-review)",
            "平台": "Windows / macOS / Linux",
            "许可证": "Apache-2.0",
            "主要区别": "带双语字幕、可选配音和本地语音识别的视频翻译工具"
          },
          {
            "应用": "[pyVideoTrans](/zh/power-local-llm/pyvideotrans-review)",
            "平台": "Windows / macOS / Linux",
            "许可证": "GPL-3.0",
            "主要区别": "使用本地或云端引擎的配音流程"
          },
          {
            "应用": "[SmartSub](/zh/power-local-llm/smartsub-review)",
            "平台": "Windows / macOS / Linux",
            "许可证": "MIT",
            "主要区别": "使用本地 Whisper 转写的桌面字幕、翻译和配音工具"
          }
        ],
        "note": "请到各项目页面确认细节；未做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "OpenCreator 免费吗？",
            "a": "代码采用 Apache 2.0，使用自己的密钥即可运行。试用后官方云模型需要积分。"
          },
          {
            "q": "它和 KrillinAI 是同一个吗？",
            "a": "项目原名 KrillinAI，KrillinAI 的命令行和服务器版本仍在发布。"
          },
          {
            "q": "能关闭使用数据上报吗？",
            "a": "可以，在设置里关闭 “Send data to help us improve”。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果想在一个桌面应用里完成翻译、字幕和配音，并愿意自己选择提供方，OpenCreator 值得一看。不想上报就关闭该设置，敏感素材用本地转写，下载内容前确认版权。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[OpenCreator README](https://github.com/krillinai/OpenCreator#readme) — 功能、模式、下载器、赞助商和隐私条目",
          "[settings-store.ts](https://github.com/krillinai/OpenCreator/blob/master/apps/desktop/src/main/settings-store.ts) — 默认设置",
          "[telemetry.ts](https://github.com/krillinai/OpenCreator/blob/master/apps/desktop/src/main/telemetry.ts) — 使用数据上报的内容",
          "[Release v3.3.9](https://github.com/krillinai/OpenCreator/releases/tag/v3.3.9) — 版本、日期和安装包",
          "[Pricing page](https://www.open-creator.ai/pricing) — 套餐与积分",
          "[Issue 381](https://github.com/krillinai/OpenCreator/issues/381) — Windows 启动问题报告"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[VideoLingo](/zh/power-local-llm/videolingo-review) — 带双语字幕、可选配音和本地语音识别的视频翻译工具。",
          "[pyVideoTrans](/zh/power-local-llm/pyvideotrans-review) — 使用本地或云端引擎的配音流程。",
          "[SmartSub](/zh/power-local-llm/smartsub-review) — 使用本地 Whisper 转写的桌面字幕、翻译和配音工具。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。"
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
    "title": "مراجعة OpenCreator: إرسال بيانات الاستخدام مفعّل",
    "seoTitle": "مراجعة OpenCreator: إرسال بيانات الاستخدام مفعّل",
    "intro": "OpenCreator، المعروف سابقاً باسم KrillinAI، استوديو لسطح المكتب بترخيص Apache 2.0 لترجمة الفيديو والترجمة النصية والدبلجة والتنزيل والتوليد. تستند هذه المراجعة إلى [ملف README](https://github.com/krillinai/OpenCreator/blob/master/docs/ar/README.md) والكود المصدري وصفحات الإصدارات، واطُّلع عليها في 25 ديسمبر 2026. لم تثبّت PromptQuorum التطبيق ولم تختبره.",
    "metaDescription": "OpenCreator تطبيق لسطح المكتب يترجم الفيديو ويضيف الترجمة والدبلجة. يُظهر الكود أن إرسال بيانات الاستخدام مفعّل افتراضياً، فراجع الإعدادات.",
    "twitterDescription": "مراجعة OpenCreator: استوديو مفتوح المصدر لترجمة الفيديو. إرسال بيانات الاستخدام مفعّل افتراضياً في الكود.",
    "audience": "لصنّاع الفيديو الذين يترجمون ويضيفون الترجمة والدبلجة على macOS أو Windows ويريدون معرفة ما يرسله التطبيق وأي نماذج سحابية يستدعي.",
    "readTime": "7 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ترجمة فيديو opencreator",
    "targetKeywords": [
      "ترجمة فيديو opencreator",
      "مراجعة opencreator",
      "krillinai opencreator",
      "قياس الاستخدام opencreator",
      "تطبيق دبلجة فيديو مفتوح المصدر"
    ],
    "current_models_mentioned": [
      "Whisper",
      "FunASR"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenCreator تطبيق إبداعي محلي أولاً من مشروع KrillinAI يتولى ترجمة الفيديو والترجمة النصية والدبلجة والتوليد بالذكاء الاصطناعي.** **ويفعّل كود سطح المكتب إرسال بيانات الاستخدام افتراضياً، ويمكنك إيقافه من الإعدادات.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل OpenCreator مع نماذج محلية؟",
        "answer": "جزئياً. يذكر ملف README محركات تفريغ صوتي محلية ومزوّدين متوافقين مع OpenAI، أما توليد الفيديو والصور فيعتمد على نماذج سحابية.",
        "bullets": [
          "الإصدار 3.3.9 بتاريخ 25 ديسمبر 2026.",
          "ترخيص Apache 2.0.",
          "مثبّتات لنظامي macOS وWindows x64.",
          "التطبيق مجاني بمفاتيحك، وتوجد خطط وأرصدة مدفوعة."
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
        "label": "قبل تثبيت OpenCreator",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو OpenCreator؟",
        "anchor": "what-is-opencreator"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات المذكورة في المصادر",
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
        "label": "الحدود والأسئلة المفتوحة",
        "anchor": "limits"
      },
      {
        "label": "المنافسون والبدائل",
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
        "id": "tldr",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "OpenCreator بيئة عمل لسطح المكتب تحوّل الفيديو إلى ترجمة نصية أو دبلجة، مع أدوات للتنزيل وتوليد الوسائط."
          },
          {
            "type": "plain-terms",
            "text": "تقدّم فيديو أو رابطاً، وتختار اللغات والأصوات، وتعدّل الترجمة ثم تصدّر النتيجة."
          }
        ],
        "items": [
          "الصيانة: الإصدار 3.3.9 وآخر التعديلات بتاريخ 25 ديسمبر 2026، فلا حاجة إلى تحذير من توقف المشروع.",
          "الترجمة: 123 لغة مصدر و124 خياراً للهدف بحسب ملف README، والتغطية تتوقف على النموذج.",
          "التفريغ الصوتي: Whisper أو FunASR، ومحركات محلية حيثما تتوفر.",
          "إضافات: أداة تنزيل فيديو وتحويل النص إلى كلام وتوليد الفيديو والصور وSkills وMCP."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "التخزين المحلي لا يعني العمل دون اتصال: ما يحتاجه الطلب يُرسل إلى المزوّد المختار."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت OpenCreator",
        "content": "**راجع إعداد البيانات واختر المزوّدين قبل معالجة لقطات خاصة.**",
        "items": [
          "ما لا يذكره بند الخصوصية في ملف README: [الإعدادات الافتراضية](https://github.com/krillinai/OpenCreator/blob/master/apps/desktop/src/main/settings-store.ts) تفعّل إرسال بيانات الاستخدام، وترسل الإصدارات الرسمية البيانات إلى خادم المطوّر حتى توقف «Send data to help us improve».",
          "تكلفة أو مخاطرة إضافية: تستهلك النماذج السحابية الرسمية أرصدة تجريبية ثم خططاً مدفوعة، ومفاتيحك يحاسبك عليها مزوّدوها. ويذكر ملف README رعاة مدفوعين، منهم واجهة فيديو وخدمة وكيل شبكي.",
          "قيد معروف: يصف [بلاغ مستخدم مفتوح](https://github.com/krillinai/OpenCreator/issues/381) تعليقاً عند بدء التشغيل على Windows x64 في الإصدارين 3.3.3 و3.3.4، ولم نجد تأكيداً لإصلاحه.",
          "البدائل: [VideoLingo](/ar/power-local-llm/videolingo-review) أو [SmartSub](/ar/power-local-llm/smartsub-review) إن كنت تحتاج الترجمة والدبلجة فقط.",
          "ما تضيفه هذه الصفحة: الإعداد الافتراضي للبيانات ووضعا الاستخدام والخيارات المحلية في مكان واحد."
        ],
        "note": "اطُّلع على المصادر في 25 ديسمبر 2026، ولم تختبر PromptQuorum تطبيق OpenCreator."
      },
      "overview": {
        "id": "what-is-opencreator",
        "title": "ما هو OpenCreator؟",
        "content": [
          "**OpenCreator استوديو إبداع بالذكاء الاصطناعي مفتوح المصدر مبني على وكيل Codex CLI.** تعمل مساحات العمل المرئية ووكيل المحادثة على المشروع نفسه.",
          "يحلّل الفيديو وينزّله من عشر منصات، ويفرّغ الصوت ويترجم الترجمة النصية ويحررها ويدبلج ويقتطع ويولّد الفيديو أو الصور."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**تطبيق سطح المكتب مجاني التنزيل، وتختار بين وضع تسجيل الدخول والوضع المحلي.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "macOS (Apple Silicon أو Intel)",
            "طريقة الحصول عليه": "[OpenCreator 3.3.9](https://github.com/krillinai/OpenCreator/releases/tag/v3.3.9) (`.dmg`)"
          },
          {
            "الخيار": "Windows x64",
            "طريقة الحصول عليه": "[OpenCreator 3.3.9](https://github.com/krillinai/OpenCreator/releases/tag/v3.3.9) (`.exe`)"
          },
          {
            "الخيار": "من المصدر",
            "طريقة الحصول عليه": "Node.js 22+, pnpm 9.15.0, Codex CLI"
          },
          {
            "الخيار": "الخطط والأرصدة",
            "طريقة الحصول عليه": "[open-creator.ai](https://www.open-creator.ai/pricing)"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول عليه": "[open-creator.ai](https://www.open-creator.ai)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[GitHub](https://github.com/krillinai/OpenCreator/blob/master/docs/ar/README.md)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول عليه": "لم يُعثر عليها في الموقع ولا المستودع"
          }
        ],
        "note": "يمنح وضع تسجيل الدخول 100 رصيد تجريبي، ويستخدم الوضع المحلي تسجيل دخول ChatGPT أو مفتاح Codex أو مزوّداً متوافقاً مع OpenAI."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات المذكورة في المصادر",
        "content": [
          "**كما يعلنها المشروع، ولم يُختبر أي منها.**"
        ],
        "items": [
          "**ترجمة الفيديو.** ترجمة ثنائية اللغة ومحرر موجي ودبلجة بالذكاء الاصطناعي وتصدير 9:16.",
          "**تفريغ محلي.** faster-whisper أو WhisperKit أو whisper.cpp أو خادم FunASR تشغّله، حيثما يتوفر.",
          "**الأصوات.** تحويل النص إلى كلام، ومنه Edge TTS دون مفتاح.",
          "**التوسعة.** Skills وMCP الأصلي في Codex، وواجهة بـ43 لغة."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تبقى المشاريع والوسائط افتراضياً على حاسوبك، لكن بيانات الاستخدام وطلبات المزوّدين تغادره.** يرسل [كود القياس](https://github.com/krillinai/OpenCreator/blob/master/apps/desktop/src/main/telemetry.ts) معرّف التثبيت وعدد مرات التشغيل ودقائق النشاط وإصدار التطبيق ونظام التشغيل، إضافة إلى أحداث المهام التي قد تتضمن معرّف حساب.",
          "أوقفه من الإعدادات عبر «Send data to help us improve». ويرسل التفريغ والترجمة والتوليد السحابي المحتوى اللازم إلى المزوّد الذي تستخدمه."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تعثر PromptQuorum على سياسة خصوصية ولم تفحص حركة الشبكة."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**صنّاع المحتوى** الذين يعرّبون الفيديو ويريدون تحرير الترجمة والدبلجة.",
          "**مستخدمو Codex أو واجهات متوافقة مع OpenAI** الراغبون في واجهة مرئية.",
          "**المهتمون بالخصوصية** فقط بعد إيقاف الإرسال واستخدام التفريغ المحلي."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "الحدود والأسئلة المفتوحة",
        "items": [
          "**الحقوق.** التنزيل وإعادة الاستخدام يتوقفان على شروط المنصات وحقوق النشر، وهي مسؤوليتك.",
          "**Linux.** لا يظهر مثبّت لسطح المكتب، وتتوفر ملفات سطر الأوامر والخادم لنظام Linux.",
          "**الاعتماد على السحابة.** تستدعي ميزات التوليد نماذج مستضافة.",
          "**السياسات.** لم يُعثر على سياسة خصوصية ولا شروط استخدام."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[VideoLingo](/ar/power-local-llm/videolingo-review)",
            "المنصات": "Windows / macOS / Linux",
            "الترخيص": "Apache-2.0",
            "الفرق الرئيسي": "ترجمة فيديو بترجمة ثنائية اللغة ودبلجة اختيارية وتعرّف محلي على الكلام"
          },
          {
            "التطبيق": "[pyVideoTrans](/ar/power-local-llm/pyvideotrans-review)",
            "المنصات": "Windows / macOS / Linux",
            "الترخيص": "GPL-3.0",
            "الفرق الرئيسي": "مسار دبلجة بمحركات محلية أو سحابية"
          },
          {
            "التطبيق": "[SmartSub](/ar/power-local-llm/smartsub-review)",
            "المنصات": "Windows / macOS / Linux",
            "الترخيص": "MIT",
            "الفرق الرئيسي": "ترجمة ودبلجة لسطح المكتب مع تفريغ Whisper محلي"
          }
        ],
        "note": "راجع صفحة كل مشروع للتفاصيل؛ لم تُجرَ مقارنة باختبار."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل OpenCreator مجاني؟",
            "a": "الشيفرة بترخيص Apache 2.0 ويعمل التطبيق بمفاتيحك. وتتطلب النماذج السحابية الرسمية أرصدة بعد التجربة."
          },
          {
            "q": "هل هو نفسه KrillinAI؟",
            "a": "كان المشروع يُعرف باسم KrillinAI، وما زالت إصدارات سطر الأوامر والخادم باسم KrillinAI تُنشر."
          },
          {
            "q": "هل يمكنني إيقاف إرسال البيانات؟",
            "a": "نعم، عبر «Send data to help us improve» في الإعدادات."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يستحق OpenCreator النظر إن أردت الترجمة والترجمة النصية والدبلجة في تطبيق واحد ولا تمانع اختيار المزوّدين. أوقف إرسال البيانات إن شئت، وفرّغ اللقطات الحساسة محلياً، وتحقّق من حقوق ما تنزّله."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[OpenCreator README](https://github.com/krillinai/OpenCreator#readme) — الميزات والأوضاع وأداة التنزيل والرعاة والخصوصية",
          "[settings-store.ts](https://github.com/krillinai/OpenCreator/blob/master/apps/desktop/src/main/settings-store.ts) — الإعدادات الافتراضية",
          "[telemetry.ts](https://github.com/krillinai/OpenCreator/blob/master/apps/desktop/src/main/telemetry.ts) — ما يرسله قياس الاستخدام",
          "[Release v3.3.9](https://github.com/krillinai/OpenCreator/releases/tag/v3.3.9) — الإصدار والتاريخ والمثبّتات",
          "[Pricing page](https://www.open-creator.ai/pricing) — الخطط والأرصدة",
          "[Issue 381](https://github.com/krillinai/OpenCreator/issues/381) — بلاغ بدء التشغيل على Windows"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[VideoLingo](/ar/power-local-llm/videolingo-review) — ترجمة فيديو بترجمة ثنائية اللغة ودبلجة اختيارية وتعرّف محلي على الكلام.",
          "[pyVideoTrans](/ar/power-local-llm/pyvideotrans-review) — مسار دبلجة بمحركات محلية أو سحابية.",
          "[SmartSub](/ar/power-local-llm/smartsub-review) — ترجمة ودبلجة لسطح المكتب مع تفريغ Whisper محلي.",
          "[دليل برامج النماذج اللغوية المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "OpenCreator 리뷰: 사용 데이터 전송이 기본입니다",
    "seoTitle": "OpenCreator 리뷰: 사용 데이터 전송이 기본입니다",
    "intro": "OpenCreator(옛 KrillinAI)는 영상 번역, 자막, 더빙, 다운로드, 생성을 위한 Apache 2.0 데스크톱 스튜디오입니다. 이 리뷰는 2026년 12월 25일에 확인한 [README](https://github.com/krillinai/OpenCreator/blob/master/docs/ko/README.md), 소스 코드, 릴리스 페이지를 바탕으로 합니다. PromptQuorum은 설치하거나 시험하지 않았습니다.",
    "metaDescription": "OpenCreator는 영상 번역, 자막, 더빙을 하는 데스크톱 앱입니다. 소스 코드상 사용 데이터 전송이 기본으로 켜져 있으니 설정을 먼저 확인하세요.",
    "twitterDescription": "OpenCreator 리뷰: 오픈소스 영상 번역 스튜디오. 소스 코드에서 사용 데이터 전송이 기본으로 켜져 있습니다.",
    "audience": "macOS나 Windows에서 영상을 번역, 자막, 더빙하며 앱이 무엇을 보내고 어떤 클라우드 모델을 호출하는지 알고 싶은 제작자에게 맞습니다.",
    "readTime": "7분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "opencreator 영상 번역",
    "targetKeywords": [
      "opencreator 영상 번역",
      "opencreator 리뷰",
      "krillinai opencreator",
      "opencreator 텔레메트리",
      "오픈소스 영상 더빙 앱"
    ],
    "current_models_mentioned": [
      "Whisper",
      "FunASR"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenCreator는 KrillinAI 프로젝트의 로컬 우선 창작 앱으로 영상 번역, 자막, 더빙, AI 생성을 처리합니다.** **데스크톱 소스 코드는 사용 데이터 전송을 기본으로 켜 두며 설정에서 끌 수 있습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "OpenCreator는 로컬 모델로 쓸 수 있나요?",
        "answer": "일부 가능합니다. README는 로컬 음성 인식 엔진과 OpenAI 호환 공급자를 소개하지만 영상·이미지 생성은 클라우드 모델을 사용합니다.",
        "bullets": [
          "버전 3.3.9, 2026년 12월 25일 공개.",
          "Apache 2.0 라이선스.",
          "macOS와 Windows x64 설치 파일.",
          "자신의 키를 쓰면 무료이며 유료 요금제와 크레딧이 있습니다."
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
        "label": "OpenCreator 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "OpenCreator란 무엇입니까?",
        "anchor": "what-is-opencreator"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "출처에 명시된 기능",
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
        "label": "한계와 미확인 사항",
        "anchor": "limits"
      },
      {
        "label": "경쟁 제품과 대안",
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
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "OpenCreator는 영상을 번역 자막이나 더빙으로 바꾸고 다운로드·생성 도구도 갖춘 데스크톱 작업 환경입니다."
          },
          {
            "type": "plain-terms",
            "text": "영상이나 링크를 넣고 언어와 목소리를 고른 뒤 자막을 고쳐 내보냅니다."
          }
        ],
        "items": [
          "유지 관리: 3.3.9와 최신 커밋은 2026년 12월 25일이므로 방치 경고는 해당되지 않습니다.",
          "번역: README에 따르면 원본 123개 언어와 대상 124개 옵션이며 지원 범위는 모델에 따라 다릅니다.",
          "음성 인식: Whisper 또는 FunASR, 가능한 경우 로컬 엔진.",
          "추가 기능: 영상 다운로더, 음성 합성, 영상·이미지 생성, Skills와 MCP."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "로컬 저장이 오프라인을 뜻하지는 않습니다. 요청에 필요한 내용은 선택한 공급자에게 전송됩니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "OpenCreator 설치 전에",
        "content": "**비공개 영상을 처리하기 전에 데이터 설정을 확인하고 공급자를 고르세요.**",
        "items": [
          "README의 개인정보 항목에 없는 내용: [기본 설정](https://github.com/krillinai/OpenCreator/blob/master/apps/desktop/src/main/settings-store.ts)은 사용 데이터 전송을 켜며, 공식 빌드는 \"Send data to help us improve\"를 끌 때까지 개발사 서버로 데이터를 보냅니다.",
          "추가 비용과 위험: 공식 클라우드 모델은 체험 크레딧 이후 유료이며, 본인 API 키는 공급자가 청구합니다. README에는 영상 API와 프록시 서비스 등 유료 후원사도 있습니다.",
          "알려진 한계: [열려 있는 사용자 보고](https://github.com/krillinai/OpenCreator/issues/381)는 Windows x64의 3.3.3과 3.3.4에서 시작 시 멈춤을 설명합니다. 수정 확인은 찾지 못했습니다.",
          "대안: 자막과 더빙만 필요하면 [VideoLingo](/ko/power-local-llm/videolingo-review) 또는 [SmartSub](/ko/power-local-llm/smartsub-review)가 있습니다.",
          "이 페이지가 더하는 점: 기본 데이터 설정, 두 가지 로그인 방식, 로컬 옵션을 한곳에 정리했습니다."
        ],
        "note": "2026년 12월 25일에 확인했으며, PromptQuorum은 OpenCreator를 시험하지 않았습니다."
      },
      "overview": {
        "id": "what-is-opencreator",
        "title": "OpenCreator란 무엇입니까?",
        "content": [
          "**OpenCreator는 Codex CLI 에이전트를 기반으로 한 오픈소스 AI 창작 스튜디오입니다.** 시각 작업 화면과 채팅 에이전트가 같은 프로젝트를 다룹니다.",
          "10개 플랫폼의 영상 분석과 다운로드, 음성 인식, 자막 번역과 편집, 더빙, 클립 추출, 영상·이미지 생성을 지원합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**데스크톱 앱은 무료로 받으며, 로그인 모드와 로컬 모드 중에서 고릅니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "macOS (Apple Silicon 또는 Intel)",
            "받는 방법": "[OpenCreator 3.3.9](https://github.com/krillinai/OpenCreator/releases/tag/v3.3.9) (`.dmg`)"
          },
          {
            "항목": "Windows x64",
            "받는 방법": "[OpenCreator 3.3.9](https://github.com/krillinai/OpenCreator/releases/tag/v3.3.9) (`.exe`)"
          },
          {
            "항목": "소스에서 실행",
            "받는 방법": "Node.js 22+, pnpm 9.15.0, Codex CLI"
          },
          {
            "항목": "요금제와 크레딧",
            "받는 방법": "[open-creator.ai](https://www.open-creator.ai/pricing)"
          },
          {
            "항목": "공식 웹사이트",
            "받는 방법": "[open-creator.ai](https://www.open-creator.ai)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GitHub](https://github.com/krillinai/OpenCreator/blob/master/docs/ko/README.md)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "웹사이트와 저장소에서 찾지 못함"
          }
        ],
        "note": "로그인 모드는 체험 크레딧 100을 주며, 로컬 모드는 ChatGPT 로그인, Codex API 키 또는 OpenAI 호환 공급자를 씁니다."
      },
      "features": {
        "id": "key-features",
        "title": "출처에 명시된 기능",
        "content": [
          "**프로젝트가 밝힌 기능이며 시험하지 않았습니다.**"
        ],
        "items": [
          "**영상 번역.** 이중 자막, 파형 자막 편집기, AI 더빙, 9:16 내보내기.",
          "**로컬 음성 인식.** faster-whisper, WhisperKit, whisper.cpp 또는 직접 실행하는 FunASR 서버(가능한 경우).",
          "**음성.** 키 없이 쓰는 Edge TTS를 포함한 음성 합성.",
          "**확장.** Skills와 Codex 기본 MCP, 43개 언어 화면."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**프로젝트와 미디어는 기본적으로 내 컴퓨터에 남지만 사용 데이터와 공급자 요청은 밖으로 나갑니다.** [텔레메트리 코드](https://github.com/krillinai/OpenCreator/blob/master/apps/desktop/src/main/telemetry.ts)는 설치 ID, 실행 횟수, 사용 시간, 앱 버전, 운영체제와 계정 ID가 포함될 수 있는 작업 이벤트를 보냅니다.",
          "설정의 \"Send data to help us improve\"에서 끄세요. 클라우드 음성 인식, 번역, 생성은 필요한 내용을 사용 중인 공급자에게 보냅니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 개인정보 처리방침을 찾지 못했으며 네트워크 트래픽을 조사하지 않았습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**제작자**: 영상 현지화에 자막 편집과 더빙이 필요할 때.",
          "**Codex나 OpenAI 호환 API 사용자**: 시각적 화면을 원할 때.",
          "**개인정보를 중시하는 사용자**: 전송을 끄고 로컬 음성 인식을 쓸 때만."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "한계와 미확인 사항",
        "items": [
          "**권리.** 다운로드와 재사용은 플랫폼 약관과 저작권에 달려 있으며 사용자 책임입니다.",
          "**Linux.** 데스크톱 설치 파일은 안내되지 않으며 CLI·서버 바이너리는 Linux를 지원합니다.",
          "**클라우드 의존.** 생성 기능은 호스팅 모델을 호출합니다.",
          "**정책 문서.** 개인정보 처리방침과 이용약관을 찾지 못했습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[VideoLingo](/ko/power-local-llm/videolingo-review)",
            "플랫폼": "Windows / macOS / Linux",
            "라이선스": "Apache-2.0",
            "주요 차이": "이중 자막, 선택적 더빙, 로컬 음성 인식을 갖춘 영상 번역"
          },
          {
            "앱": "[pyVideoTrans](/ko/power-local-llm/pyvideotrans-review)",
            "플랫폼": "Windows / macOS / Linux",
            "라이선스": "GPL-3.0",
            "주요 차이": "로컬 또는 클라우드 엔진을 쓰는 더빙 파이프라인"
          },
          {
            "앱": "[SmartSub](/ko/power-local-llm/smartsub-review)",
            "플랫폼": "Windows / macOS / Linux",
            "라이선스": "MIT",
            "주요 차이": "로컬 Whisper 음성 인식을 쓰는 데스크톱 자막·번역·더빙 도구"
          }
        ],
        "note": "자세한 내용은 각 프로젝트 페이지에서 확인하세요. 비교 시험은 하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "OpenCreator는 무료인가요?",
            "a": "코드는 Apache 2.0이며 본인 키로 동작합니다. 공식 클라우드 모델은 체험 후 크레딧이 필요합니다."
          },
          {
            "q": "KrillinAI와 같은 것인가요?",
            "a": "프로젝트의 이전 이름이 KrillinAI이며, KrillinAI CLI와 서버 빌드는 계속 배포됩니다."
          },
          {
            "q": "사용 데이터 전송을 끌 수 있나요?",
            "a": "네. 설정의 \"Send data to help us improve\"에서 끕니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "번역, 자막, 더빙을 한 데스크톱 앱에서 하고 공급자를 직접 고를 수 있다면 OpenCreator를 살펴볼 만합니다. 전송을 원치 않으면 설정을 끄고, 민감한 영상은 로컬에서 음성 인식하며, 받은 영상의 권리를 확인하세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[OpenCreator README](https://github.com/krillinai/OpenCreator#readme) — 기능, 모드, 다운로더, 후원사, 개인정보 항목",
          "[settings-store.ts](https://github.com/krillinai/OpenCreator/blob/master/apps/desktop/src/main/settings-store.ts) — 기본 설정",
          "[telemetry.ts](https://github.com/krillinai/OpenCreator/blob/master/apps/desktop/src/main/telemetry.ts) — 사용 데이터 전송 내용",
          "[Release v3.3.9](https://github.com/krillinai/OpenCreator/releases/tag/v3.3.9) — 버전, 날짜, 설치 파일",
          "[Pricing page](https://www.open-creator.ai/pricing) — 요금제와 크레딧",
          "[Issue 381](https://github.com/krillinai/OpenCreator/issues/381) — Windows 시작 보고"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[VideoLingo](/ko/power-local-llm/videolingo-review) — 이중 자막, 선택적 더빙, 로컬 음성 인식을 갖춘 영상 번역.",
          "[pyVideoTrans](/ko/power-local-llm/pyvideotrans-review) — 로컬 또는 클라우드 엔진을 쓰는 더빙 파이프라인.",
          "[SmartSub](/ko/power-local-llm/smartsub-review) — 로컬 Whisper 음성 인식을 쓰는 데스크톱 자막·번역·더빙 도구.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  },
}
