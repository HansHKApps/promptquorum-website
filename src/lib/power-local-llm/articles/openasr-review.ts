// OpenASR Review: local speech-to-text desktop app (macOS, Windows) with an Apache-2.0 open core
// Slug: openasr-review
// Companions: vibe-transcribe-review, handy-review, whisper-cpp-review
// Sources (all read 2026-12-25, no hands-on testing): openasr.org (home, privacy, download, models, docs/desktop, docs/current-status,
// docs/troubleshooting; /terms 404), GitHub QuintinShaw/openasr (README, docs/FAQ.md, docs/KNOWN_LIMITATIONS.md, releases, commits, issues, model catalog).
// Latest desktop release desktop-v0.2.2 (2026-12-19), core v0.2.7 (2026-12-24), commits 2026-12-25 -> no stale warning.

import { authorRef } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://openasr.org",
    "nugget": {
      "angle": "the desktop app is a closed-source shell over an open core",
      "fact": "The project's documentation states that the macOS and Windows desktop apps are closed-source products built over the Apache-2.0 open core and are not part of the public repository.",
      "sourceUrl": "https://openasr.org/docs/desktop/",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "OpenASR Review: The Desktop App Is Closed Source",
    "seoTitle": "OpenASR Review: The Desktop App Is Closed Source",
    "intro": "OpenASR is a speech-to-text app for macOS and Windows that transcribes files, types what you dictate and shows live captions on your own computer. Its engine, command line and local server are published under Apache-2.0. This review uses the [official site](https://openasr.org), its documentation and the GitHub repository, read on 25 December 2026; PromptQuorum has not installed or tested OpenASR.",
    "metaDescription": "OpenASR’s engine is Apache-2.0, but its Mac and Windows desktop apps are closed source. Transcription runs on your own machine without an account.",
    "twitterDescription": "OpenASR review: local speech-to-text with an open engine and a closed-source desktop app.",
    "audience": "People who want transcripts, dictation or captions without uploading audio, and developers who want a local transcription API.",
    "readTime": "6 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenASR review",
    "targetKeywords": [
      "openasr review",
      "openasr desktop",
      "local speech to text",
      "offline transcription app",
      "openasr download",
      "openasr privacy",
      "local transcription api"
    ],
    "current_models_mentioned": [
      "Qwen3-ASR",
      "Whisper",
      "Parakeet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows x64",
      "CPU",
      "NVIDIA GPU",
      "AMD GPU"
    ],
    "leadAnswerBlock": "**OpenASR turns recordings and live speech into text on your Mac or Windows PC, with no account and no cloud transcription path.** **Developers can use the open command line and server instead of the app.**",
    "quickAnswerTop": {
      "en": {
        "question": "Is OpenASR local?",
        "answer": "Yes. The project says audio stays on the device unless you turn on Remote Compute, which sends it to a server you paired yourself.",
        "bullets": [
          "Files, dictation and live captions.",
          "Speaker separation and subtitle export.",
          "Local OpenAI-compatible transcription API."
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
        "label": "Before You Install OpenASR",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is OpenASR?",
        "anchor": "what-is-openasr"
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
            "text": "OpenASR is a local speech-to-text app with an open-source engine underneath."
          },
          {
            "type": "plain-terms",
            "text": "Drop in a recording or hold a shortcut and talk; a model on your computer writes the text."
          }
        ],
        "items": [
          "Maintenance: desktop 0.2.2 is dated 19 December 2026, the core 0.2.7 release 24 December 2026, with commits on 25 December 2026; no stale-project warning applies.",
          "Price: the app is free to start, per the website; no account.",
          "Licences: the engine is Apache-2.0, the desktop app is closed source and each model has its own terms.",
          "Status: the project calls itself pre-v1; flags, API and model pack format may change.",
          "Publisher: the code is under the GitHub user QuintinShaw; the Windows installer is signed by Caelum Inc."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not installed, run or benchmarked OpenASR. No accuracy or speed figure is repeated here."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install OpenASR",
        "content": "**Know which part is open and what can leave your computer.**",
        "items": [
          "What the home page does not show: the [desktop documentation](https://openasr.org/docs/desktop/) calls the Mac and Windows apps closed-source shells over the open core.",
          "Known limits: no Linux desktop app, no Windows on ARM, and Macs need Apple Silicon with macOS 13.3 or later. System-audio captions need macOS 14.2 or later.",
          "Be careful: optional online text refinement or translation sends the recognized text to the provider you pick, per the [privacy page](https://openasr.org/privacy/).",
          "Alternatives: [Vibe](/power-local-llm/vibe-transcribe-review), [Handy](/power-local-llm/handy-review) or [whisper.cpp](/power-local-llm/whisper-cpp-review).",
          "What this page adds: licence, network and platform facts in one place."
        ],
        "note": "Read on 25 December 2026; no hands-on test."
      },
      "overview": {
        "id": "what-is-openasr",
        "title": "What Is OpenASR?",
        "content": [
          "**OpenASR is a desktop app and a Rust command line with a local server, both running downloaded speech models.** The catalog includes Qwen3-ASR, Whisper, Parakeet, SenseVoice, Moonshine and others.",
          "Models are fetched as verified packs; the [troubleshooting page](https://openasr.org/docs/troubleshooting/) puts the default first download at roughly 1 GB."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Get the desktop app from the download page or the command-line builds from GitHub.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Website",
            "How to get it": "[openasr.org](https://openasr.org)"
          },
          {
            "Option": "Desktop app",
            "How to get it": "[Download page](https://openasr.org/download/): macOS (Apple Silicon), Windows x64"
          },
          {
            "Option": "Command line",
            "How to get it": "Homebrew, install script or [release archives](https://github.com/QuintinShaw/openasr/releases)"
          },
          {
            "Option": "Server",
            "How to get it": "Docker images for CPU and NVIDIA CUDA"
          },
          {
            "Option": "Price",
            "How to get it": "Free to start, no account"
          },
          {
            "Option": "Source code",
            "How to get it": "[QuintinShaw/openasr](https://github.com/QuintinShaw/openasr) (engine, not the desktop app)"
          }
        ],
        "note": "On a Mac, dictation asks for Microphone and Accessibility access. We found no terms page or company imprint on the site."
      },
      "features": {
        "id": "key-features",
        "title": "Features the Sources Describe",
        "content": [
          "**These features come from the website and documentation; none has been tested.**"
        ],
        "items": [
          "**Files.** Single files or folders, exported as text, SRT, VTT or JSON with timestamps.",
          "**Dictation.** Hold a shortcut and the text is inserted in the app you are using.",
          "**Live captions.** From the microphone or the computer’s own sound.",
          "**Speakers.** Labels who said what; the project qualifies this mainly for file transcription.",
          "**API.** A local server with an OpenAI-compatible transcription endpoint."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The [privacy page](https://openasr.org/privacy/) states there is no telemetry, analytics SDK or account.** The network is used for model downloads, update checks, an optional Hugging Face token, optional text processing and Remote Compute.",
          "Remote Compute is off by default and sends audio only to a paired device running the OpenASR server."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are project statements. PromptQuorum has not inspected network traffic, and the desktop app’s source cannot be read by outsiders."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**People transcribing interviews or lectures** who do not want to upload audio.",
          "**Writers who dictate** on an Apple Silicon Mac or Windows PC.",
          "**Developers** who want a local endpoint for their own tools."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Accuracy.** No model was tested by us.",
          "**Stability.** Open issues include a reported failure to set the large Qwen3-ASR model as default on a 10 GB graphics card.",
          "**Text alignment.** Aligning an existing script does not work for Japanese or Korean, per the [FAQ](https://github.com/QuintinShaw/openasr/blob/main/docs/FAQ.md)."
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
            "App": "[Vibe](/power-local-llm/vibe-transcribe-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Open-source desktop app, includes Linux"
          },
          {
            "App": "[Handy](/power-local-llm/handy-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Small open-source dictation app"
          },
          {
            "App": "[whisper.cpp](/power-local-llm/whisper-cpp-review)",
            "Platforms": "Many",
            "Price / license": "Free / MIT",
            "Key difference": "Engine and command line without a finished app"
          }
        ],
        "note": "None of these was tested against OpenASR."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Do I need an internet connection?",
            "a": "Only to download models and updates, per the project; transcription works offline."
          },
          {
            "q": "Is the whole app open source?",
            "a": "No. The engine, command line and server are Apache-2.0; the desktop apps are closed source."
          },
          {
            "q": "Is there a Linux app?",
            "a": "Not yet. Linux can use the command line and server."
          },
          {
            "q": "Does it download models on its own?",
            "a": "The project says it asks first and shows the model, size, host and licence."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "OpenASR suits Mac and Windows users who want files, dictation and captions in one local app. Choose an alternative if the whole application must be open source or if you need a Linux desktop app."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[OpenASR website](https://openasr.org), [privacy page](https://openasr.org/privacy/) and [desktop documentation](https://openasr.org/docs/desktop/), read 25 December 2026.",
          "[GitHub repository](https://github.com/QuintinShaw/openasr), README, FAQ and releases."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Vibe Review](/power-local-llm/vibe-transcribe-review) — open-source file transcription.",
          "[Handy Review](/power-local-llm/handy-review) — local dictation app.",
          "[whisper.cpp Review](/power-local-llm/whisper-cpp-review) — the engine many apps build on.",
          "[Local AI Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "OpenASR Review: The Desktop App Is Closed Source",
      "description": "OpenASR’s engine is Apache-2.0, but its Mac and Windows desktop apps are closed source. Transcription runs on your own machine without an account.",
      "url": "https://www.promptquorum.com/power-local-llm/openasr-review",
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
      "audience": {
        "@type": "Audience",
        "audienceType": "People who transcribe or dictate on their own computer"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "OpenASR"
        },
        {
          "@type": "Thing",
          "name": "Speech-to-text"
        },
        {
          "@type": "Thing",
          "name": "Dictation"
        },
        {
          "@type": "Thing",
          "name": "Local AI transcription"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/openasr-review"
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
          "name": "OpenASR Review",
          "item": "https://www.promptquorum.com/power-local-llm/openasr-review"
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
    "title": "OpenASR Test: Die Desktop-App ist nicht quelloffen",
    "seoTitle": "OpenASR Test: Die Desktop-App ist nicht quelloffen",
    "intro": "OpenASR ist eine Spracherkennungs-App für macOS und Windows, die Dateien transkribiert, Diktiertes tippt und Live-Untertitel auf dem eigenen Rechner zeigt. Engine, Kommandozeile und lokaler Server stehen unter Apache-2.0. Grundlage sind die [offizielle Website](https://openasr.org), die Dokumentation und das GitHub-Repository, gelesen am 25. Dezember 2026; PromptQuorum hat OpenASR weder installiert noch getestet.",
    "metaDescription": "Die Engine von OpenASR steht unter Apache-2.0, die Desktop-Apps für Mac und Windows sind aber Closed Source. Transkribiert wird lokal ohne Konto.",
    "twitterDescription": "OpenASR: lokale Spracherkennung mit offener Engine und geschlossener Desktop-App.",
    "audience": "Alle, die Transkripte, Diktat oder Untertitel ohne Audio-Upload wollen, und Entwickler, die eine lokale Transkriptions-API suchen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenASR Test",
    "targetKeywords": [
      "openasr test",
      "openasr desktop",
      "lokale spracherkennung",
      "offline transkription app",
      "openasr download",
      "openasr datenschutz",
      "lokale transkriptions api"
    ],
    "current_models_mentioned": [
      "Qwen3-ASR",
      "Whisper",
      "Parakeet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows x64",
      "CPU",
      "NVIDIA GPU",
      "AMD GPU"
    ],
    "leadAnswerBlock": "**OpenASR macht aus Aufnahmen und gesprochener Sprache Text auf Ihrem Mac oder Windows-PC, ohne Konto und ohne Cloud-Transkription.** **Entwickler können statt der App die offene Kommandozeile und den Server nutzen.**",
    "quickAnswerTop": {
      "de": {
        "question": "Arbeitet OpenASR lokal?",
        "answer": "Ja. Laut Projekt bleibt das Audio auf dem Gerät, außer Sie aktivieren Remote Compute mit einem selbst gekoppelten Server.",
        "bullets": [
          "Dateien, Diktat und Live-Untertitel.",
          "Sprechertrennung und Untertitelexport.",
          "Lokale, OpenAI-kompatible Transkriptions-API."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Bevor Sie OpenASR installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist OpenASR?",
        "anchor": "what-is-openasr"
      },
      {
        "label": "Bezugsquellen",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen laut Quellen",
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
        "label": "Was wir nicht prüfen konnten",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Wettbewerber und Alternativen",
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
            "text": "OpenASR ist eine lokale Speech-to-Text-App auf einer quelloffenen Engine."
          },
          {
            "type": "plain-terms",
            "text": "Aufnahme hineinziehen oder Tastenkürzel halten und sprechen; ein Modell auf Ihrem Rechner schreibt den Text."
          }
        ],
        "items": [
          "Pflege: Desktop 0.2.2 vom 19. Dezember 2026, Kern 0.2.7 vom 24. Dezember 2026, Commits am 25. Dezember 2026; keine Warnung wegen Inaktivität.",
          "Preis: laut Website kostenlos zum Start, ohne Konto.",
          "Lizenzen: Engine Apache-2.0, Desktop-App Closed Source, Modelle mit eigenen Bedingungen.",
          "Stand: Das Projekt bezeichnet sich als Vorabversion vor v1; Optionen, API und Modellformat können sich ändern.",
          "Herausgeber: Der Code liegt beim GitHub-Nutzer QuintinShaw; das Windows-Installationsprogramm ist von Caelum Inc. signiert."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat OpenASR nicht installiert oder gemessen. Angaben zu Genauigkeit oder Tempo werden nicht wiederholt."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie OpenASR installieren",
        "content": "**Wissen Sie, welcher Teil offen ist und was den Rechner verlassen kann.**",
        "items": [
          "Was die Startseite nicht zeigt: Die [Desktop-Dokumentation](https://openasr.org/docs/desktop/) nennt die Mac- und Windows-Apps geschlossene Hüllen um den offenen Kern.",
          "Bekannte Grenzen: keine Linux-Desktop-App, kein Windows auf ARM; Macs brauchen Apple Silicon und macOS 13.3 oder neuer, Untertitel vom Systemton macOS 14.2 oder neuer.",
          "Vorsicht: Die optionale Online-Textglättung oder -Übersetzung schickt laut [Datenschutzseite](https://openasr.org/privacy/) den erkannten Text an den gewählten Anbieter.",
          "Alternativen: [Vibe](/de/power-local-llm/vibe-transcribe-review), [Handy](/de/power-local-llm/handy-review) oder [whisper.cpp](/de/power-local-llm/whisper-cpp-review).",
          "Was diese Seite ergänzt: Lizenz, Netzzugriffe und Plattformen an einer Stelle."
        ],
        "note": "Gelesen am 25. Dezember 2026; kein eigener Test."
      },
      "overview": {
        "id": "what-is-openasr",
        "title": "Was ist OpenASR?",
        "content": [
          "**OpenASR ist eine Desktop-App und eine Rust-Kommandozeile mit lokalem Server, die heruntergeladene Sprachmodelle ausführen.** Zum Katalog gehören Qwen3-ASR, Whisper, Parakeet, SenseVoice, Moonshine und weitere.",
          "Modelle kommen als geprüfte Pakete; laut [Fehlerbehebung](https://openasr.org/docs/troubleshooting/) ist der erste Standard-Download etwa 1 GB groß."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquellen",
        "content": [
          "**Die Desktop-App gibt es auf der Download-Seite, die Kommandozeile bei GitHub.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Website",
            "So erhalten Sie es": "[openasr.org](https://openasr.org)"
          },
          {
            "Option": "Desktop-App",
            "So erhalten Sie es": "[Download-Seite](https://openasr.org/download/): macOS (Apple Silicon), Windows x64"
          },
          {
            "Option": "Kommandozeile",
            "So erhalten Sie es": "Homebrew, Installationsskript oder [Release-Archive](https://github.com/QuintinShaw/openasr/releases)"
          },
          {
            "Option": "Server",
            "So erhalten Sie es": "Docker-Images für CPU und NVIDIA CUDA"
          },
          {
            "Option": "Preis",
            "So erhalten Sie es": "Kostenlos zum Start, ohne Konto"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[QuintinShaw/openasr](https://github.com/QuintinShaw/openasr) (Engine, nicht die Desktop-App)"
          }
        ],
        "note": "Auf dem Mac verlangt das Diktat Zugriff auf Mikrofon und Bedienungshilfen. Nutzungsbedingungen oder Impressum fanden wir nicht."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut Quellen",
        "content": [
          "**Diese Funktionen stammen von Website und Dokumentation; keine wurde getestet.**"
        ],
        "items": [
          "**Dateien.** Einzeln oder als Ordner, Export als Text, SRT, VTT oder JSON mit Zeitstempeln.",
          "**Diktat.** Kürzel halten, der Text erscheint in der gerade genutzten App.",
          "**Live-Untertitel.** Vom Mikrofon oder vom Systemton.",
          "**Sprecher.** Kennzeichnet, wer was sagte; das Projekt hat dies vor allem für Dateien geprüft.",
          "**API.** Lokaler Server mit OpenAI-kompatiblem Transkriptions-Endpunkt."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut [Datenschutzseite](https://openasr.org/privacy/) gibt es keine Telemetrie, kein Analyse-SDK und kein Konto.** Das Netz wird für Modell-Downloads, Update-Prüfungen, ein optionales Hugging-Face-Token, optionale Textverarbeitung und Remote Compute genutzt.",
          "Remote Compute ist standardmäßig aus und sendet Audio nur an ein gekoppeltes Gerät mit OpenASR-Server."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Projekts. PromptQuorum hat den Netzverkehr nicht geprüft, und der Quellcode der Desktop-App ist nicht einsehbar."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Wer Interviews oder Vorlesungen transkribiert** und kein Audio hochladen will.",
          "**Wer diktiert**, auf einem Apple-Silicon-Mac oder Windows-PC.",
          "**Entwickler**, die einen lokalen Endpunkt für eigene Werkzeuge brauchen."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht prüfen konnten",
        "items": [
          "**Genauigkeit.** Wir haben kein Modell getestet.",
          "**Stabilität.** Ein offener Fehlerbericht: Das große Qwen3-ASR-Modell ließ sich auf einer Grafikkarte mit 10 GB nicht als Standard setzen.",
          "**Textzuordnung.** Das Ausrichten eines vorhandenen Skripts geht laut [FAQ](https://github.com/QuintinShaw/openasr/blob/main/docs/FAQ.md) nicht für Japanisch und Koreanisch."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Vibe](/de/power-local-llm/vibe-transcribe-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Quelloffene Desktop-App, auch für Linux"
          },
          {
            "App": "[Handy](/de/power-local-llm/handy-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Kleine quelloffene Diktier-App"
          },
          {
            "App": "[whisper.cpp](/de/power-local-llm/whisper-cpp-review)",
            "Plattformen": "Viele",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Engine und Kommandozeile ohne fertige App"
          }
        ],
        "note": "Keine davon wurde gegen OpenASR getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Brauche ich Internet?",
            "a": "Laut Projekt nur für Modell-Downloads und Updates; transkribiert wird offline."
          },
          {
            "q": "Ist die ganze App quelloffen?",
            "a": "Nein. Engine, Kommandozeile und Server stehen unter Apache-2.0, die Desktop-Apps sind geschlossen."
          },
          {
            "q": "Gibt es eine Linux-App?",
            "a": "Noch nicht. Unter Linux laufen Kommandozeile und Server."
          },
          {
            "q": "Lädt die App Modelle von selbst?",
            "a": "Laut Projekt fragt sie vorher und zeigt Modell, Größe, Quelle und Lizenz."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "OpenASR passt zu Mac- und Windows-Nutzern, die Dateien, Diktat und Untertitel in einer lokalen App wollen. Muss die gesamte Anwendung quelloffen sein oder brauchen Sie eine Linux-Desktop-App, nehmen Sie eine Alternative."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Website](https://openasr.org), [Datenschutzseite](https://openasr.org/privacy/) und [Desktop-Dokumentation](https://openasr.org/docs/desktop/), gelesen am 25. Dezember 2026.",
          "[GitHub-Repository](https://github.com/QuintinShaw/openasr): README, FAQ und Releases."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Vibe Test](/de/power-local-llm/vibe-transcribe-review) — quelloffene Datei-Transkription.",
          "[Handy Test](/de/power-local-llm/handy-review) — lokale Diktier-App.",
          "[whisper.cpp Test](/de/power-local-llm/whisper-cpp-review) — die Engine vieler Apps.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — alle erfassten Werkzeuge für lokale KI."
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
    "title": "OpenASR : l’application de bureau n’est pas libre",
    "seoTitle": "OpenASR : l’application de bureau n’est pas libre",
    "intro": "OpenASR est une application de reconnaissance vocale pour macOS et Windows qui transcrit des fichiers, saisit votre dictée et affiche des sous-titres en direct sur votre ordinateur. Le moteur, la ligne de commande et le serveur local sont publiés sous Apache-2.0. Cet article s’appuie sur le [site officiel](https://openasr.org), la documentation et le dépôt GitHub, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé OpenASR.",
    "metaDescription": "Le moteur d’OpenASR est sous Apache-2.0, mais les applications Mac et Windows sont à code fermé. La transcription reste sur votre machine, sans compte.",
    "twitterDescription": "OpenASR : reconnaissance vocale locale, moteur ouvert et application de bureau à code fermé.",
    "audience": "Ceux qui veulent transcriptions, dictée ou sous-titres sans envoyer d’audio, et les développeurs cherchant une API de transcription locale.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenASR avis",
    "targetKeywords": [
      "openasr avis",
      "openasr bureau",
      "reconnaissance vocale locale",
      "transcription hors ligne",
      "télécharger openasr",
      "openasr confidentialité",
      "api transcription locale"
    ],
    "current_models_mentioned": [
      "Qwen3-ASR",
      "Whisper",
      "Parakeet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows x64",
      "CPU",
      "NVIDIA GPU",
      "AMD GPU"
    ],
    "leadAnswerBlock": "**OpenASR transforme enregistrements et parole en texte sur votre Mac ou PC Windows, sans compte ni transcription dans le cloud.** **Les développeurs peuvent utiliser la ligne de commande et le serveur ouverts.**",
    "quickAnswerTop": {
      "fr": {
        "question": "OpenASR fonctionne-t-il en local ?",
        "answer": "Oui. Selon le projet, l’audio reste sur l’appareil sauf si vous activez Remote Compute vers un serveur que vous avez appairé.",
        "bullets": [
          "Fichiers, dictée et sous-titres en direct.",
          "Séparation des locuteurs et export de sous-titres.",
          "API locale de transcription compatible OpenAI."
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
        "label": "Avant d’installer OpenASR",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que OpenASR ?",
        "anchor": "what-is-openasr"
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
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Pour qui",
        "anchor": "who-should-use"
      },
      {
        "label": "Ce que nous n’avons pas pu vérifier",
        "anchor": "who-should-not-use"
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
        "label": "Lectures associées",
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
            "text": "OpenASR est une application locale de reconnaissance vocale sur un moteur libre."
          },
          {
            "type": "plain-terms",
            "text": "Déposez un enregistrement ou maintenez un raccourci et parlez ; un modèle sur votre ordinateur écrit le texte."
          }
        ],
        "items": [
          "Entretien : bureau 0.2.2 du 19 décembre 2026, noyau 0.2.7 du 24 décembre 2026, commits le 25 décembre 2026 ; aucune alerte d’inactivité.",
          "Prix : gratuit pour commencer selon le site, sans compte.",
          "Licences : moteur Apache-2.0, application de bureau fermée, modèles avec leurs propres conditions.",
          "Stade : le projet se dit antérieur à la v1 ; options, API et format des modèles peuvent changer.",
          "Éditeur : le code est chez l’utilisateur GitHub QuintinShaw ; l’installateur Windows est signé par Caelum Inc."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a ni installé ni mesuré OpenASR. Aucun chiffre de précision ou de vitesse n’est repris ici."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer OpenASR",
        "content": "**Sachez ce qui est ouvert et ce qui peut quitter votre ordinateur.**",
        "items": [
          "Ce que la page d’accueil ne montre pas : la [documentation de bureau](https://openasr.org/docs/desktop/) décrit les applications Mac et Windows comme des surcouches fermées du noyau ouvert.",
          "Limites connues : pas d’application Linux ni Windows sur ARM ; les Mac exigent Apple Silicon et macOS 13.3 ou plus, les sous-titres du son système macOS 14.2 ou plus.",
          "Prudence : d’après la [page confidentialité](https://openasr.org/privacy/), la retouche ou traduction en ligne facultative envoie le texte reconnu au fournisseur choisi.",
          "Alternatives : [Vibe](/fr/power-local-llm/vibe-transcribe-review), [Handy](/fr/power-local-llm/handy-review) ou [whisper.cpp](/fr/power-local-llm/whisper-cpp-review).",
          "Ce que cette page ajoute : licence, réseau et plateformes réunis."
        ],
        "note": "Lu le 25 décembre 2026 ; pas de test de notre part."
      },
      "overview": {
        "id": "what-is-openasr",
        "title": "Qu’est-ce que OpenASR ?",
        "content": [
          "**OpenASR est une application de bureau et une ligne de commande Rust avec serveur local, qui exécutent des modèles vocaux téléchargés.** Le catalogue comprend Qwen3-ASR, Whisper, Parakeet, SenseVoice, Moonshine et d’autres.",
          "Les modèles arrivent en paquets vérifiés ; la [page de dépannage](https://openasr.org/docs/troubleshooting/) évalue le premier téléchargement par défaut à environ 1 GB."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**L’application vient de la page de téléchargement, la ligne de commande de GitHub.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Site web",
            "Comment l’obtenir": "[openasr.org](https://openasr.org)"
          },
          {
            "Option": "Application de bureau",
            "Comment l’obtenir": "[Page de téléchargement](https://openasr.org/download/) : macOS (Apple Silicon), Windows x64"
          },
          {
            "Option": "Ligne de commande",
            "Comment l’obtenir": "Homebrew, script ou [archives de versions](https://github.com/QuintinShaw/openasr/releases)"
          },
          {
            "Option": "Serveur",
            "Comment l’obtenir": "Images Docker CPU et NVIDIA CUDA"
          },
          {
            "Option": "Prix",
            "Comment l’obtenir": "Gratuit pour commencer, sans compte"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[QuintinShaw/openasr](https://github.com/QuintinShaw/openasr) (moteur, pas l’application)"
          }
        ],
        "note": "Sur Mac, la dictée demande l’accès au micro et à l’accessibilité. Nous n’avons trouvé ni conditions d’utilisation ni mentions légales."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions décrites par les sources",
        "content": [
          "**Ces fonctions viennent du site et de la documentation ; aucune n’a été testée.**"
        ],
        "items": [
          "**Fichiers.** Un fichier ou un dossier, export en texte, SRT, VTT ou JSON horodaté.",
          "**Dictée.** Un raccourci maintenu insère le texte dans l’application en cours.",
          "**Sous-titres en direct.** Depuis le micro ou le son de l’ordinateur.",
          "**Locuteurs.** Indique qui parle ; le projet l’a surtout qualifié pour les fichiers.",
          "**API.** Serveur local avec point d’accès de transcription compatible OpenAI."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**La [page confidentialité](https://openasr.org/privacy/) indique ni télémétrie, ni SDK d’analyse, ni compte.** Le réseau sert au téléchargement des modèles, à la recherche de mises à jour, à un jeton Hugging Face facultatif, au traitement de texte facultatif et à Remote Compute.",
          "Remote Compute est désactivé par défaut et n’envoie l’audio qu’à un appareil appairé avec le serveur OpenASR."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations du projet. PromptQuorum n’a pas inspecté le trafic, et le code de l’application de bureau n’est pas consultable."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Ceux qui transcrivent entretiens ou cours** sans vouloir envoyer d’audio.",
          "**Ceux qui dictent** sur un Mac Apple Silicon ou un PC Windows.",
          "**Les développeurs** qui veulent un point d’accès local."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Précision.** Nous n’avons testé aucun modèle.",
          "**Stabilité.** Un ticket ouvert signale l’échec du choix par défaut du grand modèle Qwen3-ASR sur une carte de 10 GB.",
          "**Alignement.** Aligner un texte existant ne fonctionne pas en japonais ni en coréen, selon la [FAQ](https://github.com/QuintinShaw/openasr/blob/main/docs/FAQ.md)."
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
            "Application": "[Vibe](/fr/power-local-llm/vibe-transcribe-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Application libre, Linux compris"
          },
          {
            "Application": "[Handy](/fr/power-local-llm/handy-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Petite application libre de dictée"
          },
          {
            "Application": "[whisper.cpp](/fr/power-local-llm/whisper-cpp-review)",
            "Plateformes": "Nombreuses",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Moteur et ligne de commande sans application finie"
          }
        ],
        "note": "Aucun n’a été comparé à OpenASR par des tests."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Faut-il internet ?",
            "a": "Selon le projet, seulement pour les modèles et les mises à jour ; la transcription fonctionne hors ligne."
          },
          {
            "q": "Toute l’application est-elle libre ?",
            "a": "Non. Moteur, ligne de commande et serveur sont sous Apache-2.0 ; les applications de bureau sont fermées."
          },
          {
            "q": "Existe-t-il une application Linux ?",
            "a": "Pas encore. Linux utilise la ligne de commande et le serveur."
          },
          {
            "q": "Télécharge-t-il seul les modèles ?",
            "a": "Le projet dit demander d’abord, avec modèle, taille, hôte et licence."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "OpenASR convient aux utilisateurs Mac et Windows qui veulent fichiers, dictée et sous-titres dans une seule application locale. Choisissez une alternative si tout le logiciel doit être libre ou si vous voulez une application Linux."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site](https://openasr.org), [page confidentialité](https://openasr.org/privacy/) et [documentation de bureau](https://openasr.org/docs/desktop/), lus le 25 décembre 2026.",
          "[Dépôt GitHub](https://github.com/QuintinShaw/openasr) : README, FAQ et versions."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test de Vibe](/fr/power-local-llm/vibe-transcribe-review) — transcription libre de fichiers.",
          "[Test de Handy](/fr/power-local-llm/handy-review) — application de dictée locale.",
          "[Test de whisper.cpp](/fr/power-local-llm/whisper-cpp-review) — le moteur de nombreuses applications.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "title": "OpenASR: la app de escritorio no es código abierto",
    "seoTitle": "OpenASR: la app de escritorio no es código abierto",
    "intro": "OpenASR es una app de voz a texto para macOS y Windows que transcribe archivos, escribe lo que dictas y muestra subtítulos en directo en tu propio equipo. El motor, la línea de comandos y el servidor local se publican con Apache-2.0. Este análisis usa el [sitio oficial](https://openasr.org), su documentación y el repositorio de GitHub, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado OpenASR.",
    "metaDescription": "El motor de OpenASR es Apache-2.0, pero las apps de escritorio para Mac y Windows son de código cerrado. Transcribe en tu equipo y sin cuenta.",
    "twitterDescription": "OpenASR: voz a texto en local con motor abierto y app de escritorio de código cerrado.",
    "audience": "Quienes quieren transcripciones, dictado o subtítulos sin subir audio, y desarrolladores que buscan una API local de transcripción.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenASR análisis",
    "targetKeywords": [
      "openasr análisis",
      "openasr escritorio",
      "voz a texto local",
      "transcripción sin conexión",
      "descargar openasr",
      "openasr privacidad",
      "api de transcripción local"
    ],
    "current_models_mentioned": [
      "Qwen3-ASR",
      "Whisper",
      "Parakeet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows x64",
      "CPU",
      "NVIDIA GPU",
      "AMD GPU"
    ],
    "leadAnswerBlock": "**OpenASR convierte grabaciones y habla en texto en tu Mac o PC con Windows, sin cuenta y sin transcripción en la nube.** **Los desarrolladores pueden usar la línea de comandos y el servidor abiertos.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿OpenASR funciona en local?",
        "answer": "Sí. Según el proyecto, el audio se queda en el equipo salvo que actives Remote Compute hacia un servidor que tú hayas emparejado.",
        "bullets": [
          "Archivos, dictado y subtítulos en directo.",
          "Separación de hablantes y exportación de subtítulos.",
          "API local de transcripción compatible con OpenAI."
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
        "label": "Antes de instalar OpenASR",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es OpenASR?",
        "anchor": "what-is-openasr"
      },
      {
        "label": "Dónde conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones descritas en las fuentes",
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
            "text": "OpenASR es una app local de voz a texto sobre un motor de código abierto."
          },
          {
            "type": "plain-terms",
            "text": "Arrastra una grabación o mantén un atajo y habla; un modelo en tu equipo escribe el texto."
          }
        ],
        "items": [
          "Mantenimiento: escritorio 0.2.2 del 19 de diciembre de 2026, núcleo 0.2.7 del 24 de diciembre de 2026 y commits del 25 de diciembre de 2026; sin aviso de inactividad.",
          "Precio: gratis para empezar según el sitio, sin cuenta.",
          "Licencias: motor Apache-2.0, app de escritorio cerrada y modelos con sus propias condiciones.",
          "Estado: el proyecto se declara anterior a la v1; opciones, API y formato de modelos pueden cambiar.",
          "Editor: el código está en el usuario de GitHub QuintinShaw; el instalador de Windows lo firma Caelum Inc."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha instalado ni medido OpenASR. No repetimos cifras de precisión ni velocidad."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar OpenASR",
        "content": "**Conoce qué parte es abierta y qué puede salir de tu equipo.**",
        "items": [
          "Lo que no muestra la portada: la [documentación de escritorio](https://openasr.org/docs/desktop/) define las apps de Mac y Windows como capas cerradas sobre el núcleo abierto.",
          "Límites conocidos: no hay app de escritorio para Linux ni Windows en ARM; en Mac hace falta Apple Silicon y macOS 13.3 o posterior, y 14.2 para subtitular el audio del sistema.",
          "Cuidado: según la [página de privacidad](https://openasr.org/privacy/), el pulido o la traducción online opcionales envían el texto reconocido al proveedor que elijas.",
          "Alternativas: [Vibe](/es/power-local-llm/vibe-transcribe-review), [Handy](/es/power-local-llm/handy-review) o [whisper.cpp](/es/power-local-llm/whisper-cpp-review).",
          "Lo que añade esta página: licencia, red y plataformas juntas."
        ],
        "note": "Leído el 25 de diciembre de 2026; sin prueba propia."
      },
      "overview": {
        "id": "what-is-openasr",
        "title": "¿Qué es OpenASR?",
        "content": [
          "**OpenASR es una app de escritorio y una línea de comandos en Rust con servidor local que ejecutan modelos de voz descargados.** El catálogo incluye Qwen3-ASR, Whisper, Parakeet, SenseVoice, Moonshine y otros.",
          "Los modelos llegan en paquetes verificados; la [página de problemas](https://openasr.org/docs/troubleshooting/) cifra la primera descarga predeterminada en torno a 1 GB."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dónde conseguirlo",
        "content": [
          "**La app está en la página de descarga y la línea de comandos en GitHub.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[openasr.org](https://openasr.org)"
          },
          {
            "Opción": "App de escritorio",
            "Cómo conseguirlo": "[Página de descarga](https://openasr.org/download/): macOS (Apple Silicon), Windows x64"
          },
          {
            "Opción": "Línea de comandos",
            "Cómo conseguirlo": "Homebrew, script o [archivos de versiones](https://github.com/QuintinShaw/openasr/releases)"
          },
          {
            "Opción": "Servidor",
            "Cómo conseguirlo": "Imágenes Docker para CPU y NVIDIA CUDA"
          },
          {
            "Opción": "Precio",
            "Cómo conseguirlo": "Gratis para empezar, sin cuenta"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[QuintinShaw/openasr](https://github.com/QuintinShaw/openasr) (motor, no la app)"
          }
        ],
        "note": "En Mac, el dictado pide acceso al micrófono y a accesibilidad. No encontramos condiciones de uso ni aviso legal."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones descritas en las fuentes",
        "content": [
          "**Estas funciones proceden del sitio y la documentación; ninguna se ha probado.**"
        ],
        "items": [
          "**Archivos.** Sueltos o carpetas, con exportación a texto, SRT, VTT o JSON con tiempos.",
          "**Dictado.** Mantén un atajo y el texto aparece en la app que usas.",
          "**Subtítulos en directo.** Del micrófono o del sonido del equipo.",
          "**Hablantes.** Marca quién dijo qué; el proyecto lo valida sobre todo en archivos.",
          "**API.** Servidor local con endpoint de transcripción compatible con OpenAI."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**La [página de privacidad](https://openasr.org/privacy/) afirma que no hay telemetría, SDK de analítica ni cuenta.** La red se usa para descargar modelos, buscar actualizaciones, un token opcional de Hugging Face, el procesado de texto opcional y Remote Compute.",
          "Remote Compute viene desactivado y solo envía audio a un equipo emparejado con el servidor OpenASR."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del proyecto. PromptQuorum no ha inspeccionado el tráfico y el código de la app de escritorio no es consultable."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Quien transcribe entrevistas o clases** sin querer subir audio.",
          "**Quien dicta** en un Mac con Apple Silicon o un PC con Windows.",
          "**Desarrolladores** que quieren un endpoint local."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Precisión.** No hemos probado ningún modelo.",
          "**Estabilidad.** Una incidencia abierta informa de que el modelo grande Qwen3-ASR no pudo fijarse como predeterminado en una gráfica de 10 GB.",
          "**Alineación.** Alinear un guion existente no funciona en japonés ni coreano, según las [FAQ](https://github.com/QuintinShaw/openasr/blob/main/docs/FAQ.md)."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[Vibe](/es/power-local-llm/vibe-transcribe-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "App abierta, también para Linux"
          },
          {
            "App": "[Handy](/es/power-local-llm/handy-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Pequeña app abierta de dictado"
          },
          {
            "App": "[whisper.cpp](/es/power-local-llm/whisper-cpp-review)",
            "Plataformas": "Muchas",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Motor y línea de comandos sin app terminada"
          }
        ],
        "note": "Ninguno se ha probado frente a OpenASR."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Necesito internet?",
            "a": "Según el proyecto, solo para modelos y actualizaciones; transcribe sin conexión."
          },
          {
            "q": "¿Toda la app es de código abierto?",
            "a": "No. Motor, línea de comandos y servidor son Apache-2.0; las apps de escritorio son cerradas."
          },
          {
            "q": "¿Hay app para Linux?",
            "a": "Todavía no. En Linux se usan la línea de comandos y el servidor."
          },
          {
            "q": "¿Descarga modelos por su cuenta?",
            "a": "El proyecto dice que pregunta antes y muestra modelo, tamaño, origen y licencia."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "OpenASR encaja con usuarios de Mac y Windows que quieren archivos, dictado y subtítulos en una sola app local. Elige otra si toda la aplicación debe ser abierta o necesitas una app para Linux."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio](https://openasr.org), [página de privacidad](https://openasr.org/privacy/) y [documentación de escritorio](https://openasr.org/docs/desktop/), leídos el 25 de diciembre de 2026.",
          "[Repositorio de GitHub](https://github.com/QuintinShaw/openasr): README, FAQ y versiones."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Vibe](/es/power-local-llm/vibe-transcribe-review) — transcripción abierta de archivos.",
          "[Análisis de Handy](/es/power-local-llm/handy-review) — app de dictado local.",
          "[Análisis de whisper.cpp](/es/power-local-llm/whisper-cpp-review) — el motor de muchas apps.",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "title": "OpenASR: o app de desktop não é de código aberto",
    "seoTitle": "OpenASR: o app de desktop não é de código aberto",
    "intro": "O OpenASR é um app de voz para texto para macOS e Windows que transcreve arquivos, digita o que você dita e mostra legendas ao vivo no seu computador. O motor, a linha de comando e o servidor local saem sob Apache-2.0. Esta análise usa o [site oficial](https://openasr.org), a documentação e o repositório no GitHub, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o OpenASR.",
    "metaDescription": "O motor do OpenASR é Apache-2.0, mas os apps de desktop para Mac e Windows têm código fechado. A transcrição fica na sua máquina, sem conta.",
    "twitterDescription": "OpenASR: voz para texto local com motor aberto e app de desktop de código fechado.",
    "audience": "Quem quer transcrições, ditado ou legendas sem enviar áudio, e desenvolvedores que procuram uma API local de transcrição.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenASR análise",
    "targetKeywords": [
      "openasr análise",
      "openasr desktop",
      "voz para texto local",
      "transcrição offline",
      "baixar openasr",
      "openasr privacidade",
      "api de transcrição local"
    ],
    "current_models_mentioned": [
      "Qwen3-ASR",
      "Whisper",
      "Parakeet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows x64",
      "CPU",
      "NVIDIA GPU",
      "AMD GPU"
    ],
    "leadAnswerBlock": "**O OpenASR transforma gravações e fala em texto no seu Mac ou PC com Windows, sem conta e sem transcrição na nuvem.** **Desenvolvedores podem usar a linha de comando e o servidor abertos.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O OpenASR funciona localmente?",
        "answer": "Sim. Segundo o projeto, o áudio fica no aparelho, a menos que você ative o Remote Compute para um servidor que você mesmo pareou.",
        "bullets": [
          "Arquivos, ditado e legendas ao vivo.",
          "Separação de falantes e exportação de legendas.",
          "API local de transcrição compatível com OpenAI."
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
        "label": "Antes de instalar o OpenASR",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o OpenASR?",
        "anchor": "what-is-openasr"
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
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Para quem é",
        "anchor": "who-should-use"
      },
      {
        "label": "O que não conseguimos verificar",
        "anchor": "who-should-not-use"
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
        "label": "Leituras relacionadas",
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
            "text": "O OpenASR é um app local de voz para texto sobre um motor de código aberto."
          },
          {
            "type": "plain-terms",
            "text": "Arraste uma gravação ou segure um atalho e fale; um modelo no seu computador escreve o texto."
          }
        ],
        "items": [
          "Manutenção: desktop 0.2.2 de 19 de dezembro de 2026, núcleo 0.2.7 de 24 de dezembro de 2026 e commits em 25 de dezembro de 2026; sem alerta de projeto parado.",
          "Preço: grátis para começar, segundo o site, sem conta.",
          "Licenças: motor Apache-2.0, app de desktop fechado e modelos com termos próprios.",
          "Estágio: o projeto se declara anterior à v1; opções, API e formato dos modelos podem mudar.",
          "Publicação: o código está no usuário QuintinShaw do GitHub; o instalador do Windows é assinado pela Caelum Inc."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não instalou nem mediu o OpenASR. Não repetimos números de precisão ou velocidade."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o OpenASR",
        "content": "**Saiba qual parte é aberta e o que pode sair do seu computador.**",
        "items": [
          "O que a página inicial não mostra: a [documentação do desktop](https://openasr.org/docs/desktop/) chama os apps de Mac e Windows de camadas fechadas sobre o núcleo aberto.",
          "Limites conhecidos: sem app de desktop para Linux nem Windows em ARM; no Mac é preciso Apple Silicon e macOS 13.3 ou superior, e 14.2 para legendar o áudio do sistema.",
          "Atenção: segundo a [página de privacidade](https://openasr.org/privacy/), o refinamento ou a tradução online opcionais enviam o texto reconhecido ao provedor escolhido.",
          "Alternativas: [Vibe](/pt/power-local-llm/vibe-transcribe-review), [Handy](/pt/power-local-llm/handy-review) ou [whisper.cpp](/pt/power-local-llm/whisper-cpp-review).",
          "O que esta página acrescenta: licença, rede e plataformas juntas."
        ],
        "note": "Lido em 25 de dezembro de 2026; sem teste próprio."
      },
      "overview": {
        "id": "what-is-openasr",
        "title": "O que é o OpenASR?",
        "content": [
          "**O OpenASR é um app de desktop e uma linha de comando em Rust com servidor local que executam modelos de voz baixados.** O catálogo inclui Qwen3-ASR, Whisper, Parakeet, SenseVoice, Moonshine e outros.",
          "Os modelos vêm em pacotes verificados; a [página de solução de problemas](https://openasr.org/docs/troubleshooting/) estima o primeiro download padrão em cerca de 1 GB."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O app está na página de download e a linha de comando no GitHub.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Site",
            "Como obter": "[openasr.org](https://openasr.org)"
          },
          {
            "Opção": "App de desktop",
            "Como obter": "[Página de download](https://openasr.org/download/): macOS (Apple Silicon), Windows x64"
          },
          {
            "Opção": "Linha de comando",
            "Como obter": "Homebrew, script ou [pacotes das versões](https://github.com/QuintinShaw/openasr/releases)"
          },
          {
            "Opção": "Servidor",
            "Como obter": "Imagens Docker para CPU e NVIDIA CUDA"
          },
          {
            "Opção": "Preço",
            "Como obter": "Grátis para começar, sem conta"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[QuintinShaw/openasr](https://github.com/QuintinShaw/openasr) (motor, não o app)"
          }
        ],
        "note": "No Mac, o ditado pede acesso ao microfone e à acessibilidade. Não encontramos termos de uso nem identificação de empresa no site."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos descritos pelas fontes",
        "content": [
          "**Estes recursos vêm do site e da documentação; nenhum foi testado.**"
        ],
        "items": [
          "**Arquivos.** Um ou uma pasta, com exportação para texto, SRT, VTT ou JSON com tempos.",
          "**Ditado.** Segure um atalho e o texto entra no app em uso.",
          "**Legendas ao vivo.** Do microfone ou do som do computador.",
          "**Falantes.** Indica quem disse o quê; o projeto valida isso sobretudo em arquivos.",
          "**API.** Servidor local com endpoint de transcrição compatível com OpenAI."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**A [página de privacidade](https://openasr.org/privacy/) afirma que não há telemetria, SDK de análise nem conta.** A rede é usada para baixar modelos, checar atualizações, um token opcional do Hugging Face, processamento opcional de texto e o Remote Compute.",
          "O Remote Compute vem desligado e só envia áudio a um aparelho pareado com o servidor OpenASR."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do projeto. A PromptQuorum não inspecionou o tráfego, e o código do app de desktop não pode ser lido."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Quem transcreve entrevistas ou aulas** sem querer enviar áudio.",
          "**Quem dita** em um Mac com Apple Silicon ou PC com Windows.",
          "**Desenvolvedores** que querem um endpoint local."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Precisão.** Não testamos nenhum modelo.",
          "**Estabilidade.** Um chamado aberto relata que o modelo grande Qwen3-ASR não pôde virar padrão numa placa de 10 GB.",
          "**Alinhamento.** Alinhar um roteiro existente não funciona em japonês nem coreano, segundo o [FAQ](https://github.com/QuintinShaw/openasr/blob/main/docs/FAQ.md)."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[Vibe](/pt/power-local-llm/vibe-transcribe-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "App aberto, também para Linux"
          },
          {
            "App": "[Handy](/pt/power-local-llm/handy-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "App aberto e pequeno de ditado"
          },
          {
            "App": "[whisper.cpp](/pt/power-local-llm/whisper-cpp-review)",
            "Plataformas": "Várias",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Motor e linha de comando sem app pronto"
          }
        ],
        "note": "Nenhum foi testado contra o OpenASR."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Preciso de internet?",
            "a": "Segundo o projeto, só para modelos e atualizações; a transcrição funciona offline."
          },
          {
            "q": "O app inteiro é de código aberto?",
            "a": "Não. Motor, linha de comando e servidor são Apache-2.0; os apps de desktop são fechados."
          },
          {
            "q": "Existe app para Linux?",
            "a": "Ainda não. No Linux, usam-se a linha de comando e o servidor."
          },
          {
            "q": "Ele baixa modelos sozinho?",
            "a": "O projeto diz que pergunta antes e mostra modelo, tamanho, origem e licença."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O OpenASR serve a usuários de Mac e Windows que querem arquivos, ditado e legendas em um só app local. Escolha outro se o aplicativo inteiro precisa ser aberto ou se você quer um app para Linux."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site](https://openasr.org), [página de privacidade](https://openasr.org/privacy/) e [documentação do desktop](https://openasr.org/docs/desktop/), lidos em 25 de dezembro de 2026.",
          "[Repositório no GitHub](https://github.com/QuintinShaw/openasr): README, FAQ e versões."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Vibe](/pt/power-local-llm/vibe-transcribe-review) — transcrição aberta de arquivos.",
          "[Análise do Handy](/pt/power-local-llm/handy-review) — app de ditado local.",
          "[Análise do whisper.cpp](/pt/power-local-llm/whisper-cpp-review) — o motor de muitos apps.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "title": "OpenASRレビュー：デスクトップ版は非公開コード",
    "seoTitle": "OpenASRレビュー：デスクトップ版は非公開コード",
    "intro": "OpenASRは、ファイルの文字起こし、音声入力、リアルタイム字幕を手元のPCで行うmacOS・Windows向けの音声認識アプリです。エンジン、コマンドライン、ローカルサーバーはApache-2.0で公開されています。本記事は[公式サイト](https://openasr.org)、ドキュメント、GitHubリポジトリを2026年12月25日に読んでまとめたもので、PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "OpenASRのエンジンはApache-2.0ですが、MacとWindowsのデスクトップアプリはソース非公開です。アカウント不要で、文字起こしは手元のマシンで行われます。",
    "twitterDescription": "OpenASR：エンジンは公開、デスクトップアプリは非公開のローカル音声認識。",
    "audience": "音声を送らずに文字起こしや音声入力、字幕を使いたい方と、ローカルの文字起こしAPIを求める開発者。",
    "readTime": "6分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenASR レビュー",
    "targetKeywords": [
      "openasr レビュー",
      "openasr デスクトップ",
      "ローカル 音声認識",
      "オフライン 文字起こし",
      "openasr ダウンロード",
      "openasr プライバシー",
      "文字起こし api ローカル"
    ],
    "current_models_mentioned": [
      "Qwen3-ASR",
      "Whisper",
      "Parakeet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows x64",
      "CPU",
      "NVIDIA GPU",
      "AMD GPU"
    ],
    "leadAnswerBlock": "**OpenASRは、録音や発話をMacやWindows PC上でテキストにします。アカウントもクラウド文字起こしもありません。** **開発者は公開されているコマンドラインとサーバーも使えます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "OpenASRはローカルで動きますか？",
        "answer": "はい。開発元によると、自分でペアリングしたサーバーに送るRemote Computeを有効にしない限り、音声は端末内にとどまります。",
        "bullets": [
          "ファイル、音声入力、リアルタイム字幕。",
          "話者分離と字幕書き出し。",
          "OpenAI互換のローカル文字起こしAPI。"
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
        "label": "OpenASRをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "OpenASRとは",
        "anchor": "what-is-openasr"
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
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "確認できなかったこと",
        "anchor": "who-should-not-use"
      },
      {
        "label": "競合と代替候補",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "まとめ",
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
            "text": "OpenASRは、公開エンジンを土台にしたローカルの音声認識アプリです。"
          },
          {
            "type": "plain-terms",
            "text": "録音を読み込むか、ショートカットを押して話すと、手元のモデルが文章にします。"
          }
        ],
        "items": [
          "更新状況：デスクトップ版0.2.2は2026年12月19日、コア0.2.7は2026年12月24日、コミットは2026年12月25日で、放置の警告はありません。",
          "価格：サイトによると無料で始められ、アカウントは不要です。",
          "ライセンス：エンジンはApache-2.0、デスクトップアプリは非公開、モデルは個別条件です。",
          "段階：v1前とされ、オプション、API、モデル形式は変わる可能性があります。",
          "公開者：コードはGitHubユーザーQuintinShawの管理で、Windows版インストーラーはCaelum Inc.の署名です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはOpenASRをインストールも計測もしていません。精度や速度の数値は扱いません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "OpenASRをインストールする前に",
        "content": "**どこが公開コードで、何が端末の外に出るのかを確認してください。**",
        "items": [
          "トップページでは分かりにくい点：[デスクトップの説明](https://openasr.org/docs/desktop/)は、Mac版とWindows版を公開コアの上の非公開アプリとしています。",
          "制限：Linux版デスクトップアプリとARM版Windowsは未対応で、MacはApple SiliconとmacOS 13.3以降、システム音声の字幕は14.2以降が必要です。",
          "注意：[プライバシーページ](https://openasr.org/privacy/)によると、任意のオンライン文章整形や翻訳は、認識した文字を選んだ事業者に送ります。",
          "代替候補：[Vibe](/ja/power-local-llm/vibe-transcribe-review)、[Handy](/ja/power-local-llm/handy-review)、[whisper.cpp](/ja/power-local-llm/whisper-cpp-review)。",
          "本ページの内容：ライセンス、通信、対応環境の要点。"
        ],
        "note": "2026年12月25日に確認。実機テストはしていません。"
      },
      "overview": {
        "id": "what-is-openasr",
        "title": "OpenASRとは",
        "content": [
          "**OpenASRは、ダウンロードした音声モデルを動かすデスクトップアプリと、ローカルサーバー付きのRust製コマンドラインです。** モデル一覧にはQwen3-ASR、Whisper、Parakeet、SenseVoice、Moonshineなどがあります。",
          "モデルは検証済みパッケージで取得します。[トラブル対応](https://openasr.org/docs/troubleshooting/)では、初回の標準ダウンロードは約1 GBです。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**アプリはダウンロードページから、コマンドライン版はGitHubから入手します。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "入手方法": "[openasr.org](https://openasr.org)"
          },
          {
            "項目": "デスクトップアプリ",
            "入手方法": "[ダウンロード](https://openasr.org/download/)：macOS（Apple Silicon）、Windows x64"
          },
          {
            "項目": "コマンドライン",
            "入手方法": "Homebrew、インストールスクリプト、[リリース](https://github.com/QuintinShaw/openasr/releases)"
          },
          {
            "項目": "サーバー",
            "入手方法": "CPU用とNVIDIA CUDA用のDockerイメージ"
          },
          {
            "項目": "価格",
            "入手方法": "無料で開始、アカウント不要"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[QuintinShaw/openasr](https://github.com/QuintinShaw/openasr)（エンジン。アプリは含まれません）"
          }
        ],
        "note": "Macの音声入力にはマイクとアクセシビリティの許可が必要です。利用規約や事業者表記は見つかりませんでした。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源に記載された機能",
        "content": [
          "**以下はサイトとドキュメントの記載で、動作確認はしていません。**"
        ],
        "items": [
          "**ファイル。** 単体やフォルダを読み込み、テキスト、SRT、VTT、時刻付きJSONで出力します。",
          "**音声入力。** ショートカットを押して話すと、使用中のアプリに入力します。",
          "**リアルタイム字幕。** マイクやPCの再生音から表示します。",
          "**話者。** 発言者を区別します。開発元は主にファイル文字起こしで検証しています。",
          "**API。** OpenAI互換の文字起こしエンドポイントを持つローカルサーバー。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**[プライバシーページ](https://openasr.org/privacy/)は、テレメトリ、解析SDK、アカウントはないとしています。** 通信はモデル取得、更新確認、任意のHugging Faceトークン、任意の文章処理、Remote Computeに使われます。",
          "Remote Computeは初期状態でオフで、ペアリングしたOpenASRサーバーの端末にだけ音声を送ります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これはプロジェクト側の説明です。PromptQuorumは通信を調査しておらず、デスクトップアプリのコードは確認できません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**取材や講義を文字起こしする方**で、音声を送りたくない方。",
          "**音声入力をする方**で、Apple Silicon MacかWindows PCを使う方。",
          "**開発者**で、自作ツール用のローカル接続先が欲しい方。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかったこと",
        "items": [
          "**精度。** どのモデルもテストしていません。",
          "**安定性。** 10 GBのGPUで大型のQwen3-ASRを既定に設定できないという未解決の報告があります。",
          "**台本合わせ。** [FAQ](https://github.com/QuintinShaw/openasr/blob/main/docs/FAQ.md)によると、既存の原稿を音声に合わせる機能は日本語と韓国語に対応していません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替候補",
        "columns": [
          "アプリ",
          "対応環境",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Vibe](/ja/power-local-llm/vibe-transcribe-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格・ライセンス": "無料 / MIT",
            "主な違い": "Linuxにも対応する公開アプリ"
          },
          {
            "アプリ": "[Handy](/ja/power-local-llm/handy-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格・ライセンス": "無料 / MIT",
            "主な違い": "小型の公開音声入力アプリ"
          },
          {
            "アプリ": "[whisper.cpp](/ja/power-local-llm/whisper-cpp-review)",
            "対応環境": "多数",
            "価格・ライセンス": "無料 / MIT",
            "主な違い": "完成アプリではないエンジンとCLI"
          }
        ],
        "note": "いずれもOpenASRとの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "インターネットは必要ですか？",
            "a": "開発元によると、モデルと更新の取得だけで、文字起こしはオフラインです。"
          },
          {
            "q": "アプリ全体がオープンソースですか？",
            "a": "いいえ。エンジン、CLI、サーバーはApache-2.0で、デスクトップアプリは非公開です。"
          },
          {
            "q": "Linux版アプリはありますか？",
            "a": "まだありません。LinuxではコマンドラインとServerを使います。"
          },
          {
            "q": "モデルは勝手にダウンロードされますか？",
            "a": "開発元は、事前に確認し、モデル、容量、取得元、ライセンスを表示するとしています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "OpenASRは、ファイル文字起こし、音声入力、字幕を1つのローカルアプリで使いたいMac・Windows利用者に向きます。アプリ全体の公開コードやLinux版が必要な場合は、別の選択肢を検討してください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[公式サイト](https://openasr.org)、[プライバシー](https://openasr.org/privacy/)、[デスクトップ説明](https://openasr.org/docs/desktop/)（2026年12月25日確認）。",
          "[GitHubリポジトリ](https://github.com/QuintinShaw/openasr)のREADME、FAQ、リリース。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Vibeレビュー](/ja/power-local-llm/vibe-transcribe-review) — 公開コードのファイル文字起こし。",
          "[Handyレビュー](/ja/power-local-llm/handy-review) — ローカル音声入力アプリ。",
          "[whisper.cppレビュー](/ja/power-local-llm/whisper-cpp-review) — 多くのアプリが使うエンジン。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。"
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
    "title": "OpenASR 评测：本地转写，桌面应用却并不开源",
    "seoTitle": "OpenASR 评测：本地转写，桌面应用却并不开源",
    "intro": "OpenASR 是一款 macOS 和 Windows 语音转文字应用，在本机转写文件、听写输入并显示实时字幕。引擎、命令行和本地服务器以 Apache-2.0 发布。本文依据[官网](https://openasr.org)、文档和 GitHub 仓库（2026年12月25日查阅）；PromptQuorum 未安装或测试过 OpenASR。",
    "metaDescription": "OpenASR 的引擎采用 Apache-2.0，但 Mac 和 Windows 桌面应用是闭源的。无需账号，转写在你自己的电脑上完成。下载前请先了解这一点。",
    "twitterDescription": "OpenASR：引擎开源、桌面应用闭源的本地语音识别。",
    "audience": "不想上传音频又需要转写、听写或字幕的用户，以及需要本地转写 API 的开发者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenASR 评测",
    "targetKeywords": [
      "openasr 评测",
      "openasr 桌面版",
      "本地语音识别",
      "离线转写软件",
      "openasr 下载",
      "openasr 隐私",
      "本地转写 api"
    ],
    "current_models_mentioned": [
      "Qwen3-ASR",
      "Whisper",
      "Parakeet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows x64",
      "CPU",
      "NVIDIA GPU",
      "AMD GPU"
    ],
    "leadAnswerBlock": "**OpenASR 在你的 Mac 或 Windows 电脑上把录音和语音变成文字，不需要账号，也没有云端转写。** **开发者也可以使用开源的命令行和服务器。**",
    "quickAnswerTop": {
      "zh": {
        "question": "OpenASR 是在本地运行吗？",
        "answer": "是。项目方称，除非你启用 Remote Compute（发送到你自己配对的服务器），音频会留在设备上。",
        "bullets": [
          "文件转写、听写和实时字幕。",
          "说话人区分与字幕导出。",
          "兼容 OpenAI 的本地转写 API。"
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
        "label": "安装 OpenASR 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "OpenASR 是什么？",
        "anchor": "what-is-openasr"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "资料中说明的功能",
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
        "label": "资料来源",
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
            "text": "OpenASR 是建立在开源引擎之上的本地语音转文字应用。"
          },
          {
            "type": "plain-terms",
            "text": "拖入录音，或按住快捷键说话，由本机模型写出文字。"
          }
        ],
        "items": [
          "维护情况：桌面版 0.2.2 发布于2026年12月19日，核心 0.2.7 发布于2026年12月24日，2026年12月25日仍有提交，无停更警告。",
          "价格：官网称可免费开始使用，无需账号。",
          "许可：引擎为 Apache-2.0，桌面应用闭源，各模型另有条款。",
          "阶段：项目自称尚未到 v1，参数、API 和模型包格式可能变化。",
          "发布方：代码由 GitHub 用户 QuintinShaw 管理，Windows 安装程序由 Caelum Inc. 签名。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未安装或测量 OpenASR，本文不转述准确率或速度数据。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 OpenASR 之前",
        "content": "**弄清哪部分开源，以及哪些内容可能离开你的电脑。**",
        "items": [
          "首页没写明的一点：[桌面版文档](https://openasr.org/docs/desktop/)称 Mac 和 Windows 应用是套在开源核心外的闭源程序。",
          "已知限制：没有 Linux 桌面版，不支持 ARM 版 Windows；Mac 需 Apple 芯片和 macOS 13.3 以上，系统声音字幕需 14.2 以上。",
          "注意：据[隐私页面](https://openasr.org/privacy/)，可选的在线润色或翻译会把识别出的文字发送给你选择的服务商。",
          "替代方案：[Vibe](/zh/power-local-llm/vibe-transcribe-review)、[Handy](/zh/power-local-llm/handy-review)、[whisper.cpp](/zh/power-local-llm/whisper-cpp-review)。",
          "本页补充：许可、网络访问和平台要求。"
        ],
        "note": "2026年12月25日查阅，未做实测。"
      },
      "overview": {
        "id": "what-is-openasr",
        "title": "OpenASR 是什么？",
        "content": [
          "**OpenASR 包括桌面应用和带本地服务器的 Rust 命令行，运行下载到本机的语音模型。** 模型目录含 Qwen3-ASR、Whisper、Parakeet、SenseVoice、Moonshine 等。",
          "模型以经过校验的包下载；[故障排查页](https://openasr.org/docs/troubleshooting/)称默认模型首次下载约 1 GB。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**桌面应用在下载页面获取，命令行版本在 GitHub。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "官网",
            "获取方式": "[openasr.org](https://openasr.org)"
          },
          {
            "项目": "桌面应用",
            "获取方式": "[下载页面](https://openasr.org/download/)：macOS（Apple 芯片）、Windows x64"
          },
          {
            "项目": "命令行",
            "获取方式": "Homebrew、安装脚本或[发布包](https://github.com/QuintinShaw/openasr/releases)"
          },
          {
            "项目": "服务器",
            "获取方式": "CPU 和 NVIDIA CUDA 的 Docker 镜像"
          },
          {
            "项目": "价格",
            "获取方式": "免费开始，无需账号"
          },
          {
            "项目": "源代码",
            "获取方式": "[QuintinShaw/openasr](https://github.com/QuintinShaw/openasr)（引擎，不含桌面应用）"
          }
        ],
        "note": "在 Mac 上，听写需要麦克风和辅助功能权限。官网未找到使用条款或公司信息页。"
      },
      "features": {
        "id": "key-features",
        "title": "资料中说明的功能",
        "content": [
          "**以下功能来自官网和文档，均未经测试。**"
        ],
        "items": [
          "**文件。** 单个文件或整个文件夹，可导出文本、SRT、VTT 或带时间戳的 JSON。",
          "**听写。** 按住快捷键说话，文字输入到当前应用。",
          "**实时字幕。** 来自麦克风或电脑播放的声音。",
          "**说话人。** 标注谁说了什么；项目方主要在文件转写上做过验证。",
          "**API。** 本地服务器提供兼容 OpenAI 的转写接口。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**[隐私页面](https://openasr.org/privacy/)称没有遥测、分析 SDK 和账号。** 联网用于下载模型、检查更新、可选的 Hugging Face 令牌、可选的文字处理和 Remote Compute。",
          "Remote Compute 默认关闭，只把音频发送到已配对、运行 OpenASR 服务器的设备。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为项目方说明。PromptQuorum 未检查网络流量，桌面应用的代码外界无法查看。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**需要转写访谈或课程**又不想上传音频的人。",
          "**用听写写作**、使用 Apple 芯片 Mac 或 Windows 电脑的人。",
          "**开发者**，需要给自己的工具提供本地接口。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法核实的内容",
        "items": [
          "**准确率。** 我们未测试任何模型。",
          "**稳定性。** 有未解决的反馈称在 10 GB 显卡上无法把大号 Qwen3-ASR 设为默认模型。",
          "**文稿对齐。** 据 [FAQ](https://github.com/QuintinShaw/openasr/blob/main/docs/FAQ.md)，把现有文稿对齐到音频不支持日语和韩语。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Vibe](/zh/power-local-llm/vibe-transcribe-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "开源桌面应用，支持 Linux"
          },
          {
            "应用": "[Handy](/zh/power-local-llm/handy-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "小巧的开源听写应用"
          },
          {
            "应用": "[whisper.cpp](/zh/power-local-llm/whisper-cpp-review)",
            "平台": "多平台",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "引擎和命令行，没有成品应用"
          }
        ],
        "note": "以上产品均未与 OpenASR 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "需要联网吗？",
            "a": "项目方称只有下载模型和更新时需要，转写可离线进行。"
          },
          {
            "q": "整个应用都开源吗？",
            "a": "不是。引擎、命令行和服务器为 Apache-2.0，桌面应用闭源。"
          },
          {
            "q": "有 Linux 应用吗？",
            "a": "暂时没有。Linux 上可用命令行和服务器。"
          },
          {
            "q": "会自动下载模型吗？",
            "a": "项目方称会先询问，并显示模型、大小、来源和许可。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "OpenASR 适合想在一个本地应用里完成文件转写、听写和字幕的 Mac 与 Windows 用户。如果要求整个应用开源，或需要 Linux 桌面版，请选择其他方案。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[官网](https://openasr.org)、[隐私页面](https://openasr.org/privacy/)与[桌面版文档](https://openasr.org/docs/desktop/)，2026年12月25日查阅。",
          "[GitHub 仓库](https://github.com/QuintinShaw/openasr)：README、FAQ 与发布版本。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Vibe 评测](/zh/power-local-llm/vibe-transcribe-review) — 开源文件转写。",
          "[Handy 评测](/zh/power-local-llm/handy-review) — 本地听写应用。",
          "[whisper.cpp 评测](/zh/power-local-llm/whisper-cpp-review) — 众多应用使用的引擎。",
          "[本地 AI 软件目录](/zh/directory) — 完整的本地 AI 工具目录。"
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
    "title": "مراجعة OpenASR: تطبيق سطح المكتب نفسه مغلق المصدر",
    "seoTitle": "مراجعة OpenASR: تطبيق سطح المكتب نفسه مغلق المصدر",
    "intro": "OpenASR تطبيق لتحويل الكلام إلى نص على macOS وWindows يفرّغ الملفات ويكتب ما تمليه ويعرض ترجمة حية على حاسوبك. المحرك وسطر الأوامر والخادم المحلي منشورة برخصة Apache-2.0. تستند هذه المراجعة إلى [الموقع الرسمي](https://openasr.org) والتوثيق ومستودع GitHub كما قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum التطبيق ولم تختبره.",
    "metaDescription": "محرك OpenASR برخصة Apache-2.0، لكن تطبيقي Mac وWindows مغلقا المصدر. يجري التفريغ على جهازك دون حساب ودون رفع الصوت.",
    "twitterDescription": "OpenASR: تعرف محلي على الكلام بمحرك مفتوح وتطبيق مغلق المصدر.",
    "audience": "من يريد تفريغًا أو إملاءً أو ترجمة حية دون رفع الصوت، والمطورون الباحثون عن واجهة تفريغ محلية.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة OpenASR",
    "targetKeywords": [
      "مراجعة openasr",
      "تطبيق openasr",
      "تحويل الكلام إلى نص محليًا",
      "تفريغ صوتي دون إنترنت",
      "تنزيل openasr",
      "خصوصية openasr",
      "واجهة تفريغ محلية"
    ],
    "current_models_mentioned": [
      "Qwen3-ASR",
      "Whisper",
      "Parakeet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows x64",
      "CPU",
      "NVIDIA GPU",
      "AMD GPU"
    ],
    "leadAnswerBlock": "**يحوّل OpenASR التسجيلات والكلام إلى نص على حاسوب Mac أو Windows دون حساب ودون تفريغ سحابي.** **ويمكن للمطورين استخدام سطر الأوامر والخادم المفتوحين.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل OpenASR محليًا؟",
        "answer": "نعم. بحسب المشروع يبقى الصوت على الجهاز ما لم تفعّل Remote Compute إلى خادم أقرنته بنفسك.",
        "bullets": [
          "ملفات وإملاء وترجمة حية.",
          "فصل المتحدثين وتصدير ملفات الترجمة.",
          "واجهة تفريغ محلية متوافقة مع OpenAI."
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
        "label": "قبل تثبيت OpenASR",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو OpenASR؟",
        "anchor": "what-is-openasr"
      },
      {
        "label": "طرق الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات كما تصفها المصادر",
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
            "text": "OpenASR تطبيق محلي لتحويل الكلام إلى نص فوق محرك مفتوح المصدر."
          },
          {
            "type": "plain-terms",
            "text": "أسقط تسجيلًا أو اضغط اختصارًا وتحدث، فيكتب نموذج على حاسوبك النص."
          }
        ],
        "items": [
          "الصيانة: سطح المكتب 0.2.2 بتاريخ 19 ديسمبر 2026 والنواة 0.2.7 بتاريخ 24 ديسمبر 2026 وتعديلات في 25 ديسمبر 2026، فلا تحذير من توقف المشروع.",
          "السعر: مجاني للبدء بحسب الموقع ودون حساب.",
          "التراخيص: المحرك Apache-2.0 والتطبيق مغلق ولكل نموذج شروطه.",
          "المرحلة: يصف المشروع نفسه بأنه قبل الإصدار 1، وقد تتغير الخيارات والواجهة وصيغة النماذج.",
          "الناشر: الشيفرة لدى مستخدم GitHub المسمى QuintinShaw، ومثبّت Windows موقّع من Caelum Inc."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تثبّت PromptQuorum تطبيق OpenASR ولم تقس أداءه، ولا تنقل أرقام الدقة أو السرعة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت OpenASR",
        "content": "**اعرف أي جزء مفتوح وما الذي قد يغادر حاسوبك.**",
        "items": [
          "ما لا تظهره الصفحة الرئيسية: يصف [توثيق سطح المكتب](https://openasr.org/docs/desktop/) تطبيقي Mac وWindows بأنهما غلاف مغلق فوق النواة المفتوحة.",
          "قيود معروفة: لا تطبيق Linux ولا دعم Windows على ARM، ويحتاج Mac إلى Apple Silicon وmacOS 13.3 أو أحدث، و14.2 لترجمة صوت النظام.",
          "انتبه: بحسب [صفحة الخصوصية](https://openasr.org/privacy/) ترسل معالجة النص أو الترجمة الاختيارية عبر الإنترنت النص المتعرّف عليه إلى المزوّد الذي تختاره.",
          "البدائل: [Vibe](/ar/power-local-llm/vibe-transcribe-review) أو [Handy](/ar/power-local-llm/handy-review) أو [whisper.cpp](/ar/power-local-llm/whisper-cpp-review).",
          "ما تضيفه هذه الصفحة: الترخيص والشبكة والمنصات في مكان واحد."
        ],
        "note": "قُرئ في 25 ديسمبر 2026 دون اختبار عملي."
      },
      "overview": {
        "id": "what-is-openasr",
        "title": "ما هو OpenASR؟",
        "content": [
          "**OpenASR تطبيق سطح مكتب وسطر أوامر بلغة Rust مع خادم محلي يشغّلان نماذج صوتية منزّلة.** يضم الفهرس Qwen3-ASR وWhisper وParakeet وSenseVoice وMoonshine وغيرها.",
          "تصل النماذج في حزم متحقق منها، وتقدّر [صفحة حل المشكلات](https://openasr.org/docs/troubleshooting/) التنزيل الأول الافتراضي بنحو 1 GB."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طرق الحصول عليه",
        "content": [
          "**التطبيق من صفحة التنزيل وسطر الأوامر من GitHub.**"
        ],
        "columns": [
          "الخيار",
          "كيفية الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "الموقع",
            "كيفية الحصول عليه": "[openasr.org](https://openasr.org)"
          },
          {
            "الخيار": "تطبيق سطح المكتب",
            "كيفية الحصول عليه": "[صفحة التنزيل](https://openasr.org/download/): macOS بمعالج Apple Silicon وWindows x64"
          },
          {
            "الخيار": "سطر الأوامر",
            "كيفية الحصول عليه": "Homebrew أو سكربت أو [أرشيفات الإصدارات](https://github.com/QuintinShaw/openasr/releases)"
          },
          {
            "الخيار": "الخادم",
            "كيفية الحصول عليه": "صور Docker للمعالج وNVIDIA CUDA"
          },
          {
            "الخيار": "السعر",
            "كيفية الحصول عليه": "مجاني للبدء دون حساب"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيفية الحصول عليه": "[QuintinShaw/openasr](https://github.com/QuintinShaw/openasr) (المحرك لا التطبيق)"
          }
        ],
        "note": "على Mac يطلب الإملاء إذن الميكروفون وتسهيلات الاستخدام. لم نجد شروط استخدام ولا بيانات شركة في الموقع."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات كما تصفها المصادر",
        "content": [
          "**هذه الميزات من الموقع والتوثيق ولم تُختبر.**"
        ],
        "items": [
          "**الملفات.** ملف أو مجلد مع التصدير نصًا أو SRT أو VTT أو JSON بطوابع زمنية.",
          "**الإملاء.** اضغط اختصارًا فيظهر النص في التطبيق المستخدم.",
          "**الترجمة الحية.** من الميكروفون أو صوت الحاسوب.",
          "**المتحدثون.** يبين من قال ماذا، وقد تحقق المشروع من ذلك في الملفات أساسًا.",
          "**الواجهة.** خادم محلي بنقطة تفريغ متوافقة مع OpenAI."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تذكر [صفحة الخصوصية](https://openasr.org/privacy/) أنه لا قياس عن بُعد ولا أدوات تحليل ولا حساب.** تُستخدم الشبكة لتنزيل النماذج وفحص التحديثات ورمز Hugging Face الاختياري ومعالجة النص الاختيارية وRemote Compute.",
          "Remote Compute معطّل افتراضيًا ولا يرسل الصوت إلا إلى جهاز مقترن يشغّل خادم OpenASR."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المشروع. لم تفحص PromptQuorum حركة الشبكة، وشيفرة تطبيق سطح المكتب غير متاحة للاطلاع."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**من يفرّغ المقابلات أو المحاضرات** دون رفع الصوت.",
          "**من يملي كتاباته** على Mac بمعالج Apple Silicon أو حاسوب Windows.",
          "**المطورون** الراغبون في نقطة اتصال محلية."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**الدقة.** لم نختبر أي نموذج.",
          "**الاستقرار.** بلاغ مفتوح يذكر تعذر تعيين نموذج Qwen3-ASR الكبير افتراضيًا على بطاقة 10 GB.",
          "**محاذاة النص.** بحسب [الأسئلة الشائعة](https://github.com/QuintinShaw/openasr/blob/main/docs/FAQ.md) لا تعمل محاذاة نص موجود مع الصوت باليابانية ولا الكورية."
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
            "التطبيق": "[Vibe](/ar/power-local-llm/vibe-transcribe-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "تطبيق مفتوح يشمل Linux"
          },
          {
            "التطبيق": "[Handy](/ar/power-local-llm/handy-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "تطبيق إملاء صغير مفتوح"
          },
          {
            "التطبيق": "[whisper.cpp](/ar/power-local-llm/whisper-cpp-review)",
            "المنصات": "منصات كثيرة",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "محرك وسطر أوامر دون تطبيق جاهز"
          }
        ],
        "note": "لم يُختبر أي منها مقابل OpenASR."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل أحتاج إلى الإنترنت؟",
            "a": "بحسب المشروع لتنزيل النماذج والتحديثات فقط، ويعمل التفريغ دون اتصال."
          },
          {
            "q": "هل التطبيق كله مفتوح المصدر؟",
            "a": "لا. المحرك وسطر الأوامر والخادم برخصة Apache-2.0 والتطبيقان مغلقان."
          },
          {
            "q": "هل يوجد تطبيق لـ Linux؟",
            "a": "ليس بعد. يستخدم Linux سطر الأوامر والخادم."
          },
          {
            "q": "هل ينزّل النماذج من تلقاء نفسه؟",
            "a": "يقول المشروع إنه يسأل أولًا ويعرض النموذج والحجم والمصدر والترخيص."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب OpenASR مستخدمي Mac وWindows الراغبين في الملفات والإملاء والترجمة في تطبيق محلي واحد. اختر بديلًا إن وجب أن يكون التطبيق كله مفتوحًا أو احتجت تطبيق Linux."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[الموقع](https://openasr.org) و[صفحة الخصوصية](https://openasr.org/privacy/) و[توثيق سطح المكتب](https://openasr.org/docs/desktop/)، قُرئت في 25 ديسمبر 2026.",
          "[مستودع GitHub](https://github.com/QuintinShaw/openasr): README والأسئلة الشائعة والإصدارات."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Vibe](/ar/power-local-llm/vibe-transcribe-review) — تفريغ ملفات مفتوح المصدر.",
          "[مراجعة Handy](/ar/power-local-llm/handy-review) — تطبيق إملاء محلي.",
          "[مراجعة whisper.cpp](/ar/power-local-llm/whisper-cpp-review) — محرك تعتمد عليه تطبيقات كثيرة.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "OpenASR 리뷰: 데스크톱 앱은 비공개 소스",
    "seoTitle": "OpenASR 리뷰: 데스크톱 앱은 비공개 소스",
    "intro": "OpenASR는 파일 받아쓰기, 음성 입력, 실시간 자막을 본인 컴퓨터에서 처리하는 macOS·Windows용 음성 인식 앱입니다. 엔진, 명령줄, 로컬 서버는 Apache-2.0으로 공개됩니다. 이 리뷰는 2026년 12월 25일에 읽은 [공식 사이트](https://openasr.org), 문서, GitHub 저장소를 바탕으로 하며 PromptQuorum은 설치하거나 시험하지 않았습니다.",
    "metaDescription": "OpenASR의 엔진은 Apache-2.0이지만 Mac과 Windows 데스크톱 앱은 비공개 소스입니다. 계정 없이 사용자의 컴퓨터에서 음성을 글로 바꿉니다.",
    "twitterDescription": "OpenASR: 엔진은 공개, 데스크톱 앱은 비공개인 로컬 음성 인식.",
    "audience": "음성을 올리지 않고 받아쓰기, 음성 입력, 자막을 쓰려는 사용자와 로컬 받아쓰기 API가 필요한 개발자.",
    "readTime": "6분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenASR 리뷰",
    "targetKeywords": [
      "openasr 리뷰",
      "openasr 데스크톱",
      "로컬 음성 인식",
      "오프라인 받아쓰기 앱",
      "openasr 다운로드",
      "openasr 개인정보",
      "로컬 받아쓰기 api"
    ],
    "current_models_mentioned": [
      "Qwen3-ASR",
      "Whisper",
      "Parakeet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows x64",
      "CPU",
      "NVIDIA GPU",
      "AMD GPU"
    ],
    "leadAnswerBlock": "**OpenASR는 녹음과 음성을 Mac이나 Windows PC에서 글로 바꾸며 계정도 클라우드 받아쓰기도 없습니다.** **개발자는 공개된 명령줄과 서버를 쓸 수 있습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "OpenASR는 로컬에서 실행됩니까?",
        "answer": "예. 프로젝트에 따르면 직접 페어링한 서버로 보내는 Remote Compute를 켜지 않는 한 음성은 기기에 남습니다.",
        "bullets": [
          "파일, 음성 입력, 실시간 자막.",
          "화자 구분과 자막 내보내기.",
          "OpenAI 호환 로컬 받아쓰기 API."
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
        "label": "OpenASR 설치 전에 확인할 점",
        "anchor": "before-you-install"
      },
      {
        "label": "OpenASR란 무엇입니까?",
        "anchor": "what-is-openasr"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "자료에 설명된 기능",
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
        "label": "경쟁 제품과 대안",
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
            "text": "OpenASR는 공개 엔진 위에 만든 로컬 음성-텍스트 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "녹음을 넣거나 단축키를 누르고 말하면 컴퓨터의 모델이 글을 씁니다."
          }
        ],
        "items": [
          "유지 관리: 데스크톱 0.2.2는 2026년 12월 19일, 코어 0.2.7은 2026년 12월 24일, 커밋은 2026년 12월 25일이며 방치 경고는 해당되지 않습니다.",
          "가격: 사이트에 따르면 무료로 시작하며 계정이 필요 없습니다.",
          "라이선스: 엔진은 Apache-2.0, 데스크톱 앱은 비공개, 모델은 별도 조건입니다.",
          "단계: v1 이전이라고 밝히며 옵션, API, 모델 형식이 바뀔 수 있습니다.",
          "배포자: 코드는 GitHub 사용자 QuintinShaw가 관리하고 Windows 설치 파일은 Caelum Inc.가 서명합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 OpenASR를 설치하거나 측정하지 않았으며 정확도나 속도 수치를 옮기지 않습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "OpenASR 설치 전에 확인할 점",
        "content": "**어느 부분이 공개되었고 무엇이 컴퓨터 밖으로 나갈 수 있는지 확인하십시오.**",
        "items": [
          "첫 화면에 드러나지 않는 점: [데스크톱 문서](https://openasr.org/docs/desktop/)는 Mac·Windows 앱을 공개 코어 위의 비공개 앱이라고 설명합니다.",
          "알려진 제한: Linux 데스크톱 앱과 ARM용 Windows는 없고, Mac은 Apple Silicon과 macOS 13.3 이상, 시스템 소리 자막은 14.2 이상이 필요합니다.",
          "주의: [개인정보 페이지](https://openasr.org/privacy/)에 따르면 선택 사항인 온라인 문장 다듬기·번역은 인식된 텍스트를 고른 업체로 보냅니다.",
          "대안: [Vibe](/ko/power-local-llm/vibe-transcribe-review), [Handy](/ko/power-local-llm/handy-review), [whisper.cpp](/ko/power-local-llm/whisper-cpp-review).",
          "이 페이지의 정리: 라이선스, 통신, 플랫폼 요건."
        ],
        "note": "2026년 12월 25일 확인, 직접 시험 없음."
      },
      "overview": {
        "id": "what-is-openasr",
        "title": "OpenASR란 무엇입니까?",
        "content": [
          "**OpenASR는 내려받은 음성 모델을 실행하는 데스크톱 앱과 로컬 서버가 있는 Rust 명령줄입니다.** 모델 목록에는 Qwen3-ASR, Whisper, Parakeet, SenseVoice, Moonshine 등이 있습니다.",
          "모델은 검증된 패키지로 받으며 [문제 해결 문서](https://openasr.org/docs/troubleshooting/)는 첫 기본 다운로드를 약 1 GB라고 밝힙니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**앱은 다운로드 페이지에서, 명령줄 판은 GitHub에서 받습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "받는 방법": "[openasr.org](https://openasr.org)"
          },
          {
            "항목": "데스크톱 앱",
            "받는 방법": "[다운로드](https://openasr.org/download/): macOS(Apple Silicon), Windows x64"
          },
          {
            "항목": "명령줄",
            "받는 방법": "Homebrew, 설치 스크립트 또는 [릴리스](https://github.com/QuintinShaw/openasr/releases)"
          },
          {
            "항목": "서버",
            "받는 방법": "CPU와 NVIDIA CUDA용 Docker 이미지"
          },
          {
            "항목": "가격",
            "받는 방법": "무료로 시작, 계정 불필요"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[QuintinShaw/openasr](https://github.com/QuintinShaw/openasr) (엔진, 데스크톱 앱 제외)"
          }
        ],
        "note": "Mac에서 음성 입력은 마이크와 손쉬운 사용 권한이 필요합니다. 이용 약관이나 사업자 정보는 찾지 못했습니다."
      },
      "features": {
        "id": "key-features",
        "title": "자료에 설명된 기능",
        "content": [
          "**아래 기능은 사이트와 문서 설명이며 시험하지 않았습니다.**"
        ],
        "items": [
          "**파일.** 파일 하나 또는 폴더를 텍스트, SRT, VTT, 타임스탬프 JSON으로 내보냅니다.",
          "**음성 입력.** 단축키를 누르고 말하면 사용 중인 앱에 입력됩니다.",
          "**실시간 자막.** 마이크나 컴퓨터 소리에서 표시합니다.",
          "**화자.** 누가 말했는지 표시하며, 프로젝트는 주로 파일 받아쓰기에서 검증했습니다.",
          "**API.** OpenAI 호환 받아쓰기 엔드포인트가 있는 로컬 서버."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**[개인정보 페이지](https://openasr.org/privacy/)는 원격 측정, 분석 SDK, 계정이 없다고 밝힙니다.** 통신은 모델 다운로드, 업데이트 확인, 선택적 Hugging Face 토큰, 선택적 텍스트 처리, Remote Compute에 쓰입니다.",
          "Remote Compute는 기본적으로 꺼져 있으며 OpenASR 서버가 실행되는 페어링된 기기로만 음성을 보냅니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "프로젝트의 설명입니다. PromptQuorum은 통신을 조사하지 않았고 데스크톱 앱의 코드는 볼 수 없습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**음성을 올리지 않고** 인터뷰나 강의를 받아쓰려는 사용자.",
          "**Apple Silicon Mac이나 Windows PC에서 음성 입력**을 하는 사용자.",
          "**자체 도구용 로컬 엔드포인트**가 필요한 개발자."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 사항",
        "items": [
          "**정확도.** 어떤 모델도 시험하지 않았습니다.",
          "**안정성.** 10 GB 그래픽 카드에서 큰 Qwen3-ASR 모델을 기본값으로 지정하지 못한다는 미해결 보고가 있습니다.",
          "**원고 정렬.** [FAQ](https://github.com/QuintinShaw/openasr/blob/main/docs/FAQ.md)에 따르면 기존 원고를 음성에 맞추는 기능은 일본어와 한국어를 지원하지 않습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Vibe](/ko/power-local-llm/vibe-transcribe-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "Linux도 지원하는 공개 앱"
          },
          {
            "앱": "[Handy](/ko/power-local-llm/handy-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "작은 공개 음성 입력 앱"
          },
          {
            "앱": "[whisper.cpp](/ko/power-local-llm/whisper-cpp-review)",
            "플랫폼": "다수",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "완성 앱 없는 엔진과 명령줄"
          }
        ],
        "note": "OpenASR와 비교 시험한 제품은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "인터넷이 필요합니까?",
            "a": "프로젝트에 따르면 모델과 업데이트를 받을 때만 필요하며 받아쓰기는 오프라인입니다."
          },
          {
            "q": "앱 전체가 오픈소스입니까?",
            "a": "아닙니다. 엔진, 명령줄, 서버는 Apache-2.0이고 데스크톱 앱은 비공개입니다."
          },
          {
            "q": "Linux 앱이 있습니까?",
            "a": "아직 없습니다. Linux에서는 명령줄과 서버를 씁니다."
          },
          {
            "q": "모델을 알아서 내려받습니까?",
            "a": "프로젝트는 먼저 묻고 모델, 용량, 출처, 라이선스를 보여 준다고 밝힙니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "OpenASR는 파일 받아쓰기, 음성 입력, 자막을 로컬 앱 하나로 쓰려는 Mac·Windows 사용자에게 맞습니다. 앱 전체가 공개 소스여야 하거나 Linux 데스크톱 앱이 필요하면 다른 대안을 고르십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[웹사이트](https://openasr.org), [개인정보 페이지](https://openasr.org/privacy/), [데스크톱 문서](https://openasr.org/docs/desktop/), 2026년 12월 25일 확인.",
          "[GitHub 저장소](https://github.com/QuintinShaw/openasr): README, FAQ, 릴리스."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[Vibe 리뷰](/ko/power-local-llm/vibe-transcribe-review) — 공개 소스 파일 받아쓰기.",
          "[Handy 리뷰](/ko/power-local-llm/handy-review) — 로컬 음성 입력 앱.",
          "[whisper.cpp 리뷰](/ko/power-local-llm/whisper-cpp-review) — 여러 앱이 쓰는 엔진.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  },
}
