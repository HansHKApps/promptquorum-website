// DeLive Review: 14 Speech Engines, Only 3 Run Locally
// Slug: delive-review
// Sources (all read 2026-12-25, no hands-on testing): delive.me, docs.delive.me (getting started, providers, what is DeLive, data, security), GitHub XimilalaXiang/DeLive (README, releases, commits, issue #12). Facts: docs/name-search-facts/delive.md

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://delive.me",
    "nugget": {
      "angle": "only 3 of 14 speech engines run locally",
      "fact": "Of the fourteen ASR backends the docs list, eleven are cloud services that need their own API key; the three local ones transcribe in windowed batches, not as a live stream.",
      "sourceUrl": "https://docs.delive.me/guide/providers",
      "readDate": "2026-12-25"
    },
    "title": "DeLive Review: 14 Speech Engines, Only 3 Run Locally",
    "seoTitle": "DeLive Review: 14 Speech Engines, Only 3 Run Locally",
    "intro": "DeLive is a free, Apache-2.0 desktop app that captures the audio your computer plays, or takes audio and video files, transcribes them with a speech engine you pick and lets you review the result with AI. The stable version reviewed is 2.3.1 (15 December 2026); a 2.4.0 beta and the newest code change date from 16 December 2026. This review is based on delive.me, its documentation and the GitHub project, read on 25 December 2026; PromptQuorum has not installed or tested DeLive.",
    "metaDescription": "DeLive review: free desktop transcription app with cloud and local speech engines. What stays on your computer, what needs an API key and limits.",
    "twitterDescription": "DeLive review: free desktop transcription app with cloud and local speech engines. What stays on your computer, what needs an API key and limits.",
    "audience": "People who want to transcribe meetings, lectures or videos on a computer and need to know which parts work without a cloud account.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "DeLive review",
    "targetKeywords": [
      "DeLive review",
      "delive app",
      "system audio transcription app",
      "local whisper transcription",
      "DeLive whisper.cpp"
    ],
    "current_models_mentioned": [
      "whisper.cpp",
      "FunASR",
      "SenseVoice"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**DeLive is a free transcription workspace for system audio and files, with summaries and chat over the transcript.** **Only three of its fourteen speech engines run on your own machine; the others are cloud services with their own accounts.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can DeLive work fully offline?",
        "answer": "Partly. With the built-in whisper.cpp engine, speech recognition runs locally; the AI review tools use whatever OpenAI-compatible service you connect.",
        "bullets": [
          "Local engines: whisper.cpp, FunASR / SenseVoice and an OpenAI-compatible local server.",
          "Live streaming and speaker labels depend on cloud providers.",
          "Transcripts are stored in a local database."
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
        "label": "Before You Install DeLive",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is DeLive?",
        "anchor": "what-is-delive"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "What It Does",
        "anchor": "key-features"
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
            "text": "DeLive records what your computer is playing, turns it into text with a cloud or local speech engine and helps you summarise and search it."
          },
          {
            "type": "plain-terms",
            "text": "You choose a speech service in the settings, press record while a meeting or video plays, and read, correct and export the text afterwards."
          }
        ],
        "items": [
          "Free under Apache-2.0, developed by XimilalaXiang on GitHub.",
          "Installers for Windows, Intel and Apple Silicon Macs and Linux.",
          "Three local engines, eleven cloud engines.",
          "Stable release 2.3.1; 2.4.0 is a beta.",
          "Last update found: 16 December 2026, so no stale-project warning applies."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Claims on this page come from the maker. PromptQuorum ran no transcription or accuracy tests."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install DeLive",
        "content": "**Whether your audio leaves the computer depends on the speech engine you select.** The website says audio goes to your chosen provider while transcripts stay in a local database.",
        "items": [
          "Not up front: the [provider table](https://docs.delive.me/guide/providers) shows no live streaming for the three local engines; they re-transcribe a rolling window instead, and translation and speaker labels are listed for cloud providers.",
          "Known problem (user report, still open): in [issue 12](https://github.com/XimilalaXiang/DeLive/issues/12) earlier live text disappeared while using local whisper.cpp on version 2.2.4; the developer said a fix was planned.",
          "Be careful: macOS builds are not signed by Apple and Windows may show a SmartScreen warning. Recording other people may require their consent where you live.",
          "Alternatives: [Meetily](/power-local-llm/meetily-review) for local meeting notes, [TranscriptionSuite](/power-local-llm/transcriptionsuite-review) for a fully local setup.",
          "What this page adds: the local and cloud split in one place."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed DeLive."
      },
      "overview": {
        "id": "what-is-delive",
        "title": "What Is DeLive?",
        "content": [
          "**DeLive is an Electron desktop app for transcribing system audio and files and reviewing the text.** According to the [project README](https://github.com/XimilalaXiang/DeLive), sessions, tags and settings are stored locally, with optional S3 or WebDAV backup.",
          "The review desk offers transcript correction, structured summaries, chat, question threads and mind maps through an OpenAI-compatible AI model that you configure. A floating caption window stays on top of other apps."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**DeLive is downloaded from GitHub releases; the website has a button for each system.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Windows 10 or later",
            "How to get it": ".exe installer or portable .exe from the [releases page](https://github.com/XimilalaXiang/DeLive/releases)"
          },
          {
            "Option": "macOS 13 or later",
            "How to get it": ".dmg or .zip for Apple Silicon and Intel ([download](https://github.com/XimilalaXiang/DeLive/releases))"
          },
          {
            "Option": "Linux",
            "How to get it": ".AppImage or .deb; needs PulseAudio loopback support ([download](https://github.com/XimilalaXiang/DeLive/releases))"
          },
          {
            "Option": "Website",
            "How to get it": "[delive.me](https://delive.me)"
          },
          {
            "Option": "Documentation",
            "How to get it": "[getting started](https://docs.delive.me/guide/getting-started)"
          },
          {
            "Option": "Source code",
            "How to get it": "[XimilalaXiang/DeLive](https://github.com/XimilalaXiang/DeLive), Apache-2.0"
          }
        ],
        "note": "The 2.4.0 beta is a preview. The release notes say macOS users must allow the unsigned app in Privacy and Security."
      },
      "features": {
        "id": "key-features",
        "title": "What It Does",
        "content": [
          "**The features below come from the website and documentation.**"
        ],
        "items": [
          "**Capture.** System audio with optional microphone mixing, plus audio and video file upload.",
          "**Local engines.** whisper.cpp with binary and model managed by the app; FunASR or SenseVoice needs a server you start yourself; an OpenAI-compatible endpoint also counts as local.",
          "**Cloud engines.** Soniox, Volcengine, ElevenLabs, Mistral AI, Gladia, Deepgram, AssemblyAI, 60db, Cloudflare Workers AI, SiliconFlow and Groq.",
          "**Export.** TXT, Markdown, JSON, SRT, VTT, DOCX, PDF and an Obsidian vault.",
          "**Automation.** A local REST API, WebSocket and MCP server, all switched off by default per the README."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**With a local engine, audio is processed on your computer; with a cloud engine it is sent to that provider.** Transcripts stay in the app database on your machine according to the maker.",
          "The documentation says API keys are encrypted with the operating system keychain and the local API only listens on this computer and needs a token. AI review features send transcript text to the model service you set up, so use a local one if the text must stay with you. PromptQuorum did not inspect the traffic."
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
            "App": "[Meetily](/power-local-llm/meetily-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Freemium / MIT",
            "Key difference": "Meeting assistant with live transcription and Ollama summaries"
          },
          {
            "App": "[Anarlog](/power-local-llm/anarlog-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Freemium / MIT",
            "Key difference": "Meeting notepad that can transcribe and summarise locally on Apple Silicon"
          },
          {
            "App": "[TranscriptionSuite](/power-local-llm/transcriptionsuite-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / GPL-3.0",
            "Key difference": "Fully local transcription with speaker labels and an audio notebook"
          }
        ],
        "note": "Check each app's own page before choosing; PromptQuorum did not test these apps against each other."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is DeLive free if I use a cloud engine?",
            "a": "The app is free, but cloud providers bill their own accounts; some offer free tiers. Check the provider pricing before recording long sessions."
          },
          {
            "q": "Which languages does the interface have?",
            "a": "English, Simplified Chinese and Korean, according to the README."
          },
          {
            "q": "Can another program read my transcripts?",
            "a": "Only if you enable the local API or MCP server. The documentation says any local process that has the token can then read transcripts."
          },
          {
            "q": "Do I need a graphics card for whisper.cpp?",
            "a": "The documentation we read states no graphics card requirement. PromptQuorum did not test speed on any hardware."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "DeLive suits people who want one window for capturing, captioning and reviewing audio and are willing to choose an engine. If nothing may leave the computer, you are limited to the three local engines without live streaming, and you also need a local AI model for the review tools. Accuracy was not tested here."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[DeLive website](https://delive.me): features and downloads, read 25 December 2026.",
          "[DeLive documentation](https://docs.delive.me/guide/providers): providers, data and security, read 25 December 2026.",
          "[DeLive on GitHub](https://github.com/XimilalaXiang/DeLive): README, releases and commits, read 25 December 2026.",
          "[Issue 12](https://github.com/XimilalaXiang/DeLive/issues/12): user report on disappearing live text, read 25 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Meetily Review](/power-local-llm/meetily-review)",
          "[Local voice and audio tools compared](/power-local-llm/local-llm-voice-audio-compared): the comparison guide for this category.",
          "[Local LLM Software Directory](/directory): the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle","author":authorRef(),
      "headline": "DeLive Review: 14 Speech Engines, Only 3 Run Locally",
      "description": "DeLive review: free desktop transcription app with cloud and local speech engines. What stays on your computer, what needs an API key and limits.",
      "url": "https://www.promptquorum.com/power-local-llm/delive-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "People who want to transcribe computer audio and review the transcripts"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "DeLive"
        },
        {
          "@type": "Thing",
          "name": "Speech recognition"
        },
        {
          "@type": "Thing",
          "name": "Transcription"
        },
        {
          "@type": "Thing",
          "name": "Meeting notes"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/delive-review"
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
          "name": "DeLive Review",
          "item": "https://www.promptquorum.com/power-local-llm/delive-review"
        }
      ]
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "DeLive: 14 Sprach-Engines, nur 3 davon laufen lokal",
    "seoTitle": "DeLive: 14 Sprach-Engines, nur 3 davon laufen lokal",
    "intro": "DeLive ist eine kostenlose Desktop-App unter Apache-2.0, die den Ton Ihres Computers oder Audio- und Videodateien mit einer von Ihnen gewählten Spracherkennung transkribiert und die Auswertung mit KI ermöglicht. Geprüft wurde die stabile Version 2.3.1 (15. Dezember 2026); eine 2.4.0-Beta und die neueste Codeänderung stammen vom 16. Dezember 2026. Diese Rezension stützt sich auf delive.me, die Dokumentation und das GitHub-Projekt, gelesen am 25. Dezember 2026; PromptQuorum hat DeLive weder installiert noch getestet.",
    "metaDescription": "DeLive-Rezension: kostenlose Transkriptions-App mit Cloud- und lokalen Sprach-Engines. Was auf dem Rechner bleibt, was einen API-Schlüssel braucht.",
    "twitterDescription": "DeLive-Rezension: kostenlose Transkriptions-App mit Cloud- und lokalen Sprach-Engines. Was auf dem Rechner bleibt, was einen API-Schlüssel braucht.",
    "audience": "Menschen, die Meetings, Vorlesungen oder Videos am Rechner transkribieren und wissen wollen, was ohne Cloud-Konto funktioniert.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "DeLive Rezension",
    "targetKeywords": [
      "DeLive Rezension",
      "delive app",
      "Systemton transkribieren App",
      "lokale Whisper Transkription",
      "DeLive whisper.cpp"
    ],
    "current_models_mentioned": [
      "whisper.cpp",
      "FunASR",
      "SenseVoice"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**DeLive ist ein kostenloser Transkriptions-Arbeitsplatz für Systemton und Dateien, mit Zusammenfassungen und Chat zum Transkript.** **Nur drei der vierzehn Sprach-Engines laufen auf Ihrem Rechner; die übrigen sind Cloud-Dienste mit eigenen Konten.**",
    "quickAnswerTop": {
      "de": {
        "question": "Funktioniert DeLive komplett offline?",
        "answer": "Teilweise. Mit der integrierten Engine whisper.cpp läuft die Spracherkennung lokal; die KI-Auswertung nutzt den OpenAI-kompatiblen Dienst, den Sie anbinden.",
        "bullets": [
          "Lokale Engines: whisper.cpp, FunASR / SenseVoice und ein OpenAI-kompatibler lokaler Server.",
          "Live-Streaming und Sprecherkennung hängen an Cloud-Anbietern.",
          "Transkripte liegen in einer lokalen Datenbank."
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
        "label": "Bevor Sie DeLive installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist DeLive?",
        "anchor": "what-is-delive"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Was die App kann",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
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
            "text": "DeLive nimmt auf, was Ihr Computer abspielt, macht daraus mit einer Cloud- oder lokalen Engine Text und hilft beim Zusammenfassen und Durchsuchen."
          },
          {
            "type": "plain-terms",
            "text": "Sie wählen in den Einstellungen einen Sprachdienst, starten die Aufnahme während eines Meetings oder Videos und lesen, korrigieren und exportieren den Text danach."
          }
        ],
        "items": [
          "Kostenlos unter Apache-2.0, entwickelt von XimilalaXiang auf GitHub.",
          "Installer für Windows, Macs mit Intel und Apple Silicon sowie Linux.",
          "Drei lokale und elf Cloud-Engines.",
          "Stabile Version 2.3.1; 2.4.0 ist eine Beta.",
          "Letzte gefundene Aktualisierung: 16. Dezember 2026, daher kein Veraltet-Hinweis."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Die Angaben auf dieser Seite stammen vom Hersteller. PromptQuorum hat keine Transkriptions- oder Genauigkeitstests durchgeführt."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie DeLive installieren",
        "content": "**Ob Ihr Ton den Rechner verlässt, hängt von der gewählten Engine ab.** Laut Website geht der Ton an den gewählten Anbieter, während Transkripte in einer lokalen Datenbank bleiben.",
        "items": [
          "Nicht auf den ersten Blick: Die [Anbietertabelle](https://docs.delive.me/guide/providers) zeigt für die drei lokalen Engines kein Live-Streaming; sie transkribieren ein gleitendes Fenster immer neu, und Übersetzung sowie Sprecherkennung sind bei Cloud-Anbietern aufgeführt.",
          "Bekanntes Problem (Nutzerbericht, noch offen): In [Issue 12](https://github.com/XimilalaXiang/DeLive/issues/12) verschwand mit lokalem whisper.cpp unter Version 2.2.4 früherer Live-Text; der Entwickler kündigte eine Korrektur an.",
          "Vorsicht: Die macOS-Versionen sind nicht von Apple signiert, und Windows zeigt eventuell eine SmartScreen-Warnung. Für Aufnahmen anderer Personen kann deren Einwilligung nötig sein.",
          "Alternativen: [Meetily](/de/power-local-llm/meetily-review) für lokale Meeting-Notizen, [TranscriptionSuite](/de/power-local-llm/transcriptionsuite-review) für einen vollständig lokalen Aufbau.",
          "Was diese Seite ergänzt: die Trennung zwischen lokal und Cloud an einer Stelle."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat DeLive nicht installiert."
      },
      "overview": {
        "id": "what-is-delive",
        "title": "Was ist DeLive?",
        "content": [
          "**DeLive ist eine Electron-Desktop-App, die Systemton und Dateien transkribiert und den Text auswertbar macht.** Laut [README](https://github.com/XimilalaXiang/DeLive) werden Sitzungen, Tags und Einstellungen lokal gespeichert, mit optionaler Sicherung über S3 oder WebDAV.",
          "Der Auswertungsbereich bietet Transkriptkorrektur, strukturierte Zusammenfassungen, Chat, Fragen und Mindmaps über ein von Ihnen eingerichtetes OpenAI-kompatibles KI-Modell. Ein schwebendes Untertitelfenster bleibt über anderen Apps."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**DeLive wird über die GitHub-Releases geladen; die Website hat für jedes System einen Button.**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "Windows ab 10",
            "So bekommen Sie es": ".exe-Installer oder portable .exe auf der [Releases-Seite](https://github.com/XimilalaXiang/DeLive/releases)"
          },
          {
            "Option": "macOS ab 13",
            "So bekommen Sie es": ".dmg oder .zip für Apple Silicon und Intel ([Download](https://github.com/XimilalaXiang/DeLive/releases))"
          },
          {
            "Option": "Linux",
            "So bekommen Sie es": ".AppImage oder .deb; benötigt PulseAudio-Loopback ([Download](https://github.com/XimilalaXiang/DeLive/releases))"
          },
          {
            "Option": "Website",
            "So bekommen Sie es": "[delive.me](https://delive.me)"
          },
          {
            "Option": "Dokumentation",
            "So bekommen Sie es": "[Erste Schritte](https://docs.delive.me/guide/getting-started)"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[XimilalaXiang/DeLive](https://github.com/XimilalaXiang/DeLive), Apache-2.0"
          }
        ],
        "note": "Die 2.4.0-Beta ist eine Vorschau. Laut Release-Hinweisen muss die unsignierte App unter macOS in Datenschutz und Sicherheit freigegeben werden."
      },
      "features": {
        "id": "key-features",
        "title": "Was die App kann",
        "content": [
          "**Die folgenden Funktionen stammen von der Website und aus der Dokumentation.**"
        ],
        "items": [
          "**Aufnahme.** Systemton mit optionaler Mikrofonmischung sowie Upload von Audio- und Videodateien.",
          "**Lokale Engines.** whisper.cpp mit von der App verwaltetem Programm und Modell; FunASR oder SenseVoice benötigt einen selbst gestarteten Server; auch ein OpenAI-kompatibler Endpunkt zählt als lokal.",
          "**Cloud-Engines.** Soniox, Volcengine, ElevenLabs, Mistral AI, Gladia, Deepgram, AssemblyAI, 60db, Cloudflare Workers AI, SiliconFlow und Groq.",
          "**Export.** TXT, Markdown, JSON, SRT, VTT, DOCX, PDF und ein Obsidian-Vault.",
          "**Automatisierung.** Lokale REST-API, WebSocket und MCP-Server, laut README alle standardmäßig abgeschaltet."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Mit einer lokalen Engine wird der Ton auf Ihrem Rechner verarbeitet; mit einer Cloud-Engine geht er an den Anbieter.** Transkripte bleiben laut Hersteller in der Datenbank der App auf Ihrem Rechner.",
          "Laut Dokumentation werden API-Schlüssel über den Schlüsselbund des Betriebssystems verschlüsselt, und die lokale API lauscht nur auf diesem Rechner und verlangt ein Token. Die KI-Auswertung schickt Transkripttext an den eingerichteten Modelldienst; nutzen Sie einen lokalen, wenn der Text bei Ihnen bleiben muss. PromptQuorum hat den Datenverkehr nicht untersucht."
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
            "App": "[Meetily](/de/power-local-llm/meetily-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / MIT",
            "Wichtigster Unterschied": "Meeting-Assistent mit Live-Transkription und Zusammenfassungen über Ollama"
          },
          {
            "App": "[Anarlog](/de/power-local-llm/anarlog-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / MIT",
            "Wichtigster Unterschied": "Meeting-Notizbuch, das auf Apple Silicon lokal transkribieren und zusammenfassen kann"
          },
          {
            "App": "[TranscriptionSuite](/de/power-local-llm/transcriptionsuite-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / GPL-3.0",
            "Wichtigster Unterschied": "Vollständig lokale Transkription mit Sprecherkennung und Audio-Notizbuch"
          }
        ],
        "note": "Prüfen Sie vor der Wahl die Seite der jeweiligen App; PromptQuorum hat diese Apps nicht gegeneinander getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist DeLive auch mit Cloud-Engine kostenlos?",
            "a": "Die App ist kostenlos, die Cloud-Anbieter rechnen über eigene Konten ab; einige haben Freikontingente. Prüfen Sie die Preise vor langen Aufnahmen."
          },
          {
            "q": "In welchen Sprachen ist die Oberfläche verfügbar?",
            "a": "Laut README Englisch, vereinfachtes Chinesisch und Koreanisch."
          },
          {
            "q": "Kann ein anderes Programm meine Transkripte lesen?",
            "a": "Nur wenn Sie die lokale API oder den MCP-Server aktivieren. Laut Dokumentation kann dann jeder lokale Prozess mit dem Token Transkripte lesen."
          },
          {
            "q": "Brauche ich für whisper.cpp eine Grafikkarte?",
            "a": "Die gelesene Dokumentation nennt keine Grafikkarten-Anforderung. PromptQuorum hat das Tempo auf keiner Hardware getestet."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "DeLive passt zu Menschen, die Aufnahme, Untertitel und Auswertung in einem Fenster wollen und bereit sind, eine Engine zu wählen. Darf nichts den Rechner verlassen, bleiben die drei lokalen Engines ohne Live-Streaming, und für die Auswertung brauchen Sie zusätzlich ein lokales KI-Modell. Die Genauigkeit wurde hier nicht getestet."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[DeLive-Website](https://delive.me): Funktionen und Downloads, gelesen am 25. Dezember 2026.",
          "[DeLive-Dokumentation](https://docs.delive.me/guide/providers): Anbieter, Daten und Sicherheit, gelesen am 25. Dezember 2026.",
          "[DeLive auf GitHub](https://github.com/XimilalaXiang/DeLive): README, Releases und Commits, gelesen am 25. Dezember 2026.",
          "[Issue 12](https://github.com/XimilalaXiang/DeLive/issues/12): Nutzerbericht zu verschwindendem Live-Text, gelesen am 25. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Meetily-Rezension](/de/power-local-llm/meetily-review)",
          "[Lokale Sprach- und Audio-Tools im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared): der Vergleich für diese Kategorie.",
          "[Verzeichnis für lokale LLM-Software](/de/directory): der vollständige Katalog lokaler KI-Werkzeuge."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "DeLive : 14 moteurs vocaux, 3 en local seulement",
    "seoTitle": "DeLive : 14 moteurs vocaux, 3 en local seulement",
    "intro": "DeLive est une application de bureau gratuite sous licence Apache-2.0 qui transcrit le son de l’ordinateur ou des fichiers audio et vidéo avec le moteur vocal de votre choix, puis aide à exploiter le texte avec l’IA. La version stable examinée est la 2.3.1 (15 décembre 2026) ; une bêta 2.4.0 et la dernière modification de code datent du 16 décembre 2026. Cet avis s’appuie sur delive.me, sa documentation et le projet GitHub, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé DeLive.",
    "metaDescription": "Avis DeLive : application de transcription gratuite, moteurs cloud et locaux. Ce qui reste sur l’ordinateur, ce qui exige une clé API, les limites.",
    "twitterDescription": "Avis DeLive : application de transcription gratuite, moteurs cloud et locaux. Ce qui reste sur l’ordinateur, ce qui exige une clé API, les limites.",
    "audience": "Les personnes qui transcrivent réunions, cours ou vidéos sur ordinateur et veulent savoir ce qui marche sans compte cloud.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis DeLive",
    "targetKeywords": [
      "avis DeLive",
      "delive application",
      "transcription son du système",
      "transcription whisper locale",
      "DeLive whisper.cpp"
    ],
    "current_models_mentioned": [
      "whisper.cpp",
      "FunASR",
      "SenseVoice"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**DeLive est un espace de transcription gratuit pour le son du système et les fichiers, avec résumés et discussion sur le texte.** **Seuls trois de ses quatorze moteurs vocaux tournent sur votre machine ; les autres sont des services cloud avec leurs propres comptes.**",
    "quickAnswerTop": {
      "fr": {
        "question": "DeLive peut-il fonctionner entièrement hors ligne ?",
        "answer": "En partie. Avec le moteur whisper.cpp intégré, la reconnaissance est locale ; les outils d’analyse utilisent le service compatible OpenAI que vous branchez.",
        "bullets": [
          "Moteurs locaux : whisper.cpp, FunASR / SenseVoice et un serveur local compatible OpenAI.",
          "La diffusion en direct et l’identification des locuteurs dépendent du cloud.",
          "Les transcriptions sont conservées dans une base locale."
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
        "label": "Avant d’installer DeLive",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que DeLive ?",
        "anchor": "what-is-delive"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Ce que fait l’application",
        "anchor": "key-features"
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
            "text": "DeLive enregistre ce que joue votre ordinateur, le transforme en texte avec un moteur cloud ou local et aide à le résumer et le parcourir."
          },
          {
            "type": "plain-terms",
            "text": "Vous choisissez un service vocal dans les réglages, lancez l’enregistrement pendant une réunion ou une vidéo, puis lisez, corrigez et exportez le texte."
          }
        ],
        "items": [
          "Gratuit sous Apache-2.0, développé par XimilalaXiang sur GitHub.",
          "Installateurs pour Windows, Mac Intel et Apple Silicon, et Linux.",
          "Trois moteurs locaux et onze moteurs cloud.",
          "Version stable 2.3.1 ; la 2.4.0 est une bêta.",
          "Dernière mise à jour trouvée : 16 décembre 2026, donc aucun avertissement d’abandon."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Les affirmations de cette page viennent de l’éditeur. PromptQuorum n’a mené aucun test de transcription ou de précision."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer DeLive",
        "content": "**Que le son quitte ou non l’ordinateur dépend du moteur choisi.** Selon le site, l’audio part chez le fournisseur choisi tandis que les transcriptions restent dans une base locale.",
        "items": [
          "Peu mis en avant : le [tableau des fournisseurs](https://docs.delive.me/guide/providers) n’indique pas de diffusion en direct pour les trois moteurs locaux, qui retranscrivent une fenêtre glissante ; traduction et identification des locuteurs figurent chez des fournisseurs cloud.",
          "Problème connu (signalement d’utilisateur, toujours ouvert) : dans le [ticket 12](https://github.com/XimilalaXiang/DeLive/issues/12), le texte en direct plus ancien disparaissait avec whisper.cpp local en version 2.2.4 ; le développeur a annoncé un correctif.",
          "Prudence : les versions macOS ne sont pas signées par Apple et Windows peut afficher un avertissement SmartScreen. Enregistrer d’autres personnes peut exiger leur consentement.",
          "Alternatives : [Meetily](/fr/power-local-llm/meetily-review) pour des comptes rendus locaux, [TranscriptionSuite](/fr/power-local-llm/transcriptionsuite-review) pour une installation entièrement locale.",
          "Ce que cette page ajoute : la répartition local et cloud réunie."
        ],
        "note": "Consulté le 25 décembre 2026 ; PromptQuorum n’a pas installé DeLive."
      },
      "overview": {
        "id": "what-is-delive",
        "title": "Qu’est-ce que DeLive ?",
        "content": [
          "**DeLive est une application de bureau Electron qui transcrit le son du système et des fichiers, puis permet d’exploiter le texte.** Selon le [README](https://github.com/XimilalaXiang/DeLive), sessions, étiquettes et réglages sont stockés localement, avec sauvegarde S3 ou WebDAV facultative.",
          "L’espace d’analyse propose correction, synthèses structurées, discussion, questions et cartes mentales via un modèle d’IA compatible OpenAI que vous configurez. Une fenêtre de sous-titres flotte au-dessus des autres applications."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**DeLive se télécharge depuis les versions GitHub ; le site propose un bouton par système.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Windows 10 ou plus récent",
            "Comment l’obtenir": "Installateur .exe ou version portable sur la [page des versions](https://github.com/XimilalaXiang/DeLive/releases)"
          },
          {
            "Option": "macOS 13 ou plus récent",
            "Comment l’obtenir": ".dmg ou .zip pour Apple Silicon et Intel ([télécharger](https://github.com/XimilalaXiang/DeLive/releases))"
          },
          {
            "Option": "Linux",
            "Comment l’obtenir": ".AppImage ou .deb ; nécessite la boucle PulseAudio ([télécharger](https://github.com/XimilalaXiang/DeLive/releases))"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[delive.me](https://delive.me)"
          },
          {
            "Option": "Documentation",
            "Comment l’obtenir": "[premiers pas](https://docs.delive.me/guide/getting-started)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[XimilalaXiang/DeLive](https://github.com/XimilalaXiang/DeLive), Apache-2.0"
          }
        ],
        "note": "La bêta 2.4.0 est un aperçu. Les notes de version indiquent qu’il faut autoriser l’application non signée dans Confidentialité et sécurité sur macOS."
      },
      "features": {
        "id": "key-features",
        "title": "Ce que fait l’application",
        "content": [
          "**Les fonctions suivantes viennent du site et de la documentation.**"
        ],
        "items": [
          "**Capture.** Son du système avec mixage du micro en option, et import de fichiers audio et vidéo.",
          "**Moteurs locaux.** whisper.cpp, dont le programme et le modèle sont gérés par l’application ; FunASR ou SenseVoice exige un serveur que vous lancez ; un point d’accès compatible OpenAI compte aussi comme local.",
          "**Moteurs cloud.** Soniox, Volcengine, ElevenLabs, Mistral AI, Gladia, Deepgram, AssemblyAI, 60db, Cloudflare Workers AI, SiliconFlow et Groq.",
          "**Export.** TXT, Markdown, JSON, SRT, VTT, DOCX, PDF et un coffre Obsidian.",
          "**Automatisation.** API REST locale, WebSocket et serveur MCP, tous désactivés par défaut selon le README."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Avec un moteur local, le son est traité sur votre ordinateur ; avec un moteur cloud, il est envoyé au fournisseur.** Les transcriptions restent, selon l’éditeur, dans la base de l’application sur votre machine.",
          "La documentation indique que les clés API sont chiffrées avec le trousseau du système et que l’API locale n’écoute que sur cet ordinateur avec un jeton. Les outils d’analyse envoient le texte au service de modèle configuré : choisissez-en un local si le texte doit rester chez vous. PromptQuorum n’a pas inspecté le trafic."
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
            "Application": "[Meetily](/fr/power-local-llm/meetily-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Freemium / MIT",
            "Différence principale": "Assistant de réunion avec transcription en direct et résumés via Ollama"
          },
          {
            "Application": "[Anarlog](/fr/power-local-llm/anarlog-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Freemium / MIT",
            "Différence principale": "Bloc-notes de réunion pouvant transcrire et résumer localement sur Apple Silicon"
          },
          {
            "Application": "[TranscriptionSuite](/fr/power-local-llm/transcriptionsuite-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / GPL-3.0",
            "Différence principale": "Transcription entièrement locale avec locuteurs et carnet audio"
          }
        ],
        "note": "Vérifiez la page de chaque application avant de choisir ; PromptQuorum ne les a pas testées les unes contre les autres."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "DeLive reste-t-il gratuit avec un moteur cloud ?",
            "a": "L’application est gratuite, mais les fournisseurs cloud facturent leurs comptes ; certains offrent un quota gratuit. Vérifiez les tarifs avant de longs enregistrements."
          },
          {
            "q": "En quelles langues est l’interface ?",
            "a": "Anglais, chinois simplifié et coréen, d’après le README."
          },
          {
            "q": "Un autre programme peut-il lire mes transcriptions ?",
            "a": "Seulement si vous activez l’API locale ou le serveur MCP. La documentation précise que tout processus local détenant le jeton peut alors les lire."
          },
          {
            "q": "Faut-il une carte graphique pour whisper.cpp ?",
            "a": "La documentation consultée n’en exige aucune. PromptQuorum n’a testé la vitesse sur aucun matériel."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "DeLive convient à qui veut capture, sous-titres et analyse dans une seule fenêtre et accepte de choisir un moteur. Si rien ne doit quitter l’ordinateur, il reste les trois moteurs locaux sans diffusion en direct, et un modèle d’IA local pour l’analyse. La précision n’a pas été testée ici."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de DeLive](https://delive.me) : fonctions et téléchargements, consulté le 25 décembre 2026.",
          "[Documentation DeLive](https://docs.delive.me/guide/providers) : fournisseurs, données et sécurité, consulté le 25 décembre 2026.",
          "[DeLive sur GitHub](https://github.com/XimilalaXiang/DeLive) : README, versions et commits, consulté le 25 décembre 2026.",
          "[Ticket 12](https://github.com/XimilalaXiang/DeLive/issues/12) : signalement sur la disparition du texte en direct, consulté le 25 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur Meetily](/fr/power-local-llm/meetily-review)",
          "[Outils vocaux et audio locaux comparés](/fr/power-local-llm/local-llm-voice-audio-compared) : le guide comparatif de cette catégorie.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) : le catalogue complet des outils d’IA locale."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "DeLive: 14 motores de voz y solo 3 funcionan en local",
    "seoTitle": "DeLive: 14 motores de voz y solo 3 funcionan en local",
    "intro": "DeLive es una app de escritorio gratuita con licencia Apache-2.0 que transcribe el audio del equipo o archivos de audio y vídeo con el motor de voz que elijas y ayuda a revisar el texto con IA. La versión estable revisada es la 2.3.1 (15 de diciembre de 2026); una beta 2.4.0 y el último cambio de código son del 16 de diciembre de 2026. Esta reseña se basa en delive.me, su documentación y el proyecto en GitHub, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado DeLive.",
    "metaDescription": "Reseña de DeLive: app gratuita de transcripción con motores en la nube y locales. Qué se queda en tu equipo, qué requiere clave API y sus límites.",
    "twitterDescription": "Reseña de DeLive: app gratuita de transcripción con motores en la nube y locales. Qué se queda en tu equipo, qué requiere clave API y sus límites.",
    "audience": "Quien transcribe reuniones, clases o vídeos en el ordenador y quiere saber qué funciona sin cuenta en la nube.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña DeLive",
    "targetKeywords": [
      "reseña DeLive",
      "delive app",
      "transcribir audio del sistema",
      "transcripción whisper local",
      "DeLive whisper.cpp"
    ],
    "current_models_mentioned": [
      "whisper.cpp",
      "FunASR",
      "SenseVoice"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**DeLive es un espacio de transcripción gratuito para el audio del sistema y archivos, con resúmenes y chat sobre el texto.** **Solo tres de sus catorce motores de voz se ejecutan en tu equipo; el resto son servicios en la nube con sus propias cuentas.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿DeLive puede funcionar totalmente sin conexión?",
        "answer": "En parte. Con el motor whisper.cpp integrado, el reconocimiento es local; las herramientas de revisión usan el servicio compatible con OpenAI que conectes.",
        "bullets": [
          "Motores locales: whisper.cpp, FunASR / SenseVoice y un servidor local compatible con OpenAI.",
          "La transmisión en vivo y los hablantes dependen de la nube.",
          "Las transcripciones se guardan en una base de datos local."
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
        "label": "Antes de instalar DeLive",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es DeLive?",
        "anchor": "what-is-delive"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Qué hace",
        "anchor": "key-features"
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
            "text": "DeLive graba lo que reproduce tu equipo, lo convierte en texto con un motor local o en la nube y ayuda a resumirlo y buscar en él."
          },
          {
            "type": "plain-terms",
            "text": "Eliges un servicio de voz en los ajustes, grabas mientras suena una reunión o un vídeo y después lees, corriges y exportas el texto."
          }
        ],
        "items": [
          "Gratis bajo Apache-2.0, desarrollada por XimilalaXiang en GitHub.",
          "Instaladores para Windows, Mac con Intel y Apple Silicon, y Linux.",
          "Tres motores locales y once en la nube.",
          "Versión estable 2.3.1; la 2.4.0 es beta.",
          "Última actualización encontrada: 16 de diciembre de 2026, así que no hay aviso de abandono."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Las afirmaciones de esta página son del desarrollador. PromptQuorum no hizo pruebas de transcripción ni de precisión."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar DeLive",
        "content": "**Que tu audio salga o no del equipo depende del motor que elijas.** Según el sitio, el audio va al proveedor elegido y las transcripciones se quedan en una base de datos local.",
        "items": [
          "Poco destacado: la [tabla de proveedores](https://docs.delive.me/guide/providers) no muestra transmisión en vivo en los tres motores locales, que vuelven a transcribir una ventana deslizante; la traducción y los hablantes figuran en proveedores en la nube.",
          "Problema conocido (informe de usuario, abierto): en la [incidencia 12](https://github.com/XimilalaXiang/DeLive/issues/12) el texto anterior desaparecía usando whisper.cpp local en la versión 2.2.4; el desarrollador dijo que habría una corrección.",
          "Precaución: las versiones de macOS no están firmadas por Apple y Windows puede mostrar un aviso de SmartScreen. Grabar a otras personas puede requerir su consentimiento.",
          "Alternativas: [Meetily](/es/power-local-llm/meetily-review) para notas de reunión locales, [TranscriptionSuite](/es/power-local-llm/transcriptionsuite-review) para un montaje totalmente local.",
          "Qué aporta esta página: el reparto entre local y nube en un solo lugar."
        ],
        "note": "Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado DeLive."
      },
      "overview": {
        "id": "what-is-delive",
        "title": "¿Qué es DeLive?",
        "content": [
          "**DeLive es una app de escritorio Electron que transcribe audio del sistema y archivos y permite revisar el texto.** Según el [README](https://github.com/XimilalaXiang/DeLive), las sesiones, etiquetas y ajustes se guardan localmente, con copia S3 o WebDAV opcional.",
          "La mesa de revisión ofrece corrección, resúmenes estructurados, chat, preguntas y mapas mentales mediante un modelo de IA compatible con OpenAI que tú configuras. Una ventana flotante de subtítulos se mantiene sobre otras apps."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**DeLive se descarga desde las versiones de GitHub; el sitio tiene un botón para cada sistema.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Windows 10 o posterior",
            "Cómo obtenerlo": "Instalador .exe o .exe portátil en la [página de versiones](https://github.com/XimilalaXiang/DeLive/releases)"
          },
          {
            "Opción": "macOS 13 o posterior",
            "Cómo obtenerlo": ".dmg o .zip para Apple Silicon e Intel ([descargar](https://github.com/XimilalaXiang/DeLive/releases))"
          },
          {
            "Opción": "Linux",
            "Cómo obtenerlo": ".AppImage o .deb; necesita loopback de PulseAudio ([descargar](https://github.com/XimilalaXiang/DeLive/releases))"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[delive.me](https://delive.me)"
          },
          {
            "Opción": "Documentación",
            "Cómo obtenerlo": "[primeros pasos](https://docs.delive.me/guide/getting-started)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[XimilalaXiang/DeLive](https://github.com/XimilalaXiang/DeLive), Apache-2.0"
          }
        ],
        "note": "La beta 2.4.0 es un avance. Las notas de versión indican que en macOS hay que permitir la app sin firma en Privacidad y seguridad."
      },
      "features": {
        "id": "key-features",
        "title": "Qué hace",
        "content": [
          "**Las funciones siguientes provienen del sitio y la documentación.**"
        ],
        "items": [
          "**Captura.** Audio del sistema con mezcla de micrófono opcional y carga de archivos de audio y vídeo.",
          "**Motores locales.** whisper.cpp con programa y modelo gestionados por la app; FunASR o SenseVoice requieren un servidor que inicias tú; un punto compatible con OpenAI también cuenta como local.",
          "**Motores en la nube.** Soniox, Volcengine, ElevenLabs, Mistral AI, Gladia, Deepgram, AssemblyAI, 60db, Cloudflare Workers AI, SiliconFlow y Groq.",
          "**Exportación.** TXT, Markdown, JSON, SRT, VTT, DOCX, PDF y una bóveda de Obsidian.",
          "**Automatización.** API REST local, WebSocket y servidor MCP, todos desactivados por defecto según el README."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Con un motor local, el audio se procesa en tu equipo; con uno en la nube, se envía a ese proveedor.** Según el desarrollador, las transcripciones quedan en la base de datos de la app en tu máquina.",
          "La documentación dice que las claves API se cifran con el llavero del sistema y que la API local solo escucha en este equipo y exige un token. Las funciones de revisión envían el texto al servicio de modelo que configures: usa uno local si el texto no debe salir. PromptQuorum no inspeccionó el tráfico."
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
            "App": "[Meetily](/es/power-local-llm/meetily-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / MIT",
            "Diferencia principal": "Asistente de reuniones con transcripción en vivo y resúmenes con Ollama"
          },
          {
            "App": "[Anarlog](/es/power-local-llm/anarlog-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / MIT",
            "Diferencia principal": "Bloc de reuniones que puede transcribir y resumir en local en Apple Silicon"
          },
          {
            "App": "[TranscriptionSuite](/es/power-local-llm/transcriptionsuite-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / GPL-3.0",
            "Diferencia principal": "Transcripción totalmente local con hablantes y cuaderno de audio"
          }
        ],
        "note": "Revisa la página de cada app antes de elegir; PromptQuorum no las ha probado entre sí."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Sigue siendo gratis si uso un motor en la nube?",
            "a": "La app es gratuita, pero los proveedores en la nube cobran en sus cuentas; algunos tienen nivel gratuito. Revisa sus precios antes de grabar sesiones largas."
          },
          {
            "q": "¿En qué idiomas está la interfaz?",
            "a": "Inglés, chino simplificado y coreano, según el README."
          },
          {
            "q": "¿Puede otro programa leer mis transcripciones?",
            "a": "Solo si activas la API local o el servidor MCP. La documentación indica que cualquier proceso local con el token podrá leerlas."
          },
          {
            "q": "¿Necesito tarjeta gráfica para whisper.cpp?",
            "a": "La documentación leída no la exige. PromptQuorum no probó la velocidad en ningún hardware."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "DeLive sirve para quien quiere capturar, subtitular y revisar audio en una sola ventana y está dispuesto a elegir motor. Si nada puede salir del equipo, quedan los tres motores locales sin transmisión en vivo y además hace falta un modelo de IA local para la revisión. La precisión no se probó aquí."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio de DeLive](https://delive.me): funciones y descargas, leído el 25 de diciembre de 2026.",
          "[Documentación de DeLive](https://docs.delive.me/guide/providers): proveedores, datos y seguridad, leído el 25 de diciembre de 2026.",
          "[DeLive en GitHub](https://github.com/XimilalaXiang/DeLive): README, versiones y commits, leído el 25 de diciembre de 2026.",
          "[Incidencia 12](https://github.com/XimilalaXiang/DeLive/issues/12): informe sobre texto en vivo que desaparece, leído el 25 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Meetily](/es/power-local-llm/meetily-review)",
          "[Comparativa de herramientas locales de voz y audio](/es/power-local-llm/local-llm-voice-audio-compared): la guía comparativa de esta categoría.",
          "[Directorio de software LLM local](/es/directory): el catálogo completo de herramientas de IA local."
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "DeLive: 14 motores de voz, só 3 rodam localmente",
    "seoTitle": "DeLive: 14 motores de voz, só 3 rodam localmente",
    "intro": "O DeLive é um app de desktop gratuito com licença Apache-2.0 que transcreve o áudio do computador ou arquivos de áudio e vídeo com o motor de voz escolhido e ajuda a revisar o texto com IA. A versão estável analisada é a 2.3.1 (15 de dezembro de 2026); uma beta 2.4.0 e a última alteração de código são de 16 de dezembro de 2026. Esta análise se baseia em delive.me, na documentação e no projeto no GitHub, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o DeLive.",
    "metaDescription": "Análise do DeLive: app grátis de transcrição com motores na nuvem e locais. O que fica no seu computador, o que exige chave de API e os limites.",
    "twitterDescription": "Análise do DeLive: app grátis de transcrição com motores na nuvem e locais. O que fica no seu computador, o que exige chave de API e os limites.",
    "audience": "Quem transcreve reuniões, aulas ou vídeos no computador e quer saber o que funciona sem conta na nuvem.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise DeLive",
    "targetKeywords": [
      "análise DeLive",
      "delive app",
      "transcrever áudio do sistema",
      "transcrição whisper local",
      "DeLive whisper.cpp"
    ],
    "current_models_mentioned": [
      "whisper.cpp",
      "FunASR",
      "SenseVoice"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**O DeLive é um espaço gratuito de transcrição para áudio do sistema e arquivos, com resumos e chat sobre o texto.** **Só três dos seus catorze motores de voz rodam na sua máquina; os demais são serviços de nuvem com contas próprias.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O DeLive funciona totalmente offline?",
        "answer": "Em parte. Com o motor whisper.cpp integrado, o reconhecimento é local; as ferramentas de revisão usam o serviço compatível com OpenAI que você conectar.",
        "bullets": [
          "Motores locais: whisper.cpp, FunASR / SenseVoice e um servidor local compatível com OpenAI.",
          "Transmissão ao vivo e identificação de falantes dependem da nuvem.",
          "As transcrições ficam em um banco de dados local."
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
        "label": "Antes de instalar o DeLive",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o DeLive?",
        "anchor": "what-is-delive"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "O que ele faz",
        "anchor": "key-features"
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
            "text": "O DeLive grava o que o computador reproduz, transforma em texto com um motor local ou na nuvem e ajuda a resumir e pesquisar."
          },
          {
            "type": "plain-terms",
            "text": "Você escolhe um serviço de voz nas configurações, grava enquanto toca uma reunião ou um vídeo e depois lê, corrige e exporta o texto."
          }
        ],
        "items": [
          "Gratuito sob Apache-2.0, desenvolvido por XimilalaXiang no GitHub.",
          "Instaladores para Windows, Macs com Intel e Apple Silicon e Linux.",
          "Três motores locais e onze na nuvem.",
          "Versão estável 2.3.1; a 2.4.0 é beta.",
          "Última atualização encontrada: 16 de dezembro de 2026, portanto sem alerta de abandono."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "As afirmações desta página vêm do desenvolvedor. A PromptQuorum não fez testes de transcrição nem de precisão."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o DeLive",
        "content": "**Se o áudio sai do computador depende do motor escolhido.** Segundo o site, o áudio vai ao provedor escolhido e as transcrições ficam em um banco local.",
        "items": [
          "Pouco destacado: a [tabela de provedores](https://docs.delive.me/guide/providers) não mostra transmissão ao vivo nos três motores locais, que retranscrevem uma janela deslizante; tradução e falantes aparecem em provedores de nuvem.",
          "Problema conhecido (relato de usuário, aberto): na [issue 12](https://github.com/XimilalaXiang/DeLive/issues/12) o texto ao vivo anterior sumia com o whisper.cpp local na versão 2.2.4; o desenvolvedor disse que faria a correção.",
          "Cuidado: as versões para macOS não são assinadas pela Apple e o Windows pode exibir o aviso do SmartScreen. Gravar outras pessoas pode exigir o consentimento delas.",
          "Alternativas: [Meetily](/pt/power-local-llm/meetily-review) para notas de reunião locais, [TranscriptionSuite](/pt/power-local-llm/transcriptionsuite-review) para uma montagem totalmente local.",
          "O que esta página acrescenta: a divisão entre local e nuvem em um só lugar."
        ],
        "note": "Lido em 25 de dezembro de 2026; a PromptQuorum não instalou o DeLive."
      },
      "overview": {
        "id": "what-is-delive",
        "title": "O que é o DeLive?",
        "content": [
          "**O DeLive é um app de desktop em Electron que transcreve o áudio do sistema e arquivos e permite revisar o texto.** Segundo o [README](https://github.com/XimilalaXiang/DeLive), sessões, etiquetas e configurações ficam armazenadas localmente, com backup S3 ou WebDAV opcional.",
          "A área de revisão oferece correção, resumos estruturados, chat, perguntas e mapas mentais por meio de um modelo de IA compatível com OpenAI que você configura. Uma janela flutuante de legendas fica sobre outros apps."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O DeLive é baixado nas releases do GitHub; o site tem um botão para cada sistema.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Windows 10 ou superior",
            "Como obter": "Instalador .exe ou .exe portátil na [página de releases](https://github.com/XimilalaXiang/DeLive/releases)"
          },
          {
            "Opção": "macOS 13 ou superior",
            "Como obter": ".dmg ou .zip para Apple Silicon e Intel ([baixar](https://github.com/XimilalaXiang/DeLive/releases))"
          },
          {
            "Opção": "Linux",
            "Como obter": ".AppImage ou .deb; exige loopback do PulseAudio ([baixar](https://github.com/XimilalaXiang/DeLive/releases))"
          },
          {
            "Opção": "Site",
            "Como obter": "[delive.me](https://delive.me)"
          },
          {
            "Opção": "Documentação",
            "Como obter": "[primeiros passos](https://docs.delive.me/guide/getting-started)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[XimilalaXiang/DeLive](https://github.com/XimilalaXiang/DeLive), Apache-2.0"
          }
        ],
        "note": "A beta 2.4.0 é uma prévia. As notas da versão dizem que no macOS é preciso liberar o app sem assinatura em Privacidade e Segurança."
      },
      "features": {
        "id": "key-features",
        "title": "O que ele faz",
        "content": [
          "**Os recursos a seguir vêm do site e da documentação.**"
        ],
        "items": [
          "**Captura.** Áudio do sistema com mistura de microfone opcional e envio de arquivos de áudio e vídeo.",
          "**Motores locais.** whisper.cpp com programa e modelo gerenciados pelo app; FunASR ou SenseVoice exigem um servidor iniciado por você; um endpoint compatível com OpenAI também conta como local.",
          "**Motores na nuvem.** Soniox, Volcengine, ElevenLabs, Mistral AI, Gladia, Deepgram, AssemblyAI, 60db, Cloudflare Workers AI, SiliconFlow e Groq.",
          "**Exportação.** TXT, Markdown, JSON, SRT, VTT, DOCX, PDF e um cofre do Obsidian.",
          "**Automação.** API REST local, WebSocket e servidor MCP, todos desligados por padrão segundo o README."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Com um motor local, o áudio é processado no seu computador; com um motor na nuvem, ele vai para o provedor.** Segundo o desenvolvedor, as transcrições ficam no banco de dados do app na sua máquina.",
          "A documentação diz que as chaves de API são criptografadas com o chaveiro do sistema e que a API local só escuta neste computador e exige um token. A revisão com IA envia o texto ao serviço de modelo configurado: use um local se o texto não puder sair. A PromptQuorum não inspecionou o tráfego."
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
            "App": "[Meetily](/pt/power-local-llm/meetily-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Freemium / MIT",
            "Principal diferença": "Assistente de reuniões com transcrição ao vivo e resumos via Ollama"
          },
          {
            "App": "[Anarlog](/pt/power-local-llm/anarlog-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Freemium / MIT",
            "Principal diferença": "Bloco de notas de reunião que pode transcrever e resumir localmente no Apple Silicon"
          },
          {
            "App": "[TranscriptionSuite](/pt/power-local-llm/transcriptionsuite-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / GPL-3.0",
            "Principal diferença": "Transcrição totalmente local com falantes e caderno de áudio"
          }
        ],
        "note": "Confira a página de cada app antes de escolher; a PromptQuorum não testou esses apps entre si."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Continua grátis se eu usar um motor na nuvem?",
            "a": "O app é gratuito, mas os provedores de nuvem cobram nas próprias contas; alguns têm cota grátis. Confira os preços antes de gravar sessões longas."
          },
          {
            "q": "Em quais idiomas está a interface?",
            "a": "Inglês, chinês simplificado e coreano, segundo o README."
          },
          {
            "q": "Outro programa pode ler minhas transcrições?",
            "a": "Só se você ativar a API local ou o servidor MCP. A documentação diz que qualquer processo local com o token poderá lê-las."
          },
          {
            "q": "Preciso de placa de vídeo para o whisper.cpp?",
            "a": "A documentação lida não exige nenhuma. A PromptQuorum não testou a velocidade em nenhum hardware."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O DeLive serve para quem quer capturar, legendar e revisar áudio em uma só janela e aceita escolher um motor. Se nada pode sair do computador, restam os três motores locais sem transmissão ao vivo, além de um modelo de IA local para a revisão. A precisão não foi testada aqui."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do DeLive](https://delive.me): recursos e downloads, lido em 25 de dezembro de 2026.",
          "[Documentação do DeLive](https://docs.delive.me/guide/providers): provedores, dados e segurança, lido em 25 de dezembro de 2026.",
          "[DeLive no GitHub](https://github.com/XimilalaXiang/DeLive): README, releases e commits, lido em 25 de dezembro de 2026.",
          "[Issue 12](https://github.com/XimilalaXiang/DeLive/issues/12): relato sobre texto ao vivo que desaparece, lido em 25 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Meetily](/pt/power-local-llm/meetily-review)",
          "[Comparativo de ferramentas locais de voz e áudio](/pt/power-local-llm/local-llm-voice-audio-compared): o guia comparativo desta categoria.",
          "[Diretório de software LLM local](/pt/directory): o catálogo completo de ferramentas de IA local."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "DeLiveレビュー：音声エンジン14種、ローカルは3種",
    "seoTitle": "DeLiveレビュー：音声エンジン14種、ローカルは3種",
    "intro": "DeLiveは、パソコンで再生中の音声や音声・動画ファイルを、選んだ認識エンジンで文字起こしし、AIで見直せる、Apache-2.0の無料デスクトップアプリです。確認した安定版は2.3.1（2026年12月15日）で、2.4.0ベータと最新のコード変更は2026年12月16日です。本レビューはdelive.me、公式ドキュメント、GitHubを2026年12月25日に読んだ内容に基づきます。PromptQuorumはDeLiveをインストールもテストもしていません。",
    "metaDescription": "DeLiveレビュー：クラウドとローカルの認識エンジンを選べる無料の文字起こしアプリ。手元に残るもの、APIキーが必要な機能、制限を整理します。",
    "twitterDescription": "DeLiveレビュー：クラウドとローカルの認識エンジンを選べる無料の文字起こしアプリ。手元に残るもの、APIキーが必要な機能、制限を整理します。",
    "audience": "会議や講義、動画をパソコンで文字起こしし、クラウドなしで何ができるか知りたい人向け。",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "DeLive レビュー",
    "targetKeywords": [
      "DeLive レビュー",
      "delive アプリ",
      "システム音声 文字起こし",
      "ローカル whisper 文字起こし",
      "DeLive whisper.cpp"
    ],
    "current_models_mentioned": [
      "whisper.cpp",
      "FunASR",
      "SenseVoice"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**DeLiveは、システム音声とファイルを文字起こしし、要約や対話もできる無料のアプリです。** **14の認識エンジンのうち自分のパソコンで動くのは3つだけで、残りは各社のアカウントが必要なクラウドサービスです。**",
    "quickAnswerTop": {
      "ja": {
        "question": "DeLiveは完全にオフラインで使えますか。",
        "answer": "一部は使えます。内蔵のwhisper.cppなら認識はローカルで動き、AIによる見直しは接続したOpenAI互換サービスを使います。",
        "bullets": [
          "ローカル：whisper.cpp、FunASR / SenseVoice、OpenAI互換のローカルサーバー。",
          "逐次ストリーミングと話者識別はクラウド依存。",
          "文字起こしはローカルのデータベースに保存。"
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
        "label": "DeLiveをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "DeLiveとは",
        "anchor": "what-is-delive"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "主な機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "競合と代替ツール",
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
            "text": "DeLiveはパソコンの再生音を録り、クラウドかローカルのエンジンで文字にして、要約や検索を助けます。"
          },
          {
            "type": "plain-terms",
            "text": "設定で認識サービスを選び、会議や動画の再生中に録音を開始し、後で読んで直して書き出します。"
          }
        ],
        "items": [
          "Apache-2.0で無料。GitHubのXimilalaXiangが開発。",
          "Windows、IntelとApple SiliconのMac、Linux向けのインストーラーあり。",
          "ローカルエンジン3種、クラウドエンジン11種。",
          "安定版は2.3.1、2.4.0はベータ。",
          "確認できた最新更新は2026年12月16日のため、更新停止の警告はありません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本ページの内容は開発者の説明です。PromptQuorumは文字起こしや精度のテストをしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "DeLiveをインストールする前に",
        "content": "**音声が外に送られるかどうかは、選ぶエンジンで決まります。** 公式サイトによると音声は選んだ事業者に送られ、文字起こしはローカルに残ります。",
        "items": [
          "目立たない点：[提供元の表](https://docs.delive.me/guide/providers)では、ローカル3エンジンに逐次ストリーミングはなく、一定区間を繰り返し認識し直します。翻訳と話者識別はクラウド側の項目です。",
          "既知の問題（利用者の報告、未解決）：[Issue 12](https://github.com/XimilalaXiang/DeLive/issues/12)では、バージョン2.2.4のローカルwhisper.cppで以前の字幕が消えました。開発者は修正予定と回答しています。",
          "注意：macOS版はAppleの署名がなく、WindowsはSmartScreenの警告を出すことがあります。他人の録音には同意が必要な場合があります。",
          "代替：ローカルの議事録なら[Meetily](/ja/power-local-llm/meetily-review)、完全ローカル構成なら[TranscriptionSuite](/ja/power-local-llm/transcriptionsuite-review)。",
          "本ページの追加情報：ローカルとクラウドの区分をまとめています。"
        ],
        "note": "2026年12月25日に確認。PromptQuorumはDeLiveをインストールしていません。"
      },
      "overview": {
        "id": "what-is-delive",
        "title": "DeLiveとは",
        "content": [
          "**DeLiveは、システム音声やファイルを文字起こしし、内容を見直せるElectron製デスクトップアプリです。** [README](https://github.com/XimilalaXiang/DeLive)によると、セッション、タグ、設定はローカル保存で、S3やWebDAVへのバックアップは任意です。",
          "見直し画面では、設定したOpenAI互換のAIモデルで、校正、要約、対話、質問、マインドマップを利用できます。字幕ウィンドウは他のアプリの上に表示されます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**DeLiveはGitHubのリリースから入手します。公式サイトにOS別のボタンがあります。**"
        ],
        "columns": [
          "項目",
          "入手先・内容"
        ],
        "rows": [
          {
            "項目": "Windows 10以降",
            "入手先・内容": "[リリースページ](https://github.com/XimilalaXiang/DeLive/releases)の.exeインストーラーまたはポータブル版"
          },
          {
            "項目": "macOS 13以降",
            "入手先・内容": "Apple SiliconとIntel向けの.dmgか.zip ([ダウンロード](https://github.com/XimilalaXiang/DeLive/releases))"
          },
          {
            "項目": "Linux",
            "入手先・内容": ".AppImageか.deb。PulseAudioのループバックが必要 ([ダウンロード](https://github.com/XimilalaXiang/DeLive/releases))"
          },
          {
            "項目": "公式サイト",
            "入手先・内容": "[delive.me](https://delive.me)"
          },
          {
            "項目": "ドキュメント",
            "入手先・内容": "[はじめに](https://docs.delive.me/guide/getting-started)"
          },
          {
            "項目": "ソースコード",
            "入手先・内容": "[XimilalaXiang/DeLive](https://github.com/XimilalaXiang/DeLive)、Apache-2.0"
          }
        ],
        "note": "2.4.0ベータはプレビュー版です。リリースノートによると、macOSでは未署名アプリを「プライバシーとセキュリティ」で許可します。"
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "content": [
          "**以下は公式サイトとドキュメントに記載の機能です。**"
        ],
        "items": [
          "**録音。** システム音声（マイク合成は任意）と、音声・動画ファイルの読み込み。",
          "**ローカルエンジン。** whisper.cppは本体とモデルをアプリが管理。FunASRやSenseVoiceは自分でサーバーを起動。OpenAI互換の接続先もローカル扱い。",
          "**クラウドエンジン。** Soniox、Volcengine、ElevenLabs、Mistral AI、Gladia、Deepgram、AssemblyAI、60db、Cloudflare Workers AI、SiliconFlow、Groq。",
          "**書き出し。** TXT、Markdown、JSON、SRT、VTT、DOCX、PDF、Obsidian。",
          "**自動化。** ローカルのREST API、WebSocket、MCPサーバー。READMEによると初期状態ですべて無効。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**ローカルエンジンなら音声はパソコン内で処理し、クラウドエンジンなら事業者に送信します。** 開発者によると文字起こしはアプリのデータベースに残ります。",
          "ドキュメントによると、APIキーはOSのキーチェーンで暗号化され、ローカルAPIはこのパソコンだけで待ち受けてトークンを要求します。AIの見直し機能は本文を設定先のモデルに送るため、外に出せない内容はローカルのモデルを使ってください。PromptQuorumは通信を調べていません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応OS",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Meetily](/ja/power-local-llm/meetily-review)",
            "対応OS": "Mac, Windows, Linux",
            "価格・ライセンス": "フリーミアム / MIT",
            "主な違い": "逐次文字起こしとOllama要約の会議アシスタント"
          },
          {
            "アプリ": "[Anarlog](/ja/power-local-llm/anarlog-review)",
            "対応OS": "Mac, Windows, Linux",
            "価格・ライセンス": "フリーミアム / MIT",
            "主な違い": "Apple Siliconでローカル文字起こしと要約ができる会議ノート"
          },
          {
            "アプリ": "[TranscriptionSuite](/ja/power-local-llm/transcriptionsuite-review)",
            "対応OS": "Mac, Windows, Linux",
            "価格・ライセンス": "無料 / GPL-3.0",
            "主な違い": "話者識別と音声ノートを備えた完全ローカルの文字起こし"
          }
        ],
        "note": "選ぶ前に各アプリの公式ページをご確認ください。PromptQuorumはこれらのアプリを比較テストしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "クラウドエンジンを使っても無料ですか。",
            "a": "アプリは無料ですが、クラウド事業者は各自のアカウントで課金します。無料枠がある事業者もあります。長時間録音の前に料金を確認してください。"
          },
          {
            "q": "画面の言語は何がありますか。",
            "a": "READMEによると英語、簡体字中国語、韓国語です。"
          },
          {
            "q": "他のプログラムは文字起こしを読めますか。",
            "a": "ローカルAPIかMCPサーバーを有効にした場合だけです。ドキュメントによると、トークンを持つローカルのプロセスは読み取れます。"
          },
          {
            "q": "whisper.cppにGPUは必要ですか。",
            "a": "確認した資料にGPUの必須条件はありません。PromptQuorumは速度を測定していません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "DeLiveは、録音・字幕・見直しを1つの画面でまとめたい人で、エンジンを選ぶ手間をいとわない人に向きます。何も外に出せない場合は逐次表示のないローカル3エンジンに限られ、見直し機能にはローカルのAIモデルも必要です。精度は本ページでは検証していません。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[DeLive公式サイト](https://delive.me)：機能とダウンロード（2026年12月25日確認）。",
          "[DeLiveドキュメント](https://docs.delive.me/guide/providers)：提供元、データ、セキュリティ（2026年12月25日確認）。",
          "[GitHubのDeLive](https://github.com/XimilalaXiang/DeLive)：README、リリース、コミット（2026年12月25日確認）。",
          "[Issue 12](https://github.com/XimilalaXiang/DeLive/issues/12)：字幕が消えるという利用者報告（2026年12月25日確認）。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Meetilyレビュー](/ja/power-local-llm/meetily-review)",
          "[ローカル音声・オーディオツール比較](/ja/power-local-llm/local-llm-voice-audio-compared)：このカテゴリの比較ガイドです。",
          "[ローカルLLMソフトウェア一覧](/ja/directory)：ローカルAIツールの総合カタログです。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "DeLive 评测：14 个语音引擎仅 3 个本地运行",
    "seoTitle": "DeLive 评测：14 个语音引擎仅 3 个本地运行",
    "intro": "DeLive 是一款 Apache-2.0 许可的免费桌面应用，可把电脑正在播放的声音或音视频文件交给你选择的语音引擎转写，并用 AI 整理。本次查看的稳定版是 2.3.1（2026年12月15日），2.4.0 测试版和最新代码改动日期为2026年12月16日。本评测依据 delive.me、官方文档和 GitHub 项目（2026年12月25日读取）撰写，PromptQuorum 未安装或测试过 DeLive。",
    "metaDescription": "DeLive 评测：可选云端与本地语音引擎的免费转写应用。梳理哪些内容留在本机、哪些需要 API 密钥、本地引擎有哪些限制，以及安装包签名情况。",
    "twitterDescription": "DeLive 评测：可选云端与本地语音引擎的免费转写应用。梳理哪些内容留在本机、哪些需要 API 密钥、本地引擎有哪些限制，以及安装包签名情况。",
    "audience": "在电脑上转写会议、课程或视频，并想知道没有云账号时能做什么的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "DeLive 评测",
    "targetKeywords": [
      "DeLive 评测",
      "delive 应用",
      "系统声音转写",
      "本地 whisper 转写",
      "DeLive whisper.cpp"
    ],
    "current_models_mentioned": [
      "whisper.cpp",
      "FunASR",
      "SenseVoice"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**DeLive 是一款免费的系统声音与文件转写应用，支持摘要和对话。** **14 个语音引擎中只有 3 个在你自己的电脑上运行，其余是需要各自账号的云服务。**",
    "quickAnswerTop": {
      "zh": {
        "question": "DeLive 能完全离线使用吗？",
        "answer": "部分可以。使用内置的 whisper.cpp 时识别在本地完成；AI 整理功能使用你接入的 OpenAI 兼容服务。",
        "bullets": [
          "本地引擎：whisper.cpp、FunASR / SenseVoice、OpenAI 兼容的本地服务。",
          "实时流式和说话人识别依赖云端。",
          "转写内容保存在本地数据库。"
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
        "label": "安装 DeLive 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "DeLive 是什么？",
        "anchor": "what-is-delive"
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
            "text": "DeLive 录下电脑播放的声音，用云端或本地引擎转成文字，并帮助总结和检索。"
          },
          {
            "type": "plain-terms",
            "text": "在设置里选择语音服务，会议或视频播放时开始录音，之后阅读、修正并导出文字。"
          }
        ],
        "items": [
          "Apache-2.0 免费，由 GitHub 上的 XimilalaXiang 开发。",
          "提供 Windows、Intel 与 Apple Silicon Mac、Linux 安装包。",
          "3 个本地引擎，11 个云端引擎。",
          "稳定版 2.3.1；2.4.0 为测试版。",
          "查到的最新更新为2026年12月16日，因此无停更警告。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本页说法来自开发者。PromptQuorum 未做任何转写或准确率测试。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 DeLive 之前",
        "content": "**声音是否离开电脑，取决于你选的引擎。** 官网称音频会发给所选服务商，转写内容保存在本地数据库。",
        "items": [
          "容易忽略：[服务商表格](https://docs.delive.me/guide/providers)显示 3 个本地引擎没有实时流式，而是对滑动窗口反复识别；翻译和说话人识别列在云端服务商下。",
          "已知问题（用户反馈，仍未关闭）：[Issue 12](https://github.com/XimilalaXiang/DeLive/issues/12) 称 2.2.4 版用本地 whisper.cpp 时较早的实时字幕消失，开发者表示计划修复。",
          "注意：macOS 版本未经 Apple 签名，Windows 可能弹出 SmartScreen 提示。录制他人可能需要征得同意。",
          "替代方案：本地会议笔记可选 [Meetily](/zh/power-local-llm/meetily-review)，全本地方案可选 [TranscriptionSuite](/zh/power-local-llm/transcriptionsuite-review)。",
          "本页补充：把本地与云端的划分放在一处。"
        ],
        "note": "2026年12月25日读取；PromptQuorum 未安装 DeLive。"
      },
      "overview": {
        "id": "what-is-delive",
        "title": "DeLive 是什么？",
        "content": [
          "**DeLive 是一款 Electron 桌面应用，用于转写系统声音和文件并整理文字。** [README](https://github.com/XimilalaXiang/DeLive) 称会话、标签和设置保存在本地，S3 或 WebDAV 备份可选。",
          "整理界面通过你配置的 OpenAI 兼容 AI 模型提供校对、结构化摘要、对话、提问和思维导图。悬浮字幕窗保持在其他应用之上。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**DeLive 从 GitHub 发布页下载，官网为各系统提供按钮。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "Windows 10 及以上",
            "获取方式": "[发布页面](https://github.com/XimilalaXiang/DeLive/releases)的 .exe 安装包或便携版"
          },
          {
            "项目": "macOS 13 及以上",
            "获取方式": "Apple Silicon 与 Intel 的 .dmg 或 .zip ([下载](https://github.com/XimilalaXiang/DeLive/releases))"
          },
          {
            "项目": "Linux",
            "获取方式": ".AppImage 或 .deb；需要 PulseAudio 回环支持 ([下载](https://github.com/XimilalaXiang/DeLive/releases))"
          },
          {
            "项目": "官网",
            "获取方式": "[delive.me](https://delive.me)"
          },
          {
            "项目": "文档",
            "获取方式": "[入门指南](https://docs.delive.me/guide/getting-started)"
          },
          {
            "项目": "源代码",
            "获取方式": "[XimilalaXiang/DeLive](https://github.com/XimilalaXiang/DeLive)，Apache-2.0"
          }
        ],
        "note": "2.4.0 为预览测试版。发布说明称 macOS 上需在“隐私与安全性”中允许未签名应用。"
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": [
          "**以下功能来自官网和文档。**"
        ],
        "items": [
          "**采集。** 系统声音（可混入麦克风），也可上传音视频文件。",
          "**本地引擎。** whisper.cpp 的程序和模型由应用管理；FunASR 或 SenseVoice 需自行启动服务；OpenAI 兼容端点也算本地。",
          "**云端引擎。** Soniox、Volcengine、ElevenLabs、Mistral AI、Gladia、Deepgram、AssemblyAI、60db、Cloudflare Workers AI、SiliconFlow、Groq。",
          "**导出。** TXT、Markdown、JSON、SRT、VTT、DOCX、PDF 与 Obsidian 仓库。",
          "**自动化。** 本地 REST API、WebSocket 和 MCP 服务器，README 称默认全部关闭。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**使用本地引擎时音频在本机处理；使用云端引擎时会发送给该服务商。** 开发者称转写内容保存在本机的应用数据库中。",
          "文档称 API 密钥用系统钥匙串加密，本地 API 只在本机监听并要求令牌。AI 整理会把文字发给你配置的模型服务，若内容不能外传请使用本地模型。PromptQuorum 未检查网络流量。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "支持平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Meetily](/zh/power-local-llm/meetily-review)",
            "支持平台": "Mac, Windows, Linux",
            "价格 / 许可证": "免费增值 / MIT",
            "主要区别": "带实时转写和 Ollama 摘要的会议助手"
          },
          {
            "应用": "[Anarlog](/zh/power-local-llm/anarlog-review)",
            "支持平台": "Mac, Windows, Linux",
            "价格 / 许可证": "免费增值 / MIT",
            "主要区别": "可在 Apple Silicon 上本地转写和总结的会议记事本"
          },
          {
            "应用": "[TranscriptionSuite](/zh/power-local-llm/transcriptionsuite-review)",
            "支持平台": "Mac, Windows, Linux",
            "价格 / 许可证": "免费 / GPL-3.0",
            "主要区别": "带说话人识别和音频笔记的全本地转写"
          }
        ],
        "note": "选择前请查看各应用的官方页面；PromptQuorum 未对这些应用做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "用云端引擎还免费吗？",
            "a": "应用免费，但云服务商按各自账号计费，部分有免费额度。长时间录音前请查看价格。"
          },
          {
            "q": "界面支持哪些语言？",
            "a": "README 称支持英语、简体中文和韩语。"
          },
          {
            "q": "其他程序能读取我的转写吗？",
            "a": "只有启用本地 API 或 MCP 服务器后才可以。文档称持有令牌的本地进程都能读取。"
          },
          {
            "q": "运行 whisper.cpp 需要独立显卡吗？",
            "a": "所读文档没有要求。PromptQuorum 未在任何硬件上测试速度。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果想在一个窗口里完成录音、字幕和整理，并愿意挑选引擎，DeLive 值得考虑。若内容完全不能出本机，只能用没有实时流式的 3 个本地引擎，整理功能还需要本地 AI 模型。本页没有测试准确率。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[DeLive 官网](https://delive.me)：功能与下载，2026年12月25日读取。",
          "[DeLive 文档](https://docs.delive.me/guide/providers)：服务商、数据与安全，2026年12月25日读取。",
          "[GitHub 上的 DeLive](https://github.com/XimilalaXiang/DeLive)：README、版本与提交记录，2026年12月25日读取。",
          "[Issue 12](https://github.com/XimilalaXiang/DeLive/issues/12)：关于实时字幕消失的用户反馈，2026年12月25日读取。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Meetily 评测](/zh/power-local-llm/meetily-review)",
          "[本地语音与音频工具对比](/zh/power-local-llm/local-llm-voice-audio-compared)：本类别的对比指南。",
          "[本地 LLM 软件目录](/zh/directory)：本地 AI 工具完整目录。"
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "مراجعة DeLive: 14 محركًا صوتيًا، منها 3 محلية فقط",
    "seoTitle": "مراجعة DeLive: 14 محركًا صوتيًا، منها 3 محلية فقط",
    "intro": "DeLive تطبيق مكتبي مجاني بترخيص Apache-2.0 يفرّغ صوت الحاسوب أو ملفات الصوت والفيديو بمحرك تختاره ويساعد على مراجعة النص بالذكاء الاصطناعي. الإصدار المستقر الذي راجعناه 2.3.1 (15 ديسمبر 2026)، ونسخة 2.4.0 التجريبية وأحدث تعديل في الشيفرة بتاريخ 16 ديسمبر 2026. تعتمد المراجعة على delive.me وتوثيقه ومشروع GitHub التي قُرئت في 25 ديسمبر 2026، ولم تثبّت PromptQuorum التطبيق ولم تختبره.",
    "metaDescription": "مراجعة DeLive: تطبيق تفريغ مجاني بمحركات سحابية ومحلية. ما يبقى على حاسوبك وما يحتاج مفتاح API وحدود المحركات المحلية.",
    "twitterDescription": "مراجعة DeLive: تطبيق تفريغ مجاني بمحركات سحابية ومحلية. ما يبقى على حاسوبك وما يحتاج مفتاح API وحدود المحركات المحلية.",
    "audience": "من يفرّغ الاجتماعات أو المحاضرات أو الفيديو على الحاسوب ويريد معرفة ما يعمل دون حساب سحابي.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة DeLive",
    "targetKeywords": [
      "مراجعة DeLive",
      "تطبيق delive",
      "تفريغ صوت النظام",
      "تفريغ whisper محلي",
      "DeLive whisper.cpp"
    ],
    "current_models_mentioned": [
      "whisper.cpp",
      "FunASR",
      "SenseVoice"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**DeLive مساحة عمل مجانية لتفريغ صوت النظام والملفات مع ملخصات ومحادثة حول النص.** **ثلاثة فقط من محركاته الأربعة عشر تعمل على جهازك، والباقي خدمات سحابية بحسابات خاصة بها.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل DeLive دون اتصال تمامًا؟",
        "answer": "جزئيًا. مع محرك whisper.cpp المدمج يجري التعرّف محليًا، وتستخدم أدوات المراجعة خدمة متوافقة مع OpenAI تربطها أنت.",
        "bullets": [
          "المحركات المحلية: whisper.cpp وFunASR / SenseVoice وخادم محلي متوافق مع OpenAI.",
          "البث الفوري وتمييز المتحدثين يعتمدان على السحابة.",
          "تُحفظ النصوص في قاعدة بيانات محلية."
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
        "label": "قبل تثبيت DeLive",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو DeLive؟",
        "anchor": "what-is-delive"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "key-features"
      },
      {
        "label": "تدفّق البيانات والخصوصية",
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
            "text": "يسجّل DeLive ما يشغّله حاسوبك ويحوّله إلى نص بمحرك سحابي أو محلي ويساعد على تلخيصه والبحث فيه."
          },
          {
            "type": "plain-terms",
            "text": "تختار خدمة صوتية من الإعدادات وتسجّل أثناء الاجتماع أو الفيديو ثم تقرأ النص وتصححه وتصدّره."
          }
        ],
        "items": [
          "مجاني بترخيص Apache-2.0 ويطوّره XimilalaXiang على GitHub.",
          "مثبّتات لـ Windows وأجهزة Mac بمعالجي Intel وApple Silicon وLinux.",
          "ثلاثة محركات محلية وأحد عشر محركًا سحابيًا.",
          "الإصدار المستقر 2.3.1، و2.4.0 نسخة تجريبية.",
          "آخر تحديث وجدناه في 16 ديسمبر 2026، لذا لا ينطبق تحذير توقف المشروع."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "ما ورد هنا هو كلام المطوّر، ولم تجرِ PromptQuorum أي اختبار للتفريغ أو الدقة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت DeLive",
        "content": "**خروج صوتك من الحاسوب من عدمه يتوقف على المحرك الذي تختاره.** يقول الموقع إن الصوت يُرسل إلى المزوّد المختار وتبقى النصوص في قاعدة بيانات محلية.",
        "items": [
          "غير بارز: يبيّن [جدول المزوّدين](https://docs.delive.me/guide/providers) أن المحركات المحلية الثلاثة بلا بث فوري، إذ تعيد تفريغ نافذة متحركة، وتُدرج الترجمة وتمييز المتحدثين لدى مزوّدين سحابيين.",
          "مشكلة معروفة (بلاغ مستخدم ما زال مفتوحًا): في [البلاغ 12](https://github.com/XimilalaXiang/DeLive/issues/12) اختفى النص السابق مع whisper.cpp المحلي في الإصدار 2.2.4، وقال المطوّر إنه يخطط لإصلاحه.",
          "تنبيه: إصدارات macOS غير موقّعة من Apple، وقد يعرض Windows تحذير SmartScreen. وقد يتطلب تسجيل الآخرين موافقتهم.",
          "البدائل: [Meetily](/ar/power-local-llm/meetily-review) لملاحظات الاجتماعات المحلية، و[TranscriptionSuite](/ar/power-local-llm/transcriptionsuite-review) لإعداد محلي بالكامل.",
          "ما تضيفه الصفحة: تقسيم المحلي والسحابي في مكان واحد."
        ],
        "note": "قُرئ في 25 ديسمبر 2026، ولم تثبّت PromptQuorum تطبيق DeLive."
      },
      "overview": {
        "id": "what-is-delive",
        "title": "ما هو DeLive؟",
        "content": [
          "**DeLive تطبيق مكتبي بتقنية Electron يفرّغ صوت النظام والملفات ويتيح مراجعة النص.** وبحسب [ملف README](https://github.com/XimilalaXiang/DeLive) تُخزّن الجلسات والوسوم والإعدادات محليًا، مع نسخ احتياطي اختياري عبر S3 أو WebDAV.",
          "توفّر لوحة المراجعة التصحيح والملخصات المنظمة والمحادثة والأسئلة والخرائط الذهنية عبر نموذج ذكاء اصطناعي متوافق مع OpenAI تضبطه أنت. وتبقى نافذة الترجمة العائمة فوق التطبيقات الأخرى."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**يُنزَّل DeLive من إصدارات GitHub، وفي الموقع زر لكل نظام.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "Windows 10 أو أحدث",
            "طريقة الحصول": "مثبّت .exe أو نسخة محمولة من [صفحة الإصدارات](https://github.com/XimilalaXiang/DeLive/releases)"
          },
          {
            "الخيار": "macOS 13 أو أحدث",
            "طريقة الحصول": "ملف .dmg أو .zip لمعالجي Apple Silicon وIntel ([تنزيل](https://github.com/XimilalaXiang/DeLive/releases))"
          },
          {
            "الخيار": "Linux",
            "طريقة الحصول": ".AppImage أو .deb، ويحتاج إلى PulseAudio loopback ([تنزيل](https://github.com/XimilalaXiang/DeLive/releases))"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[delive.me](https://delive.me)"
          },
          {
            "الخيار": "التوثيق",
            "طريقة الحصول": "[البدء](https://docs.delive.me/guide/getting-started)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[XimilalaXiang/DeLive](https://github.com/XimilalaXiang/DeLive)، Apache-2.0"
          }
        ],
        "note": "نسخة 2.4.0 التجريبية معاينة. وتقول ملاحظات الإصدار إن على مستخدمي macOS السماح للتطبيق غير الموقّع من «الخصوصية والأمان»."
      },
      "features": {
        "id": "key-features",
        "title": "ماذا يفعل",
        "content": [
          "**الميزات التالية مأخوذة من الموقع والتوثيق.**"
        ],
        "items": [
          "**الالتقاط.** صوت النظام مع مزج اختياري للميكروفون، ورفع ملفات الصوت والفيديو.",
          "**المحركات المحلية.** يدير التطبيق برنامج whisper.cpp ونموذجه، ويحتاج FunASR أو SenseVoice إلى خادم تشغّله، وتُعد نقطة الوصول المتوافقة مع OpenAI محلية أيضًا.",
          "**المحركات السحابية.** Soniox وVolcengine وElevenLabs وMistral AI وGladia وDeepgram وAssemblyAI و60db وCloudflare Workers AI وSiliconFlow وGroq.",
          "**التصدير.** TXT وMarkdown وJSON وSRT وVTT وDOCX وPDF ومخزن Obsidian.",
          "**الأتمتة.** واجهة REST محلية وWebSocket وخادم MCP، وكلها متوقفة افتراضيًا بحسب README."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفّق البيانات والخصوصية",
        "content": [
          "**مع المحرك المحلي يُعالَج الصوت على حاسوبك، ومع المحرك السحابي يُرسل إلى المزوّد.** ويقول المطوّر إن النصوص تبقى في قاعدة بيانات التطبيق على جهازك.",
          "يذكر التوثيق أن مفاتيح API تُشفَّر بسلسلة مفاتيح النظام وأن الواجهة المحلية تستمع على هذا الحاسوب فقط وتطلب رمزًا. وترسل أدوات المراجعة النص إلى خدمة النموذج التي تضبطها، فاستخدم نموذجًا محليًا إن وجب أن يبقى النص لديك. ولم تفحص PromptQuorum حركة البيانات."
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
            "التطبيق": "[Meetily](/ar/power-local-llm/meetily-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني مع خيارات مدفوعة / MIT",
            "الفرق الأساسي": "مساعد اجتماعات بتفريغ فوري وملخصات عبر Ollama"
          },
          {
            "التطبيق": "[Anarlog](/ar/power-local-llm/anarlog-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني مع خيارات مدفوعة / MIT",
            "الفرق الأساسي": "دفتر اجتماعات يمكنه التفريغ والتلخيص محليًا على Apple Silicon"
          },
          {
            "التطبيق": "[TranscriptionSuite](/ar/power-local-llm/transcriptionsuite-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / GPL-3.0",
            "الفرق الأساسي": "تفريغ محلي بالكامل مع تمييز المتحدثين ودفتر صوتي"
          }
        ],
        "note": "راجع صفحة كل تطبيق قبل الاختيار؛ لم تختبر PromptQuorum هذه التطبيقات مقارنةً ببعضها."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يبقى مجانيًا مع محرك سحابي؟",
            "a": "التطبيق مجاني، لكن المزوّدين السحابيين يحاسبونك على حساباتهم وبعضهم يقدم حصة مجانية. راجع الأسعار قبل التسجيلات الطويلة."
          },
          {
            "q": "ما لغات الواجهة؟",
            "a": "الإنجليزية والصينية المبسطة والكورية بحسب README."
          },
          {
            "q": "هل يستطيع برنامج آخر قراءة نصوصي؟",
            "a": "فقط إذا فعّلت الواجهة المحلية أو خادم MCP، ويقول التوثيق إن أي عملية محلية تملك الرمز تستطيع القراءة حينها."
          },
          {
            "q": "هل يحتاج whisper.cpp إلى بطاقة رسوميات؟",
            "a": "لا يشترط التوثيق الذي قرأناه ذلك، ولم تختبر PromptQuorum السرعة على أي عتاد."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب DeLive من يريد الالتقاط والترجمة المباشرة والمراجعة في نافذة واحدة ولا يمانع اختيار المحرك. وإذا لم يجز أن يغادر شيء الحاسوب فلن يتبقى سوى المحركات المحلية الثلاثة دون بث فوري، مع حاجة إلى نموذج محلي للمراجعة. ولم تُختبر الدقة هنا."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع DeLive](https://delive.me): الميزات والتنزيلات، قُرئ في 25 ديسمبر 2026.",
          "[توثيق DeLive](https://docs.delive.me/guide/providers): المزوّدون والبيانات والأمان، قُرئ في 25 ديسمبر 2026.",
          "[DeLive على GitHub](https://github.com/XimilalaXiang/DeLive): README والإصدارات والتعديلات، قُرئ في 25 ديسمبر 2026.",
          "[البلاغ 12](https://github.com/XimilalaXiang/DeLive/issues/12): بلاغ مستخدم عن اختفاء النص الفوري، قُرئ في 25 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Meetily](/ar/power-local-llm/meetily-review)",
          "[مقارنة أدوات الصوت المحلية](/ar/power-local-llm/local-llm-voice-audio-compared): دليل المقارنة لهذه الفئة.",
          "[دليل برامج LLM المحلية](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "DeLive 리뷰: 음성 엔진 14개, 로컬은 3개",
    "seoTitle": "DeLive 리뷰: 음성 엔진 14개, 로컬은 3개",
    "intro": "DeLive는 컴퓨터에서 재생되는 소리나 음성·영상 파일을 선택한 인식 엔진으로 받아쓰고 AI로 검토할 수 있는 Apache-2.0 무료 데스크톱 앱입니다. 확인한 안정 버전은 2.3.1(2026년 12월 15일)이며 2.4.0 베타와 최신 코드 변경은 2026년 12월 16일입니다. 이 리뷰는 2026년 12월 25일에 읽은 delive.me, 문서, GitHub 프로젝트를 바탕으로 하며 PromptQuorum은 DeLive를 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "DeLive 리뷰: 클라우드와 로컬 인식 엔진을 고르는 무료 받아쓰기 앱. 컴퓨터에 남는 것, API 키가 필요한 기능, 로컬 엔진의 한계를 정리합니다.",
    "twitterDescription": "DeLive 리뷰: 클라우드와 로컬 인식 엔진을 고르는 무료 받아쓰기 앱. 컴퓨터에 남는 것, API 키가 필요한 기능, 로컬 엔진의 한계를 정리합니다.",
    "audience": "컴퓨터로 회의, 강의, 영상을 받아쓰며 클라우드 계정 없이 무엇이 되는지 알고 싶은 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "DeLive 리뷰",
    "targetKeywords": [
      "DeLive 리뷰",
      "delive 앱",
      "시스템 소리 받아쓰기",
      "로컬 whisper 받아쓰기",
      "DeLive whisper.cpp"
    ],
    "current_models_mentioned": [
      "whisper.cpp",
      "FunASR",
      "SenseVoice"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**DeLive는 시스템 소리와 파일을 받아쓰고 요약과 대화를 지원하는 무료 작업 공간입니다.** **음성 엔진 14개 중 내 컴퓨터에서 실행되는 것은 3개뿐이며 나머지는 각자의 계정이 필요한 클라우드 서비스입니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "DeLive는 완전히 오프라인으로 쓸 수 있습니까?",
        "answer": "일부는 가능합니다. 내장 whisper.cpp를 쓰면 인식은 로컬에서 이루어지고, AI 검토 도구는 연결한 OpenAI 호환 서비스를 사용합니다.",
        "bullets": [
          "로컬 엔진: whisper.cpp, FunASR / SenseVoice, OpenAI 호환 로컬 서버.",
          "실시간 스트리밍과 화자 구분은 클라우드에 의존합니다.",
          "받아쓰기 결과는 로컬 데이터베이스에 저장됩니다."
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
        "label": "DeLive 설치 전 확인 사항",
        "anchor": "before-you-install"
      },
      {
        "label": "DeLive란 무엇입니까?",
        "anchor": "what-is-delive"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "주요 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "경쟁 도구와 대안",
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
            "text": "DeLive는 컴퓨터에서 재생되는 소리를 녹음해 클라우드나 로컬 엔진으로 글로 바꾸고 요약과 검색을 돕습니다."
          },
          {
            "type": "plain-terms",
            "text": "설정에서 음성 서비스를 고르고 회의나 영상이 재생되는 동안 녹음한 뒤, 글을 읽고 고쳐 내보냅니다."
          }
        ],
        "items": [
          "Apache-2.0 무료이며 GitHub의 XimilalaXiang이 개발합니다.",
          "Windows, Intel 및 Apple Silicon Mac, Linux용 설치 파일이 있습니다.",
          "로컬 엔진 3개, 클라우드 엔진 11개.",
          "안정 버전은 2.3.1이며 2.4.0은 베타입니다.",
          "확인한 최신 업데이트는 2026년 12월 16일이므로 방치 경고는 없습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 페이지의 내용은 개발자의 설명입니다. PromptQuorum은 받아쓰기나 정확도 테스트를 하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "DeLive 설치 전 확인 사항",
        "content": "**음성이 컴퓨터를 벗어나는지는 선택한 엔진에 달려 있습니다.** 공식 사이트는 음성이 선택한 제공업체로 전송되고 받아쓰기는 로컬 데이터베이스에 남는다고 밝힙니다.",
        "items": [
          "눈에 잘 띄지 않는 점: [제공업체 표](https://docs.delive.me/guide/providers)에서 로컬 엔진 3개는 실시간 스트리밍이 없고 이동 구간을 반복해서 다시 인식합니다. 번역과 화자 구분은 클라우드 항목입니다.",
          "알려진 문제(사용자 보고, 미해결): [이슈 12](https://github.com/XimilalaXiang/DeLive/issues/12)에서 2.2.4 버전의 로컬 whisper.cpp 사용 중 이전 실시간 자막이 사라졌고, 개발자는 수정 예정이라고 답했습니다.",
          "주의: macOS 버전은 Apple 서명이 없고 Windows는 SmartScreen 경고를 띄울 수 있습니다. 다른 사람을 녹음하려면 동의가 필요할 수 있습니다.",
          "대안: 로컬 회의 노트는 [Meetily](/ko/power-local-llm/meetily-review), 완전 로컬 구성은 [TranscriptionSuite](/ko/power-local-llm/transcriptionsuite-review).",
          "이 페이지가 더하는 내용: 로컬과 클라우드의 구분을 한곳에 정리했습니다."
        ],
        "note": "2026년 12월 25일 확인. PromptQuorum은 DeLive를 설치하지 않았습니다."
      },
      "overview": {
        "id": "what-is-delive",
        "title": "DeLive란 무엇입니까?",
        "content": [
          "**DeLive는 시스템 소리와 파일을 받아쓰고 글을 검토하는 Electron 데스크톱 앱입니다.** [README](https://github.com/XimilalaXiang/DeLive)에 따르면 세션, 태그, 설정은 로컬에 저장되며 S3나 WebDAV 백업은 선택 사항입니다.",
          "검토 화면은 직접 설정한 OpenAI 호환 AI 모델로 교정, 구조화 요약, 대화, 질문, 마인드맵을 제공합니다. 떠 있는 자막 창은 다른 앱 위에 유지됩니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "content": [
          "**DeLive는 GitHub 릴리스에서 내려받으며 공식 사이트에 운영체제별 버튼이 있습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Windows 10 이상",
            "받는 방법": "[릴리스 페이지](https://github.com/XimilalaXiang/DeLive/releases)의 .exe 설치 파일 또는 휴대용 .exe"
          },
          {
            "항목": "macOS 13 이상",
            "받는 방법": "Apple Silicon 및 Intel용 .dmg 또는 .zip ([다운로드](https://github.com/XimilalaXiang/DeLive/releases))"
          },
          {
            "항목": "Linux",
            "받는 방법": ".AppImage 또는 .deb. PulseAudio 루프백 지원 필요 ([다운로드](https://github.com/XimilalaXiang/DeLive/releases))"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[delive.me](https://delive.me)"
          },
          {
            "항목": "문서",
            "받는 방법": "[시작하기](https://docs.delive.me/guide/getting-started)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[XimilalaXiang/DeLive](https://github.com/XimilalaXiang/DeLive), Apache-2.0"
          }
        ],
        "note": "2.4.0 베타는 미리보기입니다. 릴리스 노트에 따르면 macOS에서는 서명 없는 앱을 개인정보 보호 및 보안에서 허용해야 합니다."
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "content": [
          "**다음 기능은 공식 사이트와 문서에서 확인한 것입니다.**"
        ],
        "items": [
          "**캡처.** 마이크 혼합을 선택할 수 있는 시스템 소리와 음성·영상 파일 업로드.",
          "**로컬 엔진.** whisper.cpp는 프로그램과 모델을 앱이 관리합니다. FunASR이나 SenseVoice는 직접 서버를 실행해야 하며, OpenAI 호환 엔드포인트도 로컬로 분류됩니다.",
          "**클라우드 엔진.** Soniox, Volcengine, ElevenLabs, Mistral AI, Gladia, Deepgram, AssemblyAI, 60db, Cloudflare Workers AI, SiliconFlow, Groq.",
          "**내보내기.** TXT, Markdown, JSON, SRT, VTT, DOCX, PDF, Obsidian 저장소.",
          "**자동화.** 로컬 REST API, WebSocket, MCP 서버이며 README에 따르면 모두 기본적으로 꺼져 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**로컬 엔진을 쓰면 음성이 컴퓨터에서 처리되고, 클라우드 엔진을 쓰면 해당 업체로 전송됩니다.** 개발자는 받아쓰기 결과가 컴퓨터의 앱 데이터베이스에 남는다고 설명합니다.",
          "문서에 따르면 API 키는 운영체제 키체인으로 암호화되고, 로컬 API는 이 컴퓨터에서만 수신하며 토큰을 요구합니다. AI 검토 기능은 글을 설정한 모델 서비스로 보내므로 외부로 나가면 안 되는 내용은 로컬 모델을 사용하십시오. PromptQuorum은 트래픽을 확인하지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "앱",
          "지원 플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Meetily](/ko/power-local-llm/meetily-review)",
            "지원 플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "부분 유료 / MIT",
            "주요 차이": "실시간 받아쓰기와 Ollama 요약을 제공하는 회의 도우미"
          },
          {
            "앱": "[Anarlog](/ko/power-local-llm/anarlog-review)",
            "지원 플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "부분 유료 / MIT",
            "주요 차이": "Apple Silicon에서 로컬 받아쓰기와 요약이 가능한 회의 노트"
          },
          {
            "앱": "[TranscriptionSuite](/ko/power-local-llm/transcriptionsuite-review)",
            "지원 플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / GPL-3.0",
            "주요 차이": "화자 구분과 음성 노트를 갖춘 완전 로컬 받아쓰기"
          }
        ],
        "note": "선택하기 전에 각 앱의 공식 페이지를 확인하시기 바랍니다. PromptQuorum은 이 앱들을 서로 비교 테스트하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "클라우드 엔진을 써도 무료입니까?",
            "a": "앱은 무료지만 클라우드 업체는 각자 계정으로 요금을 청구하며 일부는 무료 한도가 있습니다. 긴 녹음 전에 요금을 확인하십시오."
          },
          {
            "q": "화면 언어는 무엇이 있습니까?",
            "a": "README에 따르면 영어, 중국어 간체, 한국어입니다."
          },
          {
            "q": "다른 프로그램이 내 받아쓰기를 읽을 수 있습니까?",
            "a": "로컬 API나 MCP 서버를 켠 경우에만 가능합니다. 문서에 따르면 토큰을 가진 로컬 프로세스는 읽을 수 있습니다."
          },
          {
            "q": "whisper.cpp에 그래픽 카드가 필요합니까?",
            "a": "확인한 문서에는 그래픽 카드 요건이 없습니다. PromptQuorum은 어떤 하드웨어에서도 속도를 측정하지 않았습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "DeLive는 녹음, 자막, 검토를 한 창에서 처리하려 하고 엔진 선택을 감수할 수 있는 분께 적합합니다. 아무것도 컴퓨터를 벗어나면 안 된다면 실시간 스트리밍이 없는 로컬 엔진 3개만 쓸 수 있고 검토에는 로컬 AI 모델도 필요합니다. 정확도는 여기서 테스트하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[DeLive 웹사이트](https://delive.me): 기능과 다운로드, 2026년 12월 25일 확인.",
          "[DeLive 문서](https://docs.delive.me/guide/providers): 제공업체, 데이터, 보안, 2026년 12월 25일 확인.",
          "[GitHub의 DeLive](https://github.com/XimilalaXiang/DeLive): README, 릴리스, 커밋, 2026년 12월 25일 확인.",
          "[이슈 12](https://github.com/XimilalaXiang/DeLive/issues/12): 실시간 자막이 사라진다는 사용자 보고, 2026년 12월 25일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Meetily 리뷰](/ko/power-local-llm/meetily-review)",
          "[로컬 음성·오디오 도구 비교](/ko/power-local-llm/local-llm-voice-audio-compared): 이 분야의 비교 가이드입니다.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  }
}
