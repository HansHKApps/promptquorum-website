// Jarvis by isair Review (local desktop voice assistant; NOT the Reezxy "Jarvis" covered by jarvis-mac-review)
// Slug: isair-jarvis-review
// Companion to: jarvis-mac-review, openvoiceos-review, home-assistant-assist-review, leon-ai-review
// Sources (all read 2026-12-25, no hands-on testing): barissencan.com/jarvis (home, privacy, getting-started; robots.txt empty),
// github.com/isair/jarvis (README, LICENSE, releases, commits, issues 172 and 1308). No founder badge. Free for non-commercial use: no prices.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://barissencan.com/jarvis/",
    "nugget": {
      "angle": "no dictation on macOS 26",
      "fact": "Jarvis dictation is unavailable on macOS 26 and later.",
      "sourceUrl": "https://github.com/isair/jarvis/issues/172",
      "readDate": "2026-12-25"
    },
    "title": "Jarvis by isair Review: No Dictation on macOS 26",
    "seoTitle": "Jarvis by isair Review: No Dictation on macOS 26",
    "intro": "Jarvis by Baris Sencan (GitHub user isair) is a voice and text assistant for macOS, Windows and Linux that runs speech recognition, a language model and speech output on hardware you control. It is free for non-commercial use. The latest release is 2.10.1 of 20 December 2026. PromptQuorum has read the [official site](https://barissencan.com/jarvis/), repository and licence but has not installed or tested Jarvis. Many unrelated products share the name; this page is about isair/jarvis only.",
    "metaDescription": "Jarvis by isair reviewed: a local voice assistant for macOS, Windows and Linux. Dictation limits, non-commercial licence, unsigned builds and data.",
    "twitterDescription": "Jarvis by isair is a local voice assistant. Its dictation feature does not work on macOS 26 or later.",
    "audience": "People who want a local voice assistant on a desktop computer and need to know its platform limits and licence first.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Jarvis isair review",
    "targetKeywords": [
      "jarvis isair",
      "jarvis isair review",
      "isair jarvis github",
      "jarvis local ai assistant",
      "jarvis voice assistant ollama",
      "jarvis download",
      "local voice assistant desktop"
    ],
    "current_models_mentioned": [
      "Gemma",
      "Qwen",
      "Whisper",
      "Piper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Jarvis by isair is a desktop voice assistant that can keep speech, chat model and memory on your own computer.** **Its hold-to-dictate feature is unavailable on macOS 26 and later.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Jarvis work on the newest macOS?",
        "answer": "The assistant is offered for macOS, but the project states that dictation into other apps is unavailable on macOS 26 and later.",
        "bullets": [
          "Free for personal and other non-commercial use; commercial use needs a separate licence.",
          "Downloads for macOS (Apple Silicon and Intel), Windows x64 and Linux x64.",
          "Uses Ollama or an OpenAI-compatible server such as LM Studio.",
          "Release 2.10.1, dated 20 December 2026."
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
        "label": "Before You Install Jarvis",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Jarvis?",
        "anchor": "what-is-isair-jarvis"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features the Sources Describe",
        "anchor": "key-features"
      },
      {
        "label": "Requirements and Limits",
        "anchor": "requirements"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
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
            "text": "Jarvis is a desktop assistant you address by name, which answers by voice or text using models on your machine."
          },
          {
            "type": "plain-terms",
            "text": "It can listen in a room, keep a short temporary transcript, and answer when you ask it what it thinks."
          }
        ],
        "items": [
          "Maintenance: release 2.10.1 and commits on 20 December 2026, so no stale-project warning applies.",
          "Models: Ollama or an OpenAI-compatible server, plus local speech recognition and Piper voices.",
          "Licence: a custom non-commercial licence, not an open-source one.",
          "Memory: a diary and knowledge graph stored on your computer, per the project."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the official site, repository and licence, read on 25 December 2026. PromptQuorum has not installed, run or benchmarked Jarvis."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Jarvis",
        "content": "**Check your operating system and your intended use first.**",
        "items": [
          "Dictation is unavailable on macOS 26+ ([project issue](https://github.com/isair/jarvis/issues/172)); on Linux it needs X11, with limited Wayland support.",
          "The [licence](https://github.com/isair/jarvis/blob/main/LICENSE) permits non-commercial use only; business use needs a separate commercial licence.",
          "Windows: a [user report](https://github.com/isair/jarvis/issues/1308) from 17 December 2026 says the unsigned build was blocked by an enforced Application Control policy.",
          "While voice listening is on, a short rolling transcript includes nearby speech. Tell people in the room, and pause listening when needed.",
          "Alternatives: [Jarvis for Mac](/power-local-llm/jarvis-mac-review) (a different project), [OpenVoiceOS](/power-local-llm/openvoiceos-review) or [Home Assistant Assist](/power-local-llm/home-assistant-assist-review)."
        ]
      },
      "overview": {
        "id": "what-is-isair-jarvis",
        "title": "What Is Jarvis?",
        "content": [
          "**Jarvis is meant to join a conversation: you say its name anywhere in a sentence and follow up naturally.** A floating face, a tray menu and a text chat window belong to the app.",
          "The project lists web search, weather, screenshot text recognition, file access, timers, MCP tools and optional dictation. The project says it is developed primarily on macOS, so Windows and Linux behaviour may differ."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Jarvis is downloaded from GitHub Releases as an archive you extract and run.**"
        ],
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "macOS",
            "Details": "Zip for Apple Silicon or Intel; move to Applications, then right-click and Open"
          },
          {
            "Item": "Windows",
            "Details": "x64 zip; extract and run Jarvis.exe"
          },
          {
            "Item": "Linux",
            "Details": "x64 tar.gz, built on Ubuntu 24.04"
          },
          {
            "Item": "Download",
            "Details": "[GitHub Releases](https://github.com/isair/jarvis/releases)"
          },
          {
            "Item": "Website",
            "Details": "[barissencan.com/jarvis](https://barissencan.com/jarvis/)"
          },
          {
            "Item": "Privacy page",
            "Details": "[barissencan.com/jarvis/privacy](https://barissencan.com/jarvis/privacy/)"
          }
        ],
        "note": "Release 2.10.1 of 20 December 2026. A setup wizard helps you pick speech and chat models and a model server."
      },
      "features": {
        "id": "key-features",
        "title": "Features the Sources Describe",
        "content": [
          "**These functions come from the project’s own pages; none has been tested here.**"
        ],
        "items": [
          "**Voice and text chat** that share one conversation; text replies are silent.",
          "**Local memory** you can browse in a Memory Viewer.",
          "**Dictation** into other apps with a hotkey, where supported.",
          "**MCP servers** for browser automation, smart-home control and other tools.",
          "**Spoken stop commands** and an optional “shhh” sound to interrupt a reply."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requirements and Limits",
        "content": [
          "**Memory needs depend on the models you choose.**"
        ],
        "items": [
          "The README’s default chat model is gemma4:e4b, with smaller options for limited hardware.",
          "Speech recognition and, if different, a second fast model also need memory.",
          "Source installations need Python 3.11 or later; the release archives do not require it.",
          "Model downloads need a connection once; web search and weather need it while in use."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The project says speech recognition, models, speech output and memory can all run on your computer, and no cloud AI service is required.** A model endpoint you set elsewhere receives the requests sent to it; see the [privacy page](https://barissencan.com/jarvis/privacy/).",
          "The README states that sensitive information is redacted before it reaches model context or the saved diary, and that web tools, MCP integrations, model downloads and update checks can use the network. Its settings for reducing network access are not a firewall."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the project’s declarations. PromptQuorum has not inspected network traffic or tested the redaction."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Jarvis for Mac](/power-local-llm/jarvis-mac-review)",
            "Platforms": "macOS",
            "Price / license": "Free / see review",
            "Key difference": "A different, macOS-only project with the same name"
          },
          {
            "App": "[OpenVoiceOS](/power-local-llm/openvoiceos-review)",
            "Platforms": "Linux, macOS, Raspberry Pi, Docker",
            "Price / license": "Free / Apache 2.0",
            "Key difference": "Community voice platform for Linux and Raspberry Pi"
          },
          {
            "App": "[Home Assistant Assist](/power-local-llm/home-assistant-assist-review)",
            "Platforms": "Home Assistant, Android, iOS",
            "Price / license": "Free / Apache 2.0",
            "Key difference": "Voice assistant inside a smart-home system"
          },
          {
            "App": "[Leon](/power-local-llm/leon-ai-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Open-source personal assistant framework"
          }
        ],
        "note": "Check each project’s current licence and requirements; none was tested against Jarvis."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is this the same as the Jarvis for Mac app?",
            "a": "No. That app is a separate project by another developer. This page covers isair/jarvis."
          },
          {
            "q": "Can I use Jarvis at work?",
            "a": "The licence allows non-commercial use for free. Commercial use requires a separate licence from the copyright holder, so ask before using it for work."
          },
          {
            "q": "Is there a phone app?",
            "a": "No. The project lists the lack of a mobile app as a known limitation."
          },
          {
            "q": "Can I use my own model server?",
            "a": "Yes. Setup connects Ollama or an OpenAI-compatible server you already run, such as LM Studio, oMLX or llama.cpp."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Jarvis is a frequently updated, privacy-minded voice assistant with a clear list of its own limits. It suits personal users with a reasonably capable computer who want conversation-aware voice chat on local models. Look elsewhere if you need dictation on macOS 26 or later, commercial use without a separate licence, or a signed build for a locked-down Windows machine."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Jarvis website](https://barissencan.com/jarvis/), [privacy page](https://barissencan.com/jarvis/privacy/) and [setup page](https://barissencan.com/jarvis/getting-started/), read 25 December 2026.",
          "[README](https://github.com/isair/jarvis) and [release 2.10.1](https://github.com/isair/jarvis/releases), read 25 December 2026.",
          "[Licence](https://github.com/isair/jarvis/blob/main/LICENSE), read 25 December 2026.",
          "Project issues [172](https://github.com/isair/jarvis/issues/172) and [1308](https://github.com/isair/jarvis/issues/1308), read 25 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Jarvis for Mac Review](/power-local-llm/jarvis-mac-review) — the other app with this name.",
          "[OpenVoiceOS Review](/power-local-llm/openvoiceos-review) — community voice platform.",
          "[Leon Review](/power-local-llm/leon-ai-review) — personal assistant framework.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Jarvis by isair Review: No Dictation on macOS 26",
      "description": "Jarvis by isair reviewed: a local voice assistant for macOS, Windows and Linux. Dictation limits, non-commercial licence, unsigned builds and data.",
      "url": "https://www.promptquorum.com/power-local-llm/isair-jarvis-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "People evaluating a local voice assistant for the desktop"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Jarvis"
        },
        {
          "@type": "Thing",
          "name": "Voice assistant"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "Local AI"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/isair-jarvis-review"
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
          "name": "Jarvis Review",
          "item": "https://www.promptquorum.com/power-local-llm/isair-jarvis-review"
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
    "title": "Jarvis von isair Review: kein Diktat unter macOS 26",
    "seoTitle": "Jarvis von isair Review: kein Diktat unter macOS 26",
    "intro": "Jarvis von Baris Sencan (GitHub-Name isair) ist ein Sprach- und Textassistent für macOS, Windows und Linux, der Spracherkennung, Sprachmodell und Sprachausgabe auf Ihrer eigenen Hardware ausführt. Für nicht kommerzielle Nutzung ist er kostenlos. Das neueste Release ist 2.10.1 vom 20. Dezember 2026. PromptQuorum hat [offizielle Website](https://barissencan.com/jarvis/), Repository und Lizenz gelesen, Jarvis aber weder installiert noch getestet. Viele fremde Produkte heißen ebenso; diese Seite behandelt nur isair/jarvis.",
    "metaDescription": "Jarvis von isair im Überblick: lokaler Sprachassistent für macOS, Windows und Linux. Diktatgrenzen, nicht kommerzielle Lizenz, Builds und Datenfluss.",
    "twitterDescription": "Jarvis von isair ist ein lokaler Sprachassistent. Die Diktierfunktion läuft unter macOS 26 und neuer nicht.",
    "audience": "Für alle, die einen lokalen Sprachassistenten am Rechner wollen und vorab Plattformgrenzen und Lizenz kennen müssen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Jarvis isair Review",
    "targetKeywords": [
      "jarvis isair",
      "jarvis isair review",
      "isair jarvis github",
      "jarvis lokaler ki assistent",
      "jarvis sprachassistent ollama",
      "jarvis download",
      "lokaler sprachassistent pc"
    ],
    "current_models_mentioned": [
      "Gemma",
      "Qwen",
      "Whisper",
      "Piper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Jarvis von isair ist ein Desktop-Sprachassistent, der Sprache, Chatmodell und Gedächtnis auf Ihrem Rechner halten kann.** **Das Diktieren per Tastendruck ist unter macOS 26 und neuer nicht verfügbar.**",
    "quickAnswerTop": {
      "de": {
        "question": "Funktioniert Jarvis auf dem neuesten macOS?",
        "answer": "Der Assistent wird für macOS angeboten, laut Projekt ist das Diktieren in andere Apps ab macOS 26 jedoch nicht verfügbar.",
        "bullets": [
          "Kostenlos für private und andere nicht kommerzielle Nutzung; kommerziell ist eine eigene Lizenz nötig.",
          "Downloads für macOS (Apple Silicon und Intel), Windows x64 und Linux x64.",
          "Nutzt Ollama oder einen OpenAI-kompatiblen Server wie LM Studio.",
          "Release 2.10.1 vom 20. Dezember 2026."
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
        "label": "Vor der Installation von Jarvis",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Jarvis?",
        "anchor": "what-is-isair-jarvis"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen laut den Quellen",
        "anchor": "key-features"
      },
      {
        "label": "Voraussetzungen und Grenzen",
        "anchor": "requirements"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Konkurrenten und Alternativen",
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
            "text": "Jarvis ist ein Desktop-Assistent, den Sie beim Namen ansprechen und der per Stimme oder Text mit Modellen auf Ihrem Rechner antwortet."
          },
          {
            "type": "plain-terms",
            "text": "Er kann im Raum mithören, ein kurzes vorübergehendes Transkript halten und antworten, wenn Sie nach seiner Meinung fragen."
          }
        ],
        "items": [
          "Wartung: Release 2.10.1 und Commits am 20. Dezember 2026, daher kein Hinweis auf ein verwaistes Projekt.",
          "Modelle: Ollama oder OpenAI-kompatibler Server, dazu lokale Spracherkennung und Piper-Stimmen.",
          "Lizenz: eigene nicht kommerzielle Lizenz, keine Open-Source-Lizenz.",
          "Gedächtnis: Tagebuch und Wissensgraph, laut Projekt auf Ihrem Rechner gespeichert."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind offizielle Website, Repository und Lizenz, gelesen am 25. Dezember 2026. PromptQuorum hat Jarvis weder installiert noch ausgeführt oder gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Jarvis",
        "content": "**Prüfen Sie zuerst Betriebssystem und geplante Nutzung.**",
        "items": [
          "Diktieren ist ab macOS 26 nicht verfügbar ([Projekt-Issue](https://github.com/isair/jarvis/issues/172)); unter Linux braucht es X11, Wayland nur eingeschränkt.",
          "Die [Lizenz](https://github.com/isair/jarvis/blob/main/LICENSE) erlaubt nur nicht kommerzielle Nutzung; für Unternehmen ist eine eigene Lizenz nötig.",
          "Windows: Laut einem [Nutzerbericht](https://github.com/isair/jarvis/issues/1308) vom 17. Dezember 2026 wurde der unsignierte Build von einer erzwungenen Anwendungssteuerung blockiert.",
          "Bei aktivem Mithören enthält ein kurzes Transkript auch Gespräche in der Nähe. Informieren Sie Anwesende und pausieren Sie bei Bedarf.",
          "Alternativen: [Jarvis für Mac](/de/power-local-llm/jarvis-mac-review) (anderes Projekt), [OpenVoiceOS](/de/power-local-llm/openvoiceos-review) oder [Home Assistant Assist](/de/power-local-llm/home-assistant-assist-review)."
        ]
      },
      "overview": {
        "id": "what-is-isair-jarvis",
        "title": "Was ist Jarvis?",
        "content": [
          "**Jarvis soll an Gesprächen teilnehmen: Sie nennen den Namen irgendwo im Satz und sprechen natürlich weiter.** Ein schwebendes Gesicht, ein Tray-Menü und ein Textchat gehören zur App.",
          "Das Projekt nennt Websuche, Wetter, Texterkennung aus Screenshots, Dateizugriff, Timer, MCP-Werkzeuge und optionales Diktieren. Entwickelt wird laut Projekt vor allem unter macOS, Windows und Linux können sich anders verhalten."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Jarvis laden Sie als Archiv von GitHub Releases, entpacken es und starten es.**"
        ],
        "columns": [
          "Punkt",
          "Details"
        ],
        "rows": [
          {
            "Punkt": "macOS",
            "Details": "Zip für Apple Silicon oder Intel; nach Programme verschieben, dann Rechtsklick und Öffnen"
          },
          {
            "Punkt": "Windows",
            "Details": "x64-Zip; entpacken und Jarvis.exe starten"
          },
          {
            "Punkt": "Linux",
            "Details": "x64-tar.gz, gebaut auf Ubuntu 24.04"
          },
          {
            "Punkt": "Download",
            "Details": "[GitHub Releases](https://github.com/isair/jarvis/releases)"
          },
          {
            "Punkt": "Website",
            "Details": "[barissencan.com/jarvis](https://barissencan.com/jarvis/)"
          },
          {
            "Punkt": "Datenschutzseite",
            "Details": "[barissencan.com/jarvis/privacy](https://barissencan.com/jarvis/privacy/)"
          }
        ],
        "note": "Release 2.10.1 vom 20. Dezember 2026. Ein Assistent hilft bei der Wahl von Sprach- und Chatmodell und Modellserver."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut den Quellen",
        "content": [
          "**Diese Funktionen stammen von den Seiten des Projekts; keine wurde hier getestet.**"
        ],
        "items": [
          "**Sprach- und Textchat** in einer gemeinsamen Unterhaltung; Textantworten bleiben stumm.",
          "**Lokales Gedächtnis**, durchsuchbar im Memory Viewer.",
          "**Diktieren** in andere Apps per Hotkey, soweit unterstützt.",
          "**MCP-Server** für Browsersteuerung, Smart Home und weitere Werkzeuge.",
          "**Gesprochene Stopp-Befehle** und ein optionales „Pst“-Geräusch zum Unterbrechen."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Voraussetzungen und Grenzen",
        "content": [
          "**Der Speicherbedarf hängt von den gewählten Modellen ab.**"
        ],
        "items": [
          "Das Standard-Chatmodell der README ist gemma4:e4b, für schwächere Hardware gibt es kleinere.",
          "Spracherkennung und gegebenenfalls ein zweites schnelles Modell brauchen ebenfalls Speicher.",
          "Installationen aus dem Quellcode brauchen Python 3.11 oder neuer, die Release-Archive nicht.",
          "Modelle brauchen einmal eine Verbindung; Websuche und Wetter brauchen sie bei der Nutzung."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Projekt können Spracherkennung, Modelle, Sprachausgabe und Gedächtnis komplett auf Ihrem Rechner laufen, ein Cloud-KI-Dienst ist nicht nötig.** Ein anderswo eingestellter Modell-Endpunkt erhält die dorthin gesendeten Anfragen; siehe [Datenschutzseite](https://barissencan.com/jarvis/privacy/).",
          "Laut README werden sensible Angaben vor Modellkontext und Tagebuch geschwärzt, und Webwerkzeuge, MCP-Anbindungen, Modelldownloads und Update-Prüfungen können das Netz nutzen. Die Einstellungen zur Netzbegrenzung sind keine Firewall."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Projekts. PromptQuorum hat weder den Netzwerkverkehr untersucht noch die Schwärzung getestet."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Konkurrenten und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Jarvis for Mac](/de/power-local-llm/jarvis-mac-review)",
            "Plattformen": "macOS",
            "Preis / Lizenz": "Kostenlos / siehe Review",
            "Wichtigster Unterschied": "Anderes Projekt gleichen Namens, nur für macOS"
          },
          {
            "App": "[OpenVoiceOS](/de/power-local-llm/openvoiceos-review)",
            "Plattformen": "Linux, macOS, Raspberry Pi, Docker",
            "Preis / Lizenz": "Kostenlos / Apache 2.0",
            "Wichtigster Unterschied": "Community-Sprachplattform für Linux und Raspberry Pi"
          },
          {
            "App": "[Home Assistant Assist](/de/power-local-llm/home-assistant-assist-review)",
            "Plattformen": "Home Assistant, Android, iOS",
            "Preis / Lizenz": "Kostenlos / Apache 2.0",
            "Wichtigster Unterschied": "Sprachassistent in einem Smart-Home-System"
          },
          {
            "App": "[Leon](/de/power-local-llm/leon-ai-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Open-Source-Framework für persönliche Assistenten"
          }
        ],
        "note": "Prüfen Sie Lizenz und Voraussetzungen jedes Projekts; keines wurde gegen Jarvis getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist das dieselbe App wie Jarvis für Mac?",
            "a": "Nein. Das ist ein eigenes Projekt eines anderen Entwicklers. Diese Seite behandelt isair/jarvis."
          },
          {
            "q": "Darf ich Jarvis bei der Arbeit nutzen?",
            "a": "Kostenlos ist die nicht kommerzielle Nutzung. Kommerziell brauchen Sie eine eigene Lizenz des Rechteinhabers, fragen Sie also vorher."
          },
          {
            "q": "Gibt es eine Handy-App?",
            "a": "Nein. Das Projekt führt das Fehlen als bekannte Einschränkung."
          },
          {
            "q": "Kann ich meinen eigenen Modellserver nutzen?",
            "a": "Ja. Die Einrichtung verbindet Ollama oder einen vorhandenen OpenAI-kompatiblen Server wie LM Studio, oMLX oder llama.cpp."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Jarvis ist ein häufig aktualisierter, auf Datenschutz ausgelegter Sprachassistent, der seine Grenzen offen auflistet. Er passt zu Privatnutzern mit ausreichend starkem Rechner, die gesprächsbezogene Sprachbedienung mit lokalen Modellen wollen. Suchen Sie etwas anderes, wenn Sie Diktat ab macOS 26, kommerzielle Nutzung ohne Zusatzlizenz oder einen signierten Build für gesperrte Windows-Rechner brauchen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Jarvis-Website](https://barissencan.com/jarvis/), [Datenschutzseite](https://barissencan.com/jarvis/privacy/) und [Einrichtungsseite](https://barissencan.com/jarvis/getting-started/), gelesen am 25. Dezember 2026.",
          "[README](https://github.com/isair/jarvis) und [Release 2.10.1](https://github.com/isair/jarvis/releases), gelesen am 25. Dezember 2026.",
          "[Lizenz](https://github.com/isair/jarvis/blob/main/LICENSE), gelesen am 25. Dezember 2026.",
          "Projekt-Issues [172](https://github.com/isair/jarvis/issues/172) und [1308](https://github.com/isair/jarvis/issues/1308), gelesen am 25. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Jarvis für Mac Review](/de/power-local-llm/jarvis-mac-review) — die andere App dieses Namens.",
          "[OpenVoiceOS Review](/de/power-local-llm/openvoiceos-review) — Community-Sprachplattform.",
          "[Leon Review](/de/power-local-llm/leon-ai-review) — Assistenten-Framework.",
          "[Verzeichnis für lokale LLM-Software](/de/directory) — alle lokalen KI-Werkzeuge im Überblick."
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
    "title": "Jarvis d’isair Review : pas de dictée sous macOS 26",
    "seoTitle": "Jarvis d’isair Review : pas de dictée sous macOS 26",
    "intro": "Jarvis, de Baris Sencan (compte GitHub isair), est un assistant vocal et textuel pour macOS, Windows et Linux qui exécute la reconnaissance vocale, le modèle de langage et la synthèse sur votre propre matériel. Il est gratuit pour un usage non commercial. La dernière version est la 2.10.1 du 20 décembre 2026. PromptQuorum a lu le [site officiel](https://barissencan.com/jarvis/), le dépôt et la licence, sans installer ni tester Jarvis. De nombreux produits sans lien portent ce nom ; cette page concerne uniquement isair/jarvis.",
    "metaDescription": "Avis Jarvis d’isair : assistant vocal local pour macOS, Windows et Linux. Limites de la dictée, licence non commerciale, builds et données traitées.",
    "twitterDescription": "Jarvis d’isair est un assistant vocal local. Sa dictée ne fonctionne pas sous macOS 26 et versions suivantes.",
    "audience": "Pour ceux qui veulent un assistant vocal local sur ordinateur et doivent connaître d’abord les limites de plateforme et la licence.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Jarvis isair avis",
    "targetKeywords": [
      "jarvis isair",
      "jarvis isair avis",
      "isair jarvis github",
      "jarvis assistant ia local",
      "jarvis assistant vocal ollama",
      "jarvis télécharger",
      "assistant vocal local pc"
    ],
    "current_models_mentioned": [
      "Gemma",
      "Qwen",
      "Whisper",
      "Piper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Jarvis d’isair est un assistant vocal de bureau capable de garder la voix, le modèle et la mémoire sur votre ordinateur.** **Sa dictée par raccourci n’est pas disponible sous macOS 26 et versions suivantes.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Jarvis fonctionne-t-il sous le dernier macOS ?",
        "answer": "L’assistant est proposé pour macOS, mais le projet indique que la dictée dans d’autres applications n’est pas disponible à partir de macOS 26.",
        "bullets": [
          "Gratuit pour un usage personnel et non commercial ; l’usage commercial exige une licence à part.",
          "Téléchargements pour macOS (Apple Silicon et Intel), Windows x64 et Linux x64.",
          "Utilise Ollama ou un serveur compatible OpenAI comme LM Studio.",
          "Version 2.10.1 du 20 décembre 2026."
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
        "label": "Avant d’installer Jarvis",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Jarvis ?",
        "anchor": "what-is-isair-jarvis"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions décrites par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Configuration requise et limites",
        "anchor": "requirements"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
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
            "text": "Jarvis est un assistant de bureau que l’on appelle par son nom et qui répond à la voix ou par texte avec des modèles sur votre machine."
          },
          {
            "type": "plain-terms",
            "text": "Il peut écouter la pièce, garder une courte transcription temporaire et répondre quand vous lui demandez son avis."
          }
        ],
        "items": [
          "Maintenance : version 2.10.1 et commits le 20 décembre 2026, aucun avertissement de projet abandonné.",
          "Modèles : Ollama ou serveur compatible OpenAI, plus reconnaissance vocale locale et voix Piper.",
          "Licence : licence non commerciale propre au projet, pas une licence open source.",
          "Mémoire : journal et graphe de connaissances stockés sur votre ordinateur, selon le projet."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Revue fondée sur le site officiel, le dépôt et la licence, lus le 25 décembre 2026. PromptQuorum n’a ni installé, ni exécuté, ni mesuré Jarvis."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Jarvis",
        "content": "**Vérifiez d’abord votre système et l’usage prévu.**",
        "items": [
          "La dictée n’est pas disponible à partir de macOS 26 ([ticket du projet](https://github.com/isair/jarvis/issues/172)) ; sous Linux elle exige X11, avec une prise en charge limitée de Wayland.",
          "La [licence](https://github.com/isair/jarvis/blob/main/LICENSE) n’autorise que l’usage non commercial ; une entreprise a besoin d’une licence distincte.",
          "Windows : selon un [signalement d’utilisateur](https://github.com/isair/jarvis/issues/1308) du 17 décembre 2026, la version non signée a été bloquée par une stratégie de contrôle d’application.",
          "Quand l’écoute est active, une courte transcription inclut les paroles proches. Prévenez les personnes présentes et mettez en pause au besoin.",
          "Alternatives : [Jarvis pour Mac](/fr/power-local-llm/jarvis-mac-review) (autre projet), [OpenVoiceOS](/fr/power-local-llm/openvoiceos-review) ou [Home Assistant Assist](/fr/power-local-llm/home-assistant-assist-review)."
        ]
      },
      "overview": {
        "id": "what-is-isair-jarvis",
        "title": "Qu’est-ce que Jarvis ?",
        "content": [
          "**Jarvis est pensé pour se joindre à une conversation : vous dites son nom n’importe où dans la phrase et poursuivez naturellement.** L’application comprend un visage flottant, un menu de zone de notification et un chat texte.",
          "Le projet cite recherche web, météo, lecture de texte sur capture d’écran, accès aux fichiers, minuteurs, outils MCP et dictée optionnelle. Il indique être développé surtout sur macOS ; le comportement sous Windows et Linux peut différer."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Jarvis se télécharge depuis GitHub Releases sous forme d’archive à extraire et lancer.**"
        ],
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "macOS",
            "Détails": "Zip Apple Silicon ou Intel ; placer dans Applications puis clic droit et Ouvrir"
          },
          {
            "Élément": "Windows",
            "Détails": "Zip x64 ; extraire et lancer Jarvis.exe"
          },
          {
            "Élément": "Linux",
            "Détails": "tar.gz x64, construit sur Ubuntu 24.04"
          },
          {
            "Élément": "Téléchargement",
            "Détails": "[GitHub Releases](https://github.com/isair/jarvis/releases)"
          },
          {
            "Élément": "Site",
            "Détails": "[barissencan.com/jarvis](https://barissencan.com/jarvis/)"
          },
          {
            "Élément": "Confidentialité",
            "Détails": "[barissencan.com/jarvis/privacy](https://barissencan.com/jarvis/privacy/)"
          }
        ],
        "note": "Version 2.10.1 du 20 décembre 2026. Un assistant de configuration aide à choisir les modèles vocaux, de chat et le serveur."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions décrites par les sources",
        "content": [
          "**Ces fonctions viennent des pages du projet ; aucune n’a été testée ici.**"
        ],
        "items": [
          "**Chat vocal et texte** dans une même conversation ; les réponses écrites sont silencieuses.",
          "**Mémoire locale** consultable dans un Memory Viewer.",
          "**Dictée** dans d’autres applications par raccourci, là où elle est prise en charge.",
          "**Serveurs MCP** pour l’automatisation du navigateur, la maison connectée et d’autres outils.",
          "**Commandes d’arrêt vocales** et un « chut » optionnel pour couper la réponse."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Configuration requise et limites",
        "content": [
          "**Les besoins en mémoire dépendent des modèles choisis.**"
        ],
        "items": [
          "Le modèle de chat par défaut du README est gemma4:e4b, avec des options plus petites.",
          "La reconnaissance vocale et un éventuel second modèle rapide consomment aussi de la mémoire.",
          "Une installation depuis les sources exige Python 3.11 ou plus ; les archives publiées non.",
          "Les modèles demandent une connexion une fois ; recherche web et météo pendant l’usage."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon le projet, reconnaissance vocale, modèles, synthèse et mémoire peuvent tous tourner sur votre ordinateur, sans service d’IA cloud.** Un point d’accès de modèle configuré ailleurs reçoit les requêtes qui lui sont envoyées ; voir la [page de confidentialité](https://barissencan.com/jarvis/privacy/).",
          "Le README indique que les informations sensibles sont masquées avant le contexte du modèle et le journal, et que les outils web, intégrations MCP, téléchargements et vérifications de mise à jour peuvent utiliser le réseau. Ses réglages de restriction ne remplacent pas un pare-feu."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations du projet. PromptQuorum n’a ni inspecté le trafic ni testé le masquage."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Jarvis for Mac](/fr/power-local-llm/jarvis-mac-review)",
            "Plateformes": "macOS",
            "Prix / licence": "Gratuit / voir la revue",
            "Différence principale": "Un autre projet du même nom, réservé à macOS"
          },
          {
            "Application": "[OpenVoiceOS](/fr/power-local-llm/openvoiceos-review)",
            "Plateformes": "Linux, macOS, Raspberry Pi, Docker",
            "Prix / licence": "Gratuit / Apache 2.0",
            "Différence principale": "Plateforme vocale communautaire pour Linux et Raspberry Pi"
          },
          {
            "Application": "[Home Assistant Assist](/fr/power-local-llm/home-assistant-assist-review)",
            "Plateformes": "Home Assistant, Android, iOS",
            "Prix / licence": "Gratuit / Apache 2.0",
            "Différence principale": "Assistant vocal intégré à un système domotique"
          },
          {
            "Application": "[Leon](/fr/power-local-llm/leon-ai-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Framework open source d’assistant personnel"
          }
        ],
        "note": "Vérifiez licence et prérequis de chaque projet ; aucun n’a été comparé par test à Jarvis."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Est-ce la même application que Jarvis pour Mac ?",
            "a": "Non. C’est un projet distinct d’un autre développeur. Cette page traite d’isair/jarvis."
          },
          {
            "q": "Puis-je utiliser Jarvis au travail ?",
            "a": "L’usage non commercial est gratuit. Un usage commercial exige une licence du titulaire des droits : demandez-la avant."
          },
          {
            "q": "Y a-t-il une application mobile ?",
            "a": "Non. Le projet l’indique parmi ses limites connues."
          },
          {
            "q": "Puis-je utiliser mon propre serveur de modèles ?",
            "a": "Oui. La configuration relie Ollama ou un serveur compatible OpenAI déjà en service, comme LM Studio, oMLX ou llama.cpp."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Jarvis est un assistant vocal souvent mis à jour, soucieux de la vie privée, qui liste clairement ses limites. Il convient à un particulier disposant d’un ordinateur correct et souhaitant parler avec des modèles locaux en contexte. Cherchez ailleurs si vous avez besoin de la dictée à partir de macOS 26, d’un usage commercial sans licence à part ou d’une version signée pour un Windows verrouillé."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site Jarvis](https://barissencan.com/jarvis/), [page de confidentialité](https://barissencan.com/jarvis/privacy/) et [page d’installation](https://barissencan.com/jarvis/getting-started/), lus le 25 décembre 2026.",
          "[README](https://github.com/isair/jarvis) et [version 2.10.1](https://github.com/isair/jarvis/releases), lus le 25 décembre 2026.",
          "[Licence](https://github.com/isair/jarvis/blob/main/LICENSE), lue le 25 décembre 2026.",
          "Tickets [172](https://github.com/isair/jarvis/issues/172) et [1308](https://github.com/isair/jarvis/issues/1308), lus le 25 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis Jarvis pour Mac](/fr/power-local-llm/jarvis-mac-review) — l’autre application de ce nom.",
          "[Avis OpenVoiceOS](/fr/power-local-llm/openvoiceos-review) — plateforme vocale communautaire.",
          "[Avis Leon](/fr/power-local-llm/leon-ai-review) — framework d’assistant.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — tous les outils d’IA locale."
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
    "title": "Jarvis de isair: sin dictado en macOS 26 o posterior",
    "seoTitle": "Jarvis de isair: sin dictado en macOS 26 o posterior",
    "intro": "Jarvis, de Baris Sencan (usuario isair en GitHub), es un asistente de voz y texto para macOS, Windows y Linux que ejecuta el reconocimiento de voz, el modelo de lenguaje y la voz sintética en tu propio hardware. Es gratis para uso no comercial. La última versión es la 2.10.1 del 20 de diciembre de 2026. PromptQuorum ha leído la [web oficial](https://barissencan.com/jarvis/), el repositorio y la licencia, pero no ha instalado ni probado Jarvis. Muchos productos ajenos se llaman igual; esta página trata solo de isair/jarvis.",
    "metaDescription": "Reseña de Jarvis de isair: asistente de voz local para macOS, Windows y Linux. Límites del dictado, licencia no comercial, instaladores y datos.",
    "twitterDescription": "Jarvis de isair es un asistente de voz local. Su dictado no funciona en macOS 26 ni en versiones posteriores.",
    "audience": "Para quienes quieren un asistente de voz local en el ordenador y necesitan conocer antes los límites de plataforma y la licencia.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Jarvis isair review",
    "targetKeywords": [
      "jarvis isair",
      "jarvis isair review",
      "isair jarvis github",
      "jarvis asistente ia local",
      "jarvis asistente de voz ollama",
      "jarvis descargar",
      "asistente de voz local pc"
    ],
    "current_models_mentioned": [
      "Gemma",
      "Qwen",
      "Whisper",
      "Piper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Jarvis de isair es un asistente de voz de escritorio que puede mantener la voz, el modelo y la memoria en tu equipo.** **Su dictado con atajo no está disponible en macOS 26 ni en versiones posteriores.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funciona Jarvis en el macOS más reciente?",
        "answer": "El asistente se ofrece para macOS, pero el proyecto indica que el dictado en otras apps no está disponible desde macOS 26.",
        "bullets": [
          "Gratis para uso personal y no comercial; el uso comercial requiere otra licencia.",
          "Descargas para macOS (Apple Silicon e Intel), Windows x64 y Linux x64.",
          "Usa Ollama o un servidor compatible con OpenAI como LM Studio.",
          "Versión 2.10.1 del 20 de diciembre de 2026."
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
        "label": "Antes de instalar Jarvis",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Jarvis?",
        "anchor": "what-is-isair-jarvis"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones descritas por las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Requisitos y límites",
        "anchor": "requirements"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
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
            "text": "Jarvis es un asistente de escritorio al que llamas por su nombre y que responde por voz o texto con modelos en tu máquina."
          },
          {
            "type": "plain-terms",
            "text": "Puede escuchar en la sala, guardar una transcripción breve y temporal y responder cuando le preguntas qué opina."
          }
        ],
        "items": [
          "Mantenimiento: versión 2.10.1 y commits el 20 de diciembre de 2026, sin aviso de proyecto abandonado.",
          "Modelos: Ollama o servidor compatible con OpenAI, más reconocimiento de voz local y voces Piper.",
          "Licencia: una licencia no comercial propia, no de código abierto.",
          "Memoria: diario y grafo de conocimiento guardados en tu equipo, según el proyecto."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Reseña basada en la web oficial, el repositorio y la licencia, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido Jarvis."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Jarvis",
        "content": "**Comprueba primero tu sistema operativo y el uso que le darás.**",
        "items": [
          "El dictado no está disponible desde macOS 26 ([issue del proyecto](https://github.com/isair/jarvis/issues/172)); en Linux requiere X11, con soporte limitado de Wayland.",
          "La [licencia](https://github.com/isair/jarvis/blob/main/LICENSE) solo permite uso no comercial; una empresa necesita una licencia aparte.",
          "Windows: según un [informe de un usuario](https://github.com/isair/jarvis/issues/1308) del 17 de diciembre de 2026, una política de control de aplicaciones bloqueó la versión sin firmar.",
          "Con la escucha activa, una transcripción breve incluye lo que se dice cerca. Avisa a los presentes y pausa cuando haga falta.",
          "Alternativas: [Jarvis para Mac](/es/power-local-llm/jarvis-mac-review) (otro proyecto), [OpenVoiceOS](/es/power-local-llm/openvoiceos-review) o [Home Assistant Assist](/es/power-local-llm/home-assistant-assist-review)."
        ]
      },
      "overview": {
        "id": "what-is-isair-jarvis",
        "title": "¿Qué es Jarvis?",
        "content": [
          "**Jarvis está pensado para sumarse a una conversación: dices su nombre en cualquier parte de la frase y sigues hablando.** La app incluye una cara flotante, un menú en la bandeja y un chat de texto.",
          "El proyecto menciona búsqueda web, el tiempo, lectura de texto en capturas, acceso a archivos, temporizadores, herramientas MCP y dictado opcional. Indica que se desarrolla sobre todo en macOS, así que Windows y Linux pueden comportarse distinto."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Jarvis se descarga de GitHub Releases como un archivo comprimido que se extrae y ejecuta.**"
        ],
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "macOS",
            "Detalles": "Zip para Apple Silicon o Intel; mover a Aplicaciones y clic derecho, Abrir"
          },
          {
            "Elemento": "Windows",
            "Detalles": "Zip x64; extraer y ejecutar Jarvis.exe"
          },
          {
            "Elemento": "Linux",
            "Detalles": "tar.gz x64, compilado en Ubuntu 24.04"
          },
          {
            "Elemento": "Descarga",
            "Detalles": "[GitHub Releases](https://github.com/isair/jarvis/releases)"
          },
          {
            "Elemento": "Web",
            "Detalles": "[barissencan.com/jarvis](https://barissencan.com/jarvis/)"
          },
          {
            "Elemento": "Privacidad",
            "Detalles": "[barissencan.com/jarvis/privacy](https://barissencan.com/jarvis/privacy/)"
          }
        ],
        "note": "Versión 2.10.1 del 20 de diciembre de 2026. Un asistente ayuda a elegir los modelos de voz y chat y el servidor."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones descritas por las fuentes",
        "content": [
          "**Estas funciones proceden de las páginas del proyecto; ninguna se ha probado aquí.**"
        ],
        "items": [
          "**Chat por voz y texto** en una misma conversación; las respuestas escritas son silenciosas.",
          "**Memoria local** consultable en un Memory Viewer.",
          "**Dictado** en otras apps con atajo, donde se admite.",
          "**Servidores MCP** para automatizar el navegador, la domótica y otras herramientas.",
          "**Órdenes habladas de parada** y un «chist» opcional para interrumpir."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos y límites",
        "content": [
          "**La memoria necesaria depende de los modelos que elijas.**"
        ],
        "items": [
          "El modelo de chat por defecto del README es gemma4:e4b, con opciones más pequeñas.",
          "El reconocimiento de voz y un posible segundo modelo rápido también ocupan memoria.",
          "Instalar desde el código fuente requiere Python 3.11 o posterior; los paquetes publicados no.",
          "Los modelos necesitan conexión una vez; la búsqueda web y el tiempo, mientras se usan."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según el proyecto, el reconocimiento de voz, los modelos, la síntesis y la memoria pueden ejecutarse en tu equipo sin ningún servicio de IA en la nube.** Un punto de acceso configurado fuera recibe las peticiones que se le envían; consulta la [página de privacidad](https://barissencan.com/jarvis/privacy/).",
          "El README indica que los datos sensibles se ocultan antes del contexto del modelo y del diario, y que las herramientas web, las integraciones MCP, las descargas y las comprobaciones de actualización pueden usar la red. Sus ajustes para limitarla no son un cortafuegos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del proyecto. PromptQuorum no ha inspeccionado el tráfico ni probado la ocultación."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[Jarvis for Mac](/es/power-local-llm/jarvis-mac-review)",
            "Plataformas": "macOS",
            "Precio / licencia": "Gratis / ver reseña",
            "Diferencia principal": "Otro proyecto con el mismo nombre, solo para macOS"
          },
          {
            "Aplicación": "[OpenVoiceOS](/es/power-local-llm/openvoiceos-review)",
            "Plataformas": "Linux, macOS, Raspberry Pi, Docker",
            "Precio / licencia": "Gratis / Apache 2.0",
            "Diferencia principal": "Plataforma de voz comunitaria para Linux y Raspberry Pi"
          },
          {
            "Aplicación": "[Home Assistant Assist](/es/power-local-llm/home-assistant-assist-review)",
            "Plataformas": "Home Assistant, Android, iOS",
            "Precio / licencia": "Gratis / Apache 2.0",
            "Diferencia principal": "Asistente de voz dentro de un sistema domótico"
          },
          {
            "Aplicación": "[Leon](/es/power-local-llm/leon-ai-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Framework de asistente personal de código abierto"
          }
        ],
        "note": "Comprueba la licencia y los requisitos de cada proyecto; ninguno se ha probado frente a Jarvis."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es la misma app que Jarvis para Mac?",
            "a": "No. Es un proyecto distinto de otro desarrollador. Esta página trata de isair/jarvis."
          },
          {
            "q": "¿Puedo usar Jarvis en el trabajo?",
            "a": "El uso no comercial es gratis. El comercial exige una licencia del titular, así que pídela antes."
          },
          {
            "q": "¿Hay app para el móvil?",
            "a": "No. El proyecto lo señala como limitación conocida."
          },
          {
            "q": "¿Puedo usar mi propio servidor de modelos?",
            "a": "Sí. La configuración conecta Ollama o un servidor compatible con OpenAI que ya tengas, como LM Studio, oMLX o llama.cpp."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Jarvis es un asistente de voz actualizado con frecuencia, orientado a la privacidad y claro sobre sus límites. Encaja con usuarios particulares con un equipo razonablemente potente que quieren conversar con contexto usando modelos locales. Busca otra opción si necesitas dictado desde macOS 26, uso comercial sin licencia aparte o una versión firmada para un Windows bloqueado."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de Jarvis](https://barissencan.com/jarvis/), [página de privacidad](https://barissencan.com/jarvis/privacy/) y [página de instalación](https://barissencan.com/jarvis/getting-started/), leídas el 25 de diciembre de 2026.",
          "[README](https://github.com/isair/jarvis) y [versión 2.10.1](https://github.com/isair/jarvis/releases), leídos el 25 de diciembre de 2026.",
          "[Licencia](https://github.com/isair/jarvis/blob/main/LICENSE), leída el 25 de diciembre de 2026.",
          "Issues [172](https://github.com/isair/jarvis/issues/172) y [1308](https://github.com/isair/jarvis/issues/1308), leídas el 25 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Jarvis para Mac](/es/power-local-llm/jarvis-mac-review) — la otra app con este nombre.",
          "[Reseña de OpenVoiceOS](/es/power-local-llm/openvoiceos-review) — plataforma de voz comunitaria.",
          "[Reseña de Leon](/es/power-local-llm/leon-ai-review) — framework de asistente.",
          "[Directorio de software de LLM locales](/es/directory) — todas las herramientas de IA local."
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
    "title": "Jarvis da isair Review: sem ditado a partir do macOS 26",
    "seoTitle": "Jarvis da isair Review: sem ditado a partir do macOS 26",
    "intro": "O Jarvis, de Baris Sencan (usuário isair no GitHub), é um assistente de voz e texto para macOS, Windows e Linux que roda reconhecimento de fala, modelo de linguagem e voz sintética no seu próprio hardware. É grátis para uso não comercial. A versão mais recente é a 2.10.1, de 20 de dezembro de 2026. A PromptQuorum leu o [site oficial](https://barissencan.com/jarvis/), o repositório e a licença, mas não instalou nem testou o Jarvis. Muitos produtos sem relação têm o mesmo nome; esta página trata só de isair/jarvis.",
    "metaDescription": "Análise do Jarvis da isair: assistente de voz local para macOS, Windows e Linux. Limites do ditado, licença não comercial, instaladores e dados.",
    "twitterDescription": "O Jarvis da isair é um assistente de voz local. O ditado não funciona no macOS 26 nem em versões mais novas.",
    "audience": "Para quem quer um assistente de voz local no computador e precisa conhecer antes os limites de plataforma e a licença.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Jarvis isair review",
    "targetKeywords": [
      "jarvis isair",
      "jarvis isair review",
      "isair jarvis github",
      "jarvis assistente de ia local",
      "jarvis assistente de voz ollama",
      "jarvis baixar",
      "assistente de voz local pc"
    ],
    "current_models_mentioned": [
      "Gemma",
      "Qwen",
      "Whisper",
      "Piper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**O Jarvis da isair é um assistente de voz para desktop que pode manter a fala, o modelo e a memória no seu computador.** **O ditado por atalho não está disponível no macOS 26 nem em versões mais novas.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Jarvis funciona no macOS mais recente?",
        "answer": "O assistente é oferecido para macOS, mas o projeto informa que o ditado em outros apps não está disponível a partir do macOS 26.",
        "bullets": [
          "Grátis para uso pessoal e não comercial; uso comercial exige outra licença.",
          "Downloads para macOS (Apple Silicon e Intel), Windows x64 e Linux x64.",
          "Usa Ollama ou um servidor compatível com OpenAI, como o LM Studio.",
          "Versão 2.10.1, de 20 de dezembro de 2026."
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
        "label": "Antes de instalar o Jarvis",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Jarvis?",
        "anchor": "what-is-isair-jarvis"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos descritos pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Requisitos e limites",
        "anchor": "requirements"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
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
            "text": "O Jarvis é um assistente de desktop que você chama pelo nome e que responde por voz ou texto com modelos na sua máquina."
          },
          {
            "type": "plain-terms",
            "text": "Ele pode ouvir o ambiente, guardar uma transcrição curta e temporária e responder quando você pede a opinião dele."
          }
        ],
        "items": [
          "Manutenção: versão 2.10.1 e commits em 20 de dezembro de 2026, sem aviso de projeto parado.",
          "Modelos: Ollama ou servidor compatível com OpenAI, além de reconhecimento de fala local e vozes Piper.",
          "Licença: licença não comercial própria, não é código aberto.",
          "Memória: diário e grafo de conhecimento guardados no computador, segundo o projeto."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Análise baseada no site oficial, no repositório e na licença, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou, executou nem mediu o Jarvis."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Jarvis",
        "content": "**Confira primeiro seu sistema operacional e o uso pretendido.**",
        "items": [
          "O ditado não está disponível a partir do macOS 26 ([issue do projeto](https://github.com/isair/jarvis/issues/172)); no Linux exige X11, com suporte limitado ao Wayland.",
          "A [licença](https://github.com/isair/jarvis/blob/main/LICENSE) permite apenas uso não comercial; empresas precisam de licença separada.",
          "Windows: segundo um [relato de usuário](https://github.com/isair/jarvis/issues/1308) de 17 de dezembro de 2026, uma política de controle de aplicativos bloqueou a versão sem assinatura.",
          "Com a escuta ligada, uma transcrição curta inclui o que se fala por perto. Avise quem está presente e pause quando preciso.",
          "Alternativas: [Jarvis para Mac](/pt/power-local-llm/jarvis-mac-review) (outro projeto), [OpenVoiceOS](/pt/power-local-llm/openvoiceos-review) ou [Home Assistant Assist](/pt/power-local-llm/home-assistant-assist-review)."
        ]
      },
      "overview": {
        "id": "what-is-isair-jarvis",
        "title": "O que é o Jarvis?",
        "content": [
          "**O Jarvis foi pensado para entrar na conversa: você diz o nome em qualquer parte da frase e continua falando.** O app tem um rosto flutuante, um menu na bandeja e um chat de texto.",
          "O projeto cita busca na web, previsão do tempo, leitura de texto em capturas de tela, acesso a arquivos, temporizadores, ferramentas MCP e ditado opcional. Informa que é desenvolvido sobretudo no macOS; no Windows e no Linux o comportamento pode variar."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O Jarvis é baixado do GitHub Releases como arquivo compactado, que você extrai e executa.**"
        ],
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "macOS",
            "Detalhes": "Zip para Apple Silicon ou Intel; mover para Aplicativos e clicar com o direito em Abrir"
          },
          {
            "Item": "Windows",
            "Detalhes": "Zip x64; extrair e executar Jarvis.exe"
          },
          {
            "Item": "Linux",
            "Detalhes": "tar.gz x64, compilado no Ubuntu 24.04"
          },
          {
            "Item": "Download",
            "Detalhes": "[GitHub Releases](https://github.com/isair/jarvis/releases)"
          },
          {
            "Item": "Site",
            "Detalhes": "[barissencan.com/jarvis](https://barissencan.com/jarvis/)"
          },
          {
            "Item": "Privacidade",
            "Detalhes": "[barissencan.com/jarvis/privacy](https://barissencan.com/jarvis/privacy/)"
          }
        ],
        "note": "Versão 2.10.1, de 20 de dezembro de 2026. Um assistente ajuda a escolher os modelos de voz e chat e o servidor."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos descritos pelas fontes",
        "content": [
          "**Esses recursos vêm das páginas do projeto; nenhum foi testado aqui.**"
        ],
        "items": [
          "**Chat por voz e texto** na mesma conversa; respostas escritas são silenciosas.",
          "**Memória local** consultável num Memory Viewer.",
          "**Ditado** em outros apps com atalho, onde houver suporte.",
          "**Servidores MCP** para automação do navegador, casa inteligente e outras ferramentas.",
          "**Comandos de parada falados** e um “psiu” opcional para interromper."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos e limites",
        "content": [
          "**A memória necessária depende dos modelos escolhidos.**"
        ],
        "items": [
          "O modelo de chat padrão do README é o gemma4:e4b, com opções menores.",
          "O reconhecimento de fala e um eventual segundo modelo rápido também usam memória.",
          "Instalar pelo código-fonte exige Python 3.11 ou mais novo; os pacotes publicados não.",
          "Os modelos precisam de conexão uma vez; busca na web e previsão do tempo, durante o uso."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo o projeto, reconhecimento de fala, modelos, síntese e memória podem rodar no seu computador sem serviço de IA na nuvem.** Um endpoint de modelo configurado fora recebe as solicitações enviadas a ele; veja a [página de privacidade](https://barissencan.com/jarvis/privacy/).",
          "O README informa que dados sensíveis são ocultados antes do contexto do modelo e do diário, e que ferramentas web, integrações MCP, downloads e verificações de atualização podem usar a rede. Os ajustes para reduzir o acesso não são um firewall."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do projeto. A PromptQuorum não inspecionou o tráfego nem testou a ocultação."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[Jarvis for Mac](/pt/power-local-llm/jarvis-mac-review)",
            "Plataformas": "macOS",
            "Preço / licença": "Grátis / ver análise",
            "Principal diferença": "Outro projeto com o mesmo nome, só para macOS"
          },
          {
            "Aplicativo": "[OpenVoiceOS](/pt/power-local-llm/openvoiceos-review)",
            "Plataformas": "Linux, macOS, Raspberry Pi, Docker",
            "Preço / licença": "Grátis / Apache 2.0",
            "Principal diferença": "Plataforma de voz comunitária para Linux e Raspberry Pi"
          },
          {
            "Aplicativo": "[Home Assistant Assist](/pt/power-local-llm/home-assistant-assist-review)",
            "Plataformas": "Home Assistant, Android, iOS",
            "Preço / licença": "Grátis / Apache 2.0",
            "Principal diferença": "Assistente de voz dentro de um sistema de casa inteligente"
          },
          {
            "Aplicativo": "[Leon](/pt/power-local-llm/leon-ai-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Framework de assistente pessoal de código aberto"
          }
        ],
        "note": "Confira licença e requisitos de cada projeto; nenhum foi testado contra o Jarvis."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "É o mesmo app que o Jarvis para Mac?",
            "a": "Não. É um projeto separado de outro desenvolvedor. Esta página trata do isair/jarvis."
          },
          {
            "q": "Posso usar o Jarvis no trabalho?",
            "a": "O uso não comercial é grátis. O comercial exige licença do detentor dos direitos; peça antes."
          },
          {
            "q": "Há app para celular?",
            "a": "Não. O projeto aponta isso como limitação conhecida."
          },
          {
            "q": "Posso usar meu próprio servidor de modelos?",
            "a": "Sim. A configuração conecta o Ollama ou um servidor compatível com OpenAI que você já tenha, como LM Studio, oMLX ou llama.cpp."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Jarvis é um assistente de voz atualizado com frequência, voltado à privacidade e claro sobre seus limites. Serve para usuários pessoais com um computador razoável que querem conversar com contexto usando modelos locais. Procure outra opção se precisar de ditado a partir do macOS 26, uso comercial sem licença extra ou uma versão assinada para um Windows bloqueado."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Jarvis](https://barissencan.com/jarvis/), [página de privacidade](https://barissencan.com/jarvis/privacy/) e [página de instalação](https://barissencan.com/jarvis/getting-started/), lidos em 25 de dezembro de 2026.",
          "[README](https://github.com/isair/jarvis) e [versão 2.10.1](https://github.com/isair/jarvis/releases), lidos em 25 de dezembro de 2026.",
          "[Licença](https://github.com/isair/jarvis/blob/main/LICENSE), lida em 25 de dezembro de 2026.",
          "Issues [172](https://github.com/isair/jarvis/issues/172) e [1308](https://github.com/isair/jarvis/issues/1308), lidas em 25 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Jarvis para Mac](/pt/power-local-llm/jarvis-mac-review) — o outro app com esse nome.",
          "[Análise do OpenVoiceOS](/pt/power-local-llm/openvoiceos-review) — plataforma de voz comunitária.",
          "[Análise do Leon](/pt/power-local-llm/leon-ai-review) — framework de assistente.",
          "[Diretório de software de LLM local](/pt/directory) — todas as ferramentas de IA local."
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
    "title": "Jarvis（isair）Review：macOS 26は口述不可",
    "seoTitle": "Jarvis（isair）Review：macOS 26は口述不可",
    "intro": "Jarvisは、Baris Sencan氏（GitHub名isair）によるmacOS・Windows・Linux向けの音声・テキストアシスタントで、音声認識、言語モデル、音声合成を自分のハードウェアで実行します。非商用利用は無料です。最新版は2026年12月20日の2.10.1です。PromptQuorumは[公式サイト](https://barissencan.com/jarvis/)、リポジトリ、ライセンスを読みましたが、インストールや試用はしていません。同名の無関係な製品が多くありますが、本ページはisair/jarvisだけを扱います。",
    "metaDescription": "isair版Jarvisのレビュー。macOS・Windows・Linux向けのローカル音声アシスタントです。口述の制限、非商用ライセンス、配布ビルド、データの扱いを解説します。",
    "twitterDescription": "isair版Jarvisはローカル音声アシスタントです。口述機能はmacOS 26以降では使えません。",
    "audience": "パソコンでローカル音声アシスタントを使いたく、対応環境の制限とライセンスを先に知りたい方向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Jarvis isair レビュー",
    "targetKeywords": [
      "jarvis isair",
      "jarvis isair レビュー",
      "isair jarvis github",
      "jarvis ローカルAI アシスタント",
      "jarvis 音声アシスタント ollama",
      "jarvis ダウンロード",
      "ローカル音声アシスタント"
    ],
    "current_models_mentioned": [
      "Gemma",
      "Qwen",
      "Whisper",
      "Piper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**isair版Jarvisは、音声・チャットモデル・記憶を自分のパソコン内に置けるデスクトップ音声アシスタントです。** **ショートカットで行う口述入力は、macOS 26以降では使えません。**",
    "quickAnswerTop": {
      "ja": {
        "question": "最新のmacOSでJarvisは使えますか。",
        "answer": "アシスタントはmacOS向けに提供されていますが、他のアプリへの口述入力はmacOS 26以降では利用できないとプロジェクトは述べています。",
        "bullets": [
          "個人など非商用は無料。商用利用には別ライセンスが必要です。",
          "macOS（Apple SiliconとIntel）、Windows x64、Linux x64向けに配布。",
          "OllamaやLM StudioなどのOpenAI互換サーバーを使います。",
          "2026年12月20日のリリース2.10.1。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡潔な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "Jarvisをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Jarvisとは",
        "anchor": "what-is-isair-jarvis"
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
        "label": "動作要件と制限",
        "anchor": "requirements"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "競合と代替アプリ",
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
            "text": "Jarvisは名前で呼びかけると、端末上のモデルを使って声か文字で答えるデスクトップアシスタントです。"
          },
          {
            "type": "plain-terms",
            "text": "部屋の会話を聞き、短い一時的な文字起こしを保持して、意見を求められたときに答えます。"
          }
        ],
        "items": [
          "保守状況：リリース2.10.1と2026年12月20日のコミットがあり、停滞の警告は対象外です。",
          "モデル：OllamaまたはOpenAI互換サーバー、ローカル音声認識、Piperの音声。",
          "ライセンス：独自の非商用ライセンスで、オープンソースではありません。",
          "記憶：日記とナレッジグラフは端末に保存される、とプロジェクトは述べています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本レビューは2026年12月25日に読んだ公式サイト、リポジトリ、ライセンスに基づきます。PromptQuorumはインストール、実行、計測をしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Jarvisをインストールする前に",
        "content": "**まず使うOSと利用目的を確認してください。**",
        "items": [
          "口述入力はmacOS 26以降で利用できません（[プロジェクトのIssue](https://github.com/isair/jarvis/issues/172)）。LinuxではX11が必要で、Waylandは限定的です。",
          "[ライセンス](https://github.com/isair/jarvis/blob/main/LICENSE)は非商用利用のみ認めます。業務利用には別の商用ライセンスが必要です。",
          "Windows：2026年12月17日の[利用者の報告](https://github.com/isair/jarvis/issues/1308)では、未署名ビルドがアプリケーション制御ポリシーでブロックされました。",
          "音声の聞き取り中は、短い文字起こしに周囲の会話も含まれます。同席者に伝え、必要に応じて一時停止してください。",
          "代替：[Jarvis for Mac](/ja/power-local-llm/jarvis-mac-review)（別プロジェクト）、[OpenVoiceOS](/ja/power-local-llm/openvoiceos-review)、[Home Assistant Assist](/ja/power-local-llm/home-assistant-assist-review)。"
        ]
      },
      "overview": {
        "id": "what-is-isair-jarvis",
        "title": "Jarvisとは",
        "content": [
          "**Jarvisは会話に加わることを想定し、文のどこで名前を呼んでもそのまま話し続けられます。** 浮かぶ顔、トレイメニュー、テキストチャットの画面があります。",
          "プロジェクトはWeb検索、天気、スクリーンショットの文字認識、ファイル操作、タイマー、MCPツール、任意の口述入力を挙げています。開発は主にmacOSで行われ、WindowsやLinuxでは動作が異なる場合があるとしています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**JarvisはGitHub Releasesから圧縮ファイルを入手し、展開して起動します。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "macOS",
            "内容": "Apple Silicon版かIntel版のzip。アプリケーションへ移動し右クリックで開く"
          },
          {
            "項目": "Windows",
            "内容": "x64のzip。展開してJarvis.exeを実行"
          },
          {
            "項目": "Linux",
            "内容": "x64のtar.gz（Ubuntu 24.04でビルド）"
          },
          {
            "項目": "ダウンロード",
            "内容": "[GitHub Releases](https://github.com/isair/jarvis/releases)"
          },
          {
            "項目": "公式サイト",
            "内容": "[barissencan.com/jarvis](https://barissencan.com/jarvis/)"
          },
          {
            "項目": "プライバシー",
            "内容": "[barissencan.com/jarvis/privacy](https://barissencan.com/jarvis/privacy/)"
          }
        ],
        "note": "2026年12月20日のリリース2.10.1。設定ウィザードで音声・チャットモデルとモデルサーバーを選べます。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源に記載された機能",
        "content": [
          "**以下はプロジェクトの掲載内容で、当サイトでは試していません。**"
        ],
        "items": [
          "**音声とテキストのチャット：**同じ会話を共有し、テキスト返答は無音です。",
          "**ローカルの記憶：**Memory Viewerで閲覧できます。",
          "**口述入力：**対応環境ではホットキーで他のアプリに入力します。",
          "**MCPサーバー：**ブラウザー操作やスマートホームなどと接続します。",
          "**停止の音声命令**と、返答を止める任意の「シーッ」音。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "動作要件と制限",
        "content": [
          "**必要なメモリは選ぶモデルで変わります。**"
        ],
        "items": [
          "READMEの既定チャットモデルはgemma4:e4bで、小さい選択肢もあります。",
          "音声認識と、別に使う高速モデルにもメモリが必要です。",
          "ソースから入れる場合はPython 3.11以降が必要で、配布版には不要です。",
          "モデル取得時に通信が必要で、Web検索と天気は利用時にも必要です。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**プロジェクトによると、音声認識、モデル、音声合成、記憶はすべて端末上で動かせ、クラウドAIは不要です。** 外部に設定したモデル接続先には、そこへ送る内容が届きます（[プライバシーページ](https://barissencan.com/jarvis/privacy/)）。",
          "READMEは、機微な情報はモデルの文脈や日記に入る前に伏せられ、Webツール、MCP連携、モデル取得、更新確認は通信を使う場合があるとしています。通信を減らす設定はファイアウォールではありません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらはプロジェクト側の説明です。PromptQuorumは通信の調査も伏字処理の試験もしていません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替アプリ",
        "columns": [
          "アプリ",
          "対応環境",
          "価格 / ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Jarvis for Mac](/ja/power-local-llm/jarvis-mac-review)",
            "対応環境": "macOS",
            "価格 / ライセンス": "無料 / レビュー参照",
            "主な違い": "同名の別プロジェクトで、macOS専用"
          },
          {
            "アプリ": "[OpenVoiceOS](/ja/power-local-llm/openvoiceos-review)",
            "対応環境": "Linux, macOS, Raspberry Pi, Docker",
            "価格 / ライセンス": "無料 / Apache 2.0",
            "主な違い": "LinuxやRaspberry Pi向けのコミュニティ音声基盤"
          },
          {
            "アプリ": "[Home Assistant Assist](/ja/power-local-llm/home-assistant-assist-review)",
            "対応環境": "Home Assistant, Android, iOS",
            "価格 / ライセンス": "無料 / Apache 2.0",
            "主な違い": "スマートホーム内の音声アシスタント"
          },
          {
            "アプリ": "[Leon](/ja/power-local-llm/leon-ai-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格 / ライセンス": "無料 / MIT",
            "主な違い": "オープンソースの個人アシスタント基盤"
          }
        ],
        "note": "各プロジェクトのライセンスと要件を確認してください。Jarvisとの比較試験はしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Jarvis for Macと同じアプリですか。",
            "a": "いいえ。別の開発者による別プロジェクトです。本ページはisair/jarvisを扱います。"
          },
          {
            "q": "仕事で使えますか。",
            "a": "非商用利用は無料です。商用利用には権利者の別ライセンスが必要なので、事前に問い合わせてください。"
          },
          {
            "q": "スマートフォン版はありますか。",
            "a": "ありません。既知の制限として挙げられています。"
          },
          {
            "q": "手元のモデルサーバーは使えますか。",
            "a": "はい。OllamaやLM Studio、oMLX、llama.cppなどのOpenAI互換サーバーを接続できます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Jarvisは更新が頻繁で、プライバシーを重視し、制限を明記している音声アシスタントです。ある程度の性能のパソコンで、文脈を踏まえた音声会話をローカルモデルで使いたい個人に向きます。macOS 26以降の口述、追加ライセンスなしの商用利用、管理されたWindows向けの署名付きビルドが必要なら別の選択肢を探してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Jarvis公式サイト](https://barissencan.com/jarvis/)、[プライバシー](https://barissencan.com/jarvis/privacy/)、[導入ページ](https://barissencan.com/jarvis/getting-started/)（2026年12月25日確認）。",
          "[README](https://github.com/isair/jarvis)と[リリース2.10.1](https://github.com/isair/jarvis/releases)（2026年12月25日確認）。",
          "[ライセンス](https://github.com/isair/jarvis/blob/main/LICENSE)（2026年12月25日確認）。",
          "Issue [172](https://github.com/isair/jarvis/issues/172)と[1308](https://github.com/isair/jarvis/issues/1308)（2026年12月25日確認）。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Jarvis for Macレビュー](/ja/power-local-llm/jarvis-mac-review) — 同名の別アプリ。",
          "[OpenVoiceOSレビュー](/ja/power-local-llm/openvoiceos-review) — コミュニティ音声基盤。",
          "[Leonレビュー](/ja/power-local-llm/leon-ai-review) — 個人アシスタント基盤。",
          "[ローカルLLMソフト一覧](/ja/directory) — ローカルAIツールの総覧。"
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
    "title": "Jarvis（isair）Review：macOS 26 无听写",
    "seoTitle": "Jarvis（isair）Review：macOS 26 无听写",
    "intro": "Jarvis 由 Baris Sencan（GitHub 用户名 isair）开发，是面向 macOS、Windows 和 Linux 的语音与文字助手，语音识别、语言模型和语音合成都在你自己的硬件上运行，非商业使用免费。最新版本为 2026年12月20日的 2.10.1。PromptQuorum 阅读了[官网](https://barissencan.com/jarvis/)、代码仓库和许可证，但没有安装或测试 Jarvis。许多无关产品使用同一名称，本页只介绍 isair/jarvis。",
    "metaDescription": "isair 版 Jarvis 评测：面向 macOS、Windows、Linux 的本地语音助手。梳理听写限制、非商业许可、发布版本以及数据流向，并提示下载前应确认的事项。",
    "twitterDescription": "isair 版 Jarvis 是本地语音助手，但听写功能在 macOS 26 及更高版本上无法使用。",
    "audience": "适合想在电脑上使用本地语音助手，并需要先了解平台限制和许可条款的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Jarvis isair 评测",
    "targetKeywords": [
      "jarvis isair",
      "jarvis isair 评测",
      "isair jarvis github",
      "jarvis 本地 AI 助手",
      "jarvis 语音助手 ollama",
      "jarvis 下载",
      "本地语音助手"
    ],
    "current_models_mentioned": [
      "Gemma",
      "Qwen",
      "Whisper",
      "Piper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**isair 版 Jarvis 是一款桌面语音助手，可以把语音、对话模型和记忆都留在你的电脑上。** **其按键听写功能在 macOS 26 及更高版本上不可用。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Jarvis 能在最新的 macOS 上使用吗？",
        "answer": "助手提供 macOS 版本，但项目说明向其他应用听写输入的功能在 macOS 26 及以上不可用。",
        "bullets": [
          "个人及其他非商业使用免费，商业使用需要单独授权。",
          "提供 macOS（Apple Silicon 和 Intel）、Windows x64、Linux x64 下载。",
          "使用 Ollama 或 LM Studio 等兼容 OpenAI 的服务器。",
          "2.10.1 版本发布于 2026年12月20日。"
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
        "label": "安装 Jarvis 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Jarvis 是什么？",
        "anchor": "what-is-isair-jarvis"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "资料中记载的功能",
        "anchor": "key-features"
      },
      {
        "label": "运行要求与限制",
        "anchor": "requirements"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "竞品与替代方案",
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
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Jarvis 是一款按名字呼唤的桌面助手，用你电脑上的模型以语音或文字作答。"
          },
          {
            "type": "plain-terms",
            "text": "它可以在房间里聆听，保留简短的临时转写，当你问它看法时作出回答。"
          }
        ],
        "items": [
          "维护状态：有 2.10.1 版本和 2026年12月20日的提交，不适用停更警告。",
          "模型：Ollama 或兼容 OpenAI 的服务器，加上本地语音识别和 Piper 语音。",
          "许可：项目自定的非商业许可证，并非开源许可。",
          "记忆：项目称日记和知识图谱保存在你的电脑上。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测依据 2026年12月25日阅读的官网、仓库和许可证。PromptQuorum 没有安装、运行或实测 Jarvis。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Jarvis 之前",
        "content": "**先确认你的操作系统和使用目的。**",
        "items": [
          "听写功能在 macOS 26 及以上不可用（[项目 issue](https://github.com/isair/jarvis/issues/172)）；Linux 上需要 X11，对 Wayland 支持有限。",
          "[许可证](https://github.com/isair/jarvis/blob/main/LICENSE)只允许非商业使用，企业使用需要单独的商业授权。",
          "Windows：2026年12月17日的一条[用户反馈](https://github.com/isair/jarvis/issues/1308)称未签名版本被应用控制策略拦截。",
          "开启语音聆听时，简短的转写会包含周围的谈话。请告知在场的人，并在需要时暂停。",
          "替代品：[Jarvis for Mac](/zh/power-local-llm/jarvis-mac-review)（另一个项目）、[OpenVoiceOS](/zh/power-local-llm/openvoiceos-review) 或 [Home Assistant Assist](/zh/power-local-llm/home-assistant-assist-review)。"
        ]
      },
      "overview": {
        "id": "what-is-isair-jarvis",
        "title": "Jarvis 是什么？",
        "content": [
          "**Jarvis 的设计是参与对话：在句子任意位置叫出它的名字，然后自然地继续说。** 应用包含悬浮头像、托盘菜单和文字聊天窗口。",
          "项目列出网页搜索、天气、截图文字识别、文件访问、计时器、MCP 工具和可选听写。项目称主要在 macOS 上开发，Windows 和 Linux 上的表现可能不同。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Jarvis 从 GitHub Releases 下载压缩包，解压后运行。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "macOS",
            "说明": "Apple Silicon 或 Intel 的 zip；移到“应用程序”后右键打开"
          },
          {
            "项目": "Windows",
            "说明": "x64 zip，解压后运行 Jarvis.exe"
          },
          {
            "项目": "Linux",
            "说明": "x64 tar.gz，在 Ubuntu 24.04 上构建"
          },
          {
            "项目": "下载",
            "说明": "[GitHub Releases](https://github.com/isair/jarvis/releases)"
          },
          {
            "项目": "官网",
            "说明": "[barissencan.com/jarvis](https://barissencan.com/jarvis/)"
          },
          {
            "项目": "隐私页面",
            "说明": "[barissencan.com/jarvis/privacy](https://barissencan.com/jarvis/privacy/)"
          }
        ],
        "note": "2.10.1 版本发布于 2026年12月20日。设置向导帮助选择语音与对话模型及模型服务器。"
      },
      "features": {
        "id": "key-features",
        "title": "资料中记载的功能",
        "content": [
          "**以下功能来自项目页面，本站没有测试。**"
        ],
        "items": [
          "**语音与文字对话：**共享同一会话，文字回复不发声。",
          "**本地记忆：**可在 Memory Viewer 中浏览。",
          "**听写：**在支持的系统上用快捷键输入到其他应用。",
          "**MCP 服务器：**连接浏览器自动化、智能家居等工具。",
          "**语音停止指令**以及可选的“嘘”声打断回复。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "运行要求与限制",
        "content": [
          "**内存需求取决于所选模型。**"
        ],
        "items": [
          "README 的默认对话模型是 gemma4:e4b，也有更小的选项。",
          "语音识别和可能单独使用的快速模型同样占用内存。",
          "从源码安装需要 Python 3.11 及以上，发布的压缩包则不需要。",
          "下载模型时需要联网一次；网页搜索和天气在使用时需要。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**项目称语音识别、模型、语音合成和记忆都可以在你的电脑上运行，不需要云端 AI 服务。** 若把模型端点设在别处，发给它的请求会到达那里，见[隐私页面](https://barissencan.com/jarvis/privacy/)。",
          "README 称敏感信息在进入模型上下文或日记前会被遮盖，网页工具、MCP 集成、模型下载和更新检查可能使用网络。其减少联网的设置不能替代防火墙。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为项目方的声明。PromptQuorum 没有分析网络流量，也没有测试遮盖功能。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Jarvis for Mac](/zh/power-local-llm/jarvis-mac-review)",
            "平台": "macOS",
            "价格 / 许可": "免费 / 见评测",
            "主要区别": "同名的另一个项目，仅限 macOS"
          },
          {
            "应用": "[OpenVoiceOS](/zh/power-local-llm/openvoiceos-review)",
            "平台": "Linux, macOS, Raspberry Pi, Docker",
            "价格 / 许可": "免费 / Apache 2.0",
            "主要区别": "面向 Linux 和 Raspberry Pi 的社区语音平台"
          },
          {
            "应用": "[Home Assistant Assist](/zh/power-local-llm/home-assistant-assist-review)",
            "平台": "Home Assistant, Android, iOS",
            "价格 / 许可": "免费 / Apache 2.0",
            "主要区别": "智能家居系统内置的语音助手"
          },
          {
            "应用": "[Leon](/zh/power-local-llm/leon-ai-review)",
            "平台": "macOS, Windows, Linux",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "开源个人助手框架"
          }
        ],
        "note": "请核对各项目的许可和要求；它们没有与 Jarvis 做过对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "它和 Jarvis for Mac 是同一个应用吗？",
            "a": "不是。那是另一位开发者的独立项目，本页介绍的是 isair/jarvis。"
          },
          {
            "q": "工作中能用吗？",
            "a": "非商业使用免费。商业使用需要权利人的单独授权，请事先咨询。"
          },
          {
            "q": "有手机应用吗？",
            "a": "没有，项目将其列为已知限制。"
          },
          {
            "q": "能用自己的模型服务器吗？",
            "a": "可以。设置时可连接 Ollama，或 LM Studio、oMLX、llama.cpp 等兼容 OpenAI 的服务器。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Jarvis 是一款更新频繁、注重隐私、并清楚列出自身限制的语音助手。适合电脑性能尚可、想用本地模型做结合上下文语音对话的个人用户。如果你需要 macOS 26 及以上的听写、无需另行授权的商业使用，或用于受管控 Windows 的签名版本，请另找方案。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Jarvis 官网](https://barissencan.com/jarvis/)、[隐私页面](https://barissencan.com/jarvis/privacy/)和[安装页面](https://barissencan.com/jarvis/getting-started/)，2026年12月25日查阅。",
          "[README](https://github.com/isair/jarvis) 与 [2.10.1 版本](https://github.com/isair/jarvis/releases)，2026年12月25日查阅。",
          "[许可证](https://github.com/isair/jarvis/blob/main/LICENSE)，2026年12月25日查阅。",
          "项目 issue [172](https://github.com/isair/jarvis/issues/172) 和 [1308](https://github.com/isair/jarvis/issues/1308)，2026年12月25日查阅。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[Jarvis for Mac 评测](/zh/power-local-llm/jarvis-mac-review) — 同名的另一款应用。",
          "[OpenVoiceOS 评测](/zh/power-local-llm/openvoiceos-review) — 社区语音平台。",
          "[Leon 评测](/zh/power-local-llm/leon-ai-review) — 个人助手框架。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具总览。"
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
    "title": "مراجعة Jarvis من isair: لا إملاء على نظام macOS 26",
    "seoTitle": "مراجعة Jarvis من isair: لا إملاء على نظام macOS 26",
    "intro": "‏Jarvis من Baris Sencan (اسم المستخدم isair على GitHub) مساعد صوتي ونصي لأنظمة macOS وWindows وLinux، يشغّل التعرف على الكلام ونموذج اللغة وتوليد الصوت على عتادك أنت، وهو مجاني للاستخدام غير التجاري. أحدث إصدار هو 2.10.1 بتاريخ 20 ديسمبر 2026. قرأت PromptQuorum [الموقع الرسمي](https://barissencan.com/jarvis/) والمستودع والرخصة، لكنها لم تثبّت Jarvis ولم تختبره. تحمل منتجات كثيرة غير مرتبطة الاسم نفسه، وهذه الصفحة تخص isair/jarvis فقط.",
    "metaDescription": "مراجعة Jarvis من isair: مساعد صوتي محلي لأنظمة macOS وWindows وLinux. حدود الإملاء ورخصة غير تجارية والنسخ المنشورة وكيفية التعامل مع البيانات.",
    "twitterDescription": "‏Jarvis من isair مساعد صوتي محلي، لكن ميزة الإملاء لا تعمل على macOS 26 وما بعده.",
    "audience": "لمن يريد مساعداً صوتياً محلياً على حاسوبه ويحتاج إلى معرفة حدود المنصة والرخصة أولاً.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Jarvis isair",
    "targetKeywords": [
      "jarvis isair",
      "مراجعة jarvis isair",
      "isair jarvis github",
      "مساعد ذكاء اصطناعي محلي jarvis",
      "مساعد صوتي ollama",
      "تنزيل jarvis",
      "مساعد صوتي محلي"
    ],
    "current_models_mentioned": [
      "Gemma",
      "Qwen",
      "Whisper",
      "Piper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**‏Jarvis من isair مساعد صوتي مكتبي يمكنه إبقاء الصوت ونموذج المحادثة والذاكرة على حاسوبك.** **ميزة الإملاء باختصار لوحة المفاتيح غير متاحة على macOS 26 وما بعده.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Jarvis على أحدث إصدار من macOS؟",
        "answer": "يتوفر المساعد لنظام macOS، لكن المشروع يذكر أن الإملاء داخل التطبيقات الأخرى غير متاح ابتداءً من macOS 26.",
        "bullets": [
          "مجاني للاستخدام الشخصي وغير التجاري، والاستخدام التجاري يتطلب رخصة منفصلة.",
          "تنزيلات لنظام macOS (‏Apple Silicon وIntel) وWindows x64 وLinux x64.",
          "يستخدم Ollama أو خادماً متوافقاً مع OpenAI مثل LM Studio.",
          "الإصدار 2.10.1 بتاريخ 20 ديسمبر 2026."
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
        "label": "قبل تثبيت Jarvis",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Jarvis؟",
        "anchor": "what-is-isair-jarvis"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات كما تصفها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "المتطلبات والقيود",
        "anchor": "requirements"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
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
            "text": "‏Jarvis مساعد مكتبي تناديه باسمه فيجيبك بالصوت أو النص بنماذج على جهازك."
          },
          {
            "type": "plain-terms",
            "text": "يستطيع الإصغاء في الغرفة والاحتفاظ بنص مؤقت قصير والإجابة حين تسأله عن رأيه."
          }
        ],
        "items": [
          "الصيانة: الإصدار 2.10.1 وتغييرات بتاريخ 20 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف.",
          "النماذج: Ollama أو خادم متوافق مع OpenAI، مع تعرف محلي على الكلام وأصوات Piper.",
          "الرخصة: رخصة خاصة غير تجارية وليست مفتوحة المصدر.",
          "الذاكرة: يوميات ومخطط معرفة محفوظان على حاسوبك بحسب المشروع."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند المراجعة إلى الموقع الرسمي والمستودع والرخصة كما قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum التطبيق ولم تشغّله ولم تقسه."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Jarvis",
        "content": "**تحقق أولاً من نظام تشغيلك ومن طريقة استخدامك المقصودة.**",
        "items": [
          "الإملاء غير متاح ابتداءً من macOS 26 ([تذكرة المشروع](https://github.com/isair/jarvis/issues/172))، وعلى Linux يحتاج إلى X11 مع دعم محدود لـ Wayland.",
          "تسمح [الرخصة](https://github.com/isair/jarvis/blob/main/LICENSE) بالاستخدام غير التجاري فقط، وتحتاج الشركات إلى رخصة منفصلة.",
          "على Windows: يفيد [بلاغ مستخدم](https://github.com/isair/jarvis/issues/1308) بتاريخ 17 ديسمبر 2026 بأن سياسة التحكم في التطبيقات حجبت النسخة غير الموقّعة.",
          "أثناء تفعيل الإصغاء يشمل النص المؤقت الكلام القريب. أخبر الحاضرين وأوقف الإصغاء عند الحاجة.",
          "البدائل: [Jarvis for Mac](/ar/power-local-llm/jarvis-mac-review) (مشروع مختلف) أو [OpenVoiceOS](/ar/power-local-llm/openvoiceos-review) أو [Home Assistant Assist](/ar/power-local-llm/home-assistant-assist-review)."
        ]
      },
      "overview": {
        "id": "what-is-isair-jarvis",
        "title": "ما هو Jarvis؟",
        "content": [
          "**صُمم Jarvis ليشارك في المحادثة: تذكر اسمه في أي موضع من الجملة ثم تتابع كلامك بشكل طبيعي.** ويضم التطبيق وجهاً عائماً وقائمة في شريط النظام ونافذة محادثة نصية.",
          "يذكر المشروع البحث في الويب والطقس وقراءة النص من لقطات الشاشة والوصول إلى الملفات والمؤقتات وأدوات MCP والإملاء الاختياري. ويقول إنه يُطوَّر على macOS أساساً وقد يختلف سلوكه على Windows وLinux."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**يُنزَّل Jarvis من GitHub Releases كأرشيف تفكه ثم تشغّله.**"
        ],
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "macOS",
            "التفاصيل": "ملف zip لأجهزة Apple Silicon أو Intel؛ انقله إلى التطبيقات ثم افتحه بالنقر الأيمن"
          },
          {
            "البند": "Windows",
            "التفاصيل": "ملف zip لمعمارية x64؛ فكّه وشغّل Jarvis.exe"
          },
          {
            "البند": "Linux",
            "التفاصيل": "ملف tar.gz لمعمارية x64 مبني على Ubuntu 24.04"
          },
          {
            "البند": "التنزيل",
            "التفاصيل": "[GitHub Releases](https://github.com/isair/jarvis/releases)"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[barissencan.com/jarvis](https://barissencan.com/jarvis/)"
          },
          {
            "البند": "الخصوصية",
            "التفاصيل": "[barissencan.com/jarvis/privacy](https://barissencan.com/jarvis/privacy/)"
          }
        ],
        "note": "الإصدار 2.10.1 بتاريخ 20 ديسمبر 2026. يساعد معالج الإعداد في اختيار نماذج الكلام والمحادثة وخادم النماذج."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات كما تصفها المصادر",
        "content": [
          "**هذه الميزات مأخوذة من صفحات المشروع، ولم نختبر أياً منها.**"
        ],
        "items": [
          "**محادثة صوتية ونصية** في حوار واحد، والردود النصية صامتة.",
          "**ذاكرة محلية** يمكن تصفحها في Memory Viewer.",
          "**الإملاء** في تطبيقات أخرى باختصار حيثما كان مدعوماً.",
          "**خوادم MCP** لأتمتة المتصفح والمنزل الذكي وأدوات أخرى.",
          "**أوامر إيقاف صوتية** وصوت «صه» اختياري لمقاطعة الرد."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "المتطلبات والقيود",
        "content": [
          "**تعتمد حاجة الذاكرة على النماذج التي تختارها.**"
        ],
        "items": [
          "نموذج المحادثة الافتراضي في README هو gemma4:e4b مع خيارات أصغر.",
          "يحتاج التعرف على الكلام، وأي نموذج سريع ثانٍ، إلى ذاكرة أيضاً.",
          "التثبيت من الشفرة المصدرية يتطلب Python 3.11 أو أحدث، أما الحزم المنشورة فلا.",
          "تحتاج النماذج إلى اتصال مرة واحدة، والبحث في الويب والطقس أثناء الاستخدام."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**بحسب المشروع يمكن أن يعمل التعرف على الكلام والنماذج وتوليد الصوت والذاكرة على حاسوبك دون أي خدمة ذكاء اصطناعي سحابية.** أما نقطة النموذج المضبوطة خارجياً فتتلقى ما يُرسل إليها؛ راجع [صفحة الخصوصية](https://barissencan.com/jarvis/privacy/).",
          "يذكر README أن المعلومات الحساسة تُحجب قبل وصولها إلى سياق النموذج أو اليوميات، وأن أدوات الويب وتكاملات MCP وتنزيل النماذج وفحص التحديثات قد تستخدم الشبكة. وإعدادات تقليل الاتصال ليست جداراً نارياً."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المشروع. لم تفحص PromptQuorum حركة الشبكة ولم تختبر الحجب."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[Jarvis for Mac](/ar/power-local-llm/jarvis-mac-review)",
            "المنصات": "macOS",
            "السعر / الترخيص": "مجاني / راجع المراجعة",
            "الفرق الأساسي": "مشروع مختلف بالاسم نفسه لنظام macOS فقط"
          },
          {
            "التطبيق": "[OpenVoiceOS](/ar/power-local-llm/openvoiceos-review)",
            "المنصات": "Linux, macOS, Raspberry Pi, Docker",
            "السعر / الترخيص": "مجاني / Apache 2.0",
            "الفرق الأساسي": "منصة صوتية مجتمعية لـ Linux وRaspberry Pi"
          },
          {
            "التطبيق": "[Home Assistant Assist](/ar/power-local-llm/home-assistant-assist-review)",
            "المنصات": "Home Assistant, Android, iOS",
            "السعر / الترخيص": "مجاني / Apache 2.0",
            "الفرق الأساسي": "مساعد صوتي داخل نظام منزل ذكي"
          },
          {
            "التطبيق": "[Leon](/ar/power-local-llm/leon-ai-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "إطار مفتوح المصدر لمساعد شخصي"
          }
        ],
        "note": "تحقق من رخصة كل مشروع ومتطلباته؛ لم نقارن أياً منها اختبارياً مع Jarvis."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل هو نفسه تطبيق Jarvis for Mac؟",
            "a": "لا، ذاك مشروع منفصل لمطوّر آخر. هذه الصفحة تخص isair/jarvis."
          },
          {
            "q": "هل أستطيع استخدامه في العمل؟",
            "a": "الاستخدام غير التجاري مجاني، أما التجاري فيتطلب رخصة من صاحب الحقوق، فاطلبها أولاً."
          },
          {
            "q": "هل يوجد تطبيق للهاتف؟",
            "a": "لا، ويذكر المشروع ذلك ضمن القيود المعروفة."
          },
          {
            "q": "هل أستطيع استخدام خادم نماذج خاص بي؟",
            "a": "نعم، يربط الإعداد Ollama أو خادماً متوافقاً مع OpenAI مثل LM Studio أو oMLX أو llama.cpp."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "‏Jarvis مساعد صوتي كثير التحديث ومهتم بالخصوصية ويعلن قيوده بوضوح. يناسب المستخدم الشخصي صاحب حاسوب قادر الذي يريد حواراً صوتياً يراعي السياق بنماذج محلية. ابحث عن غيره إن احتجت الإملاء على macOS 26 وما بعده، أو الاستخدام التجاري دون رخصة إضافية، أو نسخة موقّعة لجهاز Windows مقيَّد."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Jarvis](https://barissencan.com/jarvis/) و[صفحة الخصوصية](https://barissencan.com/jarvis/privacy/) و[صفحة الإعداد](https://barissencan.com/jarvis/getting-started/)، قُرئت في 25 ديسمبر 2026.",
          "[ملف README](https://github.com/isair/jarvis) و[الإصدار 2.10.1](https://github.com/isair/jarvis/releases)، قُرئا في 25 ديسمبر 2026.",
          "[الرخصة](https://github.com/isair/jarvis/blob/main/LICENSE)، قُرئت في 25 ديسمبر 2026.",
          "تذكرتا المشروع [172](https://github.com/isair/jarvis/issues/172) و[1308](https://github.com/isair/jarvis/issues/1308)، قُرئتا في 25 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Jarvis for Mac](/ar/power-local-llm/jarvis-mac-review) — التطبيق الآخر بالاسم نفسه.",
          "[مراجعة OpenVoiceOS](/ar/power-local-llm/openvoiceos-review) — منصة صوتية مجتمعية.",
          "[مراجعة Leon](/ar/power-local-llm/leon-ai-review) — إطار لمساعد شخصي.",
          "[دليل برامج النماذج المحلية](/ar/directory) — جميع أدوات الذكاء الاصطناعي المحلي."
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
    "title": "Jarvis(isair) Review: macOS 26 받아쓰기 불가",
    "seoTitle": "Jarvis(isair) Review: macOS 26 받아쓰기 불가",
    "intro": "Jarvis는 Baris Sencan(GitHub 계정 isair)이 만든 macOS, Windows, Linux용 음성·텍스트 비서로, 음성 인식과 언어 모델, 음성 합성을 사용자의 하드웨어에서 실행합니다. 비상업적 사용은 무료입니다. 최신 버전은 2026년 12월 20일의 2.10.1입니다. PromptQuorum은 [공식 사이트](https://barissencan.com/jarvis/), 저장소, 라이선스를 읽었지만 설치하거나 테스트하지 않았습니다. 같은 이름의 무관한 제품이 많으며 이 페이지는 isair/jarvis만 다룹니다.",
    "metaDescription": "isair의 Jarvis 리뷰. macOS, Windows, Linux용 로컬 음성 비서입니다. 받아쓰기 제한, 비상업용 라이선스, 배포 빌드, 데이터 흐름을 정리했습니다.",
    "twitterDescription": "isair의 Jarvis는 로컬 음성 비서입니다. 받아쓰기 기능은 macOS 26 이상에서 작동하지 않습니다.",
    "audience": "데스크톱에서 로컬 음성 비서를 쓰려 하고 플랫폼 제한과 라이선스를 먼저 확인해야 하는 분을 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Jarvis isair 리뷰",
    "targetKeywords": [
      "jarvis isair",
      "jarvis isair 리뷰",
      "isair jarvis github",
      "jarvis 로컬 AI 비서",
      "jarvis 음성 비서 ollama",
      "jarvis 다운로드",
      "로컬 음성 비서"
    ],
    "current_models_mentioned": [
      "Gemma",
      "Qwen",
      "Whisper",
      "Piper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**isair의 Jarvis는 음성, 대화 모델, 기억을 내 컴퓨터에 둘 수 있는 데스크톱 음성 비서입니다.** **단축키 받아쓰기 기능은 macOS 26 이상에서 사용할 수 없습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "최신 macOS에서 Jarvis를 쓸 수 있나요?",
        "answer": "비서는 macOS용으로 제공되지만, 다른 앱에 받아쓰는 기능은 macOS 26부터 사용할 수 없다고 프로젝트가 밝힙니다.",
        "bullets": [
          "개인 등 비상업적 사용은 무료이며 상업적 사용에는 별도 라이선스가 필요합니다.",
          "macOS(Apple Silicon·Intel), Windows x64, Linux x64용 다운로드를 제공합니다.",
          "Ollama 또는 LM Studio 같은 OpenAI 호환 서버를 사용합니다.",
          "2026년 12월 20일 릴리스 2.10.1."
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
        "label": "Jarvis 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Jarvis란?",
        "anchor": "what-is-isair-jarvis"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "자료에 기재된 기능",
        "anchor": "key-features"
      },
      {
        "label": "요구 사항과 제한",
        "anchor": "requirements"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "경쟁 앱과 대안",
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
        "label": "함께 읽기",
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
            "text": "Jarvis는 이름을 부르면 내 컴퓨터의 모델로 음성이나 글로 답하는 데스크톱 비서입니다."
          },
          {
            "type": "plain-terms",
            "text": "방 안의 대화를 듣고 짧은 임시 기록을 유지하다가 의견을 물으면 답할 수 있습니다."
          }
        ],
        "items": [
          "관리 상태: 릴리스 2.10.1과 2026년 12월 20일 커밋이 있어 방치 경고 대상이 아닙니다.",
          "모델: Ollama 또는 OpenAI 호환 서버, 로컬 음성 인식과 Piper 음성.",
          "라이선스: 자체 비상업용 라이선스이며 오픈 소스가 아닙니다.",
          "기억: 일기와 지식 그래프가 내 컴퓨터에 저장된다고 프로젝트가 설명합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 2026년 12월 25일에 읽은 공식 사이트, 저장소, 라이선스를 바탕으로 합니다. PromptQuorum은 설치, 실행, 측정을 하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Jarvis 설치 전에",
        "content": "**먼저 운영체제와 사용 목적을 확인하세요.**",
        "items": [
          "받아쓰기는 macOS 26 이상에서 사용할 수 없습니다([프로젝트 이슈](https://github.com/isair/jarvis/issues/172)). Linux에서는 X11이 필요하고 Wayland 지원은 제한적입니다.",
          "[라이선스](https://github.com/isair/jarvis/blob/main/LICENSE)는 비상업적 사용만 허용합니다. 업무용에는 별도의 상업 라이선스가 필요합니다.",
          "Windows: 2026년 12월 17일 [사용자 보고](https://github.com/isair/jarvis/issues/1308)에 따르면 서명 없는 빌드가 응용 프로그램 제어 정책에 차단되었습니다.",
          "음성 듣기가 켜져 있으면 짧은 기록에 주변 대화가 포함됩니다. 함께 있는 사람에게 알리고 필요하면 일시 중지하세요.",
          "대안: [Jarvis for Mac](/ko/power-local-llm/jarvis-mac-review)(다른 프로젝트), [OpenVoiceOS](/ko/power-local-llm/openvoiceos-review), [Home Assistant Assist](/ko/power-local-llm/home-assistant-assist-review)."
        ]
      },
      "overview": {
        "id": "what-is-isair-jarvis",
        "title": "Jarvis란?",
        "content": [
          "**Jarvis는 대화에 끼어드는 것을 염두에 두고 만들어져, 문장 어디서든 이름을 부르고 자연스럽게 이어 말하면 됩니다.** 떠 있는 얼굴, 트레이 메뉴, 텍스트 채팅 창이 있습니다.",
          "프로젝트는 웹 검색, 날씨, 스크린샷 문자 인식, 파일 접근, 타이머, MCP 도구, 선택적 받아쓰기를 소개합니다. 주로 macOS에서 개발되므로 Windows와 Linux에서는 다르게 동작할 수 있다고 밝힙니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**Jarvis는 GitHub Releases에서 압축 파일을 내려받아 풀어 실행합니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "macOS",
            "내용": "Apple Silicon 또는 Intel용 zip. 응용 프로그램으로 옮긴 뒤 우클릭해 열기"
          },
          {
            "항목": "Windows",
            "내용": "x64 zip. 압축을 풀고 Jarvis.exe 실행"
          },
          {
            "항목": "Linux",
            "내용": "x64 tar.gz, Ubuntu 24.04에서 빌드"
          },
          {
            "항목": "다운로드",
            "내용": "[GitHub Releases](https://github.com/isair/jarvis/releases)"
          },
          {
            "항목": "웹사이트",
            "내용": "[barissencan.com/jarvis](https://barissencan.com/jarvis/)"
          },
          {
            "항목": "개인정보",
            "내용": "[barissencan.com/jarvis/privacy](https://barissencan.com/jarvis/privacy/)"
          }
        ],
        "note": "2026년 12월 20일 릴리스 2.10.1. 설정 마법사로 음성·대화 모델과 모델 서버를 고릅니다."
      },
      "features": {
        "id": "key-features",
        "title": "자료에 기재된 기능",
        "content": [
          "**아래 기능은 프로젝트 페이지의 설명이며 여기서는 테스트하지 않았습니다.**"
        ],
        "items": [
          "**음성·텍스트 채팅:** 하나의 대화를 공유하며 글 답변은 소리가 나지 않습니다.",
          "**로컬 기억:** Memory Viewer에서 살펴볼 수 있습니다.",
          "**받아쓰기:** 지원되는 환경에서 단축키로 다른 앱에 입력합니다.",
          "**MCP 서버:** 브라우저 자동화, 스마트 홈 등 도구를 연결합니다.",
          "**음성 중지 명령**과 답변을 끊는 선택적 “쉿” 소리."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "요구 사항과 제한",
        "content": [
          "**필요한 메모리는 선택한 모델에 따라 다릅니다.**"
        ],
        "items": [
          "README의 기본 대화 모델은 gemma4:e4b이며 더 작은 선택지도 있습니다.",
          "음성 인식과 별도의 빠른 모델도 메모리를 사용합니다.",
          "소스 설치에는 Python 3.11 이상이 필요하지만 배포 압축 파일에는 필요 없습니다.",
          "모델을 받을 때 한 번 연결이 필요하고, 웹 검색과 날씨는 사용할 때 필요합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**프로젝트는 음성 인식, 모델, 음성 합성, 기억을 모두 내 컴퓨터에서 실행할 수 있고 클라우드 AI 서비스가 필요 없다고 말합니다.** 모델 접속 주소를 외부로 설정하면 그곳으로 보내는 내용이 전달됩니다. [개인정보 페이지](https://barissencan.com/jarvis/privacy/)를 참고하세요.",
          "README는 민감한 정보가 모델 문맥이나 일기에 들어가기 전에 가려지며, 웹 도구, MCP 연동, 모델 다운로드, 업데이트 확인은 네트워크를 쓸 수 있다고 설명합니다. 접속을 줄이는 설정은 방화벽이 아닙니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 프로젝트의 설명입니다. PromptQuorum은 네트워크 트래픽을 조사하거나 가림 처리를 테스트하지 않았습니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 앱과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Jarvis for Mac](/ko/power-local-llm/jarvis-mac-review)",
            "플랫폼": "macOS",
            "가격 / 라이선스": "무료 / 리뷰 참조",
            "주요 차이": "이름이 같은 다른 프로젝트, macOS 전용"
          },
          {
            "앱": "[OpenVoiceOS](/ko/power-local-llm/openvoiceos-review)",
            "플랫폼": "Linux, macOS, Raspberry Pi, Docker",
            "가격 / 라이선스": "무료 / Apache 2.0",
            "주요 차이": "Linux와 Raspberry Pi용 커뮤니티 음성 플랫폼"
          },
          {
            "앱": "[Home Assistant Assist](/ko/power-local-llm/home-assistant-assist-review)",
            "플랫폼": "Home Assistant, Android, iOS",
            "가격 / 라이선스": "무료 / Apache 2.0",
            "주요 차이": "스마트 홈 시스템에 포함된 음성 비서"
          },
          {
            "앱": "[Leon](/ko/power-local-llm/leon-ai-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "오픈 소스 개인 비서 프레임워크"
          }
        ],
        "note": "각 프로젝트의 라이선스와 요구 사항을 확인하세요. Jarvis와 비교 테스트하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Jarvis for Mac과 같은 앱인가요?",
            "a": "아닙니다. 다른 개발자의 별도 프로젝트입니다. 이 페이지는 isair/jarvis를 다룹니다."
          },
          {
            "q": "업무에 써도 되나요?",
            "a": "비상업적 사용은 무료입니다. 상업적 사용에는 권리자의 별도 라이선스가 필요하니 먼저 문의하세요."
          },
          {
            "q": "휴대전화 앱이 있나요?",
            "a": "없습니다. 프로젝트가 알려진 제한으로 밝히고 있습니다."
          },
          {
            "q": "내 모델 서버를 쓸 수 있나요?",
            "a": "네. Ollama 또는 LM Studio, oMLX, llama.cpp 같은 OpenAI 호환 서버를 연결할 수 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Jarvis는 자주 업데이트되고 개인정보를 중시하며 제한 사항을 분명히 밝히는 음성 비서입니다. 성능이 어느 정도 되는 컴퓨터에서 로컬 모델로 맥락 있는 음성 대화를 원하는 개인에게 맞습니다. macOS 26 이상의 받아쓰기, 별도 라이선스 없는 상업적 사용, 제한된 Windows용 서명 빌드가 필요하다면 다른 선택지를 찾으세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Jarvis 웹사이트](https://barissencan.com/jarvis/), [개인정보 페이지](https://barissencan.com/jarvis/privacy/), [설치 페이지](https://barissencan.com/jarvis/getting-started/) (2026년 12월 25일 확인).",
          "[README](https://github.com/isair/jarvis)와 [릴리스 2.10.1](https://github.com/isair/jarvis/releases) (2026년 12월 25일 확인).",
          "[라이선스](https://github.com/isair/jarvis/blob/main/LICENSE) (2026년 12월 25일 확인).",
          "프로젝트 이슈 [172](https://github.com/isair/jarvis/issues/172), [1308](https://github.com/isair/jarvis/issues/1308) (2026년 12월 25일 확인)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[Jarvis for Mac 리뷰](/ko/power-local-llm/jarvis-mac-review) — 이름이 같은 다른 앱.",
          "[OpenVoiceOS 리뷰](/ko/power-local-llm/openvoiceos-review) — 커뮤니티 음성 플랫폼.",
          "[Leon 리뷰](/ko/power-local-llm/leon-ai-review) — 개인 비서 프레임워크.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  },
}
