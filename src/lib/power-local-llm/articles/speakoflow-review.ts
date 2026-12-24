// SpeakoFlow Review: free open-source dictation and voice assistant app for Windows, macOS and Linux (local by default, optional cloud providers with your own key)
// Slug: speakoflow-review
// Facts read 2026-12-24 from the GitHub repository AbhishekBarali/SpeakoFlow (README, LICENSE, CHANGELOG, GitHub API: release v2.2.0 published 2026-10-21, newest commit on main 2026-10-31,
// repository created 2026-06-17), the official website www.speakoflow.com (home) and its privacy details page /docs/reference/privacy. Not hands-on tested, no network capture.
// Stale-project warning is OFF (release 2.2.0 on 2026-10-21, last commit on main 2026-10-31, 54 days before 2026-12-24; other branches were pushed up to 2026-12-02).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/speakoflow-review-hero-en.webp",
    "title": "SpeakoFlow Review: Open-Source Dictation and Voice Assistant",
    "seoTitle": "SpeakoFlow Review: Open-Source Dictation and Assistant",
    "intro": "SpeakoFlow is an open-source desktop app for Windows, macOS and Linux that types what you say into any app and answers spoken questions; its maker calls it free. This review covers features, privacy limits, install notes and alternatives.",
    "metaDescription": "SpeakoFlow is an open-source dictation and voice assistant app for Windows, Mac and Linux, free and local by default per the maker. Features, limits.",
    "twitterDescription": "SpeakoFlow review: open-source dictation, voice assistant and meeting notes for Windows, Mac and Linux, free per the maker. Sources checked, not hands-on tested.",
    "audience": "People on Windows, Mac or Linux who want to dictate into any app, ask a voice assistant questions or record meetings, and who want to know what stays on the computer and what needs a cloud key.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "speakoflow review",
    "targetKeywords": [
      "speakoflow review",
      "free open source dictation app",
      "offline voice dictation windows mac linux",
      "open source voice dictation alternative",
      "speakoflow voice assistant privacy"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**According to its maker, SpeakoFlow is a free, open-source desktop app that turns speech into text in any app and adds a voice assistant and meeting notes.** It runs on Windows, macOS and Linux and is MIT-licensed. The maker says speech is transcribed on your own computer by default, and cloud services stay off until you add your own API key. This review is based on the repository, the website and the privacy page, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does SpeakoFlow send my voice to the cloud?",
        "answer": "Not by default, according to the maker. The website and README say speech is transcribed on your computer unless you pick a cloud service, and that there is no telemetry, analytics or account. Cloud speech, assistant and web search providers receive data only after you add your own key.",
        "bullets": [
          "Free and MIT-licensed, according to the repository.",
          "Windows, macOS (Apple silicon and Intel) and Linux.",
          "Latest release read: 2.2.0, published on 21 October 2026."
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
        "label": "Get SpeakoFlow",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What SpeakoFlow Does",
        "anchor": "what-is-speakoflow"
      },
      {
        "label": "Models and Limits",
        "anchor": "model-and-limits"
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
            "text": "According to its maker, SpeakoFlow is a free, open-source desktop app for Windows, macOS and Linux that types your speech into any app and adds a voice assistant."
          },
          {
            "type": "plain-terms",
            "text": "You hold a shortcut, speak, and the text appears at your cursor; other shortcuts ask the assistant a question, start a spoken conversation or record a meeting, according to the maker."
          }
        ],
        "items": [
          "According to the maker, speech models run on the computer by default; cloud speech, assistant and voice providers are optional and need your own API key.",
          "Three shortcuts: dictate, ask the assistant, and a hands-free spoken conversation; meeting notes are marked beta.",
          "Optional extras, all off by default per the maker: AI cleanup, screen vision, web search and memory.",
          "The Windows and macOS installers are not signed by a known publisher yet, according to the README; macOS needs a one-time Terminal command.",
          "Latest release read: 2.2.0, published on 21 October 2026; last commit on the main branch on 31 October 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get SpeakoFlow",
        "content": [
          "**Install SpeakoFlow from the official website or from the GitHub release page.** The 2.2.0 release has disk images for Apple silicon and Intel Macs, a Windows installer (.exe and .msi) and AppImage and .deb packages for Linux."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[speakoflow.com](https://www.speakoflow.com)"
          },
          {
            "Item": "Downloads (all platforms)",
            "Link": "[SpeakoFlow releases](https://github.com/AbhishekBarali/SpeakoFlow/releases)"
          },
          {
            "Item": "Source code",
            "Link": "[SpeakoFlow on GitHub](https://github.com/AbhishekBarali/SpeakoFlow)"
          },
          {
            "Item": "Documentation",
            "Link": "[SpeakoFlow docs](https://www.speakoflow.com/docs)"
          },
          {
            "Item": "Privacy details",
            "Link": "[Privacy details](https://www.speakoflow.com/docs/reference/privacy)"
          }
        ],
        "note": "The README also lists an Arch Linux package (speakoflow-bin in the AUR). According to the README, the Windows and macOS builds are not signed by a known publisher yet: Windows may show a SmartScreen notice, and macOS needs a one-time Terminal command to clear the quarantine flag. Read the install notes in the README before you decide."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "SpeakoFlow"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "SpeakoFlow": "2.2.0"
          },
          {
            "Attribute": "Released",
            "SpeakoFlow": "21 October 2026"
          },
          {
            "Attribute": "Last commit (main)",
            "SpeakoFlow": "31 October 2026"
          },
          {
            "Attribute": "Licence",
            "SpeakoFlow": "MIT"
          },
          {
            "Attribute": "Platform",
            "SpeakoFlow": "Windows, macOS, Linux"
          },
          {
            "Attribute": "Processing (per the maker)",
            "SpeakoFlow": "Local by default; cloud optional"
          },
          {
            "Attribute": "Price (per the maker)",
            "SpeakoFlow": "Free"
          },
          {
            "Attribute": "Maker",
            "SpeakoFlow": "Abhishek Barali (individual developer)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-speakoflow",
        "title": "What SpeakoFlow Does",
        "content": [
          "**According to the README, SpeakoFlow types what you say into the app you are using and adds a voice assistant on top.** You hold a keyboard shortcut, speak, and the text appears at the cursor in any app that accepts text. A second shortcut asks the assistant a question about selected text, and a third starts a hands-free spoken conversation.",
          "The README lists more: meeting recording with a live transcript and notes (marked beta), AI cleanup that removes filler words, a custom dictionary, translation to English with some models, a history with playback and an interface in 20 languages. Screen vision, web search and memory are off until you switch them on.",
          "The dictation core comes from the open-source [Handy](/power-local-llm/handy-review) project, used under the MIT licence; the assistant, conversations, meetings, screen vision and memory are SpeakoFlow's own, according to the README."
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "Models and Limits",
        "content": [
          "**SpeakoFlow lets each job run on your computer or with a provider you choose.** The README lists local models for speech, the assistant and spoken replies, and cloud providers that use your own API key."
        ],
        "columns": [
          "Item",
          "What the project says",
          "Limit"
        ],
        "rows": [
          {
            "Item": "Speech models",
            "What the project says": "69 in the catalog, e.g. Parakeet, Whisper",
            "Limit": "Accuracy and model licences not checked here"
          },
          {
            "Item": "Languages",
            "What the project says": "Whisper 99; Nemotron 28 with auto-detect",
            "Limit": "Accuracy per language not tested"
          },
          {
            "Item": "Assistant",
            "What the project says": "Built-in llama.cpp, Ollama, LM Studio or a cloud key",
            "Limit": "Cloud providers receive your questions"
          },
          {
            "Item": "Hardware",
            "What the project says": "GPU or CPU; Intel Macs run on the CPU only",
            "Limit": "No RAM figure stated"
          },
          {
            "Item": "AI cleanup",
            "What the project says": "SpeakoFlow Mini, 795 MB download, local",
            "Limit": "English only for now; off by default"
          },
          {
            "Item": "Meetings (beta)",
            "What the project says": "Microphone and computer audio as two streams",
            "Limit": "macOS needs a virtual audio device"
          },
          {
            "Item": "Devices",
            "What the project says": "Windows, macOS, Linux",
            "Limit": "No iOS or Android app listed"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**According to the maker, speech is transcribed on the computer by default, the app has no telemetry, analytics or account, and data leaves the computer only for services you set up.** PromptQuorum did not inspect the traffic."
        ],
        "items": [
          "The privacy page says a cloud speech service receives recordings only if you pick one instead of a local model, and a remote assistant provider receives your questions, selected text and conversation context.",
          "According to the privacy page, screenshots leave the computer only if screen vision is on (off by default) and the model asks for one; web search queries go to your chosen search provider only if you turn web search on.",
          "According to the privacy page, meeting transcripts go to a remote model only when you generate notes or ask about a meeting with a remote provider.",
          "Update checks are on by default and read a file on GitHub Releases without personal data, per the privacy page; you can turn them off in Settings. Model downloads come from hosts such as Hugging Face or GitHub.",
          "API keys are stored in the operating system's credential store; on a headless Linux machine without Secret Service they are kept as plain text in the settings file, according to the privacy page.",
          "The privacy page gives no company address, country or contact beyond the in-app feedback dialog, and says feedback you send is handled by a service on Cloudflare Workers."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dictation and meeting recording can capture other people's voices. According to the README, no bot joins a meeting, so other participants may not know that a recording is running. Whether you must inform them or obtain consent depends on your country and your workplace rules, and you are responsible for that. This is general information, not legal advice."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SpeakoFlow vs. Alternatives",
        "content": [
          "These dictation and speech-to-text tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price per the makers"
        ],
        "rows": [
          {
            "Tool": "SpeakoFlow",
            "Pick it when": "You want dictation plus an assistant and meeting notes",
            "Price per the makers": "Free"
          },
          {
            "Tool": "[Handy](/power-local-llm/handy-review)",
            "Pick it when": "You only need push-to-talk dictation",
            "Price per the makers": "Free"
          },
          {
            "Tool": "[Superwhisper](/power-local-llm/superwhisper-review)",
            "Pick it when": "You want phone apps and accept paid plans",
            "Price per the makers": "Freemium"
          },
          {
            "Tool": "[Vibe](/power-local-llm/vibe-transcribe-review)",
            "Pick it when": "You mainly transcribe audio and video files",
            "Price per the makers": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is SpeakoFlow free?",
            "a": "Yes, according to the maker. The website says there is no paid plan, trial, word cap or account, and the repository is MIT-licensed. The README roadmap lists an optional cloud account and subscription as ideas, not promises, and says local stays the default."
          },
          {
            "q": "Does SpeakoFlow work offline?",
            "a": "According to the maker, yes: speech, cleanup and the assistant can run offline with local models once the models are downloaded. Update checks, model downloads and any cloud provider need the network."
          },
          {
            "q": "Which languages does SpeakoFlow support?",
            "a": "The README names Whisper models for 99 languages and Nemotron for 28 languages with automatic detection, plus an interface in 20 languages. SpeakoFlow Mini cleanup handles English for now. PromptQuorum did not test accuracy per language."
          },
          {
            "q": "Does SpeakoFlow need a GPU?",
            "a": "No GPU requirement is stated. The README says transcription runs on a graphics card or processor, and that the Intel Mac build runs on the processor only, which is slower. Linux packages need glibc 2.39 or newer."
          },
          {
            "q": "Why does macOS say SpeakoFlow is damaged?",
            "a": "According to the README, the app is not signed by Apple yet, so macOS shows that message although the app is not damaged; the README gives a one-time Terminal command to clear it. The roadmap lists code signing as planned. Download only from the official website or the release page."
          },
          {
            "q": "Can SpeakoFlow record meetings?",
            "a": "Yes, as a beta feature according to the README: it records the microphone and the computer audio as two streams and writes notes afterwards. On macOS, recording the other side of a call needs a virtual audio device such as BlackHole. Tell participants where the law or your employer requires it."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "SpeakoFlow suits people who want open-source dictation, which the maker describes as free, with an optional voice assistant and meeting notes on Windows, Mac or Linux, and with the speech models running on their own computer by default, according to the maker.",
          "The reservations: PromptQuorum did not test speed or accuracy; the project is young (the repository was created in June 2026) and led by an individual developer whose pages name no company or country; the Windows and macOS installers are unsigned, according to the README; and any cloud provider you connect receives your data under its own terms."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/AbhishekBarali/SpeakoFlow) — README, licence and roadmap.",
          "[Releases](https://github.com/AbhishekBarali/SpeakoFlow/releases) — version 2.2.0.",
          "[Changelog](https://github.com/AbhishekBarali/SpeakoFlow/blob/main/CHANGELOG.md) — changes in 2.2.0.",
          "[Privacy details](https://www.speakoflow.com/docs/reference/privacy) — data handling.",
          "[Website](https://www.speakoflow.com) — features and downloads."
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
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/speakoflow-review-hero-de.webp",
    "title": "SpeakoFlow Test: Open-Source-Diktieren und Sprachassistent",
    "seoTitle": "SpeakoFlow Test: Open-Source-Diktieren und Assistent",
    "intro": "SpeakoFlow ist eine Open-Source-Desktop-App für Windows, macOS und Linux, die Gesprochenes in jede App tippt und gesprochene Fragen beantwortet; der Hersteller nennt sie kostenlos. Der Test behandelt Funktionen, Datenschutzgrenzen, Installation und Alternativen.",
    "metaDescription": "SpeakoFlow: Open-Source-App für Diktat und Sprachassistent (Windows, Mac, Linux), laut Hersteller kostenlos und standardmäßig lokal. Funktionen, Grenzen.",
    "twitterDescription": "SpeakoFlow im Test: Open-Source-Diktieren, Sprachassistent und Meeting-Notizen für Windows, Mac und Linux, laut Hersteller kostenlos. Quellen geprüft, nicht praktisch getestet.",
    "audience": "Nutzer von Windows, Mac oder Linux, die in jede App diktieren, einem Sprachassistenten Fragen stellen oder Meetings aufnehmen möchten und wissen wollen, was auf dem Rechner bleibt und was einen Cloud-Schlüssel braucht.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "speakoflow review",
    "targetKeywords": [
      "speakoflow test",
      "kostenlose open source diktier app",
      "offline sprachdiktat windows mac linux",
      "open source sprachdiktat alternative",
      "speakoflow sprachassistent datenschutz"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Laut Hersteller ist SpeakoFlow eine kostenlose Open-Source-Desktop-App, die Sprache in jeder App in Text umwandelt und einen Sprachassistenten sowie Meeting-Notizen hinzufügt.** Sie läuft unter Windows, macOS und Linux und steht unter der MIT-Lizenz. Der Hersteller sagt, Sprache werde standardmäßig auf Ihrem eigenen Rechner transkribiert, und Cloud-Dienste blieben aus, bis Sie einen eigenen API-Schlüssel eintragen. Der Test beruht auf Repository, Website und Datenschutzseite, nicht auf praktischem Testen.",
    "quickAnswerTop": {
      "de": {
        "question": "Sendet SpeakoFlow meine Stimme in die Cloud?",
        "answer": "Standardmäßig nicht, laut Hersteller. Website und README sagen, Sprache werde auf Ihrem Rechner transkribiert, solange Sie keinen Cloud-Dienst wählen, und es gebe keine Telemetrie, Analysen oder ein Konto. Anbieter für Cloud-Sprache, Assistent und Websuche erhalten Daten erst, nachdem Sie einen eigenen Schlüssel eintragen.",
        "bullets": [
          "Kostenlos und unter MIT-Lizenz, laut Repository.",
          "Windows, macOS (Apple Silicon und Intel) und Linux.",
          "Gelesene aktuelle Version: 2.2.0, veröffentlicht am 21. Oktober 2026."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "SpeakoFlow holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was SpeakoFlow kann",
        "anchor": "what-is-speakoflow"
      },
      {
        "label": "Modelle und Grenzen",
        "anchor": "model-and-limits"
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
            "text": "Laut Hersteller ist SpeakoFlow eine kostenlose Open-Source-Desktop-App für Windows, macOS und Linux, die Ihre Sprache in jede App tippt und einen Sprachassistenten bietet."
          },
          {
            "type": "plain-terms",
            "text": "Sie halten ein Tastenkürzel gedrückt und sprechen, und der Text erscheint am Cursor; weitere Kürzel stellen dem Assistenten eine Frage, starten ein Gespräch oder nehmen ein Meeting auf, laut Hersteller."
          }
        ],
        "items": [
          "Laut Hersteller laufen die Sprachmodelle standardmäßig auf dem Rechner; Cloud-Anbieter für Sprache, Assistent und Stimme sind optional und brauchen Ihren eigenen API-Schlüssel.",
          "Drei Kürzel: diktieren, den Assistenten fragen und ein freihändiges Gespräch; Meeting-Notizen sind als Beta markiert.",
          "Optionale Extras, laut Hersteller alle standardmäßig aus: Textbereinigung (AI cleanup), Bildschirmerkennung, Websuche und Gedächtnis.",
          "Die Installer für Windows und macOS sind laut README noch nicht von einem bekannten Herausgeber signiert; unter macOS ist einmalig ein Terminal-Befehl nötig.",
          "Gelesene aktuelle Version: 2.2.0, veröffentlicht am 21. Oktober 2026; letzter Commit im Hauptzweig am 31. Oktober 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "SpeakoFlow bekommen",
        "content": [
          "**Installieren Sie SpeakoFlow von der offiziellen Website oder von der GitHub-Release-Seite.** Das Release 2.2.0 enthält Disk-Images für Macs mit Apple Silicon und Intel, einen Windows-Installer (.exe und .msi) sowie AppImage- und .deb-Pakete für Linux."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[speakoflow.com](https://www.speakoflow.com)"
          },
          {
            "Angebot": "Downloads (alle Plattformen)",
            "Link": "[SpeakoFlow releases](https://github.com/AbhishekBarali/SpeakoFlow/releases)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[SpeakoFlow on GitHub](https://github.com/AbhishekBarali/SpeakoFlow)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[SpeakoFlow docs](https://www.speakoflow.com/docs)"
          },
          {
            "Angebot": "Datenschutzangaben",
            "Link": "[Privacy details](https://www.speakoflow.com/docs/reference/privacy)"
          }
        ],
        "note": "Die README nennt außerdem ein Arch-Linux-Paket (speakoflow-bin im AUR). Laut README sind die Windows- und macOS-Builds noch nicht von einem bekannten Herausgeber signiert: Windows kann einen SmartScreen-Hinweis zeigen, und macOS braucht einmalig einen Terminal-Befehl, um die Quarantäne-Markierung zu entfernen. Lesen Sie die Installationshinweise in der README, bevor Sie sich entscheiden."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "SpeakoFlow"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "SpeakoFlow": "2.2.0"
          },
          {
            "Merkmal": "Veröffentlicht",
            "SpeakoFlow": "21. Oktober 2026"
          },
          {
            "Merkmal": "Letzter Commit (main)",
            "SpeakoFlow": "31. Oktober 2026"
          },
          {
            "Merkmal": "Lizenz",
            "SpeakoFlow": "MIT"
          },
          {
            "Merkmal": "Plattform",
            "SpeakoFlow": "Windows, macOS, Linux"
          },
          {
            "Merkmal": "Verarbeitung (laut Hersteller)",
            "SpeakoFlow": "Standardmäßig lokal; Cloud optional"
          },
          {
            "Merkmal": "Preis (laut Hersteller)",
            "SpeakoFlow": "Kostenlos"
          },
          {
            "Merkmal": "Hersteller",
            "SpeakoFlow": "Abhishek Barali (Einzelentwickler)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-speakoflow",
        "title": "Was SpeakoFlow kann",
        "content": [
          "**Laut README tippt SpeakoFlow Gesprochenes in die App, die Sie gerade nutzen, und ergänzt einen Sprachassistenten.** Sie halten ein Tastenkürzel gedrückt, sprechen, und der Text erscheint am Cursor in jeder App, die Text annimmt. Ein zweites Kürzel stellt dem Assistenten eine Frage zu markiertem Text, ein drittes startet ein freihändiges Sprachgespräch.",
          "Die README nennt weitere Funktionen: Meeting-Aufnahme mit Live-Transkript und Notizen (als Beta markiert), eine Textbereinigung (AI cleanup), die Füllwörter entfernt, ein eigenes Wörterbuch, Übersetzung ins Englische mit einigen Modellen, einen Verlauf mit Wiedergabe und eine Oberfläche in 20 Sprachen. Bildschirmerkennung, Websuche und Gedächtnis sind aus, bis Sie sie einschalten.",
          "Der Diktierkern stammt aus dem Open-Source-Projekt [Handy](/de/power-local-llm/handy-review) und wird unter der MIT-Lizenz verwendet; Assistent, Gespräche, Meetings, Bildschirmerkennung und Gedächtnis sind laut README eigene Entwicklungen von SpeakoFlow."
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "Modelle und Grenzen",
        "content": [
          "**SpeakoFlow lässt jede Aufgabe auf Ihrem Rechner oder bei einem Anbieter Ihrer Wahl laufen.** Die README nennt lokale Modelle für Sprache, Assistent und gesprochene Antworten sowie Cloud-Anbieter mit Ihrem eigenen API-Schlüssel."
        ],
        "columns": [
          "Punkt",
          "Laut Projekt",
          "Grenze"
        ],
        "rows": [
          {
            "Punkt": "Sprachmodelle",
            "Laut Projekt": "69 im Katalog, z. B. Parakeet, Whisper",
            "Grenze": "Genauigkeit und Modelllizenzen hier ungeprüft"
          },
          {
            "Punkt": "Sprachen",
            "Laut Projekt": "Whisper 99; Nemotron 28 mit Auto-Erkennung",
            "Grenze": "Genauigkeit je Sprache ungetestet"
          },
          {
            "Punkt": "Assistent",
            "Laut Projekt": "Integriertes llama.cpp, Ollama, LM Studio oder Cloud",
            "Grenze": "Cloud-Anbieter erhalten Ihre Fragen"
          },
          {
            "Punkt": "Hardware",
            "Laut Projekt": "GPU oder CPU; Intel-Macs nur mit CPU",
            "Grenze": "Keine RAM-Angabe"
          },
          {
            "Punkt": "Textbereinigung",
            "Laut Projekt": "SpeakoFlow Mini, 795 MB Download, lokal",
            "Grenze": "Bisher nur Englisch; standardmäßig aus"
          },
          {
            "Punkt": "Meetings (Beta)",
            "Laut Projekt": "Mikrofon und Rechner-Audio als zwei Spuren",
            "Grenze": "macOS braucht ein virtuelles Audiogerät"
          },
          {
            "Punkt": "Geräte",
            "Laut Projekt": "Windows, macOS, Linux",
            "Grenze": "Keine iOS- oder Android-App genannt"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Hersteller wird Sprache standardmäßig auf dem Rechner transkribiert, die App hat keine Telemetrie, keine Analysen und kein Konto, und Daten verlassen den Rechner nur für Dienste, die Sie selbst einrichten.** PromptQuorum hat den Datenverkehr nicht geprüft."
        ],
        "items": [
          "Die Datenschutzseite sagt, ein Cloud-Sprachdienst erhalte Aufnahmen nur, wenn Sie ihn statt eines lokalen Modells wählen, und ein entfernter Assistenten-Anbieter erhalte Ihre Fragen, markierten Text und den Gesprächskontext.",
          "Laut Datenschutzseite verlassen Screenshots den Rechner nur, wenn die Bildschirmerkennung an ist (standardmäßig aus) und das Modell einen anfordert; Suchanfragen gehen nur an Ihren gewählten Suchanbieter, wenn Sie die Websuche einschalten.",
          "Laut Datenschutzseite gehen Meeting-Transkripte nur dann an ein entferntes Modell, wenn Sie mit einem entfernten Anbieter Notizen erzeugen oder Fragen zu einem Meeting stellen.",
          "Update-Prüfungen sind standardmäßig an und lesen laut Datenschutzseite eine Datei auf GitHub Releases ohne persönliche Daten; Sie können sie in den Einstellungen abschalten. Modell-Downloads kommen von Hosts wie Hugging Face oder GitHub.",
          "API-Schlüssel liegen im Anmeldedatenspeicher des Betriebssystems; auf einem Linux-Rechner ohne Oberfläche und ohne Secret Service stehen sie laut Datenschutzseite im Klartext in der Einstellungsdatei.",
          "Die Datenschutzseite nennt weder Firmenadresse noch Land noch Kontakt außer dem Feedback-Dialog in der App und sagt, gesendetes Feedback verarbeite ein Dienst auf Cloudflare Workers."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diktieren und Meeting-Aufnahmen können fremde Stimmen erfassen. Laut README tritt kein Bot dem Meeting bei, daher wissen andere Teilnehmer womöglich nicht, dass aufgenommen wird. Ob Sie sie informieren oder eine Einwilligung einholen müssen, hängt von Ihrem Land und den Regeln Ihres Arbeitgebers ab, und dafür sind Sie selbst verantwortlich. Das ist eine allgemeine Information, keine Rechtsberatung."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SpeakoFlow im Vergleich",
        "content": [
          "Diese Diktier- und Spracherkennungs-Tools stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen, wenn",
          "Preis laut Hersteller"
        ],
        "rows": [
          {
            "Tool": "SpeakoFlow",
            "Wählen, wenn": "Sie Diktieren plus Assistent und Meeting-Notizen wollen",
            "Preis laut Hersteller": "Kostenlos"
          },
          {
            "Tool": "[Handy](/de/power-local-llm/handy-review)",
            "Wählen, wenn": "Sie nur Push-to-talk-Diktieren brauchen",
            "Preis laut Hersteller": "Kostenlos"
          },
          {
            "Tool": "[Superwhisper](/de/power-local-llm/superwhisper-review)",
            "Wählen, wenn": "Sie Smartphone-Apps wollen und Bezahlpläne akzeptieren",
            "Preis laut Hersteller": "Freemium"
          },
          {
            "Tool": "[Vibe](/de/power-local-llm/vibe-transcribe-review)",
            "Wählen, wenn": "Sie vor allem Audio- und Videodateien transkribieren",
            "Preis laut Hersteller": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist SpeakoFlow kostenlos?",
            "a": "Ja, laut Hersteller. Die Website sagt, es gebe weder einen Bezahlplan noch eine Testphase, ein Wortlimit oder ein Konto, und das Repository steht unter der MIT-Lizenz. Die Roadmap in der README nennt ein optionales Cloud-Konto mit Abo als Ideen, nicht als Versprechen, und sagt, lokal bleibe der Standard."
          },
          {
            "q": "Funktioniert SpeakoFlow offline?",
            "a": "Laut Hersteller ja: Sprache, Bereinigung und Assistent können mit lokalen Modellen offline laufen, sobald die Modelle heruntergeladen sind. Update-Prüfungen, Modell-Downloads und jeder Cloud-Anbieter brauchen das Netz."
          },
          {
            "q": "Welche Sprachen unterstützt SpeakoFlow?",
            "a": "Die README nennt Whisper-Modelle für 99 Sprachen und Nemotron für 28 Sprachen mit automatischer Erkennung sowie eine Oberfläche in 20 Sprachen. Die Bereinigung mit SpeakoFlow Mini beherrscht bisher Englisch. PromptQuorum hat die Genauigkeit je Sprache nicht getestet."
          },
          {
            "q": "Braucht SpeakoFlow eine GPU?",
            "a": "Eine GPU-Pflicht ist nicht angegeben. Die README sagt, die Transkription laufe auf Grafikkarte oder Prozessor, und der Intel-Mac-Build laufe nur auf dem Prozessor, was langsamer ist. Die Linux-Pakete brauchen glibc 2.39 oder neuer."
          },
          {
            "q": "Warum meldet macOS, SpeakoFlow sei beschädigt?",
            "a": "Laut README ist die App noch nicht von Apple signiert, daher zeigt macOS diese Meldung, obwohl die App nicht beschädigt ist; die README nennt einen einmaligen Terminal-Befehl dagegen. Die Roadmap führt Code-Signierung als geplant auf. Laden Sie nur von der offiziellen Website oder der Release-Seite herunter."
          },
          {
            "q": "Kann SpeakoFlow Meetings aufnehmen?",
            "a": "Ja, laut README als Beta-Funktion: Es nimmt Mikrofon und Rechner-Audio als zwei Spuren auf und schreibt danach Notizen. Unter macOS braucht die Aufnahme der Gegenseite ein virtuelles Audiogerät wie BlackHole. Informieren Sie Teilnehmer, wo Gesetz oder Arbeitgeber das verlangen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "SpeakoFlow eignet sich für Menschen, die Open-Source-Diktieren, das der Hersteller als kostenlos beschreibt, mit optionalem Sprachassistenten und Meeting-Notizen unter Windows, Mac oder Linux wollen, wobei die Sprachmodelle laut Hersteller standardmäßig auf dem eigenen Rechner laufen.",
          "Die Vorbehalte: PromptQuorum hat Tempo und Genauigkeit nicht getestet; das Projekt ist jung (das Repository entstand im Juni 2026) und wird von einem Einzelentwickler geleitet, dessen Seiten weder Firma noch Land nennen; die Windows- und macOS-Installer sind laut README unsigniert; und jeder Cloud-Anbieter, den Sie verbinden, erhält Ihre Daten nach seinen eigenen Bedingungen."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/AbhishekBarali/SpeakoFlow) — README, Lizenz und Roadmap.",
          "[Releases](https://github.com/AbhishekBarali/SpeakoFlow/releases) — Version 2.2.0.",
          "[Changelog](https://github.com/AbhishekBarali/SpeakoFlow/blob/main/CHANGELOG.md) — Änderungen in 2.2.0.",
          "[Privacy details](https://www.speakoflow.com/docs/reference/privacy) — Datenverarbeitung.",
          "[Website](https://www.speakoflow.com) — Funktionen und Downloads."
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
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/speakoflow-review-hero-es.webp",
    "title": "Reseña de SpeakoFlow: dictado de código abierto y asistente de voz",
    "seoTitle": "Reseña de SpeakoFlow: dictado abierto y asistente de voz",
    "intro": "SpeakoFlow es una app de escritorio de código abierto para Windows, macOS y Linux que escribe lo que dices en cualquier app y responde preguntas habladas; su creador la llama gratuita. La reseña cubre funciones, límites de privacidad, instalación y alternativas.",
    "metaDescription": "SpeakoFlow: app de código abierto de dictado y asistente de voz (Windows, Mac, Linux), gratuita y local por defecto según el creador. Funciones y límites.",
    "twitterDescription": "Reseña de SpeakoFlow: dictado, asistente de voz y notas de reuniones de código abierto para Windows, Mac y Linux, gratis según el creador. Fuentes revisadas, sin pruebas prácticas.",
    "audience": "Personas con Windows, Mac o Linux que quieren dictar en cualquier app, hacer preguntas a un asistente de voz o grabar reuniones, y que quieren saber qué se queda en el equipo y qué necesita una clave en la nube.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "speakoflow review",
    "targetKeywords": [
      "reseña speakoflow",
      "app de dictado gratis código abierto",
      "dictado por voz sin conexión windows mac linux",
      "alternativa dictado por voz código abierto",
      "speakoflow asistente de voz privacidad"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Según su creador, SpeakoFlow es una app de escritorio gratuita y de código abierto que convierte la voz en texto en cualquier app y añade un asistente de voz y notas de reuniones.** Funciona en Windows, macOS y Linux y tiene licencia MIT. El creador dice que la voz se transcribe por defecto en tu propio equipo y que los servicios en la nube permanecen desactivados hasta que añades tu propia clave de API. La reseña se basa en el repositorio, la web y la página de privacidad, no en pruebas prácticas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿SpeakoFlow envía mi voz a la nube?",
        "answer": "Por defecto no, según el creador. La web y el README dicen que la voz se transcribe en tu equipo salvo que elijas un servicio en la nube, y que no hay telemetría, analíticas ni cuenta. Los proveedores de voz, asistente y búsqueda web en la nube solo reciben datos después de que añadas tu propia clave.",
        "bullets": [
          "Gratis y con licencia MIT, según el repositorio.",
          "Windows, macOS (Apple silicon e Intel) y Linux.",
          "Última versión leída: 2.2.0, publicada el 21 de octubre de 2026."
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
        "label": "Obtener SpeakoFlow",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace SpeakoFlow",
        "anchor": "what-is-speakoflow"
      },
      {
        "label": "Modelos y límites",
        "anchor": "model-and-limits"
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
            "text": "Según su creador, SpeakoFlow es una app de escritorio gratuita y de código abierto para Windows, macOS y Linux que escribe tu voz en cualquier app y añade un asistente de voz."
          },
          {
            "type": "plain-terms",
            "text": "Mantienes pulsado un atajo, hablas y el texto aparece en el cursor; otros atajos hacen una pregunta al asistente, inician una conversación hablada o graban una reunión, según el creador."
          }
        ],
        "items": [
          "Según el creador, los modelos de voz se ejecutan por defecto en el equipo; los proveedores en la nube de voz, asistente y síntesis son opcionales y requieren tu propia clave de API.",
          "Tres atajos: dictar, preguntar al asistente y una conversación hablada sin manos; las notas de reuniones están marcadas como beta.",
          "Extras opcionales, todos desactivados por defecto según el creador: limpieza de texto (AI cleanup), visión de pantalla, búsqueda web y memoria.",
          "Según el README, los instaladores de Windows y macOS aún no están firmados por un editor conocido; en macOS hace falta un comando de Terminal una sola vez.",
          "Última versión leída: 2.2.0, publicada el 21 de octubre de 2026; último commit en la rama principal el 31 de octubre de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener SpeakoFlow",
        "content": [
          "**Instala SpeakoFlow desde la web oficial o desde la página de versiones de GitHub.** La versión 2.2.0 incluye imágenes de disco para Mac con Apple silicon e Intel, un instalador de Windows (.exe y .msi) y paquetes AppImage y .deb para Linux."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Web",
            "Enlace": "[speakoflow.com](https://www.speakoflow.com)"
          },
          {
            "Elemento": "Descargas (todas las plataformas)",
            "Enlace": "[SpeakoFlow releases](https://github.com/AbhishekBarali/SpeakoFlow/releases)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[SpeakoFlow on GitHub](https://github.com/AbhishekBarali/SpeakoFlow)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[SpeakoFlow docs](https://www.speakoflow.com/docs)"
          },
          {
            "Elemento": "Datos de privacidad",
            "Enlace": "[Privacy details](https://www.speakoflow.com/docs/reference/privacy)"
          }
        ],
        "note": "El README también menciona un paquete para Arch Linux (speakoflow-bin en el AUR). Según el README, las versiones de Windows y macOS aún no están firmadas por un editor conocido: Windows puede mostrar un aviso de SmartScreen y macOS necesita un comando de Terminal una sola vez para quitar la marca de cuarentena. Lee las notas de instalación del README antes de decidir."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "SpeakoFlow"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "SpeakoFlow": "2.2.0"
          },
          {
            "Atributo": "Publicada",
            "SpeakoFlow": "21 de octubre de 2026"
          },
          {
            "Atributo": "Último commit (main)",
            "SpeakoFlow": "31 de octubre de 2026"
          },
          {
            "Atributo": "Licencia",
            "SpeakoFlow": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "SpeakoFlow": "Windows, macOS, Linux"
          },
          {
            "Atributo": "Procesamiento (según el creador)",
            "SpeakoFlow": "Local por defecto; nube opcional"
          },
          {
            "Atributo": "Precio (según el creador)",
            "SpeakoFlow": "Gratis"
          },
          {
            "Atributo": "Creador",
            "SpeakoFlow": "Abhishek Barali (desarrollador individual)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-speakoflow",
        "title": "Qué hace SpeakoFlow",
        "content": [
          "**Según el README, SpeakoFlow escribe lo que dices en la app que estás usando y añade un asistente de voz.** Mantienes pulsado un atajo de teclado, hablas y el texto aparece en el cursor en cualquier app que acepte texto. Un segundo atajo hace una pregunta al asistente sobre el texto seleccionado y un tercero inicia una conversación hablada sin manos.",
          "El README enumera más funciones: grabación de reuniones con transcripción en vivo y notas (marcada como beta), limpieza de texto («AI cleanup») que quita muletillas, un diccionario propio, traducción al inglés con algunos modelos, un historial con reproducción y una interfaz en 20 idiomas. La visión de pantalla, la búsqueda web y la memoria están desactivadas hasta que las actives.",
          "El núcleo de dictado procede del proyecto de código abierto [Handy](/es/power-local-llm/handy-review), usado bajo licencia MIT; el asistente, las conversaciones, las reuniones, la visión de pantalla y la memoria son desarrollos propios de SpeakoFlow, según el README."
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "Modelos y límites",
        "content": [
          "**SpeakoFlow permite que cada tarea se ejecute en tu equipo o con un proveedor que elijas.** El README enumera modelos locales para voz, asistente y respuestas habladas, y proveedores en la nube que usan tu propia clave de API."
        ],
        "columns": [
          "Elemento",
          "Según el proyecto",
          "Límite"
        ],
        "rows": [
          {
            "Elemento": "Modelos de voz",
            "Según el proyecto": "69 en el catálogo, p. ej. Parakeet, Whisper",
            "Límite": "Precisión y licencias de modelos sin comprobar"
          },
          {
            "Elemento": "Idiomas",
            "Según el proyecto": "Whisper 99; Nemotron 28 con detección auto",
            "Límite": "Precisión por idioma sin probar"
          },
          {
            "Elemento": "Asistente",
            "Según el proyecto": "llama.cpp integrado, Ollama, LM Studio o nube",
            "Límite": "Los proveedores en la nube ven tus preguntas"
          },
          {
            "Elemento": "Hardware",
            "Según el proyecto": "GPU o CPU; Mac Intel solo con CPU",
            "Límite": "Sin cifra de RAM"
          },
          {
            "Elemento": "AI cleanup",
            "Según el proyecto": "SpeakoFlow Mini, 795 MB, local",
            "Límite": "Solo inglés por ahora; desactivado"
          },
          {
            "Elemento": "Reuniones (beta)",
            "Según el proyecto": "Micrófono y audio del equipo en dos pistas",
            "Límite": "macOS necesita un dispositivo de audio virtual"
          },
          {
            "Elemento": "Dispositivos",
            "Según el proyecto": "Windows, macOS, Linux",
            "Límite": "Sin app para iOS ni Android"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según el creador, la voz se transcribe por defecto en el equipo, la app no tiene telemetría, analíticas ni cuenta, y los datos salen del equipo solo hacia servicios que configuras tú.** PromptQuorum no inspeccionó el tráfico de red."
        ],
        "items": [
          "La página de privacidad dice que un servicio de voz en la nube recibe grabaciones solo si lo eliges en lugar de un modelo local, y que un proveedor remoto del asistente recibe tus preguntas, el texto seleccionado y el contexto de la conversación.",
          "Según la página de privacidad, las capturas de pantalla salen del equipo solo si la visión de pantalla está activada (desactivada por defecto) y el modelo pide una; las búsquedas web van a tu proveedor elegido solo si activas la búsqueda web.",
          "Según la página de privacidad, las transcripciones de reuniones van a un modelo remoto solo cuando generas notas o preguntas sobre una reunión con un proveedor remoto.",
          "Las comprobaciones de actualización están activadas por defecto y leen un archivo en GitHub Releases sin datos personales, según la página de privacidad; puedes desactivarlas en Ajustes. Las descargas de modelos vienen de alojamientos como Hugging Face o GitHub.",
          "Las claves de API se guardan en el almacén de credenciales del sistema operativo; en un Linux sin interfaz y sin Secret Service quedan en texto plano en el archivo de ajustes, según la página de privacidad.",
          "La página de privacidad no indica dirección de empresa, país ni contacto aparte del cuadro de comentarios de la app, y dice que los comentarios que envíes los gestiona un servicio en Cloudflare Workers."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "El dictado y la grabación de reuniones pueden captar la voz de otras personas. Según el README, ningún bot se une a la reunión, así que los demás participantes pueden no saber que se está grabando. Si debes informarles u obtener su consentimiento depende de tu país y de las normas de tu lugar de trabajo, y la responsabilidad es tuya. Es información general, no asesoramiento legal."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SpeakoFlow frente a alternativas",
        "content": [
          "Estas herramientas de dictado y voz a texto también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela cuando",
          "Precio según creadores"
        ],
        "rows": [
          {
            "Herramienta": "SpeakoFlow",
            "Elígela cuando": "Quieres dictado con asistente y notas de reuniones",
            "Precio según creadores": "Gratis"
          },
          {
            "Herramienta": "[Handy](/es/power-local-llm/handy-review)",
            "Elígela cuando": "Solo necesitas dictado con pulsar para hablar",
            "Precio según creadores": "Gratis"
          },
          {
            "Herramienta": "[Superwhisper](/es/power-local-llm/superwhisper-review)",
            "Elígela cuando": "Quieres apps móviles y aceptas planes de pago",
            "Precio según creadores": "Freemium"
          },
          {
            "Herramienta": "[Vibe](/es/power-local-llm/vibe-transcribe-review)",
            "Elígela cuando": "Transcribes sobre todo archivos de audio y vídeo",
            "Precio según creadores": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿SpeakoFlow es gratis?",
            "a": "Sí, según el creador. La web dice que no hay plan de pago, prueba, límite de palabras ni cuenta, y el repositorio tiene licencia MIT. La hoja de ruta del README menciona una cuenta en la nube opcional con suscripción como ideas, no como promesas, y dice que lo local seguirá siendo la opción por defecto."
          },
          {
            "q": "¿SpeakoFlow funciona sin conexión?",
            "a": "Según el creador, sí: la voz, la limpieza de texto y el asistente pueden ejecutarse sin conexión con modelos locales una vez descargados. Las comprobaciones de actualización, las descargas de modelos y cualquier proveedor en la nube necesitan red."
          },
          {
            "q": "¿Qué idiomas admite SpeakoFlow?",
            "a": "El README cita modelos Whisper para 99 idiomas y Nemotron para 28 idiomas con detección automática, además de una interfaz en 20 idiomas. La limpieza con SpeakoFlow Mini funciona por ahora en inglés. PromptQuorum no probó la precisión por idioma."
          },
          {
            "q": "¿SpeakoFlow necesita GPU?",
            "a": "No se indica ningún requisito de GPU. El README dice que la transcripción se ejecuta en la tarjeta gráfica o el procesador, y que la versión para Mac Intel usa solo el procesador, más lento. Los paquetes de Linux requieren glibc 2.39 o superior."
          },
          {
            "q": "¿Por qué macOS dice que SpeakoFlow está dañado?",
            "a": "Según el README, la app aún no está firmada por Apple, por eso macOS muestra ese mensaje aunque la app no esté dañada; el README da un comando de Terminal de una sola vez para quitarlo. La hoja de ruta incluye la firma de código como planificada. Descarga solo desde la web oficial o la página de versiones."
          },
          {
            "q": "¿SpeakoFlow puede grabar reuniones?",
            "a": "Sí, como función beta según el README: graba el micrófono y el audio del equipo en dos pistas y escribe notas después. En macOS, grabar al otro lado de una llamada requiere un dispositivo de audio virtual como BlackHole. Avisa a los participantes donde la ley o tu empresa lo exijan."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "SpeakoFlow encaja con quienes quieren dictado de código abierto, que el creador describe como gratuito, con asistente de voz opcional y notas de reuniones en Windows, Mac o Linux, y con los modelos de voz ejecutándose por defecto en su propio equipo, según el creador.",
          "Las reservas: PromptQuorum no probó la velocidad ni la precisión; el proyecto es joven (el repositorio se creó en junio de 2026) y lo dirige un desarrollador individual cuyas páginas no nombran empresa ni país; los instaladores de Windows y macOS no están firmados, según el README; y cualquier proveedor en la nube que conectes recibe tus datos bajo sus propias condiciones."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/AbhishekBarali/SpeakoFlow) — README, licencia y hoja de ruta.",
          "[Releases](https://github.com/AbhishekBarali/SpeakoFlow/releases) — versión 2.2.0.",
          "[Changelog](https://github.com/AbhishekBarali/SpeakoFlow/blob/main/CHANGELOG.md) — cambios de la 2.2.0.",
          "[Privacy details](https://www.speakoflow.com/docs/reference/privacy) — tratamiento de datos.",
          "[Website](https://www.speakoflow.com) — funciones y descargas."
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
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/speakoflow-review-hero-fr.webp",
    "title": "Test de SpeakoFlow : dictée open source et assistant vocal",
    "seoTitle": "Test de SpeakoFlow : dictée open source, assistant vocal",
    "intro": "SpeakoFlow est une application de bureau open source pour Windows, macOS et Linux qui saisit ce que vous dites dans n’importe quelle appli et répond aux questions parlées ; son auteur la dit gratuite. Ce test couvre les fonctions, les limites de confidentialité, l’installation et les alternatives.",
    "metaDescription": "SpeakoFlow : appli open source de dictée et assistant vocal (Windows, Mac, Linux), gratuite et locale par défaut selon son auteur. Fonctions et limites.",
    "twitterDescription": "Test de SpeakoFlow : dictée, assistant vocal et notes de réunion open source pour Windows, Mac et Linux, gratuits selon l’auteur. Sources vérifiées, non testé en pratique.",
    "audience": "Les personnes sous Windows, Mac ou Linux qui veulent dicter dans n’importe quelle appli, poser des questions à un assistant vocal ou enregistrer des réunions, et savoir ce qui reste sur l’ordinateur et ce qui exige une clé cloud.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "speakoflow review",
    "targetKeywords": [
      "test speakoflow",
      "appli de dictée gratuite open source",
      "dictée vocale hors ligne windows mac linux",
      "alternative dictée vocale open source",
      "speakoflow assistant vocal confidentialité"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Selon son auteur, SpeakoFlow est une application de bureau gratuite et open source qui transforme la voix en texte dans n’importe quelle appli et ajoute un assistant vocal et des notes de réunion.** Elle fonctionne sous Windows, macOS et Linux et est sous licence MIT. L’auteur indique que la voix est transcrite par défaut sur votre propre ordinateur et que les services cloud restent désactivés tant que vous n’ajoutez pas votre propre clé d’API. Ce test repose sur le dépôt, le site et la page de confidentialité, pas sur des essais pratiques.",
    "quickAnswerTop": {
      "fr": {
        "question": "SpeakoFlow envoie-t-il ma voix dans le cloud ?",
        "answer": "Pas par défaut, selon l’auteur. Le site et le README disent que la voix est transcrite sur votre ordinateur sauf si vous choisissez un service cloud, et qu’il n’y a ni télémétrie, ni analyse, ni compte. Les fournisseurs cloud de voix, d’assistant et de recherche web ne reçoivent des données qu’après l’ajout de votre propre clé.",
        "bullets": [
          "Gratuit et sous licence MIT, selon le dépôt.",
          "Windows, macOS (Apple silicon et Intel) et Linux.",
          "Dernière version lue : 2.2.0, publiée le 21 octobre 2026."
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
        "label": "Obtenir SpeakoFlow",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait SpeakoFlow",
        "anchor": "what-is-speakoflow"
      },
      {
        "label": "Modèles et limites",
        "anchor": "model-and-limits"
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
            "text": "Selon son auteur, SpeakoFlow est une application de bureau gratuite et open source pour Windows, macOS et Linux qui saisit votre voix dans n’importe quelle appli et ajoute un assistant vocal."
          },
          {
            "type": "plain-terms",
            "text": "Vous maintenez un raccourci, vous parlez, et le texte apparaît au curseur ; d’autres raccourcis posent une question à l’assistant, lancent une conversation parlée ou enregistrent une réunion, selon l’auteur."
          }
        ],
        "items": [
          "Selon l’auteur, les modèles vocaux tournent par défaut sur l’ordinateur ; les fournisseurs cloud de voix, d’assistant et de synthèse sont optionnels et exigent votre propre clé d’API.",
          "Trois raccourcis : dicter, interroger l’assistant et une conversation parlée mains libres ; les notes de réunion sont signalées comme bêta.",
          "Extras optionnels, tous désactivés par défaut selon l’auteur : nettoyage du texte (AI cleanup), vision de l’écran, recherche web et mémoire.",
          "Selon le README, les installateurs Windows et macOS ne sont pas encore signés par un éditeur connu ; sous macOS, une commande Terminal est nécessaire une seule fois.",
          "Dernière version lue : 2.2.0, publiée le 21 octobre 2026 ; dernier commit sur la branche principale le 31 octobre 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir SpeakoFlow",
        "content": [
          "**Installez SpeakoFlow depuis le site officiel ou depuis la page des versions de GitHub.** La version 2.2.0 propose des images disque pour les Mac Apple silicon et Intel, un installateur Windows (.exe et .msi) et des paquets AppImage et .deb pour Linux."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[speakoflow.com](https://www.speakoflow.com)"
          },
          {
            "Élément": "Téléchargements (toutes plateformes)",
            "Lien": "[SpeakoFlow releases](https://github.com/AbhishekBarali/SpeakoFlow/releases)"
          },
          {
            "Élément": "Code source",
            "Lien": "[SpeakoFlow on GitHub](https://github.com/AbhishekBarali/SpeakoFlow)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[SpeakoFlow docs](https://www.speakoflow.com/docs)"
          },
          {
            "Élément": "Détails de confidentialité",
            "Lien": "[Privacy details](https://www.speakoflow.com/docs/reference/privacy)"
          }
        ],
        "note": "Le README mentionne aussi un paquet pour Arch Linux (speakoflow-bin dans l’AUR). Selon le README, les versions Windows et macOS ne sont pas encore signées par un éditeur connu : Windows peut afficher un avertissement SmartScreen, et macOS exige une commande Terminal, une seule fois, pour retirer le marquage de quarantaine. Lisez les notes d’installation du README avant de décider."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "SpeakoFlow"
        ],
        "rows": [
          {
            "Critère": "Version",
            "SpeakoFlow": "2.2.0"
          },
          {
            "Critère": "Publiée le",
            "SpeakoFlow": "21 octobre 2026"
          },
          {
            "Critère": "Dernier commit (main)",
            "SpeakoFlow": "31 octobre 2026"
          },
          {
            "Critère": "Licence",
            "SpeakoFlow": "MIT"
          },
          {
            "Critère": "Plateforme",
            "SpeakoFlow": "Windows, macOS, Linux"
          },
          {
            "Critère": "Traitement (selon l’auteur)",
            "SpeakoFlow": "Local par défaut ; cloud optionnel"
          },
          {
            "Critère": "Prix (selon l’auteur)",
            "SpeakoFlow": "Gratuit"
          },
          {
            "Critère": "Auteur",
            "SpeakoFlow": "Abhishek Barali (développeur indépendant)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-speakoflow",
        "title": "Ce que fait SpeakoFlow",
        "content": [
          "**Selon le README, SpeakoFlow saisit ce que vous dites dans l’appli que vous utilisez et ajoute un assistant vocal.** Vous maintenez un raccourci clavier, vous parlez, et le texte apparaît au curseur dans toute appli qui accepte du texte. Un deuxième raccourci pose une question à l’assistant sur le texte sélectionné, et un troisième lance une conversation parlée mains libres.",
          "Le README cite d’autres fonctions : enregistrement de réunions avec transcription en direct et notes (signalé bêta), nettoyage du texte (« AI cleanup ») qui retire les mots de remplissage, un dictionnaire personnel, la traduction vers l’anglais avec certains modèles, un historique avec lecture et une interface en 20 langues. La vision de l’écran, la recherche web et la mémoire restent désactivées jusqu’à ce que vous les activiez.",
          "Le cœur de dictée provient du projet open source [Handy](/fr/power-local-llm/handy-review), utilisé sous licence MIT ; l’assistant, les conversations, les réunions, la vision de l’écran et la mémoire sont des développements propres à SpeakoFlow, selon le README."
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "Modèles et limites",
        "content": [
          "**SpeakoFlow permet d’exécuter chaque tâche sur votre ordinateur ou chez un fournisseur de votre choix.** Le README cite des modèles locaux pour la voix, l’assistant et les réponses parlées, ainsi que des fournisseurs cloud avec votre propre clé d’API."
        ],
        "columns": [
          "Élément",
          "Selon le projet",
          "Limite"
        ],
        "rows": [
          {
            "Élément": "Modèles vocaux",
            "Selon le projet": "69 au catalogue, p. ex. Parakeet, Whisper",
            "Limite": "Précision et licences des modèles non vérifiées"
          },
          {
            "Élément": "Langues",
            "Selon le projet": "Whisper 99 ; Nemotron 28, détection auto",
            "Limite": "Précision par langue non testée"
          },
          {
            "Élément": "Assistant",
            "Selon le projet": "llama.cpp intégré, Ollama, LM Studio ou cloud",
            "Limite": "Les fournisseurs cloud voient vos questions"
          },
          {
            "Élément": "Matériel",
            "Selon le projet": "GPU ou CPU ; Mac Intel : CPU seulement",
            "Limite": "Aucune valeur de RAM"
          },
          {
            "Élément": "AI cleanup",
            "Selon le projet": "SpeakoFlow Mini, 795 Mo, local",
            "Limite": "Anglais seulement ; désactivé"
          },
          {
            "Élément": "Réunions (bêta)",
            "Selon le projet": "Micro et audio de l’ordinateur, 2 pistes",
            "Limite": "macOS exige un périphérique audio virtuel"
          },
          {
            "Élément": "Appareils",
            "Selon le projet": "Windows, macOS, Linux",
            "Limite": "Pas d’appli iOS ni Android"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon l’auteur, la voix est transcrite par défaut sur l’ordinateur, l’appli n’a ni télémétrie, ni analyse, ni compte, et les données ne quittent l’ordinateur que vers des services que vous configurez.** PromptQuorum n’a pas inspecté le trafic réseau."
        ],
        "items": [
          "La page de confidentialité dit qu’un service vocal cloud ne reçoit des enregistrements que si vous le choisissez à la place d’un modèle local, et qu’un fournisseur distant d’assistant reçoit vos questions, le texte sélectionné et le contexte de la conversation.",
          "Selon la page de confidentialité, les captures d’écran ne quittent l’ordinateur que si la vision de l’écran est activée (désactivée par défaut) et que le modèle en demande une ; les requêtes de recherche vont à votre fournisseur choisi seulement si vous activez la recherche web.",
          "Selon la page de confidentialité, les transcriptions de réunion vont à un modèle distant seulement quand vous générez des notes ou posez des questions sur une réunion avec un fournisseur distant.",
          "Les vérifications de mise à jour sont activées par défaut et lisent un fichier sur GitHub Releases sans données personnelles, selon la page de confidentialité ; vous pouvez les désactiver dans les réglages. Les modèles se téléchargent depuis des hébergeurs comme Hugging Face ou GitHub.",
          "Les clés d’API sont stockées dans le coffre d’identifiants du système ; sur un Linux sans interface ni Secret Service, elles restent en texte clair dans le fichier de réglages, selon la page de confidentialité.",
          "La page de confidentialité n’indique ni adresse d’entreprise, ni pays, ni contact en dehors de la boîte de dialogue de retour dans l’appli, et précise que les retours envoyés sont traités par un service sur Cloudflare Workers."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "La dictée et l’enregistrement de réunions peuvent capter la voix d’autres personnes. Selon le README, aucun robot ne rejoint la réunion, donc les autres participants peuvent ignorer qu’un enregistrement est en cours. La nécessité de les informer ou d’obtenir leur consentement dépend de votre pays et des règles de votre employeur, et cette responsabilité vous revient. Ce sont des informations générales, pas un avis juridique."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SpeakoFlow face aux alternatives",
        "content": [
          "Ces outils de dictée et de reconnaissance vocale figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix selon les auteurs"
        ],
        "rows": [
          {
            "Outil": "SpeakoFlow",
            "À choisir si": "Vous voulez dictée, assistant et notes de réunion",
            "Prix selon les auteurs": "Gratuit"
          },
          {
            "Outil": "[Handy](/fr/power-local-llm/handy-review)",
            "À choisir si": "Il vous faut seulement une dictée à la demande",
            "Prix selon les auteurs": "Gratuit"
          },
          {
            "Outil": "[Superwhisper](/fr/power-local-llm/superwhisper-review)",
            "À choisir si": "Vous voulez des applis mobiles, offres payantes ok",
            "Prix selon les auteurs": "Freemium"
          },
          {
            "Outil": "[Vibe](/fr/power-local-llm/vibe-transcribe-review)",
            "À choisir si": "Vous transcrivez surtout des fichiers audio et vidéo",
            "Prix selon les auteurs": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "SpeakoFlow est-il gratuit ?",
            "a": "Oui, selon l’auteur. Le site indique qu’il n’y a ni formule payante, ni essai, ni limite de mots, ni compte, et le dépôt est sous licence MIT. La feuille de route du README cite un compte cloud optionnel avec abonnement comme des idées, pas des promesses, et précise que le local reste le choix par défaut."
          },
          {
            "q": "SpeakoFlow fonctionne-t-il hors ligne ?",
            "a": "Selon l’auteur, oui : la voix, le nettoyage du texte et l’assistant peuvent fonctionner hors ligne avec des modèles locaux une fois ceux-ci téléchargés. Les vérifications de mise à jour, les téléchargements de modèles et tout fournisseur cloud exigent le réseau."
          },
          {
            "q": "Quelles langues SpeakoFlow prend-il en charge ?",
            "a": "Le README cite des modèles Whisper pour 99 langues et Nemotron pour 28 langues avec détection automatique, ainsi qu’une interface en 20 langues. Le nettoyage avec SpeakoFlow Mini gère l’anglais pour l’instant. PromptQuorum n’a pas testé la précision par langue."
          },
          {
            "q": "SpeakoFlow exige-t-il un GPU ?",
            "a": "Aucune exigence de GPU n’est indiquée. Le README dit que la transcription tourne sur la carte graphique ou le processeur, et que la version pour Mac Intel utilise uniquement le processeur, plus lent. Les paquets Linux demandent glibc 2.39 ou plus récent."
          },
          {
            "q": "Pourquoi macOS dit-il que SpeakoFlow est endommagé ?",
            "a": "Selon le README, l’appli n’est pas encore signée par Apple, d’où ce message alors qu’elle n’est pas endommagée ; le README donne une commande Terminal à exécuter une seule fois. La feuille de route prévoit la signature du code. Téléchargez uniquement depuis le site officiel ou la page des versions."
          },
          {
            "q": "SpeakoFlow peut-il enregistrer des réunions ?",
            "a": "Oui, comme fonction bêta selon le README : il enregistre le micro et l’audio de l’ordinateur sur deux pistes, puis rédige des notes. Sous macOS, enregistrer l’autre côté d’un appel exige un périphérique audio virtuel comme BlackHole. Prévenez les participants là où la loi ou votre employeur l’exige."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "SpeakoFlow convient à ceux qui veulent une dictée open source, que l’auteur décrit comme gratuite, avec assistant vocal optionnel et notes de réunion sous Windows, Mac ou Linux, les modèles vocaux tournant par défaut sur leur propre ordinateur, selon l’auteur.",
          "Les réserves : PromptQuorum n’a testé ni la vitesse ni la précision ; le projet est jeune (le dépôt a été créé en juin 2026) et dirigé par un développeur indépendant dont les pages ne nomment ni société ni pays ; les installateurs Windows et macOS ne sont pas signés, selon le README ; et tout fournisseur cloud que vous connectez reçoit vos données selon ses propres conditions."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/AbhishekBarali/SpeakoFlow) — README, licence et feuille de route.",
          "[Releases](https://github.com/AbhishekBarali/SpeakoFlow/releases) — version 2.2.0.",
          "[Changelog](https://github.com/AbhishekBarali/SpeakoFlow/blob/main/CHANGELOG.md) — changements de la 2.2.0.",
          "[Privacy details](https://www.speakoflow.com/docs/reference/privacy) — traitement des données.",
          "[Website](https://www.speakoflow.com) — fonctions et téléchargements."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[LLM locaux pour la voix et l’audio : comparatif](/fr/power-local-llm/local-llm-voice-audio-compared) — les outils vocaux côte à côte.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    "theme": "Overview & Reference",
    "heroImage": "/images/speakoflow-review-hero-ja.webp",
    "title": "SpeakoFlowレビュー：オープンソースの音声入力と音声アシスタント",
    "seoTitle": "SpeakoFlowレビュー：音声入力と音声アシスタントの特徴",
    "intro": "SpeakoFlowは、話した内容を任意のアプリに入力し、音声の質問にも答える、Windows・macOS・Linux向けのオープンソースのデスクトップアプリで、開発者は無料としています。機能、プライバシー上の限界、インストール時の注意点、代替ツールをまとめます。",
    "metaDescription": "SpeakoFlowはWindows・Mac・Linux向けのオープンソースの音声入力・音声アシスタントアプリで、開発者によれば無料で既定はローカル処理。機能と限界、確認した出典。",
    "twitterDescription": "SpeakoFlowレビュー：Windows・Mac・Linux向けのオープンソース音声入力、音声アシスタント、会議メモ（開発者によれば無料）。出典を確認、実機では未検証です。",
    "audience": "Windows、Mac、Linuxで任意のアプリに音声入力したい、音声アシスタントに質問したい、会議を録音したい人。何がPC内に残り、何にクラウドのキーが必要かを知りたい人向けです。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "speakoflow review",
    "targetKeywords": [
      "speakoflow レビュー",
      "無料 オープンソース 音声入力 アプリ",
      "オフライン 音声入力 windows mac linux",
      "オープンソース 音声入力 代替",
      "speakoflow 音声アシスタント プライバシー"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**開発者によれば、SpeakoFlowは、任意のアプリで音声をテキストにし、音声アシスタントと会議メモを加える、無料のオープンソースのデスクトップアプリです。** Windows、macOS、Linuxで動作し、MITライセンスです。開発者は、音声は既定で自分のPC上で文字起こしされ、クラウドサービスは自分のAPIキーを追加するまでオフのままだと説明しています。このレビューはリポジトリ、公式サイト、プライバシーのページに基づくもので、実機での検証ではありません。",
    "quickAnswerTop": {
      "ja": {
        "question": "SpeakoFlowは音声をクラウドに送りますか？",
        "answer": "開発者によれば、既定では送りません。公式サイトとREADMEは、クラウドサービスを選ばない限り音声は自分のPC上で文字起こしされ、テレメトリ、分析、アカウントはないと説明しています。クラウドの音声認識、アシスタント、Web検索の事業者がデータを受け取るのは、自分のキーを追加した後だけです。",
        "bullets": [
          "リポジトリによれば、無料でMITライセンス。",
          "Windows、macOS（Apple siliconとIntel）、Linux。",
          "確認した最新リリース：2.2.0、2026年10月21日公開。"
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "SpeakoFlowの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-speakoflow"
      },
      {
        "label": "モデルと限界",
        "anchor": "model-and-limits"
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
            "text": "開発者によれば、SpeakoFlowは、音声を任意のアプリに入力し、音声アシスタントも備えた、Windows・macOS・Linux向けの無料オープンソースのデスクトップアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "ショートカットを押しながら話すと、カーソル位置にテキストが入力されます。別のショートカットで、アシスタントへの質問、音声での会話、会議の録音ができると開発者は説明しています。"
          }
        ],
        "items": [
          "開発者によれば、音声モデルは既定でPC上で動きます。音声認識・アシスタント・音声合成のクラウド事業者は任意で、自分のAPIキーが必要です。",
          "ショートカットは3種類：音声入力、アシスタントへの質問、ハンズフリーの音声会話。会議メモはベータ版と表示されています。",
          "開発者によれば、任意の追加機能はすべて既定でオフ：テキスト整形（AI cleanup）、画面の認識、Web検索、メモリ。",
          "READMEによれば、WindowsとmacOSのインストーラーはまだ知名度のある発行元の署名がなく、macOSでは一度だけターミナルのコマンドが必要です。",
          "確認した最新リリース：2.2.0（2026年10月21日公開）。mainブランチの最終コミットは2026年10月31日。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "SpeakoFlowを入手する",
        "content": [
          "**SpeakoFlowは公式サイトまたはGitHubのリリースページから入手できます。** 2.2.0には、Apple siliconとIntel Mac向けのディスクイメージ、Windows用インストーラー（.exeと.msi）、Linux用のAppImageと.debパッケージがあります。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[speakoflow.com](https://www.speakoflow.com)"
          },
          {
            "項目": "ダウンロード（全プラットフォーム）",
            "リンク": "[SpeakoFlow releases](https://github.com/AbhishekBarali/SpeakoFlow/releases)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[SpeakoFlow on GitHub](https://github.com/AbhishekBarali/SpeakoFlow)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[SpeakoFlow docs](https://www.speakoflow.com/docs)"
          },
          {
            "項目": "プライバシーの詳細",
            "リンク": "[Privacy details](https://www.speakoflow.com/docs/reference/privacy)"
          }
        ],
        "note": "READMEにはArch Linux用パッケージ（AURのspeakoflow-bin）も記載されています。READMEによれば、WindowsとmacOSのビルドはまだ知名度のある発行元の署名がなく、WindowsではSmartScreenの警告が出ることがあり、macOSでは隔離フラグを外すために一度だけターミナルのコマンドが必要です。判断する前にREADMEのインストール手順を読んでください。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "SpeakoFlow"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "SpeakoFlow": "2.2.0"
          },
          {
            "項目": "公開日",
            "SpeakoFlow": "2026年10月21日"
          },
          {
            "項目": "最終コミット（main）",
            "SpeakoFlow": "2026年10月31日"
          },
          {
            "項目": "ライセンス",
            "SpeakoFlow": "MIT"
          },
          {
            "項目": "対応環境",
            "SpeakoFlow": "Windows、macOS、Linux"
          },
          {
            "項目": "処理（開発者による）",
            "SpeakoFlow": "既定はローカル、クラウドは任意"
          },
          {
            "項目": "価格（開発者による）",
            "SpeakoFlow": "無料"
          },
          {
            "項目": "開発者",
            "SpeakoFlow": "Abhishek Barali（個人開発者）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-speakoflow",
        "title": "SpeakoFlowでできること",
        "content": [
          "**READMEによれば、SpeakoFlowは使っているアプリに話した内容を入力し、さらに音声アシスタントを加えます。** キーボードショートカットを押しながら話すと、テキストを受け付けるアプリのカーソル位置に文字が入力されます。2つ目のショートカットは選択したテキストについてアシスタントに質問し、3つ目はハンズフリーの音声会話を始めます。",
          "READMEには、ライブ文字起こしとメモ付きの会議録音（ベータ版と表記）、フィラーワードを除く「AI cleanup」によるテキスト整形、カスタム辞書、一部モデルでの英語への翻訳、再生できる履歴、20言語のインターフェースも挙げられています。画面の認識、Web検索、メモリは、自分でオンにするまでオフです。",
          "音声入力の中核は、MITライセンスで利用しているオープンソースの[Handy](/ja/power-local-llm/handy-review)に由来します。アシスタント、会話、会議、画面の認識、メモリはSpeakoFlow独自の機能だとREADMEは説明しています。"
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "モデルと限界",
        "content": [
          "**SpeakoFlowは、各処理を自分のPCで動かすか、選んだ事業者で動かすかを選べます。** READMEには、音声認識、アシスタント、音声での応答に使うローカルモデルと、自分のAPIキーで使うクラウド事業者が記載されています。"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明",
          "限界"
        ],
        "rows": [
          {
            "項目": "音声モデル",
            "プロジェクトの説明": "カタログに69種（Parakeet、Whisperなど）",
            "限界": "精度とモデルのライセンスは未確認"
          },
          {
            "項目": "言語",
            "プロジェクトの説明": "Whisper 99言語、Nemotron 28言語（自動検出）",
            "限界": "言語別の精度は未検証"
          },
          {
            "項目": "アシスタント",
            "プロジェクトの説明": "内蔵llama.cpp、Ollama、LM Studio、クラウド",
            "限界": "クラウド事業者に質問が届く"
          },
          {
            "項目": "ハードウェア",
            "プロジェクトの説明": "GPUまたはCPU。Intel MacはCPUのみ",
            "限界": "RAMの目安は記載なし"
          },
          {
            "項目": "AI cleanup",
            "プロジェクトの説明": "SpeakoFlow Mini（795 MB、ローカル）",
            "限界": "現状は英語のみ、既定はオフ"
          },
          {
            "項目": "会議（ベータ）",
            "プロジェクトの説明": "マイクとPC音声を2系統で録音",
            "限界": "macOSは仮想オーディオ機器が必要"
          },
          {
            "項目": "対応機器",
            "プロジェクトの説明": "Windows、macOS、Linux",
            "限界": "iOS・Androidアプリの記載なし"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと限界",
        "content": [
          "**開発者によれば、音声は既定でPC上で文字起こしされ、アプリにテレメトリ、分析、アカウントはなく、データがPCの外に出るのは自分で設定したサービスの場合だけです。** PromptQuorumは通信内容を検査していません。"
        ],
        "items": [
          "プライバシーのページによれば、クラウドの音声認識サービスが録音を受け取るのはローカルモデルの代わりに選んだ場合だけで、リモートのアシスタント事業者は質問、選択したテキスト、会話の文脈を受け取ります。",
          "プライバシーのページによれば、スクリーンショットがPCの外に出るのは、画面の認識がオン（既定はオフ）で、モデルが必要と判断した場合だけです。Web検索のクエリは、Web検索をオンにした場合に限り選んだ検索事業者に送られます。",
          "プライバシーのページによれば、会議の文字起こしがリモートのモデルに送られるのは、リモートの事業者でメモを作成するか、会議について質問した場合だけです。",
          "プライバシーのページによれば、更新確認は既定でオンで、個人データなしでGitHub Releases上のファイルを読みます。設定でオフにできます。モデルはHugging FaceやGitHubなどからダウンロードされます。",
          "APIキーはOSの資格情報ストアに保存されます。プライバシーのページによれば、GUIのないLinuxでSecret Serviceがない場合は、設定ファイルに平文で保存されます。",
          "プライバシーのページには、アプリ内のフィードバック画面以外に、会社の住所、国、連絡先の記載はなく、送信したフィードバックはCloudflare Workers上のサービスで処理されると書かれています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "音声入力や会議の録音では、ほかの人の声が入ることがあります。READMEによれば会議にボットは参加しないため、ほかの参加者は録音されていることに気づかない可能性があります。参加者への通知や同意が必要かどうかは、お住まいの国や職場の規則によって異なり、その責任は利用者にあります。これは一般的な情報であり、法的助言ではありません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SpeakoFlowと代替ツールの比較",
        "content": [
          "ディレクトリには、次の音声入力・音声認識ツールも掲載しています。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "価格（各開発者による）"
        ],
        "rows": [
          {
            "ツール": "SpeakoFlow",
            "向いている場合": "音声入力にアシスタントと会議メモも欲しい",
            "価格（各開発者による）": "無料"
          },
          {
            "ツール": "[Handy](/ja/power-local-llm/handy-review)",
            "向いている場合": "プッシュトークの音声入力だけでよい",
            "価格（各開発者による）": "無料"
          },
          {
            "ツール": "[Superwhisper](/ja/power-local-llm/superwhisper-review)",
            "向いている場合": "スマホアプリが欲しく、有料プランも許容できる",
            "価格（各開発者による）": "フリーミアム"
          },
          {
            "ツール": "[Vibe](/ja/power-local-llm/vibe-transcribe-review)",
            "向いている場合": "主に音声・動画ファイルを文字起こししたい",
            "価格（各開発者による）": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "SpeakoFlowは無料ですか？",
            "a": "開発者によれば無料です。公式サイトには、有料プラン、試用期間、単語数の上限、アカウントはないと書かれており、リポジトリはMITライセンスです。READMEのロードマップには、任意のクラウドアカウントとサブスクリプションがアイデアとして挙げられていますが、約束ではなく、既定はローカルのままだと説明されています。"
          },
          {
            "q": "SpeakoFlowはオフラインで使えますか？",
            "a": "開発者によれば、使えます。モデルをダウンロードした後は、音声認識、テキスト整形、アシスタントをローカルモデルでオフライン実行できます。更新確認、モデルのダウンロード、クラウド事業者の利用にはネットワークが必要です。"
          },
          {
            "q": "SpeakoFlowは何語に対応していますか？",
            "a": "READMEには、Whisperモデルが99言語、Nemotronが自動検出で28言語、インターフェースが20言語と書かれています。リポジトリのロケールファイルには日本語（ja）も含まれています。SpeakoFlow Miniによるテキスト整形は現状では英語向けです。PromptQuorumは言語別の精度を検証していません。"
          },
          {
            "q": "SpeakoFlowにGPUは必要ですか？",
            "a": "GPUの要件は記載されていません。READMEによれば、文字起こしはグラフィックスカードまたはプロセッサで動き、Intel Mac版はプロセッサのみのため速度は遅くなります。Linux用パッケージにはglibc 2.39以降が必要です。"
          },
          {
            "q": "macOSで「SpeakoFlowは壊れている」と表示されるのはなぜですか？",
            "a": "READMEによれば、アプリはまだAppleの署名を受けておらず、そのためアプリが壊れていなくてもmacOSがこのメッセージを表示します。READMEには一度だけ実行するターミナルのコマンドが示されています。ロードマップにはコード署名が予定として挙げられています。公式サイトまたはリリースページからのみダウンロードしてください。"
          },
          {
            "q": "SpeakoFlowは会議を録音できますか？",
            "a": "READMEによればベータ機能として可能です。マイクとPCの音声を2系統で録音し、終了後にメモを作成します。macOSで通話の相手側の音声を録音するには、BlackHoleなどの仮想オーディオ機器が必要です。法律や勤務先が求める場合は、参加者に知らせてください。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "SpeakoFlowは、Windows、Mac、Linuxで、開発者が無料と説明するオープンソースの音声入力に、任意の音声アシスタントと会議メモを組み合わせたい人に向いています。開発者によれば、音声モデルは既定で自分のPC上で動きます。",
          "留意点：PromptQuorumは速度と精度を検証していません。プロジェクトは新しく（リポジトリの作成は2026年6月）、個人の開発者が主導し、ページに会社名も国も記載がありません。READMEによれば、WindowsとmacOSのインストーラーは署名されていません。接続したクラウド事業者は、それぞれの規約に従ってデータを受け取ります。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/AbhishekBarali/SpeakoFlow) — README、ライセンス、ロードマップ。",
          "[Releases](https://github.com/AbhishekBarali/SpeakoFlow/releases) — バージョン2.2.0。",
          "[Changelog](https://github.com/AbhishekBarali/SpeakoFlow/blob/main/CHANGELOG.md) — 2.2.0の変更点。",
          "[Privacy details](https://www.speakoflow.com/docs/reference/privacy) — データの扱い。",
          "[Website](https://www.speakoflow.com) — 機能とダウンロード。"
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
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/speakoflow-review-hero-zh.webp",
    "title": "SpeakoFlow 评测：开源语音输入与语音助手",
    "seoTitle": "SpeakoFlow 评测：开源语音输入与语音助手",
    "intro": "SpeakoFlow 是一款适用于 Windows、macOS 和 Linux 的开源桌面应用，可把你说的话输入到任意应用，并回答语音提问；开发者称其免费。本文介绍功能、隐私限制、安装注意事项和替代方案。",
    "metaDescription": "SpeakoFlow 是适用于 Windows、Mac 和 Linux 的开源语音输入与语音助手应用，开发者称免费且默认在本地处理。含功能、限制与已核对的来源。",
    "twitterDescription": "SpeakoFlow 评测：适用于 Windows、Mac 和 Linux 的开源语音输入、语音助手和会议纪要（据开发者称免费）。已核对来源，未实际测试。",
    "audience": "使用 Windows、Mac 或 Linux，想在任意应用中语音输入、向语音助手提问或录制会议，并想了解哪些内容留在本机、哪些需要云端密钥的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "speakoflow review",
    "targetKeywords": [
      "speakoflow 评测",
      "免费开源语音输入应用",
      "离线语音输入 windows mac linux",
      "开源语音输入替代",
      "speakoflow 语音助手 隐私"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**据开发者称，SpeakoFlow 是一款免费开源的桌面应用，可在任意应用中把语音转成文字，并提供语音助手和会议纪要。** 它支持 Windows、macOS 和 Linux，采用 MIT 许可。开发者表示，语音默认在你自己的电脑上转写，云端服务在你添加自己的 API 密钥之前保持关闭。本文基于代码仓库、官网和隐私页面，并非实际使用测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "SpeakoFlow 会把我的语音发送到云端吗？",
        "answer": "据开发者称，默认不会。官网和 README 说明，除非你选择云服务，语音会在你的电脑上转写，应用没有遥测、分析或账号。云端的语音、助手和网页搜索服务商只有在你添加自己的密钥之后才会收到数据。",
        "bullets": [
          "据代码仓库，免费并采用 MIT 许可。",
          "Windows、macOS（Apple 芯片和 Intel）及 Linux。",
          "已读取的最新版本：2.2.0，发布于 2026年10月21日。"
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
        "label": "获取 SpeakoFlow",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "SpeakoFlow 能做什么",
        "anchor": "what-is-speakoflow"
      },
      {
        "label": "模型与限制",
        "anchor": "model-and-limits"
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
            "text": "据开发者称，SpeakoFlow 是一款适用于 Windows、macOS 和 Linux 的免费开源桌面应用，可把语音输入到任意应用，并提供语音助手。"
          },
          {
            "type": "plain-terms",
            "text": "按住快捷键说话，文字就出现在光标处；据开发者称，其他快捷键可向助手提问、开始语音对话或录制会议。"
          }
        ],
        "items": [
          "据开发者称，语音模型默认在本机运行；语音、助手和语音合成的云端服务商为可选项，需要你自己的 API 密钥。",
          "三个快捷键：语音输入、向助手提问、免手动的语音对话；会议纪要标注为测试版。",
          "据开发者称，可选的附加功能默认全部关闭：文本整理（AI cleanup）、屏幕识别、网页搜索和记忆。",
          "据 README，Windows 和 macOS 安装包尚未由知名发布者签名；macOS 需要运行一次终端命令。",
          "已读取的最新版本：2.2.0，发布于 2026年10月21日；主分支最近一次提交为 2026年10月31日。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 SpeakoFlow",
        "content": [
          "**请从官网或 GitHub 发布页安装 SpeakoFlow。** 2.2.0 版本提供适用于 Apple 芯片和 Intel Mac 的磁盘映像、Windows 安装程序（.exe 和 .msi），以及 Linux 的 AppImage 和 .deb 包。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[speakoflow.com](https://www.speakoflow.com)"
          },
          {
            "项目": "下载（所有平台）",
            "链接": "[SpeakoFlow releases](https://github.com/AbhishekBarali/SpeakoFlow/releases)"
          },
          {
            "项目": "源代码",
            "链接": "[SpeakoFlow on GitHub](https://github.com/AbhishekBarali/SpeakoFlow)"
          },
          {
            "项目": "文档",
            "链接": "[SpeakoFlow docs](https://www.speakoflow.com/docs)"
          },
          {
            "项目": "隐私详情",
            "链接": "[Privacy details](https://www.speakoflow.com/docs/reference/privacy)"
          }
        ],
        "note": "README 还提到 Arch Linux 软件包（AUR 中的 speakoflow-bin）。据 README，Windows 和 macOS 版本尚未由知名发布者签名：Windows 可能弹出 SmartScreen 提示，macOS 需要运行一次终端命令来清除隔离标记。决定之前请先阅读 README 中的安装说明。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "SpeakoFlow"
        ],
        "rows": [
          {
            "项目": "版本",
            "SpeakoFlow": "2.2.0"
          },
          {
            "项目": "发布日期",
            "SpeakoFlow": "2026年10月21日"
          },
          {
            "项目": "最近提交（main）",
            "SpeakoFlow": "2026年10月31日"
          },
          {
            "项目": "许可",
            "SpeakoFlow": "MIT"
          },
          {
            "项目": "平台",
            "SpeakoFlow": "Windows、macOS、Linux"
          },
          {
            "项目": "处理方式（开发者所述）",
            "SpeakoFlow": "默认本地，云端可选"
          },
          {
            "项目": "价格（开发者所述）",
            "SpeakoFlow": "免费"
          },
          {
            "项目": "开发者",
            "SpeakoFlow": "Abhishek Barali（个人开发者）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-speakoflow",
        "title": "SpeakoFlow 能做什么",
        "content": [
          "**据 README，SpeakoFlow 会把你说的话输入到正在使用的应用中，并在此基础上增加语音助手。** 按住键盘快捷键说话，文字就会出现在任何接受文本的应用的光标处。第二个快捷键可针对所选文本向助手提问，第三个开始免手动的语音对话。",
          "README 还列出：带实时转写和纪要的会议录制（标注为测试版）、可去除口头语的“AI cleanup”文本整理、自定义词典、部分模型支持翻译成英语、可回放的历史记录，以及 20 种语言的界面。屏幕识别、网页搜索和记忆在你手动开启之前都是关闭的。",
          "语音输入核心来自开源项目 [Handy](/zh/power-local-llm/handy-review)，按 MIT 许可使用；据 README，助手、对话、会议、屏幕识别和记忆是 SpeakoFlow 自己的功能。"
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "模型与限制",
        "content": [
          "**SpeakoFlow 让每项任务既可以在你的电脑上运行，也可以交给你选择的服务商。** README 列出了用于语音、助手和语音播报的本地模型，以及使用你自己 API 密钥的云端服务商。"
        ],
        "columns": [
          "项目",
          "项目所述",
          "限制"
        ],
        "rows": [
          {
            "项目": "语音模型",
            "项目所述": "目录中有 69 个，如 Parakeet、Whisper",
            "限制": "精度和模型许可未核实"
          },
          {
            "项目": "语言",
            "项目所述": "Whisper 99 种；Nemotron 28 种（自动检测）",
            "限制": "各语言精度未测试"
          },
          {
            "项目": "助手",
            "项目所述": "内置 llama.cpp、Ollama、LM Studio 或云端",
            "限制": "云端服务商会收到你的提问"
          },
          {
            "项目": "硬件",
            "项目所述": "GPU 或 CPU；Intel Mac 仅用 CPU",
            "限制": "未给出内存要求"
          },
          {
            "项目": "AI cleanup",
            "项目所述": "SpeakoFlow Mini，795 MB，本地",
            "限制": "目前仅英语；默认关闭"
          },
          {
            "项目": "会议（测试版）",
            "项目所述": "麦克风和电脑音频分两路录制",
            "限制": "macOS 需要虚拟音频设备"
          },
          {
            "项目": "设备",
            "项目所述": "Windows、macOS、Linux",
            "限制": "未列出 iOS 或 Android 应用"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据开发者称，语音默认在本机转写，应用没有遥测、分析或账号，只有你自己设置的服务才会收到数据。** PromptQuorum 没有检查网络流量。"
        ],
        "items": [
          "隐私页面称，只有你选择云端语音服务而不是本地模型时，它才会收到录音；远程助手服务商会收到你的提问、所选文本和对话上下文。",
          "据隐私页面，只有在屏幕识别开启（默认关闭）且模型提出需要时，截图才会离开本机；只有你开启网页搜索时，搜索查询才会发送给你选择的搜索服务商。",
          "据隐私页面，只有当你使用远程服务商生成纪要或就某场会议提问时，会议转写才会发送给远程模型。",
          "据隐私页面，更新检查默认开启，会读取 GitHub Releases 上的文件，不含个人数据；可在设置中关闭。模型从 Hugging Face 或 GitHub 等主机下载。",
          "API 密钥保存在操作系统的凭据库中；据隐私页面，在没有图形界面且没有 Secret Service 的 Linux 上，密钥会以明文保存在设置文件中。",
          "隐私页面除应用内的反馈对话框外，没有给出公司地址、国家或联系方式，并称你发送的反馈由 Cloudflare Workers 上的服务处理。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "语音输入和会议录制可能录到其他人的声音。据 README，会议中不会有机器人加入，因此其他参与者可能不知道正在录音。是否需要告知对方或取得同意，取决于你所在的国家和工作单位的规定，责任由你自己承担。以上为一般性信息，不构成法律意见。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SpeakoFlow 与替代方案",
        "content": [
          "目录中还收录了以下语音输入和语音转文字工具。"
        ],
        "columns": [
          "工具",
          "适合的情况",
          "价格（各开发者所述）"
        ],
        "rows": [
          {
            "工具": "SpeakoFlow",
            "适合的情况": "想要语音输入，加上助手和会议纪要",
            "价格（各开发者所述）": "免费"
          },
          {
            "工具": "[Handy](/zh/power-local-llm/handy-review)",
            "适合的情况": "只需要按键说话的语音输入",
            "价格（各开发者所述）": "免费"
          },
          {
            "工具": "[Superwhisper](/zh/power-local-llm/superwhisper-review)",
            "适合的情况": "想要手机应用，也接受付费方案",
            "价格（各开发者所述）": "免费增值"
          },
          {
            "工具": "[Vibe](/zh/power-local-llm/vibe-transcribe-review)",
            "适合的情况": "主要转写音频和视频文件",
            "价格（各开发者所述）": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "SpeakoFlow 免费吗？",
            "a": "据开发者称，免费。官网说明没有付费方案、试用期、字数上限或账号，代码仓库采用 MIT 许可。README 的路线图把可选的云端账号和订阅列为设想而非承诺，并称本地仍是默认方式。"
          },
          {
            "q": "SpeakoFlow 能离线使用吗？",
            "a": "据开发者称，可以：下载模型之后，语音转写、文本整理和助手都能用本地模型离线运行。更新检查、模型下载和任何云端服务商都需要联网。"
          },
          {
            "q": "SpeakoFlow 支持哪些语言？",
            "a": "README 提到 Whisper 模型支持 99 种语言，Nemotron 支持 28 种语言并可自动检测，界面有 20 种语言。使用 SpeakoFlow Mini 的文本整理目前只支持英语。PromptQuorum 没有测试各语言的精度。"
          },
          {
            "q": "SpeakoFlow 需要 GPU 吗？",
            "a": "没有给出 GPU 要求。README 称转写在显卡或处理器上运行，Intel Mac 版本只使用处理器，速度较慢。Linux 软件包需要 glibc 2.39 或更新版本。"
          },
          {
            "q": "为什么 macOS 提示 SpeakoFlow 已损坏？",
            "a": "据 README，应用尚未获得 Apple 签名，因此 macOS 会显示该提示，尽管应用并未损坏；README 给出了只需运行一次的终端命令。路线图把代码签名列为计划项。请只从官网或发布页下载。"
          },
          {
            "q": "SpeakoFlow 能录制会议吗？",
            "a": "据 README，可以，但属于测试版功能：它把麦克风和电脑音频分两路录制，结束后生成纪要。在 macOS 上，录制通话另一端需要 BlackHole 之类的虚拟音频设备。法律或雇主要求告知时，请通知参与者。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "SpeakoFlow 适合想在 Windows、Mac 或 Linux 上使用开源语音输入（开发者称其免费），并可选配语音助手和会议纪要的人；据开发者称，语音模型默认在自己的电脑上运行。",
          "保留意见：PromptQuorum 没有测试速度和精度；项目较新（代码仓库创建于 2026年6月），由一位个人开发者主导，其页面没有写明公司或国家；据 README，Windows 和 macOS 安装包未签名；你连接的任何云端服务商会按其自身条款接收你的数据。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/AbhishekBarali/SpeakoFlow) — README、许可和路线图。",
          "[Releases](https://github.com/AbhishekBarali/SpeakoFlow/releases) — 2.2.0 版本。",
          "[Changelog](https://github.com/AbhishekBarali/SpeakoFlow/blob/main/CHANGELOG.md) — 2.2.0 的变更。",
          "[Privacy details](https://www.speakoflow.com/docs/reference/privacy) — 数据处理。",
          "[Website](https://www.speakoflow.com) — 功能与下载。"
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
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/speakoflow-review-hero-pt.webp",
    "title": "Análise do SpeakoFlow: ditado de código aberto e assistente de voz",
    "seoTitle": "Análise do SpeakoFlow: ditado aberto e assistente de voz",
    "intro": "O SpeakoFlow é um app de desktop de código aberto para Windows, macOS e Linux que digita o que você fala em qualquer app e responde a perguntas faladas; o criador o chama de gratuito. A análise cobre recursos, limites de privacidade, instalação e alternativas.",
    "metaDescription": "SpeakoFlow: app de código aberto de ditado e assistente de voz (Windows, Mac, Linux), gratuito e local por padrão segundo o criador. Recursos e limites.",
    "twitterDescription": "Análise do SpeakoFlow: ditado, assistente de voz e notas de reunião de código aberto para Windows, Mac e Linux, grátis segundo o criador. Fontes conferidas, sem testes práticos.",
    "audience": "Pessoas com Windows, Mac ou Linux que querem ditar em qualquer app, fazer perguntas a um assistente de voz ou gravar reuniões, e que querem saber o que fica no computador e o que exige uma chave na nuvem.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "speakoflow review",
    "targetKeywords": [
      "análise speakoflow",
      "app de ditado grátis código aberto",
      "ditado por voz offline windows mac linux",
      "alternativa ditado por voz código aberto",
      "speakoflow assistente de voz privacidade"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Segundo o criador, o SpeakoFlow é um app de desktop gratuito e de código aberto que transforma fala em texto em qualquer app e acrescenta um assistente de voz e notas de reunião.** Ele roda no Windows, macOS e Linux e tem licença MIT. O criador diz que a fala é transcrita por padrão no seu próprio computador e que os serviços na nuvem ficam desligados até você adicionar sua própria chave de API. A análise se baseia no repositório, no site e na página de privacidade, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O SpeakoFlow envia minha voz para a nuvem?",
        "answer": "Por padrão não, segundo o criador. O site e o README dizem que a fala é transcrita no seu computador, a menos que você escolha um serviço na nuvem, e que não há telemetria, análises nem conta. Provedores de fala, assistente e busca na web na nuvem só recebem dados depois que você adiciona sua própria chave.",
        "bullets": [
          "Grátis e com licença MIT, segundo o repositório.",
          "Windows, macOS (Apple silicon e Intel) e Linux.",
          "Última versão lida: 2.2.0, publicada em 21 de outubro de 2026."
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
        "label": "Obter o SpeakoFlow",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que o SpeakoFlow faz",
        "anchor": "what-is-speakoflow"
      },
      {
        "label": "Modelos e limites",
        "anchor": "model-and-limits"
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
            "text": "Segundo o criador, o SpeakoFlow é um app de desktop gratuito e de código aberto para Windows, macOS e Linux que digita sua fala em qualquer app e oferece um assistente de voz."
          },
          {
            "type": "plain-terms",
            "text": "Você segura um atalho, fala e o texto aparece no cursor; outros atalhos fazem uma pergunta ao assistente, iniciam uma conversa falada ou gravam uma reunião, segundo o criador."
          }
        ],
        "items": [
          "Segundo o criador, os modelos de fala rodam por padrão no computador; provedores na nuvem de fala, assistente e voz são opcionais e exigem sua própria chave de API.",
          "Três atalhos: ditar, perguntar ao assistente e uma conversa falada sem as mãos; as notas de reunião estão marcadas como beta.",
          "Extras opcionais, todos desligados por padrão segundo o criador: limpeza de texto (AI cleanup), visão de tela, busca na web e memória.",
          "Segundo o README, os instaladores de Windows e macOS ainda não são assinados por um editor conhecido; no macOS é preciso um comando no Terminal uma única vez.",
          "Última versão lida: 2.2.0, publicada em 21 de outubro de 2026; último commit na branch principal em 31 de outubro de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o SpeakoFlow",
        "content": [
          "**Instale o SpeakoFlow pelo site oficial ou pela página de versões do GitHub.** A versão 2.2.0 traz imagens de disco para Macs com Apple silicon e Intel, um instalador para Windows (.exe e .msi) e pacotes AppImage e .deb para Linux."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[speakoflow.com](https://www.speakoflow.com)"
          },
          {
            "Item": "Downloads (todas as plataformas)",
            "Link": "[SpeakoFlow releases](https://github.com/AbhishekBarali/SpeakoFlow/releases)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[SpeakoFlow on GitHub](https://github.com/AbhishekBarali/SpeakoFlow)"
          },
          {
            "Item": "Documentação",
            "Link": "[SpeakoFlow docs](https://www.speakoflow.com/docs)"
          },
          {
            "Item": "Detalhes de privacidade",
            "Link": "[Privacy details](https://www.speakoflow.com/docs/reference/privacy)"
          }
        ],
        "note": "O README também cita um pacote para Arch Linux (speakoflow-bin no AUR). Segundo o README, as versões de Windows e macOS ainda não são assinadas por um editor conhecido: o Windows pode mostrar um aviso do SmartScreen, e o macOS precisa de um comando no Terminal, uma única vez, para remover a marca de quarentena. Leia as notas de instalação do README antes de decidir."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "SpeakoFlow"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "SpeakoFlow": "2.2.0"
          },
          {
            "Atributo": "Publicada em",
            "SpeakoFlow": "21 de outubro de 2026"
          },
          {
            "Atributo": "Último commit (main)",
            "SpeakoFlow": "31 de outubro de 2026"
          },
          {
            "Atributo": "Licença",
            "SpeakoFlow": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "SpeakoFlow": "Windows, macOS, Linux"
          },
          {
            "Atributo": "Processamento (segundo o criador)",
            "SpeakoFlow": "Local por padrão; nuvem opcional"
          },
          {
            "Atributo": "Preço (segundo o criador)",
            "SpeakoFlow": "Grátis"
          },
          {
            "Atributo": "Criador",
            "SpeakoFlow": "Abhishek Barali (desenvolvedor individual)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-speakoflow",
        "title": "O que o SpeakoFlow faz",
        "content": [
          "**Segundo o README, o SpeakoFlow digita o que você fala no app que está usando e acrescenta um assistente de voz.** Você segura um atalho de teclado, fala e o texto aparece no cursor em qualquer app que aceite texto. Um segundo atalho faz uma pergunta ao assistente sobre o texto selecionado, e um terceiro inicia uma conversa falada sem as mãos.",
          "O README lista mais recursos: gravação de reuniões com transcrição ao vivo e notas (marcada como beta), limpeza de texto («AI cleanup») que remove vícios de fala, um dicionário próprio, tradução para o inglês com alguns modelos, um histórico com reprodução e uma interface em 20 idiomas. Visão de tela, busca na web e memória ficam desligadas até você ativá-las.",
          "O núcleo de ditado vem do projeto de código aberto [Handy](/pt/power-local-llm/handy-review), usado sob licença MIT; o assistente, as conversas, as reuniões, a visão de tela e a memória são desenvolvimentos próprios do SpeakoFlow, segundo o README."
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "Modelos e limites",
        "content": [
          "**O SpeakoFlow deixa cada tarefa rodar no seu computador ou em um provedor que você escolher.** O README lista modelos locais para fala, assistente e respostas faladas, e provedores na nuvem que usam sua própria chave de API."
        ],
        "columns": [
          "Item",
          "Segundo o projeto",
          "Limite"
        ],
        "rows": [
          {
            "Item": "Modelos de fala",
            "Segundo o projeto": "69 no catálogo, ex.: Parakeet, Whisper",
            "Limite": "Precisão e licenças dos modelos não verificadas"
          },
          {
            "Item": "Idiomas",
            "Segundo o projeto": "Whisper 99; Nemotron 28 com detecção auto",
            "Limite": "Precisão por idioma não testada"
          },
          {
            "Item": "Assistente",
            "Segundo o projeto": "llama.cpp embutido, Ollama, LM Studio ou nuvem",
            "Limite": "Provedores na nuvem veem suas perguntas"
          },
          {
            "Item": "Hardware",
            "Segundo o projeto": "GPU ou CPU; Macs Intel só com CPU",
            "Limite": "Sem valor de RAM"
          },
          {
            "Item": "AI cleanup",
            "Segundo o projeto": "SpeakoFlow Mini, 795 MB, local",
            "Limite": "Só inglês por ora; desligado"
          },
          {
            "Item": "Reuniões (beta)",
            "Segundo o projeto": "Microfone e áudio do computador, 2 faixas",
            "Limite": "macOS exige um dispositivo de áudio virtual"
          },
          {
            "Item": "Dispositivos",
            "Segundo o projeto": "Windows, macOS, Linux",
            "Limite": "Sem app para iOS ou Android"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo o criador, a fala é transcrita por padrão no computador, o app não tem telemetria, análises nem conta, e os dados saem do computador só para serviços que você mesmo configura.** A PromptQuorum não inspecionou o tráfego de rede."
        ],
        "items": [
          "A página de privacidade diz que um serviço de fala na nuvem só recebe gravações se você o escolher no lugar de um modelo local, e que um provedor remoto do assistente recebe suas perguntas, o texto selecionado e o contexto da conversa.",
          "Segundo a página de privacidade, capturas de tela só saem do computador se a visão de tela estiver ligada (desligada por padrão) e o modelo pedir uma; as buscas na web vão ao provedor escolhido apenas se você ligar a busca na web.",
          "Segundo a página de privacidade, transcrições de reunião vão para um modelo remoto apenas quando você gera notas ou faz perguntas sobre uma reunião com um provedor remoto.",
          "As verificações de atualização vêm ligadas por padrão e leem um arquivo no GitHub Releases sem dados pessoais, segundo a página de privacidade; você pode desligá-las nas configurações. Os modelos são baixados de hospedagens como Hugging Face ou GitHub.",
          "As chaves de API ficam no armazenamento de credenciais do sistema operacional; em um Linux sem interface e sem Secret Service elas ficam em texto simples no arquivo de configurações, segundo a página de privacidade.",
          "A página de privacidade não informa endereço de empresa, país nem contato além da caixa de feedback do app, e diz que o feedback enviado é tratado por um serviço no Cloudflare Workers."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "O ditado e a gravação de reuniões podem captar a voz de outras pessoas. Segundo o README, nenhum bot entra na reunião, então os outros participantes podem não saber que há uma gravação. Se você precisa informá-los ou obter consentimento depende do seu país e das regras do seu local de trabalho, e a responsabilidade é sua. Isto é informação geral, não aconselhamento jurídico."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SpeakoFlow vs. alternativas",
        "content": [
          "Estas ferramentas de ditado e fala para texto também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço segundo criadores"
        ],
        "rows": [
          {
            "Ferramenta": "SpeakoFlow",
            "Escolha quando": "Você quer ditado com assistente e notas de reunião",
            "Preço segundo criadores": "Grátis"
          },
          {
            "Ferramenta": "[Handy](/pt/power-local-llm/handy-review)",
            "Escolha quando": "Você só precisa de ditado com atalho",
            "Preço segundo criadores": "Grátis"
          },
          {
            "Ferramenta": "[Superwhisper](/pt/power-local-llm/superwhisper-review)",
            "Escolha quando": "Você quer apps de celular e aceita planos pagos",
            "Preço segundo criadores": "Freemium"
          },
          {
            "Ferramenta": "[Vibe](/pt/power-local-llm/vibe-transcribe-review)",
            "Escolha quando": "Você transcreve sobretudo arquivos de áudio e vídeo",
            "Preço segundo criadores": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O SpeakoFlow é gratuito?",
            "a": "Sim, segundo o criador. O site diz que não há plano pago, teste, limite de palavras nem conta, e o repositório tem licença MIT. O roadmap do README cita uma conta na nuvem opcional com assinatura como ideias, não promessas, e diz que o local continua sendo o padrão."
          },
          {
            "q": "O SpeakoFlow funciona offline?",
            "a": "Segundo o criador, sim: fala, limpeza de texto e assistente podem rodar offline com modelos locais depois que os modelos forem baixados. Verificações de atualização, downloads de modelos e qualquer provedor na nuvem precisam de rede."
          },
          {
            "q": "Quais idiomas o SpeakoFlow aceita?",
            "a": "O README cita modelos Whisper para 99 idiomas e Nemotron para 28 idiomas com detecção automática, além de uma interface em 20 idiomas. A limpeza com o SpeakoFlow Mini cobre o inglês por enquanto. A PromptQuorum não testou a precisão por idioma."
          },
          {
            "q": "O SpeakoFlow precisa de GPU?",
            "a": "Nenhum requisito de GPU é informado. O README diz que a transcrição roda na placa de vídeo ou no processador, e que a versão para Mac Intel usa só o processador, mais lento. Os pacotes de Linux exigem glibc 2.39 ou mais recente."
          },
          {
            "q": "Por que o macOS diz que o SpeakoFlow está danificado?",
            "a": "Segundo o README, o app ainda não é assinado pela Apple, por isso o macOS mostra essa mensagem embora o app não esteja danificado; o README traz um comando de Terminal de uso único para resolver. O roadmap prevê assinatura de código. Baixe apenas do site oficial ou da página de versões."
          },
          {
            "q": "O SpeakoFlow grava reuniões?",
            "a": "Sim, como recurso beta segundo o README: grava o microfone e o áudio do computador em duas faixas e escreve notas depois. No macOS, gravar o outro lado de uma chamada exige um dispositivo de áudio virtual como o BlackHole. Avise os participantes onde a lei ou seu empregador exigir."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O SpeakoFlow serve para quem quer ditado de código aberto, que o criador descreve como gratuito, com assistente de voz opcional e notas de reunião no Windows, Mac ou Linux, e com os modelos de fala rodando por padrão no próprio computador, segundo o criador.",
          "As ressalvas: a PromptQuorum não testou velocidade nem precisão; o projeto é jovem (o repositório foi criado em junho de 2026) e liderado por um desenvolvedor individual cujas páginas não citam empresa nem país; os instaladores de Windows e macOS não são assinados, segundo o README; e qualquer provedor na nuvem que você conectar recebe seus dados conforme os próprios termos."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/AbhishekBarali/SpeakoFlow) — README, licença e roadmap.",
          "[Releases](https://github.com/AbhishekBarali/SpeakoFlow/releases) — versão 2.2.0.",
          "[Changelog](https://github.com/AbhishekBarali/SpeakoFlow/blob/main/CHANGELOG.md) — mudanças da 2.2.0.",
          "[Privacy details](https://www.speakoflow.com/docs/reference/privacy) — tratamento de dados.",
          "[Website](https://www.speakoflow.com) — recursos e downloads."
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
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/speakoflow-review-hero-ar.webp",
    "title": "مراجعة SpeakoFlow: إملاء مفتوح المصدر ومساعد صوتي",
    "seoTitle": "مراجعة SpeakoFlow: إملاء مفتوح المصدر ومساعد",
    "intro": "SpeakoFlow تطبيق مكتبي مفتوح المصدر لويندوز وmacOS ولينكس، يكتب ما تقوله في أي تطبيق ويجيب عن الأسئلة المنطوقة، ويصفه مطوّره بأنه مجاني. تتناول المراجعة الميزات وحدود الخصوصية وملاحظات التثبيت والبدائل.",
    "metaDescription": "SpeakoFlow تطبيق إملاء ومساعد صوتي مفتوح المصدر لويندوز وماك ولينكس، مجاني ومحلي افتراضيًا بحسب مطوّره. الميزات والحدود والمصادر.",
    "twitterDescription": "مراجعة SpeakoFlow: إملاء ومساعد صوتي وملاحظات اجتماعات مفتوحة المصدر لويندوز وماك ولينكس، ومجانية بحسب المطوّر. راجعنا المصادر دون تجربة عملية.",
    "audience": "مستخدمو ويندوز وماك ولينكس الذين يريدون الإملاء في أي تطبيق أو سؤال مساعد صوتي أو تسجيل الاجتماعات، ويريدون معرفة ما يبقى على الجهاز وما يحتاج إلى مفتاح سحابي.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "speakoflow review",
    "targetKeywords": [
      "مراجعة speakoflow",
      "تطبيق إملاء مجاني مفتوح المصدر",
      "إملاء صوتي بدون إنترنت windows mac linux",
      "بديل مفتوح المصدر للإملاء الصوتي",
      "speakoflow مساعد صوتي خصوصية"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**بحسب مطوّره، SpeakoFlow تطبيق مكتبي مجاني ومفتوح المصدر يحوّل الكلام إلى نص في أي تطبيق ويضيف مساعدًا صوتيًا وملاحظات اجتماعات.** يعمل على ويندوز وmacOS ولينكس بترخيص MIT. يقول المطوّر إن الكلام يُحوَّل إلى نص افتراضيًا على جهازك، وإن الخدمات السحابية تبقى متوقفة حتى تضيف مفتاح API الخاص بك. تعتمد المراجعة على المستودع والموقع الرسمي وصفحة الخصوصية، لا على تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يرسل SpeakoFlow صوتي إلى السحابة؟",
        "answer": "ليس افتراضيًا، بحسب المطوّر. يذكر الموقع وملف README أن الكلام يُحوَّل إلى نص على جهازك ما لم تختر خدمة سحابية، وأنه لا توجد قياسات عن بُعد ولا تحليلات ولا حساب. لا يتلقى مزوّدو الكلام والمساعد والبحث على الويب السحابيون بيانات إلا بعد أن تضيف مفتاحك الخاص.",
        "bullets": [
          "مجاني وبترخيص MIT بحسب المستودع.",
          "ويندوز وmacOS (Apple silicon وIntel) ولينكس.",
          "آخر إصدار اطلعنا عليه: 2.2.0، نُشر في 21 أكتوبر 2026."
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
        "label": "الحصول على SpeakoFlow",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما يفعله SpeakoFlow",
        "anchor": "what-is-speakoflow"
      },
      {
        "label": "النماذج والحدود",
        "anchor": "model-and-limits"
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
            "text": "بحسب مطوّره، SpeakoFlow تطبيق مكتبي مجاني ومفتوح المصدر لويندوز وmacOS ولينكس يكتب كلامك في أي تطبيق ويقدّم مساعدًا صوتيًا."
          },
          {
            "type": "plain-terms",
            "text": "تضغط اختصارًا وتتكلم فيظهر النص عند المؤشر؛ وبحسب المطوّر تتيح اختصارات أخرى سؤال المساعد أو بدء محادثة صوتية أو تسجيل اجتماع."
          }
        ],
        "items": [
          "بحسب المطوّر، تعمل نماذج الكلام افتراضيًا على الجهاز؛ ومزوّدو الكلام والمساعد والصوت السحابيون اختياريون ويحتاجون مفتاح API خاصًا بك.",
          "ثلاثة اختصارات: الإملاء، وسؤال المساعد، ومحادثة صوتية دون استخدام اليدين؛ وملاحظات الاجتماعات موسومة بأنها تجريبية.",
          "الإضافات الاختيارية كلها متوقفة افتراضيًا بحسب المطوّر: تنقيح النص (AI cleanup)، وقراءة الشاشة، والبحث على الويب، والذاكرة.",
          "بحسب README، لم تُوقَّع مثبّتات ويندوز وmacOS بعد من ناشر معروف؛ ويحتاج macOS إلى أمر في الطرفية مرة واحدة.",
          "آخر إصدار اطلعنا عليه: 2.2.0، نُشر في 21 أكتوبر 2026؛ وآخر commit على الفرع الرئيسي في 31 أكتوبر 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على SpeakoFlow",
        "content": [
          "**ثبّت SpeakoFlow من الموقع الرسمي أو من صفحة الإصدارات على GitHub.** يتضمن الإصدار 2.2.0 صور أقراص لأجهزة ماك بمعالج Apple silicon وIntel، ومثبّتًا لويندوز (‏.exe و.msi)، وحزمتي AppImage و.deb للينكس."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[speakoflow.com](https://www.speakoflow.com)"
          },
          {
            "البند": "التنزيلات (كل المنصات)",
            "الرابط": "[SpeakoFlow releases](https://github.com/AbhishekBarali/SpeakoFlow/releases)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[SpeakoFlow on GitHub](https://github.com/AbhishekBarali/SpeakoFlow)"
          },
          {
            "البند": "الوثائق",
            "الرابط": "[SpeakoFlow docs](https://www.speakoflow.com/docs)"
          },
          {
            "البند": "تفاصيل الخصوصية",
            "الرابط": "[Privacy details](https://www.speakoflow.com/docs/reference/privacy)"
          }
        ],
        "note": "يذكر README أيضًا حزمة لنظام Arch Linux (‏speakoflow-bin في AUR). وبحسب README، لم تُوقَّع إصدارات ويندوز وmacOS بعد من ناشر معروف: قد يعرض ويندوز تنبيه SmartScreen، ويحتاج macOS إلى أمر في الطرفية مرة واحدة لإزالة علامة الحجر. اقرأ ملاحظات التثبيت في README قبل أن تقرر."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "SpeakoFlow"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "SpeakoFlow": "2.2.0"
          },
          {
            "البند": "تاريخ النشر",
            "SpeakoFlow": "21 أكتوبر 2026"
          },
          {
            "البند": "آخر commit (main)",
            "SpeakoFlow": "31 أكتوبر 2026"
          },
          {
            "البند": "الترخيص",
            "SpeakoFlow": "MIT"
          },
          {
            "البند": "المنصة",
            "SpeakoFlow": "ويندوز، macOS، لينكس"
          },
          {
            "البند": "المعالجة (بحسب المطوّر)",
            "SpeakoFlow": "محلية افتراضيًا؛ السحابة اختيارية"
          },
          {
            "البند": "السعر (بحسب المطوّر)",
            "SpeakoFlow": "مجاني"
          },
          {
            "البند": "المطوّر",
            "SpeakoFlow": "Abhishek Barali (مطوّر فرد)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-speakoflow",
        "title": "ما يفعله SpeakoFlow",
        "content": [
          "**بحسب README، يكتب SpeakoFlow ما تقوله في التطبيق الذي تستخدمه ويضيف فوق ذلك مساعدًا صوتيًا.** تضغط اختصار لوحة المفاتيح وتتكلم فيظهر النص عند المؤشر في أي تطبيق يقبل النص. اختصار ثانٍ يسأل المساعد عن النص المحدد، وثالث يبدأ محادثة صوتية دون استخدام اليدين.",
          "يذكر README مزيدًا من الميزات: تسجيل الاجتماعات مع نص مباشر وملاحظات (موسوم بأنه تجريبي)، وتنقيح النص «AI cleanup» الذي يحذف كلمات الحشو، وقاموسًا خاصًا، وترجمة إلى الإنجليزية مع بعض النماذج، وسجلًا يمكن تشغيله، وواجهة بـ 20 لغة. وتبقى قراءة الشاشة والبحث على الويب والذاكرة متوقفة حتى تفعّلها.",
          "تأتي نواة الإملاء من مشروع [Handy](/ar/power-local-llm/handy-review) المفتوح المصدر وتُستخدم بترخيص MIT؛ أما المساعد والمحادثات والاجتماعات وقراءة الشاشة والذاكرة فهي من تطوير SpeakoFlow نفسه بحسب README."
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "النماذج والحدود",
        "content": [
          "**يتيح SpeakoFlow تشغيل كل مهمة على جهازك أو لدى مزوّد تختاره.** يذكر README نماذج محلية للكلام والمساعد والردود المنطوقة، ومزوّدين سحابيين يستخدمون مفتاح API الخاص بك."
        ],
        "columns": [
          "البند",
          "بحسب المشروع",
          "الحد"
        ],
        "rows": [
          {
            "البند": "نماذج الكلام",
            "بحسب المشروع": "69 في الفهرس، مثل Parakeet وWhisper",
            "الحد": "الدقة وتراخيص النماذج لم تُفحص"
          },
          {
            "البند": "اللغات",
            "بحسب المشروع": "Whisper 99؛ Nemotron 28 مع كشف تلقائي",
            "الحد": "الدقة لكل لغة لم تُختبر"
          },
          {
            "البند": "المساعد",
            "بحسب المشروع": "llama.cpp مدمج أو Ollama أو LM Studio أو سحابة",
            "الحد": "المزوّدون السحابيون يتلقون أسئلتك"
          },
          {
            "البند": "العتاد",
            "بحسب المشروع": "GPU أو CPU؛ أجهزة Intel ماك بالمعالج فقط",
            "الحد": "لا رقم للذاكرة"
          },
          {
            "البند": "AI cleanup",
            "بحسب المشروع": "SpeakoFlow Mini، ‏795 MB، محلي",
            "الحد": "الإنجليزية فقط حاليًا؛ متوقف افتراضيًا"
          },
          {
            "البند": "الاجتماعات (تجريبي)",
            "بحسب المشروع": "الميكروفون وصوت الجهاز في مسارين",
            "الحد": "macOS يحتاج جهاز صوت افتراضيًا"
          },
          {
            "البند": "الأجهزة",
            "بحسب المشروع": "ويندوز، macOS، لينكس",
            "الحد": "لا تطبيق لـ iOS أو Android"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**بحسب المطوّر، يُحوَّل الكلام إلى نص افتراضيًا على الجهاز، ولا يملك التطبيق قياسات عن بُعد ولا تحليلات ولا حسابًا، ولا تغادر البيانات الجهاز إلا إلى خدمات تُعدّها بنفسك.** لم تفحص PromptQuorum حركة الشبكة."
        ],
        "items": [
          "تقول صفحة الخصوصية إن خدمة كلام سحابية لا تتلقى التسجيلات إلا إذا اخترتها بدل نموذج محلي، وإن مزوّد المساعد البعيد يتلقى أسئلتك والنص المحدد وسياق المحادثة.",
          "بحسب صفحة الخصوصية، لا تغادر لقطات الشاشة الجهاز إلا إذا كانت قراءة الشاشة مفعّلة (متوقفة افتراضيًا) وطلب النموذج لقطة؛ ولا تُرسل عمليات البحث إلى مزوّد البحث الذي اخترته إلا إذا فعّلت البحث على الويب.",
          "بحسب صفحة الخصوصية، لا تُرسل نصوص الاجتماعات إلى نموذج بعيد إلا عندما تُنشئ ملاحظات أو تسأل عن اجتماع باستخدام مزوّد بعيد.",
          "بحسب صفحة الخصوصية، فحص التحديثات مفعّل افتراضيًا ويقرأ ملفًا على GitHub Releases دون بيانات شخصية، ويمكن إيقافه من الإعدادات. وتُنزَّل النماذج من مضيفين مثل Hugging Face أو GitHub.",
          "تُحفظ مفاتيح API في مخزن بيانات الاعتماد في نظام التشغيل؛ وبحسب صفحة الخصوصية تُحفظ نصًا صريحًا في ملف الإعدادات على لينكس بلا واجهة رسومية ودون Secret Service.",
          "لا تذكر صفحة الخصوصية عنوان شركة ولا بلدًا ولا جهة اتصال سوى نافذة الملاحظات داخل التطبيق، وتقول إن خدمة على Cloudflare Workers تعالج الملاحظات التي ترسلها."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "قد يلتقط الإملاء وتسجيل الاجتماعات أصوات أشخاص آخرين. بحسب README لا ينضم روبوت إلى الاجتماع، لذا قد لا يعلم بقية المشاركين بوجود تسجيل. ويعتمد وجوب إبلاغهم أو أخذ موافقتهم على بلدك وقواعد جهة عملك، والمسؤولية عليك. هذه معلومات عامة وليست استشارة قانونية."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SpeakoFlow مقابل البدائل",
        "content": [
          "هذه أدوات الإملاء وتحويل الكلام إلى نص الموجودة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر بحسب المطوّرين"
        ],
        "rows": [
          {
            "الأداة": "SpeakoFlow",
            "اخترها عندما": "تريد إملاءً مع مساعد وملاحظات اجتماعات",
            "السعر بحسب المطوّرين": "مجاني"
          },
          {
            "الأداة": "[Handy](/ar/power-local-llm/handy-review)",
            "اخترها عندما": "تحتاج إملاءً بالضغط للتحدث فقط",
            "السعر بحسب المطوّرين": "مجاني"
          },
          {
            "الأداة": "[Superwhisper](/ar/power-local-llm/superwhisper-review)",
            "اخترها عندما": "تريد تطبيقات هاتف وتقبل الخطط المدفوعة",
            "السعر بحسب المطوّرين": "مجاني جزئيًا"
          },
          {
            "الأداة": "[Vibe](/ar/power-local-llm/vibe-transcribe-review)",
            "اخترها عندما": "تفرّغ غالبًا ملفات صوت وفيديو",
            "السعر بحسب المطوّرين": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل SpeakoFlow مجاني؟",
            "a": "نعم بحسب المطوّر. يذكر الموقع أنه لا توجد خطة مدفوعة ولا فترة تجريبية ولا حد للكلمات ولا حساب، والمستودع بترخيص MIT. وتذكر خريطة الطريق في README حسابًا سحابيًا اختياريًا مع اشتراك كأفكار لا وعود، وتقول إن الوضع المحلي يبقى الافتراضي."
          },
          {
            "q": "هل يعمل SpeakoFlow بدون إنترنت؟",
            "a": "بحسب المطوّر، نعم: يمكن تشغيل الكلام وتنقيح النص والمساعد دون إنترنت بنماذج محلية بعد تنزيلها. أما فحص التحديثات وتنزيل النماذج وأي مزوّد سحابي فيحتاج إلى الشبكة."
          },
          {
            "q": "ما اللغات التي يدعمها SpeakoFlow؟",
            "a": "يذكر README نماذج Whisper لـ 99 لغة وNemotron لـ 28 لغة مع كشف تلقائي، إضافة إلى واجهة بـ 20 لغة. ويغطي تنقيح النص عبر SpeakoFlow Mini الإنجليزية حاليًا. لم تختبر PromptQuorum الدقة لكل لغة."
          },
          {
            "q": "هل يحتاج SpeakoFlow إلى بطاقة رسوميات؟",
            "a": "لا يُذكر شرط لبطاقة رسوميات. يقول README إن التحويل يعمل على بطاقة الرسوميات أو المعالج، وإن إصدار Intel ماك يعمل على المعالج فقط وهو أبطأ. وتحتاج حزم لينكس إلى glibc 2.39 أو أحدث."
          },
          {
            "q": "لماذا يقول macOS إن SpeakoFlow تالف؟",
            "a": "بحسب README لم يُوقَّع التطبيق من Apple بعد، لذا يعرض macOS هذه الرسالة مع أن التطبيق غير تالف؛ ويورد README أمرًا في الطرفية يُنفَّذ مرة واحدة. وتدرج خريطة الطريق توقيع الشيفرة كخطوة مخطط لها. نزّل من الموقع الرسمي أو صفحة الإصدارات فقط."
          },
          {
            "q": "هل يستطيع SpeakoFlow تسجيل الاجتماعات؟",
            "a": "نعم، كميزة تجريبية بحسب README: يسجّل الميكروفون وصوت الجهاز في مسارين ويكتب الملاحظات بعد ذلك. وعلى macOS يحتاج تسجيل الطرف الآخر من المكالمة إلى جهاز صوت افتراضي مثل BlackHole. أبلغ المشاركين حيث يشترط القانون أو جهة عملك ذلك."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب SpeakoFlow من يريد إملاءً مفتوح المصدر يصفه المطوّر بأنه مجاني، مع مساعد صوتي اختياري وملاحظات اجتماعات على ويندوز أو ماك أو لينكس، مع تشغيل نماذج الكلام افتراضيًا على جهازه، بحسب المطوّر.",
          "التحفظات: لم تختبر PromptQuorum السرعة ولا الدقة؛ والمشروع حديث (أُنشئ المستودع في يونيو 2026) ويقوده مطوّر فرد لا تذكر صفحاته شركة ولا بلدًا؛ ومثبّتات ويندوز وmacOS غير موقّعة بحسب README؛ وأي مزوّد سحابي تربطه يتلقى بياناتك وفق شروطه الخاصة."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/AbhishekBarali/SpeakoFlow) — README والترخيص وخريطة الطريق.",
          "[Releases](https://github.com/AbhishekBarali/SpeakoFlow/releases) — الإصدار 2.2.0.",
          "[Changelog](https://github.com/AbhishekBarali/SpeakoFlow/blob/main/CHANGELOG.md) — تغييرات 2.2.0.",
          "[Privacy details](https://www.speakoflow.com/docs/reference/privacy) — معالجة البيانات.",
          "[Website](https://www.speakoflow.com) — الميزات والتنزيلات."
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
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/speakoflow-review-hero-ko.webp",
    "title": "SpeakoFlow 리뷰: 오픈소스 음성 입력과 음성 비서",
    "seoTitle": "SpeakoFlow 리뷰: 오픈소스 음성 입력·비서",
    "intro": "SpeakoFlow는 말한 내용을 어떤 앱에든 입력하고 음성 질문에 답하는 Windows·macOS·Linux용 오픈소스 데스크톱 앱으로, 개발자는 무료라고 설명합니다. 기능, 개인정보 한계, 설치 시 유의점, 대안을 정리했습니다.",
    "metaDescription": "SpeakoFlow는 Windows·Mac·Linux용 오픈소스 음성 입력·음성 비서 앱으로, 개발자에 따르면 무료이며 기본은 로컬 처리입니다. 기능과 한계, 확인한 출처.",
    "twitterDescription": "SpeakoFlow 리뷰: Windows·Mac·Linux용 오픈소스 음성 입력, 음성 비서, 회의 메모(개발자에 따르면 무료). 출처 확인, 직접 테스트하지 않았습니다.",
    "audience": "Windows, Mac, Linux에서 어떤 앱에든 음성으로 입력하거나, 음성 비서에게 질문하거나, 회의를 녹음하려는 사람. 무엇이 내 컴퓨터에 남고 무엇에 클라우드 키가 필요한지 알고 싶은 사람에게 맞습니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "speakoflow review",
    "targetKeywords": [
      "speakoflow 리뷰",
      "무료 오픈소스 음성 입력 앱",
      "오프라인 음성 입력 windows mac linux",
      "오픈소스 음성 입력 대안",
      "speakoflow 음성 비서 개인정보"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**개발자에 따르면 SpeakoFlow는 어떤 앱에서든 음성을 텍스트로 바꾸고 음성 비서와 회의 메모를 더한 무료 오픈소스 데스크톱 앱입니다.** Windows, macOS, Linux에서 실행되며 MIT 라이선스입니다. 개발자는 음성이 기본적으로 내 컴퓨터에서 변환되고, 클라우드 서비스는 직접 API 키를 추가하기 전까지 꺼져 있다고 설명합니다. 이 리뷰는 저장소, 공식 웹사이트, 개인정보 페이지를 바탕으로 했으며 직접 테스트한 것은 아닙니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "SpeakoFlow는 내 음성을 클라우드로 보내나요?",
        "answer": "개발자에 따르면 기본적으로는 보내지 않습니다. 웹사이트와 README는 클라우드 서비스를 고르지 않는 한 음성이 내 컴퓨터에서 변환되며 텔레메트리, 분석, 계정이 없다고 설명합니다. 클라우드 음성 인식, 비서, 웹 검색 제공자는 내가 직접 키를 추가한 뒤에만 데이터를 받습니다.",
        "bullets": [
          "저장소에 따르면 무료이며 MIT 라이선스입니다.",
          "Windows, macOS(Apple silicon과 Intel), Linux.",
          "확인한 최신 버전: 2.2.0, 2026년 10월 21일 공개."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "SpeakoFlow 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "하는 일",
        "anchor": "what-is-speakoflow"
      },
      {
        "label": "모델과 한계",
        "anchor": "model-and-limits"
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
            "text": "개발자에 따르면 SpeakoFlow는 음성을 어떤 앱에든 입력하고 음성 비서까지 갖춘 Windows·macOS·Linux용 무료 오픈소스 데스크톱 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "단축키를 누른 채 말하면 커서 위치에 텍스트가 입력되고, 개발자에 따르면 다른 단축키로 비서에게 질문하거나 음성 대화를 시작하거나 회의를 녹음할 수 있습니다."
          }
        ],
        "items": [
          "개발자에 따르면 음성 모델은 기본적으로 컴퓨터에서 실행되며, 음성 인식·비서·음성 합성용 클라우드 제공자는 선택 사항이고 직접 API 키가 필요합니다.",
          "단축키는 세 가지입니다: 음성 입력, 비서에게 질문, 손을 쓰지 않는 음성 대화. 회의 메모는 베타로 표시되어 있습니다.",
          "개발자에 따르면 선택 기능은 모두 기본적으로 꺼져 있습니다: 텍스트 다듬기(AI cleanup), 화면 인식, 웹 검색, 메모리.",
          "README에 따르면 Windows와 macOS 설치 파일은 아직 알려진 게시자의 서명이 없으며, macOS에서는 터미널 명령을 한 번 실행해야 합니다.",
          "확인한 최신 버전: 2.2.0, 2026년 10월 21일 공개. main 브랜치의 마지막 커밋은 2026년 10월 31일."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "SpeakoFlow 받기",
        "content": [
          "**SpeakoFlow는 공식 웹사이트나 GitHub 릴리스 페이지에서 설치합니다.** 2.2.0 릴리스에는 Apple silicon과 Intel Mac용 디스크 이미지, Windows 설치 파일(.exe, .msi), Linux용 AppImage와 .deb 패키지가 있습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[speakoflow.com](https://www.speakoflow.com)"
          },
          {
            "항목": "다운로드(모든 플랫폼)",
            "링크": "[SpeakoFlow releases](https://github.com/AbhishekBarali/SpeakoFlow/releases)"
          },
          {
            "항목": "소스 코드",
            "링크": "[SpeakoFlow on GitHub](https://github.com/AbhishekBarali/SpeakoFlow)"
          },
          {
            "항목": "문서",
            "링크": "[SpeakoFlow docs](https://www.speakoflow.com/docs)"
          },
          {
            "항목": "개인정보 세부 내용",
            "링크": "[Privacy details](https://www.speakoflow.com/docs/reference/privacy)"
          }
        ],
        "note": "README에는 Arch Linux 패키지(AUR의 speakoflow-bin)도 나와 있습니다. README에 따르면 Windows와 macOS 빌드는 아직 알려진 게시자의 서명이 없어 Windows에서는 SmartScreen 알림이 뜰 수 있고, macOS에서는 격리 표시를 지우기 위해 터미널 명령을 한 번 실행해야 합니다. 결정하기 전에 README의 설치 안내를 읽어 보세요."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "SpeakoFlow"
        ],
        "rows": [
          {
            "항목": "버전",
            "SpeakoFlow": "2.2.0"
          },
          {
            "항목": "공개일",
            "SpeakoFlow": "2026년 10월 21일"
          },
          {
            "항목": "마지막 커밋(main)",
            "SpeakoFlow": "2026년 10월 31일"
          },
          {
            "항목": "라이선스",
            "SpeakoFlow": "MIT"
          },
          {
            "항목": "플랫폼",
            "SpeakoFlow": "Windows, macOS, Linux"
          },
          {
            "항목": "처리 방식(개발자 설명)",
            "SpeakoFlow": "기본은 로컬, 클라우드는 선택"
          },
          {
            "항목": "가격(개발자 설명)",
            "SpeakoFlow": "무료"
          },
          {
            "항목": "개발자",
            "SpeakoFlow": "Abhishek Barali(개인 개발자)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-speakoflow",
        "title": "SpeakoFlow가 하는 일",
        "content": [
          "**README에 따르면 SpeakoFlow는 사용 중인 앱에 말한 내용을 입력하고, 그 위에 음성 비서를 더합니다.** 키보드 단축키를 누른 채 말하면 텍스트를 받는 모든 앱의 커서 위치에 글자가 나타납니다. 두 번째 단축키는 선택한 텍스트에 대해 비서에게 질문하고, 세 번째는 손을 쓰지 않는 음성 대화를 시작합니다.",
          "README에는 실시간 변환과 메모가 있는 회의 녹음(베타로 표시), 군더더기 말을 없애는 “AI cleanup” 텍스트 다듬기, 사용자 사전, 일부 모델의 영어 번역, 재생 가능한 기록, 20개 언어 인터페이스도 나와 있습니다. 화면 인식, 웹 검색, 메모리는 직접 켜기 전까지 꺼져 있습니다.",
          "음성 입력의 핵심은 MIT 라이선스로 사용하는 오픈소스 [Handy](/ko/power-local-llm/handy-review)에서 가져왔으며, 비서·대화·회의·화면 인식·메모리는 SpeakoFlow 자체 기능이라고 README는 설명합니다."
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "모델과 한계",
        "content": [
          "**SpeakoFlow에서는 각 작업을 내 컴퓨터에서 실행하거나 내가 고른 제공자에게 맡길 수 있습니다.** README에는 음성 인식, 비서, 음성 응답용 로컬 모델과 직접 API 키로 쓰는 클라우드 제공자가 나와 있습니다."
        ],
        "columns": [
          "항목",
          "프로젝트 설명",
          "한계"
        ],
        "rows": [
          {
            "항목": "음성 모델",
            "프로젝트 설명": "카탈로그 69개(Parakeet, Whisper 등)",
            "한계": "정확도와 모델 라이선스는 미확인"
          },
          {
            "항목": "언어",
            "프로젝트 설명": "Whisper 99개, Nemotron 28개(자동 감지)",
            "한계": "언어별 정확도는 미검증"
          },
          {
            "항목": "비서",
            "프로젝트 설명": "내장 llama.cpp, Ollama, LM Studio, 클라우드",
            "한계": "클라우드 제공자가 질문을 받음"
          },
          {
            "항목": "하드웨어",
            "프로젝트 설명": "GPU 또는 CPU, Intel Mac은 CPU만",
            "한계": "RAM 수치는 없음"
          },
          {
            "항목": "AI cleanup",
            "프로젝트 설명": "SpeakoFlow Mini, 795 MB, 로컬",
            "한계": "현재 영어만, 기본은 꺼짐"
          },
          {
            "항목": "회의(베타)",
            "프로젝트 설명": "마이크와 컴퓨터 소리를 두 트랙으로 녹음",
            "한계": "macOS는 가상 오디오 장치 필요"
          },
          {
            "항목": "기기",
            "프로젝트 설명": "Windows, macOS, Linux",
            "한계": "iOS·Android 앱은 없음"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**개발자에 따르면 음성은 기본적으로 컴퓨터에서 변환되고, 앱에는 텔레메트리·분석·계정이 없으며, 데이터는 내가 직접 설정한 서비스로만 나갑니다.** PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다."
        ],
        "items": [
          "개인정보 페이지에 따르면 클라우드 음성 인식 서비스는 로컬 모델 대신 직접 골랐을 때만 녹음을 받고, 원격 비서 제공자는 질문, 선택한 텍스트, 대화 맥락을 받습니다.",
          "개인정보 페이지에 따르면 스크린샷은 화면 인식이 켜져 있고(기본은 꺼짐) 모델이 요청할 때만 컴퓨터를 떠납니다. 웹 검색어는 웹 검색을 켠 경우에만 내가 고른 검색 제공자로 전송됩니다.",
          "개인정보 페이지에 따르면 회의 변환 텍스트는 원격 제공자로 메모를 만들거나 회의에 관해 질문할 때만 원격 모델로 전송됩니다.",
          "개인정보 페이지에 따르면 업데이트 확인은 기본으로 켜져 있고 개인 데이터 없이 GitHub Releases의 파일을 읽으며, 설정에서 끌 수 있습니다. 모델은 Hugging Face나 GitHub 같은 호스트에서 내려받습니다.",
          "API 키는 운영체제의 자격 증명 저장소에 보관됩니다. 개인정보 페이지에 따르면 화면 없는 Linux에 Secret Service가 없으면 설정 파일에 평문으로 저장됩니다.",
          "개인정보 페이지에는 앱 안의 피드백 창 외에 회사 주소, 국가, 연락처가 나와 있지 않으며, 보낸 피드백은 Cloudflare Workers의 서비스가 처리한다고 적혀 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "음성 입력과 회의 녹음에는 다른 사람의 목소리가 담길 수 있습니다. README에 따르면 회의에 봇이 참여하지 않으므로 다른 참석자는 녹음 중인 사실을 모를 수 있습니다. 참석자에게 알리거나 동의를 받아야 하는지는 사는 나라와 직장의 규정에 따라 다르며, 책임은 사용자에게 있습니다. 이는 일반적인 정보이며 법률 자문이 아닙니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SpeakoFlow와 대안 비교",
        "content": [
          "디렉터리에는 다음 음성 입력·음성 인식 도구도 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격(각 개발자 설명)"
        ],
        "rows": [
          {
            "도구": "SpeakoFlow",
            "이럴 때 선택": "음성 입력에 비서와 회의 메모까지 원할 때",
            "가격(각 개발자 설명)": "무료"
          },
          {
            "도구": "[Handy](/ko/power-local-llm/handy-review)",
            "이럴 때 선택": "푸시투토크 음성 입력만 필요할 때",
            "가격(각 개발자 설명)": "무료"
          },
          {
            "도구": "[Superwhisper](/ko/power-local-llm/superwhisper-review)",
            "이럴 때 선택": "모바일 앱을 원하고 유료 요금제도 괜찮을 때",
            "가격(각 개발자 설명)": "부분 유료"
          },
          {
            "도구": "[Vibe](/ko/power-local-llm/vibe-transcribe-review)",
            "이럴 때 선택": "주로 오디오·영상 파일을 변환할 때",
            "가격(각 개발자 설명)": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "SpeakoFlow는 무료인가요?",
            "a": "개발자에 따르면 무료입니다. 웹사이트는 유료 요금제, 체험 기간, 단어 수 제한, 계정이 없다고 밝히며 저장소는 MIT 라이선스입니다. README 로드맵에는 선택형 클라우드 계정과 구독이 약속이 아닌 구상으로 올라 있고, 기본은 계속 로컬이라고 합니다."
          },
          {
            "q": "SpeakoFlow는 오프라인에서 작동하나요?",
            "a": "개발자에 따르면 작동합니다. 모델을 내려받은 뒤에는 음성 인식, 텍스트 다듬기, 비서를 로컬 모델로 오프라인 실행할 수 있습니다. 업데이트 확인, 모델 다운로드, 클라우드 제공자에는 네트워크가 필요합니다."
          },
          {
            "q": "SpeakoFlow는 어떤 언어를 지원하나요?",
            "a": "README는 Whisper 모델 99개 언어, Nemotron 28개 언어(자동 감지), 20개 언어 인터페이스를 언급합니다. 저장소의 로케일 파일에는 한국어(ko)도 포함되어 있습니다. SpeakoFlow Mini 텍스트 다듬기는 현재 영어만 다룹니다. PromptQuorum은 언어별 정확도를 테스트하지 않았습니다."
          },
          {
            "q": "SpeakoFlow에는 GPU가 필요한가요?",
            "a": "GPU 요건은 명시되어 있지 않습니다. README는 변환이 그래픽 카드나 프로세서에서 실행되고, Intel Mac 빌드는 프로세서만 사용해 더 느리다고 설명합니다. Linux 패키지에는 glibc 2.39 이상이 필요합니다."
          },
          {
            "q": "macOS에서 SpeakoFlow가 손상되었다고 나오는 이유는 무엇인가요?",
            "a": "README에 따르면 앱이 아직 Apple의 서명을 받지 않아 앱이 손상되지 않았는데도 macOS가 이 메시지를 표시합니다. README에는 한 번만 실행하는 터미널 명령이 안내되어 있고, 로드맵에는 코드 서명이 예정으로 올라 있습니다. 공식 웹사이트나 릴리스 페이지에서만 내려받으세요."
          },
          {
            "q": "SpeakoFlow로 회의를 녹음할 수 있나요?",
            "a": "README에 따르면 베타 기능으로 가능합니다. 마이크와 컴퓨터 소리를 두 트랙으로 녹음하고 끝난 뒤 메모를 작성합니다. macOS에서 통화 상대방 소리를 녹음하려면 BlackHole 같은 가상 오디오 장치가 필요합니다. 법이나 직장 규정이 요구하는 경우 참석자에게 알리세요."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "SpeakoFlow는 Windows, Mac, Linux에서 개발자가 무료라고 설명하는 오픈소스 음성 입력에 선택형 음성 비서와 회의 메모를 더하려는 사람에게 맞습니다. 개발자에 따르면 음성 모델은 기본적으로 내 컴퓨터에서 실행됩니다.",
          "유의할 점: PromptQuorum은 속도와 정확도를 테스트하지 않았습니다. 프로젝트는 비교적 새롭고(저장소는 2026년 6월 생성) 개인 개발자가 이끌며 페이지에 회사나 국가가 나와 있지 않습니다. README에 따르면 Windows와 macOS 설치 파일은 서명되지 않았고, 연결한 클라우드 제공자는 각자의 약관에 따라 데이터를 받습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/AbhishekBarali/SpeakoFlow) — README, 라이선스, 로드맵.",
          "[Releases](https://github.com/AbhishekBarali/SpeakoFlow/releases) — 2.2.0 버전.",
          "[Changelog](https://github.com/AbhishekBarali/SpeakoFlow/blob/main/CHANGELOG.md) — 2.2.0 변경 사항.",
          "[Privacy details](https://www.speakoflow.com/docs/reference/privacy) — 데이터 처리.",
          "[Website](https://www.speakoflow.com) — 기능과 다운로드."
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
