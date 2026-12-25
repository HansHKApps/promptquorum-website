// VidBee Review
// Slug: vidbee-review
// Companion to: rescript-review, smartsub-review, funclip-review
// Sources (all read 2026-12-25, no hands-on testing): vidbee.org (home, download, docs: transcribe, AI prompts, FAQ; pricing,
// privacy updated 2026-09-05, terms, about), the nexmoe/VidBee README and source at v2.6.1. Prices: vendor-billed VidBee Cloud in USD.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://vidbee.org",
    "nugget": {
      "angle": "analytics setting",
      "fact": "In the v2.6.1 source code the setting enableAnalytics defaults to true; the privacy policy says optional app analytics can be turned off in Settings.",
      "sourceUrl": "https://github.com/nexmoe/VidBee/blob/v2.6.1/apps/desktop/src/shared/types/index.ts",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "VidBee: Check the Analytics Setting Before You Start",
    "seoTitle": "VidBee: Check the Analytics Setting Before You Start",
    "intro": "[VidBee](https://vidbee.org) is a free, MIT-licensed desktop app for Windows, macOS and Linux that downloads video and audio and turns it into searchable transcripts on your own computer. The current published release is 2.6.1 (13 December 2026). This review is based on the official site, documentation, privacy policy and source code, read on 25 December 2026; PromptQuorum has not installed or tested VidBee.",
    "metaDescription": "VidBee 2.6.1: free downloader with local transcription. Read about the analytics setting, where AI prompts send text and what the paid Cloud adds.",
    "twitterDescription": "VidBee downloads media and transcribes it locally. Its analytics setting is on by default in the 2.6.1 source. What to check first.",
    "audience": "People who want to download and transcribe video or audio on their own computer and need to know what leaves it.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "VidBee review",
    "targetKeywords": [
      "vidbee review",
      "is vidbee safe",
      "vidbee transcription",
      "vidbee cloud price",
      "vidbee local ai",
      "vidbee analytics"
    ],
    "current_models_mentioned": [
      "Whisper",
      "SenseVoice",
      "Parakeet",
      "Qwen3-ASR"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "x64 PC"
    ],
    "leadAnswerBlock": "**VidBee is a free desktop downloader that transcribes speech on your own computer.** **Open Settings first: in the 2.6.1 source code, app analytics is switched on by default.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does VidBee send data from my computer?",
        "answer": "Speech recognition runs locally, per the [documentation](https://vidbee.org/docs/transcribe/); optional analytics and the AI provider you choose can receive data.",
        "bullets": [
          "Turn off the analytics setting (\"Help improve VidBee\") if you do not want it.",
          "Choose Ollama or LM Studio to keep AI prompts on your computer.",
          "Download only media you have the right to access."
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
        "label": "Before You Install VidBee",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is VidBee?",
        "anchor": "what-is-vidbee"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features Confirmed by the Sources",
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
        "label": "Limits and Open Points",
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
            "text": "VidBee is an open-source app that saves video and audio from supported sites and creates searchable transcripts with local speech models."
          },
          {
            "type": "plain-terms",
            "text": "You paste a link or add a file, VidBee saves it and writes down what is said on your own machine, and you can ask an AI model about the text."
          }
        ],
        "items": [
          "Release 2.6.1 is dated 13 December 2026; the latest commit on the main branch is from 14 December 2026.",
          "Local transcription with Whisper, SenseVoice, Parakeet or Qwen3-ASR; the [docs](https://vidbee.org/docs/transcribe/) say audio is not sent to a cloud speech service.",
          "AI prompts send the transcript to the provider you pick; a local one such as Ollama keeps it on your machine.",
          "Optional VidBee Cloud plans start at $5 a month; the desktop app is free.",
          "License MIT; the privacy policy names Nexmoe, a sole trader, without a country."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the VidBee website, documentation, privacy policy and source code read on 25 December 2026. PromptQuorum has not installed, run or benchmarked VidBee."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install VidBee",
        "content": "**Check the analytics setting, the AI provider and the rights to your downloads.**",
        "items": [
          "Not on the front page: in the [2.6.1 settings source](https://github.com/nexmoe/VidBee/blob/v2.6.1/apps/desktop/src/shared/types/index.ts) the analytics flag defaults to true, and the desktop code loads Google Analytics and error reporting behind that switch. This is a reading of the source, not an observed test.",
          "The [privacy policy](https://vidbee.org/privacy/) says optional app analytics can be turned off in Settings and names Rybbit for website and app analytics.",
          "macOS: the project [FAQ](https://vidbee.org/docs/faq/) gives a terminal command for the \"file is damaged\" message.",
          "The download page listed version 2.6.0 when we checked, while the latest published release was 2.6.1.",
          "What this page adds: the analytics default, the data paths and alternatives in one place."
        ],
        "note": "Read on 25 December 2026; settings and policies can change between releases."
      },
      "overview": {
        "id": "what-is-vidbee",
        "title": "What Is VidBee?",
        "content": [
          "**VidBee is a queue for media: you add links or local files, it downloads them with yt-dlp and FFmpeg and keeps a library.** The project says it supports more than 1000 sites and RSS subscriptions, and does not support DRM-protected content.",
          "Transcripts are searchable, labelled by speaker and linked to playback. The transcript library is marked experimental in the documentation."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**VidBee is a free download from the official site or GitHub releases.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Windows",
            "How to get it": "[Installer, portable version or Microsoft Store](https://vidbee.org/download/), Windows 10 or later"
          },
          {
            "Option": "Mac",
            "How to get it": "[Disk image for Apple Silicon or Intel](https://vidbee.org/download/)"
          },
          {
            "Option": "Linux",
            "How to get it": "[AppImage or deb package](https://vidbee.org/download/)"
          },
          {
            "Option": "Website",
            "How to get it": "[vidbee.org](https://vidbee.org)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[vidbee.org/privacy](https://vidbee.org/privacy/)"
          },
          {
            "Option": "Source code",
            "How to get it": "[nexmoe/VidBee](https://github.com/nexmoe/VidBee)"
          }
        ],
        "note": "The [pricing page](https://vidbee.org/pricing/) lists free on-device transcription and your own AI keys. The paid VidBee Cloud plans are billed in US dollars from $5 a month. The download page says there is no official Android or iOS app."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**These items come from the official documentation; none was tested here.**"
        ],
        "items": [
          "**Local speech-to-text** in more than 100 languages with Whisper-family models.",
          "**Speaker labels** with automatic or fixed speaker count.",
          "**AI prompts** for summaries, FAQs, mind maps and translation with cloud or local providers.",
          "**Export** as text, Markdown, subtitles or a video with captions.",
          "**Downloads and subscriptions** with queue, playlists, channels and RSS."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The documentation says speech recognition runs on your computer and works offline after the first model download.** AI prompts are different: the prompt and transcript go to the provider you selected, per the [AI prompts page](https://vidbee.org/docs/ai-prompts/).",
          "The privacy policy says the desktop app does not upload downloads or media libraries unless you send material to VidBee Cloud. Optional analytics can be turned off in Settings."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the developer's statements and our reading of the source. PromptQuorum has not inspected network traffic."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**People who collect interviews, talks or podcasts** and want searchable text on their own machine.",
          "**Users of Ollama or LM Studio** who want summaries without a cloud model.",
          "**Those willing to check settings** before first use."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limits and Open Points",
        "items": [
          "**Model size and speed.** The docs run one transcription job at a time by default and recommend model size by computer.",
          "**Accuracy.** The project's own documentation shows recognition mistakes in a short check; read transcripts against the audio.",
          "**Site changes.** Downloaders depend on third-party sites, which can change and break downloads.",
          "**Legal limits.** The terms require lawful use; copyright and platform rules still apply to what you download."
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
            "App": "[Rescript](/power-local-llm/rescript-review)",
            "Platforms": "Mac, Windows, Linux, web",
            "Price / license": "Free for noncommercial use / PolyForm Noncommercial",
            "Key difference": "Transcript-based video editing"
          },
          {
            "App": "[SmartSub](/power-local-llm/smartsub-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Focused on subtitle generation"
          },
          {
            "App": "[FunClip](/power-local-llm/funclip-review)",
            "Platforms": "Web",
            "Price / license": "Free / MIT",
            "Key difference": "Web interface for clipping by transcript"
          }
        ],
        "note": "Compare current terms on each page; none of these was tested side by side."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is VidBee free?",
            "a": "Yes for the desktop app. VidBee Cloud is an optional paid service."
          },
          {
            "q": "Can it run without the internet?",
            "a": "Transcription can, after the models are downloaded. Downloading media and cloud AI need a connection."
          },
          {
            "q": "Is it legal to use?",
            "a": "The software is open source; whether a particular download is allowed depends on your rights, the platform terms and local law."
          },
          {
            "q": "Is there a mobile app?",
            "a": "Not an official one, per the download page."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "VidBee combines a downloader with local transcription and speaker labels, at no cost for the desktop app. Before first use, decide about analytics and pick a local AI provider if the transcripts are sensitive. The transcript library is still marked experimental."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[vidbee.org](https://vidbee.org) — official site",
          "[vidbee.org/docs/transcribe](https://vidbee.org/docs/transcribe/) — local transcription",
          "[vidbee.org/docs/ai-prompts](https://vidbee.org/docs/ai-prompts/) — providers and prompts",
          "[VidBee 2.6.1](https://github.com/nexmoe/VidBee/releases/tag/v2.6.1) — release",
          "[Privacy policy](https://vidbee.org/privacy/) — updated 5 September 2026",
          "[Settings source](https://github.com/nexmoe/VidBee/blob/v2.6.1/apps/desktop/src/shared/types/index.ts) — analytics default in 2.6.1",
          "[Pricing](https://vidbee.org/pricing/) — Cloud plans"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Rescript Review](/power-local-llm/rescript-review) — transcript-based editing",
          "[SmartSub Review](/power-local-llm/smartsub-review) — subtitle generation",
          "[FunClip Review](/power-local-llm/funclip-review) — clipping by transcript",
          "[Local AI Software Directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle","author":authorRef(),
      "headline": "VidBee: Check the Analytics Setting Before You Start",
      "description": "VidBee 2.6.1: free downloader with local transcription. Read about the analytics setting, where AI prompts send text and what the paid Cloud adds.",
      "url": "https://www.promptquorum.com/power-local-llm/vidbee-review",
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
        "audienceType": "People who download and transcribe video and audio"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "VidBee"
        },
        {
          "@type": "Thing",
          "name": "Speech to text"
        },
        {
          "@type": "Thing",
          "name": "Video download"
        },
        {
          "@type": "Thing",
          "name": "Local AI"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/vidbee-review"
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
          "name": "VidBee Review",
          "item": "https://www.promptquorum.com/power-local-llm/vidbee-review"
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
    "title": "VidBee: Prüfen Sie zuerst die Analyse-Einstellung",
    "seoTitle": "VidBee: Prüfen Sie zuerst die Analyse-Einstellung",
    "intro": "[VidBee](https://vidbee.org) ist eine kostenlose Desktop-App unter MIT-Lizenz für Windows, macOS und Linux, die Video und Audio herunterlädt und auf dem eigenen Rechner durchsuchbare Transkripte erstellt. Aktuell veröffentlicht ist Version 2.6.1 (13. Dezember 2026). Grundlage sind Website, Dokumentation, Datenschutzerklärung und Quellcode, gelesen am 25. Dezember 2026; PromptQuorum hat VidBee nicht installiert oder getestet.",
    "metaDescription": "VidBee 2.6.1: kostenloser Downloader mit lokaler Transkription. Zur Analyse-Einstellung, wohin KI-Prompts Text senden und was die Cloud kostet.",
    "twitterDescription": "VidBee lädt Medien und transkribiert lokal. Im Quellcode von 2.6.1 ist die Analyse standardmäßig eingeschaltet. Das sollten Sie prüfen.",
    "audience": "Für alle, die Video oder Audio auf dem eigenen Rechner herunterladen und transkribieren wollen und wissen müssen, was ihn verlässt.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "VidBee Test",
    "targetKeywords": [
      "vidbee test",
      "ist vidbee sicher",
      "vidbee transkription",
      "vidbee cloud preis",
      "vidbee lokale ki",
      "vidbee analyse"
    ],
    "current_models_mentioned": [
      "Whisper",
      "SenseVoice",
      "Parakeet",
      "Qwen3-ASR"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "x64 PC"
    ],
    "leadAnswerBlock": "**VidBee ist ein kostenloser Desktop-Downloader, der Sprache auf Ihrem Rechner transkribiert.** **Öffnen Sie zuerst die Einstellungen: Im Quellcode von 2.6.1 ist die App-Analyse standardmäßig eingeschaltet.**",
    "quickAnswerTop": {
      "de": {
        "question": "Sendet VidBee Daten von meinem Rechner?",
        "answer": "Die Spracherkennung läuft laut [Dokumentation](https://vidbee.org/docs/transcribe/) lokal; die optionale Analyse und der gewählte KI-Anbieter können Daten erhalten.",
        "bullets": [
          "Schalten Sie die Analyse („Help improve VidBee“) aus, wenn Sie sie nicht möchten.",
          "Wählen Sie Ollama oder LM Studio, damit KI-Prompts auf dem Rechner bleiben.",
          "Laden Sie nur Medien herunter, für die Sie die Rechte haben."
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
        "label": "Bevor Sie VidBee installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist VidBee?",
        "anchor": "what-is-vidbee"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Durch Quellen belegte Funktionen",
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
        "label": "Grenzen und offene Punkte",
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
            "text": "VidBee ist eine Open-Source-App, die Video und Audio von unterstützten Seiten speichert und mit lokalen Sprachmodellen durchsuchbare Transkripte erzeugt."
          },
          {
            "type": "plain-terms",
            "text": "Sie fügen einen Link oder eine Datei ein, VidBee speichert sie, schreibt das Gesprochene auf dem eigenen Gerät mit, und Sie können ein KI-Modell zum Text befragen."
          }
        ],
        "items": [
          "Version 2.6.1 ist vom 13. Dezember 2026; der letzte Commit im Hauptzweig vom 14. Dezember 2026.",
          "Lokale Transkription mit Whisper, SenseVoice, Parakeet oder Qwen3-ASR; laut [Doku](https://vidbee.org/docs/transcribe/) geht das Audio an keinen Cloud-Sprachdienst.",
          "KI-Prompts senden das Transkript an den gewählten Anbieter; ein lokaler wie Ollama behält es auf dem Rechner.",
          "Optionale VidBee-Cloud-Tarife beginnen bei $5 im Monat; die Desktop-App ist kostenlos.",
          "Lizenz MIT; die Datenschutzerklärung nennt Nexmoe als Einzelunternehmer, ohne Land."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage: Website, Dokumentation, Datenschutzerklärung und Quellcode von VidBee, gelesen am 25. Dezember 2026. PromptQuorum hat VidBee nicht installiert, ausgeführt oder vermessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie VidBee installieren",
        "content": "**Prüfen Sie die Analyse-Einstellung, den KI-Anbieter und Ihre Rechte an den Downloads.**",
        "items": [
          "Nicht auf der Startseite: Im [Einstellungscode von 2.6.1](https://github.com/nexmoe/VidBee/blob/v2.6.1/apps/desktop/src/shared/types/index.ts) steht die Analyse standardmäßig auf ein, und der Desktop-Code lädt Google Analytics und Fehlerberichte hinter diesem Schalter. Das ist eine Lektüre des Quellcodes, kein beobachteter Test.",
          "Laut [Datenschutzerklärung](https://vidbee.org/privacy/) lässt sich die optionale App-Analyse in den Einstellungen abschalten; für Website- und App-Analyse wird Rybbit genannt.",
          "macOS: Die [FAQ](https://vidbee.org/docs/faq/) des Projekts nennen einen Terminalbefehl für die Meldung „Datei ist beschädigt“.",
          "Die Downloadseite zeigte bei unserer Prüfung Version 2.6.0, die zuletzt veröffentlichte Version war 2.6.1.",
          "Was diese Seite ergänzt: Analyse-Voreinstellung, Datenwege und Alternativen an einer Stelle."
        ],
        "note": "Gelesen am 25. Dezember 2026; Einstellungen und Richtlinien können sich zwischen Versionen ändern."
      },
      "overview": {
        "id": "what-is-vidbee",
        "title": "Was ist VidBee?",
        "content": [
          "**VidBee ist eine Warteschlange für Medien: Sie fügen Links oder lokale Dateien hinzu, die App lädt sie mit yt-dlp und FFmpeg und führt eine Bibliothek.** Laut Projekt werden über 1000 Seiten und RSS-Abos unterstützt, DRM-geschützte Inhalte nicht.",
          "Transkripte sind durchsuchbar, nach Sprechern markiert und mit der Wiedergabe verknüpft. Die Transkriptbibliothek ist in der Dokumentation als experimentell gekennzeichnet."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**VidBee laden Sie kostenlos von der offiziellen Website oder den GitHub-Releases.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Windows",
            "So erhalten Sie es": "[Installer, portable Version oder Microsoft Store](https://vidbee.org/download/), ab Windows 10"
          },
          {
            "Option": "Mac",
            "So erhalten Sie es": "[Disk-Image für Apple Silicon oder Intel](https://vidbee.org/download/)"
          },
          {
            "Option": "Linux",
            "So erhalten Sie es": "[AppImage oder deb-Paket](https://vidbee.org/download/)"
          },
          {
            "Option": "Website",
            "So erhalten Sie es": "[vidbee.org](https://vidbee.org)"
          },
          {
            "Option": "Datenschutzerklärung",
            "So erhalten Sie es": "[vidbee.org/privacy](https://vidbee.org/privacy/)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[nexmoe/VidBee](https://github.com/nexmoe/VidBee)"
          }
        ],
        "note": "Die [Preisseite](https://vidbee.org/pricing/) nennt kostenlose Transkription auf dem Gerät und eigene KI-Schlüssel. Die bezahlten VidBee-Cloud-Tarife werden in US-Dollar abgerechnet, ab $5 im Monat. Laut Downloadseite gibt es keine offizielle Android- oder iOS-App. Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      "features": {
        "id": "key-features",
        "title": "Durch Quellen belegte Funktionen",
        "content": [
          "**Die Punkte stammen aus der offiziellen Dokumentation; keiner wurde hier getestet.**"
        ],
        "items": [
          "**Lokale Spracherkennung** in über 100 Sprachen mit Whisper-Modellen.",
          "**Sprechererkennung** mit automatischer oder fester Sprecherzahl.",
          "**KI-Prompts** für Zusammenfassungen, FAQs, Mindmaps und Übersetzung mit Cloud- oder lokalen Anbietern.",
          "**Export** als Text, Markdown, Untertitel oder Video mit Untertiteln.",
          "**Downloads und Abos** mit Warteschlange, Playlists, Kanälen und RSS."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Dokumentation läuft die Spracherkennung auf Ihrem Rechner und nach dem ersten Modell-Download offline.** Bei KI-Prompts ist es anders: Prompt und Transkript gehen laut [KI-Seite](https://vidbee.org/docs/ai-prompts/) an den gewählten Anbieter.",
          "Laut Datenschutzerklärung lädt die Desktop-App keine Downloads oder Mediensammlungen hoch, außer Sie senden etwas an VidBee Cloud. Die optionale Analyse lässt sich in den Einstellungen abschalten."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Entwicklers und unsere Lektüre des Quellcodes. PromptQuorum hat den Netzwerkverkehr nicht untersucht."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Wer Interviews, Vorträge oder Podcasts sammelt** und durchsuchbaren Text auf dem eigenen Rechner möchte.",
          "**Nutzer von Ollama oder LM Studio**, die Zusammenfassungen ohne Cloud-Modell wollen.",
          "**Wer vor dem Start die Einstellungen prüft.**"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Grenzen und offene Punkte",
        "items": [
          "**Modellgröße und Tempo.** Standardmäßig läuft nur ein Transkriptionsauftrag, und die Modellgröße richtet sich nach dem Rechner.",
          "**Genauigkeit.** Die Projektdokumentation zeigt in einem kurzen Test selbst Erkennungsfehler; prüfen Sie Transkripte gegen den Ton.",
          "**Seitenänderungen.** Downloader hängen von fremden Websites ab, deren Änderungen Downloads unterbrechen können.",
          "**Rechtliche Grenzen.** Die Nutzungsbedingungen verlangen rechtmäßige Nutzung; Urheberrecht und Plattformregeln gelten weiter."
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
            "App": "[Rescript](/de/power-local-llm/rescript-review)",
            "Plattformen": "Mac, Windows, Linux, web",
            "Preis / Lizenz": "Nichtkommerziell kostenlos / PolyForm Noncommercial",
            "Wichtigster Unterschied": "Videoschnitt über das Transkript"
          },
          {
            "App": "[SmartSub](/de/power-local-llm/smartsub-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Auf Untertitel ausgerichtet"
          },
          {
            "App": "[FunClip](/de/power-local-llm/funclip-review)",
            "Plattformen": "Web",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Weboberfläche zum Zuschneiden per Transkript"
          }
        ],
        "note": "Vergleichen Sie die aktuellen Bedingungen auf den jeweiligen Seiten; keine davon wurde direkt verglichen."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist VidBee kostenlos?",
            "a": "Ja, die Desktop-App. VidBee Cloud ist ein optionaler Bezahldienst."
          },
          {
            "q": "Funktioniert es ohne Internet?",
            "a": "Die Transkription nach dem Laden der Modelle schon. Downloads und Cloud-KI brauchen eine Verbindung."
          },
          {
            "q": "Ist die Nutzung legal?",
            "a": "Die Software ist quelloffen; ob ein bestimmter Download erlaubt ist, hängt von Ihren Rechten, den Plattformbedingungen und dem örtlichen Recht ab."
          },
          {
            "q": "Gibt es eine Mobil-App?",
            "a": "Laut Downloadseite keine offizielle."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "VidBee verbindet Downloader, lokale Transkription und Sprechermarkierung, die Desktop-App kostet nichts. Entscheiden Sie vor dem ersten Start über die Analyse und wählen Sie bei sensiblen Transkripten einen lokalen KI-Anbieter. Die Transkriptbibliothek gilt noch als experimentell."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[vidbee.org](https://vidbee.org) — offizielle Website",
          "[vidbee.org/docs/transcribe](https://vidbee.org/docs/transcribe/) — lokale Transkription",
          "[vidbee.org/docs/ai-prompts](https://vidbee.org/docs/ai-prompts/) — Anbieter und Prompts",
          "[VidBee 2.6.1](https://github.com/nexmoe/VidBee/releases/tag/v2.6.1) — Version",
          "[Privacy policy](https://vidbee.org/privacy/) — aktualisiert am 5. September 2026",
          "[Settings source](https://github.com/nexmoe/VidBee/blob/v2.6.1/apps/desktop/src/shared/types/index.ts) — Analyse-Voreinstellung in 2.6.1",
          "[Pricing](https://vidbee.org/pricing/) — Cloud-Tarife"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Rescript Review](/de/power-local-llm/rescript-review) — Schnitt über das Transkript",
          "[SmartSub Review](/de/power-local-llm/smartsub-review) — Untertitel erzeugen",
          "[FunClip Review](/de/power-local-llm/funclip-review) — Zuschnitt per Transkript",
          "[Verzeichnis lokaler KI-Software](/de/directory)"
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
    "title": "VidBee : vérifiez d’abord le réglage de statistiques",
    "seoTitle": "VidBee : vérifiez d’abord le réglage de statistiques",
    "intro": "[VidBee](https://vidbee.org) est une application de bureau gratuite sous licence MIT pour Windows, macOS et Linux qui télécharge vidéos et audios et crée sur votre ordinateur des transcriptions consultables. La version publiée actuelle est la 2.6.1 (13 décembre 2026). Cet avis repose sur le site, la documentation, la politique de confidentialité et le code source, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé VidBee.",
    "metaDescription": "VidBee 2.6.1 : téléchargeur gratuit avec transcription locale. Le réglage de statistiques, destination des requêtes IA et offre Cloud payante.",
    "twitterDescription": "VidBee télécharge et transcrit en local. Dans le code de la 2.6.1, les statistiques sont activées par défaut. À vérifier d’abord.",
    "audience": "Pour ceux qui veulent télécharger et transcrire vidéos ou audios sur leur ordinateur et savoir ce qui en sort.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis VidBee",
    "targetKeywords": [
      "avis vidbee",
      "vidbee est-il sûr",
      "vidbee transcription",
      "prix vidbee cloud",
      "vidbee IA locale",
      "vidbee statistiques"
    ],
    "current_models_mentioned": [
      "Whisper",
      "SenseVoice",
      "Parakeet",
      "Qwen3-ASR"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "x64 PC"
    ],
    "leadAnswerBlock": "**VidBee est un téléchargeur de bureau gratuit qui transcrit la parole sur votre ordinateur.** **Ouvrez d’abord les réglages : dans le code de la 2.6.1, les statistiques d’usage sont activées par défaut.**",
    "quickAnswerTop": {
      "fr": {
        "question": "VidBee envoie-t-il des données depuis mon ordinateur ?",
        "answer": "La reconnaissance vocale est locale, selon la [documentation](https://vidbee.org/docs/transcribe/) ; les statistiques optionnelles et le fournisseur d’IA choisi peuvent recevoir des données.",
        "bullets": [
          "Désactivez les statistiques (« Help improve VidBee ») si vous n’en voulez pas.",
          "Choisissez Ollama ou LM Studio pour garder les requêtes IA sur votre machine.",
          "Ne téléchargez que des contenus auxquels vous avez droit."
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
        "label": "Avant d’installer VidBee",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que VidBee ?",
        "anchor": "what-is-vidbee"
      },
      {
        "label": "Où le télécharger",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "À qui s’adresse-t-il",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites et points ouverts",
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
            "text": "VidBee est une application open source qui enregistre vidéos et audios de sites pris en charge et les transcrit avec des modèles vocaux locaux."
          },
          {
            "type": "plain-terms",
            "text": "Vous collez un lien ou ajoutez un fichier, VidBee l’enregistre, écrit ce qui est dit sur votre machine, et vous pouvez interroger un modèle d’IA sur le texte."
          }
        ],
        "items": [
          "La version 2.6.1 date du 13 décembre 2026 ; le dernier commit de la branche principale date du 14 décembre 2026.",
          "Transcription locale avec Whisper, SenseVoice, Parakeet ou Qwen3-ASR ; selon la [doc](https://vidbee.org/docs/transcribe/), l’audio n’est envoyé à aucun service vocal en ligne.",
          "Les requêtes IA envoient la transcription au fournisseur choisi ; un fournisseur local comme Ollama la garde sur votre machine.",
          "Les offres VidBee Cloud facultatives commencent à $5 par mois ; l’application de bureau est gratuite.",
          "Licence MIT ; la politique de confidentialité désigne Nexmoe, entrepreneur individuel, sans pays."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le site, la documentation, la politique de confidentialité et le code de VidBee, consultés le 25 décembre 2026. PromptQuorum n’a ni installé, ni exécuté, ni mesuré VidBee."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer VidBee",
        "content": "**Vérifiez le réglage de statistiques, le fournisseur d’IA et vos droits sur les téléchargements.**",
        "items": [
          "Absent de la page d’accueil : dans le [code des réglages de la 2.6.1](https://github.com/nexmoe/VidBee/blob/v2.6.1/apps/desktop/src/shared/types/index.ts), les statistiques valent « activé » par défaut, et le code de bureau charge Google Analytics et un suivi d’erreurs derrière cet interrupteur. Il s’agit d’une lecture du code, pas d’un test observé.",
          "La [politique de confidentialité](https://vidbee.org/privacy/) indique que les statistiques facultatives se désactivent dans les réglages et cite Rybbit pour celles du site et de l’application.",
          "macOS : la [FAQ](https://vidbee.org/docs/faq/) du projet donne une commande pour le message « le fichier est endommagé ».",
          "La page de téléchargement affichait la 2.6.0 lors de notre vérification, alors que la dernière version publiée était la 2.6.1.",
          "Ce que cette page apporte : le réglage par défaut, les flux de données et les alternatives au même endroit."
        ],
        "note": "Consulté le 25 décembre 2026 ; réglages et politiques peuvent changer d’une version à l’autre."
      },
      "overview": {
        "id": "what-is-vidbee",
        "title": "Qu’est-ce que VidBee ?",
        "content": [
          "**VidBee gère une file de médias : vous ajoutez des liens ou des fichiers, l’application les télécharge avec yt-dlp et FFmpeg et tient une bibliothèque.** Le projet annonce plus de 1000 sites et des abonnements RSS, sans prise en charge des contenus protégés par DRM.",
          "Les transcriptions sont consultables, identifient les locuteurs et suivent la lecture. La documentation qualifie cette bibliothèque d’expérimentale."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où le télécharger",
        "content": [
          "**VidBee se télécharge gratuitement sur le site officiel ou les versions GitHub.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Windows",
            "Comment l’obtenir": "[Installateur, version portable ou Microsoft Store](https://vidbee.org/download/), Windows 10 ou plus"
          },
          {
            "Option": "Mac",
            "Comment l’obtenir": "[Image disque Apple Silicon ou Intel](https://vidbee.org/download/)"
          },
          {
            "Option": "Linux",
            "Comment l’obtenir": "[AppImage ou paquet deb](https://vidbee.org/download/)"
          },
          {
            "Option": "Site officiel",
            "Comment l’obtenir": "[vidbee.org](https://vidbee.org)"
          },
          {
            "Option": "Confidentialité",
            "Comment l’obtenir": "[vidbee.org/privacy](https://vidbee.org/privacy/)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[nexmoe/VidBee](https://github.com/nexmoe/VidBee)"
          }
        ],
        "note": "La [page tarifs](https://vidbee.org/pricing/) annonce la transcription sur l’appareil gratuite et vos propres clés d’IA. Les offres VidBee Cloud payantes sont facturées en dollars, à partir de $5 par mois. Selon la page de téléchargement, il n’existe pas d’application Android ou iOS officielle. Prix en dollars US ; les prix en France peuvent varier."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Ces points viennent de la documentation officielle ; aucun n’a été testé ici.**"
        ],
        "items": [
          "**Transcription locale** dans plus de 100 langues avec les modèles Whisper.",
          "**Identification des locuteurs**, nombre automatique ou fixé.",
          "**Requêtes IA** pour résumés, FAQ, cartes mentales et traduction, avec fournisseurs en ligne ou locaux.",
          "**Export** en texte, Markdown, sous-titres ou vidéo sous-titrée.",
          "**Téléchargements et abonnements** avec file d’attente, listes de lecture, chaînes et RSS."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**La documentation indique que la reconnaissance vocale s’exécute sur votre ordinateur et fonctionne hors ligne après le premier téléchargement des modèles.** Les requêtes IA sont différentes : selon la [page IA](https://vidbee.org/docs/ai-prompts/), la requête et la transcription vont au fournisseur choisi.",
          "D’après la politique de confidentialité, l’application de bureau n’envoie ni téléchargements ni médiathèque, sauf envoi volontaire vers VidBee Cloud. Les statistiques facultatives se désactivent dans les réglages."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations du développeur et notre lecture du code. PromptQuorum n’a pas analysé le trafic réseau."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui s’adresse-t-il",
        "items": [
          "**Ceux qui collectent entretiens, conférences ou podcasts** et veulent un texte consultable sur leur machine.",
          "**Les utilisateurs d’Ollama ou de LM Studio** qui veulent des résumés sans modèle en ligne.",
          "**Ceux qui acceptent de vérifier les réglages** avant de commencer."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limites et points ouverts",
        "items": [
          "**Taille des modèles et vitesse.** Une seule transcription à la fois par défaut, avec une taille de modèle adaptée à la machine.",
          "**Précision.** La documentation du projet montre elle-même des erreurs de reconnaissance dans un court essai ; vérifiez le texte à l’écoute.",
          "**Évolution des sites.** Les téléchargeurs dépendent de sites tiers, dont les changements peuvent les bloquer.",
          "**Limites juridiques.** Les conditions exigent un usage licite ; le droit d’auteur et les règles des plateformes restent applicables."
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
            "Application": "[Rescript](/fr/power-local-llm/rescript-review)",
            "Plateformes": "Mac, Windows, Linux, web",
            "Prix / licence": "Gratuit hors usage commercial / PolyForm Noncommercial",
            "Différence principale": "Montage vidéo à partir de la transcription"
          },
          {
            "Application": "[SmartSub](/fr/power-local-llm/smartsub-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Axé sur la création de sous-titres"
          },
          {
            "Application": "[FunClip](/fr/power-local-llm/funclip-review)",
            "Plateformes": "Web",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Interface web pour découper d’après le texte"
          }
        ],
        "note": "Comparez les conditions actuelles sur chaque page ; aucun de ces outils n’a été comparé côte à côte."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "VidBee est-il gratuit ?",
            "a": "Oui pour l’application de bureau. VidBee Cloud est un service payant facultatif."
          },
          {
            "q": "Fonctionne-t-il sans Internet ?",
            "a": "La transcription oui, une fois les modèles téléchargés. Télécharger des médias et utiliser une IA en ligne demande une connexion."
          },
          {
            "q": "Son usage est-il légal ?",
            "a": "Le logiciel est open source ; la légalité d’un téléchargement dépend de vos droits, des conditions de la plateforme et du droit local."
          },
          {
            "q": "Existe-t-il une application mobile ?",
            "a": "Aucune officielle, d’après la page de téléchargement."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "VidBee réunit téléchargement, transcription locale et identification des locuteurs, sans frais pour l’application de bureau. Avant de commencer, décidez pour les statistiques et choisissez un fournisseur d’IA local si les textes sont sensibles. La bibliothèque de transcriptions reste expérimentale."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[vidbee.org](https://vidbee.org) — site officiel",
          "[vidbee.org/docs/transcribe](https://vidbee.org/docs/transcribe/) — transcription locale",
          "[vidbee.org/docs/ai-prompts](https://vidbee.org/docs/ai-prompts/) — fournisseurs et requêtes",
          "[VidBee 2.6.1](https://github.com/nexmoe/VidBee/releases/tag/v2.6.1) — version",
          "[Privacy policy](https://vidbee.org/privacy/) — mise à jour le 5 septembre 2026",
          "[Settings source](https://github.com/nexmoe/VidBee/blob/v2.6.1/apps/desktop/src/shared/types/index.ts) — valeur par défaut des statistiques en 2.6.1",
          "[Pricing](https://vidbee.org/pricing/) — offres Cloud"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Rescript Review](/fr/power-local-llm/rescript-review) — montage par transcription",
          "[SmartSub Review](/fr/power-local-llm/smartsub-review) — création de sous-titres",
          "[FunClip Review](/fr/power-local-llm/funclip-review) — découpage par transcription",
          "[Annuaire des logiciels d’IA locale](/fr/directory)"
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
    "title": "VidBee: revisa primero el ajuste de analíticas",
    "seoTitle": "VidBee: revisa primero el ajuste de analíticas de uso",
    "intro": "[VidBee](https://vidbee.org) es una app de escritorio gratuita con licencia MIT para Windows, macOS y Linux que descarga vídeo y audio y crea en tu equipo transcripciones que se pueden buscar. La versión publicada actual es la 2.6.1 (13 de diciembre de 2026). Este análisis se basa en la web, la documentación, la política de privacidad y el código, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado VidBee.",
    "metaDescription": "VidBee 2.6.1: descargador gratis con transcripción local. El ajuste de analíticas, a dónde van las consultas de IA y qué añade el Cloud de pago.",
    "twitterDescription": "VidBee descarga y transcribe en local. En el código de la 2.6.1 las analíticas vienen activadas. Revísalo antes.",
    "audience": "Para quien quiere descargar y transcribir vídeo o audio en su propio equipo y saber qué sale de él.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análisis VidBee",
    "targetKeywords": [
      "vidbee análisis",
      "es seguro vidbee",
      "vidbee transcripción",
      "precio vidbee cloud",
      "vidbee IA local",
      "vidbee analíticas"
    ],
    "current_models_mentioned": [
      "Whisper",
      "SenseVoice",
      "Parakeet",
      "Qwen3-ASR"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "x64 PC"
    ],
    "leadAnswerBlock": "**VidBee es un descargador de escritorio gratuito que transcribe la voz en tu propio equipo.** **Abre antes los ajustes: en el código de la 2.6.1 las analíticas de la app vienen activadas por defecto.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿VidBee envía datos desde mi equipo?",
        "answer": "El reconocimiento de voz es local, según la [documentación](https://vidbee.org/docs/transcribe/); las analíticas opcionales y el proveedor de IA elegido pueden recibir datos.",
        "bullets": [
          "Desactiva las analíticas («Help improve VidBee») si no las quieres.",
          "Elige Ollama o LM Studio para que las consultas de IA no salgan del equipo.",
          "Descarga solo contenidos a los que tengas derecho."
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
        "label": "Antes de instalar VidBee",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es VidBee?",
        "anchor": "what-is-vidbee"
      },
      {
        "label": "Cómo obtenerlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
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
        "label": "Límites y puntos abiertos",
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
            "text": "VidBee es una app de código abierto que guarda vídeo y audio de sitios compatibles y los transcribe con modelos de voz locales."
          },
          {
            "type": "plain-terms",
            "text": "Pegas un enlace o añades un archivo, VidBee lo guarda, escribe lo que se dice en tu equipo y puedes preguntar a un modelo de IA sobre el texto."
          }
        ],
        "items": [
          "La versión 2.6.1 es del 13 de diciembre de 2026; el último commit de la rama principal es del 14 de diciembre de 2026.",
          "Transcripción local con Whisper, SenseVoice, Parakeet o Qwen3-ASR; según la [documentación](https://vidbee.org/docs/transcribe/), el audio no va a ningún servicio de voz en la nube.",
          "Las consultas de IA envían la transcripción al proveedor que elijas; uno local como Ollama la mantiene en tu equipo.",
          "Los planes opcionales VidBee Cloud empiezan en $5 al mes; la app de escritorio es gratis.",
          "Licencia MIT; la política de privacidad nombra a Nexmoe, autónomo, sin país."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en la web, la documentación, la política de privacidad y el código de VidBee leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido VidBee."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar VidBee",
        "content": "**Revisa el ajuste de analíticas, el proveedor de IA y tus derechos sobre las descargas.**",
        "items": [
          "No está en la portada: en el [código de ajustes de la 2.6.1](https://github.com/nexmoe/VidBee/blob/v2.6.1/apps/desktop/src/shared/types/index.ts) las analíticas valen «activado» por defecto, y el código de escritorio carga Google Analytics e informes de errores tras ese interruptor. Es una lectura del código, no una prueba observada.",
          "La [política de privacidad](https://vidbee.org/privacy/) dice que las analíticas opcionales se desactivan en Ajustes y cita Rybbit para las de la web y la app.",
          "macOS: las [preguntas frecuentes](https://vidbee.org/docs/faq/) del proyecto dan un comando para el aviso «el archivo está dañado».",
          "La página de descarga mostraba la 2.6.0 cuando la revisamos, mientras que la última publicada era la 2.6.1.",
          "Qué añade esta página: el valor por defecto, los flujos de datos y las alternativas en un solo sitio."
        ],
        "note": "Leído el 25 de diciembre de 2026; ajustes y políticas pueden cambiar entre versiones."
      },
      "overview": {
        "id": "what-is-vidbee",
        "title": "¿Qué es VidBee?",
        "content": [
          "**VidBee es una cola de medios: añades enlaces o archivos, los descarga con yt-dlp y FFmpeg y mantiene una biblioteca.** El proyecto dice admitir más de 1000 sitios y suscripciones RSS, y no contenido protegido con DRM.",
          "Las transcripciones se pueden buscar, separan hablantes y van ligadas a la reproducción. La documentación marca esa biblioteca como experimental."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtenerlo",
        "content": [
          "**VidBee se descarga gratis desde la web oficial o las versiones de GitHub.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Windows",
            "Cómo conseguirlo": "[Instalador, versión portátil o Microsoft Store](https://vidbee.org/download/), Windows 10 o posterior"
          },
          {
            "Opción": "Mac",
            "Cómo conseguirlo": "[Imagen de disco para Apple Silicon o Intel](https://vidbee.org/download/)"
          },
          {
            "Opción": "Linux",
            "Cómo conseguirlo": "[AppImage o paquete deb](https://vidbee.org/download/)"
          },
          {
            "Opción": "Web oficial",
            "Cómo conseguirlo": "[vidbee.org](https://vidbee.org)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "[vidbee.org/privacy](https://vidbee.org/privacy/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[nexmoe/VidBee](https://github.com/nexmoe/VidBee)"
          }
        ],
        "note": "La [página de precios](https://vidbee.org/pricing/) indica transcripción gratis en el dispositivo y tus propias claves de IA. Los planes VidBee Cloud se facturan en dólares, desde $5 al mes. Según la página de descarga no hay app oficial para Android ni iOS. Los precios en tu país pueden variar según impuestos locales."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Estos puntos salen de la documentación oficial; ninguno se ha probado aquí.**"
        ],
        "items": [
          "**Voz a texto local** en más de 100 idiomas con modelos Whisper.",
          "**Separación de hablantes** con número automático o fijo.",
          "**Consultas de IA** para resúmenes, preguntas frecuentes, mapas mentales y traducción, con proveedores en la nube o locales.",
          "**Exportación** a texto, Markdown, subtítulos o vídeo subtitulado.",
          "**Descargas y suscripciones** con cola, listas, canales y RSS."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según la documentación, el reconocimiento de voz se ejecuta en tu equipo y funciona sin conexión tras la primera descarga de modelos.** Con las consultas de IA cambia: según la [página de IA](https://vidbee.org/docs/ai-prompts/), la consulta y la transcripción van al proveedor elegido.",
          "La política de privacidad dice que la app de escritorio no sube descargas ni bibliotecas salvo que envíes algo a VidBee Cloud. Las analíticas opcionales se pueden desactivar en Ajustes."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del desarrollador y nuestra lectura del código. PromptQuorum no ha analizado el tráfico de red."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Quien reúne entrevistas, charlas o pódcast** y quiere texto que se pueda buscar en su equipo.",
          "**Usuarios de Ollama o LM Studio** que quieren resúmenes sin modelo en la nube.",
          "**Quien revisa los ajustes** antes de empezar."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Límites y puntos abiertos",
        "items": [
          "**Tamaño de modelo y velocidad.** Por defecto se transcribe un trabajo a la vez y el modelo se elige según el equipo.",
          "**Precisión.** La propia documentación muestra errores de reconocimiento en una prueba corta; contrasta el texto con el audio.",
          "**Cambios en los sitios.** Los descargadores dependen de webs ajenas que pueden cambiar y romperlos.",
          "**Límites legales.** Los términos exigen uso lícito; los derechos de autor y las normas de las plataformas siguen aplicando."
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
            "Aplicación": "[Rescript](/es/power-local-llm/rescript-review)",
            "Plataformas": "Mac, Windows, Linux, web",
            "Precio / licencia": "Gratis sin fines comerciales / PolyForm Noncommercial",
            "Diferencia principal": "Edición de vídeo a partir de la transcripción"
          },
          {
            "Aplicación": "[SmartSub](/es/power-local-llm/smartsub-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Centrado en generar subtítulos"
          },
          {
            "Aplicación": "[FunClip](/es/power-local-llm/funclip-review)",
            "Plataformas": "Web",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Interfaz web para recortar por texto"
          }
        ],
        "note": "Compara las condiciones actuales en cada página; no se han probado una junto a otra."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿VidBee es gratis?",
            "a": "Sí, la app de escritorio. VidBee Cloud es un servicio de pago opcional."
          },
          {
            "q": "¿Funciona sin internet?",
            "a": "La transcripción sí, tras descargar los modelos. Descargar medios y usar IA en la nube requiere conexión."
          },
          {
            "q": "¿Es legal usarlo?",
            "a": "El software es de código abierto; que una descarga concreta esté permitida depende de tus derechos, los términos de la plataforma y la ley local."
          },
          {
            "q": "¿Hay app móvil?",
            "a": "Ninguna oficial, según la página de descarga."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "VidBee une descarga, transcripción local y separación de hablantes, sin coste para la app de escritorio. Antes de empezar decide sobre las analíticas y elige un proveedor de IA local si el texto es sensible. La biblioteca de transcripciones sigue siendo experimental."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[vidbee.org](https://vidbee.org) — web oficial",
          "[vidbee.org/docs/transcribe](https://vidbee.org/docs/transcribe/) — transcripción local",
          "[vidbee.org/docs/ai-prompts](https://vidbee.org/docs/ai-prompts/) — proveedores y consultas",
          "[VidBee 2.6.1](https://github.com/nexmoe/VidBee/releases/tag/v2.6.1) — versión",
          "[Privacy policy](https://vidbee.org/privacy/) — actualizada el 5 de septiembre de 2026",
          "[Settings source](https://github.com/nexmoe/VidBee/blob/v2.6.1/apps/desktop/src/shared/types/index.ts) — valor por defecto de analíticas en 2.6.1",
          "[Pricing](https://vidbee.org/pricing/) — planes Cloud"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Rescript Review](/es/power-local-llm/rescript-review) — edición por transcripción",
          "[SmartSub Review](/es/power-local-llm/smartsub-review) — generación de subtítulos",
          "[FunClip Review](/es/power-local-llm/funclip-review) — recorte por transcripción",
          "[Directorio de software de IA local](/es/directory)"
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
    "title": "VidBee: confira primeiro o ajuste de análise de uso",
    "seoTitle": "VidBee: confira primeiro o ajuste de análise de uso",
    "intro": "O [VidBee](https://vidbee.org) é um app de desktop gratuito sob licença MIT para Windows, macOS e Linux que baixa vídeo e áudio e cria no seu computador transcrições pesquisáveis. A versão publicada atual é a 2.6.1 (13 de dezembro de 2026). Esta análise se baseia no site, na documentação, na política de privacidade e no código-fonte, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o VidBee.",
    "metaDescription": "VidBee 2.6.1: baixador grátis com transcrição local. O ajuste de análise de uso, para onde vão os pedidos de IA e o que o Cloud pago acrescenta.",
    "twitterDescription": "O VidBee baixa e transcreve localmente. No código da 2.6.1 a análise de uso vem ligada. Confira antes de usar.",
    "audience": "Para quem quer baixar e transcrever vídeo ou áudio no próprio computador e saber o que sai dele.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise VidBee",
    "targetKeywords": [
      "vidbee análise",
      "vidbee é seguro",
      "vidbee transcrição",
      "preço vidbee cloud",
      "vidbee IA local",
      "vidbee telemetria"
    ],
    "current_models_mentioned": [
      "Whisper",
      "SenseVoice",
      "Parakeet",
      "Qwen3-ASR"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "x64 PC"
    ],
    "leadAnswerBlock": "**O VidBee é um baixador de desktop gratuito que transcreve a fala no seu computador.** **Abra antes as configurações: no código da 2.6.1, a análise de uso do app vem ligada por padrão.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O VidBee envia dados do meu computador?",
        "answer": "O reconhecimento de voz é local, segundo a [documentação](https://vidbee.org/docs/transcribe/); a análise opcional e o provedor de IA escolhido podem receber dados.",
        "bullets": [
          "Desligue a análise (“Help improve VidBee”) se não quiser enviá-la.",
          "Escolha Ollama ou LM Studio para manter os pedidos de IA no computador.",
          "Baixe somente conteúdo que você tem direito de acessar."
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
        "label": "Antes de instalar o VidBee",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o VidBee?",
        "anchor": "what-is-vidbee"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos confirmados pelas fontes",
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
        "label": "Limites e pontos em aberto",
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
            "text": "O VidBee é um app de código aberto que salva vídeo e áudio de sites compatíveis e os transcreve com modelos de voz locais."
          },
          {
            "type": "plain-terms",
            "text": "Você cola um link ou adiciona um arquivo, o VidBee salva, anota o que é dito no seu computador e você pode perguntar a um modelo de IA sobre o texto."
          }
        ],
        "items": [
          "A versão 2.6.1 é de 13 de dezembro de 2026; o commit mais recente do ramo principal é de 14 de dezembro de 2026.",
          "Transcrição local com Whisper, SenseVoice, Parakeet ou Qwen3-ASR; segundo a [documentação](https://vidbee.org/docs/transcribe/), o áudio não vai a serviço de voz na nuvem.",
          "Os pedidos de IA enviam a transcrição ao provedor escolhido; um local, como o Ollama, mantém tudo no computador.",
          "Os planos opcionais VidBee Cloud começam em $5 por mês; o app de desktop é gratuito.",
          "Licença MIT; a política de privacidade cita a Nexmoe, empresário individual, sem país."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no site, na documentação, na política de privacidade e no código do VidBee, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou, executou nem mediu o VidBee."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o VidBee",
        "content": "**Confira o ajuste de análise, o provedor de IA e seus direitos sobre os downloads.**",
        "items": [
          "Não está na página inicial: no [código de configurações da 2.6.1](https://github.com/nexmoe/VidBee/blob/v2.6.1/apps/desktop/src/shared/types/index.ts), a análise vem “ligada” por padrão, e o código de desktop carrega o Google Analytics e relatórios de erro atrás dessa chave. É leitura do código, não um teste observado.",
          "A [política de privacidade](https://vidbee.org/privacy/) diz que a análise opcional pode ser desligada nas configurações e cita o Rybbit para o site e o app.",
          "macOS: o [FAQ](https://vidbee.org/docs/faq/) do projeto traz um comando para o aviso “o arquivo está danificado”.",
          "A página de download mostrava a 2.6.0 quando conferimos, enquanto a última publicada era a 2.6.1.",
          "O que esta página acrescenta: o padrão da análise, os caminhos dos dados e alternativas num só lugar."
        ],
        "note": "Lido em 25 de dezembro de 2026; configurações e políticas podem mudar entre versões."
      },
      "overview": {
        "id": "what-is-vidbee",
        "title": "O que é o VidBee?",
        "content": [
          "**O VidBee é uma fila de mídias: você adiciona links ou arquivos, ele baixa com yt-dlp e FFmpeg e mantém uma biblioteca.** O projeto diz aceitar mais de 1000 sites e assinaturas RSS, sem suporte a conteúdo com DRM.",
          "As transcrições são pesquisáveis, separam falantes e acompanham a reprodução. A documentação marca essa biblioteca como experimental."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O VidBee é baixado de graça no site oficial ou nas versões do GitHub.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Windows",
            "Como obter": "[Instalador, versão portátil ou Microsoft Store](https://vidbee.org/download/), Windows 10 ou mais novo"
          },
          {
            "Opção": "Mac",
            "Como obter": "[Imagem de disco para Apple Silicon ou Intel](https://vidbee.org/download/)"
          },
          {
            "Opção": "Linux",
            "Como obter": "[AppImage ou pacote deb](https://vidbee.org/download/)"
          },
          {
            "Opção": "Site oficial",
            "Como obter": "[vidbee.org](https://vidbee.org)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[vidbee.org/privacy](https://vidbee.org/privacy/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[nexmoe/VidBee](https://github.com/nexmoe/VidBee)"
          }
        ],
        "note": "A [página de preços](https://vidbee.org/pricing/) informa transcrição gratuita no aparelho e uso das suas chaves de IA. Os planos VidBee Cloud são cobrados em dólares, a partir de $5 por mês. Segundo a página de download, não há app oficial para Android ou iOS. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Os itens vêm da documentação oficial; nenhum foi testado aqui.**"
        ],
        "items": [
          "**Fala para texto local** em mais de 100 idiomas com modelos Whisper.",
          "**Identificação de falantes** com número automático ou fixo.",
          "**Pedidos de IA** para resumos, perguntas frequentes, mapas mentais e tradução, com provedores na nuvem ou locais.",
          "**Exportação** em texto, Markdown, legendas ou vídeo legendado.",
          "**Downloads e assinaturas** com fila, playlists, canais e RSS."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**A documentação diz que o reconhecimento de voz roda no seu computador e funciona offline depois do primeiro download dos modelos.** Com pedidos de IA é diferente: segundo a [página de IA](https://vidbee.org/docs/ai-prompts/), o pedido e a transcrição vão ao provedor escolhido.",
          "A política de privacidade diz que o app de desktop não envia downloads nem bibliotecas, a menos que você mande algo ao VidBee Cloud. A análise opcional pode ser desligada nas configurações."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do desenvolvedor e nossa leitura do código. A PromptQuorum não analisou o tráfego de rede."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Quem reúne entrevistas, palestras ou podcasts** e quer texto pesquisável no próprio computador.",
          "**Usuários de Ollama ou LM Studio** que querem resumos sem modelo na nuvem.",
          "**Quem confere as configurações** antes de começar."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limites e pontos em aberto",
        "items": [
          "**Tamanho do modelo e velocidade.** Por padrão roda uma transcrição por vez, com o modelo escolhido conforme o computador.",
          "**Precisão.** A própria documentação mostra erros de reconhecimento num teste curto; confira o texto ouvindo o áudio.",
          "**Mudanças nos sites.** Baixadores dependem de sites de terceiros, que podem mudar e quebrar downloads.",
          "**Limites legais.** Os termos exigem uso lícito; direitos autorais e regras das plataformas continuam valendo."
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
            "Aplicativo": "[Rescript](/pt/power-local-llm/rescript-review)",
            "Plataformas": "Mac, Windows, Linux, web",
            "Preço / licença": "Grátis para uso não comercial / PolyForm Noncommercial",
            "Principal diferença": "Edição de vídeo a partir da transcrição"
          },
          {
            "Aplicativo": "[SmartSub](/pt/power-local-llm/smartsub-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Gratuito / MIT",
            "Principal diferença": "Focado em gerar legendas"
          },
          {
            "Aplicativo": "[FunClip](/pt/power-local-llm/funclip-review)",
            "Plataformas": "Web",
            "Preço / licença": "Gratuito / MIT",
            "Principal diferença": "Interface web para recortar pelo texto"
          }
        ],
        "note": "Compare as condições atuais em cada página; nenhum deles foi testado lado a lado."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O VidBee é gratuito?",
            "a": "Sim, o app de desktop. O VidBee Cloud é um serviço pago opcional."
          },
          {
            "q": "Funciona sem internet?",
            "a": "A transcrição sim, depois de baixados os modelos. Baixar mídia e usar IA na nuvem exige conexão."
          },
          {
            "q": "É legal usar?",
            "a": "O software é de código aberto; se um download específico é permitido depende dos seus direitos, dos termos da plataforma e da lei local."
          },
          {
            "q": "Existe app para celular?",
            "a": "Nenhum oficial, segundo a página de download."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O VidBee junta download, transcrição local e separação de falantes, sem custo para o app de desktop. Antes de começar, decida sobre a análise de uso e escolha um provedor de IA local se o texto for sensível. A biblioteca de transcrições ainda é experimental."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[vidbee.org](https://vidbee.org) — site oficial",
          "[vidbee.org/docs/transcribe](https://vidbee.org/docs/transcribe/) — transcrição local",
          "[vidbee.org/docs/ai-prompts](https://vidbee.org/docs/ai-prompts/) — provedores e pedidos",
          "[VidBee 2.6.1](https://github.com/nexmoe/VidBee/releases/tag/v2.6.1) — versão",
          "[Privacy policy](https://vidbee.org/privacy/) — atualizada em 5 de setembro de 2026",
          "[Settings source](https://github.com/nexmoe/VidBee/blob/v2.6.1/apps/desktop/src/shared/types/index.ts) — padrão da análise na 2.6.1",
          "[Pricing](https://vidbee.org/pricing/) — planos Cloud"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Rescript Review](/pt/power-local-llm/rescript-review) — edição por transcrição",
          "[SmartSub Review](/pt/power-local-llm/smartsub-review) — geração de legendas",
          "[FunClip Review](/pt/power-local-llm/funclip-review) — recorte por transcrição",
          "[Diretório de software de IA local](/pt/directory)"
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
    "title": "VidBee：使う前に解析設定を確認しましょう",
    "seoTitle": "VidBee｜使う前に利用状況の解析設定を確認しよう",
    "intro": "[VidBee](https://vidbee.org)は、Windows、macOS、Linux向けの無料デスクトップアプリ（MITライセンス）で、動画や音声をダウンロードし、手元のパソコンで検索できる文字起こしを作ります。公開中の最新版は2.6.1（2026年12月13日）。公式サイト、ドキュメント、プライバシーポリシー、ソースコードを2026年12月25日に確認しました。PromptQuorumはVidBeeをインストールもテストもしていません。",
    "metaDescription": "VidBee 2.6.1はローカル文字起こしを備えた無料ダウンローダー。利用状況の解析設定、AIへの送信先、有料Cloudの内容を整理しました。",
    "twitterDescription": "VidBeeは端末内で文字起こしします。2.6.1のソースでは利用状況の解析が初期状態でオンです。",
    "audience": "動画や音声を自分のパソコンでダウンロードして文字起こししたく、何が外に出るのかを知りたい方向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "VidBee レビュー",
    "targetKeywords": [
      "vidbee レビュー",
      "vidbee 安全性",
      "vidbee 文字起こし",
      "vidbee cloud 料金",
      "vidbee ローカルAI",
      "vidbee 解析設定"
    ],
    "current_models_mentioned": [
      "Whisper",
      "SenseVoice",
      "Parakeet",
      "Qwen3-ASR"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "x64 PC"
    ],
    "leadAnswerBlock": "**VidBeeは、音声を自分のパソコンで文字起こしする無料のダウンローダーです。** **まず設定を開きましょう。2.6.1のソースコードでは、アプリの利用状況解析が初期状態でオンです。**",
    "quickAnswerTop": {
      "ja": {
        "question": "VidBeeはパソコンからデータを送信しますか？",
        "answer": "[ドキュメント](https://vidbee.org/docs/transcribe/)によると音声認識は端末内ですが、任意の解析と、選んだAI事業者にはデータが届くことがあります。",
        "bullets": [
          "不要なら解析（「Help improve VidBee」）をオフにする。",
          "AIの処理を端末内にとどめるにはOllamaかLM Studioを選ぶ。",
          "利用権のあるコンテンツだけを保存する。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡単な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "VidBeeをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "VidBeeとは",
        "anchor": "what-is-vidbee"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "情報源で確認できた機能",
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
        "label": "制限と未確認の点",
        "anchor": "who-should-not-use"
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
        "label": "総合評価",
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
            "text": "VidBeeは、対応サイトの動画や音声を保存し、ローカルの音声モデルで文字起こしするオープンソースアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "リンクやファイルを追加すると保存し、話された内容を手元で書き起こします。テキストについてAIに質問もできます。"
          }
        ],
        "items": [
          "2.6.1は2026年12月13日公開。メインブランチの最新コミットは2026年12月14日です。",
          "Whisper、SenseVoice、Parakeet、Qwen3-ASRでローカル文字起こし。[ドキュメント](https://vidbee.org/docs/transcribe/)は音声をクラウドの認識サービスに送らないと説明しています。",
          "AIへの指示では文字起こしが選んだ事業者に送られます。Ollamaなどローカルなら端末内にとどまります。",
          "任意のVidBee Cloudは月$5から。デスクトップ版は無料です。",
          "ライセンスはMIT。ポリシーには個人事業者Nexmoeとありますが、国の記載はありません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "VidBeeの公式サイト、ドキュメント、プライバシーポリシー、ソースコードを2026年12月25日に確認した内容です。インストール、実行、計測はしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "VidBeeをインストールする前に",
        "content": "**解析設定、AI事業者、ダウンロードの権利を確認しましょう。**",
        "items": [
          "トップページにない点：[2.6.1の設定コード](https://github.com/nexmoe/VidBee/blob/v2.6.1/apps/desktop/src/shared/types/index.ts)では解析が初期状態で有効で、デスクトップ版はこのスイッチの下でGoogle Analyticsとエラー報告を読み込みます。これはソースの読解であり、動作の観測ではありません。",
          "[プライバシーポリシー](https://vidbee.org/privacy/)は、任意の解析を設定でオフにできるとし、サイトとアプリの解析にRybbitを挙げています。",
          "macOS：「ファイルが壊れている」と表示される場合の対処コマンドが[FAQ](https://vidbee.org/docs/faq/)にあります。",
          "確認時点でダウンロードページの表示は2.6.0、公開されている最新版は2.6.1でした。",
          "本ページの役割：初期設定、データの流れ、代替ソフトをまとめています。"
        ],
        "note": "2026年12月25日確認。設定や方針は版ごとに変わる可能性があります。"
      },
      "overview": {
        "id": "what-is-vidbee",
        "title": "VidBeeとは",
        "content": [
          "**VidBeeはメディアの処理待ち列を管理するアプリです。リンクやファイルを追加すると、yt-dlpとFFmpegで取得してライブラリに保存します。** 1000以上のサイトとRSS購読に対応し、DRM保護コンテンツには非対応とされています。",
          "文字起こしは検索でき、話者ごとに表示され、再生位置と連動します。ドキュメントはこの機能を実験的としています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**VidBeeは公式サイトかGitHubのリリースから無料で入手できます。**"
        ],
        "columns": [
          "項目",
          "入手先・内容"
        ],
        "rows": [
          {
            "項目": "Windows",
            "入手先・内容": "[インストーラー、ポータブル版、Microsoft Store](https://vidbee.org/download/)、Windows 10以降"
          },
          {
            "項目": "Mac",
            "入手先・内容": "[Apple Silicon／Intel用ディスクイメージ](https://vidbee.org/download/)"
          },
          {
            "項目": "Linux",
            "入手先・内容": "[AppImageまたはdeb](https://vidbee.org/download/)"
          },
          {
            "項目": "公式サイト",
            "入手先・内容": "[vidbee.org](https://vidbee.org)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手先・内容": "[vidbee.org/privacy](https://vidbee.org/privacy/)"
          },
          {
            "項目": "ソースコード",
            "入手先・内容": "[nexmoe/VidBee](https://github.com/nexmoe/VidBee)"
          }
        ],
        "note": "[料金ページ](https://vidbee.org/pricing/)では、端末内の文字起こしは無料で、自分のAPIキーも使えます。有料のVidBee Cloudは米ドル建てで月$5からです。ダウンロードページによると公式のAndroid／iOSアプリはありません。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下は公式ドキュメントに基づくもので、当サイトでは未検証です。**"
        ],
        "items": [
          "**ローカル文字起こし。** Whisper系モデルで100以上の言語に対応。",
          "**話者の区別。** 人数は自動か指定。",
          "**AIプロンプト。** クラウドまたはローカルのAIで要約、FAQ、マインドマップ、翻訳。",
          "**書き出し。** テキスト、Markdown、字幕、字幕付き動画。",
          "**ダウンロードと購読。** キュー、再生リスト、チャンネル、RSS。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**ドキュメントによると、音声認識は端末内で実行され、初回のモデル取得後はオフラインで動きます。** AIプロンプトは別で、[AIの説明](https://vidbee.org/docs/ai-prompts/)によると指示と文字起こしは選んだ事業者に送られます。",
          "プライバシーポリシーは、VidBee Cloudに送らない限り、ダウンロードやメディアライブラリをアップロードしないとしています。任意の解析は設定でオフにできます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらは開発者の説明と、当サイトによるソースの読解です。通信内容は検査していません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**取材音声や講演、ポッドキャストを集め**、手元で検索できるテキストが欲しい方。",
          "**OllamaやLM Studioの利用者**で、クラウドを使わず要約したい方。",
          "**使う前に設定を確認できる方。**"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "制限と未確認の点",
        "items": [
          "**モデルの大きさと速度。** 既定では同時に1件のみで、モデルは機器に合わせて選びます。",
          "**精度。** 公式ドキュメントの短い確認でも認識ミスが示されています。音声と照らし合わせてください。",
          "**サイト側の変更。** 他社サイトの仕様変更でダウンロードできなくなることがあります。",
          "**法的な制限。** 規約は適法な利用を求めています。著作権や各サービスの規約は引き続き適用されます。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Rescript](/ja/power-local-llm/rescript-review)",
            "対応環境": "Mac, Windows, Linux, web",
            "価格／ライセンス": "非商用は無料／PolyForm Noncommercial",
            "主な違い": "文字起こしから動画を編集"
          },
          {
            "アプリ": "[SmartSub](/ja/power-local-llm/smartsub-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "字幕作成に特化"
          },
          {
            "アプリ": "[FunClip](/ja/power-local-llm/funclip-review)",
            "対応環境": "Web",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "テキストから切り抜くWeb UI"
          }
        ],
        "note": "最新の条件は各ページで確認してください。並べての比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "VidBeeは無料ですか？",
            "a": "デスクトップ版は無料です。VidBee Cloudは任意の有料サービスです。"
          },
          {
            "q": "日本語に対応していますか？",
            "a": "画面の言語ファイルに日本語があります。翻訳の網羅度や認識精度は確認していません。"
          },
          {
            "q": "利用は合法ですか？",
            "a": "ソフト自体はオープンソースです。個々のダウンロードの可否は、権利、サービスの規約、各国の法律によります。"
          },
          {
            "q": "スマホアプリはありますか？",
            "a": "ダウンロードページによると公式のものはありません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総合評価",
        "content": "VidBeeはダウンロード、ローカル文字起こし、話者の区別を一つにまとめ、デスクトップ版は無料です。使い始める前に解析設定を決め、内容が機密ならローカルのAIを選びましょう。文字起こし機能はまだ実験段階です。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[vidbee.org](https://vidbee.org) — 公式サイト",
          "[vidbee.org/docs/transcribe](https://vidbee.org/docs/transcribe/) — ローカル文字起こし",
          "[vidbee.org/docs/ai-prompts](https://vidbee.org/docs/ai-prompts/) — 事業者とプロンプト",
          "[VidBee 2.6.1](https://github.com/nexmoe/VidBee/releases/tag/v2.6.1) — リリース",
          "[Privacy policy](https://vidbee.org/privacy/) — 2026年9月5日更新",
          "[Settings source](https://github.com/nexmoe/VidBee/blob/v2.6.1/apps/desktop/src/shared/types/index.ts) — 2.6.1の解析の初期値",
          "[Pricing](https://vidbee.org/pricing/) — Cloudのプラン"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Rescript Review](/ja/power-local-llm/rescript-review) — 文字起こしで編集",
          "[SmartSub Review](/ja/power-local-llm/smartsub-review) — 字幕の生成",
          "[FunClip Review](/ja/power-local-llm/funclip-review) — テキストから切り抜き",
          "[ローカルAIソフトウェア一覧](/ja/directory)"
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
    "title": "VidBee：使用前请先检查分析设置",
    "seoTitle": "VidBee 评测：使用之前请先检查使用情况分析设置",
    "intro": "[VidBee](https://vidbee.org) 是一款 MIT 许可的免费桌面应用，支持 Windows、macOS 和 Linux，可下载视频和音频，并在本机生成可搜索的文字稿。当前发布版本为 2.6.1（2026 年 12 月 13 日）。本文依据官网、文档、隐私政策和源代码（2026 年 12 月 25 日查阅）；PromptQuorum 未安装或测试过 VidBee。",
    "metaDescription": "VidBee 2.6.1 是带本地语音转写的免费下载工具。本文整理使用情况分析设置、AI 提示词发往何处，以及付费 Cloud 包含的内容。",
    "twitterDescription": "VidBee 在本机转写音视频；2.6.1 源代码中使用情况分析默认开启。",
    "audience": "适合想在自己电脑上下载并转写音视频、并关心哪些数据会离开电脑的人。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "VidBee 评测",
    "targetKeywords": [
      "vidbee 评测",
      "vidbee 安全吗",
      "vidbee 语音转写",
      "vidbee cloud 价格",
      "vidbee 本地AI",
      "vidbee 分析设置"
    ],
    "current_models_mentioned": [
      "Whisper",
      "SenseVoice",
      "Parakeet",
      "Qwen3-ASR"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "x64 PC"
    ],
    "leadAnswerBlock": "**VidBee 是在本机做语音转写的免费下载工具。** **请先打开设置：2.6.1 源代码中，应用使用情况分析默认开启。**",
    "quickAnswerTop": {
      "zh": {
        "question": "VidBee 会从电脑发送数据吗？",
        "answer": "据[文档](https://vidbee.org/docs/transcribe/)，语音识别在本地进行；可选的分析功能和你选择的 AI 服务商可能收到数据。",
        "bullets": [
          "不需要时请关闭分析开关（“Help improve VidBee”）。",
          "想让 AI 提示留在本机，请选择 Ollama 或 LM Studio。",
          "只下载你有权获取的内容。"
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
        "label": "安装 VidBee 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "VidBee 是什么？",
        "anchor": "what-is-vidbee"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "来源可证实的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合谁使用",
        "anchor": "who-should-use"
      },
      {
        "label": "限制与未确认事项",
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
            "text": "VidBee 是开源应用，可保存受支持网站的音视频，并用本地语音模型生成可搜索文字稿。"
          },
          {
            "type": "plain-terms",
            "text": "粘贴链接或添加文件，VidBee 保存后在本机把语音写成文字，你还可以就文字向 AI 模型提问。"
          }
        ],
        "items": [
          "2.6.1 于 2026 年 12 月 13 日发布；主分支最新提交为 2026 年 12 月 14 日。",
          "用 Whisper、SenseVoice、Parakeet 或 Qwen3-ASR 在本地转写；[文档](https://vidbee.org/docs/transcribe/)称音频不会发往云端语音服务。",
          "AI 提示会把文字稿发给你选的服务商；选 Ollama 等本地服务则留在本机。",
          "可选的 VidBee Cloud 套餐每月 $5 起；桌面应用免费。",
          "MIT 许可证；隐私政策称运营者为个体经营者 Nexmoe，未写国家。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 VidBee 官网、文档、隐私政策和源代码（2026 年 12 月 25 日查阅）。PromptQuorum 未安装、运行或跑分。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 VidBee 之前",
        "content": "**请检查分析设置、AI 服务商以及下载内容的使用权。**",
        "items": [
          "首页没有写：[2.6.1 的设置代码](https://github.com/nexmoe/VidBee/blob/v2.6.1/apps/desktop/src/shared/types/index.ts)中分析默认启用，桌面端在该开关之下加载 Google Analytics 和错误上报。这是对源代码的阅读，并非实测观察。",
          "[隐私政策](https://vidbee.org/privacy/)称可选分析可在设置中关闭，网站与应用分析使用 Rybbit。",
          "macOS：项目[常见问题](https://vidbee.org/docs/faq/)给出了处理“文件已损坏”提示的终端命令。",
          "查阅时下载页显示 2.6.0，而最新发布版本为 2.6.1。",
          "本页补充：默认设置、数据流向和替代方案集中呈现。"
        ],
        "note": "查阅日期 2026 年 12 月 25 日；设置和政策可能随版本变化。"
      },
      "overview": {
        "id": "what-is-vidbee",
        "title": "VidBee 是什么？",
        "content": [
          "**VidBee 是一个媒体处理队列：添加链接或本地文件后，用 yt-dlp 和 FFmpeg 下载并建立资料库。** 项目称支持 1000 多个网站和 RSS 订阅，不支持 DRM 保护内容。",
          "文字稿可搜索、区分说话人并与播放联动。文档将该文字稿库标记为实验性功能。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**VidBee 可从官网或 GitHub 发布页免费下载。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "Windows",
            "获取方式": "[安装版、便携版或 Microsoft Store](https://vidbee.org/download/)，Windows 10 及以上"
          },
          {
            "项目": "Mac",
            "获取方式": "[Apple Silicon 或 Intel 磁盘映像](https://vidbee.org/download/)"
          },
          {
            "项目": "Linux",
            "获取方式": "[AppImage 或 deb 包](https://vidbee.org/download/)"
          },
          {
            "项目": "官方网站",
            "获取方式": "[vidbee.org](https://vidbee.org)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[vidbee.org/privacy](https://vidbee.org/privacy/)"
          },
          {
            "项目": "源代码",
            "获取方式": "[nexmoe/VidBee](https://github.com/nexmoe/VidBee)"
          }
        ],
        "note": "[价格页](https://vidbee.org/pricing/)称本机转写免费，可使用自己的 AI 密钥。付费 VidBee Cloud 套餐以美元计价，每月 $5 起。下载页称没有官方 Android 或 iOS 应用。"
      },
      "features": {
        "id": "key-features",
        "title": "来源可证实的功能",
        "content": [
          "**以下内容来自官方文档，本站均未测试。**"
        ],
        "items": [
          "**本地语音转文字**，Whisper 系列模型支持 100 多种语言。",
          "**说话人区分**，人数可自动或指定。",
          "**AI 提示**：摘要、常见问题、思维导图和翻译，可用云端或本地服务。",
          "**导出**为文本、Markdown、字幕或带字幕的视频。",
          "**下载与订阅**：队列、播放列表、频道和 RSS。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**文档称语音识别在本机运行，首次下载模型后可离线使用。** AI 提示则不同：据[AI 页面](https://vidbee.org/docs/ai-prompts/)，提示词和文字稿会发给你选的服务商。",
          "隐私政策称，除非你向 VidBee Cloud 发送内容，桌面应用不会上传下载内容或媒体库。可选分析可在设置中关闭。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为开发者说明和本站对源代码的阅读。PromptQuorum 未检查网络流量。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁使用",
        "items": [
          "**收集访谈、讲座或播客**并想在本机得到可搜索文字的人。",
          "**Ollama 或 LM Studio 用户**，想不经云端做摘要。",
          "**愿意在使用前检查设置的人。**"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "限制与未确认事项",
        "items": [
          "**模型大小与速度。** 默认同时只跑一个转写任务，模型按电脑配置选择。",
          "**准确度。** 项目文档中的简短检查本身就有识别错误，请对照音频核对。",
          "**网站变动。** 下载工具依赖第三方网站，对方改版可能导致失败。",
          "**法律限制。** 条款要求合法使用，著作权和平台规则仍然适用。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Rescript](/zh/power-local-llm/rescript-review)",
            "平台": "Mac, Windows, Linux, web",
            "价格／许可证": "非商业免费 / PolyForm Noncommercial",
            "主要区别": "按文字稿剪辑视频"
          },
          {
            "应用": "[SmartSub](/zh/power-local-llm/smartsub-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "免费 / MIT",
            "主要区别": "专注字幕生成"
          },
          {
            "应用": "[FunClip](/zh/power-local-llm/funclip-review)",
            "平台": "Web",
            "价格／许可证": "免费 / MIT",
            "主要区别": "按文字稿切片的网页界面"
          }
        ],
        "note": "请到各页面核对当前条款；这些工具未做过并排测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "VidBee 免费吗？",
            "a": "桌面应用免费，VidBee Cloud 是可选付费服务。"
          },
          {
            "q": "能离线使用吗？",
            "a": "模型下载后可以离线转写；下载媒体和使用云端 AI 需要联网。"
          },
          {
            "q": "使用合法吗？",
            "a": "软件是开源的；某次下载是否允许取决于你的权利、平台条款和当地法律。"
          },
          {
            "q": "有手机应用吗？",
            "a": "下载页称没有官方版本。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "VidBee 把下载、本地转写和说话人区分合在一起，桌面应用免费。首次使用前请决定是否保留分析功能，内容敏感时选择本地 AI 服务。文字稿库仍属实验性。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[vidbee.org](https://vidbee.org) — 官网",
          "[vidbee.org/docs/transcribe](https://vidbee.org/docs/transcribe/) — 本地转写",
          "[vidbee.org/docs/ai-prompts](https://vidbee.org/docs/ai-prompts/) — 服务商与提示词",
          "[VidBee 2.6.1](https://github.com/nexmoe/VidBee/releases/tag/v2.6.1) — 发布版本",
          "[Privacy policy](https://vidbee.org/privacy/) — 2026 年 9 月 5 日更新",
          "[Settings source](https://github.com/nexmoe/VidBee/blob/v2.6.1/apps/desktop/src/shared/types/index.ts) — 2.6.1 的分析默认值",
          "[Pricing](https://vidbee.org/pricing/) — Cloud 套餐"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Rescript Review](/zh/power-local-llm/rescript-review) — 按文字稿剪辑",
          "[SmartSub Review](/zh/power-local-llm/smartsub-review) — 字幕生成",
          "[FunClip Review](/zh/power-local-llm/funclip-review) — 按文字稿切片",
          "[本地 AI 软件目录](/zh/directory)"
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
    "title": "VidBee: افحص إعداد تحليلات الاستخدام أولاً",
    "seoTitle": "VidBee: افحص إعداد تحليلات الاستخدام قبل أن تبدأ",
    "intro": "[VidBee](https://vidbee.org) تطبيق سطح مكتب مجاني برخصة MIT لأنظمة Windows وmacOS وLinux ينزّل الفيديو والصوت وينشئ على حاسوبك نصوصاً قابلة للبحث. الإصدار المنشور الحالي 2.6.1 (13 ديسمبر 2026). تستند المراجعة إلى الموقع والتوثيق وسياسة الخصوصية والشيفرة المصدرية، وقد قُرئت في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum تطبيق VidBee ولم تختبره.",
    "metaDescription": "VidBee 2.6.1 منزّل مجاني بتفريغ صوتي محلي: إعداد التحليلات، ووجهة طلبات الذكاء، وما تضيفه خدمة Cloud المدفوعة.",
    "twitterDescription": "يفرّغ VidBee الصوت محلياً، لكن تحليلات الاستخدام مفعّلة افتراضياً في شيفرة 2.6.1.",
    "audience": "لمن يريد تنزيل الفيديو أو الصوت وتفريغه على حاسوبه ومعرفة ما يغادر الجهاز.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة VidBee",
    "targetKeywords": [
      "مراجعة vidbee",
      "هل vidbee آمن",
      "تفريغ صوتي vidbee",
      "سعر vidbee cloud",
      "vidbee ذكاء محلي",
      "تحليلات vidbee"
    ],
    "current_models_mentioned": [
      "Whisper",
      "SenseVoice",
      "Parakeet",
      "Qwen3-ASR"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "x64 PC"
    ],
    "leadAnswerBlock": "**VidBee منزّل مجاني لسطح المكتب يفرّغ الكلام على حاسوبك.** **افتح الإعدادات أولاً: في شيفرة 2.6.1 تكون تحليلات التطبيق مفعّلة افتراضياً.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يرسل VidBee بيانات من حاسوبي؟",
        "answer": "يجري التعرّف على الكلام محلياً حسب [التوثيق](https://vidbee.org/docs/transcribe/)، لكن التحليلات الاختيارية ومزوّد الذكاء الذي تختاره قد يتلقّيان بيانات.",
        "bullets": [
          "أوقف التحليلات («Help improve VidBee») إن لم ترغب فيها.",
          "اختر Ollama أو LM Studio لإبقاء طلبات الذكاء على جهازك.",
          "لا تنزّل إلا ما يحق لك الوصول إليه."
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
        "label": "قبل تثبيت VidBee",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو VidBee؟",
        "anchor": "what-is-vidbee"
      },
      {
        "label": "كيفية الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات المؤكدة من المصادر",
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
        "label": "القيود والنقاط المفتوحة",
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
            "text": "VidBee تطبيق مفتوح المصدر يحفظ الفيديو والصوت من المواقع المدعومة ويحوّلهما إلى نص قابل للبحث بنماذج محلية."
          },
          {
            "type": "plain-terms",
            "text": "تلصق رابطاً أو تضيف ملفاً فيحفظه VidBee ويكتب ما يُقال على جهازك، ويمكنك سؤال نموذج ذكاء عن النص."
          }
        ],
        "items": [
          "صدر الإصدار 2.6.1 في 13 ديسمبر 2026، وآخر إيداع في الفرع الرئيسي بتاريخ 14 ديسمبر 2026.",
          "تفريغ محلي بنماذج Whisper أو SenseVoice أو Parakeet أو Qwen3-ASR، ويقول [التوثيق](https://vidbee.org/docs/transcribe/) إن الصوت لا يُرسل إلى خدمة سحابية.",
          "ترسل طلبات الذكاء النص إلى المزوّد الذي تختاره، ويبقيه المزوّد المحلي مثل Ollama على جهازك.",
          "تبدأ خطط VidBee Cloud الاختيارية من $5 شهرياً، وتطبيق سطح المكتب مجاني.",
          "الرخصة MIT، وتذكر سياسة الخصوصية Nexmoe كتاجر فرد دون ذكر بلد."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "اعتماداً على موقع VidBee وتوثيقه وسياسة الخصوصية وشيفرته كما قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum التطبيق ولم تشغّله ولم تقسه."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت VidBee",
        "content": "**تحقّق من إعداد التحليلات ومزوّد الذكاء وحقوقك في ما تنزّله.**",
        "items": [
          "ليس في الصفحة الأولى: في [شيفرة إعدادات 2.6.1](https://github.com/nexmoe/VidBee/blob/v2.6.1/apps/desktop/src/shared/types/index.ts) تكون التحليلات مفعّلة افتراضياً، وتحمّل نسخة سطح المكتب Google Analytics وتقارير الأخطاء خلف هذا المفتاح. هذه قراءة للشيفرة لا اختبار مُشاهَد.",
          "تقول [سياسة الخصوصية](https://vidbee.org/privacy/) إن التحليلات الاختيارية تُوقف من الإعدادات وتذكر Rybbit لتحليلات الموقع والتطبيق.",
          "macOS: تعطي [الأسئلة الشائعة](https://vidbee.org/docs/faq/) للمشروع أمراً لمعالجة رسالة «الملف تالف».",
          "عرضت صفحة التنزيل عند فحصنا الإصدار 2.6.0 بينما كان آخر إصدار منشور 2.6.1.",
          "ما تضيفه هذه الصفحة: القيمة الافتراضية ومسارات البيانات والبدائل في مكان واحد."
        ],
        "note": "قُرئ في 25 ديسمبر 2026، وقد تتغير الإعدادات والسياسات بين الإصدارات."
      },
      "overview": {
        "id": "what-is-vidbee",
        "title": "ما هو VidBee؟",
        "content": [
          "**VidBee قائمة انتظار للوسائط: تضيف روابط أو ملفات فينزّلها بأداتي yt-dlp وFFmpeg ويحفظ مكتبة.** يقول المشروع إنه يدعم أكثر من 1000 موقع واشتراكات RSS، ولا يدعم المحتوى المحمي بـ DRM.",
          "النصوص قابلة للبحث وتميّز المتحدثين وترتبط بالتشغيل، ويصف التوثيق هذه المكتبة بأنها تجريبية."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**يُنزَّل VidBee مجاناً من الموقع الرسمي أو صفحة إصدارات GitHub.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "Windows",
            "طريقة الحصول": "[مثبّت أو نسخة محمولة أو Microsoft Store](https://vidbee.org/download/)، Windows 10 أو أحدث"
          },
          {
            "الخيار": "Mac",
            "طريقة الحصول": "[صورة قرص لـ Apple Silicon أو Intel](https://vidbee.org/download/)"
          },
          {
            "الخيار": "Linux",
            "طريقة الحصول": "[AppImage أو حزمة deb](https://vidbee.org/download/)"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول": "[vidbee.org](https://vidbee.org)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[vidbee.org/privacy](https://vidbee.org/privacy/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[nexmoe/VidBee](https://github.com/nexmoe/VidBee)"
          }
        ],
        "note": "تذكر [صفحة الأسعار](https://vidbee.org/pricing/) تفريغاً مجانياً على الجهاز واستخدام مفاتيح الذكاء الخاصة بك. وتُفوتر خطط VidBee Cloud المدفوعة بالدولار الأمريكي ابتداءً من $5 شهرياً. وحسب صفحة التنزيل لا يوجد تطبيق رسمي لـ Android أو iOS."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات المؤكدة من المصادر",
        "content": [
          "**هذه البنود من التوثيق الرسمي ولم يُختبر أي منها هنا.**"
        ],
        "items": [
          "**تحويل الكلام إلى نص محلياً** بأكثر من 100 لغة بنماذج Whisper.",
          "**تمييز المتحدثين** بعدد تلقائي أو محدد.",
          "**طلبات ذكاء** للتلخيص والأسئلة الشائعة والخرائط الذهنية والترجمة بمزوّدين سحابيين أو محليين.",
          "**التصدير** نصاً أو Markdown أو ترجمة مكتوبة أو فيديو بترجمة.",
          "**تنزيلات واشتراكات** بقائمة انتظار وقوائم تشغيل وقنوات وRSS."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**يقول التوثيق إن التعرّف على الكلام يعمل على حاسوبك ودون اتصال بعد تنزيل النماذج أول مرة.** أما طلبات الذكاء فيرسَل الطلب والنص إلى المزوّد المختار حسب [صفحة الذكاء](https://vidbee.org/docs/ai-prompts/).",
          "تقول سياسة الخصوصية إن تطبيق سطح المكتب لا يرفع التنزيلات ولا مكتبة الوسائط إلا إذا أرسلت شيئاً إلى VidBee Cloud، ويمكن إيقاف التحليلات الاختيارية من الإعدادات."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المطوّر وقراءتنا للشيفرة. لم تفحص PromptQuorum حركة الشبكة."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**من يجمع المقابلات أو المحاضرات أو البودكاست** ويريد نصاً قابلاً للبحث على جهازه.",
          "**مستخدمو Ollama أو LM Studio** الراغبون في تلخيص دون نموذج سحابي.",
          "**من يراجع الإعدادات** قبل البدء."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "القيود والنقاط المفتوحة",
        "items": [
          "**حجم النموذج والسرعة.** تعمل مهمة تفريغ واحدة افتراضياً ويُختار النموذج حسب الجهاز.",
          "**الدقة.** يُظهر توثيق المشروع نفسه أخطاء تعرّف في فحص قصير، فراجع النص مع الصوت.",
          "**تغيّر المواقع.** تعتمد أدوات التنزيل على مواقع خارجية قد تتغير فتتعطل.",
          "**حدود قانونية.** تشترط الشروط استخداماً مشروعاً، وتبقى حقوق النشر وقواعد المنصات سارية."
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
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[Rescript](/ar/power-local-llm/rescript-review)",
            "المنصات": "Mac, Windows, Linux, web",
            "السعر / الترخيص": "مجاني لغير الأغراض التجارية / PolyForm Noncommercial",
            "الفرق الرئيسي": "تحرير الفيديو من خلال النص"
          },
          {
            "التطبيق": "[SmartSub](/ar/power-local-llm/smartsub-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "مخصص لإنشاء الترجمة المكتوبة"
          },
          {
            "التطبيق": "[FunClip](/ar/power-local-llm/funclip-review)",
            "المنصات": "Web",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "واجهة ويب للقص حسب النص"
          }
        ],
        "note": "قارن الشروط الحالية في كل صفحة؛ لم تُختبر هذه الأدوات جنباً إلى جنب."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل VidBee مجاني؟",
            "a": "نعم لتطبيق سطح المكتب، وVidBee Cloud خدمة مدفوعة اختيارية."
          },
          {
            "q": "هل يعمل دون إنترنت؟",
            "a": "التفريغ نعم بعد تنزيل النماذج، أما تنزيل الوسائط والذكاء السحابي فيحتاجان اتصالاً."
          },
          {
            "q": "هل استخدامه قانوني؟",
            "a": "البرنامج مفتوح المصدر، وجواز تنزيل معيّن يعتمد على حقوقك وشروط المنصة والقانون المحلي."
          },
          {
            "q": "هل يوجد تطبيق للهاتف؟",
            "a": "لا يوجد رسمي حسب صفحة التنزيل."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يجمع VidBee التنزيل والتفريغ المحلي وتمييز المتحدثين، وتطبيق سطح المكتب بلا تكلفة. قرّر بشأن التحليلات قبل أول استخدام، واختر مزوّد ذكاء محلياً إن كان النص حساساً. ولا تزال مكتبة النصوص تجريبية."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[vidbee.org](https://vidbee.org) — الموقع الرسمي",
          "[vidbee.org/docs/transcribe](https://vidbee.org/docs/transcribe/) — التفريغ المحلي",
          "[vidbee.org/docs/ai-prompts](https://vidbee.org/docs/ai-prompts/) — المزوّدون والطلبات",
          "[VidBee 2.6.1](https://github.com/nexmoe/VidBee/releases/tag/v2.6.1) — الإصدار",
          "[Privacy policy](https://vidbee.org/privacy/) — محدّثة في 5 سبتمبر 2026",
          "[Settings source](https://github.com/nexmoe/VidBee/blob/v2.6.1/apps/desktop/src/shared/types/index.ts) — القيمة الافتراضية للتحليلات في 2.6.1",
          "[Pricing](https://vidbee.org/pricing/) — خطط Cloud"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[Rescript Review](/ar/power-local-llm/rescript-review) — التحرير من النص",
          "[SmartSub Review](/ar/power-local-llm/smartsub-review) — إنشاء الترجمة",
          "[FunClip Review](/ar/power-local-llm/funclip-review) — القص حسب النص",
          "[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory)"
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
    "title": "VidBee: 사용 전에 분석 설정부터 확인하세요",
    "seoTitle": "VidBee 리뷰: 사용 전에 분석 설정부터 확인하세요",
    "intro": "[VidBee](https://vidbee.org)는 Windows, macOS, Linux용 무료 데스크톱 앱(MIT 라이선스)으로, 동영상과 오디오를 내려받고 내 컴퓨터에서 검색 가능한 녹취록을 만듭니다. 현재 게시된 버전은 2.6.1(2026년 12월 13일)입니다. 2026년 12월 25일에 공식 사이트, 문서, 개인정보처리방침, 소스 코드를 읽고 작성했으며 PromptQuorum은 VidBee를 설치하거나 시험하지 않았습니다.",
    "metaDescription": "VidBee 2.6.1은 로컬 받아쓰기를 갖춘 무료 다운로더입니다. 분석 설정, AI 프롬프트의 전송 대상, 유료 Cloud 내용을 정리했습니다.",
    "twitterDescription": "VidBee는 로컬에서 받아씁니다. 2.6.1 소스에서는 사용 분석이 기본으로 켜져 있습니다.",
    "audience": "동영상·오디오를 내 컴퓨터에서 내려받아 받아쓰고, 무엇이 밖으로 나가는지 알고 싶은 분을 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "VidBee 리뷰",
    "targetKeywords": [
      "vidbee 리뷰",
      "vidbee 안전",
      "vidbee 받아쓰기",
      "vidbee cloud 가격",
      "vidbee 로컬 AI",
      "vidbee 분석 설정"
    ],
    "current_models_mentioned": [
      "Whisper",
      "SenseVoice",
      "Parakeet",
      "Qwen3-ASR"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "x64 PC"
    ],
    "leadAnswerBlock": "**VidBee는 음성을 내 컴퓨터에서 받아쓰는 무료 다운로더입니다.** **먼저 설정을 여십시오. 2.6.1 소스 코드에서는 앱 사용 분석이 기본으로 켜져 있습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "VidBee가 내 컴퓨터에서 데이터를 보냅니까?",
        "answer": "[문서](https://vidbee.org/docs/transcribe/)에 따르면 음성 인식은 로컬에서 이루어지지만, 선택형 분석과 선택한 AI 업체는 데이터를 받을 수 있습니다.",
        "bullets": [
          "원하지 않으면 분석(\"Help improve VidBee\")을 끄십시오.",
          "AI 프롬프트를 내 컴퓨터에 두려면 Ollama나 LM Studio를 선택하십시오.",
          "접근 권한이 있는 콘텐츠만 내려받으십시오."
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
        "label": "VidBee 설치 전에 확인할 것",
        "anchor": "before-you-install"
      },
      {
        "label": "VidBee란 무엇입니까?",
        "anchor": "what-is-vidbee"
      },
      {
        "label": "내려받기",
        "anchor": "get-it"
      },
      {
        "label": "출처로 확인한 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "이런 분께 맞습니다",
        "anchor": "who-should-use"
      },
      {
        "label": "한계와 미확인 사항",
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
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "VidBee는 지원 사이트의 동영상과 오디오를 저장하고 로컬 음성 모델로 녹취록을 만드는 오픈 소스 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "링크나 파일을 넣으면 저장한 뒤 내 컴퓨터에서 말한 내용을 글로 옮기고, 그 글에 대해 AI에게 물어볼 수 있습니다."
          }
        ],
        "items": [
          "2.6.1은 2026년 12월 13일 출시되었고, 기본 브랜치의 최근 커밋은 2026년 12월 14일입니다.",
          "Whisper, SenseVoice, Parakeet, Qwen3-ASR로 로컬 받아쓰기를 하며 [문서](https://vidbee.org/docs/transcribe/)는 음성을 클라우드 음성 서비스에 보내지 않는다고 설명합니다.",
          "AI 프롬프트는 선택한 업체로 녹취록을 보냅니다. Ollama 같은 로컬 업체면 내 컴퓨터에 남습니다.",
          "선택형 VidBee Cloud는 월 $5부터이며 데스크톱 앱은 무료입니다.",
          "MIT 라이선스. 개인정보처리방침은 개인 사업자 Nexmoe를 명시하며 국가는 적지 않았습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026년 12월 25일에 읽은 VidBee 웹사이트, 문서, 개인정보처리방침, 소스 코드를 근거로 합니다. PromptQuorum은 설치, 실행, 측정을 하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "VidBee 설치 전에 확인할 것",
        "content": "**분석 설정, AI 업체, 다운로드 권리를 확인하십시오.**",
        "items": [
          "첫 화면에 없는 점: [2.6.1 설정 코드](https://github.com/nexmoe/VidBee/blob/v2.6.1/apps/desktop/src/shared/types/index.ts)에서 분석은 기본값이 켜짐이며, 데스크톱 코드는 이 스위치 아래에서 Google Analytics와 오류 보고를 불러옵니다. 소스를 읽은 것이며 동작을 관찰한 시험은 아닙니다.",
          "[개인정보처리방침](https://vidbee.org/privacy/)은 선택형 분석을 설정에서 끌 수 있다고 밝히며 웹사이트와 앱 분석에 Rybbit을 명시합니다.",
          "macOS: \"파일이 손상되었습니다\" 메시지에 대한 터미널 명령이 프로젝트 [FAQ](https://vidbee.org/docs/faq/)에 있습니다.",
          "확인 당시 다운로드 페이지에는 2.6.0이 표시되었고, 게시된 최신 버전은 2.6.1이었습니다.",
          "이 페이지가 더하는 것: 기본 설정, 데이터 흐름, 대안을 한곳에 정리했습니다."
        ],
        "note": "2026년 12월 25일 확인. 설정과 방침은 버전에 따라 바뀔 수 있습니다."
      },
      "overview": {
        "id": "what-is-vidbee",
        "title": "VidBee란 무엇입니까?",
        "content": [
          "**VidBee는 미디어 대기열 앱입니다. 링크나 파일을 넣으면 yt-dlp와 FFmpeg로 내려받아 라이브러리에 보관합니다.** 1000개 이상의 사이트와 RSS 구독을 지원하며 DRM 보호 콘텐츠는 지원하지 않는다고 합니다.",
          "녹취록은 검색할 수 있고 화자를 구분하며 재생과 연결됩니다. 문서는 이 기능을 실험적이라고 표시합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "내려받기",
        "content": [
          "**VidBee는 공식 사이트나 GitHub 릴리스에서 무료로 받습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Windows",
            "받는 방법": "[설치 버전, 휴대용 버전 또는 Microsoft Store](https://vidbee.org/download/), Windows 10 이상"
          },
          {
            "항목": "Mac",
            "받는 방법": "[Apple Silicon 또는 Intel 디스크 이미지](https://vidbee.org/download/)"
          },
          {
            "항목": "Linux",
            "받는 방법": "[AppImage 또는 deb 패키지](https://vidbee.org/download/)"
          },
          {
            "항목": "공식 웹사이트",
            "받는 방법": "[vidbee.org](https://vidbee.org)"
          },
          {
            "항목": "개인정보처리방침",
            "받는 방법": "[vidbee.org/privacy](https://vidbee.org/privacy/)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[nexmoe/VidBee](https://github.com/nexmoe/VidBee)"
          }
        ],
        "note": "[가격 페이지](https://vidbee.org/pricing/)에 따르면 기기 내 받아쓰기는 무료이고 내 AI 키를 쓸 수 있습니다. 유료 VidBee Cloud 요금제는 미국 달러로 월 $5부터 청구됩니다. 다운로드 페이지에 따르면 공식 Android·iOS 앱은 없습니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인한 기능",
        "content": [
          "**다음 항목은 공식 문서에 근거하며 직접 시험하지 않았습니다.**"
        ],
        "items": [
          "**로컬 음성 인식.** Whisper 계열 모델로 100개 이상의 언어.",
          "**화자 구분.** 자동 또는 지정한 화자 수.",
          "**AI 프롬프트.** 클라우드 또는 로컬 업체로 요약, FAQ, 마인드맵, 번역.",
          "**내보내기.** 텍스트, Markdown, 자막, 자막 포함 동영상.",
          "**다운로드와 구독.** 대기열, 재생목록, 채널, RSS."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**문서에 따르면 음성 인식은 내 컴퓨터에서 실행되며 첫 모델 다운로드 후에는 오프라인으로 동작합니다.** AI 프롬프트는 다릅니다. [AI 안내](https://vidbee.org/docs/ai-prompts/)에 따르면 프롬프트와 녹취록이 선택한 업체로 전송됩니다.",
          "개인정보처리방침은 VidBee Cloud로 보내지 않는 한 다운로드와 미디어 라이브러리를 업로드하지 않는다고 밝힙니다. 선택형 분석은 설정에서 끌 수 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "개발자의 설명과 소스를 읽은 내용입니다. PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "이런 분께 맞습니다",
        "items": [
          "**인터뷰, 강연, 팟캐스트를 모으고** 내 컴퓨터에서 검색 가능한 글이 필요한 분.",
          "**Ollama나 LM Studio 사용자**로 클라우드 없이 요약하려는 분.",
          "**시작 전에 설정을 확인할 수 있는 분.**"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "한계와 미확인 사항",
        "items": [
          "**모델 크기와 속도.** 기본값은 받아쓰기 작업 한 번에 하나이며 모델은 컴퓨터 사양에 맞춰 고릅니다.",
          "**정확도.** 프로젝트 문서의 짧은 확인에서도 인식 오류가 나타나므로 음성과 대조하십시오.",
          "**사이트 변경.** 다운로더는 외부 사이트에 의존하므로 변경 시 실패할 수 있습니다.",
          "**법적 한계.** 약관은 적법한 사용을 요구하며 저작권과 플랫폼 규칙은 그대로 적용됩니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "지원 환경",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[Rescript](/ko/power-local-llm/rescript-review)",
            "지원 환경": "Mac, Windows, Linux, web",
            "가격 / 라이선스": "비상업적 사용 무료 / PolyForm Noncommercial",
            "핵심 차이": "녹취록 기반 동영상 편집"
          },
          {
            "앱": "[SmartSub](/ko/power-local-llm/smartsub-review)",
            "지원 환경": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "자막 생성에 특화"
          },
          {
            "앱": "[FunClip](/ko/power-local-llm/funclip-review)",
            "지원 환경": "Web",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "녹취록으로 자르는 웹 UI"
          }
        ],
        "note": "최신 조건은 각 페이지에서 비교하십시오. 나란히 시험한 적은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "VidBee는 무료입니까?",
            "a": "데스크톱 앱은 무료이며 VidBee Cloud는 선택형 유료 서비스입니다."
          },
          {
            "q": "한국어를 지원합니까?",
            "a": "화면 언어 파일에 한국어가 있습니다. 번역 완성도와 인식 정확도는 확인하지 않았습니다."
          },
          {
            "q": "사용해도 합법입니까?",
            "a": "소프트웨어는 오픈 소스이며, 특정 다운로드의 허용 여부는 권리, 플랫폼 약관, 현지 법에 따라 다릅니다."
          },
          {
            "q": "모바일 앱이 있습니까?",
            "a": "다운로드 페이지에 따르면 공식 앱은 없습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "VidBee는 다운로드, 로컬 받아쓰기, 화자 구분을 한데 모았고 데스크톱 앱은 무료입니다. 처음 쓰기 전에 분석 설정을 결정하고, 내용이 민감하면 로컬 AI 업체를 고르십시오. 녹취록 라이브러리는 아직 실험 단계입니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[vidbee.org](https://vidbee.org) — 공식 사이트",
          "[vidbee.org/docs/transcribe](https://vidbee.org/docs/transcribe/) — 로컬 받아쓰기",
          "[vidbee.org/docs/ai-prompts](https://vidbee.org/docs/ai-prompts/) — 업체와 프롬프트",
          "[VidBee 2.6.1](https://github.com/nexmoe/VidBee/releases/tag/v2.6.1) — 릴리스",
          "[Privacy policy](https://vidbee.org/privacy/) — 2026년 9월 5일 업데이트",
          "[Settings source](https://github.com/nexmoe/VidBee/blob/v2.6.1/apps/desktop/src/shared/types/index.ts) — 2.6.1의 분석 기본값",
          "[Pricing](https://vidbee.org/pricing/) — Cloud 요금제"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[Rescript Review](/ko/power-local-llm/rescript-review) — 녹취록 기반 편집",
          "[SmartSub Review](/ko/power-local-llm/smartsub-review) — 자막 생성",
          "[FunClip Review](/ko/power-local-llm/funclip-review) — 녹취록으로 자르기",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  },
}
