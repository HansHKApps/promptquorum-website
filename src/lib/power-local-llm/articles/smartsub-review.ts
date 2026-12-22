// SmartSub Review: free open-source desktop app for subtitles, translation and AI dubbing
// Slug: smartsub-review
// Facts read 2026-12-22 from github.com/buxuku/SmartSub (README Chinese and English, LICENSE, GitHub API, release v3.13.0), smartsub.linxiaodong.com (home, download, code-signing-policy incl. privacy policy). Not hands-on tested, no network capture.
// Stale-project warning is OFF (release v3.13.0 on 2026-12-10).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/smartsub-review-hero-en.webp",
    "title": "SmartSub Review: Subtitles, Translation and Dubbing",
    "seoTitle": "SmartSub Review: Free Subtitle and AI Dubbing App",
    "intro": "SmartSub (妙幕) is a free, open-source desktop app that turns video into subtitles, translations and dubbed audio. This review covers its engines, downloads, what runs locally, privacy and alternatives.",
    "metaDescription": "SmartSub is a free MIT-licensed desktop app for subtitles, translation and AI dubbing with local Whisper-family transcription. Engines and privacy.",
    "twitterDescription": "SmartSub review: free open-source subtitle, translation and dubbing app with local transcription. Sources checked, not hands-on tested.",
    "audience": "People who make or translate subtitles and want a free desktop pipeline, and who accept that some steps call online services by default.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "smartsub review",
    "targetKeywords": [
      "smartsub review",
      "smartsub subtitle generator",
      "whisper subtitle app",
      "ai dubbing desktop app",
      "video translation subtitles open source"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SmartSub is a free, open-source desktop app that chains transcription, subtitle translation, proofreading, AI dubbing and subtitle burn-in.** It runs on Windows, macOS and Linux. Transcription can run on your machine, while translation and dubbing can use local or online services. This review rests on the repository, release and website, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does SmartSub run locally?",
        "answer": "Partly. According to the project, its local transcription engines and local dubbing voices work offline after the models are downloaded. Translation, the AI assistant and some voices call online services unless you pick Ollama.",
        "bullets": [
          "MIT licence, free, no account needed for the local steps.",
          "Installers for Windows, macOS (Apple Silicon and Intel) and Linux.",
          "Built-in free translation uses online endpoints."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get SmartSub",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-smartsub"
      },
      {
        "label": "Engines and AI",
        "anchor": "engines-and-ai"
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
            "text": "SmartSub is a subtitle workbench that also dubs video."
          },
          {
            "type": "plain-terms",
            "text": "You drop in a video or paste a link, get a transcript, translate it into subtitles, fix the text, optionally dub it with a synthetic voice and burn the subtitles in."
          }
        ],
        "items": [
          "Eight transcription engine families, with whisper.cpp built in, are switchable per task.",
          "About 20 translation services are listed; Ollama is the local option.",
          "Local dubbing voices include Kokoro, VITS and ZipVoice voice cloning.",
          "The app ships a CLI and 111 MCP tools for scripts and AI agents.",
          "The maker is an individual GitHub user; the site names no company or country."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get SmartSub",
        "content": [
          "**Download the installer for your system from the official site or GitHub Releases.** A Homebrew cask is also offered for macOS."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[smartsub.linxiaodong.com](https://smartsub.linxiaodong.com)"
          },
          {
            "Item": "Download page",
            "Link": "[Download SmartSub](https://smartsub.linxiaodong.com/download)"
          },
          {
            "Item": "Releases",
            "Link": "[SmartSub releases](https://github.com/buxuku/SmartSub/releases)"
          },
          {
            "Item": "Source code",
            "Link": "[buxuku/SmartSub on GitHub](https://github.com/buxuku/SmartSub)"
          },
          {
            "Item": "Documentation",
            "Link": "[User documentation](https://smartsub.linxiaodong.com/intro/introduction)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Privacy policy](https://smartsub.linxiaodong.com/code-signing-policy#privacy-policy)"
          }
        ],
        "note": "Files: SmartSub_Windows_3.13.0_x64.exe, SmartSub_Mac_3.13.0_arm64.dmg and _x64.dmg, SmartSub_Linux_3.13.0_amd64.deb and _x86_64.AppImage. The Intel Mac build is CPU only. The project says Windows installers are code-signed from the first release after its certificate was issued; earlier ones are unsigned."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "SmartSub"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "SmartSub": "3.13.0 (released 10 December 2026)"
          },
          {
            "Attribute": "Last updated",
            "SmartSub": "10 December 2026"
          },
          {
            "Attribute": "Licence",
            "SmartSub": "MIT"
          },
          {
            "Attribute": "Platform",
            "SmartSub": "Windows 10/11 x64, macOS (Apple Silicon and Intel), Linux x64"
          },
          {
            "Attribute": "AI",
            "SmartSub": "Local transcription and dubbing engines; translation and assistant use online or local providers"
          },
          {
            "Attribute": "Price",
            "SmartSub": "Free; cloud providers you add bill you directly"
          },
          {
            "Attribute": "Maker",
            "SmartSub": "Individual developer (GitHub user buxuku); the site and policy name no company or country"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-smartsub",
        "title": "What SmartSub Does",
        "content": [
          "**SmartSub covers the whole subtitle workflow in one desktop window.** The project lists these steps: download an online video, transcribe, translate, proofread, dub and export, each usable alone or chained into a batch.",
          "It also bundles an AI assistant drawer for editing subtitles in plain language, and a headless `smartsub` command line. The README says this CLI and its 111 MCP tools let Cursor, Claude Code and similar agents run the pipeline.",
          "Speech recognition can use GPU acceleration: NVIDIA CUDA, AMD and Intel Vulkan, and Apple Core ML and Metal, with packs downloaded inside the app. The Intel Mac build runs on the CPU only."
        ]
      },
      "details": {
        "id": "engines-and-ai",
        "title": "Engines and AI: What Runs Where",
        "content": [
          "**The heavy steps can run locally; the text services depend on what you choose.** The table summarises what the README and download page say."
        ],
        "columns": [
          "Step",
          "What the project says"
        ],
        "rows": [
          {
            "Step": "Transcription",
            "What the project says": "whisper.cpp built in; faster-whisper, FunASR, Qwen3-ASR, FireRedASR, NVIDIA Parakeet or your own Whisper CLI; nine cloud providers optional"
          },
          {
            "Step": "Translation",
            "What the project says": "About 20 services: free built-in sources, Ollama, DeepSeek, Gemini and others"
          },
          {
            "Step": "Dubbing",
            "What the project says": "Local Kokoro and VITS voices, ZipVoice cloning; Edge TTS, Volcano Engine, ElevenLabs online"
          },
          {
            "Step": "AI assistant",
            "What the project says": "DeepSeek, Qwen, Gemini, SiliconFlow or any OpenAI-compatible endpoint"
          },
          {
            "Step": "Automation",
            "What the project says": "`smartsub` CLI and 111 MCP tools; headless background process"
          },
          {
            "Step": "Burn-in",
            "What the project says": "Bundled ffmpeg, hard or soft subtitles"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**The project says it collects no usage data, but several features send your text or audio to services you choose.** PromptQuorum did not inspect the traffic."
        ],
        "items": [
          "The privacy policy says SmartSub collects and uploads no usage data and has no analytics SDK. At start-up it contacts GitHub to check for updates, which can be switched off, plus a daily check for the faster-whisper runtime when that is installed.",
          "The README describes the built-in free translation as using free Youdao, Bing and Google endpoints with automatic fallback. Subtitle text translated that way is sent to those services; choose Ollama to keep it on the machine.",
          "Cloud transcription uploads audio to the endpoint you configure, and the project advises against sensitive content. Edge TTS is described as a reverse-engineered trial tier with no availability guarantee.",
          "The AI assistant needs an LLM provider you configure. The README says audio and video files are not uploaded in chat; only local file paths go to the local tools.",
          "Neither the site nor the policy names a company, address or country, and the Windows signing is provided by SignPath Foundation."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SmartSub vs. Alternatives",
        "content": [
          "These subtitle and dubbing tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "SmartSub",
            "Pick it when": "You want one desktop app for transcription, translation and dubbing",
            "Price": "Free, MIT"
          },
          {
            "Tool": "[pyVideoTrans](/power-local-llm/pyvideotrans-review)",
            "Pick it when": "You want a video-translation pipeline with many engine channels",
            "Price": "Free, GPL-3.0"
          },
          {
            "Tool": "[VideoLingo](/power-local-llm/videolingo-review)",
            "Pick it when": "You want a browser interface and a local HTTP API",
            "Price": "Free, Apache-2.0"
          },
          {
            "Tool": "[Subtitle Edit](/power-local-llm/subtitle-edit-review)",
            "Pick it when": "You mainly want a subtitle editor with Whisper-based recognition",
            "Price": "Free, MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is SmartSub free?",
            "a": "Yes. The code is MIT-licensed and the site says no API key or account is needed for the local steps. Cloud services you add are billed by their providers."
          },
          {
            "q": "Can the whole pipeline run offline?",
            "a": "According to the project, transcription, local dubbing and ffmpeg burn-in can run offline after the models are downloaded. The free built-in translation needs the internet; Ollama is the local option."
          },
          {
            "q": "Does it work on an Intel Mac?",
            "a": "Yes, with the x64 DMG, but the download page says it runs on the CPU only."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "SmartSub suits people who want a free desktop tool for the full subtitle and dubbing workflow and are comfortable choosing which steps stay local.",
          "The reservations: default translation uses online endpoints, the assistant needs an LLM provider, and no company or country is named. It was not hands-on tested."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub README](https://github.com/buxuku/SmartSub) — features, engines, privacy and signing notes.",
          "[Releases](https://github.com/buxuku/SmartSub/releases/tag/v3.13.0) — version 3.13.0 and installers.",
          "[SmartSub website](https://smartsub.linxiaodong.com) — overview.",
          "[Download page](https://smartsub.linxiaodong.com/download) — platforms and GPU notes.",
          "[Privacy policy](https://smartsub.linxiaodong.com/code-signing-policy#privacy-policy) — data handling."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[pyVideoTrans Review](/power-local-llm/pyvideotrans-review) — a similar video translation pipeline.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/smartsub-review-hero-de.webp",
    "title": "SmartSub im Test: Untertitel, Übersetzung und Vertonung",
    "seoTitle": "SmartSub im Test: Gratis-App für Untertitel, Vertonung",
    "intro": "SmartSub (妙幕) ist eine kostenlose Open-Source-Desktop-App, die Videos in Untertitel, Übersetzungen und vertonte Audiospuren verwandelt. Der Test behandelt Engines, Downloads, lokale Verarbeitung, Datenschutz und Alternativen.",
    "metaDescription": "SmartSub ist eine kostenlose Desktop-App (MIT) für Untertitel, Übersetzung und KI-Vertonung mit lokaler Whisper-Transkription. Engines, Datenschutz.",
    "twitterDescription": "SmartSub im Test: kostenlose Open-Source-App für Untertitel, Übersetzung und Vertonung mit lokaler Transkription. Quellen geprüft, nicht selbst getestet.",
    "audience": "Menschen, die Untertitel erstellen oder übersetzen und eine kostenlose Desktop-Pipeline suchen, und die akzeptieren, dass einzelne Schritte standardmäßig Online-Dienste nutzen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "smartsub review",
    "targetKeywords": [
      "smartsub test",
      "smartsub untertitel generator",
      "whisper untertitel app",
      "ki vertonung desktop app",
      "video übersetzung untertitel open source"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SmartSub ist eine kostenlose Open-Source-Desktop-App, die Transkription, Untertitelübersetzung, Korrektur, KI-Vertonung und das Einbrennen von Untertiteln verkettet.** Sie läuft unter Windows, macOS und Linux. Die Transkription kann auf Ihrem Rechner laufen, Übersetzung und Vertonung nutzen lokale oder Online-Dienste. Der Test stützt sich auf Repository, Releases und Website, nicht auf eigene Tests.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft SmartSub lokal?",
        "answer": "Teilweise. Laut Projekt arbeiten die lokalen Transkriptions-Engines und lokalen Vertonungsstimmen nach dem Modell-Download offline. Übersetzung, der KI-Assistent und manche Stimmen nutzen Online-Dienste, sofern Sie nicht Ollama wählen.",
        "bullets": [
          "MIT-Lizenz, kostenlos, für die lokalen Schritte ist kein Konto nötig.",
          "Installer für Windows, macOS (Apple Silicon und Intel) und Linux.",
          "Die eingebaute kostenlose Übersetzung nutzt Online-Endpunkte."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "SmartSub holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-smartsub"
      },
      {
        "label": "Engines und KI",
        "anchor": "engines-and-ai"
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
            "text": "SmartSub ist eine Untertitel-Werkbank, die Videos auch vertont."
          },
          {
            "type": "plain-terms",
            "text": "Sie ziehen ein Video hinein oder fügen einen Link ein, erhalten ein Transkript, übersetzen es zu Untertiteln, korrigieren den Text, vertonen optional mit einer synthetischen Stimme und brennen die Untertitel ein."
          }
        ],
        "items": [
          "Acht Transkriptions-Engine-Familien, darunter das eingebaute whisper.cpp, sind pro Aufgabe wählbar.",
          "Rund 20 Übersetzungsdienste sind aufgeführt; Ollama ist die lokale Option.",
          "Lokale Stimmen sind unter anderem Kokoro, VITS und ZipVoice mit Stimmklonen.",
          "Die App bringt eine Kommandozeile und 111 MCP-Werkzeuge für Skripte und KI-Agenten mit.",
          "Hinter dem Projekt steht ein einzelner GitHub-Nutzer; die Website nennt weder Firma noch Land."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "SmartSub herunterladen",
        "content": [
          "**Laden Sie den Installer für Ihr System von der offiziellen Website oder von GitHub Releases herunter.** Für macOS gibt es außerdem ein Homebrew-Cask."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[smartsub.linxiaodong.com](https://smartsub.linxiaodong.com)"
          },
          {
            "Angebot": "Download-Seite",
            "Link": "[SmartSub herunterladen](https://smartsub.linxiaodong.com/download)"
          },
          {
            "Angebot": "Releases",
            "Link": "[SmartSub-Releases](https://github.com/buxuku/SmartSub/releases)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[buxuku/SmartSub auf GitHub](https://github.com/buxuku/SmartSub)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Benutzerdokumentation](https://smartsub.linxiaodong.com/intro/introduction)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung](https://smartsub.linxiaodong.com/code-signing-policy#privacy-policy)"
          }
        ],
        "note": "Dateien: SmartSub_Windows_3.13.0_x64.exe, SmartSub_Mac_3.13.0_arm64.dmg und _x64.dmg, SmartSub_Linux_3.13.0_amd64.deb und _x86_64.AppImage. Der Intel-Mac-Build läuft nur auf der CPU. Laut Projekt sind Windows-Installer ab dem ersten Release nach Ausstellung des Zertifikats signiert; frühere sind unsigniert."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "SmartSub"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "SmartSub": "3.13.0 (veröffentlicht am 10. Dezember 2026)"
          },
          {
            "Merkmal": "Letztes Update",
            "SmartSub": "10. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "SmartSub": "MIT"
          },
          {
            "Merkmal": "Plattform",
            "SmartSub": "Windows 10/11 x64, macOS (Apple Silicon und Intel), Linux x64"
          },
          {
            "Merkmal": "KI",
            "SmartSub": "Lokale Transkriptions- und Vertonungs-Engines; Übersetzung und Assistent nutzen Online- oder lokale Anbieter"
          },
          {
            "Merkmal": "Preis",
            "SmartSub": "Kostenlos; Cloud-Anbieter, die Sie hinzufügen, rechnen direkt mit Ihnen ab"
          },
          {
            "Merkmal": "Hersteller",
            "SmartSub": "Einzelner Entwickler (GitHub-Nutzer buxuku); Website und Datenschutzerklärung nennen weder Firma noch Land"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-smartsub",
        "title": "Was SmartSub leistet",
        "content": [
          "**SmartSub deckt den gesamten Untertitel-Workflow in einem Desktop-Fenster ab.** Das Projekt nennt diese Schritte: Online-Video herunterladen, transkribieren, übersetzen, korrigieren, vertonen und exportieren, jeweils einzeln oder als Stapel verkettet.",
          "Dazu kommen eine Assistenten-Leiste, mit der sich Untertitel in normaler Sprache bearbeiten lassen, und eine Kommandozeile `smartsub` ohne Oberfläche. Laut README können Cursor, Claude Code und ähnliche Agenten die Pipeline über dieses CLI und die 111 MCP-Werkzeuge steuern.",
          "Die Spracherkennung kann GPU-Beschleunigung nutzen: NVIDIA CUDA, AMD und Intel über Vulkan sowie Apple Core ML und Metal; die Pakete werden in der App geladen. Der Intel-Mac-Build läuft nur auf der CPU."
        ]
      },
      "details": {
        "id": "engines-and-ai",
        "title": "Engines und KI: Was läuft wo",
        "content": [
          "**Die rechenintensiven Schritte können lokal laufen; bei den Textdiensten hängt es von Ihrer Auswahl ab.** Die Tabelle fasst zusammen, was README und Download-Seite sagen."
        ],
        "columns": [
          "Schritt",
          "Angabe des Projekts"
        ],
        "rows": [
          {
            "Schritt": "Transkription",
            "Angabe des Projekts": "whisper.cpp eingebaut; faster-whisper, FunASR, Qwen3-ASR, FireRedASR, NVIDIA Parakeet oder ein eigenes Whisper-CLI; neun Cloud-Anbieter optional"
          },
          {
            "Schritt": "Übersetzung",
            "Angabe des Projekts": "Rund 20 Dienste: kostenlose eingebaute Quellen, Ollama, DeepSeek, Gemini und weitere"
          },
          {
            "Schritt": "Vertonung",
            "Angabe des Projekts": "Lokale Stimmen Kokoro und VITS, ZipVoice-Klonen; Edge TTS, Volcano Engine, ElevenLabs online"
          },
          {
            "Schritt": "KI-Assistent",
            "Angabe des Projekts": "DeepSeek, Qwen, Gemini, SiliconFlow oder jeder OpenAI-kompatible Endpunkt"
          },
          {
            "Schritt": "Automatisierung",
            "Angabe des Projekts": "CLI `smartsub` und 111 MCP-Werkzeuge; Hintergrundprozess ohne Oberfläche"
          },
          {
            "Schritt": "Einbrennen",
            "Angabe des Projekts": "Mitgeliefertes ffmpeg, feste oder weiche Untertitel"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Das Projekt sagt, es erhebe keine Nutzungsdaten, aber mehrere Funktionen senden Ihren Text oder Ihr Audio an Dienste, die Sie wählen.** PromptQuorum hat den Datenverkehr nicht geprüft."
        ],
        "items": [
          "Die Datenschutzerklärung besagt, SmartSub erhebe und übertrage keine Nutzungsdaten und enthalte kein Analyse-SDK. Beim Start wird GitHub für die Update-Prüfung kontaktiert, die sich abschalten lässt, dazu täglich für die faster-whisper-Laufzeit, falls diese installiert ist.",
          "Die README beschreibt die eingebaute kostenlose Übersetzung als Nutzung kostenloser Youdao-, Bing- und Google-Endpunkte mit automatischem Fallback. So übersetzter Untertiteltext wird an diese Dienste gesendet; wählen Sie Ollama, damit er auf dem Rechner bleibt.",
          "Cloud-Transkription lädt Audio zum konfigurierten Endpunkt hoch; das Projekt rät bei sensiblen Inhalten ab. Edge TTS wird als per Reverse Engineering genutzte Testschiene ohne Verfügbarkeitsgarantie beschrieben.",
          "Der KI-Assistent braucht einen von Ihnen eingerichteten LLM-Anbieter. Laut README werden Audio- und Videodateien im Chat nicht hochgeladen; nur lokale Dateipfade gehen an die lokalen Werkzeuge.",
          "Weder Website noch Datenschutzerklärung nennen Firma, Adresse oder Land; die Windows-Signatur stellt die SignPath Foundation bereit."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SmartSub im Vergleich",
        "content": [
          "Diese Werkzeuge für Untertitel und Vertonung stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Werkzeug",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "SmartSub",
            "Wählen, wenn": "Sie eine Desktop-App für Transkription, Übersetzung und Vertonung wollen",
            "Preis": "Kostenlos, MIT"
          },
          {
            "Werkzeug": "[pyVideoTrans](/de/power-local-llm/pyvideotrans-review)",
            "Wählen, wenn": "Sie eine Videoübersetzungs-Pipeline mit vielen Engine-Kanälen wollen",
            "Preis": "Kostenlos, GPL-3.0"
          },
          {
            "Werkzeug": "[VideoLingo](/de/power-local-llm/videolingo-review)",
            "Wählen, wenn": "Sie eine Browser-Oberfläche und eine lokale HTTP-API wollen",
            "Preis": "Kostenlos, Apache-2.0"
          },
          {
            "Werkzeug": "[Subtitle Edit](/de/power-local-llm/subtitle-edit-review)",
            "Wählen, wenn": "Sie vor allem einen Untertitel-Editor mit Whisper-Erkennung wollen",
            "Preis": "Kostenlos, MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist SmartSub kostenlos?",
            "a": "Ja. Der Code steht unter MIT-Lizenz, und laut Website sind für die lokalen Schritte weder API-Schlüssel noch Konto nötig. Cloud-Dienste, die Sie ergänzen, rechnen ihre Anbieter ab."
          },
          {
            "q": "Kann die ganze Pipeline offline laufen?",
            "a": "Laut Projekt können Transkription, lokale Vertonung und das Einbrennen mit ffmpeg nach dem Modell-Download offline laufen. Die kostenlose eingebaute Übersetzung braucht das Internet; Ollama ist die lokale Option."
          },
          {
            "q": "Läuft es auf einem Intel-Mac?",
            "a": "Ja, mit dem x64-DMG, aber laut Download-Seite nur auf der CPU."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "SmartSub eignet sich für alle, die ein kostenloses Desktop-Werkzeug für den gesamten Untertitel- und Vertonungs-Workflow suchen und selbst entscheiden, welche Schritte lokal bleiben.",
          "Die Vorbehalte: Die Standardübersetzung nutzt Online-Endpunkte, der Assistent braucht einen LLM-Anbieter, und weder Firma noch Land werden genannt. Nicht selbst getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub-README](https://github.com/buxuku/SmartSub) — Funktionen, Engines, Datenschutz- und Signaturhinweise.",
          "[Releases](https://github.com/buxuku/SmartSub/releases/tag/v3.13.0) — Version 3.13.0 und Installer.",
          "[SmartSub-Website](https://smartsub.linxiaodong.com) — Überblick.",
          "[Download-Seite](https://smartsub.linxiaodong.com/download) — Plattformen und GPU-Hinweise.",
          "[Datenschutzerklärung](https://smartsub.linxiaodong.com/code-signing-policy#privacy-policy) — Umgang mit Daten."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[pyVideoTrans im Test](/de/power-local-llm/pyvideotrans-review) — eine ähnliche Videoübersetzungs-Pipeline.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/smartsub-review-hero-es.webp",
    "title": "SmartSub: reseña de subtítulos, traducción y doblaje",
    "seoTitle": "Reseña de SmartSub: app gratis de subtítulos y doblaje",
    "intro": "SmartSub (妙幕) es una aplicación de escritorio gratuita y de código abierto que convierte un vídeo en subtítulos, traducciones y audio doblado. La reseña cubre motores, descargas, qué se ejecuta en local, privacidad y alternativas.",
    "metaDescription": "SmartSub es una app de escritorio gratis (MIT) para subtítulos, traducción y doblaje con IA, con transcripción local tipo Whisper. Motores y privacidad.",
    "twitterDescription": "Reseña de SmartSub: app gratuita y de código abierto de subtítulos, traducción y doblaje con transcripción local. Fuentes revisadas, sin pruebas propias.",
    "audience": "Personas que crean o traducen subtítulos y buscan un flujo de escritorio gratuito, y aceptan que algunos pasos usan servicios en línea por defecto.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "smartsub review",
    "targetKeywords": [
      "reseña smartsub",
      "generador de subtítulos smartsub",
      "app de subtítulos whisper",
      "doblaje con ia escritorio",
      "traducir vídeo subtítulos código abierto"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SmartSub es una aplicación de escritorio gratuita y de código abierto que encadena transcripción, traducción de subtítulos, revisión, doblaje con IA e incrustación de subtítulos.** Funciona en Windows, macOS y Linux. La transcripción puede ejecutarse en tu equipo, mientras que la traducción y el doblaje usan servicios locales o en línea. Esta reseña se basa en el repositorio, las versiones y el sitio web, no en pruebas propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿SmartSub funciona en local?",
        "answer": "En parte. Según el proyecto, sus motores de transcripción locales y las voces de doblaje locales funcionan sin conexión tras descargar los modelos. La traducción, el asistente de IA y algunas voces usan servicios en línea, salvo que elijas Ollama.",
        "bullets": [
          "Licencia MIT, gratis, sin cuenta para los pasos locales.",
          "Instaladores para Windows, macOS (Apple Silicon e Intel) y Linux.",
          "La traducción gratuita integrada usa puntos de acceso en línea."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtener SmartSub",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-smartsub"
      },
      {
        "label": "Motores e IA",
        "anchor": "engines-and-ai"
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
            "text": "SmartSub es un banco de trabajo de subtítulos que además dobla vídeos."
          },
          {
            "type": "plain-terms",
            "text": "Arrastras un vídeo o pegas un enlace, obtienes una transcripción, la traduces a subtítulos, corriges el texto, opcionalmente doblas con una voz sintética e incrustas los subtítulos."
          }
        ],
        "items": [
          "Ocho familias de motores de transcripción, con whisper.cpp integrado, se pueden cambiar por tarea.",
          "Se listan unos 20 servicios de traducción; Ollama es la opción local.",
          "Las voces locales incluyen Kokoro, VITS y clonación de voz con ZipVoice.",
          "La app incluye una CLI y 111 herramientas MCP para scripts y agentes de IA.",
          "Detrás del proyecto hay un usuario individual de GitHub; el sitio no nombra empresa ni país."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener SmartSub",
        "content": [
          "**Descarga el instalador para tu sistema desde el sitio oficial o desde GitHub Releases.** Para macOS también hay un cask de Homebrew."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[smartsub.linxiaodong.com](https://smartsub.linxiaodong.com)"
          },
          {
            "Elemento": "Página de descarga",
            "Enlace": "[Descargar SmartSub](https://smartsub.linxiaodong.com/download)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[Versiones de SmartSub](https://github.com/buxuku/SmartSub/releases)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[buxuku/SmartSub en GitHub](https://github.com/buxuku/SmartSub)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación de usuario](https://smartsub.linxiaodong.com/intro/introduction)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad](https://smartsub.linxiaodong.com/code-signing-policy#privacy-policy)"
          }
        ],
        "note": "Archivos: SmartSub_Windows_3.13.0_x64.exe, SmartSub_Mac_3.13.0_arm64.dmg y _x64.dmg, SmartSub_Linux_3.13.0_amd64.deb y _x86_64.AppImage. La versión para Mac Intel usa solo la CPU. Según el proyecto, los instaladores de Windows están firmados desde la primera versión posterior a la emisión de su certificado; los anteriores no."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "SmartSub"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "SmartSub": "3.13.0 (publicada el 10 de diciembre de 2026)"
          },
          {
            "Atributo": "Última actualización",
            "SmartSub": "10 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "SmartSub": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "SmartSub": "Windows 10/11 x64, macOS (Apple Silicon e Intel), Linux x64"
          },
          {
            "Atributo": "IA",
            "SmartSub": "Motores locales de transcripción y doblaje; traducción y asistente usan proveedores en línea o locales"
          },
          {
            "Atributo": "Precio",
            "SmartSub": "Gratis; los proveedores en la nube que añadas te cobran directamente"
          },
          {
            "Atributo": "Autor",
            "SmartSub": "Desarrollador individual (usuario de GitHub buxuku); el sitio y la política no nombran empresa ni país"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-smartsub",
        "title": "Qué hace SmartSub",
        "content": [
          "**SmartSub cubre todo el flujo de trabajo de subtítulos en una sola ventana de escritorio.** El proyecto enumera estos pasos: descargar un vídeo en línea, transcribir, traducir, revisar, doblar y exportar, cada uno por separado o encadenados por lotes.",
          "También incluye un panel de asistente para editar subtítulos con lenguaje natural y una línea de comandos `smartsub` sin interfaz. Según el README, esa CLI y sus 111 herramientas MCP permiten que Cursor, Claude Code y agentes similares ejecuten el flujo.",
          "El reconocimiento de voz puede usar aceleración por GPU: NVIDIA CUDA, AMD e Intel con Vulkan, y Apple Core ML y Metal, con paquetes descargados dentro de la app. La versión para Mac Intel usa solo la CPU."
        ]
      },
      "details": {
        "id": "engines-and-ai",
        "title": "Motores e IA: qué se ejecuta dónde",
        "content": [
          "**Los pasos pesados pueden ejecutarse en local; los servicios de texto dependen de lo que elijas.** La tabla resume lo que dicen el README y la página de descarga."
        ],
        "columns": [
          "Paso",
          "Lo que dice el proyecto"
        ],
        "rows": [
          {
            "Paso": "Transcripción",
            "Lo que dice el proyecto": "whisper.cpp integrado; faster-whisper, FunASR, Qwen3-ASR, FireRedASR, NVIDIA Parakeet o tu propia CLI de Whisper; nueve proveedores en la nube opcionales"
          },
          {
            "Paso": "Traducción",
            "Lo que dice el proyecto": "Unos 20 servicios: fuentes gratuitas integradas, Ollama, DeepSeek, Gemini y otros"
          },
          {
            "Paso": "Doblaje",
            "Lo que dice el proyecto": "Voces locales Kokoro y VITS, clonación con ZipVoice; Edge TTS, Volcano Engine y ElevenLabs en línea"
          },
          {
            "Paso": "Asistente de IA",
            "Lo que dice el proyecto": "DeepSeek, Qwen, Gemini, SiliconFlow o cualquier punto de acceso compatible con OpenAI"
          },
          {
            "Paso": "Automatización",
            "Lo que dice el proyecto": "CLI `smartsub` y 111 herramientas MCP; proceso en segundo plano sin interfaz"
          },
          {
            "Paso": "Incrustación",
            "Lo que dice el proyecto": "ffmpeg incluido, subtítulos fijos o suaves"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**El proyecto dice que no recopila datos de uso, pero varias funciones envían tu texto o tu audio a servicios que tú eliges.** PromptQuorum no inspeccionó el tráfico."
        ],
        "items": [
          "La política de privacidad dice que SmartSub no recopila ni sube datos de uso y no incluye SDK de analítica. Al iniciar contacta con GitHub para buscar actualizaciones, algo que se puede desactivar, y a diario para el entorno de faster-whisper si está instalado.",
          "El README describe la traducción gratuita integrada como el uso de puntos de acceso gratuitos de Youdao, Bing y Google con respaldo automático. El texto traducido así se envía a esos servicios; elige Ollama para que se quede en el equipo.",
          "La transcripción en la nube sube el audio al punto de acceso que configures, y el proyecto desaconseja usarla con contenido sensible. Edge TTS se describe como un nivel de prueba obtenido por ingeniería inversa y sin garantía de disponibilidad.",
          "El asistente de IA necesita un proveedor de LLM que configures tú. Según el README, los archivos de audio y vídeo no se suben en el chat; solo las rutas locales llegan a las herramientas locales.",
          "Ni el sitio ni la política nombran empresa, dirección o país, y la firma de Windows la facilita la SignPath Foundation."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SmartSub frente a las alternativas",
        "content": [
          "Estas herramientas de subtítulos y doblaje también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "SmartSub",
            "Elígela si": "Quieres una sola app de escritorio para transcribir, traducir y doblar",
            "Precio": "Gratis, MIT"
          },
          {
            "Herramienta": "[pyVideoTrans](/es/power-local-llm/pyvideotrans-review)",
            "Elígela si": "Quieres un flujo de traducción de vídeo con muchos canales de motores",
            "Precio": "Gratis, GPL-3.0"
          },
          {
            "Herramienta": "[VideoLingo](/es/power-local-llm/videolingo-review)",
            "Elígela si": "Quieres una interfaz en el navegador y una API HTTP local",
            "Precio": "Gratis, Apache-2.0"
          },
          {
            "Herramienta": "[Subtitle Edit](/es/power-local-llm/subtitle-edit-review)",
            "Elígela si": "Quieres sobre todo un editor de subtítulos con reconocimiento basado en Whisper",
            "Precio": "Gratis, MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿SmartSub es gratis?",
            "a": "Sí. El código tiene licencia MIT y el sitio dice que los pasos locales no necesitan clave de API ni cuenta. Los servicios en la nube que añadas los cobran sus proveedores."
          },
          {
            "q": "¿Todo el flujo puede funcionar sin conexión?",
            "a": "Según el proyecto, la transcripción, el doblaje local y la incrustación con ffmpeg pueden funcionar sin conexión tras descargar los modelos. La traducción gratuita integrada necesita internet; Ollama es la opción local."
          },
          {
            "q": "¿Funciona en un Mac con Intel?",
            "a": "Sí, con el DMG x64, pero según la página de descarga usa solo la CPU."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "SmartSub encaja con quien quiere una herramienta de escritorio gratuita para todo el flujo de subtítulos y doblaje y decide qué pasos se quedan en local.",
          "Las reservas: la traducción por defecto usa puntos de acceso en línea, el asistente necesita un proveedor de LLM y no se nombra empresa ni país. No se probó de forma práctica."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README de GitHub](https://github.com/buxuku/SmartSub) — funciones, motores, privacidad y firma.",
          "[Versiones](https://github.com/buxuku/SmartSub/releases/tag/v3.13.0) — versión 3.13.0 e instaladores.",
          "[Sitio de SmartSub](https://smartsub.linxiaodong.com) — resumen.",
          "[Página de descarga](https://smartsub.linxiaodong.com/download) — plataformas y GPU.",
          "[Política de privacidad](https://smartsub.linxiaodong.com/code-signing-policy#privacy-policy) — tratamiento de datos."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de pyVideoTrans](/es/power-local-llm/pyvideotrans-review) — un flujo de traducción de vídeo parecido.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/smartsub-review-hero-fr.webp",
    "title": "SmartSub : test des sous-titres, de la traduction et du doublage",
    "seoTitle": "Test de SmartSub : appli gratuite de sous-titres",
    "intro": "SmartSub (妙幕) est une application de bureau libre et gratuite qui transforme une vidéo en sous-titres, traductions et audio doublé. Le test couvre les moteurs, les téléchargements, ce qui tourne en local, la confidentialité et les alternatives.",
    "metaDescription": "SmartSub, appli de bureau gratuite (MIT) pour sous-titres, traduction et doublage par IA, avec transcription locale type Whisper. Moteurs, vie privée.",
    "twitterDescription": "Test de SmartSub : appli libre et gratuite de sous-titres, traduction et doublage avec transcription locale. Sources vérifiées, non testée en pratique.",
    "audience": "Personnes qui créent ou traduisent des sous-titres et veulent une chaîne de bureau gratuite, en acceptant que certaines étapes appellent des services en ligne par défaut.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "smartsub review",
    "targetKeywords": [
      "test smartsub",
      "générateur de sous-titres smartsub",
      "appli sous-titres whisper",
      "doublage ia bureau",
      "traduction vidéo sous-titres libre"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SmartSub est une application de bureau libre et gratuite qui enchaîne transcription, traduction des sous-titres, relecture, doublage par IA et incrustation des sous-titres.** Elle fonctionne sous Windows, macOS et Linux. La transcription peut tourner sur votre machine, tandis que la traduction et le doublage utilisent des services locaux ou en ligne. Ce test s’appuie sur le dépôt, les versions et le site, pas sur un essai pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "SmartSub fonctionne-t-il en local ?",
        "answer": "En partie. Selon le projet, ses moteurs de transcription locaux et ses voix de doublage locales fonctionnent hors ligne une fois les modèles téléchargés. La traduction, l’assistant d’IA et certaines voix passent par des services en ligne, sauf si vous choisissez Ollama.",
        "bullets": [
          "Licence MIT, gratuit, sans compte pour les étapes locales.",
          "Installateurs pour Windows, macOS (Apple Silicon et Intel) et Linux.",
          "La traduction gratuite intégrée utilise des points d’accès en ligne."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir SmartSub",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctionnalités",
        "anchor": "what-is-smartsub"
      },
      {
        "label": "Moteurs et IA",
        "anchor": "engines-and-ai"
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
            "text": "SmartSub est un atelier de sous-titres qui sait aussi doubler une vidéo."
          },
          {
            "type": "plain-terms",
            "text": "Vous déposez une vidéo ou collez un lien, obtenez une transcription, la traduisez en sous-titres, corrigez le texte, doublez éventuellement avec une voix de synthèse et incrustez les sous-titres."
          }
        ],
        "items": [
          "Huit familles de moteurs de transcription, dont whisper.cpp intégré, se changent d’une tâche à l’autre.",
          "Une vingtaine de services de traduction sont listés ; Ollama est l’option locale.",
          "Les voix locales comprennent Kokoro, VITS et le clonage ZipVoice.",
          "L’appli fournit une CLI et 111 outils MCP pour les scripts et les agents d’IA.",
          "Le projet est porté par un utilisateur GitHub individuel ; le site ne nomme ni société ni pays."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir SmartSub",
        "content": [
          "**Téléchargez l’installateur de votre système depuis le site officiel ou GitHub Releases.** Un cask Homebrew existe aussi pour macOS."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[smartsub.linxiaodong.com](https://smartsub.linxiaodong.com)"
          },
          {
            "Élément": "Page de téléchargement",
            "Lien": "[Télécharger SmartSub](https://smartsub.linxiaodong.com/download)"
          },
          {
            "Élément": "Versions",
            "Lien": "[Versions de SmartSub](https://github.com/buxuku/SmartSub/releases)"
          },
          {
            "Élément": "Code source",
            "Lien": "[buxuku/SmartSub sur GitHub](https://github.com/buxuku/SmartSub)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation utilisateur](https://smartsub.linxiaodong.com/intro/introduction)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité](https://smartsub.linxiaodong.com/code-signing-policy#privacy-policy)"
          }
        ],
        "note": "Fichiers : SmartSub_Windows_3.13.0_x64.exe, SmartSub_Mac_3.13.0_arm64.dmg et _x64.dmg, SmartSub_Linux_3.13.0_amd64.deb et _x86_64.AppImage. La version Mac Intel n’utilise que le processeur. Selon le projet, les installateurs Windows sont signés depuis la première version suivant l’émission de son certificat ; les précédents ne le sont pas."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "SmartSub"
        ],
        "rows": [
          {
            "Critère": "Version",
            "SmartSub": "3.13.0 (publiée le 10 décembre 2026)"
          },
          {
            "Critère": "Dernière mise à jour",
            "SmartSub": "10 décembre 2026"
          },
          {
            "Critère": "Licence",
            "SmartSub": "MIT"
          },
          {
            "Critère": "Plateforme",
            "SmartSub": "Windows 10/11 x64, macOS (Apple Silicon et Intel), Linux x64"
          },
          {
            "Critère": "IA",
            "SmartSub": "Moteurs locaux de transcription et de doublage ; traduction et assistant via des fournisseurs en ligne ou locaux"
          },
          {
            "Critère": "Prix",
            "SmartSub": "Gratuit ; les fournisseurs cloud que vous ajoutez vous facturent directement"
          },
          {
            "Critère": "Auteur",
            "SmartSub": "Développeur individuel (utilisateur GitHub buxuku) ; le site et la politique ne nomment ni société ni pays"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-smartsub",
        "title": "Ce que fait SmartSub",
        "content": [
          "**SmartSub couvre tout le flux de travail des sous-titres dans une seule fenêtre.** Le projet énumère ces étapes : télécharger une vidéo en ligne, transcrire, traduire, relire, doubler et exporter, chacune seule ou enchaînées en lot.",
          "Il propose aussi un volet d’assistant pour modifier les sous-titres en langage naturel et une ligne de commande `smartsub` sans interface. D’après le README, cette CLI et ses 111 outils MCP permettent à Cursor, Claude Code et d’autres agents de piloter la chaîne.",
          "La reconnaissance vocale peut utiliser l’accélération GPU : NVIDIA CUDA, AMD et Intel via Vulkan, et Apple Core ML et Metal, avec des paquets téléchargés dans l’appli. La version Mac Intel n’utilise que le processeur."
        ]
      },
      "details": {
        "id": "engines-and-ai",
        "title": "Moteurs et IA : ce qui tourne où",
        "content": [
          "**Les étapes lourdes peuvent tourner en local ; pour les services de texte, tout dépend de votre choix.** Le tableau résume ce que disent le README et la page de téléchargement."
        ],
        "columns": [
          "Étape",
          "Ce que dit le projet"
        ],
        "rows": [
          {
            "Étape": "Transcription",
            "Ce que dit le projet": "whisper.cpp intégré ; faster-whisper, FunASR, Qwen3-ASR, FireRedASR, NVIDIA Parakeet ou votre propre CLI Whisper ; neuf fournisseurs cloud en option"
          },
          {
            "Étape": "Traduction",
            "Ce que dit le projet": "Environ 20 services : sources gratuites intégrées, Ollama, DeepSeek, Gemini et d’autres"
          },
          {
            "Étape": "Doublage",
            "Ce que dit le projet": "Voix locales Kokoro et VITS, clonage ZipVoice ; Edge TTS, Volcano Engine et ElevenLabs en ligne"
          },
          {
            "Étape": "Assistant d’IA",
            "Ce que dit le projet": "DeepSeek, Qwen, Gemini, SiliconFlow ou tout point d’accès compatible OpenAI"
          },
          {
            "Étape": "Automatisation",
            "Ce que dit le projet": "CLI `smartsub` et 111 outils MCP ; processus d’arrière-plan sans interface"
          },
          {
            "Étape": "Incrustation",
            "Ce que dit le projet": "ffmpeg fourni, sous-titres incrustés ou séparés"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Le projet dit ne collecter aucune donnée d’usage, mais plusieurs fonctions envoient votre texte ou votre audio à des services que vous choisissez.** PromptQuorum n’a pas inspecté le trafic."
        ],
        "items": [
          "La politique de confidentialité indique que SmartSub ne collecte ni n’envoie de données d’usage et ne contient aucun SDK d’analyse. Au démarrage, l’appli contacte GitHub pour vérifier les mises à jour, ce qu’on peut désactiver, ainsi que chaque jour pour l’environnement faster-whisper s’il est installé.",
          "Le README décrit la traduction gratuite intégrée comme utilisant des points d’accès gratuits de Youdao, Bing et Google avec repli automatique. Le texte ainsi traduit est envoyé à ces services ; choisissez Ollama pour le garder sur la machine.",
          "La transcription cloud envoie l’audio au point d’accès configuré, et le projet déconseille les contenus sensibles. Edge TTS est décrit comme un niveau d’essai obtenu par ingénierie inverse, sans garantie de disponibilité.",
          "L’assistant d’IA exige un fournisseur de LLM que vous configurez. Selon le README, les fichiers audio et vidéo ne sont pas envoyés dans le chat ; seuls les chemins locaux sont transmis aux outils locaux.",
          "Ni le site ni la politique ne nomment de société, d’adresse ou de pays, et la signature Windows est fournie par la SignPath Foundation."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SmartSub face aux alternatives",
        "content": [
          "Ces outils de sous-titrage et de doublage figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "SmartSub",
            "À choisir si": "Vous voulez une seule appli de bureau pour transcrire, traduire et doubler",
            "Prix": "Gratuit, MIT"
          },
          {
            "Outil": "[pyVideoTrans](/fr/power-local-llm/pyvideotrans-review)",
            "À choisir si": "Vous voulez une chaîne de traduction vidéo avec de nombreux canaux de moteurs",
            "Prix": "Gratuit, GPL-3.0"
          },
          {
            "Outil": "[VideoLingo](/fr/power-local-llm/videolingo-review)",
            "À choisir si": "Vous voulez une interface dans le navigateur et une API HTTP locale",
            "Prix": "Gratuit, Apache-2.0"
          },
          {
            "Outil": "[Subtitle Edit](/fr/power-local-llm/subtitle-edit-review)",
            "À choisir si": "Vous voulez surtout un éditeur de sous-titres avec reconnaissance basée sur Whisper",
            "Prix": "Gratuit, MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "SmartSub est-il gratuit ?",
            "a": "Oui. Le code est sous licence MIT et le site indique que les étapes locales n’exigent ni clé d’API ni compte. Les services cloud ajoutés sont facturés par leurs fournisseurs."
          },
          {
            "q": "Toute la chaîne peut-elle fonctionner hors ligne ?",
            "a": "Selon le projet, la transcription, le doublage local et l’incrustation avec ffmpeg peuvent fonctionner hors ligne une fois les modèles téléchargés. La traduction gratuite intégrée exige Internet ; Ollama est l’option locale."
          },
          {
            "q": "Fonctionne-t-il sur un Mac Intel ?",
            "a": "Oui, avec le DMG x64, mais d’après la page de téléchargement il n’utilise que le processeur."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "SmartSub convient à qui veut un outil de bureau gratuit pour tout le flux sous-titres et doublage et choisit lui-même les étapes qui restent en local.",
          "Les réserves : la traduction par défaut passe par des points d’accès en ligne, l’assistant exige un fournisseur de LLM et ni société ni pays ne sont nommés. Non testé en pratique."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README GitHub](https://github.com/buxuku/SmartSub) — fonctions, moteurs, confidentialité et signature.",
          "[Versions](https://github.com/buxuku/SmartSub/releases/tag/v3.13.0) — version 3.13.0 et installateurs.",
          "[Site de SmartSub](https://smartsub.linxiaodong.com) — présentation.",
          "[Page de téléchargement](https://smartsub.linxiaodong.com/download) — plateformes et GPU.",
          "[Politique de confidentialité](https://smartsub.linxiaodong.com/code-signing-policy#privacy-policy) — traitement des données."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test de pyVideoTrans](/fr/power-local-llm/pyvideotrans-review) — une chaîne de traduction vidéo comparable.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/smartsub-review-hero-ja.webp",
    "title": "SmartSubレビュー：字幕・翻訳・吹き替え",
    "seoTitle": "SmartSubレビュー：無料の字幕・AI吹き替えアプリ",
    "intro": "SmartSub（妙幕）は、動画から字幕、翻訳、吹き替え音声までを作る無料のオープンソースのデスクトップアプリです。エンジン、ダウンロード、ローカルで動く範囲、プライバシー、代替ツールを解説します。",
    "metaDescription": "SmartSubはMITライセンスの無料デスクトップアプリ。字幕生成、翻訳、AI吹き替えをこなし、文字起こしはWhisper系のローカルエンジンで処理できます。",
    "twitterDescription": "SmartSubレビュー：ローカル文字起こしに対応した無料のオープンソース字幕・翻訳・吹き替えアプリ。情報源を確認、実機検証は未実施です。",
    "audience": "字幕の作成や翻訳に使える無料のデスクトップ環境を探していて、一部の工程が既定でオンラインのサービスを使うことを受け入れられる方。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "smartsub review",
    "targetKeywords": [
      "smartsub レビュー",
      "smartsub 字幕 生成",
      "whisper 字幕 アプリ",
      "ai 吹き替え デスクトップ",
      "動画 翻訳 字幕 オープンソース"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SmartSubは、文字起こし、字幕翻訳、校正、AI吹き替え、字幕の焼き込みを一つにつなぐ無料のオープンソースのデスクトップアプリです。** Windows、macOS、Linuxで動作します。文字起こしは手元のパソコンで処理でき、翻訳と吹き替えはローカルまたはオンラインのサービスを選べます。このレビューはリポジトリ、リリース、公式サイトに基づいており、実機での検証は行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "SmartSubはローカルで動きますか？",
        "answer": "一部はローカルです。プロジェクトによると、ローカルの文字起こしエンジンとローカルの吹き替え音声は、モデルをダウンロードした後はオフラインで動きます。翻訳、AIアシスタント、一部の音声は、Ollamaを選ばない限りオンラインのサービスを使います。",
        "bullets": [
          "MITライセンスで無料。ローカル工程にはアカウント不要です。",
          "Windows、macOS（Apple SiliconとIntel）、Linux用のインストーラーがあります。",
          "内蔵の無料翻訳はオンラインのエンドポイントを使います。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "SmartSubの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-smartsub"
      },
      {
        "label": "エンジンとAI",
        "anchor": "engines-and-ai"
      },
      {
        "label": "プライバシーと制約",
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
            "text": "SmartSubは、動画の吹き替えもできる字幕制作ツールです。"
          },
          {
            "type": "plain-terms",
            "text": "動画を取り込むかリンクを貼ると文字起こしができ、それを翻訳して字幕にし、テキストを直し、必要なら合成音声で吹き替え、字幕を焼き込めます。"
          }
        ],
        "items": [
          "内蔵のwhisper.cppを含む8系統の文字起こしエンジンを、タスクごとに切り替えられます。",
          "翻訳サービスは約20種類が並び、ローカルの選択肢はOllamaです。",
          "ローカルの音声にはKokoro、VITS、ZipVoiceによる声のクローンがあります。",
          "スクリプトやAIエージェント向けにCLIと111のMCPツールを備えます。",
          "開発者はGitHubの個人ユーザーで、サイトは会社名も国も示していません。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "SmartSubを入手する",
        "content": [
          "**公式サイトまたはGitHub Releasesから、お使いのOS用のインストーラーをダウンロードします。** macOSにはHomebrewのcaskもあります。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[smartsub.linxiaodong.com](https://smartsub.linxiaodong.com)"
          },
          {
            "項目": "ダウンロードページ",
            "リンク": "[SmartSubをダウンロード](https://smartsub.linxiaodong.com/download)"
          },
          {
            "項目": "リリース",
            "リンク": "[SmartSubのリリース](https://github.com/buxuku/SmartSub/releases)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのbuxuku/SmartSub](https://github.com/buxuku/SmartSub)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[ユーザードキュメント](https://smartsub.linxiaodong.com/intro/introduction)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[プライバシーポリシー](https://smartsub.linxiaodong.com/code-signing-policy#privacy-policy)"
          }
        ],
        "note": "ファイル：SmartSub_Windows_3.13.0_x64.exe、SmartSub_Mac_3.13.0_arm64.dmg と _x64.dmg、SmartSub_Linux_3.13.0_amd64.deb と _x86_64.AppImage。Intel Mac版はCPUのみで動作します。プロジェクトによると、Windowsのインストーラーは証明書の発行後の最初のリリースから署名され、それ以前のものは署名されていません。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "SmartSub"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "SmartSub": "3.13.0（2026年12月10日リリース）"
          },
          {
            "項目": "最終更新",
            "SmartSub": "2026年12月10日"
          },
          {
            "項目": "ライセンス",
            "SmartSub": "MIT"
          },
          {
            "項目": "対応OS",
            "SmartSub": "Windows 10/11 x64、macOS（Apple SiliconとIntel）、Linux x64"
          },
          {
            "項目": "AI",
            "SmartSub": "文字起こしと吹き替えはローカルエンジン、翻訳とアシスタントはオンラインまたはローカルのプロバイダー"
          },
          {
            "項目": "料金",
            "SmartSub": "無料。追加するクラウドサービスの料金は各提供元に直接支払います"
          },
          {
            "項目": "開発元",
            "SmartSub": "個人開発者（GitHubユーザーbuxuku）。サイトとポリシーに会社名も国も記載なし"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-smartsub",
        "title": "SmartSubでできること",
        "content": [
          "**SmartSubは字幕制作の流れ全体を一つのデスクトップウィンドウで扱います。** プロジェクトが挙げる工程は、オンライン動画のダウンロード、文字起こし、翻訳、校正、吹き替え、書き出しで、単独でも一括処理でも使えます。",
          "自然な言葉で字幕を編集できるアシスタントのパネルと、画面なしで使える `smartsub` コマンドも付属します。READMEによると、このCLIと111のMCPツールにより、CursorやClaude Codeなどのエージェントが処理を実行できます。",
          "音声認識はGPU加速に対応し、NVIDIA CUDA、AMDとIntelのVulkan、AppleのCore MLとMetalが使えます。必要なパックはアプリ内でダウンロードします。Intel Mac版はCPUのみです。"
        ]
      },
      "details": {
        "id": "engines-and-ai",
        "title": "エンジンとAI：どこで何が動くか",
        "content": [
          "**負荷の大きい工程はローカルで動かせますが、テキスト系のサービスは選び方しだいです。** 表はREADMEとダウンロードページの記載をまとめたものです。"
        ],
        "columns": [
          "工程",
          "プロジェクトの記載"
        ],
        "rows": [
          {
            "工程": "文字起こし",
            "プロジェクトの記載": "whisper.cpp内蔵。faster-whisper、FunASR、Qwen3-ASR、FireRedASR、NVIDIA Parakeet、自分のWhisper CLIも選択可。クラウド9社は任意"
          },
          {
            "工程": "翻訳",
            "プロジェクトの記載": "約20サービス：内蔵の無料ソース、Ollama、DeepSeek、Geminiなど"
          },
          {
            "工程": "吹き替え",
            "プロジェクトの記載": "ローカルのKokoroとVITS、ZipVoiceでクローン。Edge TTS、Volcano Engine、ElevenLabsはオンライン"
          },
          {
            "工程": "AIアシスタント",
            "プロジェクトの記載": "DeepSeek、Qwen、Gemini、SiliconFlow、またはOpenAI互換のエンドポイント"
          },
          {
            "工程": "自動化",
            "プロジェクトの記載": "`smartsub` CLIと111のMCPツール。画面なしのバックグラウンド処理"
          },
          {
            "工程": "焼き込み",
            "プロジェクトの記載": "ffmpeg同梱。ハード字幕とソフト字幕に対応"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**プロジェクトは利用データを収集しないとしていますが、複数の機能は選択したサービスにテキストや音声を送ります。** PromptQuorumは通信内容を検査していません。"
        ],
        "items": [
          "プライバシーポリシーによると、SmartSubは利用データを収集・送信せず、解析用SDKも含みません。起動時にはアップデート確認のためGitHubに接続し（無効にできます）、faster-whisperのランタイムがある場合は毎日確認します。",
          "READMEは内蔵の無料翻訳を、Youdao、Bing、Googleの無料エンドポイントを自動フォールバックで使うものと説明しています。この方法で翻訳した字幕テキストはそれらのサービスに送られるため、手元に留めたい場合はOllamaを選びます。",
          "クラウド文字起こしは設定したエンドポイントに音声をアップロードし、プロジェクトは機密性の高い内容を避けるよう案内しています。Edge TTSは、リバースエンジニアリングによる試用枠で、可用性の保証はないと説明されています。",
          "AIアシスタントには、自分で設定するLLMプロバイダーが必要です。READMEによると、チャットでは音声・動画ファイルはアップロードされず、ローカルのパスだけがローカルのツールに渡されます。",
          "サイトにもポリシーにも会社名、住所、国の記載はなく、Windowsの署名はSignPath Foundationが提供しています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SmartSubと代替ツールの比較",
        "content": [
          "次の字幕・吹き替え系ツールもディレクトリに掲載しています。"
        ],
        "columns": [
          "ツール",
          "選ぶ場面",
          "料金"
        ],
        "rows": [
          {
            "ツール": "SmartSub",
            "選ぶ場面": "文字起こし、翻訳、吹き替えを一つのデスクトップアプリで行いたい",
            "料金": "無料、MIT"
          },
          {
            "ツール": "[pyVideoTrans](/ja/power-local-llm/pyvideotrans-review)",
            "選ぶ場面": "多様なエンジンを選べる動画翻訳の一括処理が欲しい",
            "料金": "無料、GPL-3.0"
          },
          {
            "ツール": "[VideoLingo](/ja/power-local-llm/videolingo-review)",
            "選ぶ場面": "ブラウザ画面とローカルのHTTP APIが欲しい",
            "料金": "無料、Apache-2.0"
          },
          {
            "ツール": "[Subtitle Edit](/ja/power-local-llm/subtitle-edit-review)",
            "選ぶ場面": "Whisperベースの認識を備えた字幕エディターが主目的",
            "料金": "無料、MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "SmartSubは無料ですか？",
            "a": "はい。コードはMITライセンスで、サイトによるとローカル工程にAPIキーもアカウントも不要です。追加するクラウドサービスは各提供元が課金します。"
          },
          {
            "q": "全工程をオフラインで動かせますか？",
            "a": "プロジェクトによると、文字起こし、ローカルの吹き替え、ffmpegでの焼き込みは、モデルをダウンロードした後はオフラインで動かせます。内蔵の無料翻訳にはインターネットが必要で、ローカルの選択肢はOllamaです。"
          },
          {
            "q": "Intel Macで使えますか？",
            "a": "はい。x64のDMGを使いますが、ダウンロードページによるとCPUのみで動作します。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "SmartSubは、字幕と吹き替えの全工程を無料のデスクトップツールで行い、どの工程をローカルに残すか自分で選べる方に向いています。",
          "注意点：既定の翻訳はオンラインのエンドポイントを使い、アシスタントにはLLMプロバイダーが必要で、会社名も国も示されていません。実機検証は行っていません。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHubのREADME](https://github.com/buxuku/SmartSub) — 機能、エンジン、プライバシー、署名の記載。",
          "[リリース](https://github.com/buxuku/SmartSub/releases/tag/v3.13.0) — バージョン3.13.0とインストーラー。",
          "[SmartSub公式サイト](https://smartsub.linxiaodong.com) — 概要。",
          "[ダウンロードページ](https://smartsub.linxiaodong.com/download) — 対応OSとGPU。",
          "[プライバシーポリシー](https://smartsub.linxiaodong.com/code-signing-policy#privacy-policy) — データの扱い。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[pyVideoTransレビュー](/ja/power-local-llm/pyvideotrans-review) — 似た動画翻訳の一括処理ツール。",
          "[ローカルAIアプリのディレクトリ](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/smartsub-review-hero-zh.webp",
    "title": "SmartSub 评测：字幕、翻译与配音",
    "seoTitle": "SmartSub 评测：免费的字幕翻译与 AI 配音桌面应用",
    "intro": "SmartSub（妙幕）是一款免费开源的桌面应用，可把视频变成字幕、译文和配音音频。本文介绍它的引擎、下载方式、哪些环节在本地运行、隐私和替代方案。",
    "metaDescription": "SmartSub 是 MIT 许可的免费桌面应用，支持字幕生成、翻译和 AI 配音，转写可用本地 Whisper 系列引擎。引擎、下载、隐私。",
    "twitterDescription": "SmartSub 评测：支持本地转写的免费开源字幕、翻译与配音应用。已核对资料，未做实际测试。",
    "audience": "需要制作或翻译字幕、想找一套免费桌面流程，并接受部分环节默认调用在线服务的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "smartsub review",
    "targetKeywords": [
      "smartsub 评测",
      "smartsub 字幕生成",
      "whisper 字幕应用",
      "ai 配音 桌面应用",
      "视频翻译 字幕 开源"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SmartSub 是一款免费开源的桌面应用，把转写、字幕翻译、校对、AI 配音和字幕烧录串成一条流程。** 它可在 Windows、macOS 和 Linux 上运行。转写可以在本机完成，翻译和配音可选用本地或在线服务。本文依据代码仓库、发布页和官网，没有做实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "SmartSub 能在本地运行吗？",
        "answer": "部分可以。据项目介绍，本地转写引擎和本地配音音色在下载模型后可离线使用。翻译、AI 助手和部分音色会调用在线服务，除非选用 Ollama。",
        "bullets": [
          "MIT 许可，免费，本地环节无需账号。",
          "提供 Windows、macOS（Apple 芯片和 Intel）和 Linux 安装包。",
          "内置免费翻译使用在线接口。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 SmartSub",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-smartsub"
      },
      {
        "label": "引擎与 AI",
        "anchor": "engines-and-ai"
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
            "text": "SmartSub 是一个字幕工作台，也能给视频配音。"
          },
          {
            "type": "plain-terms",
            "text": "导入视频或粘贴链接即可得到转写文本，再翻译成字幕、修改文字，还可用合成语音配音并把字幕烧录进视频。"
          }
        ],
        "items": [
          "支持 8 类转写引擎（内置 whisper.cpp），可按任务切换。",
          "列出约 20 个翻译服务，本地选项是 Ollama。",
          "本地音色包括 Kokoro、VITS 以及 ZipVoice 声音克隆。",
          "自带命令行和 111 个 MCP 工具，供脚本和 AI 智能体调用。",
          "项目作者是 GitHub 上的个人用户，网站未提及公司或国家。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 SmartSub",
        "content": [
          "**从官网或 GitHub Releases 下载适合你系统的安装包。** macOS 还提供 Homebrew cask。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[smartsub.linxiaodong.com](https://smartsub.linxiaodong.com)"
          },
          {
            "项目": "下载页面",
            "链接": "[下载 SmartSub](https://smartsub.linxiaodong.com/download)"
          },
          {
            "项目": "发布页",
            "链接": "[SmartSub 发布页](https://github.com/buxuku/SmartSub/releases)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 buxuku/SmartSub](https://github.com/buxuku/SmartSub)"
          },
          {
            "项目": "文档",
            "链接": "[用户文档](https://smartsub.linxiaodong.com/intro/introduction)"
          },
          {
            "项目": "隐私政策",
            "链接": "[隐私政策](https://smartsub.linxiaodong.com/code-signing-policy#privacy-policy)"
          }
        ],
        "note": "文件：SmartSub_Windows_3.13.0_x64.exe、SmartSub_Mac_3.13.0_arm64.dmg 和 _x64.dmg、SmartSub_Linux_3.13.0_amd64.deb 和 _x86_64.AppImage。Intel Mac 版本仅使用 CPU。据项目说明，Windows 安装包从证书签发后的首个版本起已签名，此前的版本未签名。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "SmartSub"
        ],
        "rows": [
          {
            "项目": "版本",
            "SmartSub": "3.13.0（2026 年 12 月 10 日发布）"
          },
          {
            "项目": "最近更新",
            "SmartSub": "2026 年 12 月 10 日"
          },
          {
            "项目": "许可证",
            "SmartSub": "MIT"
          },
          {
            "项目": "平台",
            "SmartSub": "Windows 10/11 x64、macOS（Apple 芯片和 Intel）、Linux x64"
          },
          {
            "项目": "AI",
            "SmartSub": "本地转写和配音引擎；翻译和助手使用在线或本地服务商"
          },
          {
            "项目": "价格",
            "SmartSub": "免费；自行添加的云服务由服务商直接向你收费"
          },
          {
            "项目": "作者",
            "SmartSub": "个人开发者（GitHub 用户 buxuku）；网站和隐私政策未提及公司或国家"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-smartsub",
        "title": "SmartSub 能做什么",
        "content": [
          "**SmartSub 在一个桌面窗口里覆盖整个字幕工作流程。** 项目列出的步骤包括：下载在线视频、转写、翻译、校对、配音和导出，每一步都可单独使用，也可串成批量流程。",
          "它还内置可用自然语言编辑字幕的助手面板，以及无界面的 `smartsub` 命令行。据 README，这个命令行和 111 个 MCP 工具可让 Cursor、Claude Code 等智能体运行整条流程。",
          "语音识别可使用 GPU 加速：NVIDIA CUDA、AMD 和 Intel 的 Vulkan，以及 Apple Core ML 和 Metal，加速包在应用内下载。Intel Mac 版本仅使用 CPU。"
        ]
      },
      "details": {
        "id": "engines-and-ai",
        "title": "引擎与 AI：什么在哪里运行",
        "content": [
          "**耗资源的步骤可以在本地运行；文本类服务则取决于你的选择。** 下表汇总了 README 和下载页的说法。"
        ],
        "columns": [
          "步骤",
          "项目的说法"
        ],
        "rows": [
          {
            "步骤": "转写",
            "项目的说法": "内置 whisper.cpp；也可选 faster-whisper、FunASR、Qwen3-ASR、FireRedASR、NVIDIA Parakeet 或自己的 Whisper 命令行；另有 9 家云端服务商可选"
          },
          {
            "步骤": "翻译",
            "项目的说法": "约 20 个服务：内置免费源、Ollama、DeepSeek、Gemini 等"
          },
          {
            "步骤": "配音",
            "项目的说法": "本地 Kokoro 和 VITS 音色，ZipVoice 克隆；Edge TTS、火山引擎、ElevenLabs 为在线服务"
          },
          {
            "步骤": "AI 助手",
            "项目的说法": "DeepSeek、通义千问、Gemini、SiliconFlow 或任何兼容 OpenAI 的接口"
          },
          {
            "步骤": "自动化",
            "项目的说法": "`smartsub` 命令行和 111 个 MCP 工具；无界面后台进程"
          },
          {
            "步骤": "烧录",
            "项目的说法": "自带 ffmpeg，支持硬字幕或软字幕"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**项目称不收集使用数据，但有多项功能会把你的文本或音频发送到你选择的服务。** PromptQuorum 没有检查网络流量。"
        ],
        "items": [
          "隐私政策称，SmartSub 不收集也不上传使用数据，也不含统计 SDK。启动时会连接 GitHub 检查更新（可关闭），已安装 faster-whisper 运行时的话还会每天检查一次。",
          "README 把内置免费翻译描述为使用有道、必应和谷歌的免费接口并自动回退。用这种方式翻译的字幕文本会发送到这些服务；若想留在本机，请选择 Ollama。",
          "云端转写会把音频上传到你配置的接口，项目提醒不要用于敏感内容。Edge TTS 被描述为通过逆向获得的试用通道，不保证可用。",
          "AI 助手需要你自己配置的大模型服务商。据 README，聊天中的音视频文件不会上传，只有本地路径会交给本地工具。",
          "网站和隐私政策均未提及公司、地址或国家，Windows 签名由 SignPath Foundation 提供。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SmartSub 与替代方案对比",
        "content": [
          "以下字幕与配音工具也收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "SmartSub",
            "适合的情况": "想用一个桌面应用完成转写、翻译和配音",
            "价格": "免费，MIT"
          },
          {
            "工具": "[pyVideoTrans](/zh/power-local-llm/pyvideotrans-review)",
            "适合的情况": "想要接入多种引擎渠道的视频翻译流程",
            "价格": "免费，GPL-3.0"
          },
          {
            "工具": "[VideoLingo](/zh/power-local-llm/videolingo-review)",
            "适合的情况": "想要浏览器界面和本地 HTTP API",
            "价格": "免费，Apache-2.0"
          },
          {
            "工具": "[Subtitle Edit](/zh/power-local-llm/subtitle-edit-review)",
            "适合的情况": "主要需要带 Whisper 识别的字幕编辑器",
            "价格": "免费，MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "SmartSub 免费吗？",
            "a": "免费。代码采用 MIT 许可，官网称本地环节无需 API 密钥或账号。你添加的云服务由各服务商计费。"
          },
          {
            "q": "整条流程可以离线运行吗？",
            "a": "据项目介绍，转写、本地配音和 ffmpeg 烧录在下载模型后可离线运行。内置免费翻译需要联网，本地选项是 Ollama。"
          },
          {
            "q": "Intel Mac 能用吗？",
            "a": "能，使用 x64 的 DMG，但下载页说明它只用 CPU。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "SmartSub 适合想用免费桌面工具完成整个字幕与配音流程，并自行决定哪些步骤留在本地的用户。",
          "需要注意：默认翻译使用在线接口，助手需要大模型服务商，且未提及公司或国家。本文未做实际测试。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub README](https://github.com/buxuku/SmartSub) — 功能、引擎、隐私和签名说明。",
          "[发布页](https://github.com/buxuku/SmartSub/releases/tag/v3.13.0) — 3.13.0 版本和安装包。",
          "[SmartSub 官网](https://smartsub.linxiaodong.com) — 概览。",
          "[下载页](https://smartsub.linxiaodong.com/download) — 平台和 GPU 说明。",
          "[隐私政策](https://smartsub.linxiaodong.com/code-signing-policy#privacy-policy) — 数据处理。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[pyVideoTrans 评测](/zh/power-local-llm/pyvideotrans-review) — 类似的视频翻译流程。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/smartsub-review-hero-pt.webp",
    "title": "SmartSub: análise de legendas, tradução e dublagem",
    "seoTitle": "Análise do SmartSub: app grátis de legendas e dublagem",
    "intro": "O SmartSub (妙幕) é um aplicativo desktop gratuito e de código aberto que transforma vídeo em legendas, traduções e áudio dublado. A análise cobre mecanismos, downloads, o que roda localmente, privacidade e alternativas.",
    "metaDescription": "O SmartSub é um app desktop gratuito (MIT) para legendas, tradução e dublagem com IA, com transcrição local da família Whisper. Mecanismos e privacidade.",
    "twitterDescription": "Análise do SmartSub: app gratuito e de código aberto de legendas, tradução e dublagem com transcrição local. Fontes conferidas, sem teste prático.",
    "audience": "Quem cria ou traduz legendas e quer um fluxo desktop gratuito, e aceita que algumas etapas usem serviços online por padrão.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "smartsub review",
    "targetKeywords": [
      "análise smartsub",
      "gerador de legendas smartsub",
      "app de legendas whisper",
      "dublagem com ia desktop",
      "tradução de vídeo legendas código aberto"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O SmartSub é um aplicativo desktop gratuito e de código aberto que encadeia transcrição, tradução de legendas, revisão, dublagem com IA e gravação das legendas no vídeo.** Ele roda no Windows, macOS e Linux. A transcrição pode rodar no seu computador, enquanto tradução e dublagem usam serviços locais ou online. Esta análise se baseia no repositório, nas versões e no site, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O SmartSub roda localmente?",
        "answer": "Em parte. Segundo o projeto, os mecanismos locais de transcrição e as vozes locais de dublagem funcionam offline depois de baixar os modelos. A tradução, o assistente de IA e algumas vozes usam serviços online, a menos que você escolha o Ollama.",
        "bullets": [
          "Licença MIT, gratuito, sem conta para as etapas locais.",
          "Instaladores para Windows, macOS (Apple Silicon e Intel) e Linux.",
          "A tradução gratuita embutida usa endpoints online."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o SmartSub",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que ele faz",
        "anchor": "what-is-smartsub"
      },
      {
        "label": "Mecanismos e IA",
        "anchor": "engines-and-ai"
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
            "text": "O SmartSub é uma bancada de legendas que também dubla vídeos."
          },
          {
            "type": "plain-terms",
            "text": "Você solta um vídeo ou cola um link, recebe uma transcrição, traduz em legendas, corrige o texto, dubla opcionalmente com uma voz sintética e grava as legendas no vídeo."
          }
        ],
        "items": [
          "Oito famílias de mecanismos de transcrição, com whisper.cpp embutido, podem ser trocadas por tarefa.",
          "Cerca de 20 serviços de tradução estão listados; o Ollama é a opção local.",
          "As vozes locais incluem Kokoro, VITS e clonagem de voz com ZipVoice.",
          "O app traz uma CLI e 111 ferramentas MCP para scripts e agentes de IA.",
          "Por trás do projeto há um usuário individual do GitHub; o site não cita empresa nem país."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o SmartSub",
        "content": [
          "**Baixe o instalador do seu sistema no site oficial ou no GitHub Releases.** Para macOS também há um cask do Homebrew."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[smartsub.linxiaodong.com](https://smartsub.linxiaodong.com)"
          },
          {
            "Item": "Página de download",
            "Link": "[Baixar o SmartSub](https://smartsub.linxiaodong.com/download)"
          },
          {
            "Item": "Versões",
            "Link": "[Versões do SmartSub](https://github.com/buxuku/SmartSub/releases)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[buxuku/SmartSub no GitHub](https://github.com/buxuku/SmartSub)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação do usuário](https://smartsub.linxiaodong.com/intro/introduction)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade](https://smartsub.linxiaodong.com/code-signing-policy#privacy-policy)"
          }
        ],
        "note": "Arquivos: SmartSub_Windows_3.13.0_x64.exe, SmartSub_Mac_3.13.0_arm64.dmg e _x64.dmg, SmartSub_Linux_3.13.0_amd64.deb e _x86_64.AppImage. A versão para Mac Intel usa apenas a CPU. Segundo o projeto, os instaladores do Windows são assinados desde a primeira versão após a emissão do certificado; os anteriores não são."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "SmartSub"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "SmartSub": "3.13.0 (lançada em 10 de dezembro de 2026)"
          },
          {
            "Atributo": "Última atualização",
            "SmartSub": "10 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "SmartSub": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "SmartSub": "Windows 10/11 x64, macOS (Apple Silicon e Intel), Linux x64"
          },
          {
            "Atributo": "IA",
            "SmartSub": "Mecanismos locais de transcrição e dublagem; tradução e assistente usam provedores online ou locais"
          },
          {
            "Atributo": "Preço",
            "SmartSub": "Grátis; os provedores de nuvem que você adicionar cobram diretamente de você"
          },
          {
            "Atributo": "Autor",
            "SmartSub": "Desenvolvedor individual (usuário do GitHub buxuku); o site e a política não citam empresa nem país"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-smartsub",
        "title": "O que o SmartSub faz",
        "content": [
          "**O SmartSub cobre todo o fluxo de trabalho de legendas em uma única janela desktop.** O projeto lista estas etapas: baixar um vídeo online, transcrever, traduzir, revisar, dublar e exportar, cada uma isolada ou encadeada em lote.",
          "Ele também traz um painel de assistente para editar legendas em linguagem natural e uma linha de comando `smartsub` sem interface. Segundo o README, essa CLI e as 111 ferramentas MCP permitem que Cursor, Claude Code e agentes parecidos executem o fluxo.",
          "O reconhecimento de fala pode usar aceleração por GPU: NVIDIA CUDA, AMD e Intel com Vulkan, e Apple Core ML e Metal, com pacotes baixados dentro do app. A versão para Mac Intel usa apenas a CPU."
        ]
      },
      "details": {
        "id": "engines-and-ai",
        "title": "Mecanismos e IA: o que roda onde",
        "content": [
          "**As etapas pesadas podem rodar localmente; nos serviços de texto, depende da sua escolha.** A tabela resume o que o README e a página de download dizem."
        ],
        "columns": [
          "Etapa",
          "O que o projeto diz"
        ],
        "rows": [
          {
            "Etapa": "Transcrição",
            "O que o projeto diz": "whisper.cpp embutido; faster-whisper, FunASR, Qwen3-ASR, FireRedASR, NVIDIA Parakeet ou sua própria CLI do Whisper; nove provedores de nuvem opcionais"
          },
          {
            "Etapa": "Tradução",
            "O que o projeto diz": "Cerca de 20 serviços: fontes gratuitas embutidas, Ollama, DeepSeek, Gemini e outros"
          },
          {
            "Etapa": "Dublagem",
            "O que o projeto diz": "Vozes locais Kokoro e VITS, clonagem ZipVoice; Edge TTS, Volcano Engine e ElevenLabs online"
          },
          {
            "Etapa": "Assistente de IA",
            "O que o projeto diz": "DeepSeek, Qwen, Gemini, SiliconFlow ou qualquer endpoint compatível com OpenAI"
          },
          {
            "Etapa": "Automação",
            "O que o projeto diz": "CLI `smartsub` e 111 ferramentas MCP; processo em segundo plano sem interface"
          },
          {
            "Etapa": "Gravação no vídeo",
            "O que o projeto diz": "ffmpeg incluído, legendas fixas ou separadas"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**O projeto diz que não coleta dados de uso, mas vários recursos enviam seu texto ou áudio a serviços que você escolhe.** O PromptQuorum não inspecionou o tráfego."
        ],
        "items": [
          "A política de privacidade diz que o SmartSub não coleta nem envia dados de uso e não contém SDK de análise. Ao iniciar, ele contata o GitHub para verificar atualizações, o que pode ser desativado, e diariamente para o ambiente do faster-whisper, se instalado.",
          "O README descreve a tradução gratuita embutida como o uso de endpoints gratuitos do Youdao, Bing e Google com fallback automático. O texto traduzido assim é enviado a esses serviços; escolha o Ollama para mantê-lo no computador.",
          "A transcrição na nuvem envia o áudio ao endpoint que você configurar, e o projeto desaconselha conteúdo sensível. O Edge TTS é descrito como um nível de teste obtido por engenharia reversa, sem garantia de disponibilidade.",
          "O assistente de IA precisa de um provedor de LLM configurado por você. Segundo o README, arquivos de áudio e vídeo não são enviados no chat; apenas os caminhos locais seguem para as ferramentas locais.",
          "Nem o site nem a política citam empresa, endereço ou país, e a assinatura do Windows é fornecida pela SignPath Foundation."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SmartSub e as alternativas",
        "content": [
          "Estas ferramentas de legendas e dublagem também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "SmartSub",
            "Escolha quando": "Você quer um único app desktop para transcrever, traduzir e dublar",
            "Preço": "Grátis, MIT"
          },
          {
            "Ferramenta": "[pyVideoTrans](/pt/power-local-llm/pyvideotrans-review)",
            "Escolha quando": "Você quer um fluxo de tradução de vídeo com muitos canais de mecanismos",
            "Preço": "Grátis, GPL-3.0"
          },
          {
            "Ferramenta": "[VideoLingo](/pt/power-local-llm/videolingo-review)",
            "Escolha quando": "Você quer uma interface no navegador e uma API HTTP local",
            "Preço": "Grátis, Apache-2.0"
          },
          {
            "Ferramenta": "[Subtitle Edit](/pt/power-local-llm/subtitle-edit-review)",
            "Escolha quando": "Você quer principalmente um editor de legendas com reconhecimento baseado em Whisper",
            "Preço": "Grátis, MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O SmartSub é gratuito?",
            "a": "Sim. O código tem licença MIT e o site diz que as etapas locais não exigem chave de API nem conta. Os serviços de nuvem que você adicionar são cobrados por seus provedores."
          },
          {
            "q": "Todo o fluxo pode rodar offline?",
            "a": "Segundo o projeto, transcrição, dublagem local e gravação com ffmpeg podem rodar offline depois de baixar os modelos. A tradução gratuita embutida precisa de internet; o Ollama é a opção local."
          },
          {
            "q": "Funciona em um Mac Intel?",
            "a": "Sim, com o DMG x64, mas segundo a página de download ele usa apenas a CPU."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O SmartSub serve para quem quer uma ferramenta desktop gratuita para todo o fluxo de legendas e dublagem e decide quais etapas ficam locais.",
          "As ressalvas: a tradução padrão usa endpoints online, o assistente precisa de um provedor de LLM e não há empresa nem país citados. Não foi testado na prática."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README no GitHub](https://github.com/buxuku/SmartSub) — recursos, mecanismos, privacidade e assinatura.",
          "[Versões](https://github.com/buxuku/SmartSub/releases/tag/v3.13.0) — versão 3.13.0 e instaladores.",
          "[Site do SmartSub](https://smartsub.linxiaodong.com) — visão geral.",
          "[Página de download](https://smartsub.linxiaodong.com/download) — plataformas e GPU.",
          "[Política de privacidade](https://smartsub.linxiaodong.com/code-signing-policy#privacy-policy) — tratamento de dados."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do pyVideoTrans](/pt/power-local-llm/pyvideotrans-review) — um fluxo parecido de tradução de vídeo.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/smartsub-review-hero-ar.webp",
    "title": "مراجعة SmartSub: الترجمات النصية والترجمة والدبلجة",
    "seoTitle": "مراجعة SmartSub: تطبيق مجاني للترجمة النصية والدبلجة",
    "intro": "SmartSub (妙幕) تطبيق سطح مكتب مجاني ومفتوح المصدر يحوّل الفيديو إلى ترجمات نصية وترجمات لغوية وصوت مدبلج. تتناول المراجعة المحركات والتنزيلات وما يعمل محليًا والخصوصية والبدائل.",
    "metaDescription": "SmartSub تطبيق سطح مكتب مجاني برخصة MIT للترجمات النصية والدبلجة بالذكاء الاصطناعي، مع نسخ صوتي محلي من عائلة Whisper. المحركات والتنزيلات والخصوصية.",
    "twitterDescription": "مراجعة SmartSub: تطبيق مجاني ومفتوح المصدر للترجمة النصية والدبلجة مع نسخ صوتي محلي. راجعنا المصادر دون تجربة عملية.",
    "audience": "من ينشئون ترجمات نصية للفيديو أو يترجمونها ويريدون مسار عمل مجانيًا على سطح المكتب، ويقبلون أن بعض الخطوات تستخدم خدمات عبر الإنترنت افتراضيًا.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "smartsub review",
    "targetKeywords": [
      "مراجعة smartsub",
      "مولد ترجمات smartsub",
      "تطبيق ترجمات whisper",
      "دبلجة بالذكاء الاصطناعي سطح المكتب",
      "ترجمة فيديو مفتوح المصدر"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SmartSub تطبيق سطح مكتب مجاني ومفتوح المصدر يربط النسخ الصوتي وترجمة الترجمات النصية والتدقيق والدبلجة بالذكاء الاصطناعي ودمج الترجمات في الفيديو.** يعمل على Windows وmacOS وLinux. يمكن أن يعمل النسخ الصوتي على جهازك، بينما تستخدم الترجمة والدبلجة خدمات محلية أو عبر الإنترنت. تستند هذه المراجعة إلى المستودع والإصدارات والموقع، لا إلى تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل SmartSub محليًا؟",
        "answer": "جزئيًا. بحسب المشروع، تعمل محركات النسخ الصوتي المحلية وأصوات الدبلجة المحلية دون اتصال بعد تنزيل النماذج. أما الترجمة ومساعد الذكاء الاصطناعي وبعض الأصوات فتستخدم خدمات عبر الإنترنت ما لم تختر Ollama.",
        "bullets": [
          "رخصة MIT ومجاني، ولا يلزم حساب للخطوات المحلية.",
          "مثبّتات لأنظمة Windows وmacOS (Apple Silicon وIntel) وLinux.",
          "الترجمة المجانية المدمجة تستخدم نقاط وصول عبر الإنترنت."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على SmartSub",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-is-smartsub"
      },
      {
        "label": "المحركات والذكاء الاصطناعي",
        "anchor": "engines-and-ai"
      },
      {
        "label": "الخصوصية والقيود",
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
            "text": "SmartSub منصة عمل للترجمات النصية تدبلج الفيديو أيضًا."
          },
          {
            "type": "plain-terms",
            "text": "تضع فيديو أو تلصق رابطًا فتحصل على نص مفرّغ، ثم تترجمه إلى ترجمات نصية وتصحّح النص وتدبلجه اختياريًا بصوت اصطناعي وتدمج الترجمات في الفيديو."
          }
        ],
        "items": [
          "ثماني عائلات من محركات النسخ الصوتي، منها whisper.cpp المدمج، ويمكن التبديل بينها لكل مهمة.",
          "يُدرج المشروع نحو 20 خدمة ترجمة، والخيار المحلي هو Ollama.",
          "تشمل الأصوات المحلية Kokoro وVITS واستنساخ الصوت عبر ZipVoice.",
          "يضم التطبيق واجهة أوامر و111 أداة MCP للسكربتات ووكلاء الذكاء الاصطناعي.",
          "يقف وراء المشروع مستخدم فردي على GitHub، ولا يذكر الموقع شركة أو دولة."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على SmartSub",
        "content": [
          "**نزّل المثبّت المناسب لنظامك من الموقع الرسمي أو من GitHub Releases.** تتوفر أيضًا حزمة Homebrew cask لنظام macOS."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[smartsub.linxiaodong.com](https://smartsub.linxiaodong.com)"
          },
          {
            "البند": "صفحة التنزيل",
            "الرابط": "[تنزيل SmartSub](https://smartsub.linxiaodong.com/download)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[إصدارات SmartSub](https://github.com/buxuku/SmartSub/releases)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[buxuku/SmartSub على GitHub](https://github.com/buxuku/SmartSub)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[وثائق المستخدم](https://smartsub.linxiaodong.com/intro/introduction)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[سياسة الخصوصية](https://smartsub.linxiaodong.com/code-signing-policy#privacy-policy)"
          }
        ],
        "note": "الملفات: SmartSub_Windows_3.13.0_x64.exe وSmartSub_Mac_3.13.0_arm64.dmg و_x64.dmg وSmartSub_Linux_3.13.0_amd64.deb و_x86_64.AppImage. يعمل إصدار Intel Mac على المعالج فقط. بحسب المشروع، تُوقَّع مثبّتات Windows بدءًا من أول إصدار بعد إصدار الشهادة، أما السابقة فغير موقّعة."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "SmartSub"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "SmartSub": "3.13.0 (صدر في 10 ديسمبر 2026)"
          },
          {
            "البند": "آخر تحديث",
            "SmartSub": "10 ديسمبر 2026"
          },
          {
            "البند": "الترخيص",
            "SmartSub": "MIT"
          },
          {
            "البند": "المنصات",
            "SmartSub": "Windows 10/11 x64 وmacOS (Apple Silicon وIntel) وLinux x64"
          },
          {
            "البند": "الذكاء الاصطناعي",
            "SmartSub": "محركات نسخ ودبلجة محلية؛ الترجمة والمساعد تستخدمان مزودين عبر الإنترنت أو محليين"
          },
          {
            "البند": "السعر",
            "SmartSub": "مجاني؛ مزودو السحابة الذين تضيفهم يحاسبونك مباشرة"
          },
          {
            "البند": "المطوّر",
            "SmartSub": "مطوّر فردي (مستخدم GitHub باسم buxuku)؛ لا يذكر الموقع والسياسة شركة أو دولة"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-smartsub",
        "title": "ما الذي يفعله SmartSub",
        "content": [
          "**يغطي SmartSub مسار عمل الترجمات النصية كاملًا في نافذة سطح مكتب واحدة.** يذكر المشروع هذه الخطوات: تنزيل فيديو من الإنترنت، والنسخ الصوتي، والترجمة، والتدقيق، والدبلجة، والتصدير، ويمكن استخدام كل خطوة منفردة أو ربطها في دفعة.",
          "يضم أيضًا لوحة مساعد لتحرير الترجمات النصية بلغة طبيعية، وأمر `smartsub` يعمل دون واجهة. بحسب README، تتيح واجهة الأوامر هذه وأدوات MCP الـ111 لـCursor وClaude Code ووكلاء مشابهين تشغيل المسار.",
          "يمكن للتعرف على الكلام استخدام تسريع GPU: NVIDIA CUDA وVulkan لـAMD وIntel وApple Core ML وMetal، وتُنزَّل الحزم داخل التطبيق. يعمل إصدار Intel Mac على المعالج فقط."
        ]
      },
      "details": {
        "id": "engines-and-ai",
        "title": "المحركات والذكاء الاصطناعي: ما يعمل وأين",
        "content": [
          "**يمكن أن تعمل الخطوات الثقيلة محليًا، أما خدمات النص فتعتمد على اختيارك.** يلخص الجدول ما يقوله README وصفحة التنزيل."
        ],
        "columns": [
          "الخطوة",
          "ما يقوله المشروع"
        ],
        "rows": [
          {
            "الخطوة": "النسخ الصوتي",
            "ما يقوله المشروع": "whisper.cpp مدمج؛ أو faster-whisper وFunASR وQwen3-ASR وFireRedASR وNVIDIA Parakeet أو واجهة Whisper الخاصة بك؛ وتسعة مزودي سحابة اختياريًا"
          },
          {
            "الخطوة": "الترجمة",
            "ما يقوله المشروع": "نحو 20 خدمة: مصادر مجانية مدمجة وOllama وDeepSeek وGemini وغيرها"
          },
          {
            "الخطوة": "الدبلجة",
            "ما يقوله المشروع": "أصوات محلية Kokoro وVITS واستنساخ ZipVoice؛ وEdge TTS وVolcano Engine وElevenLabs عبر الإنترنت"
          },
          {
            "الخطوة": "مساعد الذكاء الاصطناعي",
            "ما يقوله المشروع": "DeepSeek وQwen وGemini وSiliconFlow أو أي نقطة وصول متوافقة مع OpenAI"
          },
          {
            "الخطوة": "الأتمتة",
            "ما يقوله المشروع": "واجهة أوامر `smartsub` و111 أداة MCP؛ عملية خلفية دون واجهة"
          },
          {
            "الخطوة": "الدمج في الفيديو",
            "ما يقوله المشروع": "ffmpeg مرفق، ترجمات مدمجة أو منفصلة"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**يقول المشروع إنه لا يجمع بيانات استخدام، لكن عدة ميزات ترسل نصك أو صوتك إلى خدمات تختارها.** لم تفحص PromptQuorum حركة الشبكة."
        ],
        "items": [
          "تقول سياسة الخصوصية إن SmartSub لا يجمع بيانات استخدام ولا يرفعها ولا يتضمن حزمة SDK للتحليلات. عند التشغيل يتصل بـGitHub للتحقق من التحديثات، ويمكن إيقاف ذلك، ويتحقق يوميًا من بيئة faster-whisper إن كانت مثبّتة.",
          "يصف README الترجمة المجانية المدمجة بأنها تستخدم نقاط وصول مجانية من Youdao وBing وGoogle مع تحويل تلقائي. يُرسل النص المترجم بهذه الطريقة إلى تلك الخدمات؛ اختر Ollama لإبقائه على جهازك.",
          "يرفع النسخ الصوتي السحابي الصوت إلى نقطة الوصول التي تضبطها، وينصح المشروع بعدم استخدامه مع محتوى حساس. يوصف Edge TTS بأنه مستوى تجريبي مستخرج بالهندسة العكسية دون ضمان للتوافر.",
          "يحتاج مساعد الذكاء الاصطناعي إلى مزود نماذج لغوية تضبطه بنفسك. بحسب README لا تُرفع ملفات الصوت والفيديو في المحادثة، وتُمرَّر المسارات المحلية فقط إلى الأدوات المحلية.",
          "لا يذكر الموقع ولا السياسة شركة أو عنوانًا أو دولة، وتوفر SignPath Foundation توقيع Windows."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SmartSub مقابل البدائل",
        "content": [
          "هذه الأدوات الخاصة بالترجمات النصية والدبلجة موجودة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "SmartSub",
            "اخترها عندما": "تريد تطبيق سطح مكتب واحدًا للنسخ والترجمة والدبلجة",
            "السعر": "مجاني، MIT"
          },
          {
            "الأداة": "[pyVideoTrans](/ar/power-local-llm/pyvideotrans-review)",
            "اخترها عندما": "تريد مسار ترجمة فيديو بقنوات محركات كثيرة",
            "السعر": "مجاني، GPL-3.0"
          },
          {
            "الأداة": "[VideoLingo](/ar/power-local-llm/videolingo-review)",
            "اخترها عندما": "تريد واجهة في المتصفح وواجهة HTTP محلية",
            "السعر": "مجاني، Apache-2.0"
          },
          {
            "الأداة": "[Subtitle Edit](/ar/power-local-llm/subtitle-edit-review)",
            "اخترها عندما": "تريد أساسًا محرر ترجمات نصية مع تعرف مبني على Whisper",
            "السعر": "مجاني، MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل SmartSub مجاني؟",
            "a": "نعم. الشيفرة برخصة MIT، ويقول الموقع إن الخطوات المحلية لا تحتاج مفتاح API ولا حسابًا. الخدمات السحابية التي تضيفها يحاسب عليها مزودوها."
          },
          {
            "q": "هل يمكن تشغيل المسار كله دون اتصال؟",
            "a": "بحسب المشروع، يمكن أن تعمل خطوات النسخ الصوتي والدبلجة المحلية والدمج بـffmpeg دون اتصال بعد تنزيل النماذج. أما الترجمة المجانية المدمجة فتحتاج إلى الإنترنت، والخيار المحلي هو Ollama."
          },
          {
            "q": "هل يعمل على Mac بمعالج Intel؟",
            "a": "نعم، عبر ملف DMG من نوع x64، لكن صفحة التنزيل تقول إنه يعمل على المعالج فقط."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب SmartSub من يريد أداة مجانية على سطح المكتب لمسار الترجمات النصية والدبلجة كاملًا ويقرر بنفسه أي الخطوات تبقى محلية.",
          "التحفظات: الترجمة الافتراضية تستخدم نقاط وصول عبر الإنترنت، والمساعد يحتاج إلى مزود نماذج لغوية، ولا يُذكر اسم شركة أو دولة. لم تُجرَّب عمليًا."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[README على GitHub](https://github.com/buxuku/SmartSub) — الميزات والمحركات والخصوصية والتوقيع.",
          "[الإصدارات](https://github.com/buxuku/SmartSub/releases/tag/v3.13.0) — الإصدار 3.13.0 والمثبّتات.",
          "[موقع SmartSub](https://smartsub.linxiaodong.com) — نظرة عامة.",
          "[صفحة التنزيل](https://smartsub.linxiaodong.com/download) — المنصات وGPU.",
          "[سياسة الخصوصية](https://smartsub.linxiaodong.com/code-signing-policy#privacy-policy) — التعامل مع البيانات."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة pyVideoTrans](/ar/power-local-llm/pyvideotrans-review) — مسار مشابه لترجمة الفيديو.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — أدوات محلية أخرى."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/smartsub-review-hero-ko.webp",
    "title": "SmartSub 리뷰: 자막, 번역, 더빙",
    "seoTitle": "SmartSub 리뷰: 무료 오픈소스 자막·번역·더빙 앱",
    "intro": "SmartSub(妙幕)는 영상을 자막, 번역, 더빙 음성으로 바꿔 주는 무료 오픈소스 데스크톱 앱입니다. 엔진, 다운로드, 로컬로 실행되는 범위, 개인정보 보호, 대안을 살펴봅니다.",
    "metaDescription": "SmartSub는 MIT 라이선스의 무료 데스크톱 앱으로 자막 생성, 번역, AI 더빙을 지원하며 음성 인식은 Whisper 계열 로컬 엔진으로 처리할 수 있습니다.",
    "twitterDescription": "SmartSub 리뷰: 로컬 음성 인식을 지원하는 무료 오픈소스 자막·번역·더빙 앱. 자료만 확인했으며 직접 테스트하지는 않았습니다.",
    "audience": "자막을 만들거나 번역하는 데 쓸 무료 데스크톱 도구를 찾으며, 일부 단계가 기본적으로 온라인 서비스를 쓴다는 점을 받아들이는 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "smartsub review",
    "targetKeywords": [
      "smartsub 리뷰",
      "smartsub 자막 생성",
      "whisper 자막 앱",
      "ai 더빙 데스크톱",
      "영상 번역 자막 오픈소스"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SmartSub는 음성 인식, 자막 번역, 교정, AI 더빙, 자막 입히기를 하나로 잇는 무료 오픈소스 데스크톱 앱입니다.** Windows, macOS, Linux에서 실행됩니다. 음성 인식은 내 컴퓨터에서 처리할 수 있고, 번역과 더빙은 로컬 또는 온라인 서비스를 고를 수 있습니다. 이 리뷰는 저장소, 릴리스, 공식 사이트를 근거로 하며 직접 테스트하지는 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "SmartSub는 로컬로 실행되나요?",
        "answer": "일부만 그렇습니다. 프로젝트에 따르면 로컬 음성 인식 엔진과 로컬 더빙 음성은 모델을 내려받은 뒤 오프라인으로 동작합니다. 번역, AI 어시스턴트, 일부 음성은 Ollama를 고르지 않는 한 온라인 서비스를 사용합니다.",
        "bullets": [
          "MIT 라이선스, 무료이며 로컬 단계에는 계정이 필요 없습니다.",
          "Windows, macOS(Apple Silicon 및 Intel), Linux용 설치 파일이 있습니다.",
          "내장 무료 번역은 온라인 엔드포인트를 사용합니다."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "SmartSub 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-smartsub"
      },
      {
        "label": "엔진과 AI",
        "anchor": "engines-and-ai"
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
            "text": "SmartSub는 영상 더빙도 할 수 있는 자막 작업 도구입니다."
          },
          {
            "type": "plain-terms",
            "text": "영상을 불러오거나 링크를 붙여 넣으면 대본이 만들어지고, 이를 자막으로 번역해 문장을 고치고, 원하면 합성 음성으로 더빙한 뒤 자막을 입힐 수 있습니다."
          }
        ],
        "items": [
          "내장 whisper.cpp를 포함한 8개 계열의 음성 인식 엔진을 작업별로 바꿀 수 있습니다.",
          "번역 서비스는 약 20개가 나열되며 로컬 선택지는 Ollama입니다.",
          "로컬 음성에는 Kokoro, VITS, ZipVoice 음성 복제가 있습니다.",
          "스크립트와 AI 에이전트용 CLI와 MCP 도구 111개를 제공합니다.",
          "개발자는 GitHub의 개인 사용자이며 사이트에는 회사나 국가가 나와 있지 않습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "SmartSub 받기",
        "content": [
          "**공식 사이트 또는 GitHub Releases에서 내 운영체제용 설치 파일을 내려받습니다.** macOS용 Homebrew cask도 있습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[smartsub.linxiaodong.com](https://smartsub.linxiaodong.com)"
          },
          {
            "항목": "다운로드 페이지",
            "링크": "[SmartSub 다운로드](https://smartsub.linxiaodong.com/download)"
          },
          {
            "항목": "릴리스",
            "링크": "[SmartSub 릴리스](https://github.com/buxuku/SmartSub/releases)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 buxuku/SmartSub](https://github.com/buxuku/SmartSub)"
          },
          {
            "항목": "문서",
            "링크": "[사용자 문서](https://smartsub.linxiaodong.com/intro/introduction)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[개인정보 처리방침](https://smartsub.linxiaodong.com/code-signing-policy#privacy-policy)"
          }
        ],
        "note": "파일: SmartSub_Windows_3.13.0_x64.exe, SmartSub_Mac_3.13.0_arm64.dmg 및 _x64.dmg, SmartSub_Linux_3.13.0_amd64.deb 및 _x86_64.AppImage. Intel Mac 버전은 CPU만 사용합니다. 프로젝트에 따르면 Windows 설치 파일은 인증서 발급 이후 첫 릴리스부터 서명되며, 그 이전 버전은 서명되지 않았습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "SmartSub"
        ],
        "rows": [
          {
            "항목": "버전",
            "SmartSub": "3.13.0(2026년 12월 10일 릴리스)"
          },
          {
            "항목": "마지막 업데이트",
            "SmartSub": "2026년 12월 10일"
          },
          {
            "항목": "라이선스",
            "SmartSub": "MIT"
          },
          {
            "항목": "플랫폼",
            "SmartSub": "Windows 10/11 x64, macOS(Apple Silicon 및 Intel), Linux x64"
          },
          {
            "항목": "AI",
            "SmartSub": "음성 인식과 더빙은 로컬 엔진, 번역과 어시스턴트는 온라인 또는 로컬 제공자 사용"
          },
          {
            "항목": "가격",
            "SmartSub": "무료. 추가하는 클라우드 서비스는 제공업체가 직접 청구합니다"
          },
          {
            "항목": "개발자",
            "SmartSub": "개인 개발자(GitHub 사용자 buxuku). 사이트와 방침에 회사와 국가는 언급되지 않음"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-smartsub",
        "title": "SmartSub가 하는 일",
        "content": [
          "**SmartSub는 자막 작업 전체를 하나의 데스크톱 창에서 처리합니다.** 프로젝트가 나열하는 단계는 온라인 영상 다운로드, 음성 인식, 번역, 교정, 더빙, 내보내기이며 각각 따로 쓰거나 일괄 처리로 이을 수 있습니다.",
          "자연어로 자막을 편집하는 어시스턴트 패널과 화면 없이 쓰는 `smartsub` 명령줄도 포함됩니다. README에 따르면 이 CLI와 MCP 도구 111개로 Cursor, Claude Code 같은 에이전트가 작업을 실행할 수 있습니다.",
          "음성 인식은 NVIDIA CUDA, AMD와 Intel의 Vulkan, Apple Core ML과 Metal 같은 GPU 가속을 쓸 수 있으며 필요한 팩은 앱 안에서 내려받습니다. Intel Mac 버전은 CPU만 사용합니다."
        ]
      },
      "details": {
        "id": "engines-and-ai",
        "title": "엔진과 AI: 무엇이 어디서 실행되는가",
        "content": [
          "**부하가 큰 단계는 로컬에서 실행할 수 있고, 텍스트 서비스는 선택에 따라 달라집니다.** 표는 README와 다운로드 페이지의 설명을 정리한 것입니다."
        ],
        "columns": [
          "단계",
          "프로젝트의 설명"
        ],
        "rows": [
          {
            "단계": "음성 인식",
            "프로젝트의 설명": "whisper.cpp 내장. faster-whisper, FunASR, Qwen3-ASR, FireRedASR, NVIDIA Parakeet, 직접 설치한 Whisper CLI도 선택 가능. 클라우드 9곳은 선택 사항"
          },
          {
            "단계": "번역",
            "프로젝트의 설명": "약 20개 서비스: 내장 무료 소스, Ollama, DeepSeek, Gemini 등"
          },
          {
            "단계": "더빙",
            "프로젝트의 설명": "로컬 Kokoro와 VITS 음성, ZipVoice 복제. Edge TTS, Volcano Engine, ElevenLabs는 온라인"
          },
          {
            "단계": "AI 어시스턴트",
            "프로젝트의 설명": "DeepSeek, Qwen, Gemini, SiliconFlow 또는 OpenAI 호환 엔드포인트"
          },
          {
            "단계": "자동화",
            "프로젝트의 설명": "`smartsub` CLI와 MCP 도구 111개. 화면 없는 백그라운드 프로세스"
          },
          {
            "단계": "자막 입히기",
            "프로젝트의 설명": "ffmpeg 포함, 하드 자막과 소프트 자막 지원"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**프로젝트는 사용 데이터를 수집하지 않는다고 하지만, 여러 기능은 내가 고른 서비스로 텍스트나 오디오를 보냅니다.** PromptQuorum은 네트워크 트래픽을 점검하지 않았습니다."
        ],
        "items": [
          "개인정보 처리방침에 따르면 SmartSub는 사용 데이터를 수집하거나 업로드하지 않으며 분석용 SDK도 없습니다. 시작할 때 업데이트 확인을 위해 GitHub에 접속하며(끌 수 있음), faster-whisper 런타임이 설치되어 있으면 하루에 한 번 확인합니다.",
          "README는 내장 무료 번역이 Youdao, Bing, Google의 무료 엔드포인트를 자동 대체와 함께 쓴다고 설명합니다. 이렇게 번역한 자막 텍스트는 해당 서비스로 전송되므로, 기기 안에 두려면 Ollama를 고르십시오.",
          "클라우드 음성 인식은 설정한 엔드포인트로 오디오를 업로드하며, 프로젝트는 민감한 내용에는 쓰지 말라고 안내합니다. Edge TTS는 리버스 엔지니어링으로 쓰는 체험용 계층이며 가용성 보장이 없다고 설명됩니다.",
          "AI 어시스턴트에는 직접 설정한 LLM 제공자가 필요합니다. README에 따르면 채팅에서 오디오와 영상 파일은 업로드되지 않고 로컬 경로만 로컬 도구에 전달됩니다.",
          "사이트와 방침 어디에도 회사, 주소, 국가가 나와 있지 않으며 Windows 서명은 SignPath Foundation이 제공합니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SmartSub와 대안 비교",
        "content": [
          "다음 자막·더빙 도구도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "SmartSub",
            "이럴 때 선택": "음성 인식, 번역, 더빙을 한 데스크톱 앱에서 하고 싶을 때",
            "가격": "무료, MIT"
          },
          {
            "도구": "[pyVideoTrans](/ko/power-local-llm/pyvideotrans-review)",
            "이럴 때 선택": "다양한 엔진 채널을 쓰는 영상 번역 파이프라인이 필요할 때",
            "가격": "무료, GPL-3.0"
          },
          {
            "도구": "[VideoLingo](/ko/power-local-llm/videolingo-review)",
            "이럴 때 선택": "브라우저 인터페이스와 로컬 HTTP API가 필요할 때",
            "가격": "무료, Apache-2.0"
          },
          {
            "도구": "[Subtitle Edit](/ko/power-local-llm/subtitle-edit-review)",
            "이럴 때 선택": "Whisper 기반 인식을 갖춘 자막 편집기가 주목적일 때",
            "가격": "무료, MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "SmartSub는 무료인가요?",
            "a": "네. 코드는 MIT 라이선스이며 사이트에 따르면 로컬 단계에는 API 키나 계정이 필요 없습니다. 추가하는 클라우드 서비스는 각 제공업체가 청구합니다."
          },
          {
            "q": "전체 과정을 오프라인으로 실행할 수 있나요?",
            "a": "프로젝트에 따르면 음성 인식, 로컬 더빙, ffmpeg 자막 입히기는 모델을 내려받은 뒤 오프라인으로 실행할 수 있습니다. 내장 무료 번역은 인터넷이 필요하며 로컬 선택지는 Ollama입니다."
          },
          {
            "q": "Intel Mac에서 쓸 수 있나요?",
            "a": "네, x64 DMG를 쓰지만 다운로드 페이지에 따르면 CPU만 사용합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "SmartSub는 자막과 더빙 전 과정을 무료 데스크톱 도구로 처리하고 어떤 단계를 로컬에 둘지 직접 정하려는 분에게 맞습니다.",
          "유의할 점: 기본 번역은 온라인 엔드포인트를 쓰고, 어시스턴트에는 LLM 제공자가 필요하며, 회사나 국가가 밝혀져 있지 않습니다. 직접 테스트하지는 않았습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub README](https://github.com/buxuku/SmartSub) — 기능, 엔진, 개인정보, 서명 안내.",
          "[릴리스](https://github.com/buxuku/SmartSub/releases/tag/v3.13.0) — 3.13.0 버전과 설치 파일.",
          "[SmartSub 웹사이트](https://smartsub.linxiaodong.com) — 개요.",
          "[다운로드 페이지](https://smartsub.linxiaodong.com/download) — 플랫폼과 GPU 안내.",
          "[개인정보 처리방침](https://smartsub.linxiaodong.com/code-signing-policy#privacy-policy) — 데이터 처리."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[pyVideoTrans 리뷰](/ko/power-local-llm/pyvideotrans-review) — 비슷한 영상 번역 파이프라인.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
