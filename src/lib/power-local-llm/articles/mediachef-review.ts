// MediaChef Review: Windows Uses the CPU by Default
// Slug: mediachef-review
// Sources (all read 2026-12-25, no hands-on testing): mediachef.app, GitHub Kom1sh/mediachef (README, LICENSE, releases, commits). Facts: docs/name-search-facts/mediachef.md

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
    "originalSource": "https://mediachef.app",
    "nugget": {
      "angle": "Windows transcription runs on the CPU",
      "fact": "The project README says Windows uses the embedded CPU engine for transcription by default, and the website says MediaChef works on your CPU.",
      "sourceUrl": "https://github.com/Kom1sh/mediachef#readme",
      "readDate": "2026-12-25"
    },
    "title": "MediaChef Review: Windows Uses the CPU by Default",
    "seoTitle": "MediaChef Review: Windows Uses the CPU by Default",
    "intro": "MediaChef is a free, GPL-3.0 desktop app that converts video and audio with FFmpeg and turns speech into text with Whisper, for macOS on Apple Silicon, Windows and Linux. The version reviewed is 1.0.3 (released 22 December 2026). This review is based on mediachef.app and the GitHub project, read on 25 December 2026; PromptQuorum has not installed or tested MediaChef.",
    "metaDescription": "MediaChef review: free offline video converter with Whisper transcripts and subtitles. Model sizes, unsigned builds, dictation and platform limits.",
    "twitterDescription": "MediaChef review: free offline video converter with Whisper transcripts and subtitles. Model sizes, unsigned builds, dictation and platform limits.",
    "audience": "People who want to convert, cut and transcribe recordings on their own computer without uploading them.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "MediaChef review",
    "targetKeywords": [
      "MediaChef review",
      "mediachef app",
      "offline video converter",
      "offline whisper subtitles",
      "FFmpeg desktop app"
    ],
    "current_models_mentioned": [
      "Whisper",
      "large-v3-turbo"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**MediaChef is a free desktop app that wraps FFmpeg and Whisper in ready-made recipe cards.** **Speech recognition runs on your computer; on Windows the project says it uses the CPU by default.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does MediaChef upload my files?",
        "answer": "According to the project, no: conversion and transcription run on your computer. It downloads a Whisper model once and checks for updates at start.",
        "bullets": [
          "19 built-in recipes for converting, cutting and transcribing.",
          "Four Whisper models from 78 MB to 1.62 GB.",
          "Builds are not signed by Apple or Microsoft."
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
        "label": "Before You Install MediaChef",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is MediaChef?",
        "anchor": "what-is-mediachef"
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
            "text": "MediaChef converts video and audio and creates transcripts and subtitles on your own computer."
          },
          {
            "type": "plain-terms",
            "text": "You drop a file into the window, pick a card such as extract audio or make subtitles, and the result is saved next to the original."
          }
        ],
        "items": [
          "Free under GPL-3.0, made by Egor Protasov.",
          "Runs on Apple Silicon Macs, 64-bit Windows 10 or 11 and x86_64 Linux.",
          "FFmpeg and whisper.cpp are included; models download on request.",
          "The project is young and its builds are unsigned.",
          "Last update found: 22 December 2026, so no stale-project warning applies."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Claims on this page come from the maker. PromptQuorum ran no conversion, accuracy or speed tests."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install MediaChef",
        "content": "**The builds are not signed, so your system asks for confirmation on the first launch.** The release files include a short how-to for each platform.",
        "items": [
          "Not up front: the [project README](https://github.com/Kom1sh/mediachef#readme) says Windows uses the embedded CPU engine by default, so large models can be slow there.",
          "Unclear point: the README says dictation is off until you turn it on, and also that it is on by default on macOS. Check the Dictation tab after installing.",
          "Be careful: global dictation on Linux needs an X11 session and does not work under Wayland. Recording other people may require their consent where you live.",
          "Alternatives: [Vibe](/power-local-llm/vibe-transcribe-review) for transcription only, [Subtitle Edit](/power-local-llm/subtitle-edit-review) for editing subtitles.",
          "What this page adds: model sizes, platform limits and network behaviour in one place."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed MediaChef."
      },
      "overview": {
        "id": "what-is-mediachef",
        "title": "What Is MediaChef?",
        "content": [
          "**MediaChef is a desktop front end for FFmpeg and whisper.cpp.** The [official site](https://mediachef.app/en/) says it shows only the recipes that fit the file you drop in, with a preview of the exact FFmpeg command.",
          "Recipes cover trimming, compressing to a target size, extracting MP3, making GIFs, writing transcripts as TXT, SRT, VTT or JSON, translating speech into English and burning subtitles into video."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**MediaChef is downloaded free from the official website or GitHub releases.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "macOS",
            "How to get it": "Apple Silicon only, .dmg (88 MB) or .zip from the [website](https://mediachef.app/en/)"
          },
          {
            "Option": "Windows 10 or 11",
            "How to get it": "64-bit installer (104 MB) ([download](https://mediachef.app/en/))"
          },
          {
            "Option": "Linux",
            "How to get it": "x86_64 AppImage (204 MB) or .deb (141 MB) ([download](https://mediachef.app/en/))"
          },
          {
            "Option": "Website",
            "How to get it": "[mediachef.app](https://mediachef.app/en/)"
          },
          {
            "Option": "Package managers",
            "How to get it": "Homebrew tap, Scoop bucket and winget manifests, per the project"
          },
          {
            "Option": "Source code",
            "How to get it": "[Kom1sh/mediachef](https://github.com/Kom1sh/mediachef), GPL-3.0"
          },
          {
            "Option": "All releases",
            "How to get it": "[releases page](https://github.com/Kom1sh/mediachef/releases/latest)"
          }
        ],
        "note": "FFmpeg 9.0.1 and whisper.cpp 1.7.6 ship inside the download; Whisper models are fetched separately."
      },
      "features": {
        "id": "key-features",
        "title": "What It Does",
        "content": [
          "**The features below come from the website and README.**"
        ],
        "items": [
          "**Recipes.** 19 built-in jobs plus a custom FFmpeg command.",
          "**Whisper models.** tiny (78 MB), base (148 MB), small (488 MB, default) and large-v3-turbo (1.62 GB).",
          "**Subtitles.** SRT or WebVTT files, or subtitles burned into the video.",
          "**Dictation.** A global key records speech and types it into the focused field; macOS needs the Accessibility permission.",
          "**Languages.** The interface comes in ten languages; spoken language is detected automatically."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**According to the project, your files never leave the computer and the app collects nothing.** The network is used to download models and to check for a new version at start.",
          "The website, not the app, counts visits with Yandex Metrica and Google Analytics cookies, which you can turn off. Dictated text is not written to disk by default. These are maker statements; PromptQuorum did not inspect the traffic."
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
            "Key difference": "Transcription app for audio and video files with several model families"
          },
          {
            "App": "[Subtitle Edit](/power-local-llm/subtitle-edit-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Subtitle editor with optional local Whisper transcription"
          },
          {
            "App": "[Handy](/power-local-llm/handy-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Dictation-only tool that pastes text into other apps"
          }
        ],
        "note": "Check each app's own page before choosing; PromptQuorum did not test these apps against each other."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Which Mac do I need?",
            "a": "An Apple Silicon Mac. The download page lists no Intel Mac build."
          },
          {
            "q": "Can it translate into other languages than English?",
            "a": "No. The speech translation recipe turns speech into English text or subtitles."
          },
          {
            "q": "Does transcription work without internet?",
            "a": "Yes, after you have downloaded a model once, according to the website."
          },
          {
            "q": "How accurate are the transcripts?",
            "a": "It depends on the model you choose. PromptQuorum did not test accuracy."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "MediaChef suits people who want common media conversions and local transcripts without learning FFmpeg commands. The costs are unsigned builds, a young project and, per the README, CPU-only transcription by default on Windows. Speed and accuracy were not tested here."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[MediaChef website](https://mediachef.app/en/): recipes, models, downloads and privacy, read 25 December 2026.",
          "[MediaChef on GitHub](https://github.com/Kom1sh/mediachef): README and license, read 25 December 2026.",
          "[MediaChef releases](https://github.com/Kom1sh/mediachef/releases/latest): version 1.0.3, read 25 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Vibe Review](/power-local-llm/vibe-transcribe-review)",
          "[Local voice and audio tools compared](/power-local-llm/local-llm-voice-audio-compared): the comparison guide for this category.",
          "[Local LLM Software Directory](/directory): the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle","author":authorRef(),
      "headline": "MediaChef Review: Windows Uses the CPU by Default",
      "description": "MediaChef review: free offline video converter with Whisper transcripts and subtitles. Model sizes, unsigned builds, dictation and platform limits.",
      "url": "https://www.promptquorum.com/power-local-llm/mediachef-review",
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
        "audienceType": "People who want to convert media files and transcribe them without uploading them"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "MediaChef"
        },
        {
          "@type": "Thing",
          "name": "Speech recognition"
        },
        {
          "@type": "Thing",
          "name": "FFmpeg"
        },
        {
          "@type": "Thing",
          "name": "Subtitles"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/mediachef-review"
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
          "name": "MediaChef Review",
          "item": "https://www.promptquorum.com/power-local-llm/mediachef-review"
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
    "title": "MediaChef: Windows transkribiert standardmäßig per CPU",
    "seoTitle": "MediaChef: Windows transkribiert standardmäßig per CPU",
    "intro": "MediaChef ist eine kostenlose Desktop-App unter GPL-3.0, die Video und Audio mit FFmpeg konvertiert und Sprache mit Whisper in Text umwandelt, für macOS auf Apple Silicon, Windows und Linux. Geprüft wurde Version 1.0.3 (veröffentlicht am 22. Dezember 2026). Diese Rezension stützt sich auf mediachef.app und das GitHub-Projekt, gelesen am 25. Dezember 2026; PromptQuorum hat MediaChef weder installiert noch getestet.",
    "metaDescription": "MediaChef-Rezension: kostenloser Offline-Videokonverter mit Whisper-Transkripten und Untertiteln. Modellgrößen, Signatur, Diktat und Plattformgrenzen.",
    "twitterDescription": "MediaChef-Rezension: kostenloser Offline-Videokonverter mit Whisper-Transkripten und Untertiteln. Modellgrößen, Signatur, Diktat und Plattformgrenzen.",
    "audience": "Menschen, die Aufnahmen auf dem eigenen Rechner konvertieren, schneiden und transkribieren wollen, ohne sie hochzuladen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "MediaChef Rezension",
    "targetKeywords": [
      "MediaChef Rezension",
      "mediachef app",
      "Offline Videokonverter",
      "Whisper Untertitel offline",
      "FFmpeg Desktop App"
    ],
    "current_models_mentioned": [
      "Whisper",
      "large-v3-turbo"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**MediaChef ist eine kostenlose Desktop-App, die FFmpeg und Whisper als fertige Rezeptkarten anbietet.** **Die Spracherkennung läuft auf Ihrem Rechner; unter Windows nutzt sie laut Projekt standardmäßig die CPU.**",
    "quickAnswerTop": {
      "de": {
        "question": "Lädt MediaChef meine Dateien hoch?",
        "answer": "Laut Projekt nein: Konvertierung und Transkription laufen auf Ihrem Rechner. Die App lädt einmal ein Whisper-Modell und prüft beim Start auf Updates.",
        "bullets": [
          "19 fertige Rezepte zum Konvertieren, Schneiden und Transkribieren.",
          "Vier Whisper-Modelle von 78 MB bis 1,62 GB.",
          "Die Versionen sind nicht von Apple oder Microsoft signiert."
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
        "label": "Bevor Sie MediaChef installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist MediaChef?",
        "anchor": "what-is-mediachef"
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
            "text": "MediaChef konvertiert Video und Audio und erstellt Transkripte und Untertitel auf Ihrem eigenen Rechner."
          },
          {
            "type": "plain-terms",
            "text": "Sie ziehen eine Datei ins Fenster, wählen eine Karte wie Audio extrahieren oder Untertitel erstellen, und das Ergebnis liegt neben dem Original."
          }
        ],
        "items": [
          "Kostenlos unter GPL-3.0, entwickelt von Egor Protasov.",
          "Läuft auf Apple-Silicon-Macs, 64-Bit-Windows 10 oder 11 und x86_64-Linux.",
          "FFmpeg und whisper.cpp sind enthalten; Modelle werden bei Bedarf geladen.",
          "Das Projekt ist jung, und seine Versionen sind unsigniert.",
          "Letzte gefundene Aktualisierung: 22. Dezember 2026, daher kein Veraltet-Hinweis."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Die Angaben auf dieser Seite stammen vom Hersteller. PromptQuorum hat keine Tests zu Konvertierung, Genauigkeit oder Tempo durchgeführt."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie MediaChef installieren",
        "content": "**Die Versionen sind nicht signiert, daher fragt Ihr System beim ersten Start nach.** Den Release-Dateien liegt für jede Plattform eine kurze Anleitung bei.",
        "items": [
          "Nicht auf den ersten Blick: Laut [README](https://github.com/Kom1sh/mediachef#readme) nutzt Windows standardmäßig die eingebettete CPU-Engine, große Modelle können dort also langsam sein.",
          "Unklar: Laut README ist das Diktat erst nach dem Einschalten aktiv, unter macOS aber auch standardmäßig eingeschaltet. Prüfen Sie nach der Installation den Diktat-Tab.",
          "Vorsicht: Das globale Diktat benötigt unter Linux eine X11-Sitzung und funktioniert nicht unter Wayland. Für Aufnahmen anderer Personen kann deren Einwilligung nötig sein.",
          "Alternativen: [Vibe](/de/power-local-llm/vibe-transcribe-review) nur zum Transkribieren, [Subtitle Edit](/de/power-local-llm/subtitle-edit-review) zum Bearbeiten von Untertiteln.",
          "Was diese Seite ergänzt: Modellgrößen, Plattformgrenzen und Netzwerkverhalten an einer Stelle."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat MediaChef nicht installiert."
      },
      "overview": {
        "id": "what-is-mediachef",
        "title": "Was ist MediaChef?",
        "content": [
          "**MediaChef ist eine Desktop-Oberfläche für FFmpeg und whisper.cpp.** Laut [offizieller Website](https://mediachef.app/de/) zeigt sie nur die Rezepte, die zur abgelegten Datei passen, samt Vorschau des genauen FFmpeg-Befehls.",
          "Die Rezepte decken Zuschneiden, Komprimieren auf eine Zielgröße, MP3-Export, GIFs, Transkripte als TXT, SRT, VTT oder JSON, Übersetzung der Sprache ins Englische und eingebrannte Untertitel ab."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**MediaChef gibt es kostenlos auf der offiziellen Website oder in den GitHub-Releases.**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "macOS",
            "So bekommen Sie es": "Nur Apple Silicon, .dmg (88 MB) oder .zip auf der [Website](https://mediachef.app/de/)"
          },
          {
            "Option": "Windows 10 oder 11",
            "So bekommen Sie es": "64-Bit-Installer (104 MB) ([Download](https://mediachef.app/de/))"
          },
          {
            "Option": "Linux",
            "So bekommen Sie es": "x86_64-AppImage (204 MB) oder .deb (141 MB) ([Download](https://mediachef.app/de/))"
          },
          {
            "Option": "Website",
            "So bekommen Sie es": "[mediachef.app](https://mediachef.app/de/)"
          },
          {
            "Option": "Paketmanager",
            "So bekommen Sie es": "Homebrew-Tap, Scoop-Bucket und winget-Manifeste laut Projekt"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[Kom1sh/mediachef](https://github.com/Kom1sh/mediachef), GPL-3.0"
          },
          {
            "Option": "Alle Versionen",
            "So bekommen Sie es": "[Releases-Seite](https://github.com/Kom1sh/mediachef/releases/latest)"
          }
        ],
        "note": "FFmpeg 9.0.1 und whisper.cpp 1.7.6 sind im Download enthalten; Whisper-Modelle werden separat geladen."
      },
      "features": {
        "id": "key-features",
        "title": "Was die App kann",
        "content": [
          "**Die folgenden Funktionen stammen von der Website und aus dem README.**"
        ],
        "items": [
          "**Rezepte.** 19 fertige Aufgaben plus ein eigener FFmpeg-Befehl.",
          "**Whisper-Modelle.** tiny (78 MB), base (148 MB), small (488 MB, Standard) und large-v3-turbo (1,62 GB).",
          "**Untertitel.** SRT- oder WebVTT-Dateien oder ins Video eingebrannte Untertitel.",
          "**Diktat.** Eine globale Taste nimmt Sprache auf und tippt sie ins aktive Feld; macOS verlangt die Berechtigung für Bedienungshilfen.",
          "**Sprachen.** Die Oberfläche gibt es in zehn Sprachen; die gesprochene Sprache wird automatisch erkannt."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Projekt verlassen Ihre Dateien den Rechner nicht, und die App sammelt nichts.** Das Netzwerk wird für Modell-Downloads und die Update-Prüfung beim Start genutzt.",
          "Die Website, nicht die App, zählt Besuche mit Cookies von Yandex Metrica und Google Analytics, die Sie abschalten können. Diktierter Text wird standardmäßig nicht gespeichert. Das sind Angaben des Herstellers; PromptQuorum hat den Datenverkehr nicht untersucht."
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
            "Wichtigster Unterschied": "Transkriptions-App für Audio- und Videodateien mit mehreren Modellfamilien"
          },
          {
            "App": "[Subtitle Edit](/de/power-local-llm/subtitle-edit-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Untertitel-Editor mit optionaler lokaler Whisper-Transkription"
          },
          {
            "App": "[Handy](/de/power-local-llm/handy-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Reines Diktierwerkzeug, das Text in andere Apps einfügt"
          }
        ],
        "note": "Prüfen Sie vor der Wahl die Seite der jeweiligen App; PromptQuorum hat diese Apps nicht gegeneinander getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Welchen Mac brauche ich?",
            "a": "Einen Mac mit Apple Silicon. Die Download-Seite nennt keinen Build für Intel-Macs."
          },
          {
            "q": "Übersetzt die App in andere Sprachen als Englisch?",
            "a": "Nein. Das Übersetzungsrezept macht aus Sprache englischen Text oder Untertitel."
          },
          {
            "q": "Funktioniert die Transkription ohne Internet?",
            "a": "Ja, laut Website, nachdem Sie einmal ein Modell geladen haben."
          },
          {
            "q": "Wie genau sind die Transkripte?",
            "a": "Das hängt vom gewählten Modell ab. PromptQuorum hat die Genauigkeit nicht getestet."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "MediaChef passt zu Menschen, die gängige Medienkonvertierungen und lokale Transkripte ohne FFmpeg-Befehle möchten. Der Preis sind unsignierte Versionen, ein junges Projekt und laut README unter Windows standardmäßig Transkription nur auf der CPU. Tempo und Genauigkeit wurden hier nicht getestet."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[MediaChef-Website](https://mediachef.app/de/): Rezepte, Modelle, Downloads und Datenschutz, gelesen am 25. Dezember 2026.",
          "[MediaChef auf GitHub](https://github.com/Kom1sh/mediachef): README und Lizenz, gelesen am 25. Dezember 2026.",
          "[MediaChef-Releases](https://github.com/Kom1sh/mediachef/releases/latest): Version 1.0.3, gelesen am 25. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Vibe-Rezension](/de/power-local-llm/vibe-transcribe-review)",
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
    "title": "MediaChef : sous Windows, transcription CPU par défaut",
    "seoTitle": "MediaChef : sous Windows, transcription CPU par défaut",
    "intro": "MediaChef est une application de bureau gratuite sous licence GPL-3.0 qui convertit la vidéo et l’audio avec FFmpeg et transcrit la parole avec Whisper, sur macOS avec Apple Silicon, Windows et Linux. La version examinée est la 1.0.3 (publiée le 22 décembre 2026). Cet avis s’appuie sur mediachef.app et le projet GitHub, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé MediaChef.",
    "metaDescription": "Avis MediaChef : convertisseur vidéo hors ligne gratuit avec transcriptions et sous-titres Whisper. Modèles, signature, dictée et limites par système.",
    "twitterDescription": "Avis MediaChef : convertisseur vidéo hors ligne gratuit avec transcriptions et sous-titres Whisper. Modèles, signature, dictée et limites par système.",
    "audience": "Les personnes qui veulent convertir, découper et transcrire des enregistrements sur leur ordinateur sans les envoyer en ligne.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis MediaChef",
    "targetKeywords": [
      "avis MediaChef",
      "mediachef application",
      "convertisseur vidéo hors ligne",
      "sous-titres whisper hors ligne",
      "application FFmpeg"
    ],
    "current_models_mentioned": [
      "Whisper",
      "large-v3-turbo"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**MediaChef est une application gratuite qui propose FFmpeg et Whisper sous forme de recettes prêtes à l’emploi.** **La reconnaissance vocale s’exécute sur votre ordinateur ; sous Windows, le projet indique qu’elle utilise le processeur par défaut.**",
    "quickAnswerTop": {
      "fr": {
        "question": "MediaChef envoie-t-il mes fichiers en ligne ?",
        "answer": "Selon le projet, non : conversion et transcription ont lieu sur votre ordinateur. L’application télécharge une fois un modèle Whisper et vérifie les mises à jour au démarrage.",
        "bullets": [
          "19 recettes pour convertir, découper et transcrire.",
          "Quatre modèles Whisper de 78 Mo à 1,62 Go.",
          "Les versions ne sont signées ni par Apple ni par Microsoft."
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
        "label": "Avant d’installer MediaChef",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que MediaChef ?",
        "anchor": "what-is-mediachef"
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
            "text": "MediaChef convertit vidéo et audio et produit transcriptions et sous-titres sur votre propre ordinateur."
          },
          {
            "type": "plain-terms",
            "text": "Vous déposez un fichier dans la fenêtre, choisissez une carte comme extraire l’audio ou créer des sous-titres, et le résultat est enregistré à côté de l’original."
          }
        ],
        "items": [
          "Gratuit sous GPL-3.0, réalisé par Egor Protasov.",
          "Fonctionne sur Mac Apple Silicon, Windows 10 ou 11 en 64 bits et Linux x86_64.",
          "FFmpeg et whisper.cpp sont inclus ; les modèles se téléchargent à la demande.",
          "Le projet est jeune et ses versions ne sont pas signées.",
          "Dernière mise à jour trouvée : 22 décembre 2026, donc aucun avertissement d’abandon."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Les affirmations de cette page viennent de l’éditeur. PromptQuorum n’a mené aucun test de conversion, de précision ou de vitesse."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer MediaChef",
        "content": "**Les versions ne sont pas signées : votre système demande confirmation au premier lancement.** Les fichiers de version contiennent un court mode d’emploi par plateforme.",
        "items": [
          "Peu mis en avant : selon le [README](https://github.com/Kom1sh/mediachef#readme), Windows utilise par défaut le moteur CPU intégré, les grands modèles peuvent donc y être lents.",
          "Point flou : le README dit que la dictée est désactivée tant que vous ne l’activez pas, et aussi qu’elle est activée par défaut sur macOS. Vérifiez l’onglet Dictée après l’installation.",
          "Prudence : la dictée globale sous Linux exige une session X11 et ne fonctionne pas sous Wayland. Enregistrer d’autres personnes peut exiger leur consentement.",
          "Alternatives : [Vibe](/fr/power-local-llm/vibe-transcribe-review) pour la transcription seule, [Subtitle Edit](/fr/power-local-llm/subtitle-edit-review) pour éditer des sous-titres.",
          "Ce que cette page ajoute : tailles des modèles, limites par plateforme et accès réseau réunis."
        ],
        "note": "Consulté le 25 décembre 2026 ; PromptQuorum n’a pas installé MediaChef."
      },
      "overview": {
        "id": "what-is-mediachef",
        "title": "Qu’est-ce que MediaChef ?",
        "content": [
          "**MediaChef est une interface de bureau pour FFmpeg et whisper.cpp.** D’après le [site officiel](https://mediachef.app/fr/), elle n’affiche que les recettes adaptées au fichier déposé, avec un aperçu de la commande FFmpeg exacte.",
          "Les recettes couvrent le découpage, la compression à une taille cible, l’export MP3, les GIF, les transcriptions en TXT, SRT, VTT ou JSON, la traduction de la parole en anglais et l’incrustation de sous-titres."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**MediaChef se télécharge gratuitement sur le site officiel ou dans les versions GitHub.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "macOS",
            "Comment l’obtenir": "Apple Silicon uniquement, .dmg (88 Mo) ou .zip sur le [site](https://mediachef.app/fr/)"
          },
          {
            "Option": "Windows 10 ou 11",
            "Comment l’obtenir": "Installateur 64 bits (104 Mo) ([télécharger](https://mediachef.app/fr/))"
          },
          {
            "Option": "Linux",
            "Comment l’obtenir": "AppImage x86_64 (204 Mo) ou .deb (141 Mo) ([télécharger](https://mediachef.app/fr/))"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[mediachef.app](https://mediachef.app/fr/)"
          },
          {
            "Option": "Gestionnaires de paquets",
            "Comment l’obtenir": "Tap Homebrew, bucket Scoop et manifestes winget selon le projet"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[Kom1sh/mediachef](https://github.com/Kom1sh/mediachef), GPL-3.0"
          },
          {
            "Option": "Toutes les versions",
            "Comment l’obtenir": "[page des versions](https://github.com/Kom1sh/mediachef/releases/latest)"
          }
        ],
        "note": "FFmpeg 9.0.1 et whisper.cpp 1.7.6 sont inclus dans le téléchargement ; les modèles Whisper sont récupérés à part."
      },
      "features": {
        "id": "key-features",
        "title": "Ce que fait l’application",
        "content": [
          "**Les fonctions suivantes viennent du site et du README.**"
        ],
        "items": [
          "**Recettes.** 19 tâches intégrées et une commande FFmpeg personnalisée.",
          "**Modèles Whisper.** tiny (78 Mo), base (148 Mo), small (488 Mo, par défaut) et large-v3-turbo (1,62 Go).",
          "**Sous-titres.** Fichiers SRT ou WebVTT, ou sous-titres incrustés dans la vidéo.",
          "**Dictée.** Une touche globale enregistre la voix et la saisit dans le champ actif ; macOS exige l’autorisation d’accessibilité.",
          "**Langues.** L’interface existe en dix langues ; la langue parlée est détectée automatiquement."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon le projet, vos fichiers ne quittent pas l’ordinateur et l’application ne collecte rien.** Le réseau sert au téléchargement des modèles et à la vérification de mise à jour au démarrage.",
          "Le site, et non l’application, mesure les visites avec les cookies Yandex Metrica et Google Analytics, désactivables. Le texte dicté n’est pas écrit sur le disque par défaut. Ce sont les déclarations de l’éditeur ; PromptQuorum n’a pas inspecté le trafic."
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
            "Différence principale": "Application de transcription de fichiers audio et vidéo avec plusieurs familles de modèles"
          },
          {
            "Application": "[Subtitle Edit](/fr/power-local-llm/subtitle-edit-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Éditeur de sous-titres avec transcription Whisper locale en option"
          },
          {
            "Application": "[Handy](/fr/power-local-llm/handy-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Outil de dictée seul qui colle le texte dans d’autres applications"
          }
        ],
        "note": "Vérifiez la page de chaque application avant de choisir ; PromptQuorum ne les a pas testées les unes contre les autres."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Quel Mac faut-il ?",
            "a": "Un Mac Apple Silicon. La page de téléchargement n’indique aucune version pour Mac Intel."
          },
          {
            "q": "Traduit-il vers d’autres langues que l’anglais ?",
            "a": "Non. La recette de traduction transforme la parole en texte ou sous-titres anglais."
          },
          {
            "q": "La transcription marche-t-elle sans Internet ?",
            "a": "Oui, selon le site, après avoir téléchargé un modèle une fois."
          },
          {
            "q": "Quelle est la précision des transcriptions ?",
            "a": "Elle dépend du modèle choisi. PromptQuorum ne l’a pas testée."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "MediaChef convient à qui veut des conversions courantes et des transcriptions locales sans apprendre les commandes FFmpeg. En contrepartie : versions non signées, projet jeune et, selon le README, transcription sur processeur par défaut sous Windows. La vitesse et la précision n’ont pas été testées ici."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de MediaChef](https://mediachef.app/fr/) : recettes, modèles, téléchargements et confidentialité, consulté le 25 décembre 2026.",
          "[MediaChef sur GitHub](https://github.com/Kom1sh/mediachef) : README et licence, consulté le 25 décembre 2026.",
          "[Versions de MediaChef](https://github.com/Kom1sh/mediachef/releases/latest) : version 1.0.3, consulté le 25 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur Vibe](/fr/power-local-llm/vibe-transcribe-review)",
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
    "title": "MediaChef: en Windows transcribe con CPU por defecto",
    "seoTitle": "MediaChef: en Windows transcribe con CPU por defecto",
    "intro": "MediaChef es una app de escritorio gratuita con licencia GPL-3.0 que convierte vídeo y audio con FFmpeg y transcribe la voz con Whisper, para macOS con Apple Silicon, Windows y Linux. La versión revisada es la 1.0.3 (publicada el 22 de diciembre de 2026). Esta reseña se basa en mediachef.app y el proyecto en GitHub, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado MediaChef.",
    "metaDescription": "Reseña de MediaChef: conversor de vídeo sin conexión y gratis con transcripciones y subtítulos Whisper. Modelos, firma, dictado y limitaciones.",
    "twitterDescription": "Reseña de MediaChef: conversor de vídeo sin conexión y gratis con transcripciones y subtítulos Whisper. Modelos, firma, dictado y limitaciones.",
    "audience": "Quien quiera convertir, recortar y transcribir grabaciones en su propio equipo sin subirlas.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña MediaChef",
    "targetKeywords": [
      "reseña MediaChef",
      "mediachef app",
      "conversor de vídeo sin conexión",
      "subtítulos whisper sin conexión",
      "app FFmpeg"
    ],
    "current_models_mentioned": [
      "Whisper",
      "large-v3-turbo"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**MediaChef es una app gratuita que presenta FFmpeg y Whisper como tarjetas de recetas listas.** **El reconocimiento de voz se ejecuta en tu equipo; en Windows el proyecto indica que usa la CPU por defecto.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿MediaChef sube mis archivos?",
        "answer": "Según el proyecto, no: la conversión y la transcripción se hacen en tu equipo. Descarga un modelo Whisper una vez y busca actualizaciones al iniciar.",
        "bullets": [
          "19 recetas para convertir, recortar y transcribir.",
          "Cuatro modelos Whisper de 78 MB a 1,62 GB.",
          "Las versiones no están firmadas por Apple ni Microsoft."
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
        "label": "Antes de instalar MediaChef",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es MediaChef?",
        "anchor": "what-is-mediachef"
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
            "text": "MediaChef convierte vídeo y audio y crea transcripciones y subtítulos en tu propio equipo."
          },
          {
            "type": "plain-terms",
            "text": "Arrastras un archivo a la ventana, eliges una tarjeta como extraer audio o crear subtítulos, y el resultado se guarda junto al original."
          }
        ],
        "items": [
          "Gratis bajo GPL-3.0, creada por Egor Protasov.",
          "Funciona en Mac con Apple Silicon, Windows 10 u 11 de 64 bits y Linux x86_64.",
          "FFmpeg y whisper.cpp vienen incluidos; los modelos se descargan al pedirlos.",
          "El proyecto es joven y sus versiones no están firmadas.",
          "Última actualización encontrada: 22 de diciembre de 2026, así que no hay aviso de abandono."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Las afirmaciones de esta página son del desarrollador. PromptQuorum no hizo pruebas de conversión, precisión ni velocidad."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar MediaChef",
        "content": "**Las versiones no están firmadas, así que tu sistema pedirá confirmación en el primer arranque.** Los archivos de cada versión incluyen una guía breve por plataforma.",
        "items": [
          "Poco destacado: según el [README](https://github.com/Kom1sh/mediachef#readme), Windows usa por defecto el motor de CPU integrado, así que los modelos grandes pueden ir lentos allí.",
          "Punto poco claro: el README dice que el dictado está apagado hasta que lo actives y también que en macOS viene activado por defecto. Revisa la pestaña de dictado tras instalar.",
          "Precaución: el dictado global en Linux necesita una sesión X11 y no funciona con Wayland. Grabar a otras personas puede requerir su consentimiento.",
          "Alternativas: [Vibe](/es/power-local-llm/vibe-transcribe-review) solo para transcribir, [Subtitle Edit](/es/power-local-llm/subtitle-edit-review) para editar subtítulos.",
          "Qué aporta esta página: tamaños de modelos, límites por plataforma y uso de red en un solo sitio."
        ],
        "note": "Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado MediaChef."
      },
      "overview": {
        "id": "what-is-mediachef",
        "title": "¿Qué es MediaChef?",
        "content": [
          "**MediaChef es una interfaz de escritorio para FFmpeg y whisper.cpp.** Según el [sitio oficial](https://mediachef.app/es/), solo muestra las recetas que encajan con el archivo, con una vista previa del comando FFmpeg exacto.",
          "Las recetas permiten recortar, comprimir a un tamaño objetivo, extraer MP3, crear GIF, generar transcripciones en TXT, SRT, VTT o JSON, traducir la voz al inglés e incrustar subtítulos en el vídeo."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**MediaChef se descarga gratis desde el sitio oficial o las versiones de GitHub.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "macOS",
            "Cómo obtenerlo": "Solo Apple Silicon, .dmg (88 MB) o .zip en el [sitio](https://mediachef.app/es/)"
          },
          {
            "Opción": "Windows 10 u 11",
            "Cómo obtenerlo": "Instalador de 64 bits (104 MB) ([descargar](https://mediachef.app/es/))"
          },
          {
            "Opción": "Linux",
            "Cómo obtenerlo": "AppImage x86_64 (204 MB) o .deb (141 MB) ([descargar](https://mediachef.app/es/))"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[mediachef.app](https://mediachef.app/es/)"
          },
          {
            "Opción": "Gestores de paquetes",
            "Cómo obtenerlo": "Tap de Homebrew, bucket de Scoop y manifiestos winget, según el proyecto"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[Kom1sh/mediachef](https://github.com/Kom1sh/mediachef), GPL-3.0"
          },
          {
            "Opción": "Todas las versiones",
            "Cómo obtenerlo": "[página de versiones](https://github.com/Kom1sh/mediachef/releases/latest)"
          }
        ],
        "note": "FFmpeg 9.0.1 y whisper.cpp 1.7.6 vienen en la descarga; los modelos Whisper se bajan aparte."
      },
      "features": {
        "id": "key-features",
        "title": "Qué hace",
        "content": [
          "**Las funciones siguientes provienen del sitio y del README.**"
        ],
        "items": [
          "**Recetas.** 19 tareas integradas y un comando FFmpeg propio.",
          "**Modelos Whisper.** tiny (78 MB), base (148 MB), small (488 MB, por defecto) y large-v3-turbo (1,62 GB).",
          "**Subtítulos.** Archivos SRT o WebVTT, o subtítulos incrustados en el vídeo.",
          "**Dictado.** Una tecla global graba la voz y la escribe en el campo activo; macOS requiere el permiso de accesibilidad.",
          "**Idiomas.** La interfaz está en diez idiomas; el idioma hablado se detecta automáticamente."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según el proyecto, tus archivos no salen del equipo y la app no recopila nada.** La red se usa para descargar modelos y buscar una versión nueva al iniciar.",
          "El sitio web, no la app, cuenta visitas con cookies de Yandex Metrica y Google Analytics, que puedes desactivar. El texto dictado no se guarda en disco por defecto. Son declaraciones del desarrollador; PromptQuorum no inspeccionó el tráfico."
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
            "Diferencia principal": "App de transcripción de archivos de audio y vídeo con varias familias de modelos"
          },
          {
            "App": "[Subtitle Edit](/es/power-local-llm/subtitle-edit-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Editor de subtítulos con transcripción Whisper local opcional"
          },
          {
            "App": "[Handy](/es/power-local-llm/handy-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Herramienta solo de dictado que pega el texto en otras apps"
          }
        ],
        "note": "Revisa la página de cada app antes de elegir; PromptQuorum no las ha probado entre sí."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Qué Mac necesito?",
            "a": "Un Mac con Apple Silicon. La página de descargas no ofrece versión para Mac con Intel."
          },
          {
            "q": "¿Traduce a otros idiomas además del inglés?",
            "a": "No. La receta de traducción convierte la voz en texto o subtítulos en inglés."
          },
          {
            "q": "¿La transcripción funciona sin Internet?",
            "a": "Sí, según el sitio, después de descargar un modelo una vez."
          },
          {
            "q": "¿Qué precisión tienen las transcripciones?",
            "a": "Depende del modelo elegido. PromptQuorum no la probó."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "MediaChef encaja con quien quiera conversiones habituales y transcripciones locales sin aprender comandos de FFmpeg. A cambio hay versiones sin firma, un proyecto joven y, según el README, transcripción solo en CPU por defecto en Windows. La velocidad y la precisión no se probaron aquí."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio de MediaChef](https://mediachef.app/es/): recetas, modelos, descargas y privacidad, leído el 25 de diciembre de 2026.",
          "[MediaChef en GitHub](https://github.com/Kom1sh/mediachef): README y licencia, leído el 25 de diciembre de 2026.",
          "[Versiones de MediaChef](https://github.com/Kom1sh/mediachef/releases/latest): versión 1.0.3, leído el 25 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Vibe](/es/power-local-llm/vibe-transcribe-review)",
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
    "title": "MediaChef: no Windows a transcrição roda na CPU por padrão",
    "seoTitle": "MediaChef: no Windows a transcrição roda na CPU por padrão",
    "intro": "O MediaChef é um app de desktop gratuito com licença GPL-3.0 que converte vídeo e áudio com FFmpeg e transcreve a fala com Whisper, para macOS com Apple Silicon, Windows e Linux. A versão analisada é a 1.0.3 (lançada em 22 de dezembro de 2026). Esta análise se baseia em mediachef.app e no projeto no GitHub, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o MediaChef.",
    "metaDescription": "Análise do MediaChef: conversor de vídeo offline e grátis com transcrições e legendas Whisper. Modelos, assinatura, ditado e limites de plataforma.",
    "twitterDescription": "Análise do MediaChef: conversor de vídeo offline e grátis com transcrições e legendas Whisper. Modelos, assinatura, ditado e limites de plataforma.",
    "audience": "Quem quer converter, cortar e transcrever gravações no próprio computador sem enviá-las.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise MediaChef",
    "targetKeywords": [
      "análise MediaChef",
      "mediachef app",
      "conversor de vídeo offline",
      "legendas whisper offline",
      "app FFmpeg"
    ],
    "current_models_mentioned": [
      "Whisper",
      "large-v3-turbo"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**O MediaChef é um app gratuito que apresenta FFmpeg e Whisper como cartões de receitas prontas.** **O reconhecimento de voz roda no seu computador; no Windows o projeto informa que usa a CPU por padrão.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O MediaChef envia meus arquivos?",
        "answer": "Segundo o projeto, não: conversão e transcrição acontecem no seu computador. O app baixa um modelo Whisper uma vez e verifica atualizações ao iniciar.",
        "bullets": [
          "19 receitas para converter, cortar e transcrever.",
          "Quatro modelos Whisper de 78 MB a 1,62 GB.",
          "As versões não são assinadas pela Apple nem pela Microsoft."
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
        "label": "Antes de instalar o MediaChef",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o MediaChef?",
        "anchor": "what-is-mediachef"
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
            "text": "O MediaChef converte vídeo e áudio e cria transcrições e legendas no seu próprio computador."
          },
          {
            "type": "plain-terms",
            "text": "Você arrasta um arquivo para a janela, escolhe um cartão como extrair áudio ou criar legendas, e o resultado é salvo ao lado do original."
          }
        ],
        "items": [
          "Gratuito sob GPL-3.0, criado por Egor Protasov.",
          "Roda em Mac com Apple Silicon, Windows 10 ou 11 de 64 bits e Linux x86_64.",
          "FFmpeg e whisper.cpp vêm incluídos; os modelos são baixados sob demanda.",
          "O projeto é novo e as versões não são assinadas.",
          "Última atualização encontrada: 22 de dezembro de 2026, portanto sem alerta de abandono."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "As afirmações desta página vêm do desenvolvedor. A PromptQuorum não fez testes de conversão, precisão ou velocidade."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o MediaChef",
        "content": "**As versões não são assinadas, então o sistema pede confirmação na primeira execução.** Os arquivos de cada versão trazem um guia curto por plataforma.",
        "items": [
          "Pouco destacado: segundo o [README](https://github.com/Kom1sh/mediachef#readme), o Windows usa por padrão o motor de CPU embutido, então modelos grandes podem ficar lentos.",
          "Ponto confuso: o README diz que o ditado fica desligado até você ligar e também que no macOS vem ligado por padrão. Confira a aba de ditado após instalar.",
          "Cuidado: o ditado global no Linux exige uma sessão X11 e não funciona no Wayland. Gravar outras pessoas pode exigir o consentimento delas.",
          "Alternativas: [Vibe](/pt/power-local-llm/vibe-transcribe-review) só para transcrever, [Subtitle Edit](/pt/power-local-llm/subtitle-edit-review) para editar legendas.",
          "O que esta página acrescenta: tamanhos dos modelos, limites por plataforma e uso de rede em um só lugar."
        ],
        "note": "Lido em 25 de dezembro de 2026; a PromptQuorum não instalou o MediaChef."
      },
      "overview": {
        "id": "what-is-mediachef",
        "title": "O que é o MediaChef?",
        "content": [
          "**O MediaChef é uma interface de desktop para FFmpeg e whisper.cpp.** Segundo o [site oficial](https://mediachef.app/pt/), ele mostra apenas as receitas compatíveis com o arquivo, com uma prévia do comando FFmpeg exato.",
          "As receitas cortam, comprimem até um tamanho-alvo, extraem MP3, criam GIFs, geram transcrições em TXT, SRT, VTT ou JSON, traduzem a fala para o inglês e gravam legendas no vídeo."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O MediaChef é baixado de graça no site oficial ou nas releases do GitHub.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "macOS",
            "Como obter": "Somente Apple Silicon, .dmg (88 MB) ou .zip no [site](https://mediachef.app/pt/)"
          },
          {
            "Opção": "Windows 10 ou 11",
            "Como obter": "Instalador de 64 bits (104 MB) ([baixar](https://mediachef.app/pt/))"
          },
          {
            "Opção": "Linux",
            "Como obter": "AppImage x86_64 (204 MB) ou .deb (141 MB) ([baixar](https://mediachef.app/pt/))"
          },
          {
            "Opção": "Site",
            "Como obter": "[mediachef.app](https://mediachef.app/pt/)"
          },
          {
            "Opção": "Gerenciadores de pacotes",
            "Como obter": "Tap do Homebrew, bucket do Scoop e manifestos winget, segundo o projeto"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[Kom1sh/mediachef](https://github.com/Kom1sh/mediachef), GPL-3.0"
          },
          {
            "Opção": "Todas as versões",
            "Como obter": "[página de releases](https://github.com/Kom1sh/mediachef/releases/latest)"
          }
        ],
        "note": "FFmpeg 9.0.1 e whisper.cpp 1.7.6 vêm no download; os modelos Whisper são baixados à parte."
      },
      "features": {
        "id": "key-features",
        "title": "O que ele faz",
        "content": [
          "**Os recursos a seguir vêm do site e do README.**"
        ],
        "items": [
          "**Receitas.** 19 tarefas prontas e um comando FFmpeg personalizado.",
          "**Modelos Whisper.** tiny (78 MB), base (148 MB), small (488 MB, padrão) e large-v3-turbo (1,62 GB).",
          "**Legendas.** Arquivos SRT ou WebVTT, ou legendas gravadas no vídeo.",
          "**Ditado.** Uma tecla global grava a voz e digita no campo ativo; o macOS exige a permissão de acessibilidade.",
          "**Idiomas.** A interface existe em dez idiomas; o idioma falado é detectado automaticamente."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo o projeto, seus arquivos não saem do computador e o app não coleta nada.** A rede é usada para baixar modelos e procurar nova versão ao iniciar.",
          "O site, e não o app, conta visitas com cookies do Yandex Metrica e do Google Analytics, que podem ser desligados. O texto ditado não é gravado em disco por padrão. São declarações do desenvolvedor; a PromptQuorum não inspecionou o tráfego."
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
            "Principal diferença": "App de transcrição de arquivos de áudio e vídeo com várias famílias de modelos"
          },
          {
            "App": "[Subtitle Edit](/pt/power-local-llm/subtitle-edit-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Editor de legendas com transcrição Whisper local opcional"
          },
          {
            "App": "[Handy](/pt/power-local-llm/handy-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Ferramenta só de ditado que cola o texto em outros apps"
          }
        ],
        "note": "Confira a página de cada app antes de escolher; a PromptQuorum não testou esses apps entre si."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "De qual Mac eu preciso?",
            "a": "De um Mac com Apple Silicon. A página de download não lista versão para Mac com Intel."
          },
          {
            "q": "Ele traduz para outros idiomas além do inglês?",
            "a": "Não. A receita de tradução transforma a fala em texto ou legendas em inglês."
          },
          {
            "q": "A transcrição funciona sem internet?",
            "a": "Sim, segundo o site, depois de baixar um modelo uma vez."
          },
          {
            "q": "Qual é a precisão das transcrições?",
            "a": "Depende do modelo escolhido. A PromptQuorum não testou."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O MediaChef serve para quem quer conversões comuns e transcrições locais sem aprender comandos do FFmpeg. Em troca há versões sem assinatura, um projeto novo e, segundo o README, transcrição só na CPU por padrão no Windows. Velocidade e precisão não foram testadas aqui."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do MediaChef](https://mediachef.app/pt/): receitas, modelos, downloads e privacidade, lido em 25 de dezembro de 2026.",
          "[MediaChef no GitHub](https://github.com/Kom1sh/mediachef): README e licença, lido em 25 de dezembro de 2026.",
          "[Releases do MediaChef](https://github.com/Kom1sh/mediachef/releases/latest): versão 1.0.3, lido em 25 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Vibe](/pt/power-local-llm/vibe-transcribe-review)",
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
    "title": "MediaChefレビュー：Windowsは既定でCPU処理",
    "seoTitle": "MediaChefレビュー：Windowsは既定でCPU処理",
    "intro": "MediaChefは、FFmpegで動画と音声を変換し、Whisperで音声を文字にする、GPL-3.0の無料デスクトップアプリです（Apple SiliconのmacOS、Windows、Linux）。確認したバージョンは1.0.3（2026年12月22日公開）です。本レビューはmediachef.appとGitHubを2026年12月25日に読んだ内容に基づきます。PromptQuorumはMediaChefをインストールもテストもしていません。",
    "metaDescription": "MediaChefレビュー：Whisperの文字起こしと字幕に対応した無料のオフライン動画変換アプリ。モデル容量、署名の有無、音声入力、対応OSの制限を整理します。",
    "twitterDescription": "MediaChefレビュー：Whisperの文字起こしと字幕に対応した無料のオフライン動画変換アプリ。モデル容量、署名の有無、音声入力、対応OSの制限を整理します。",
    "audience": "録音や動画をアップロードせず、自分のパソコンで変換・切り出し・文字起こしをしたい人向け。",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "MediaChef レビュー",
    "targetKeywords": [
      "MediaChef レビュー",
      "mediachef アプリ",
      "オフライン 動画変換",
      "whisper 字幕 オフライン",
      "FFmpeg デスクトップアプリ"
    ],
    "current_models_mentioned": [
      "Whisper",
      "large-v3-turbo"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**MediaChefは、FFmpegとWhisperをレシピカードとして使える無料のデスクトップアプリです。** **音声認識はパソコン内で動き、Windowsでは既定でCPUを使うと開発者は説明しています。**",
    "quickAnswerTop": {
      "ja": {
        "question": "MediaChefはファイルをアップロードしますか。",
        "answer": "開発者によるとしません。変換と文字起こしはパソコン内で行い、Whisperモデルを一度取得し、起動時に更新を確認します。",
        "bullets": [
          "変換、切り出し、文字起こしの19レシピ。",
          "Whisperモデルは78 MBから1.62 GBの4種類。",
          "AppleやMicrosoftの署名はありません。"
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
        "label": "MediaChefをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "MediaChefとは",
        "anchor": "what-is-mediachef"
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
            "text": "MediaChefは、動画と音声の変換、文字起こし、字幕作成を自分のパソコンで行います。"
          },
          {
            "type": "plain-terms",
            "text": "ファイルを画面に置き、音声抽出や字幕作成などのカードを選ぶと、結果が元ファイルの隣に保存されます。"
          }
        ],
        "items": [
          "GPL-3.0で無料。Egor Protasovが開発。",
          "Apple Silicon Mac、64ビットのWindows 10/11、x86_64のLinuxで動作。",
          "FFmpegとwhisper.cppは同梱、モデルは必要時に取得。",
          "新しいプロジェクトで、配布物は未署名です。",
          "確認できた最新更新は2026年12月22日のため、更新停止の警告はありません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本ページの内容は開発者の説明です。PromptQuorumは変換、精度、速度のテストをしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "MediaChefをインストールする前に",
        "content": "**配布物は署名されていないため、初回起動時にOSが確認を求めます。** リリースにはOSごとの簡単な手順書が含まれます。",
        "items": [
          "目立たない点：[README](https://github.com/Kom1sh/mediachef#readme)によるとWindowsは既定で内蔵CPUエンジンを使うため、大きいモデルは遅くなる可能性があります。",
          "不明な点：READMEには音声入力はオンにするまで無効とある一方、macOSでは既定で有効との記述もあります。導入後に音声入力タブを確認してください。",
          "注意：Linuxの全体音声入力はX11セッションが必要で、Waylandでは動きません。他人の録音には同意が必要な場合があります。",
          "代替：文字起こしだけなら[Vibe](/ja/power-local-llm/vibe-transcribe-review)、字幕の編集なら[Subtitle Edit](/ja/power-local-llm/subtitle-edit-review)。",
          "本ページの追加情報：モデル容量、OS別の制限、通信の内容をまとめています。"
        ],
        "note": "2026年12月25日に確認。PromptQuorumはMediaChefをインストールしていません。"
      },
      "overview": {
        "id": "what-is-mediachef",
        "title": "MediaChefとは",
        "content": [
          "**MediaChefはFFmpegとwhisper.cppを使うためのデスクトップ画面です。** [公式サイト](https://mediachef.app/en/)によると、置いたファイルに合うレシピだけを表示し、実行するFFmpegコマンドも確認できます。",
          "レシピは切り出し、目標サイズへの圧縮、MP3抽出、GIF作成、TXT・SRT・VTT・JSONの文字起こし、英語への音声翻訳、字幕の焼き込みに対応します。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**MediaChefは公式サイトかGitHubのリリースから無料で入手できます。**"
        ],
        "columns": [
          "項目",
          "入手先・内容"
        ],
        "rows": [
          {
            "項目": "macOS",
            "入手先・内容": "Apple Siliconのみ。[公式サイト](https://mediachef.app/en/)の.dmg（88 MB）か.zip"
          },
          {
            "項目": "Windows 10/11",
            "入手先・内容": "64ビット版インストーラー（104 MB） ([ダウンロード](https://mediachef.app/en/))"
          },
          {
            "項目": "Linux",
            "入手先・内容": "x86_64のAppImage（204 MB）か.deb（141 MB） ([ダウンロード](https://mediachef.app/en/))"
          },
          {
            "項目": "公式サイト",
            "入手先・内容": "[mediachef.app](https://mediachef.app/en/)"
          },
          {
            "項目": "パッケージ管理",
            "入手先・内容": "開発者によるとHomebrew、Scoop、wingetに対応"
          },
          {
            "項目": "ソースコード",
            "入手先・内容": "[Kom1sh/mediachef](https://github.com/Kom1sh/mediachef)、GPL-3.0"
          },
          {
            "項目": "全リリース",
            "入手先・内容": "[リリースページ](https://github.com/Kom1sh/mediachef/releases/latest)"
          }
        ],
        "note": "FFmpeg 9.0.1とwhisper.cpp 1.7.6は同梱で、Whisperモデルは別途取得します。"
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "content": [
          "**以下は公式サイトとREADMEに記載の機能です。**"
        ],
        "items": [
          "**レシピ。** 19の定型処理と独自のFFmpegコマンド。",
          "**Whisperモデル。** tiny（78 MB）、base（148 MB）、small（488 MB、既定）、large-v3-turbo（1.62 GB）。",
          "**字幕。** SRTやWebVTTの出力、または動画への焼き込み。",
          "**音声入力。** キーひとつで録音し、入力欄に文字を入れます。macOSではアクセシビリティの許可が必要です。",
          "**言語。** 画面は10言語。話された言語は自動判定します。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**開発者は、ファイルはパソコンから出ず、アプリは何も収集しないと説明しています。** 通信はモデル取得と起動時の更新確認に使われます。",
          "アプリではなくウェブサイトはYandex MetricaとGoogle AnalyticsのCookieで訪問を計測し、オフにできます。音声入力した文章は既定ではディスクに保存されません。これらは開発者の説明で、PromptQuorumは通信を調べていません。"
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
            "アプリ": "[Vibe](/ja/power-local-llm/vibe-transcribe-review)",
            "対応OS": "Mac, Windows, Linux",
            "価格・ライセンス": "無料 / MIT",
            "主な違い": "複数のモデル系列で音声・動画ファイルを文字起こしするアプリ"
          },
          {
            "アプリ": "[Subtitle Edit](/ja/power-local-llm/subtitle-edit-review)",
            "対応OS": "Mac, Windows, Linux",
            "価格・ライセンス": "無料 / MIT",
            "主な違い": "ローカルWhisperも使える字幕エディター"
          },
          {
            "アプリ": "[Handy](/ja/power-local-llm/handy-review)",
            "対応OS": "Mac, Windows, Linux",
            "価格・ライセンス": "無料 / MIT",
            "主な違い": "他のアプリに文字を貼り付ける音声入力専用ツール"
          }
        ],
        "note": "選ぶ前に各アプリの公式ページをご確認ください。PromptQuorumはこれらのアプリを比較テストしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "どのMacが必要ですか。",
            "a": "Apple SiliconのMacです。ダウンロードページにIntel Mac版はありません。"
          },
          {
            "q": "英語以外にも翻訳できますか。",
            "a": "できません。翻訳レシピは音声を英語の文章か字幕にします。"
          },
          {
            "q": "ネットなしで文字起こしできますか。",
            "a": "公式サイトによると、モデルを一度取得すれば可能です。"
          },
          {
            "q": "精度はどのくらいですか。",
            "a": "選ぶモデルによります。PromptQuorumは精度を測定していません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "MediaChefは、FFmpegのコマンドを覚えずに、よく使う変換とローカルの文字起こしをしたい人に向きます。その代わり、未署名の配布物、新しいプロジェクト、READMEによればWindowsでは既定でCPUのみの文字起こし、という点があります。速度と精度は本ページでは検証していません。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[MediaChef公式サイト](https://mediachef.app/en/)：レシピ、モデル、ダウンロード、プライバシー（2026年12月25日確認）。",
          "[GitHubのMediaChef](https://github.com/Kom1sh/mediachef)：READMEとライセンス（2026年12月25日確認）。",
          "[MediaChefのリリース](https://github.com/Kom1sh/mediachef/releases/latest)：バージョン1.0.3（2026年12月25日確認）。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Vibeレビュー](/ja/power-local-llm/vibe-transcribe-review)",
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
    "title": "MediaChef 评测：Windows 默认用 CPU 转写",
    "seoTitle": "MediaChef 评测：Windows 默认用 CPU 转写",
    "intro": "MediaChef 是一款 GPL-3.0 免费桌面应用，用 FFmpeg 转换音视频，用 Whisper 把语音转成文字，支持 Apple Silicon 的 macOS、Windows 和 Linux。本次查看的版本是 1.0.3（2026年12月22日发布）。本评测依据 mediachef.app 和 GitHub 项目（2026年12月25日读取）撰写，PromptQuorum 未安装或测试过 MediaChef。",
    "metaDescription": "MediaChef 评测：离线免费的视频转换工具，支持 Whisper 转写与字幕。梳理模型大小、安装包是否签名、语音输入默认设置以及各平台的限制。",
    "twitterDescription": "MediaChef 评测：离线免费的视频转换工具，支持 Whisper 转写与字幕。梳理模型大小、安装包是否签名、语音输入默认设置以及各平台的限制。",
    "audience": "想在自己电脑上转换、剪切和转写录音，而不上传文件的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "MediaChef 评测",
    "targetKeywords": [
      "MediaChef 评测",
      "mediachef 应用",
      "离线视频转换",
      "离线 whisper 字幕",
      "FFmpeg 桌面应用"
    ],
    "current_models_mentioned": [
      "Whisper",
      "large-v3-turbo"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**MediaChef 是一款免费桌面应用，把 FFmpeg 和 Whisper 做成现成的任务卡片。** **语音识别在你的电脑上运行；项目方称 Windows 默认使用 CPU。**",
    "quickAnswerTop": {
      "zh": {
        "question": "MediaChef 会上传我的文件吗？",
        "answer": "项目方称不会：转换和转写都在本机完成。它只下载一次 Whisper 模型，并在启动时检查更新。",
        "bullets": [
          "19 个内置任务，用于转换、剪切和转写。",
          "4 个 Whisper 模型，78 MB 至 1.62 GB。",
          "安装包没有 Apple 或 Microsoft 的签名。"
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
        "label": "安装 MediaChef 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "MediaChef 是什么？",
        "anchor": "what-is-mediachef"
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
            "text": "MediaChef 在你自己的电脑上转换音视频，并生成转写和字幕。"
          },
          {
            "type": "plain-terms",
            "text": "把文件拖进窗口，选择提取音频或制作字幕等卡片，结果保存在原文件旁边。"
          }
        ],
        "items": [
          "GPL-3.0 免费，由 Egor Protasov 开发。",
          "支持 Apple Silicon Mac、64 位 Windows 10/11、x86_64 Linux。",
          "内含 FFmpeg 和 whisper.cpp，模型按需下载。",
          "项目较新，安装包未签名。",
          "查到的最新更新为2026年12月22日，因此无停更警告。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本页说法来自开发者。PromptQuorum 未做任何转换、准确率或速度测试。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 MediaChef 之前",
        "content": "**安装包没有签名，首次启动时系统会要求确认。** 发布文件中附有各平台的简短说明。",
        "items": [
          "容易忽略：[README](https://github.com/Kom1sh/mediachef#readme) 称 Windows 默认使用内置 CPU 引擎，大模型在该系统上可能较慢。",
          "说法不一：README 一处称语音输入需手动开启，另一处称 macOS 上默认开启。安装后请检查语音输入页签。",
          "注意：Linux 上的全局语音输入需要 X11 会话，Wayland 下不可用。录制他人可能需要征得同意。",
          "替代方案：只做转写可选 [Vibe](/zh/power-local-llm/vibe-transcribe-review)，编辑字幕可选 [Subtitle Edit](/zh/power-local-llm/subtitle-edit-review)。",
          "本页补充：把模型大小、平台限制和联网行为放在一处。"
        ],
        "note": "2026年12月25日读取；PromptQuorum 未安装 MediaChef。"
      },
      "overview": {
        "id": "what-is-mediachef",
        "title": "MediaChef 是什么？",
        "content": [
          "**MediaChef 是 FFmpeg 和 whisper.cpp 的桌面界面。** [官网](https://mediachef.app/zh/)称只显示适合所放文件的任务，并可预览实际执行的 FFmpeg 命令。",
          "任务包括剪切、压缩到目标大小、提取 MP3、制作 GIF、生成 TXT、SRT、VTT 或 JSON 转写、把语音译成英文以及把字幕烧录进视频。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**MediaChef 可从官网或 GitHub 发布页免费下载。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "macOS",
            "获取方式": "仅 Apple Silicon，[官网](https://mediachef.app/zh/)提供 .dmg（88 MB）或 .zip"
          },
          {
            "项目": "Windows 10/11",
            "获取方式": "64 位安装包（104 MB） ([下载](https://mediachef.app/zh/))"
          },
          {
            "项目": "Linux",
            "获取方式": "x86_64 AppImage（204 MB）或 .deb（141 MB） ([下载](https://mediachef.app/zh/))"
          },
          {
            "项目": "官网",
            "获取方式": "[mediachef.app](https://mediachef.app/zh/)"
          },
          {
            "项目": "包管理器",
            "获取方式": "项目方称提供 Homebrew、Scoop 和 winget"
          },
          {
            "项目": "源代码",
            "获取方式": "[Kom1sh/mediachef](https://github.com/Kom1sh/mediachef)，GPL-3.0"
          },
          {
            "项目": "全部版本",
            "获取方式": "[发布页面](https://github.com/Kom1sh/mediachef/releases/latest)"
          }
        ],
        "note": "下载包内含 FFmpeg 9.0.1 和 whisper.cpp 1.7.6；Whisper 模型另行下载。"
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": [
          "**以下功能来自官网和 README。**"
        ],
        "items": [
          "**任务卡片。** 19 个内置任务，另可自定义 FFmpeg 命令。",
          "**Whisper 模型。** tiny（78 MB）、base（148 MB）、small（488 MB，默认）、large-v3-turbo（1.62 GB）。",
          "**字幕。** 输出 SRT 或 WebVTT，或直接烧录进视频。",
          "**语音输入。** 按全局快捷键录音并输入到当前文本框；macOS 需要辅助功能权限。",
          "**语言。** 界面支持 10 种语言，说话语言自动识别。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**项目方称文件不会离开电脑，应用不收集任何数据。** 网络用于下载模型和启动时检查新版本。",
          "使用 Yandex Metrica 和 Google Analytics Cookie 统计访问的是网站而非应用，可以关闭。语音输入的文字默认不写入磁盘。以上为开发者说法，PromptQuorum 未检查网络流量。"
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
            "应用": "[Vibe](/zh/power-local-llm/vibe-transcribe-review)",
            "支持平台": "Mac, Windows, Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "支持多个模型系列的音视频文件转写应用"
          },
          {
            "应用": "[Subtitle Edit](/zh/power-local-llm/subtitle-edit-review)",
            "支持平台": "Mac, Windows, Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "可选本地 Whisper 转写的字幕编辑器"
          },
          {
            "应用": "[Handy](/zh/power-local-llm/handy-review)",
            "支持平台": "Mac, Windows, Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "把文字粘贴到其他应用的纯语音输入工具"
          }
        ],
        "note": "选择前请查看各应用的官方页面；PromptQuorum 未对这些应用做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "需要什么 Mac？",
            "a": "Apple Silicon 的 Mac。下载页面没有 Intel Mac 版本。"
          },
          {
            "q": "能翻译成英语以外的语言吗？",
            "a": "不能。翻译任务把语音变成英文文字或字幕。"
          },
          {
            "q": "没有网络也能转写吗？",
            "a": "官网称下载一次模型后可以。"
          },
          {
            "q": "转写准确率如何？",
            "a": "取决于所选模型。PromptQuorum 未测试。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "想做常见的媒体转换和本地转写、又不想学 FFmpeg 命令的用户适合 MediaChef。代价是安装包未签名、项目较新，并且据 README，Windows 默认只用 CPU 转写。本页没有测试速度和准确率。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[MediaChef 官网](https://mediachef.app/zh/)：任务、模型、下载与隐私，2026年12月25日读取。",
          "[GitHub 上的 MediaChef](https://github.com/Kom1sh/mediachef)：README 与许可证，2026年12月25日读取。",
          "[MediaChef 版本发布](https://github.com/Kom1sh/mediachef/releases/latest)：版本 1.0.3，2026年12月25日读取。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Vibe 评测](/zh/power-local-llm/vibe-transcribe-review)",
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
    "title": "مراجعة MediaChef: التفريغ على Windows بالمعالج افتراضيًا",
    "seoTitle": "مراجعة MediaChef: التفريغ على Windows بالمعالج افتراضيًا",
    "intro": "MediaChef تطبيق مكتبي مجاني بترخيص GPL-3.0 يحوّل الفيديو والصوت بأداة FFmpeg ويفرّغ الكلام بنموذج Whisper، على macOS بمعالج Apple Silicon وWindows وLinux. الإصدار الذي راجعناه 1.0.3 (صدر في 22 ديسمبر 2026). تعتمد المراجعة على mediachef.app ومشروع GitHub اللذين قُرئا في 25 ديسمبر 2026، ولم تثبّت PromptQuorum التطبيق ولم تختبره.",
    "metaDescription": "مراجعة MediaChef: محوّل فيديو مجاني دون إنترنت مع تفريغ وترجمات Whisper، وأحجام النماذج والتوقيع والإملاء وقيود المنصات.",
    "twitterDescription": "مراجعة MediaChef: محوّل فيديو مجاني دون إنترنت مع تفريغ وترجمات Whisper، وأحجام النماذج والتوقيع والإملاء وقيود المنصات.",
    "audience": "من يريد تحويل التسجيلات وقصها وتفريغها على حاسوبه دون رفعها.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة MediaChef",
    "targetKeywords": [
      "مراجعة MediaChef",
      "تطبيق mediachef",
      "محول فيديو دون إنترنت",
      "ترجمات whisper دون إنترنت",
      "تطبيق FFmpeg"
    ],
    "current_models_mentioned": [
      "Whisper",
      "large-v3-turbo"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**MediaChef تطبيق مجاني يقدّم FFmpeg وWhisper على شكل بطاقات وصفات جاهزة.** **يجري التعرّف على الكلام على حاسوبك، ويقول المشروع إن Windows يستخدم المعالج افتراضيًا.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يرفع MediaChef ملفاتي؟",
        "answer": "بحسب المشروع لا: يجري التحويل والتفريغ على حاسوبك. ينزّل التطبيق نموذج Whisper مرة واحدة ويتحقق من التحديثات عند التشغيل.",
        "bullets": [
          "19 وصفة جاهزة للتحويل والقص والتفريغ.",
          "أربعة نماذج Whisper من 78 ميغابايت إلى 1.62 غيغابايت.",
          "الإصدارات غير موقّعة من Apple أو Microsoft."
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
        "label": "قبل تثبيت MediaChef",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو MediaChef؟",
        "anchor": "what-is-mediachef"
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
            "text": "يحوّل MediaChef الفيديو والصوت وينشئ النصوص والترجمات على حاسوبك."
          },
          {
            "type": "plain-terms",
            "text": "تسحب ملفًا إلى النافذة وتختار بطاقة مثل استخراج الصوت أو إنشاء ترجمات، فيُحفظ الناتج بجانب الأصل."
          }
        ],
        "items": [
          "مجاني بترخيص GPL-3.0 من تطوير Egor Protasov.",
          "يعمل على Mac بمعالج Apple Silicon وWindows 10 أو 11 (64 بت) وLinux x86_64.",
          "يتضمن FFmpeg وwhisper.cpp، وتُنزَّل النماذج عند الطلب.",
          "المشروع حديث وإصداراته غير موقّعة.",
          "آخر تحديث وجدناه في 22 ديسمبر 2026، لذا لا ينطبق تحذير توقف المشروع."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "ما ورد هنا هو كلام المطوّر، ولم تجرِ PromptQuorum أي اختبار للتحويل أو الدقة أو السرعة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت MediaChef",
        "content": "**الإصدارات غير موقّعة، لذا سيطلب نظامك التأكيد عند أول تشغيل.** وتتضمن ملفات الإصدار دليلًا قصيرًا لكل منصة.",
        "items": [
          "غير بارز: يقول [ملف README](https://github.com/Kom1sh/mediachef#readme) إن Windows يستخدم محرك المعالج المدمج افتراضيًا، فقد تكون النماذج الكبيرة بطيئة عليه.",
          "نقطة غير واضحة: يذكر README أن الإملاء متوقف حتى تفعّله، ويذكر أيضًا أنه مفعّل افتراضيًا على macOS. راجع تبويب الإملاء بعد التثبيت.",
          "تنبيه: يحتاج الإملاء العام على Linux إلى جلسة X11 ولا يعمل مع Wayland. وقد يتطلب تسجيل الآخرين موافقتهم.",
          "البدائل: [Vibe](/ar/power-local-llm/vibe-transcribe-review) للتفريغ فقط، و[Subtitle Edit](/ar/power-local-llm/subtitle-edit-review) لتحرير الترجمات.",
          "ما تضيفه الصفحة: أحجام النماذج وقيود المنصات واستخدام الشبكة في مكان واحد."
        ],
        "note": "قُرئ في 25 ديسمبر 2026، ولم تثبّت PromptQuorum تطبيق MediaChef."
      },
      "overview": {
        "id": "what-is-mediachef",
        "title": "ما هو MediaChef؟",
        "content": [
          "**MediaChef واجهة مكتبية لأداتي FFmpeg وwhisper.cpp.** وبحسب [الموقع الرسمي](https://mediachef.app/ar/) لا يعرض إلا الوصفات المناسبة للملف، مع معاينة لأمر FFmpeg الفعلي.",
          "تشمل الوصفات القص والضغط إلى حجم محدد واستخراج MP3 وصنع GIF وتفريغ النص بصيغ TXT وSRT وVTT وJSON وترجمة الكلام إلى الإنجليزية ودمج الترجمات في الفيديو."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**يُنزَّل MediaChef مجانًا من الموقع الرسمي أو من إصدارات GitHub.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "macOS",
            "طريقة الحصول": "Apple Silicon فقط، ملف .dmg (88 ميغابايت) أو .zip من [الموقع](https://mediachef.app/ar/)"
          },
          {
            "الخيار": "Windows 10 أو 11",
            "طريقة الحصول": "مثبّت 64 بت (104 ميغابايت) ([تنزيل](https://mediachef.app/ar/))"
          },
          {
            "الخيار": "Linux",
            "طريقة الحصول": "AppImage x86_64 (204 ميغابايت) أو .deb (141 ميغابايت) ([تنزيل](https://mediachef.app/ar/))"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[mediachef.app](https://mediachef.app/ar/)"
          },
          {
            "الخيار": "مديرو الحزم",
            "طريقة الحصول": "Homebrew وScoop وwinget بحسب المشروع"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[Kom1sh/mediachef](https://github.com/Kom1sh/mediachef)، GPL-3.0"
          },
          {
            "الخيار": "كل الإصدارات",
            "طريقة الحصول": "[صفحة الإصدارات](https://github.com/Kom1sh/mediachef/releases/latest)"
          }
        ],
        "note": "يأتي FFmpeg 9.0.1 وwhisper.cpp 1.7.6 ضمن التنزيل، وتُجلب نماذج Whisper منفصلة."
      },
      "features": {
        "id": "key-features",
        "title": "ماذا يفعل",
        "content": [
          "**الميزات التالية مأخوذة من الموقع وملف README.**"
        ],
        "items": [
          "**الوصفات.** 19 مهمة جاهزة وأمر FFmpeg مخصص.",
          "**نماذج Whisper.** tiny ‏(78 ميغابايت) وbase ‏(148) وsmall ‏(488، افتراضي) وlarge-v3-turbo ‏(1.62 غيغابايت).",
          "**الترجمات.** ملفات SRT أو WebVTT أو ترجمات مدمجة في الفيديو.",
          "**الإملاء.** مفتاح عام يسجّل الصوت ويكتبه في الحقل النشط، ويتطلب macOS إذن تسهيلات الاستخدام.",
          "**اللغات.** الواجهة بعشر لغات وتُكتشف لغة الكلام تلقائيًا."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفّق البيانات والخصوصية",
        "content": [
          "**يقول المشروع إن ملفاتك لا تغادر الحاسوب وإن التطبيق لا يجمع شيئًا.** تُستخدم الشبكة لتنزيل النماذج والبحث عن إصدار جديد عند التشغيل.",
          "الموقع، لا التطبيق، يحصي الزيارات بملفات ارتباط Yandex Metrica وGoogle Analytics ويمكنك إيقافها. ولا يُكتب النص المُملى على القرص افتراضيًا. هذه أقوال المطوّر ولم تفحص PromptQuorum حركة البيانات."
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
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "تطبيق تفريغ لملفات الصوت والفيديو بعدة عائلات نماذج"
          },
          {
            "التطبيق": "[Subtitle Edit](/ar/power-local-llm/subtitle-edit-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "محرر ترجمات مع تفريغ Whisper محلي اختياري"
          },
          {
            "التطبيق": "[Handy](/ar/power-local-llm/handy-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "أداة إملاء فقط تلصق النص في تطبيقات أخرى"
          }
        ],
        "note": "راجع صفحة كل تطبيق قبل الاختيار؛ لم تختبر PromptQuorum هذه التطبيقات مقارنةً ببعضها."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "أي جهاز Mac أحتاج؟",
            "a": "جهاز بمعالج Apple Silicon، ولا تعرض صفحة التنزيل إصدارًا لمعالجات Intel."
          },
          {
            "q": "هل يترجم إلى لغات غير الإنجليزية؟",
            "a": "لا. تحوّل وصفة الترجمة الكلام إلى نص أو ترجمات بالإنجليزية."
          },
          {
            "q": "هل يعمل التفريغ دون إنترنت؟",
            "a": "نعم بحسب الموقع، بعد تنزيل نموذج مرة واحدة."
          },
          {
            "q": "ما دقة النصوص؟",
            "a": "تعتمد على النموذج الذي تختاره، ولم تختبرها PromptQuorum."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب MediaChef من يريد تحويلات الوسائط الشائعة وتفريغًا محليًا دون تعلم أوامر FFmpeg. وفي المقابل إصدارات غير موقّعة ومشروع حديث، وبحسب README تفريغ بالمعالج فقط افتراضيًا على Windows. ولم تُختبر السرعة والدقة هنا."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع MediaChef](https://mediachef.app/ar/): الوصفات والنماذج والتنزيلات والخصوصية، قُرئ في 25 ديسمبر 2026.",
          "[MediaChef على GitHub](https://github.com/Kom1sh/mediachef): README والترخيص، قُرئ في 25 ديسمبر 2026.",
          "[إصدارات MediaChef](https://github.com/Kom1sh/mediachef/releases/latest): الإصدار 1.0.3، قُرئ في 25 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Vibe](/ar/power-local-llm/vibe-transcribe-review)",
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
    "title": "MediaChef 리뷰: Windows 받아쓰기는 기본 CPU 실행",
    "seoTitle": "MediaChef 리뷰: Windows 받아쓰기는 기본 CPU 실행",
    "intro": "MediaChef는 FFmpeg로 영상과 음성을 변환하고 Whisper로 음성을 글로 바꾸는 GPL-3.0 무료 데스크톱 앱입니다(Apple Silicon macOS, Windows, Linux). 확인한 버전은 1.0.3(2026년 12월 22일 공개)입니다. 이 리뷰는 2026년 12월 25일에 읽은 mediachef.app과 GitHub 프로젝트를 바탕으로 하며 PromptQuorum은 MediaChef를 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "MediaChef 리뷰: Whisper 받아쓰기와 자막을 지원하는 무료 오프라인 동영상 변환 앱. 모델 용량, 서명, 음성 입력, 플랫폼 제한을 정리합니다.",
    "twitterDescription": "MediaChef 리뷰: Whisper 받아쓰기와 자막을 지원하는 무료 오프라인 동영상 변환 앱. 모델 용량, 서명, 음성 입력, 플랫폼 제한을 정리합니다.",
    "audience": "녹음을 업로드하지 않고 내 컴퓨터에서 변환, 자르기, 받아쓰기를 하려는 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "MediaChef 리뷰",
    "targetKeywords": [
      "MediaChef 리뷰",
      "mediachef 앱",
      "오프라인 동영상 변환",
      "오프라인 whisper 자막",
      "FFmpeg 데스크톱 앱"
    ],
    "current_models_mentioned": [
      "Whisper",
      "large-v3-turbo"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**MediaChef는 FFmpeg와 Whisper를 준비된 작업 카드로 제공하는 무료 데스크톱 앱입니다.** **음성 인식은 내 컴퓨터에서 실행되며, 프로젝트는 Windows에서 기본적으로 CPU를 사용한다고 밝힙니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "MediaChef는 내 파일을 업로드합니까?",
        "answer": "프로젝트 설명에 따르면 하지 않습니다. 변환과 받아쓰기는 컴퓨터에서 이루어지며 Whisper 모델을 한 번 내려받고 시작할 때 업데이트를 확인합니다.",
        "bullets": [
          "변환, 자르기, 받아쓰기용 19개 작업.",
          "78 MB부터 1.62 GB까지 Whisper 모델 4개.",
          "Apple이나 Microsoft 서명이 없습니다."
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
        "label": "MediaChef 설치 전 확인 사항",
        "anchor": "before-you-install"
      },
      {
        "label": "MediaChef란 무엇입니까?",
        "anchor": "what-is-mediachef"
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
            "text": "MediaChef는 내 컴퓨터에서 영상과 음성을 변환하고 받아쓰기와 자막을 만듭니다."
          },
          {
            "type": "plain-terms",
            "text": "파일을 창에 끌어다 놓고 음성 추출이나 자막 만들기 같은 카드를 고르면 결과가 원본 옆에 저장됩니다."
          }
        ],
        "items": [
          "GPL-3.0 무료이며 Egor Protasov가 개발합니다.",
          "Apple Silicon Mac, 64비트 Windows 10/11, x86_64 Linux에서 실행됩니다.",
          "FFmpeg와 whisper.cpp가 포함되고 모델은 필요할 때 내려받습니다.",
          "신생 프로젝트이며 설치 파일에 서명이 없습니다.",
          "확인한 최신 업데이트는 2026년 12월 22일이므로 방치 경고는 없습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 페이지의 내용은 개발자의 설명입니다. PromptQuorum은 변환, 정확도, 속도 테스트를 하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "MediaChef 설치 전 확인 사항",
        "content": "**설치 파일에 서명이 없어 처음 실행할 때 시스템이 확인을 요청합니다.** 릴리스에는 플랫폼별 간단한 안내가 들어 있습니다.",
        "items": [
          "눈에 잘 띄지 않는 점: [README](https://github.com/Kom1sh/mediachef#readme)에 따르면 Windows는 기본적으로 내장 CPU 엔진을 사용하므로 큰 모델은 느릴 수 있습니다.",
          "불분명한 점: README는 음성 입력이 켜기 전까지 꺼져 있다고 하면서 macOS에서는 기본으로 켜져 있다고도 적습니다. 설치 후 음성 입력 탭을 확인하십시오.",
          "주의: Linux의 전역 음성 입력은 X11 세션이 필요하며 Wayland에서는 작동하지 않습니다. 다른 사람을 녹음하려면 동의가 필요할 수 있습니다.",
          "대안: 받아쓰기만 필요하면 [Vibe](/ko/power-local-llm/vibe-transcribe-review), 자막 편집은 [Subtitle Edit](/ko/power-local-llm/subtitle-edit-review).",
          "이 페이지가 더하는 내용: 모델 용량, 플랫폼 제한, 네트워크 사용을 한곳에 정리했습니다."
        ],
        "note": "2026년 12월 25일 확인. PromptQuorum은 MediaChef를 설치하지 않았습니다."
      },
      "overview": {
        "id": "what-is-mediachef",
        "title": "MediaChef란 무엇입니까?",
        "content": [
          "**MediaChef는 FFmpeg와 whisper.cpp를 위한 데스크톱 화면입니다.** [공식 웹사이트](https://mediachef.app/en/)에 따르면 놓은 파일에 맞는 작업만 보여 주며 실행할 FFmpeg 명령을 미리 볼 수 있습니다.",
          "작업에는 자르기, 목표 용량 압축, MP3 추출, GIF 만들기, TXT·SRT·VTT·JSON 받아쓰기, 음성의 영어 번역, 영상에 자막 입히기가 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "content": [
          "**MediaChef는 공식 웹사이트나 GitHub 릴리스에서 무료로 받습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "macOS",
            "받는 방법": "Apple Silicon 전용, [웹사이트](https://mediachef.app/en/)의 .dmg(88 MB) 또는 .zip"
          },
          {
            "항목": "Windows 10/11",
            "받는 방법": "64비트 설치 파일(104 MB) ([다운로드](https://mediachef.app/en/))"
          },
          {
            "항목": "Linux",
            "받는 방법": "x86_64 AppImage(204 MB) 또는 .deb(141 MB) ([다운로드](https://mediachef.app/en/))"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[mediachef.app](https://mediachef.app/en/)"
          },
          {
            "항목": "패키지 관리자",
            "받는 방법": "프로젝트에 따르면 Homebrew, Scoop, winget 지원"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[Kom1sh/mediachef](https://github.com/Kom1sh/mediachef), GPL-3.0"
          },
          {
            "항목": "전체 릴리스",
            "받는 방법": "[릴리스 페이지](https://github.com/Kom1sh/mediachef/releases/latest)"
          }
        ],
        "note": "FFmpeg 9.0.1과 whisper.cpp 1.7.6은 다운로드에 포함되며 Whisper 모델은 따로 받습니다."
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "content": [
          "**다음 기능은 웹사이트와 README에서 확인한 것입니다.**"
        ],
        "items": [
          "**작업 카드.** 19개 기본 작업과 사용자 지정 FFmpeg 명령.",
          "**Whisper 모델.** tiny(78 MB), base(148 MB), small(488 MB, 기본값), large-v3-turbo(1.62 GB).",
          "**자막.** SRT나 WebVTT 파일 또는 영상에 입힌 자막.",
          "**음성 입력.** 전역 키로 녹음해 현재 입력란에 입력합니다. macOS에서는 손쉬운 사용 권한이 필요합니다.",
          "**언어.** 화면은 10개 언어이며 말하는 언어는 자동 감지합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**프로젝트는 파일이 컴퓨터를 벗어나지 않으며 앱은 아무것도 수집하지 않는다고 설명합니다.** 네트워크는 모델 다운로드와 시작 시 새 버전 확인에 쓰입니다.",
          "Yandex Metrica와 Google Analytics 쿠키로 방문을 집계하는 것은 앱이 아니라 웹사이트이며 끌 수 있습니다. 음성 입력한 글은 기본적으로 디스크에 저장되지 않습니다. 이는 개발자의 설명이며 PromptQuorum은 트래픽을 확인하지 않았습니다."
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
            "앱": "[Vibe](/ko/power-local-llm/vibe-transcribe-review)",
            "지원 플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "여러 모델 계열을 지원하는 음성·영상 파일 받아쓰기 앱"
          },
          {
            "앱": "[Subtitle Edit](/ko/power-local-llm/subtitle-edit-review)",
            "지원 플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "로컬 Whisper 받아쓰기를 선택할 수 있는 자막 편집기"
          },
          {
            "앱": "[Handy](/ko/power-local-llm/handy-review)",
            "지원 플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "다른 앱에 글을 붙여 넣는 음성 입력 전용 도구"
          }
        ],
        "note": "선택하기 전에 각 앱의 공식 페이지를 확인하시기 바랍니다. PromptQuorum은 이 앱들을 서로 비교 테스트하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "어떤 Mac이 필요합니까?",
            "a": "Apple Silicon Mac입니다. 다운로드 페이지에는 Intel Mac용 버전이 없습니다."
          },
          {
            "q": "영어 외의 언어로도 번역합니까?",
            "a": "아니요. 번역 작업은 음성을 영어 글이나 자막으로 바꿉니다."
          },
          {
            "q": "인터넷 없이 받아쓸 수 있습니까?",
            "a": "웹사이트에 따르면 모델을 한 번 내려받으면 가능합니다."
          },
          {
            "q": "받아쓰기 정확도는 어느 정도입니까?",
            "a": "고른 모델에 따라 다릅니다. PromptQuorum은 테스트하지 않았습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "MediaChef는 FFmpeg 명령을 배우지 않고 흔한 미디어 변환과 로컬 받아쓰기를 하려는 분께 적합합니다. 대신 서명 없는 설치 파일, 신생 프로젝트, README에 따르면 Windows에서 기본적으로 CPU만 쓰는 받아쓰기를 감수해야 합니다. 속도와 정확도는 여기서 테스트하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[MediaChef 웹사이트](https://mediachef.app/en/): 작업, 모델, 다운로드, 개인정보, 2026년 12월 25일 확인.",
          "[GitHub의 MediaChef](https://github.com/Kom1sh/mediachef): README와 라이선스, 2026년 12월 25일 확인.",
          "[MediaChef 릴리스](https://github.com/Kom1sh/mediachef/releases/latest): 버전 1.0.3, 2026년 12월 25일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Vibe 리뷰](/ko/power-local-llm/vibe-transcribe-review)",
          "[로컬 음성·오디오 도구 비교](/ko/power-local-llm/local-llm-voice-audio-compared): 이 분야의 비교 가이드입니다.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  }
}
