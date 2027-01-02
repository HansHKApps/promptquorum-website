// Vocal2Midi Review (local desktop tool: sung vocals to lyric-aligned MIDI / USTX / VSQX / SVP)
// Slug: vocal2midi-review. Companion to: neuralnote-review, openutau-review, ultimate-vocal-remover-review
// Sources (read 2027-01-01, no hands-on testing): github.com/Xiantaidu/Vocal2Midi (README, readme_macos.md, ACKNOWLEDGEMENTS.md, code, releases, issues).
// relaxation.eu.org/vocal2midi refused our automated request (403) and was not read.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "heroImage": "/images/vocal2midi-review-hero-en.webp",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://github.com/Xiantaidu/Vocal2Midi",
    "nugget": {
      "angle": "sung vocals to notes with aligned lyrics, exported for singing synthesis editors",
      "fact": "Vocal2Midi turns vocal audio into lyric-aligned MIDI, USTX and VSQX files with local models.",
      "sourceUrl": "https://github.com/Xiantaidu/Vocal2Midi",
      "readDate": "2027-01-01"
    },
    "title": "Vocal2Midi Review: Turn Recorded Singing Into MIDI With Lyrics",
    "seoTitle": "Vocal2Midi Review: Singing to MIDI With Lyrics",
    "intro": "Vocal2Midi is a free desktop tool that turns a vocal recording into notes with the lyrics aligned to them, ready for singing synthesis editors. It runs its models on your own computer, on Windows and, with a manual setup, on macOS. The latest release is 2.0.0, dated 8 October 2026, and the last commit in the [repository](https://github.com/Xiantaidu/Vocal2Midi) is dated 31 December 2026. PromptQuorum read the repository on 1 January 2027 and has not run the tool.",
    "metaDescription": "Vocal2Midi review: free local tool that turns singing into MIDI with aligned lyrics and exports USTX, VSQX and SVP. Setup steps, limits and licence.",
    "twitterDescription": "Vocal2Midi turns recorded singing into MIDI with lyrics on the notes, running locally.",
    "audience": "Singing synthesis users and music producers who want to turn a sung take into editable notes with lyrics.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Vocal2Midi review",
    "targetKeywords": [
      "vocal2midi review",
      "vocal2midi",
      "vocal to midi",
      "singing to midi with lyrics",
      "audio to ustx",
      "vocal transcription local"
    ],
    "current_models_mentioned": [
      "Qwen3-ASR",
      "GAME",
      "TiFA",
      "HubertFA"
    ],
    "current_hardware_mentioned": [
      "DirectML",
      "Apple Metal"
    ],
    "leadAnswerBlock": "**Vocal2Midi turns a sung vocal into MIDI or a singing synthesis project with each lyric placed on its note, processed on your own computer.** **Plan for a developer-style setup: you install Python packages and fill the model folders yourself.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Vocal2Midi upload my recording?",
        "answer": "No upload was found. Its models load from local folders, and a search of the application code showed no network calls outside the setup and download scripts. PromptQuorum read the code and did not monitor network traffic.",
        "bullets": [
          "Input is a vocal recording; output is MIDI, USTX, VSQX, SVP and more.",
          "Lyrics in Chinese, Japanese, English and Cantonese.",
          "Free, Apache-2.0 source code.",
          "Windows first; macOS needs several build steps."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install Vocal2Midi",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Vocal2Midi?",
        "anchor": "what-is-vocal2midi"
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
        "label": "Requirements",
        "anchor": "requirements"
      },
      {
        "label": "Licence",
        "anchor": "licences"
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
            "text": "Vocal2Midi is a desktop tool that transcribes a sung vocal into notes, aligns the lyrics to them and exports files for singing synthesis editors."
          },
          {
            "type": "plain-terms",
            "text": "You give it a recording of someone singing and get an editable melody with the words already attached, without sending the audio to a web service."
          }
        ],
        "items": [
          "Maintenance: last commit 31 December 2026 and release 2.0.0 on 8 October 2026, so no stale-project warning applies.",
          "What you get: a note track with lyrics, exportable to MIDI and to OpenUtau, VOCALOID and Synthesizer V project formats.",
          "Platforms: Windows with DirectML or CPU; macOS through a separate setup guide.",
          "Price: free; the repository is licensed under Apache-2.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the repository’s README files, code and release list, read on 1 January 2027. PromptQuorum has not run Vocal2Midi or checked the accuracy of its transcriptions."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Vocal2Midi",
        "content": "**Check the model folders, your system and your language before you start.**",
        "items": [
          "Models are a separate step: the README names the folders but links no speech or alignment models. Upstream projects listed in [ACKNOWLEDGEMENTS.md](https://github.com/Xiantaidu/Vocal2Midi/blob/main/ACKNOWLEDGEMENTS.md), such as PinyinASR, RomajiASR, kashi-g2p, GAME, TiFA and HubertFA, publish model files in their GitHub releases.",
          "The two releases carry no downloadable files, and an open [request for a prebuilt package](https://github.com/Xiantaidu/Vocal2Midi/issues/7) was posted on 17 October 2026.",
          "The Windows setup script downloads Python and packages first from mirrors in China (npmmirror and the Tsinghua PyPI mirror).",
          "We could not read the project website because it refused our request, so a packaged download offered there is not ruled out."
        ],
        "note": "Read on 1 January 2027."
      },
      "overview": {
        "id": "what-is-vocal2midi",
        "title": "What Is Vocal2Midi?",
        "content": [
          "**Vocal2Midi is an inference pipeline with a graphical interface that combines speech recognition, forced alignment, pitch extraction and note extraction.** The recording is cut into slices, the words are recognised or matched against lyrics you provide, and the notes are quantised into an editable track.",
          "The repository belongs to the GitHub user [Xiantaidu](https://github.com/Xiantaidu), whose profile names Wuhan, China. It builds on open projects such as GAME for note extraction and TiFA and HubertFA for alignment."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": "**Vocal2Midi is installed from its source repository; it is not a double-click download.**",
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Windows",
            "Details": "Clone or download the repository, run install.bat, add the models, then run.bat"
          },
          {
            "Item": "macOS",
            "Details": "Follow [readme_macos.md](https://github.com/Xiantaidu/Vocal2Midi/blob/main/readme_macos.md): Python 3.10 to 3.12, build llama.cpp, install ffmpeg"
          },
          {
            "Item": "Website",
            "Details": "[relaxation.eu.org/vocal2midi](https://relaxation.eu.org/vocal2midi)"
          },
          {
            "Item": "Source code",
            "Details": "[GitHub repository](https://github.com/Xiantaidu/Vocal2Midi)"
          },
          {
            "Item": "Releases",
            "Details": "[2.0.0, 8 October 2026](https://github.com/Xiantaidu/Vocal2Midi/releases)"
          }
        ],
        "note": "A terminal or script window and some setup experience are needed."
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": "**These functions come from the repository; none has been tested here.**",
        "items": [
          "**Lyrics:** automatic recognition with Qwen3-ASR, PinyinASR or RomajiASR, or matching against lyrics you paste in.",
          "**Alignment:** TiFA by default or HubertFA; Cantonese works with TiFA only.",
          "**Lyric formats:** Hanzi, pinyin, romaji, kana, English words or Jyutping.",
          "**Quantisation:** smart rhythmic alignment or a simple grid.",
          "**Exports:** MID, USTX, VSQX, SVP, TXT, CSV, TextGrid, sliced WAV and LAB files.",
          "**Batch work:** several files in the interface, plus two command line tools."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requirements",
        "content": "**A Windows PC or a Mac, Python 3.10 to 3.12 and room for several models.**",
        "items": [
          "Windows uses DirectML for GPU acceleration and falls back to the CPU.",
          "The macOS guide puts the Qwen3-ASR model at about 4 GB and recommends 8 GB or more of available memory.",
          "PinyinASR is offered as a lighter Chinese recogniser for slower computers.",
          "Interface languages are Chinese and English, per the 2.0.0 release notes."
        ]
      },
      "licensing": {
        "id": "licences",
        "title": "Licence",
        "content": "**The repository is free under the Apache License 2.0.**",
        "items": [
          "Bundled ffmpeg.exe is a separate program under LGPL-2.1-or-later.",
          "Models, dictionaries and vendored components can carry their own terms; see [ACKNOWLEDGEMENTS.md](https://github.com/Xiantaidu/Vocal2Midi/blob/main/ACKNOWLEDGEMENTS.md).",
          "The rights to the recording and the song you transcribe remain with their owners. This is general information, not legal advice."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The processing chain reads local model folders and writes local files.** A search of the application code on 1 January 2027 found no calls that send audio or lyrics anywhere.",
          "The network is used while setting up: for Python, packages and runtime downloads. The repository has no separate privacy policy that we found."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This comes from reading the code, not from monitoring network traffic."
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
            "App": "[NeuralNote](/power-local-llm/neuralnote-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "Free / Apache-2.0 (code); model non-commercial",
            "Key difference": "Transcribes full mixes with several instruments; no lyric alignment named"
          },
          {
            "App": "[OpenUtau](/power-local-llm/openutau-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Editor where you work on notes and hear them sung; a natural next step for USTX files"
          },
          {
            "App": "[Ultimate Vocal Remover](/power-local-llm/ultimate-vocal-remover-review)",
            "Platforms": "Windows, macOS",
            "Price / license": "Free / MIT (app code)",
            "Key difference": "Separates vocals from a mix, useful before transcribing"
          }
        ],
        "note": "These tools do related jobs and were not compared in tests."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Do I need the lyrics in advance?",
            "a": "No. The tool can recognise them itself; pasting reference lyrics gives it a text to match against. Without any lyrics it exports the notes only."
          },
          {
            "q": "Can I use a full song with instruments?",
            "a": "The project describes vocal audio as its input, so separating the voice from the backing first is the sensible route."
          },
          {
            "q": "Does it handle Korean or German lyrics?",
            "a": "They are not among the named languages, which are Chinese, Japanese, English and Cantonese."
          },
          {
            "q": "Which editor opens the result?",
            "a": "USTX opens in OpenUtau, VSQX in VOCALOID and SVP in Synthesizer V; MIDI opens in most music software."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Vocal2Midi suits people who already work with singing synthesis and want a sung take as editable notes with lyrics, processed at home. The export list is broad and the project changed on the last day of 2026. The cost is setup: models go in by hand and there is no packaged download in the releases."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Vocal2Midi repository](https://github.com/Xiantaidu/Vocal2Midi): README, code and ACKNOWLEDGEMENTS, read 1 January 2027.",
          "[macOS guide](https://github.com/Xiantaidu/Vocal2Midi/blob/main/readme_macos.md), read 1 January 2027.",
          "[Release list](https://github.com/Xiantaidu/Vocal2Midi/releases) and open issues, read 1 January 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[NeuralNote Review](/power-local-llm/neuralnote-review): audio-to-MIDI plugin and app.",
          "[OpenUtau Review](/power-local-llm/openutau-review): free singing synthesis editor.",
          "[Ultimate Vocal Remover Review](/power-local-llm/ultimate-vocal-remover-review): stem separation on your computer.",
          "[Best Local AI Music and Audio Apps](/power-local-llm/best-local-ai-music-audio-apps): picks by job.",
          "[Local LLM Software Directory](/directory): the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Vocal2Midi Review: Turn Recorded Singing Into MIDI With Lyrics",
      "description": "Vocal2Midi review: free local tool that turns singing into MIDI with aligned lyrics and exports USTX, VSQX and SVP. Setup steps, limits and licence.",
      "url": "https://www.promptquorum.com/power-local-llm/vocal2midi-review",
      "inLanguage": "en",
      "datePublished": "2027-01-01",
      "dateModified": "2027-01-01",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Expert",
      "audience": {
        "@type": "Audience",
        "audienceType": "Singing synthesis users and music producers who want to turn a sung take into editable notes with lyrics."
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Vocal2Midi"
        },
        {
          "@type": "Thing",
          "name": "Singing transcription"
        },
        {
          "@type": "Thing",
          "name": "MIDI"
        },
        {
          "@type": "Thing",
          "name": "Singing voice synthesis"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/vocal2midi-review"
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
          "name": "Vocal2Midi Review",
          "item": "https://www.promptquorum.com/power-local-llm/vocal2midi-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "heroImage": "/images/vocal2midi-review-hero-de.webp",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://github.com/Xiantaidu/Vocal2Midi",
    "nugget": {
      "angle": "sung vocals to notes with aligned lyrics, exported for singing synthesis editors",
      "fact": "Vocal2Midi turns vocal audio into lyric-aligned MIDI, USTX and VSQX files with local models.",
      "sourceUrl": "https://github.com/Xiantaidu/Vocal2Midi",
      "readDate": "2027-01-01"
    },
    "title": "Vocal2Midi Test: Aus Gesang wird MIDI mit Liedtext",
    "seoTitle": "Vocal2Midi Test: Gesang zu MIDI mit Liedtext",
    "intro": "Vocal2Midi ist ein kostenloses Desktop-Werkzeug, das aus einer Gesangsaufnahme Noten mit passend zugeordnetem Text erzeugt, bereit für Editoren zur Gesangssynthese. Die Modelle laufen auf Ihrem eigenen Rechner, unter Windows und mit manueller Einrichtung auch unter macOS. Die neueste Version ist 2.0.0 vom 8. Oktober 2026, der letzte Commit im [Repository](https://github.com/Xiantaidu/Vocal2Midi) stammt vom 31. Dezember 2026. PromptQuorum hat das Repository am 1. Januar 2027 gelesen und das Werkzeug nicht ausgeführt.",
    "metaDescription": "Vocal2Midi im Überblick: kostenloses lokales Werkzeug, das Gesang in MIDI mit Text umwandelt und USTX, VSQX, SVP exportiert. Einrichtung, Grenzen, Lizenz.",
    "twitterDescription": "Vocal2Midi macht lokal aus Gesang MIDI mit Text auf den Noten.",
    "audience": "Nutzer von Gesangssynthese und Musikproduzenten, die eine gesungene Aufnahme als bearbeitbare Noten mit Text brauchen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Vocal2Midi Test",
    "targetKeywords": [
      "vocal2midi test",
      "vocal2midi",
      "gesang in midi umwandeln",
      "gesang zu noten mit text",
      "audio zu ustx",
      "gesang transkribieren lokal"
    ],
    "current_models_mentioned": [
      "Qwen3-ASR",
      "GAME",
      "TiFA",
      "HubertFA"
    ],
    "current_hardware_mentioned": [
      "DirectML",
      "Apple Metal"
    ],
    "leadAnswerBlock": "**Vocal2Midi macht aus einer Gesangsaufnahme MIDI oder ein Gesangssynthese-Projekt, bei dem jede Silbe auf ihrer Note liegt, verarbeitet auf Ihrem Rechner.** **Rechnen Sie mit einer Einrichtung wie für Entwickler: Python-Pakete installieren und Modellordner selbst füllen.**",
    "quickAnswerTop": {
      "de": {
        "question": "Lädt Vocal2Midi meine Aufnahme hoch?",
        "answer": "Ein Upload wurde nicht gefunden. Die Modelle werden aus lokalen Ordnern geladen, und eine Suche im Programmcode ergab keine Netzwerkaufrufe außerhalb der Einrichtungs- und Download-Skripte. PromptQuorum hat den Code gelesen, den Netzwerkverkehr aber nicht beobachtet.",
        "bullets": [
          "Eingabe ist eine Gesangsaufnahme; Ausgabe sind MIDI, USTX, VSQX, SVP und mehr.",
          "Liedtexte auf Chinesisch, Japanisch, Englisch und Kantonesisch.",
          "Kostenlos, Quellcode unter Apache-2.0.",
          "Vor allem für Windows; macOS verlangt mehrere Build-Schritte."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von Vocal2Midi",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Vocal2Midi?",
        "anchor": "what-is-vocal2midi"
      },
      {
        "label": "Bezug",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Voraussetzungen",
        "anchor": "requirements"
      },
      {
        "label": "Lizenz",
        "anchor": "licences"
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Vocal2Midi ist ein Desktop-Werkzeug, das gesungenen Gesang in Noten überträgt, den Text zuordnet und Dateien für Gesangssynthese-Editoren exportiert."
          },
          {
            "type": "plain-terms",
            "text": "Sie geben eine Aufnahme mit Gesang hinein und erhalten eine bearbeitbare Melodie mit den Worten daran, ohne das Audio an einen Webdienst zu schicken."
          }
        ],
        "items": [
          "Pflegestand: letzter Commit am 31. Dezember 2026, Version 2.0.0 vom 8. Oktober 2026; ein Veraltet-Hinweis ist nicht nötig.",
          "Ergebnis: eine Notenspur mit Text, exportierbar als MIDI und in Projektformate für OpenUtau, VOCALOID und Synthesizer V.",
          "Plattformen: Windows mit DirectML oder CPU; macOS über eine eigene Anleitung.",
          "Preis: kostenlos; das Repository steht unter Apache-2.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind README-Dateien, Code und Versionsliste des Repositorys, gelesen am 1. Januar 2027. PromptQuorum hat Vocal2Midi nicht ausgeführt und die Genauigkeit der Transkription nicht geprüft."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Vocal2Midi",
        "content": "**Prüfen Sie vorab die Modellordner, Ihr System und Ihre Sprache.**",
        "items": [
          "Die Modelle sind ein eigener Schritt: Die README nennt die Ordner, verlinkt aber keine Sprach- oder Ausrichtungsmodelle. Die in [ACKNOWLEDGEMENTS.md](https://github.com/Xiantaidu/Vocal2Midi/blob/main/ACKNOWLEDGEMENTS.md) genannten Ursprungsprojekte, etwa PinyinASR, RomajiASR, kashi-g2p, GAME, TiFA und HubertFA, veröffentlichen Modelldateien in ihren GitHub-Releases.",
          "Die beiden Releases enthalten keine Dateien zum Herunterladen; eine offene [Bitte um ein fertiges Paket](https://github.com/Xiantaidu/Vocal2Midi/issues/7) stammt vom 17. Oktober 2026.",
          "Das Windows-Einrichtungsskript lädt Python und Pakete zuerst von Spiegelservern in China (npmmirror und der PyPI-Spiegel der Tsinghua-Universität).",
          "Die Projektwebsite konnten wir nicht lesen, weil sie unsere Anfrage abgelehnt hat; ein dort angebotenes Paket ist daher nicht ausgeschlossen."
        ],
        "note": "Gelesen am 1. Januar 2027."
      },
      "overview": {
        "id": "what-is-vocal2midi",
        "title": "Was ist Vocal2Midi?",
        "content": [
          "**Vocal2Midi ist eine Verarbeitungskette mit grafischer Oberfläche, die Spracherkennung, erzwungene Ausrichtung, Tonhöhen- und Notenerkennung verbindet.** Die Aufnahme wird in Abschnitte zerlegt, die Worte werden erkannt oder mit Ihrem Text abgeglichen, und die Noten werden zu einer bearbeitbaren Spur quantisiert.",
          "Das Repository gehört dem GitHub-Nutzer [Xiantaidu](https://github.com/Xiantaidu), dessen Profil Wuhan, China, nennt. Es baut auf offenen Projekten auf, etwa GAME für die Notenerkennung sowie TiFA und HubertFA für die Ausrichtung."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug",
        "content": "**Vocal2Midi wird aus dem Quellcode-Repository eingerichtet; es ist kein Download per Doppelklick.**",
        "columns": [
          "Punkt",
          "Angaben"
        ],
        "rows": [
          {
            "Punkt": "Windows",
            "Angaben": "Repository klonen oder herunterladen, install.bat ausführen, Modelle ablegen, dann run.bat"
          },
          {
            "Punkt": "macOS",
            "Angaben": "[readme_macos.md](https://github.com/Xiantaidu/Vocal2Midi/blob/main/readme_macos.md) folgen: Python 3.10 bis 3.12, llama.cpp bauen, ffmpeg installieren"
          },
          {
            "Punkt": "Website",
            "Angaben": "[relaxation.eu.org/vocal2midi](https://relaxation.eu.org/vocal2midi)"
          },
          {
            "Punkt": "Quellcode",
            "Angaben": "[GitHub-Repository](https://github.com/Xiantaidu/Vocal2Midi)"
          },
          {
            "Punkt": "Versionen",
            "Angaben": "[2.0.0 vom 8. Oktober 2026](https://github.com/Xiantaidu/Vocal2Midi/releases)"
          }
        ],
        "note": "Nötig sind Terminal oder Skriptfenster und etwas Erfahrung beim Einrichten."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": "**Diese Funktionen stammen aus dem Repository; keine wurde hier getestet.**",
        "items": [
          "**Text:** automatische Erkennung mit Qwen3-ASR, PinyinASR oder RomajiASR oder Abgleich mit eingefügtem Liedtext.",
          "**Ausrichtung:** standardmäßig TiFA, alternativ HubertFA; Kantonesisch nur mit TiFA.",
          "**Textformate:** Hanzi, Pinyin, Romaji, Kana, englische Wörter oder Jyutping.",
          "**Quantisierung:** intelligente rhythmische Anpassung oder einfaches Raster.",
          "**Export:** MID, USTX, VSQX, SVP, TXT, CSV, TextGrid, geschnittene WAV- und LAB-Dateien.",
          "**Stapelbetrieb:** mehrere Dateien in der Oberfläche sowie zwei Kommandozeilenwerkzeuge."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Voraussetzungen",
        "content": "**Ein Windows-PC oder Mac, Python 3.10 bis 3.12 und Platz für mehrere Modelle.**",
        "items": [
          "Windows beschleunigt über DirectML und weicht sonst auf die CPU aus.",
          "Die macOS-Anleitung nennt für das Qwen3-ASR-Modell etwa 4 GB und empfiehlt mindestens 8 GB freien Arbeitsspeicher.",
          "Für langsamere Rechner gibt es mit PinyinASR einen leichteren chinesischen Erkenner.",
          "Die Oberfläche gibt es laut den Hinweisen zu 2.0.0 auf Chinesisch und Englisch."
        ]
      },
      "licensing": {
        "id": "licences",
        "title": "Lizenz",
        "content": "**Das Repository ist unter der Apache License 2.0 kostenlos.**",
        "items": [
          "Die beiliegende ffmpeg.exe ist ein eigenes Programm unter LGPL-2.1 oder neuer.",
          "Modelle, Wörterbücher und eingebundene Komponenten können eigene Bedingungen haben; siehe [ACKNOWLEDGEMENTS.md](https://github.com/Xiantaidu/Vocal2Midi/blob/main/ACKNOWLEDGEMENTS.md).",
          "Die Rechte an Aufnahme und Lied bleiben bei ihren Inhabern. Dies ist eine allgemeine Information, keine Rechtsberatung."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Die Verarbeitung liest lokale Modellordner und schreibt lokale Dateien.** Eine Suche im Programmcode am 1. Januar 2027 fand keine Aufrufe, die Audio oder Text versenden.",
          "Das Netz wird bei der Einrichtung genutzt: für Python, Pakete und Laufzeitdateien. Eine eigene Datenschutzerklärung haben wir im Repository nicht gefunden."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dies beruht auf dem Lesen des Codes, nicht auf einer Messung des Netzwerkverkehrs."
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
            "App": "[NeuralNote](/de/power-local-llm/neuralnote-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0 (Code); Modell nicht kommerziell",
            "Wichtigster Unterschied": "Transkribiert ganze Mischungen mit mehreren Instrumenten; keine Textzuordnung genannt"
          },
          {
            "App": "[OpenUtau](/de/power-local-llm/openutau-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Editor zum Bearbeiten und Singenlassen der Noten; ein naheliegender nächster Schritt für USTX-Dateien"
          },
          {
            "App": "[Ultimate Vocal Remover](/de/power-local-llm/ultimate-vocal-remover-review)",
            "Plattformen": "Windows, macOS",
            "Preis / Lizenz": "Kostenlos / MIT (App-Code)",
            "Wichtigster Unterschied": "Trennt Gesang aus einer Mischung, nützlich vor der Transkription"
          }
        ],
        "note": "Diese Werkzeuge erledigen verwandte Aufgaben und wurden nicht im Test verglichen."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Brauche ich den Liedtext vorab?",
            "a": "Nein. Das Werkzeug kann ihn selbst erkennen; ein eingefügter Text dient als Vorlage zum Abgleich. Ganz ohne Text werden nur die Noten exportiert."
          },
          {
            "q": "Geht auch ein ganzer Song mit Instrumenten?",
            "a": "Das Projekt nennt Gesangsaudio als Eingabe, daher ist es sinnvoll, die Stimme vorher von der Begleitung zu trennen."
          },
          {
            "q": "Kann es deutsche oder koreanische Texte?",
            "a": "Beide stehen nicht unter den genannten Sprachen: Chinesisch, Japanisch, Englisch und Kantonesisch."
          },
          {
            "q": "Welcher Editor öffnet das Ergebnis?",
            "a": "USTX öffnet OpenUtau, VSQX VOCALOID und SVP Synthesizer V; MIDI öffnet fast jede Musiksoftware."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Vocal2Midi passt zu Menschen, die bereits mit Gesangssynthese arbeiten und eine gesungene Aufnahme zu Hause in bearbeitbare Noten mit Text verwandeln möchten. Die Exportliste ist breit, und am letzten Tag des Jahres 2026 wurde noch am Projekt gearbeitet. Der Preis dafür ist die Einrichtung: Modelle werden von Hand abgelegt, und die Releases enthalten kein fertiges Paket."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Vocal2Midi-Repository](https://github.com/Xiantaidu/Vocal2Midi): README, Code und ACKNOWLEDGEMENTS, gelesen am 1. Januar 2027.",
          "[macOS-Anleitung](https://github.com/Xiantaidu/Vocal2Midi/blob/main/readme_macos.md), gelesen am 1. Januar 2027.",
          "[Versionsliste](https://github.com/Xiantaidu/Vocal2Midi/releases) und offene Issues, gelesen am 1. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[NeuralNote im Überblick](/de/power-local-llm/neuralnote-review): Plugin und App für Audio zu MIDI.",
          "[OpenUtau im Überblick](/de/power-local-llm/openutau-review): kostenloser Editor für Gesangssynthese.",
          "[Ultimate Vocal Remover im Überblick](/de/power-local-llm/ultimate-vocal-remover-review): Stems auf dem eigenen Rechner trennen.",
          "[Die besten lokalen KI-Apps für Musik und Audio](/de/power-local-llm/best-local-ai-music-audio-apps): Auswahl nach Aufgabe.",
          "[Verzeichnis lokaler KI-Software](/de/directory): der vollständige Katalog."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Vocal2Midi Test: Aus Gesang wird MIDI mit Liedtext",
      "description": "Vocal2Midi im Überblick: kostenloses lokales Werkzeug, das Gesang in MIDI mit Text umwandelt und USTX, VSQX, SVP exportiert. Einrichtung, Grenzen, Lizenz.",
      "url": "https://www.promptquorum.com/de/power-local-llm/vocal2midi-review",
      "inLanguage": "de",
      "datePublished": "2027-01-01",
      "dateModified": "2027-01-01",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Expert",
      "audience": {
        "@type": "Audience",
        "audienceType": "Nutzer von Gesangssynthese und Musikproduzenten, die eine gesungene Aufnahme als bearbeitbare Noten mit Text brauchen."
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Vocal2Midi"
        },
        {
          "@type": "Thing",
          "name": "Gesangstranskription"
        },
        {
          "@type": "Thing",
          "name": "MIDI"
        },
        {
          "@type": "Thing",
          "name": "Gesangssynthese"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/de/power-local-llm/vocal2midi-review"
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
          "item": "https://www.promptquorum.com/de"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/de/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Vocal2Midi Test",
          "item": "https://www.promptquorum.com/de/power-local-llm/vocal2midi-review"
        }
      ]
    }
  },
  fr: {
    "designSkin": "hub",
    "heroImage": "/images/vocal2midi-review-hero-fr.webp",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://github.com/Xiantaidu/Vocal2Midi",
    "nugget": {
      "angle": "sung vocals to notes with aligned lyrics, exported for singing synthesis editors",
      "fact": "Vocal2Midi turns vocal audio into lyric-aligned MIDI, USTX and VSQX files with local models.",
      "sourceUrl": "https://github.com/Xiantaidu/Vocal2Midi",
      "readDate": "2027-01-01"
    },
    "title": "Avis sur Vocal2Midi : du chant au MIDI avec les paroles",
    "seoTitle": "Vocal2Midi : du chant au MIDI avec les paroles",
    "intro": "Vocal2Midi est un outil de bureau gratuit qui transforme un enregistrement vocal en notes sur lesquelles les paroles sont calées, prêtes pour les éditeurs de synthèse vocale chantée. Ses modèles tournent sur votre ordinateur, sous Windows et, avec une installation manuelle, sous macOS. La dernière version est la 2.0.0 du 8 octobre 2026 et le dernier commit du [dépôt](https://github.com/Xiantaidu/Vocal2Midi) date du 31 décembre 2026. PromptQuorum a lu le dépôt le 1er janvier 2027 et n’a pas exécuté l’outil.",
    "metaDescription": "Vocal2Midi : outil local gratuit qui convertit le chant en MIDI avec les paroles et exporte en USTX, VSQX et SVP. Installation, limites et licence.",
    "twitterDescription": "Vocal2Midi convertit en local le chant en MIDI avec les paroles sur les notes.",
    "audience": "Utilisateurs de synthèse vocale chantée et producteurs qui veulent obtenir des notes et des paroles modifiables à partir d’une prise chantée.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis Vocal2Midi",
    "targetKeywords": [
      "avis vocal2midi",
      "vocal2midi",
      "chant en midi",
      "convertir la voix en midi",
      "audio vers ustx",
      "transcription vocale locale"
    ],
    "current_models_mentioned": [
      "Qwen3-ASR",
      "GAME",
      "TiFA",
      "HubertFA"
    ],
    "current_hardware_mentioned": [
      "DirectML",
      "Apple Metal"
    ],
    "leadAnswerBlock": "**Vocal2Midi transforme une voix chantée en MIDI ou en projet de synthèse vocale, chaque syllabe posée sur sa note, avec un traitement sur votre ordinateur.** **Prévoyez une installation de type développeur : paquets Python et dossiers de modèles à remplir vous-même.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Vocal2Midi envoie-t-il mon enregistrement ?",
        "answer": "Aucun envoi n’a été trouvé. Les modèles sont chargés depuis des dossiers locaux et une recherche dans le code de l’application n’a montré aucun appel réseau hors des scripts d’installation et de téléchargement. PromptQuorum a lu le code sans surveiller le trafic réseau.",
        "bullets": [
          "En entrée, une voix enregistrée ; en sortie, MIDI, USTX, VSQX, SVP et d’autres.",
          "Paroles en chinois, japonais, anglais et cantonais.",
          "Gratuit, code source sous Apache-2.0.",
          "Windows d’abord ; macOS demande plusieurs étapes de compilation."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer Vocal2Midi",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Vocal2Midi ?",
        "anchor": "what-is-vocal2midi"
      },
      {
        "label": "Se le procurer",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions",
        "anchor": "key-features"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
      },
      {
        "label": "Licence",
        "anchor": "licences"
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Vocal2Midi est un outil de bureau qui transcrit une voix chantée en notes, y cale les paroles et exporte des fichiers pour les éditeurs de synthèse vocale."
          },
          {
            "type": "plain-terms",
            "text": "Vous lui donnez l’enregistrement d’une personne qui chante et obtenez une mélodie modifiable avec les mots déjà attachés, sans envoyer l’audio à un service web."
          }
        ],
        "items": [
          "Maintenance : dernier commit le 31 décembre 2026 et version 2.0.0 le 8 octobre 2026, donc aucune alerte de projet à l’arrêt.",
          "Résultat : une piste de notes avec paroles, exportable en MIDI et dans les formats de projet d’OpenUtau, VOCALOID et Synthesizer V.",
          "Plateformes : Windows avec DirectML ou processeur ; macOS via un guide séparé.",
          "Prix : gratuit ; le dépôt est sous licence Apache-2.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet avis repose sur les fichiers README, le code et la liste des versions du dépôt, lus le 1er janvier 2027. PromptQuorum n’a pas exécuté Vocal2Midi ni vérifié la justesse de ses transcriptions."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Vocal2Midi",
        "content": "**Vérifiez les dossiers de modèles, votre système et votre langue avant de commencer.**",
        "items": [
          "Les modèles sont une étape à part : le README nomme les dossiers mais ne donne aucun lien vers les modèles de reconnaissance ou d’alignement. Les projets d’origine cités dans [ACKNOWLEDGEMENTS.md](https://github.com/Xiantaidu/Vocal2Midi/blob/main/ACKNOWLEDGEMENTS.md), comme PinyinASR, RomajiASR, kashi-g2p, GAME, TiFA et HubertFA, publient des fichiers de modèles dans leurs versions GitHub.",
          "Les deux versions publiées ne contiennent aucun fichier à télécharger, et une [demande de paquet précompilé](https://github.com/Xiantaidu/Vocal2Midi/issues/7) est ouverte depuis le 17 octobre 2026.",
          "Le script d’installation Windows télécharge d’abord Python et les paquets depuis des miroirs en Chine (npmmirror et le miroir PyPI de Tsinghua).",
          "Nous n’avons pas pu lire le site du projet, qui a refusé notre requête ; un paquet proposé là n’est donc pas exclu."
        ],
        "note": "Lu le 1er janvier 2027."
      },
      "overview": {
        "id": "what-is-vocal2midi",
        "title": "Qu’est-ce que Vocal2Midi ?",
        "content": [
          "**Vocal2Midi est une chaîne de traitement avec interface graphique qui associe reconnaissance vocale, alignement forcé, extraction de hauteur et de notes.** L’enregistrement est découpé, les mots sont reconnus ou comparés aux paroles que vous fournissez, puis les notes sont quantifiées en une piste modifiable.",
          "Le dépôt appartient à l’utilisateur GitHub [Xiantaidu](https://github.com/Xiantaidu), dont le profil indique Wuhan, en Chine. Il s’appuie sur des projets ouverts comme GAME pour les notes et TiFA et HubertFA pour l’alignement."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Se le procurer",
        "content": "**Vocal2Midi s’installe depuis son dépôt source ; ce n’est pas un téléchargement à double-cliquer.**",
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Windows",
            "Détails": "Cloner ou télécharger le dépôt, lancer install.bat, ajouter les modèles, puis run.bat"
          },
          {
            "Élément": "macOS",
            "Détails": "Suivre [readme_macos.md](https://github.com/Xiantaidu/Vocal2Midi/blob/main/readme_macos.md) : Python 3.10 à 3.12, compiler llama.cpp, installer ffmpeg"
          },
          {
            "Élément": "Site web",
            "Détails": "[relaxation.eu.org/vocal2midi](https://relaxation.eu.org/vocal2midi)"
          },
          {
            "Élément": "Code source",
            "Détails": "[Dépôt GitHub](https://github.com/Xiantaidu/Vocal2Midi)"
          },
          {
            "Élément": "Versions",
            "Détails": "[2.0.0, 8 octobre 2026](https://github.com/Xiantaidu/Vocal2Midi/releases)"
          }
        ],
        "note": "Il faut un terminal ou une fenêtre de script et un peu d’expérience en installation."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": "**Ces fonctions viennent du dépôt ; aucune n’a été testée ici.**",
        "items": [
          "**Paroles :** reconnaissance automatique avec Qwen3-ASR, PinyinASR ou RomajiASR, ou comparaison avec les paroles collées.",
          "**Alignement :** TiFA par défaut ou HubertFA ; le cantonais ne fonctionne qu’avec TiFA.",
          "**Formats de paroles :** hanzi, pinyin, romaji, kana, mots anglais ou jyutping.",
          "**Quantification :** alignement rythmique intelligent ou grille simple.",
          "**Exports :** MID, USTX, VSQX, SVP, TXT, CSV, TextGrid, extraits WAV et fichiers LAB.",
          "**Par lots :** plusieurs fichiers dans l’interface et deux outils en ligne de commande."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Configuration requise",
        "content": "**Un PC Windows ou un Mac, Python 3.10 à 3.12 et de la place pour plusieurs modèles.**",
        "items": [
          "Windows utilise DirectML pour l’accélération graphique et se replie sur le processeur.",
          "Le guide macOS évalue le modèle Qwen3-ASR à environ 4 Go et recommande au moins 8 Go de mémoire disponible.",
          "PinyinASR est proposé comme reconnaisseur chinois plus léger pour les machines lentes.",
          "L’interface existe en chinois et en anglais d’après les notes de la version 2.0.0."
        ]
      },
      "licensing": {
        "id": "licences",
        "title": "Licence",
        "content": "**Le dépôt est gratuit sous licence Apache 2.0.**",
        "items": [
          "Le fichier ffmpeg.exe fourni est un programme distinct sous LGPL-2.1 ou ultérieure.",
          "Les modèles, dictionnaires et composants intégrés peuvent avoir leurs propres conditions ; voir [ACKNOWLEDGEMENTS.md](https://github.com/Xiantaidu/Vocal2Midi/blob/main/ACKNOWLEDGEMENTS.md).",
          "Les droits sur l’enregistrement et la chanson restent à leurs titulaires. Ceci est une information générale, pas un conseil juridique."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**La chaîne de traitement lit des dossiers de modèles locaux et écrit des fichiers locaux.** Une recherche dans le code de l’application le 1er janvier 2027 n’a trouvé aucun appel envoyant l’audio ou les paroles.",
          "Le réseau sert à l’installation : Python, paquets et fichiers d’exécution. Nous n’avons pas trouvé de politique de confidentialité séparée dans le dépôt."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ceci vient de la lecture du code, pas d’une surveillance du trafic réseau."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "App",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "App": "[NeuralNote](/fr/power-local-llm/neuralnote-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / Apache-2.0 (code) ; modèle non commercial",
            "Différence principale": "Transcrit des mixages complets à plusieurs instruments ; pas de calage de paroles annoncé"
          },
          {
            "App": "[OpenUtau](/fr/power-local-llm/openutau-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Éditeur pour travailler les notes et les entendre chantées ; une suite naturelle pour les fichiers USTX"
          },
          {
            "App": "[Ultimate Vocal Remover](/fr/power-local-llm/ultimate-vocal-remover-review)",
            "Plateformes": "Windows, macOS",
            "Prix / licence": "Gratuit / MIT (code de l’app)",
            "Différence principale": "Sépare la voix d’un mixage, utile avant la transcription"
          }
        ],
        "note": "Ces outils rendent des services voisins et n’ont pas été comparés par des tests."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Faut-il avoir les paroles à l’avance ?",
            "a": "Non. L’outil peut les reconnaître lui-même ; des paroles collées lui servent de référence. Sans paroles, il exporte seulement les notes."
          },
          {
            "q": "Peut-on lui donner une chanson complète avec instruments ?",
            "a": "Le projet décrit une voix comme entrée ; mieux vaut donc séparer d’abord la voix de l’accompagnement."
          },
          {
            "q": "Gère-t-il les paroles en français ou en coréen ?",
            "a": "Ces langues ne figurent pas parmi celles annoncées : chinois, japonais, anglais et cantonais."
          },
          {
            "q": "Quel éditeur ouvre le résultat ?",
            "a": "Le format USTX s’ouvre dans OpenUtau, le VSQX dans VOCALOID et le SVP dans Synthesizer V ; le MIDI s’ouvre dans la plupart des logiciels musicaux."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Vocal2Midi convient aux personnes qui pratiquent déjà la synthèse vocale chantée et veulent obtenir chez elles des notes modifiables avec paroles à partir d’une prise chantée. La liste des exports est large et le projet a encore évolué le dernier jour de 2026. La contrepartie est l’installation : les modèles se placent à la main et les versions publiées ne contiennent pas de paquet prêt à l’emploi."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dépôt Vocal2Midi](https://github.com/Xiantaidu/Vocal2Midi) : README, code et ACKNOWLEDGEMENTS, lus le 1er janvier 2027.",
          "[Guide macOS](https://github.com/Xiantaidu/Vocal2Midi/blob/main/readme_macos.md), lu le 1er janvier 2027.",
          "[Liste des versions](https://github.com/Xiantaidu/Vocal2Midi/releases) et tickets ouverts, lus le 1er janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur NeuralNote](/fr/power-local-llm/neuralnote-review) : plugin et application audio vers MIDI.",
          "[Avis sur OpenUtau](/fr/power-local-llm/openutau-review) : éditeur gratuit de synthèse vocale chantée.",
          "[Avis sur Ultimate Vocal Remover](/fr/power-local-llm/ultimate-vocal-remover-review) : séparer des pistes sur son ordinateur.",
          "[Les meilleures applis d’IA locale pour la musique et l’audio](/fr/power-local-llm/best-local-ai-music-audio-apps) : choix par tâche.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) : le catalogue complet."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Avis sur Vocal2Midi : du chant au MIDI avec les paroles",
      "description": "Vocal2Midi : outil local gratuit qui convertit le chant en MIDI avec les paroles et exporte en USTX, VSQX et SVP. Installation, limites et licence.",
      "url": "https://www.promptquorum.com/fr/power-local-llm/vocal2midi-review",
      "inLanguage": "fr",
      "datePublished": "2027-01-01",
      "dateModified": "2027-01-01",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Expert",
      "audience": {
        "@type": "Audience",
        "audienceType": "Utilisateurs de synthèse vocale chantée et producteurs qui veulent obtenir des notes et des paroles modifiables à partir d’une prise chantée."
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Vocal2Midi"
        },
        {
          "@type": "Thing",
          "name": "Transcription du chant"
        },
        {
          "@type": "Thing",
          "name": "MIDI"
        },
        {
          "@type": "Thing",
          "name": "Synthèse vocale chantée"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/fr/power-local-llm/vocal2midi-review"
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
          "item": "https://www.promptquorum.com/fr"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/fr/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Avis Vocal2Midi",
          "item": "https://www.promptquorum.com/fr/power-local-llm/vocal2midi-review"
        }
      ]
    }
  },
  es: {
    "designSkin": "hub",
    "heroImage": "/images/vocal2midi-review-hero-es.webp",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://github.com/Xiantaidu/Vocal2Midi",
    "nugget": {
      "angle": "sung vocals to notes with aligned lyrics, exported for singing synthesis editors",
      "fact": "Vocal2Midi turns vocal audio into lyric-aligned MIDI, USTX and VSQX files with local models.",
      "sourceUrl": "https://github.com/Xiantaidu/Vocal2Midi",
      "readDate": "2027-01-01"
    },
    "title": "Análisis de Vocal2Midi: de la voz cantada a MIDI con letra",
    "seoTitle": "Vocal2Midi: de voz cantada a MIDI con letra",
    "intro": "Vocal2Midi es una herramienta de escritorio gratuita que convierte una grabación de voz en notas con la letra alineada, listas para editores de síntesis de canto. Sus modelos se ejecutan en tu propio ordenador, en Windows y, con instalación manual, en macOS. La última versión es la 2.0.0, del 8 de octubre de 2026, y el último commit del [repositorio](https://github.com/Xiantaidu/Vocal2Midi) es del 31 de diciembre de 2026. PromptQuorum leyó el repositorio el 1 de enero de 2027 y no ha ejecutado la herramienta.",
    "metaDescription": "Vocal2Midi: herramienta local gratuita que convierte canto en MIDI con letra y exporta USTX, VSQX y SVP. Instalación, límites y licencia.",
    "twitterDescription": "Vocal2Midi convierte en local el canto en MIDI con la letra sobre las notas.",
    "audience": "Usuarios de síntesis de canto y productores que quieren convertir una toma cantada en notas editables con letra.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análisis de Vocal2Midi",
    "targetKeywords": [
      "vocal2midi opiniones",
      "vocal2midi",
      "voz a midi",
      "convertir canto a midi con letra",
      "audio a ustx",
      "transcripción de voz local"
    ],
    "current_models_mentioned": [
      "Qwen3-ASR",
      "GAME",
      "TiFA",
      "HubertFA"
    ],
    "current_hardware_mentioned": [
      "DirectML",
      "Apple Metal"
    ],
    "leadAnswerBlock": "**Vocal2Midi convierte una voz cantada en MIDI o en un proyecto de síntesis de canto, con cada sílaba en su nota y procesado en tu ordenador.** **Cuenta con una instalación de tipo desarrollador: paquetes de Python y carpetas de modelos que rellenas tú.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Vocal2Midi sube mi grabación?",
        "answer": "No se encontró ninguna subida. Los modelos se cargan desde carpetas locales y una búsqueda en el código de la aplicación no mostró llamadas de red fuera de los scripts de instalación y descarga. PromptQuorum leyó el código, sin vigilar el tráfico de red.",
        "bullets": [
          "Entra una grabación de voz; salen MIDI, USTX, VSQX, SVP y más.",
          "Letras en chino, japonés, inglés y cantonés.",
          "Gratis, con código fuente Apache-2.0.",
          "Pensado ante todo para Windows; en macOS hay que compilar varios componentes."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar Vocal2Midi",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Vocal2Midi?",
        "anchor": "what-is-vocal2midi"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones",
        "anchor": "key-features"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Licencia",
        "anchor": "licences"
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Vocal2Midi es una herramienta de escritorio que transcribe una voz cantada a notas, les alinea la letra y exporta archivos para editores de síntesis de canto."
          },
          {
            "type": "plain-terms",
            "text": "Le das una grabación de alguien cantando y obtienes una melodía editable con las palabras ya puestas, sin enviar el audio a un servicio web."
          }
        ],
        "items": [
          "Mantenimiento: último commit el 31 de diciembre de 2026 y versión 2.0.0 el 8 de octubre de 2026, así que no procede aviso de proyecto parado.",
          "Resultado: una pista de notas con letra, exportable a MIDI y a formatos de proyecto de OpenUtau, VOCALOID y Synthesizer V.",
          "Plataformas: Windows con DirectML o CPU; macOS mediante una guía aparte.",
          "Precio: gratis; el repositorio tiene licencia Apache-2.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Este análisis se basa en los README, el código y la lista de versiones del repositorio, leídos el 1 de enero de 2027. PromptQuorum no ha ejecutado Vocal2Midi ni comprobado la precisión de sus transcripciones."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Vocal2Midi",
        "content": "**Revisa las carpetas de modelos, tu sistema y tu idioma antes de empezar.**",
        "items": [
          "Los modelos son un paso aparte: el README nombra las carpetas, pero no enlaza los modelos de reconocimiento ni de alineación. Los proyectos de origen citados en [ACKNOWLEDGEMENTS.md](https://github.com/Xiantaidu/Vocal2Midi/blob/main/ACKNOWLEDGEMENTS.md), como PinyinASR, RomajiASR, kashi-g2p, GAME, TiFA y HubertFA, publican archivos de modelos en sus versiones de GitHub.",
          "Las dos versiones publicadas no incluyen archivos descargables, y hay una [petición de paquete precompilado](https://github.com/Xiantaidu/Vocal2Midi/issues/7) abierta desde el 17 de octubre de 2026.",
          "El script de instalación de Windows descarga primero Python y los paquetes desde espejos en China (npmmirror y el espejo PyPI de Tsinghua).",
          "No pudimos leer la web del proyecto porque rechazó nuestra petición, así que no se descarta que ofrezca un paquete allí."
        ],
        "note": "Leído el 1 de enero de 2027."
      },
      "overview": {
        "id": "what-is-vocal2midi",
        "title": "¿Qué es Vocal2Midi?",
        "content": [
          "**Vocal2Midi es una cadena de procesamiento con interfaz gráfica que combina reconocimiento de voz, alineación forzada y extracción de tono y de notas.** La grabación se corta en fragmentos, las palabras se reconocen o se comparan con la letra que aportas y las notas se cuantizan en una pista editable.",
          "El repositorio pertenece al usuario de GitHub [Xiantaidu](https://github.com/Xiantaidu), cuyo perfil indica Wuhan, China. Se apoya en proyectos abiertos como GAME para las notas y TiFA y HubertFA para la alineación."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": "**Vocal2Midi se instala desde su repositorio de código; no es una descarga de doble clic.**",
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Windows",
            "Detalles": "Clona o descarga el repositorio, ejecuta install.bat, añade los modelos y luego run.bat"
          },
          {
            "Elemento": "macOS",
            "Detalles": "Sigue [readme_macos.md](https://github.com/Xiantaidu/Vocal2Midi/blob/main/readme_macos.md): Python 3.10 a 3.12, compilar llama.cpp e instalar ffmpeg"
          },
          {
            "Elemento": "Sitio web",
            "Detalles": "[relaxation.eu.org/vocal2midi](https://relaxation.eu.org/vocal2midi)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[Repositorio en GitHub](https://github.com/Xiantaidu/Vocal2Midi)"
          },
          {
            "Elemento": "Versiones",
            "Detalles": "[2.0.0, 8 de octubre de 2026](https://github.com/Xiantaidu/Vocal2Midi/releases)"
          }
        ],
        "note": "Hace falta una terminal o ventana de scripts y algo de experiencia instalando."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": "**Estas funciones proceden del repositorio; ninguna se ha probado aquí.**",
        "items": [
          "**Letra:** reconocimiento automático con Qwen3-ASR, PinyinASR o RomajiASR, o comparación con la letra que pegues.",
          "**Alineación:** TiFA por defecto o HubertFA; el cantonés solo funciona con TiFA.",
          "**Formatos de letra:** hanzi, pinyin, romaji, kana, palabras en inglés o jyutping.",
          "**Cuantización:** ajuste rítmico inteligente o rejilla simple.",
          "**Exportación:** MID, USTX, VSQX, SVP, TXT, CSV, TextGrid, fragmentos WAV y archivos LAB.",
          "**Por lotes:** varios archivos en la interfaz y dos herramientas de línea de comandos."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "content": "**Un PC con Windows o un Mac, Python 3.10 a 3.12 y espacio para varios modelos.**",
        "items": [
          "Windows usa DirectML para acelerar con la GPU y recurre a la CPU si no puede.",
          "La guía de macOS sitúa el modelo Qwen3-ASR en unos 4 GB y recomienda 8 GB o más de memoria disponible.",
          "PinyinASR es un reconocedor chino más ligero para equipos lentos.",
          "Según las notas de la 2.0.0, la interfaz está en chino e inglés."
        ]
      },
      "licensing": {
        "id": "licences",
        "title": "Licencia",
        "content": "**El repositorio es gratuito bajo la licencia Apache 2.0.**",
        "items": [
          "El ffmpeg.exe incluido es un programa aparte con licencia LGPL-2.1 o posterior.",
          "Los modelos, diccionarios y componentes incluidos pueden tener condiciones propias; consulta [ACKNOWLEDGEMENTS.md](https://github.com/Xiantaidu/Vocal2Midi/blob/main/ACKNOWLEDGEMENTS.md).",
          "Los derechos sobre la grabación y la canción siguen siendo de sus titulares. Es información general, no asesoramiento jurídico."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**El procesamiento lee carpetas de modelos locales y escribe archivos locales.** Una búsqueda en el código de la aplicación el 1 de enero de 2027 no encontró llamadas que envíen audio o letra.",
          "La red se usa al instalar: para Python, paquetes y archivos de ejecución. No encontramos una política de privacidad aparte en el repositorio."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esto procede de leer el código, no de vigilar el tráfico de red."
          }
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
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "[NeuralNote](/es/power-local-llm/neuralnote-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / Apache-2.0 (código); modelo no comercial",
            "Diferencia clave": "Transcribe mezclas completas con varios instrumentos; no anuncia alineación de letra"
          },
          {
            "App": "[OpenUtau](/es/power-local-llm/openutau-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Editor para trabajar las notas y oírlas cantadas; un paso natural para los archivos USTX"
          },
          {
            "App": "[Ultimate Vocal Remover](/es/power-local-llm/ultimate-vocal-remover-review)",
            "Plataformas": "Windows, macOS",
            "Precio / licencia": "Gratis / MIT (código de la app)",
            "Diferencia clave": "Separa la voz de una mezcla, útil antes de transcribir"
          }
        ],
        "note": "Son herramientas con tareas afines y no se han comparado en pruebas."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Necesito tener la letra de antemano?",
            "a": "No. La herramienta puede reconocerla; si pegas una letra de referencia, la compara con ella. Sin ninguna letra exporta solo las notas."
          },
          {
            "q": "¿Sirve una canción completa con instrumentos?",
            "a": "El proyecto describe audio de voz como entrada, así que conviene separar antes la voz del acompañamiento."
          },
          {
            "q": "¿Admite letras en español o coreano?",
            "a": "No figuran entre los idiomas anunciados: chino, japonés, inglés y cantonés."
          },
          {
            "q": "¿Qué editor abre el resultado?",
            "a": "USTX se abre en OpenUtau, VSQX en VOCALOID y SVP en Synthesizer V; el MIDI, en casi cualquier programa musical."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Vocal2Midi encaja con quien ya trabaja con síntesis de canto y quiere convertir en casa una toma cantada en notas editables con letra. La lista de exportaciones es amplia y el proyecto recibió cambios el último día de 2026. El coste está en la instalación: los modelos se colocan a mano y las versiones publicadas no traen un paquete listo."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Repositorio de Vocal2Midi](https://github.com/Xiantaidu/Vocal2Midi): README, código y ACKNOWLEDGEMENTS, leídos el 1 de enero de 2027.",
          "[Guía para macOS](https://github.com/Xiantaidu/Vocal2Midi/blob/main/readme_macos.md), leída el 1 de enero de 2027.",
          "[Lista de versiones](https://github.com/Xiantaidu/Vocal2Midi/releases) e incidencias abiertas, leídas el 1 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de NeuralNote](/es/power-local-llm/neuralnote-review): plugin y app de audio a MIDI.",
          "[Análisis de OpenUtau](/es/power-local-llm/openutau-review): editor gratuito de síntesis de canto.",
          "[Análisis de Ultimate Vocal Remover](/es/power-local-llm/ultimate-vocal-remover-review): separar pistas en tu ordenador.",
          "[Las mejores apps de IA local para música y audio](/es/power-local-llm/best-local-ai-music-audio-apps): selección por tarea.",
          "[Directorio de software de IA local](/es/directory): el catálogo completo."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Análisis de Vocal2Midi: de la voz cantada a MIDI con letra",
      "description": "Vocal2Midi: herramienta local gratuita que convierte canto en MIDI con letra y exporta USTX, VSQX y SVP. Instalación, límites y licencia.",
      "url": "https://www.promptquorum.com/es/power-local-llm/vocal2midi-review",
      "inLanguage": "es",
      "datePublished": "2027-01-01",
      "dateModified": "2027-01-01",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Expert",
      "audience": {
        "@type": "Audience",
        "audienceType": "Usuarios de síntesis de canto y productores que quieren convertir una toma cantada en notas editables con letra."
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Vocal2Midi"
        },
        {
          "@type": "Thing",
          "name": "Transcripción de canto"
        },
        {
          "@type": "Thing",
          "name": "MIDI"
        },
        {
          "@type": "Thing",
          "name": "Síntesis de canto"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/es/power-local-llm/vocal2midi-review"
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
          "item": "https://www.promptquorum.com/es"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/es/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Análisis de Vocal2Midi",
          "item": "https://www.promptquorum.com/es/power-local-llm/vocal2midi-review"
        }
      ]
    }
  },
  pt: {
    "designSkin": "hub",
    "heroImage": "/images/vocal2midi-review-hero-pt.webp",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://github.com/Xiantaidu/Vocal2Midi",
    "nugget": {
      "angle": "sung vocals to notes with aligned lyrics, exported for singing synthesis editors",
      "fact": "Vocal2Midi turns vocal audio into lyric-aligned MIDI, USTX and VSQX files with local models.",
      "sourceUrl": "https://github.com/Xiantaidu/Vocal2Midi",
      "readDate": "2027-01-01"
    },
    "title": "Análise do Vocal2Midi: do canto ao MIDI com a letra",
    "seoTitle": "Vocal2Midi: do canto ao MIDI com letra",
    "intro": "O Vocal2Midi é uma ferramenta gratuita para computador que transforma uma gravação de voz em notas com a letra alinhada, prontas para editores de síntese de canto. Os modelos rodam no seu próprio computador, no Windows e, com instalação manual, no macOS. A versão mais recente é a 2.0.0, de 8 de outubro de 2026, e o último commit do [repositório](https://github.com/Xiantaidu/Vocal2Midi) é de 31 de dezembro de 2026. A PromptQuorum leu o repositório em 1º de janeiro de 2027 e não executou a ferramenta.",
    "metaDescription": "Vocal2Midi: ferramenta local gratuita que converte canto em MIDI com letra e exporta USTX, VSQX e SVP. Instalação, limites e licença.",
    "twitterDescription": "O Vocal2Midi converte localmente canto em MIDI com a letra nas notas.",
    "audience": "Usuários de síntese de canto e produtores que querem transformar um take cantado em notas editáveis com letra.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do Vocal2Midi",
    "targetKeywords": [
      "vocal2midi análise",
      "vocal2midi",
      "voz para midi",
      "converter canto em midi com letra",
      "áudio para ustx",
      "transcrição de voz local"
    ],
    "current_models_mentioned": [
      "Qwen3-ASR",
      "GAME",
      "TiFA",
      "HubertFA"
    ],
    "current_hardware_mentioned": [
      "DirectML",
      "Apple Metal"
    ],
    "leadAnswerBlock": "**O Vocal2Midi transforma uma voz cantada em MIDI ou em um projeto de síntese de canto, com cada sílaba na sua nota e processamento no seu computador.** **Conte com uma instalação no estilo de desenvolvedor: pacotes Python e pastas de modelos preenchidas por você.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Vocal2Midi envia minha gravação?",
        "answer": "Nenhum envio foi encontrado. Os modelos são carregados de pastas locais, e uma busca no código do aplicativo não mostrou chamadas de rede fora dos scripts de instalação e download. A PromptQuorum leu o código, sem monitorar o tráfego de rede.",
        "bullets": [
          "Entra uma gravação de voz; saem MIDI, USTX, VSQX, SVP e outros.",
          "Letras em chinês, japonês, inglês e cantonês.",
          "Gratuito, com código-fonte Apache-2.0.",
          "Feito primeiro para Windows; no macOS é preciso compilar componentes."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o Vocal2Midi",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Vocal2Midi?",
        "anchor": "what-is-vocal2midi"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos",
        "anchor": "key-features"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Licença",
        "anchor": "licences"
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
        "label": "Veredicto",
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O Vocal2Midi é uma ferramenta para computador que transcreve uma voz cantada em notas, alinha a letra e exporta arquivos para editores de síntese de canto."
          },
          {
            "type": "plain-terms",
            "text": "Você fornece a gravação de alguém cantando e recebe uma melodia editável com as palavras já no lugar, sem mandar o áudio a um serviço web."
          }
        ],
        "items": [
          "Manutenção: último commit em 31 de dezembro de 2026 e versão 2.0.0 em 8 de outubro de 2026, portanto não há alerta de projeto parado.",
          "Resultado: uma faixa de notas com letra, exportável para MIDI e para formatos de projeto do OpenUtau, VOCALOID e Synthesizer V.",
          "Plataformas: Windows com DirectML ou CPU; macOS por um guia separado.",
          "Preço: gratuito; o repositório tem licença Apache-2.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia nos READMEs, no código e na lista de versões do repositório, lidos em 1º de janeiro de 2027. A PromptQuorum não executou o Vocal2Midi nem verificou a precisão das transcrições."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Vocal2Midi",
        "content": "**Confira as pastas de modelos, seu sistema e seu idioma antes de começar.**",
        "items": [
          "Os modelos são uma etapa à parte: o README nomeia as pastas, mas não traz links para os modelos de reconhecimento ou alinhamento. Os projetos de origem citados em [ACKNOWLEDGEMENTS.md](https://github.com/Xiantaidu/Vocal2Midi/blob/main/ACKNOWLEDGEMENTS.md), como PinyinASR, RomajiASR, kashi-g2p, GAME, TiFA e HubertFA, publicam arquivos de modelos nas versões do GitHub.",
          "As duas versões publicadas não trazem arquivos para baixar, e há um [pedido de pacote pronto](https://github.com/Xiantaidu/Vocal2Midi/issues/7) aberto desde 17 de outubro de 2026.",
          "O script de instalação do Windows baixa Python e pacotes primeiro de espelhos na China (npmmirror e o espelho PyPI de Tsinghua).",
          "Não conseguimos ler o site do projeto porque ele recusou nosso pedido, então não se descarta um pacote oferecido lá."
        ],
        "note": "Lido em 1º de janeiro de 2027."
      },
      "overview": {
        "id": "what-is-vocal2midi",
        "title": "O que é o Vocal2Midi?",
        "content": [
          "**O Vocal2Midi é uma cadeia de processamento com interface gráfica que combina reconhecimento de fala, alinhamento forçado e extração de altura e de notas.** A gravação é cortada em trechos, as palavras são reconhecidas ou comparadas com a letra que você fornece e as notas são quantizadas em uma faixa editável.",
          "O repositório pertence ao usuário do GitHub [Xiantaidu](https://github.com/Xiantaidu), cujo perfil indica Wuhan, China. Ele se apoia em projetos abertos como o GAME para as notas e o TiFA e o HubertFA para o alinhamento."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": "**O Vocal2Midi é instalado a partir do repositório de código; não é um download de duplo clique.**",
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Windows",
            "Detalhes": "Clone ou baixe o repositório, execute install.bat, adicione os modelos e depois run.bat"
          },
          {
            "Item": "macOS",
            "Detalhes": "Siga o [readme_macos.md](https://github.com/Xiantaidu/Vocal2Midi/blob/main/readme_macos.md): Python 3.10 a 3.12, compilar o llama.cpp e instalar o ffmpeg"
          },
          {
            "Item": "Site",
            "Detalhes": "[relaxation.eu.org/vocal2midi](https://relaxation.eu.org/vocal2midi)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[Repositório no GitHub](https://github.com/Xiantaidu/Vocal2Midi)"
          },
          {
            "Item": "Versões",
            "Detalhes": "[2.0.0, 8 de outubro de 2026](https://github.com/Xiantaidu/Vocal2Midi/releases)"
          }
        ],
        "note": "É preciso um terminal ou janela de script e alguma experiência com instalação."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": "**Estes recursos vêm do repositório; nenhum foi testado aqui.**",
        "items": [
          "**Letra:** reconhecimento automático com Qwen3-ASR, PinyinASR ou RomajiASR, ou comparação com a letra colada.",
          "**Alinhamento:** TiFA por padrão ou HubertFA; o cantonês só funciona com o TiFA.",
          "**Formatos de letra:** hanzi, pinyin, romaji, kana, palavras em inglês ou jyutping.",
          "**Quantização:** ajuste rítmico inteligente ou grade simples.",
          "**Exportação:** MID, USTX, VSQX, SVP, TXT, CSV, TextGrid, trechos WAV e arquivos LAB.",
          "**Em lote:** vários arquivos na interface e duas ferramentas de linha de comando."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "content": "**Um PC com Windows ou um Mac, Python 3.10 a 3.12 e espaço para vários modelos.**",
        "items": [
          "No Windows a aceleração usa DirectML e recorre à CPU quando necessário.",
          "O guia do macOS situa o modelo Qwen3-ASR em cerca de 4 GB e recomenda 8 GB ou mais de memória disponível.",
          "O PinyinASR é um reconhecedor de chinês mais leve para máquinas lentas.",
          "Segundo as notas da 2.0.0, a interface existe em chinês e inglês."
        ]
      },
      "licensing": {
        "id": "licences",
        "title": "Licença",
        "content": "**O repositório é gratuito sob a licença Apache 2.0.**",
        "items": [
          "O ffmpeg.exe incluído é um programa separado sob LGPL-2.1 ou posterior.",
          "Modelos, dicionários e componentes incluídos podem ter termos próprios; veja [ACKNOWLEDGEMENTS.md](https://github.com/Xiantaidu/Vocal2Midi/blob/main/ACKNOWLEDGEMENTS.md).",
          "Os direitos sobre a gravação e a música continuam com os titulares. Esta é uma informação geral, não um parecer jurídico."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**O processamento lê pastas de modelos locais e grava arquivos locais.** Uma busca no código do aplicativo em 1º de janeiro de 2027 não encontrou chamadas que enviem áudio ou letra.",
          "A rede é usada na instalação: para Python, pacotes e arquivos de execução. Não encontramos uma política de privacidade separada no repositório."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Isto vem da leitura do código, não do monitoramento do tráfego de rede."
          }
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
            "App": "[NeuralNote](/pt/power-local-llm/neuralnote-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / Apache-2.0 (código); modelo não comercial",
            "Principal diferença": "Transcreve mixagens completas com vários instrumentos; não anuncia alinhamento de letra"
          },
          {
            "App": "[OpenUtau](/pt/power-local-llm/openutau-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Editor para trabalhar as notas e ouvi-las cantadas; um próximo passo natural para arquivos USTX"
          },
          {
            "App": "[Ultimate Vocal Remover](/pt/power-local-llm/ultimate-vocal-remover-review)",
            "Plataformas": "Windows, macOS",
            "Preço / licença": "Grátis / MIT (código do app)",
            "Principal diferença": "Separa a voz de uma mixagem, útil antes da transcrição"
          }
        ],
        "note": "São ferramentas de tarefas próximas e não foram comparadas em testes."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Preciso ter a letra antes?",
            "a": "Não. A ferramenta pode reconhecê-la; uma letra colada serve de referência para a comparação. Sem letra nenhuma, ela exporta só as notas."
          },
          {
            "q": "Dá para usar uma música inteira com instrumentos?",
            "a": "O projeto descreve áudio de voz como entrada, por isso convém separar antes a voz do acompanhamento."
          },
          {
            "q": "Aceita letra em português ou coreano?",
            "a": "Esses idiomas não estão entre os anunciados: chinês, japonês, inglês e cantonês."
          },
          {
            "q": "Qual editor abre o resultado?",
            "a": "USTX abre no OpenUtau, VSQX no VOCALOID e SVP no Synthesizer V; o MIDI abre em quase todo programa de música."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "O Vocal2Midi serve a quem já trabalha com síntese de canto e quer transformar em casa um take cantado em notas editáveis com letra. A lista de exportações é ampla e o projeto ainda recebeu mudanças no último dia de 2026. O custo está na instalação: os modelos são colocados à mão e as versões publicadas não trazem um pacote pronto."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Repositório do Vocal2Midi](https://github.com/Xiantaidu/Vocal2Midi): README, código e ACKNOWLEDGEMENTS, lidos em 1º de janeiro de 2027.",
          "[Guia do macOS](https://github.com/Xiantaidu/Vocal2Midi/blob/main/readme_macos.md), lido em 1º de janeiro de 2027.",
          "[Lista de versões](https://github.com/Xiantaidu/Vocal2Midi/releases) e issues abertas, lidas em 1º de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do NeuralNote](/pt/power-local-llm/neuralnote-review): plugin e app de áudio para MIDI.",
          "[Análise do OpenUtau](/pt/power-local-llm/openutau-review): editor gratuito de síntese de canto.",
          "[Análise do Ultimate Vocal Remover](/pt/power-local-llm/ultimate-vocal-remover-review): separar faixas no seu computador.",
          "[Os melhores apps de IA local para música e áudio](/pt/power-local-llm/best-local-ai-music-audio-apps): escolhas por tarefa.",
          "[Diretório de software de IA local](/pt/directory): o catálogo completo."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Análise do Vocal2Midi: do canto ao MIDI com a letra",
      "description": "Vocal2Midi: ferramenta local gratuita que converte canto em MIDI com letra e exporta USTX, VSQX e SVP. Instalação, limites e licença.",
      "url": "https://www.promptquorum.com/pt/power-local-llm/vocal2midi-review",
      "inLanguage": "pt-BR",
      "datePublished": "2027-01-01",
      "dateModified": "2027-01-01",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Expert",
      "audience": {
        "@type": "Audience",
        "audienceType": "Usuários de síntese de canto e produtores que querem transformar um take cantado em notas editáveis com letra."
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Vocal2Midi"
        },
        {
          "@type": "Thing",
          "name": "Transcrição de canto"
        },
        {
          "@type": "Thing",
          "name": "MIDI"
        },
        {
          "@type": "Thing",
          "name": "Síntese de canto"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/pt/power-local-llm/vocal2midi-review"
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
          "item": "https://www.promptquorum.com/pt"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/pt/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Análise do Vocal2Midi",
          "item": "https://www.promptquorum.com/pt/power-local-llm/vocal2midi-review"
        }
      ]
    }
  },
  ja: {
    "designSkin": "hub",
    "heroImage": "/images/vocal2midi-review-hero-ja.webp",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://github.com/Xiantaidu/Vocal2Midi",
    "nugget": {
      "angle": "sung vocals to notes with aligned lyrics, exported for singing synthesis editors",
      "fact": "Vocal2Midi turns vocal audio into lyric-aligned MIDI, USTX and VSQX files with local models.",
      "sourceUrl": "https://github.com/Xiantaidu/Vocal2Midi",
      "readDate": "2027-01-01"
    },
    "title": "Vocal2Midiレビュー：歌声を歌詞付きのMIDIに",
    "seoTitle": "Vocal2Midiレビュー：歌声を歌詞付きMIDIに",
    "intro": "Vocal2Midiは、歌声の録音を歌詞が割り当てられたノートに変換する無料のデスクトップツールで、歌声合成エディタですぐ使えます。モデルは手元のパソコンで動き、Windowsのほか、手動でセットアップすればmacOSでも使えます。最新版は2026年10月8日の2.0.0で、[リポジトリ](https://github.com/Xiantaidu/Vocal2Midi)の最終コミットは2026年12月31日です。PromptQuorumは2027年1月1日にリポジトリを読みましたが、ツールは実行していません。",
    "metaDescription": "Vocal2Midiレビュー：歌声を歌詞付きMIDIに変換し、USTX、VSQX、SVPにも書き出せる無料のローカルツール。導入手順、制限、ライセンスを解説。",
    "twitterDescription": "Vocal2Midiは歌声を歌詞付きのMIDIにローカルで変換します。",
    "audience": "歌声合成を使う人や、歌ったテイクを歌詞付きの編集できるノートにしたい音楽制作者。",
    "readTime": "6分で読めます",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Vocal2Midi レビュー",
    "targetKeywords": [
      "vocal2midi レビュー",
      "vocal2midi",
      "歌声 MIDI 変換",
      "歌詞付き 耳コピ 自動",
      "USTX 変換",
      "ボーカル 採譜 ローカル"
    ],
    "current_models_mentioned": [
      "Qwen3-ASR",
      "GAME",
      "TiFA",
      "HubertFA"
    ],
    "current_hardware_mentioned": [
      "DirectML",
      "Apple Metal"
    ],
    "leadAnswerBlock": "**Vocal2Midiは歌声を、歌詞が各ノートに乗ったMIDIや歌声合成プロジェクトに変換し、処理は手元のパソコンで行います。** **開発者向けのような導入が必要で、Pythonパッケージの準備とモデルフォルダへの配置は自分で行います。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Vocal2Midiは録音をアップロードしますか？",
        "answer": "アップロードは確認されませんでした。モデルはローカルのフォルダから読み込まれ、アプリ本体のコードを検索してもセットアップ用とダウンロード用のスクリプト以外に通信処理はありませんでした。コードを読んだ結果で、通信の監視はしていません。",
        "bullets": [
          "入力は歌声の録音、出力はMIDI、USTX、VSQX、SVPなど。",
          "歌詞は中国語、日本語、英語、広東語に対応。",
          "無料で、ソースコードはApache-2.0。",
          "中心はWindowsで、macOSは複数のビルド手順が必要。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "すぐわかる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "Vocal2Midiを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Vocal2Midiとは",
        "anchor": "what-is-vocal2midi"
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
        "label": "動作要件",
        "anchor": "requirements"
      },
      {
        "label": "ライセンス",
        "anchor": "licences"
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Vocal2Midiは歌声をノートに採譜して歌詞を割り当て、歌声合成エディタ向けのファイルを書き出すデスクトップツールです。"
          },
          {
            "type": "plain-terms",
            "text": "歌っている録音を渡すと、言葉が付いた編集できるメロディが得られ、音声をWebサービスに送る必要はありません。"
          }
        ],
        "items": [
          "開発状況：最終コミットは2026年12月31日、2.0.0の公開は2026年10月8日で、更新停止の警告は不要です。",
          "出力：歌詞付きのノートを、MIDIやOpenUtau、VOCALOID、Synthesizer Vのプロジェクト形式で書き出せます。",
          "対応環境：WindowsはDirectMLまたはCPU、macOSは専用の手順書で対応。",
          "価格：無料。リポジトリはApache-2.0ライセンスです。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本レビューは2027年1月1日に読んだリポジトリのREADME、コード、リリース一覧に基づきます。PromptQuorumはVocal2Midiを実行しておらず、採譜の精度も確認していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vocal2Midiを入れる前に",
        "content": "**始める前にモデルフォルダ、使用環境、言語を確認してください。**",
        "items": [
          "モデルの用意は別の作業です。READMEにはフォルダ名はありますが、認識やアライメントのモデルへのリンクはありません。[ACKNOWLEDGEMENTS.md](https://github.com/Xiantaidu/Vocal2Midi/blob/main/ACKNOWLEDGEMENTS.md)に挙がる元プロジェクト（PinyinASR、RomajiASR、kashi-g2p、GAME、TiFA、HubertFAなど）は、GitHubのリリースでモデルファイルを公開しています。",
          "2つのリリースには配布ファイルがなく、2026年10月17日から[ビルド済みパッケージの要望](https://github.com/Xiantaidu/Vocal2Midi/issues/7)が出ています。",
          "Windowsのセットアップスクリプトは、Pythonとパッケージをまず中国のミラー（npmmirrorと清華大学のPyPIミラー）から取得します。",
          "プロジェクトのサイトはアクセスを拒否されて読めなかったため、そこでパッケージが配布されている可能性は否定できません。"
        ],
        "note": "2027年1月1日に確認。"
      },
      "overview": {
        "id": "what-is-vocal2midi",
        "title": "Vocal2Midiとは",
        "content": [
          "**Vocal2Midiは、音声認識、強制アライメント、ピッチ抽出、ノート抽出を組み合わせた、GUI付きの処理パイプラインです。** 録音を区切り、言葉を認識するか用意した歌詞と照合し、ノートをクオンタイズして編集できるトラックにします。",
          "リポジトリはGitHubユーザー[Xiantaidu](https://github.com/Xiantaidu)のもので、プロフィールには中国の武漢とあります。ノート抽出のGAME、アライメントのTiFAとHubertFAなど、公開プロジェクトを土台にしています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": "**Vocal2Midiはソースのリポジトリから導入します。ダブルクリックで入るダウンロード版ではありません。**",
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "Windows",
            "内容": "リポジトリを取得し、install.batを実行、モデルを配置してからrun.batを起動"
          },
          {
            "項目": "macOS",
            "内容": "[readme_macos.md](https://github.com/Xiantaidu/Vocal2Midi/blob/main/readme_macos.md)に従う：Python 3.10〜3.12、llama.cppのビルド、ffmpegの導入"
          },
          {
            "項目": "Webサイト",
            "内容": "[relaxation.eu.org/vocal2midi](https://relaxation.eu.org/vocal2midi)"
          },
          {
            "項目": "ソースコード",
            "内容": "[GitHubリポジトリ](https://github.com/Xiantaidu/Vocal2Midi)"
          },
          {
            "項目": "リリース",
            "内容": "[2.0.0（2026年10月8日）](https://github.com/Xiantaidu/Vocal2Midi/releases)"
          }
        ],
        "note": "ターミナルやスクリプトの操作と、ある程度の導入経験が必要です。"
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "content": "**以下の機能はリポジトリの記載に基づくもので、ここでは試していません。**",
        "items": [
          "**歌詞：** Qwen3-ASR、PinyinASR、RomajiASRによる自動認識、または貼り付けた歌詞との照合。",
          "**アライメント：** 標準はTiFA、HubertFAも選択可能。広東語はTiFAのみ。",
          "**歌詞表記：** 漢字、ピンイン、ローマ字、かな、英単語、粤拼。",
          "**クオンタイズ：** リズムに合わせた自動調整、または単純なグリッド。",
          "**書き出し：** MID、USTX、VSQX、SVP、TXT、CSV、TextGrid、分割WAV、LAB。",
          "**一括処理：** 画面で複数ファイルを扱えるほか、コマンドラインツールが2つあります。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "動作要件",
        "content": "**WindowsパソコンまたはMac、Python 3.10〜3.12、複数のモデルを置ける空き容量が必要です。**",
        "items": [
          "WindowsはDirectMLでGPUを使い、使えない場合はCPUで動きます。",
          "macOSの手順書ではQwen3-ASRモデルは約4GBで、空きメモリ8GB以上が推奨されています。",
          "低性能のパソコン向けに、軽量な中国語認識のPinyinASRがあります。",
          "2.0.0のリリースノートによると、画面の言語は中国語と英語です。"
        ]
      },
      "licensing": {
        "id": "licences",
        "title": "ライセンス",
        "content": "**リポジトリはApache License 2.0で無料です。**",
        "items": [
          "同梱のffmpeg.exeはLGPL-2.1以降の別プログラムです。",
          "モデル、辞書、取り込まれた部品には独自の条件がある場合があります。[ACKNOWLEDGEMENTS.md](https://github.com/Xiantaidu/Vocal2Midi/blob/main/ACKNOWLEDGEMENTS.md)を参照してください。",
          "録音や楽曲の権利はそれぞれの権利者にあります。これは一般的な情報であり、法的助言ではありません。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**処理はローカルのモデルフォルダを読み、ローカルのファイルに書き出します。** 2027年1月1日にアプリ本体のコードを検索した限り、音声や歌詞を送る処理はありませんでした。",
          "通信が発生するのは導入時で、Python、パッケージ、実行ファイルを取得します。リポジトリに個別のプライバシーポリシーは見つかりませんでした。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これはコードを読んだ結果であり、通信を監視したものではありません。"
          }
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
            "アプリ": "[NeuralNote](/ja/power-local-llm/neuralnote-review)",
            "対応環境": "Windows、macOS、Linux",
            "価格／ライセンス": "無料／Apache-2.0（コード）、モデルは非商用",
            "主な違い": "複数の楽器を含むミックスを採譜。歌詞の割り当ては案内されていない"
          },
          {
            "アプリ": "[OpenUtau](/ja/power-local-llm/openutau-review)",
            "対応環境": "Windows、macOS、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "ノートを編集して歌わせるエディタ。USTXを受け取る次の作業に向く"
          },
          {
            "アプリ": "[Ultimate Vocal Remover](/ja/power-local-llm/ultimate-vocal-remover-review)",
            "対応環境": "Windows、macOS",
            "価格／ライセンス": "無料／MIT（アプリのコード）",
            "主な違い": "ミックスから歌声を分離。採譜の前処理に便利"
          }
        ],
        "note": "役割の近いツールを挙げたもので、テストによる比較はしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "事前に歌詞は必要ですか？",
            "a": "いいえ。自動で認識できます。歌詞を貼り付けると照合の手がかりになります。歌詞がまったくない場合はノートだけを書き出します。"
          },
          {
            "q": "伴奏入りの曲をそのまま使えますか？",
            "a": "プロジェクトは入力を歌声の音声としているため、先にボーカルと伴奏を分けるのが妥当です。"
          },
          {
            "q": "日本語の歌詞はどう出力されますか？",
            "a": "ローマ字やかなで書き出せます。日本語向けのモーラ認識と、kashi-g2pかpyopenjtalkの読み変換を使います。韓国語は対応言語に挙がっていません。"
          },
          {
            "q": "結果はどのエディタで開けますか？",
            "a": "USTXはOpenUtau、VSQXはVOCALOID、SVPはSynthesizer Vで開けます。MIDIはほとんどの音楽ソフトで扱えます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Vocal2Midiは、歌声合成をすでに使っていて、歌ったテイクを自宅で歌詞付きの編集できるノートにしたい人に向きます。書き出し形式は幅広く、2026年の最終日にも更新されています。代わりに導入の手間があり、モデルは手で配置し、リリースに完成済みのパッケージはありません。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Vocal2Midiリポジトリ](https://github.com/Xiantaidu/Vocal2Midi)：README、コード、ACKNOWLEDGEMENTS（2027年1月1日確認）。",
          "[macOS向け手順書](https://github.com/Xiantaidu/Vocal2Midi/blob/main/readme_macos.md)（2027年1月1日確認）。",
          "[リリース一覧](https://github.com/Xiantaidu/Vocal2Midi/releases)と未解決のIssue（2027年1月1日確認）。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[NeuralNoteレビュー](/ja/power-local-llm/neuralnote-review)：音声からMIDIへのプラグイン兼アプリ。",
          "[OpenUtauレビュー](/ja/power-local-llm/openutau-review)：無料の歌声合成エディタ。",
          "[Ultimate Vocal Removerレビュー](/ja/power-local-llm/ultimate-vocal-remover-review)：手元でステム分離。",
          "[音楽・音声向けのおすすめローカルAIアプリ](/ja/power-local-llm/best-local-ai-music-audio-apps)：用途別の選び方。",
          "[ローカルAIソフトウェア一覧](/ja/directory)：全カタログ。"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Vocal2Midiレビュー：歌声を歌詞付きのMIDIに",
      "description": "Vocal2Midiレビュー：歌声を歌詞付きMIDIに変換し、USTX、VSQX、SVPにも書き出せる無料のローカルツール。導入手順、制限、ライセンスを解説。",
      "url": "https://www.promptquorum.com/ja/power-local-llm/vocal2midi-review",
      "inLanguage": "ja",
      "datePublished": "2027-01-01",
      "dateModified": "2027-01-01",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Expert",
      "audience": {
        "@type": "Audience",
        "audienceType": "歌声合成を使う人や、歌ったテイクを歌詞付きの編集できるノートにしたい音楽制作者。"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Vocal2Midi"
        },
        {
          "@type": "Thing",
          "name": "歌声の採譜"
        },
        {
          "@type": "Thing",
          "name": "MIDI"
        },
        {
          "@type": "Thing",
          "name": "歌声合成"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/ja/power-local-llm/vocal2midi-review"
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
          "item": "https://www.promptquorum.com/ja"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/ja/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Vocal2Midiレビュー",
          "item": "https://www.promptquorum.com/ja/power-local-llm/vocal2midi-review"
        }
      ]
    }
  },
  zh: {
    "designSkin": "hub",
    "heroImage": "/images/vocal2midi-review-hero-zh.webp",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://github.com/Xiantaidu/Vocal2Midi",
    "nugget": {
      "angle": "sung vocals to notes with aligned lyrics, exported for singing synthesis editors",
      "fact": "Vocal2Midi turns vocal audio into lyric-aligned MIDI, USTX and VSQX files with local models.",
      "sourceUrl": "https://github.com/Xiantaidu/Vocal2Midi",
      "readDate": "2027-01-01"
    },
    "title": "Vocal2Midi 评测：把演唱录音变成带歌词的 MIDI",
    "seoTitle": "Vocal2Midi 评测：演唱转带歌词的 MIDI",
    "intro": "Vocal2Midi 是一款免费的桌面工具，把人声录音转成对齐了歌词的音符，可直接用于歌声合成编辑器。模型在你自己的电脑上运行，支持 Windows，手动配置后也可用于 macOS。最新版本是 2026 年 10 月 8 日发布的 2.0.0，[代码仓库](https://github.com/Xiantaidu/Vocal2Midi)的最后一次提交是 2026 年 12 月 31 日。PromptQuorum 于 2027 年 1 月 1 日阅读了仓库，未运行该工具。",
    "metaDescription": "Vocal2Midi 评测：免费本地工具，把演唱转成带歌词的 MIDI，并导出 USTX、VSQX、SVP。介绍安装步骤、限制与许可证。",
    "twitterDescription": "Vocal2Midi 在本地把演唱转成音符带歌词的 MIDI。",
    "audience": "使用歌声合成的创作者，以及想把一段演唱变成可编辑的带词音符的音乐制作人。",
    "readTime": "阅读约 6 分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Vocal2Midi 评测",
    "targetKeywords": [
      "vocal2midi 评测",
      "vocal2midi",
      "人声转 midi",
      "歌声转工程文件",
      "音频转 ustx",
      "本地扒谱 带歌词"
    ],
    "current_models_mentioned": [
      "Qwen3-ASR",
      "GAME",
      "TiFA",
      "HubertFA"
    ],
    "current_hardware_mentioned": [
      "DirectML",
      "Apple Metal"
    ],
    "leadAnswerBlock": "**Vocal2Midi 把演唱转成 MIDI 或歌声合成工程，每个歌词落在对应音符上，处理在你的电脑上完成。** **安装偏开发者方式：需要自己装 Python 依赖并放置模型文件夹。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Vocal2Midi 会上传我的录音吗？",
        "answer": "没有发现上传行为。模型从本地文件夹加载，在应用代码中搜索，除安装和下载脚本外没有网络调用。以上来自阅读代码，未监测网络流量。",
        "bullets": [
          "输入人声录音，输出 MIDI、USTX、VSQX、SVP 等。",
          "歌词支持中文、日语、英语和粤语。",
          "免费，源代码为 Apache-2.0。",
          "以 Windows 为主；macOS 需要多步编译。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 Vocal2Midi 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 Vocal2Midi？",
        "anchor": "what-is-vocal2midi"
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
        "label": "运行要求",
        "anchor": "requirements"
      },
      {
        "label": "许可证",
        "anchor": "licences"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "同类与替代工具",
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Vocal2Midi 是把演唱扒成音符、对齐歌词并导出歌声合成工程文件的桌面工具。"
          },
          {
            "type": "plain-terms",
            "text": "给它一段演唱录音，就能得到一条已经带好词、可以修改的旋律，无需把音频发给网络服务。"
          }
        ],
        "items": [
          "维护情况：最后提交于 2026 年 12 月 31 日，2.0.0 发布于 2026 年 10 月 8 日，无需停更提示。",
          "成果：带歌词的音符轨，可导出 MIDI 以及 OpenUtau、VOCALOID、Synthesizer V 的工程格式。",
          "平台：Windows（DirectML 或 CPU）；macOS 按单独的指南配置。",
          "价格：免费；仓库采用 Apache-2.0 许可证。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测依据 2027 年 1 月 1 日阅读的仓库 README、代码和版本列表。PromptQuorum 未运行 Vocal2Midi，也未核查其扒谱准确度。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Vocal2Midi 之前",
        "content": "**开始之前请先确认模型文件夹、系统环境和语言。**",
        "items": [
          "模型需要另行准备：README 只列出文件夹，没有给出识别和对齐模型的链接。[ACKNOWLEDGEMENTS.md](https://github.com/Xiantaidu/Vocal2Midi/blob/main/ACKNOWLEDGEMENTS.md) 中列出的上游项目（如 PinyinASR、RomajiASR、kashi-g2p、GAME、TiFA 和 HubertFA）在各自的 GitHub 发布页提供模型文件。",
          "两个发布版本都没有可下载的文件，2026 年 10 月 17 日起有一条[请求发布预构建包](https://github.com/Xiantaidu/Vocal2Midi/issues/7)的议题。",
          "Windows 安装脚本优先从国内镜像（npmmirror 和清华 PyPI 镜像）下载 Python 与依赖。",
          "项目网站拒绝了我们的访问请求，未能阅读，因此不排除那里提供整合包。"
        ],
        "note": "阅读日期：2027 年 1 月 1 日。"
      },
      "overview": {
        "id": "what-is-vocal2midi",
        "title": "什么是 Vocal2Midi？",
        "content": [
          "**Vocal2Midi 是带图形界面的处理流水线，结合了语音识别、强制对齐、音高提取和音符提取。** 录音先被切片，歌词自动识别或与你提供的歌词匹配，音符经量化后成为可编辑的音轨。",
          "仓库属于 GitHub 用户 [Xiantaidu](https://github.com/Xiantaidu)，其个人资料标注为中国武汉。项目基于多个开源项目，例如用于音符提取的 GAME 和用于对齐的 TiFA、HubertFA。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": "**Vocal2Midi 从源码仓库安装，并不是双击即装的下载包。**",
        "columns": [
          "项目",
          "内容"
        ],
        "rows": [
          {
            "项目": "Windows",
            "内容": "克隆或下载仓库，运行 install.bat，放入模型，再运行 run.bat"
          },
          {
            "项目": "macOS",
            "内容": "按 [readme_macos.md](https://github.com/Xiantaidu/Vocal2Midi/blob/main/readme_macos.md) 操作：Python 3.10 至 3.12，编译 llama.cpp，安装 ffmpeg"
          },
          {
            "项目": "网站",
            "内容": "[relaxation.eu.org/vocal2midi](https://relaxation.eu.org/vocal2midi)"
          },
          {
            "项目": "源代码",
            "内容": "[GitHub 仓库](https://github.com/Xiantaidu/Vocal2Midi)"
          },
          {
            "项目": "版本",
            "内容": "[2.0.0，2026 年 10 月 8 日](https://github.com/Xiantaidu/Vocal2Midi/releases)"
          }
        ],
        "note": "需要使用终端或脚本窗口，并有一定的安装经验。"
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": "**以下功能来自仓库说明，本站均未测试。**",
        "items": [
          "**歌词：** 用 Qwen3-ASR、PinyinASR 或 RomajiASR 自动识别，或与粘贴的参考歌词匹配。",
          "**对齐：** 默认 TiFA，也可选 HubertFA；粤语只能用 TiFA。",
          "**歌词格式：** 汉字、拼音、罗马音、假名、英文单词或粤拼。",
          "**量化：** 智能节奏对齐或简单网格。",
          "**导出：** MID、USTX、VSQX、SVP、TXT、CSV、TextGrid、切片 WAV 和 LAB。",
          "**批量处理：** 界面支持多个文件，另有两个命令行工具。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "运行要求",
        "content": "**需要 Windows 电脑或 Mac、Python 3.10 至 3.12，以及存放多个模型的空间。**",
        "items": [
          "Windows 使用 DirectML 做显卡加速，不可用时退回 CPU。",
          "macOS 指南称 Qwen3-ASR 模型约 4 GB，建议可用内存 8 GB 以上。",
          "性能较低的电脑可改用更轻量的中文识别 PinyinASR。",
          "据 2.0.0 发布说明，界面支持中文和英文。"
        ]
      },
      "licensing": {
        "id": "licences",
        "title": "许可证",
        "content": "**仓库按 Apache License 2.0 免费提供。**",
        "items": [
          "附带的 ffmpeg.exe 是独立程序，采用 LGPL-2.1 或更高版本。",
          "模型、词典和内置组件可能有各自的条款，见 [ACKNOWLEDGEMENTS.md](https://github.com/Xiantaidu/Vocal2Midi/blob/main/ACKNOWLEDGEMENTS.md)。",
          "录音和歌曲的权利仍归权利人所有。以上为一般信息，不构成法律意见。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**处理流程读取本地模型文件夹，写出本地文件。** 2027 年 1 月 1 日在应用代码中搜索，未发现发送音频或歌词的调用。",
          "联网发生在安装阶段：下载 Python、依赖包和运行时文件。仓库中未找到单独的隐私政策。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上来自阅读代码，而非监测网络流量。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类与替代工具",
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[NeuralNote](/zh/power-local-llm/neuralnote-review)",
            "平台": "Windows、macOS、Linux",
            "价格／许可证": "免费／Apache-2.0（代码）；模型禁止商用",
            "主要区别": "可扒多乐器的完整混音；未说明支持歌词对齐"
          },
          {
            "应用": "[OpenUtau](/zh/power-local-llm/openutau-review)",
            "平台": "Windows、macOS、Linux",
            "价格／许可证": "免费／MIT",
            "主要区别": "编辑音符并试听演唱的编辑器，适合接手 USTX 文件"
          },
          {
            "应用": "[Ultimate Vocal Remover](/zh/power-local-llm/ultimate-vocal-remover-review)",
            "平台": "Windows、macOS",
            "价格／许可证": "免费／MIT（应用代码）",
            "主要区别": "从混音中分离人声，适合扒谱前处理"
          }
        ],
        "note": "这些工具用途相近，本站未做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "需要事先准备歌词吗？",
            "a": "不需要。工具可以自动识别；粘贴参考歌词可用于匹配。完全没有歌词时只导出音符。"
          },
          {
            "q": "能直接用带伴奏的整首歌吗？",
            "a": "项目说明的输入是人声音频，因此建议先把人声与伴奏分离。"
          },
          {
            "q": "支持韩语或德语歌词吗？",
            "a": "它们不在列出的语言中：中文、日语、英语和粤语。"
          },
          {
            "q": "结果用什么编辑器打开？",
            "a": "USTX 用 OpenUtau，VSQX 用 VOCALOID，SVP 用 Synthesizer V；MIDI 可在大多数音乐软件中打开。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Vocal2Midi 适合已经在用歌声合成、想在自己电脑上把演唱变成可编辑带词音符的人。导出格式很多，项目在 2026 年最后一天仍有更新。代价是安装：模型需手动放置，发布版本里没有现成的整合包。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Vocal2Midi 仓库](https://github.com/Xiantaidu/Vocal2Midi)：README、代码与 ACKNOWLEDGEMENTS，2027 年 1 月 1 日阅读。",
          "[macOS 指南](https://github.com/Xiantaidu/Vocal2Midi/blob/main/readme_macos.md)，2027 年 1 月 1 日阅读。",
          "[版本列表](https://github.com/Xiantaidu/Vocal2Midi/releases)与未关闭的议题，2027 年 1 月 1 日阅读。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[NeuralNote 评测](/zh/power-local-llm/neuralnote-review)：音频转 MIDI 的插件和应用。",
          "[OpenUtau 评测](/zh/power-local-llm/openutau-review)：免费的歌声合成编辑器。",
          "[Ultimate Vocal Remover 评测](/zh/power-local-llm/ultimate-vocal-remover-review)：在本机分离音轨。",
          "[最佳本地 AI 音乐与音频应用](/zh/power-local-llm/best-local-ai-music-audio-apps)：按用途挑选。",
          "[本地 AI 软件目录](/zh/directory)：完整目录。"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Vocal2Midi 评测：把演唱录音变成带歌词的 MIDI",
      "description": "Vocal2Midi 评测：免费本地工具，把演唱转成带歌词的 MIDI，并导出 USTX、VSQX、SVP。介绍安装步骤、限制与许可证。",
      "url": "https://www.promptquorum.com/zh/power-local-llm/vocal2midi-review",
      "inLanguage": "zh",
      "datePublished": "2027-01-01",
      "dateModified": "2027-01-01",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Expert",
      "audience": {
        "@type": "Audience",
        "audienceType": "使用歌声合成的创作者，以及想把一段演唱变成可编辑的带词音符的音乐制作人。"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Vocal2Midi"
        },
        {
          "@type": "Thing",
          "name": "演唱扒谱"
        },
        {
          "@type": "Thing",
          "name": "MIDI"
        },
        {
          "@type": "Thing",
          "name": "歌声合成"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/zh/power-local-llm/vocal2midi-review"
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
          "item": "https://www.promptquorum.com/zh"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/zh/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Vocal2Midi 评测",
          "item": "https://www.promptquorum.com/zh/power-local-llm/vocal2midi-review"
        }
      ]
    }
  },
  ar: {
    "designSkin": "hub",
    "heroImage": "/images/vocal2midi-review-hero-ar.webp",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://github.com/Xiantaidu/Vocal2Midi",
    "nugget": {
      "angle": "sung vocals to notes with aligned lyrics, exported for singing synthesis editors",
      "fact": "Vocal2Midi turns vocal audio into lyric-aligned MIDI, USTX and VSQX files with local models.",
      "sourceUrl": "https://github.com/Xiantaidu/Vocal2Midi",
      "readDate": "2027-01-01"
    },
    "title": "مراجعة Vocal2Midi: حوّل الغناء المسجَّل إلى MIDI مع الكلمات",
    "seoTitle": "مراجعة Vocal2Midi: من الغناء إلى MIDI بالكلمات",
    "intro": "‏Vocal2Midi أداة مكتبية مجانية تحوّل تسجيل الصوت الغنائي إلى نغمات رُتّبت عليها الكلمات، جاهزة لمحرّرات الغناء الاصطناعي. تعمل نماذجها على حاسوبك، على Windows، وعلى macOS بإعداد يدوي. أحدث إصدار هو 2.0.0 بتاريخ 8 أكتوبر 2026، وآخر تعديل في [المستودع](https://github.com/Xiantaidu/Vocal2Midi) بتاريخ 31 ديسمبر 2026. قرأت PromptQuorum المستودع في 1 يناير 2027 ولم تشغّل الأداة.",
    "metaDescription": "مراجعة Vocal2Midi: أداة محلية مجانية تحوّل الغناء إلى MIDI مع الكلمات وتصدّر USTX وVSQX وSVP. خطوات الإعداد والحدود والترخيص.",
    "twitterDescription": "تحوّل Vocal2Midi الغناء محليًا إلى MIDI مع الكلمات على النغمات.",
    "audience": "مستخدمو الغناء الاصطناعي ومنتجو الموسيقى الذين يريدون تحويل أداء غنائي إلى نغمات قابلة للتعديل مع الكلمات.",
    "readTime": "قراءة في 6 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Vocal2Midi",
    "targetKeywords": [
      "مراجعة vocal2midi",
      "vocal2midi",
      "تحويل الغناء إلى midi",
      "استخراج النوتة مع الكلمات",
      "تحويل الصوت إلى ustx",
      "تفريغ الغناء محليا"
    ],
    "current_models_mentioned": [
      "Qwen3-ASR",
      "GAME",
      "TiFA",
      "HubertFA"
    ],
    "current_hardware_mentioned": [
      "DirectML",
      "Apple Metal"
    ],
    "leadAnswerBlock": "**تحوّل Vocal2Midi الصوت الغنائي إلى MIDI أو مشروع غناء اصطناعي تقع فيه كل كلمة على نغمتها، والمعالجة على حاسوبك.** **توقّع إعدادًا أقرب إلى إعداد المطوّرين: تثبيت حزم Python وملء مجلدات النماذج بنفسك.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل ترفع Vocal2Midi تسجيلي؟",
        "answer": "لم يُعثر على أي رفع. تُحمَّل النماذج من مجلدات محلية، ولم يُظهر البحث في شيفرة التطبيق أي اتصال بالشبكة خارج نصوص الإعداد والتنزيل. قرأنا الشيفرة ولم نراقب حركة الشبكة.",
        "bullets": [
          "المدخل تسجيل صوتي، والمخرج MIDI وUSTX وVSQX وSVP وغيرها.",
          "كلمات بالصينية واليابانية والإنجليزية والكانتونية.",
          "مجانية وشيفرتها برخصة Apache-2.0.",
          "موجّهة أولًا إلى Windows، وتحتاج على macOS إلى خطوات بناء."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت Vocal2Midi",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هي Vocal2Midi؟",
        "anchor": "what-is-vocal2midi"
      },
      {
        "label": "الحصول عليها",
        "anchor": "get-it"
      },
      {
        "label": "الميزات",
        "anchor": "key-features"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "الترخيص",
        "anchor": "licences"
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "‏Vocal2Midi أداة مكتبية تنقل الغناء إلى نغمات وتطابق الكلمات معها وتصدّر ملفات لمحرّرات الغناء الاصطناعي."
          },
          {
            "type": "plain-terms",
            "text": "تعطيها تسجيلًا لشخص يغني فتحصل على لحن قابل للتعديل مع الكلمات، دون إرسال الصوت إلى خدمة على الإنترنت."
          }
        ],
        "items": [
          "الصيانة: آخر تعديل في 31 ديسمبر 2026 والإصدار 2.0.0 في 8 أكتوبر 2026، فلا حاجة إلى تحذير بتوقف المشروع.",
          "الناتج: مسار نغمات مع الكلمات يُصدَّر إلى MIDI وصيغ مشاريع OpenUtau وVOCALOID وSynthesizer V.",
          "المنصات: Windows عبر DirectML أو المعالج، وmacOS بدليل منفصل.",
          "السعر: مجانية، والمستودع برخصة Apache-2.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى ملفات README والشيفرة وقائمة الإصدارات في المستودع، وقُرئت في 1 يناير 2027. لم تشغّل PromptQuorum الأداة ولم تتحقق من دقة تفريغها."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Vocal2Midi",
        "content": "**تحقّق من مجلدات النماذج ونظامك ولغتك قبل البدء.**",
        "items": [
          "النماذج خطوة منفصلة: يذكر README المجلدات دون روابط لنماذج التعرف أو المطابقة. وتنشر المشاريع الأصلية المذكورة في [ACKNOWLEDGEMENTS.md](https://github.com/Xiantaidu/Vocal2Midi/blob/main/ACKNOWLEDGEMENTS.md)، مثل PinyinASR وRomajiASR وkashi-g2p وGAME وTiFA وHubertFA، ملفات النماذج في إصداراتها على GitHub.",
          "لا يحتوي الإصداران المنشوران على ملفات للتنزيل، وهناك [طلب مفتوح لحزمة جاهزة](https://github.com/Xiantaidu/Vocal2Midi/issues/7) منذ 17 أكتوبر 2026.",
          "ينزّل نص الإعداد على Windows لغة Python والحزم أولًا من خوادم مرآة في الصين (npmmirror ومرآة PyPI لجامعة تسينغهوا).",
          "تعذّرت علينا قراءة موقع المشروع لأنه رفض طلبنا، فلا نستبعد وجود حزمة جاهزة هناك."
        ],
        "note": "قُرئ في 1 يناير 2027."
      },
      "overview": {
        "id": "what-is-vocal2midi",
        "title": "ما هي Vocal2Midi؟",
        "content": [
          "**‏Vocal2Midi سلسلة معالجة بواجهة رسومية تجمع التعرف على الكلام والمطابقة الزمنية واستخراج طبقة الصوت والنغمات.** يُقسَّم التسجيل إلى مقاطع، وتُتعرَّف الكلمات أو تُطابَق مع كلمات تقدّمها، ثم تُضبط النغمات إيقاعيًا في مسار قابل للتعديل.",
          "يعود المستودع إلى مستخدم GitHub‏ [Xiantaidu](https://github.com/Xiantaidu) الذي يذكر ملفه مدينة ووهان في الصين. ويعتمد على مشاريع مفتوحة مثل GAME لاستخراج النغمات وTiFA وHubertFA للمطابقة."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول عليها",
        "content": "**تُثبَّت Vocal2Midi من مستودع الشيفرة، وليست تنزيلًا بنقرة مزدوجة.**",
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "Windows",
            "التفاصيل": "استنسخ المستودع أو نزّله، وشغّل install.bat، وأضف النماذج، ثم run.bat"
          },
          {
            "البند": "macOS",
            "التفاصيل": "اتبع [readme_macos.md](https://github.com/Xiantaidu/Vocal2Midi/blob/main/readme_macos.md): ‏Python من 3.10 إلى 3.12، وبناء llama.cpp، وتثبيت ffmpeg"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[relaxation.eu.org/vocal2midi](https://relaxation.eu.org/vocal2midi)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[مستودع GitHub](https://github.com/Xiantaidu/Vocal2Midi)"
          },
          {
            "البند": "الإصدارات",
            "التفاصيل": "[2.0.0 في 8 أكتوبر 2026](https://github.com/Xiantaidu/Vocal2Midi/releases)"
          }
        ],
        "note": "تحتاج إلى طرفية أو نافذة أوامر وبعض الخبرة في الإعداد."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": "**هذه الميزات مأخوذة من المستودع، ولم يُختبر أي منها هنا.**",
        "items": [
          "**الكلمات:** تعرّف تلقائي بـQwen3-ASR أو PinyinASR أو RomajiASR، أو مطابقة مع كلمات تلصقها.",
          "**المطابقة:** TiFA افتراضيًا أو HubertFA، والكانتونية مع TiFA فقط.",
          "**صيغ الكلمات:** المقاطع الصينية أو بينيين أو روماجي أو كانا أو كلمات إنجليزية أو Jyutping.",
          "**الضبط الإيقاعي:** محاذاة ذكية للإيقاع أو شبكة بسيطة.",
          "**التصدير:** MID وUSTX وVSQX وSVP وTXT وCSV وTextGrid ومقاطع WAV وملفات LAB.",
          "**دفعات:** عدة ملفات في الواجهة وأداتان لسطر الأوامر."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "المتطلبات",
        "content": "**حاسوب Windows أو Mac، ولغة Python من 3.10 إلى 3.12، ومساحة لعدة نماذج.**",
        "items": [
          "يستخدم Windows تقنية DirectML لتسريع المعالج الرسومي ويعود إلى المعالج المركزي عند تعذرها.",
          "يقدّر دليل macOS حجم نموذج Qwen3-ASR بنحو 4 غيغابايت ويوصي بذاكرة متاحة 8 غيغابايت أو أكثر.",
          "يوفّر PinyinASR تعرّفًا صينيًا أخف للأجهزة البطيئة.",
          "الواجهة بالصينية والإنجليزية وفق ملاحظات الإصدار 2.0.0."
        ]
      },
      "licensing": {
        "id": "licences",
        "title": "الترخيص",
        "content": "**المستودع مجاني برخصة Apache 2.0.**",
        "items": [
          "ملف ffmpeg.exe المرفق برنامج مستقل برخصة LGPL-2.1 أو أحدث.",
          "قد تكون للنماذج والقواميس والمكونات المضمنة شروطها الخاصة، انظر [ACKNOWLEDGEMENTS.md](https://github.com/Xiantaidu/Vocal2Midi/blob/main/ACKNOWLEDGEMENTS.md).",
          "تبقى حقوق التسجيل والأغنية لأصحابها. هذه معلومات عامة وليست استشارة قانونية."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تقرأ المعالجة مجلدات نماذج محلية وتكتب ملفات محلية.** ولم يجد البحث في شيفرة التطبيق في 1 يناير 2027 أي استدعاء يرسل الصوت أو الكلمات.",
          "تُستخدم الشبكة أثناء الإعداد: لتنزيل Python والحزم وملفات التشغيل. ولم نجد في المستودع سياسة خصوصية منفصلة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذا ناتج عن قراءة الشيفرة لا عن مراقبة حركة الشبكة."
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
            "التطبيق": "[NeuralNote](/ar/power-local-llm/neuralnote-review)",
            "المنصات": "Windows وmacOS وLinux",
            "السعر / الترخيص": "مجاني / Apache-2.0 (الشيفرة)، والنموذج غير تجاري",
            "الفرق الأساسي": "يفرّغ مزيجًا كاملًا بعدة آلات، ولا يعلن مطابقة الكلمات"
          },
          {
            "التطبيق": "[OpenUtau](/ar/power-local-llm/openutau-review)",
            "المنصات": "Windows وmacOS وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "محرّر للعمل على النغمات وسماعها مغنّاة، وخطوة تالية طبيعية لملفات USTX"
          },
          {
            "التطبيق": "[Ultimate Vocal Remover](/ar/power-local-llm/ultimate-vocal-remover-review)",
            "المنصات": "Windows وmacOS",
            "السعر / الترخيص": "مجاني / MIT (شيفرة التطبيق)",
            "الفرق الأساسي": "يفصل الصوت عن المزيج، ويفيد قبل التفريغ"
          }
        ],
        "note": "هذه أدوات متقاربة المهام ولم تُقارن بالاختبار."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل أحتاج إلى الكلمات مسبقًا؟",
            "a": "لا. يمكن للأداة التعرف عليها، ولصق كلمات مرجعية يمنحها نصًا للمطابقة. ومن دون أي كلمات تصدّر النغمات فقط."
          },
          {
            "q": "هل تصلح أغنية كاملة مع الآلات؟",
            "a": "يصف المشروع مدخله بأنه صوت غنائي، لذا يُستحسن فصل الصوت عن الموسيقى أولًا."
          },
          {
            "q": "هل تدعم الكلمات العربية؟",
            "a": "العربية ليست ضمن اللغات المذكورة: الصينية واليابانية والإنجليزية والكانتونية."
          },
          {
            "q": "أي محرّر يفتح الناتج؟",
            "a": "يفتح OpenUtau ملفات USTX، وVOCALOID ملفات VSQX، وSynthesizer V ملفات SVP، ويفتح MIDI في معظم برامج الموسيقى."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "تناسب Vocal2Midi من يعمل بالغناء الاصطناعي ويريد تحويل أداء غنائي إلى نغمات قابلة للتعديل مع الكلمات على جهازه. قائمة التصدير واسعة، وقد عُدّل المشروع في آخر يوم من 2026. والثمن هو الإعداد: توضع النماذج يدويًا ولا تتضمن الإصدارات حزمة جاهزة."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[مستودع Vocal2Midi](https://github.com/Xiantaidu/Vocal2Midi): ‏README والشيفرة وACKNOWLEDGEMENTS، قُرئت في 1 يناير 2027.",
          "[دليل macOS](https://github.com/Xiantaidu/Vocal2Midi/blob/main/readme_macos.md)، قُرئ في 1 يناير 2027.",
          "[قائمة الإصدارات](https://github.com/Xiantaidu/Vocal2Midi/releases) والمسائل المفتوحة، قُرئت في 1 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة NeuralNote](/ar/power-local-llm/neuralnote-review): إضافة وتطبيق لتحويل الصوت إلى MIDI.",
          "[مراجعة OpenUtau](/ar/power-local-llm/openutau-review): محرّر مجاني للغناء الاصطناعي.",
          "[مراجعة Ultimate Vocal Remover](/ar/power-local-llm/ultimate-vocal-remover-review): فصل المسارات على حاسوبك.",
          "[أفضل تطبيقات الذكاء الاصطناعي المحلي للموسيقى والصوت](/ar/power-local-llm/best-local-ai-music-audio-apps): اختيارات حسب المهمة.",
          "[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "مراجعة Vocal2Midi: حوّل الغناء المسجَّل إلى MIDI مع الكلمات",
      "description": "مراجعة Vocal2Midi: أداة محلية مجانية تحوّل الغناء إلى MIDI مع الكلمات وتصدّر USTX وVSQX وSVP. خطوات الإعداد والحدود والترخيص.",
      "url": "https://www.promptquorum.com/ar/power-local-llm/vocal2midi-review",
      "inLanguage": "ar",
      "datePublished": "2027-01-01",
      "dateModified": "2027-01-01",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Expert",
      "audience": {
        "@type": "Audience",
        "audienceType": "مستخدمو الغناء الاصطناعي ومنتجو الموسيقى الذين يريدون تحويل أداء غنائي إلى نغمات قابلة للتعديل مع الكلمات."
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Vocal2Midi"
        },
        {
          "@type": "Thing",
          "name": "تفريغ الغناء"
        },
        {
          "@type": "Thing",
          "name": "MIDI"
        },
        {
          "@type": "Thing",
          "name": "الغناء الاصطناعي"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/ar/power-local-llm/vocal2midi-review"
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
          "item": "https://www.promptquorum.com/ar"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/ar/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "مراجعة Vocal2Midi",
          "item": "https://www.promptquorum.com/ar/power-local-llm/vocal2midi-review"
        }
      ]
    }
  },
  ko: {
    "designSkin": "hub",
    "heroImage": "/images/vocal2midi-review-hero-ko.webp",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://github.com/Xiantaidu/Vocal2Midi",
    "nugget": {
      "angle": "sung vocals to notes with aligned lyrics, exported for singing synthesis editors",
      "fact": "Vocal2Midi turns vocal audio into lyric-aligned MIDI, USTX and VSQX files with local models.",
      "sourceUrl": "https://github.com/Xiantaidu/Vocal2Midi",
      "readDate": "2027-01-01"
    },
    "title": "Vocal2Midi 리뷰: 노래 녹음을 가사가 붙은 MIDI로",
    "seoTitle": "Vocal2Midi 리뷰: 노래를 가사 포함 MIDI로",
    "intro": "Vocal2Midi는 보컬 녹음을 가사가 정렬된 음표로 바꾸는 무료 데스크톱 도구로, 결과를 가창 합성 편집기에서 바로 쓸 수 있습니다. 모델은 내 컴퓨터에서 실행되며 Windows를 지원하고, 수동으로 설정하면 macOS에서도 쓸 수 있습니다. 최신 버전은 2026년 10월 8일의 2.0.0이고, [저장소](https://github.com/Xiantaidu/Vocal2Midi)의 마지막 커밋은 2026년 12월 31일입니다. PromptQuorum은 2027년 1월 1일에 저장소를 읽었으며 도구를 실행하지는 않았습니다.",
    "metaDescription": "Vocal2Midi 리뷰: 노래를 가사가 붙은 MIDI로 바꾸고 USTX, VSQX, SVP로 내보내는 무료 로컬 도구. 설치 과정, 제한, 라이선스를 정리했습니다.",
    "twitterDescription": "Vocal2Midi는 노래를 로컬에서 가사가 붙은 MIDI로 바꿉니다.",
    "audience": "가창 합성 사용자와, 부른 테이크를 가사가 있는 편집 가능한 음표로 바꾸려는 음악 제작자.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Vocal2Midi 리뷰",
    "targetKeywords": [
      "vocal2midi 리뷰",
      "vocal2midi",
      "노래 midi 변환",
      "보컬 채보 가사",
      "오디오 ustx 변환",
      "로컬 보컬 채보"
    ],
    "current_models_mentioned": [
      "Qwen3-ASR",
      "GAME",
      "TiFA",
      "HubertFA"
    ],
    "current_hardware_mentioned": [
      "DirectML",
      "Apple Metal"
    ],
    "leadAnswerBlock": "**Vocal2Midi는 노래를 가사가 각 음표에 놓인 MIDI나 가창 합성 프로젝트로 바꾸며, 처리는 내 컴퓨터에서 합니다.** **개발자 방식의 설치를 예상해야 합니다. Python 패키지를 설치하고 모델 폴더를 직접 채워야 합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Vocal2Midi는 내 녹음을 업로드하나요?",
        "answer": "업로드는 확인되지 않았습니다. 모델은 로컬 폴더에서 불러오며, 앱 코드를 검색한 결과 설치·다운로드 스크립트 외에는 네트워크 호출이 없었습니다. 코드를 읽은 것이며 네트워크 트래픽은 관찰하지 않았습니다.",
        "bullets": [
          "입력은 보컬 녹음, 출력은 MIDI, USTX, VSQX, SVP 등입니다.",
          "가사는 중국어, 일본어, 영어, 광둥어를 지원합니다.",
          "무료이며 소스 코드는 Apache-2.0입니다.",
          "Windows 중심이며 macOS는 여러 빌드 단계가 필요합니다."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Vocal2Midi 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Vocal2Midi란?",
        "anchor": "what-is-vocal2midi"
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
        "label": "요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "라이선스",
        "anchor": "licences"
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Vocal2Midi는 노래를 음표로 채보하고 가사를 맞춘 뒤 가창 합성 편집기용 파일로 내보내는 데스크톱 도구입니다."
          },
          {
            "type": "plain-terms",
            "text": "누군가 부른 녹음을 넣으면 가사가 붙은 편집 가능한 멜로디가 나오며, 오디오를 웹 서비스로 보낼 필요가 없습니다."
          }
        ],
        "items": [
          "유지보수: 마지막 커밋은 2026년 12월 31일, 2.0.0 출시는 2026년 10월 8일이어서 중단 경고는 해당하지 않습니다.",
          "결과물: 가사가 있는 음표 트랙을 MIDI와 OpenUtau, VOCALOID, Synthesizer V 프로젝트 형식으로 내보냅니다.",
          "플랫폼: Windows는 DirectML 또는 CPU, macOS는 별도 안내서를 따릅니다.",
          "가격: 무료이며 저장소는 Apache-2.0 라이선스입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 2027년 1월 1일에 읽은 저장소의 README, 코드, 릴리스 목록을 바탕으로 합니다. PromptQuorum은 Vocal2Midi를 실행하지 않았고 채보 정확도도 확인하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vocal2Midi 설치 전에",
        "content": "**시작하기 전에 모델 폴더, 시스템, 언어를 확인하세요.**",
        "items": [
          "모델 준비는 별도 단계입니다. README에는 폴더 이름만 있고 인식·정렬 모델 링크는 없습니다. [ACKNOWLEDGEMENTS.md](https://github.com/Xiantaidu/Vocal2Midi/blob/main/ACKNOWLEDGEMENTS.md)에 나오는 원본 프로젝트(PinyinASR, RomajiASR, kashi-g2p, GAME, TiFA, HubertFA 등)는 GitHub 릴리스에 모델 파일을 공개합니다.",
          "두 릴리스에는 내려받을 파일이 없으며, 2026년 10월 17일부터 [미리 빌드한 패키지 요청](https://github.com/Xiantaidu/Vocal2Midi/issues/7)이 열려 있습니다.",
          "Windows 설치 스크립트는 Python과 패키지를 먼저 중국 미러(npmmirror와 칭화대 PyPI 미러)에서 받습니다.",
          "프로젝트 웹사이트는 우리 요청을 거부해 읽지 못했으므로, 그곳에 패키지가 있을 가능성은 배제할 수 없습니다."
        ],
        "note": "2027년 1월 1일 확인."
      },
      "overview": {
        "id": "what-is-vocal2midi",
        "title": "Vocal2Midi란?",
        "content": [
          "**Vocal2Midi는 음성 인식, 강제 정렬, 음높이 추출, 음표 추출을 결합한 그래픽 인터페이스 처리 파이프라인입니다.** 녹음을 조각으로 나누고, 가사를 인식하거나 제공한 가사와 맞춘 뒤, 음표를 퀀타이즈해 편집 가능한 트랙으로 만듭니다.",
          "저장소는 GitHub 사용자 [Xiantaidu](https://github.com/Xiantaidu)의 것이며 프로필에는 중국 우한이 적혀 있습니다. 음표 추출에 GAME, 정렬에 TiFA와 HubertFA 같은 공개 프로젝트를 사용합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": "**Vocal2Midi는 소스 저장소에서 설치하며, 더블클릭으로 설치하는 다운로드 파일은 아닙니다.**",
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "Windows",
            "내용": "저장소를 복제하거나 내려받아 install.bat을 실행하고, 모델을 넣은 뒤 run.bat 실행"
          },
          {
            "항목": "macOS",
            "내용": "[readme_macos.md](https://github.com/Xiantaidu/Vocal2Midi/blob/main/readme_macos.md) 안내: Python 3.10~3.12, llama.cpp 빌드, ffmpeg 설치"
          },
          {
            "항목": "웹사이트",
            "내용": "[relaxation.eu.org/vocal2midi](https://relaxation.eu.org/vocal2midi)"
          },
          {
            "항목": "소스 코드",
            "내용": "[GitHub 저장소](https://github.com/Xiantaidu/Vocal2Midi)"
          },
          {
            "항목": "릴리스",
            "내용": "[2.0.0, 2026년 10월 8일](https://github.com/Xiantaidu/Vocal2Midi/releases)"
          }
        ],
        "note": "터미널이나 스크립트 창, 그리고 어느 정도의 설치 경험이 필요합니다."
      },
      "features": {
        "id": "key-features",
        "title": "기능",
        "content": "**아래 기능은 저장소의 설명이며 여기서 시험한 것은 없습니다.**",
        "items": [
          "**가사:** Qwen3-ASR, PinyinASR, RomajiASR 자동 인식 또는 붙여넣은 가사와 대조.",
          "**정렬:** 기본은 TiFA, HubertFA 선택 가능. 광둥어는 TiFA만 지원.",
          "**가사 형식:** 한자, 병음, 로마자, 가나, 영어 단어, 월병(Jyutping).",
          "**퀀타이즈:** 리듬에 맞춘 지능형 정렬 또는 단순 격자.",
          "**내보내기:** MID, USTX, VSQX, SVP, TXT, CSV, TextGrid, 분할 WAV, LAB.",
          "**일괄 처리:** 화면에서 여러 파일 처리, 명령줄 도구 두 개."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "요구 사항",
        "content": "**Windows PC나 Mac, Python 3.10~3.12, 여러 모델을 둘 저장 공간이 필요합니다.**",
        "items": [
          "Windows는 DirectML로 GPU를 가속하고, 불가능하면 CPU를 사용합니다.",
          "macOS 안내서는 Qwen3-ASR 모델을 약 4GB로 적고 사용 가능한 메모리 8GB 이상을 권장합니다.",
          "성능이 낮은 PC를 위해 더 가벼운 중국어 인식기 PinyinASR이 있습니다.",
          "2.0.0 릴리스 노트에 따르면 인터페이스는 중국어와 영어입니다."
        ]
      },
      "licensing": {
        "id": "licences",
        "title": "라이선스",
        "content": "**저장소는 Apache License 2.0으로 무료입니다.**",
        "items": [
          "함께 들어 있는 ffmpeg.exe는 LGPL-2.1 이상의 별도 프로그램입니다.",
          "모델, 사전, 포함된 구성 요소에는 각자의 조건이 있을 수 있습니다. [ACKNOWLEDGEMENTS.md](https://github.com/Xiantaidu/Vocal2Midi/blob/main/ACKNOWLEDGEMENTS.md)를 참고하세요.",
          "녹음과 노래의 권리는 각 권리자에게 있습니다. 일반 정보이며 법률 자문이 아닙니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**처리 과정은 로컬 모델 폴더를 읽고 로컬 파일을 씁니다.** 2027년 1월 1일 앱 코드를 검색했을 때 오디오나 가사를 보내는 호출은 없었습니다.",
          "네트워크는 설치 때 Python, 패키지, 런타임 파일을 받는 데 쓰입니다. 저장소에서 별도의 개인정보 처리방침은 찾지 못했습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "코드를 읽어 확인한 내용이며 네트워크 트래픽을 관찰한 것은 아닙니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[NeuralNote](/ko/power-local-llm/neuralnote-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0(코드), 모델은 비상업용",
            "주요 차이": "여러 악기가 섞인 믹스를 채보하며 가사 정렬은 안내되지 않음"
          },
          {
            "앱": "[OpenUtau](/ko/power-local-llm/openutau-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "음표를 편집하고 노래로 들어 보는 편집기로, USTX 파일의 다음 단계"
          },
          {
            "앱": "[Ultimate Vocal Remover](/ko/power-local-llm/ultimate-vocal-remover-review)",
            "플랫폼": "Windows, macOS",
            "가격 / 라이선스": "무료 / MIT(앱 코드)",
            "주요 차이": "믹스에서 보컬을 분리하며 채보 전에 유용"
          }
        ],
        "note": "역할이 비슷한 도구를 소개한 것이며 시험 비교는 하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "가사를 미리 준비해야 하나요?",
            "a": "아니요. 도구가 직접 인식할 수 있고, 참고 가사를 붙여넣으면 대조에 씁니다. 가사가 전혀 없으면 음표만 내보냅니다."
          },
          {
            "q": "반주가 있는 전체 곡도 되나요?",
            "a": "프로젝트는 입력을 보컬 오디오로 설명하므로, 먼저 목소리와 반주를 분리하는 편이 좋습니다."
          },
          {
            "q": "한국어 가사도 지원하나요?",
            "a": "한국어는 안내된 언어에 없습니다. 안내된 언어는 중국어, 일본어, 영어, 광둥어입니다."
          },
          {
            "q": "결과는 어떤 편집기로 여나요?",
            "a": "USTX는 OpenUtau, VSQX는 VOCALOID, SVP는 Synthesizer V에서 열고, MIDI는 대부분의 음악 소프트웨어에서 열립니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Vocal2Midi는 이미 가창 합성을 쓰면서, 부른 테이크를 집에서 가사가 있는 편집 가능한 음표로 만들고 싶은 사람에게 맞습니다. 내보내기 형식이 다양하고 2026년 마지막 날에도 수정되었습니다. 대신 설치가 필요합니다. 모델은 직접 넣어야 하며 릴리스에는 완성된 패키지가 없습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Vocal2Midi 저장소](https://github.com/Xiantaidu/Vocal2Midi): README, 코드, ACKNOWLEDGEMENTS, 2027년 1월 1일 확인.",
          "[macOS 안내서](https://github.com/Xiantaidu/Vocal2Midi/blob/main/readme_macos.md), 2027년 1월 1일 확인.",
          "[릴리스 목록](https://github.com/Xiantaidu/Vocal2Midi/releases)과 열린 이슈, 2027년 1월 1일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[NeuralNote 리뷰](/ko/power-local-llm/neuralnote-review): 오디오를 MIDI로 바꾸는 플러그인 겸 앱.",
          "[OpenUtau 리뷰](/ko/power-local-llm/openutau-review): 무료 가창 합성 편집기.",
          "[Ultimate Vocal Remover 리뷰](/ko/power-local-llm/ultimate-vocal-remover-review): 내 컴퓨터에서 스템 분리.",
          "[음악·오디오용 최고의 로컬 AI 앱](/ko/power-local-llm/best-local-ai-music-audio-apps): 용도별 추천.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 전체 목록."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Vocal2Midi 리뷰: 노래 녹음을 가사가 붙은 MIDI로",
      "description": "Vocal2Midi 리뷰: 노래를 가사가 붙은 MIDI로 바꾸고 USTX, VSQX, SVP로 내보내는 무료 로컬 도구. 설치 과정, 제한, 라이선스를 정리했습니다.",
      "url": "https://www.promptquorum.com/ko/power-local-llm/vocal2midi-review",
      "inLanguage": "ko",
      "datePublished": "2027-01-01",
      "dateModified": "2027-01-01",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Expert",
      "audience": {
        "@type": "Audience",
        "audienceType": "가창 합성 사용자와, 부른 테이크를 가사가 있는 편집 가능한 음표로 바꾸려는 음악 제작자."
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Vocal2Midi"
        },
        {
          "@type": "Thing",
          "name": "가창 채보"
        },
        {
          "@type": "Thing",
          "name": "MIDI"
        },
        {
          "@type": "Thing",
          "name": "가창 합성"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/ko/power-local-llm/vocal2midi-review"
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
          "item": "https://www.promptquorum.com/ko"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/ko/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Vocal2Midi 리뷰",
          "item": "https://www.promptquorum.com/ko/power-local-llm/vocal2midi-review"
        }
      ]
    }
  },
}
