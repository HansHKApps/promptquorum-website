// Tero Subtitler Review: free open-source subtitle editor for Windows, macOS and Linux with optional Whisper audio-to-text engines (local) and online Google Translate / ElevenLabs tools
// Slug: tero-subtitler-review
// Facts read 2026-12-24 from the official website uruworks.net, the GitHub repository URUWorks/TeroSubtitler (README, LICENSE = MPL-2.0, GitHub API, Releases, commit history), the handbook handbook.uruworks.net
// (Installation, Audio to text, Auto translate, Text to speech and dubbing, Settings > Tools) and the maker's whisper.cpp build repository URUWorks/UW_WhisperCPP. Not hands-on tested, no network capture.
// No privacy policy, terms or imprint exists on the website, README or handbook; no company or country is named, so the directory tile carries no HQ flag.
// Stale-project warning is OFF (nightly release 2026-12-22, last push to main 2026-12-24; latest numbered release 1.0.2.3 on 2026-09-18, flagged pre-release by the maker on GitHub). Free; no prices to localize.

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
    "heroImage": "/images/tero-subtitler-review-hero-en.webp",
    "title": "Tero Subtitler Review: Free Subtitle Editor with Whisper",
    "seoTitle": "Tero Subtitler Review: Free Open-Source Subtitle Editor",
    "intro": "Tero Subtitler is an open-source subtitle editor for Windows, macOS and Linux from URUWorks, which its website calls free. Besides editing, timing and converting subtitles, it can generate them from audio with Whisper engines. This review covers that, the data flow and alternatives.",
    "metaDescription": "Tero Subtitler is a free subtitle editor for Windows, Mac and Linux with optional Whisper audio-to-text. Features, data flow, limits. Sources checked.",
    "twitterDescription": "Tero Subtitler review: free open-source subtitle editor with optional Whisper audio-to-text on Windows, Mac and Linux. Sources checked, not hands-on tested.",
    "audience": "Subtitlers, video editors and creators on Windows, Mac or Linux who want to time, convert and generate subtitles in one editor, and who want to know which features use the network according to the maker’s pages.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tero subtitler review",
    "targetKeywords": [
      "tero subtitler review",
      "free subtitle editor whisper",
      "open source subtitle editor windows mac linux",
      "generate subtitles from audio locally",
      "tero subtitler audio to text"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Tero Subtitler is an open-source subtitle editor for Windows, macOS and Linux, described as free on its website, that can generate subtitles from audio with Whisper.cpp or Faster-Whisper engines, which the handbook describes as running on your own computer.** According to the handbook, auto-translate and text to speech use online services. The source code is published on GitHub under the MPL-2.0 licence. This review is based on the website, the repository, the release page and the handbook, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Tero Subtitler send my audio to the cloud?",
        "answer": "For audio to text, the handbook describes Whisper.cpp and Faster-Whisper as helper programs that you download and that run on the processor or an NVIDIA graphics card. According to the handbook, auto-translate uses Google Translate and needs an internet connection, and text to speech and dubbing use the ElevenLabs service with your own API key. PromptQuorum found no privacy policy from the maker and did not inspect the network traffic.",
        "bullets": [
          "Free and open source, according to the website; GitHub lists the MPL-2.0 licence.",
          "Windows, macOS and Linux; Whisper.cpp and Faster-Whisper engines for audio to text.",
          "Latest numbered release read: 1.0.2.3, published on 18 September 2026; commits continued on 24 December 2026."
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
        "label": "Get Tero Subtitler",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What Tero Subtitler Does",
        "anchor": "what-is-tero-subtitler"
      },
      {
        "label": "Engines and Limits",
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
            "text": "Tero Subtitler is an open-source desktop subtitle editor for Windows, macOS and Linux, free according to its website, whose audio-to-text tool uses Whisper engines that, according to its handbook, run on your own computer."
          },
          {
            "type": "plain-terms",
            "text": "You open a video, let the app download a Whisper engine and a model, generate timed subtitles, then edit, check and convert them; according to the handbook, translation and text to speech use online services."
          }
        ],
        "items": [
          "Audio to text: Whisper.cpp or Faster-Whisper as optional downloads; speaker labels need Faster-Whisper, per the handbook.",
          "Editing: timeline with waveform, shot-change detection, quality checks and more than 45 subtitle formats, according to the README.",
          "Online parts: Google Translate for auto-translate; ElevenLabs for text to speech and dubbing with your own API key, per the handbook.",
          "Maker statements: the website calls it free with one licence for all users; GitHub lists MPL-2.0; no privacy policy was found.",
          "Latest numbered release read: 1.0.2.3, published on 18 September 2026; a nightly build followed on 22 December 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Tero Subtitler",
        "content": [
          "**Download Tero Subtitler from the official website, which links to the GitHub release page.** The latest numbered release has a Windows installer and portable zip, a macOS zip with the app and a Linux zip."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[uruworks.net](https://uruworks.net)"
          },
          {
            "Item": "Downloads (all platforms)",
            "Link": "[Tero Subtitler releases](https://github.com/URUWorks/TeroSubtitler/releases)"
          },
          {
            "Item": "Source code",
            "Link": "[Tero Subtitler on GitHub](https://github.com/URUWorks/TeroSubtitler)"
          },
          {
            "Item": "Handbook",
            "Link": "[handbook.uruworks.net](https://handbook.uruworks.net)"
          },
          {
            "Item": "Privacy policy",
            "Link": "None found on the website, the README or the handbook"
          }
        ],
        "note": "The handbook says the Windows installer can download the optional helper programs and that a first-run wizard offers to install the rest. GitHub flags every release of the project as a pre-release, and the project also publishes rolling nightly builds."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Tero Subtitler"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Tero Subtitler": "1.0.2.3 (latest numbered release)"
          },
          {
            "Attribute": "Released",
            "Tero Subtitler": "18 September 2026"
          },
          {
            "Attribute": "Nightly build",
            "Tero Subtitler": "1.0.2.4, 22 December 2026"
          },
          {
            "Attribute": "Last commit",
            "Tero Subtitler": "24 December 2026"
          },
          {
            "Attribute": "Licence",
            "Tero Subtitler": "MPL-2.0 (GitHub)"
          },
          {
            "Attribute": "Platform",
            "Tero Subtitler": "Windows, macOS, Linux"
          },
          {
            "Attribute": "Audio to text",
            "Tero Subtitler": "Whisper engines, on the computer (handbook)"
          },
          {
            "Attribute": "Translate and voice",
            "Tero Subtitler": "Online: Google, ElevenLabs (handbook)"
          },
          {
            "Attribute": "Price",
            "Tero Subtitler": "Free (website)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-tero-subtitler",
        "title": "What Tero Subtitler Does",
        "content": [
          "**Tero Subtitler is a desktop editor for creating, timing, checking and converting subtitles.** The README lists a timeline with waveform and built-in shot-change detection, search and replace, auto-backup, translation memory, quality-control and validation tools, and support for more than 45 subtitle formats.",
          "The audio-to-text tool (Media, Audio to text) generates subtitles from a video or audio file with Whisper.cpp or Faster-Whisper. The handbook lists options for the spoken language or auto-detect, smart segmentation that follows reading-speed rules, a translate-to-English option and speaker identification with Faster-Whisper.",
          "Other tools named by the README are import and export of Blu-ray SUP subtitles with Tesseract OCR, batch conversion, generating video with hard-coded subtitles, text to speech and video dubbing through ElevenLabs, and opening media from a URL with yt-dlp. The editor can also time a plain-text transcript to the audio."
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "Engines and Limits",
        "content": [
          "**The editor itself has no speech model; the two Whisper engines and their models are separate downloads, according to the handbook.**"
        ],
        "columns": [
          "Item",
          "What the maker says",
          "Limit"
        ],
        "rows": [
          {
            "Item": "Engines",
            "What the maker says": "Whisper.cpp (any computer); Faster-Whisper (NVIDIA)",
            "Limit": "Optional, downloaded in the app"
          },
          {
            "Item": "Models",
            "What the maker says": "tiny (about 75 MB) to large-v3 (1.5 to 3 GB)",
            "Limit": "Accuracy not tested here"
          },
          {
            "Item": "Whisper.cpp GPU",
            "What the maker says": "Vulkan (Windows, Linux x64), Metal (Apple silicon)",
            "Limit": "Other systems: processor only"
          },
          {
            "Item": "NVIDIA GPU",
            "What the maker says": "Faster-Whisper; about 1.3 GB of NVIDIA libraries",
            "Limit": "Without them it uses the processor"
          },
          {
            "Item": "Speaker labels",
            "What the maker says": "Identify the speakers, Faster-Whisper only",
            "Limit": "A first draft, check by hand"
          },
          {
            "Item": "Languages",
            "What the maker says": "Spoken language or auto-detect",
            "Limit": "No language count stated"
          },
          {
            "Item": "Devices",
            "What the maker says": "Windows 7 to 11, macOS, Linux (website)",
            "Limit": "No mobile app listed"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**The handbook describes the Whisper engines as helper programs that run on your computer; according to it, auto-translate, text to speech and dubbing use online services.** PromptQuorum did not inspect the traffic, and the maker publishes no privacy policy or company details that PromptQuorum could find."
        ],
        "items": [
          "Audio to text: per the handbook, Whisper.cpp runs on the processor and Faster-Whisper can use an NVIDIA graphics card; models are downloaded inside the app. Where the engines and models are downloaded from was not checked.",
          "Auto translate: the handbook says it uses Google Translate and that an internet connection is required, and it advises reviewing machine translation.",
          "Text to speech and dubbing: the handbook says both use the ElevenLabs voice service, with your ElevenLabs API key entered in Settings; usage counts against your ElevenLabs quota.",
          "Opening media from a URL uses yt-dlp; check the site’s terms and the video’s copyright first. Help, Check for updates reports whether a newer version exists, per the handbook.",
          "Crash details are written to a log file on your computer, according to the handbook; you attach it yourself when reporting a bug on GitHub.",
          "No privacy policy, terms or imprint were found on the website, the README or the handbook, so the maker’s data handling beyond these descriptions is not stated.",
          "Voices in recordings are personal data and may be protected by copyright; transcribing, translating or dubbing other people’s recordings can require their consent. This is a general note, not legal advice, and you remain responsible for what you process."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Tero Subtitler vs. Alternatives",
        "content": [
          "These subtitle and transcription tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Tero Subtitler",
            "Pick it when": "You want an editor with optional Whisper audio to text",
            "Price": "Free (website)"
          },
          {
            "Tool": "[Subtitle Edit](/power-local-llm/subtitle-edit-review)",
            "Pick it when": "You want a subtitle editor with local and cloud translation",
            "Price": "Free"
          },
          {
            "Tool": "[Vibe](/power-local-llm/vibe-transcribe-review)",
            "Pick it when": "You mainly want transcripts, not a subtitle editor",
            "Price": "Free"
          },
          {
            "Tool": "[Buzz Captions](/power-local-llm/buzz-captions-review)",
            "Pick it when": "You want an app that transcribes and exports subtitles",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Tero Subtitler free?",
            "a": "Yes, according to the website: it is free under a single licence for all users, including work, hobby and teaching. The GitHub repository lists the Mozilla Public License 2.0, and the website invites optional donations."
          },
          {
            "q": "Which parts of Tero Subtitler need the internet?",
            "a": "According to the handbook: auto-translate (Google Translate), text to speech and dubbing (ElevenLabs with your API key) and opening media from a URL (yt-dlp). The handbook says the setup wizard and Settings download the helper programs and speech models inside the app. PromptQuorum did not test offline use."
          },
          {
            "q": "Does Tero Subtitler need a GPU?",
            "a": "No GPU requirement is stated. The handbook describes Whisper.cpp as running on the processor of any computer, with good speed on the smaller or quantized models, and Faster-Whisper as the faster option for NVIDIA graphics cards."
          },
          {
            "q": "Can Tero Subtitler label who is speaking?",
            "a": "Yes, with the Faster-Whisper engine: the handbook describes an Identify the speakers option that writes Speaker 1, Speaker 2 into the Actor field. It calls the result a first draft and notes that SubRip files have no field for it."
          },
          {
            "q": "Which subtitle formats does it support?",
            "a": "The README lists more than 45 formats, including SubRip, WebVTT, ASS, TTML, EBU STL and Netflix and iTunes Timed Text, plus import and export of Blu-ray SUP subtitles."
          },
          {
            "q": "What is the latest version of Tero Subtitler?",
            "a": "The latest numbered release on GitHub is 1.0.2.3, published on 18 September 2026, according to the [project Releases page](https://github.com/URUWorks/TeroSubtitler/releases) (checked 24 December 2026). GitHub flags it as a pre-release, and a rolling nightly build, 1.0.2.4, followed on 22 December 2026. PromptQuorum has not tested these versions."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Tero Subtitler suits subtitlers who want an open-source editor, free according to its website, with a waveform timeline, quality checks and optional Whisper audio to text running on their own computer, as the handbook describes.",
          "The reservations: PromptQuorum did not test transcription speed or quality, per the handbook auto-translate and text to speech are online services, GitHub flags every release as a pre-release, and PromptQuorum found no privacy policy from the maker and no company or country named on its pages."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Website](https://uruworks.net) — features, platforms and downloads.",
          "[GitHub](https://github.com/URUWorks/TeroSubtitler) — README and licence.",
          "[Releases](https://github.com/URUWorks/TeroSubtitler/releases) — version 1.0.2.3 and nightly builds.",
          "[Handbook](https://handbook.uruworks.net) — installation, audio to text, auto translate, text to speech and dubbing.",
          "[Commits](https://github.com/URUWorks/TeroSubtitler/commits/main) — last update of the main branch.",
          "[UW_WhisperCPP](https://github.com/URUWorks/UW_WhisperCPP) — the maker’s whisper.cpp builds and GPU support."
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
    "heroImage": "/images/tero-subtitler-review-hero-de.webp",
    "title": "Tero Subtitler im Test: Kostenloser Untertiteleditor mit Whisper",
    "seoTitle": "Tero Subtitler Test: Kostenloser Untertiteleditor",
    "intro": "Tero Subtitler ist ein Open-Source-Untertiteleditor für Windows, macOS und Linux von URUWorks, den die Website als kostenlos bezeichnet. Neben Bearbeiten, Timing und Konvertieren kann er Untertitel mit Whisper-Engines aus Audio erzeugen. Der Test behandelt das, den Datenfluss und Alternativen.",
    "metaDescription": "Tero Subtitler ist ein kostenloser Untertiteleditor für Windows, Mac und Linux mit optionaler Whisper-Texterkennung. Funktionen, Datenfluss, Grenzen.",
    "twitterDescription": "Tero Subtitler im Test: kostenloser Open-Source-Untertiteleditor mit optionaler Whisper-Texterkennung für Windows, Mac und Linux. Quellen geprüft, nicht praktisch getestet.",
    "audience": "Untertitler, Videoeditoren und Creator unter Windows, Mac oder Linux, die Untertitel in einem Editor timen, konvertieren und erzeugen möchten und wissen wollen, welche Funktionen laut den Seiten des Herstellers das Netz nutzen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tero subtitler review",
    "targetKeywords": [
      "tero subtitler test",
      "kostenloser untertiteleditor whisper",
      "open source untertiteleditor windows mac linux",
      "untertitel aus audio lokal erzeugen",
      "tero subtitler audio zu text"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Tero Subtitler ist ein Open-Source-Untertiteleditor für Windows, macOS und Linux, auf der Website als kostenlos beschrieben, der mit Whisper.cpp oder Faster-Whisper Untertitel aus Audio erzeugen kann; laut Handbuch laufen diese Engines auf Ihrem eigenen Rechner.** Laut Handbuch nutzen automatische Übersetzung und Sprachausgabe Online-Dienste. Der Quellcode liegt unter der Lizenz MPL-2.0 auf GitHub. Der Test beruht auf Website, Repository, Release-Seite und Handbuch, nicht auf praktischem Testen.",
    "quickAnswerTop": {
      "de": {
        "question": "Sendet Tero Subtitler meine Audiodaten in die Cloud?",
        "answer": "Für Audio zu Text beschreibt das Handbuch Whisper.cpp und Faster-Whisper als Hilfsprogramme, die Sie herunterladen und die auf dem Prozessor oder einer NVIDIA-Grafikkarte laufen. Laut Handbuch nutzt die automatische Übersetzung Google Translate und braucht eine Internetverbindung; Sprachausgabe und Dubbing nutzen den Dienst ElevenLabs mit Ihrem eigenen API-Schlüssel. PromptQuorum fand keine Datenschutzerklärung des Herstellers und hat den Netzwerkverkehr nicht untersucht.",
        "bullets": [
          "Kostenlos und Open Source, laut Website; GitHub nennt die Lizenz MPL-2.0.",
          "Windows, macOS und Linux; Whisper.cpp und Faster-Whisper für Audio zu Text.",
          "Gelesene aktuelle nummerierte Version: 1.0.2.3, veröffentlicht am 18. September 2026; Commits liefen bis 24. Dezember 2026."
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
        "label": "Tero Subtitler holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was Tero Subtitler kann",
        "anchor": "what-is-tero-subtitler"
      },
      {
        "label": "Engines und Grenzen",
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
            "text": "Tero Subtitler ist ein Open-Source-Untertiteleditor für Windows, macOS und Linux, laut Website kostenlos, dessen Audio-zu-Text-Werkzeug Whisper-Engines nutzt, die laut Handbuch auf Ihrem eigenen Rechner laufen."
          },
          {
            "type": "plain-terms",
            "text": "Sie öffnen ein Video, lassen die App eine Whisper-Engine und ein Modell herunterladen, erzeugen Untertitel mit Zeitmarken und bearbeiten, prüfen und konvertieren sie; laut Handbuch nutzen Übersetzung und Sprachausgabe Online-Dienste."
          }
        ],
        "items": [
          "Audio zu Text: Whisper.cpp oder Faster-Whisper als optionale Downloads; Sprecherkennung braucht laut Handbuch Faster-Whisper.",
          "Bearbeitung: Zeitleiste mit Wellenform, Schnitterkennung, Qualitätsprüfungen und mehr als 45 Untertitelformate, laut README.",
          "Online-Teile: Google Translate für die automatische Übersetzung; ElevenLabs für Sprachausgabe und Dubbing mit eigenem API-Schlüssel, laut Handbuch.",
          "Aussagen des Herstellers: Die Website nennt es kostenlos mit einer Lizenz für alle Nutzer; GitHub nennt MPL-2.0; eine Datenschutzerklärung wurde nicht gefunden.",
          "Gelesene aktuelle nummerierte Version: 1.0.2.3, veröffentlicht am 18. September 2026; am 22. Dezember 2026 folgte ein Nightly-Build."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Tero Subtitler bekommen",
        "content": [
          "**Laden Sie Tero Subtitler von der offiziellen Website herunter, die auf die GitHub-Release-Seite verlinkt.** Die aktuelle nummerierte Version enthält einen Windows-Installer und ein portables Zip, ein macOS-Zip mit der App und ein Linux-Zip."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[uruworks.net](https://uruworks.net)"
          },
          {
            "Angebot": "Downloads (alle Plattformen)",
            "Link": "[Tero-Subtitler-Releases](https://github.com/URUWorks/TeroSubtitler/releases)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Tero Subtitler auf GitHub](https://github.com/URUWorks/TeroSubtitler)"
          },
          {
            "Angebot": "Handbuch",
            "Link": "[handbook.uruworks.net](https://handbook.uruworks.net)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "Auf Website, README und Handbuch keine gefunden"
          }
        ],
        "note": "Laut Handbuch kann der Windows-Installer die optionalen Hilfsprogramme herunterladen, und ein Assistent beim ersten Start bietet an, den Rest zu installieren. GitHub kennzeichnet jede Version des Projekts als Vorabversion; zusätzlich veröffentlicht das Projekt fortlaufende Nightly-Builds."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Tero Subtitler"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Tero Subtitler": "1.0.2.3 (aktuelle nummerierte Version)"
          },
          {
            "Merkmal": "Veröffentlicht",
            "Tero Subtitler": "18. September 2026"
          },
          {
            "Merkmal": "Nightly-Build",
            "Tero Subtitler": "1.0.2.4, 22. Dezember 2026"
          },
          {
            "Merkmal": "Letzter Commit",
            "Tero Subtitler": "24. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Tero Subtitler": "MPL-2.0 (GitHub)"
          },
          {
            "Merkmal": "Plattform",
            "Tero Subtitler": "Windows, macOS, Linux"
          },
          {
            "Merkmal": "Audio zu Text",
            "Tero Subtitler": "Whisper-Engines, auf dem Rechner (Handbuch)"
          },
          {
            "Merkmal": "Übersetzung und Stimme",
            "Tero Subtitler": "Online: Google, ElevenLabs (Handbuch)"
          },
          {
            "Merkmal": "Preis",
            "Tero Subtitler": "Kostenlos (Website)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-tero-subtitler",
        "title": "Was Tero Subtitler kann",
        "content": [
          "**Tero Subtitler ist ein Desktop-Editor zum Erstellen, Timen, Prüfen und Konvertieren von Untertiteln.** Die README nennt eine Zeitleiste mit Wellenform und eingebauter Schnitterkennung, Suchen und Ersetzen, Auto-Backup, Übersetzungsspeicher, Qualitätskontrolle und Validierung sowie mehr als 45 Untertitelformate.",
          "Das Audio-zu-Text-Werkzeug (Medien, Audio zu Text) erzeugt aus einer Video- oder Audiodatei mit Whisper.cpp oder Faster-Whisper Untertitel. Das Handbuch nennt Optionen für die gesprochene Sprache oder Spracherkennung, intelligente Segmentierung nach Lesegeschwindigkeits-Regeln, eine Übersetzung ins Englische und Sprecherkennung mit Faster-Whisper.",
          "Weitere Werkzeuge laut README: Import und Export von Blu-ray-SUP-Untertiteln mit Tesseract-OCR, Stapelkonvertierung, Video mit eingebrannten Untertiteln, Sprachausgabe und Video-Dubbing über ElevenLabs sowie das Öffnen von Medien per URL mit yt-dlp. Der Editor kann auch ein reines Text-Transkript auf das Audio timen."
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "Engines und Grenzen",
        "content": [
          "**Der Editor selbst enthält kein Sprachmodell; die beiden Whisper-Engines und ihre Modelle sind laut Handbuch getrennte Downloads.**"
        ],
        "columns": [
          "Punkt",
          "Laut Hersteller",
          "Grenze"
        ],
        "rows": [
          {
            "Punkt": "Engines",
            "Laut Hersteller": "Whisper.cpp (jeder Rechner); Faster-Whisper (NVIDIA)",
            "Grenze": "Optional, Download in der App"
          },
          {
            "Punkt": "Modelle",
            "Laut Hersteller": "tiny (ca. 75 MB) bis large-v3 (1,5 bis 3 GB)",
            "Grenze": "Genauigkeit hier nicht getestet"
          },
          {
            "Punkt": "Whisper.cpp-GPU",
            "Laut Hersteller": "Vulkan (Windows, Linux x64), Metal (Apple Silicon)",
            "Grenze": "Andere Systeme: nur Prozessor"
          },
          {
            "Punkt": "NVIDIA-GPU",
            "Laut Hersteller": "Faster-Whisper; ca. 1,3 GB NVIDIA-Bibliotheken",
            "Grenze": "Ohne sie läuft es auf dem Prozessor"
          },
          {
            "Punkt": "Sprecherlabels",
            "Laut Hersteller": "Sprecher erkennen, nur mit Faster-Whisper",
            "Grenze": "Erster Entwurf, manuell prüfen"
          },
          {
            "Punkt": "Sprachen",
            "Laut Hersteller": "Gesprochene Sprache oder Auto-Erkennung",
            "Grenze": "Keine Sprachanzahl genannt"
          },
          {
            "Punkt": "Geräte",
            "Laut Hersteller": "Windows 7 bis 11, macOS, Linux (Website)",
            "Grenze": "Keine mobile App genannt"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Das Handbuch beschreibt die Whisper-Engines als Hilfsprogramme, die auf Ihrem Rechner laufen; laut Handbuch nutzen automatische Übersetzung, Sprachausgabe und Dubbing Online-Dienste.** PromptQuorum hat den Datenverkehr nicht untersucht, und der Hersteller veröffentlicht keine Datenschutzerklärung und keine Firmenangaben, die PromptQuorum finden konnte."
        ],
        "items": [
          "Audio zu Text: Laut Handbuch läuft Whisper.cpp auf dem Prozessor und Faster-Whisper kann eine NVIDIA-Grafikkarte nutzen; Modelle werden in der App heruntergeladen. Woher Engines und Modelle geladen werden, wurde nicht geprüft.",
          "Automatische Übersetzung: Laut Handbuch nutzt sie Google Translate und braucht eine Internetverbindung; das Handbuch rät, maschinelle Übersetzungen zu prüfen.",
          "Sprachausgabe und Dubbing: Laut Handbuch nutzen beide den Stimmdienst ElevenLabs, mit Ihrem ElevenLabs-API-Schlüssel in den Einstellungen; die Nutzung zählt auf Ihr ElevenLabs-Kontingent.",
          "Das Öffnen von Medien per URL nutzt yt-dlp; prüfen Sie vorher die Bedingungen der Seite und das Urheberrecht am Video. Hilfe, Nach Updates suchen zeigt laut Handbuch, ob es eine neuere Version gibt.",
          "Absturzdetails werden laut Handbuch in eine Protokolldatei auf Ihrem Rechner geschrieben; Sie hängen sie selbst an, wenn Sie einen Fehler auf GitHub melden.",
          "Auf Website, README und Handbuch wurden weder Datenschutzerklärung noch Nutzungsbedingungen noch Impressum gefunden; der Umgang des Herstellers mit Daten über diese Beschreibungen hinaus ist daher nicht dokumentiert.",
          "Stimmen in Aufnahmen sind personenbezogene Daten und können urheberrechtlich geschützt sein; das Transkribieren, Übersetzen oder Dubben fremder Aufnahmen kann deren Einwilligung erfordern. Das ist ein allgemeiner Hinweis, keine Rechtsberatung, und Sie bleiben für das verantwortlich, was Sie verarbeiten."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Tero Subtitler im Vergleich",
        "content": [
          "Diese Untertitel- und Transkriptions-Tools stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "Tero Subtitler",
            "Wählen, wenn": "Sie wollen einen Editor mit optionalem Whisper",
            "Preis": "Kostenlos (Website)"
          },
          {
            "Tool": "[Subtitle Edit](/de/power-local-llm/subtitle-edit-review)",
            "Wählen, wenn": "Sie wollen einen Untertiteleditor mit lokaler und Cloud-Übersetzung",
            "Preis": "Kostenlos"
          },
          {
            "Tool": "[Vibe](/de/power-local-llm/vibe-transcribe-review)",
            "Wählen, wenn": "Sie wollen vor allem Transkripte, keinen Untertiteleditor",
            "Preis": "Kostenlos"
          },
          {
            "Tool": "[Buzz Captions](/de/power-local-llm/buzz-captions-review)",
            "Wählen, wenn": "Sie wollen eine App, die transkribiert und Untertitel exportiert",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Tero Subtitler kostenlos?",
            "a": "Ja, laut Website: kostenlos unter einer einzigen Lizenz für alle Nutzer, auch für Arbeit, Hobby und Lehre. Das GitHub-Repository nennt die Mozilla Public License 2.0, und die Website bittet um freiwillige Spenden."
          },
          {
            "q": "Welche Teile von Tero Subtitler brauchen das Internet?",
            "a": "Laut Handbuch: die automatische Übersetzung (Google Translate), Sprachausgabe und Dubbing (ElevenLabs mit Ihrem API-Schlüssel) und das Öffnen von Medien per URL (yt-dlp). Das Handbuch sagt, dass der Einrichtungsassistent und die Einstellungen die Hilfsprogramme und Sprachmodelle in der App herunterladen. PromptQuorum hat die Offline-Nutzung nicht getestet."
          },
          {
            "q": "Braucht Tero Subtitler eine GPU?",
            "a": "Eine GPU-Pflicht wird nicht genannt. Das Handbuch beschreibt Whisper.cpp als Lösung für jeden Rechner, die auf dem Prozessor läuft und mit kleineren oder quantisierten Modellen eine gute Geschwindigkeit erreicht, und Faster-Whisper als schnellere Option für NVIDIA-Grafikkarten."
          },
          {
            "q": "Kann Tero Subtitler erkennen, wer spricht?",
            "a": "Ja, mit der Engine Faster-Whisper: Das Handbuch beschreibt die Option Sprecher erkennen, die Sprecher 1, Sprecher 2 in das Feld Akteur schreibt. Es nennt das Ergebnis einen ersten Entwurf und weist darauf hin, dass SubRip-Dateien dafür kein Feld haben."
          },
          {
            "q": "Welche Untertitelformate werden unterstützt?",
            "a": "Die README nennt mehr als 45 Formate, darunter SubRip, WebVTT, ASS, TTML, EBU STL sowie Netflix und iTunes Timed Text, außerdem Import und Export von Blu-ray-SUP-Untertiteln."
          },
          {
            "q": "Welche Version von Tero Subtitler ist die aktuelle?",
            "a": "Die aktuelle nummerierte Version auf GitHub ist 1.0.2.3, veröffentlicht am 18. September 2026, laut [Releases-Seite des Projekts](https://github.com/URUWorks/TeroSubtitler/releases) (geprüft am 24. Dezember 2026). GitHub kennzeichnet sie als Vorabversion, und am 22. Dezember 2026 folgte ein fortlaufender Nightly-Build, 1.0.2.4. PromptQuorum hat diese Versionen nicht getestet."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Tero Subtitler eignet sich für Untertitler, die einen Open-Source-Editor mit Wellenform-Zeitleiste, Qualitätsprüfungen und optionalem Whisper-Audio-zu-Text auf dem eigenen Rechner wollen, laut Website kostenlos und wie es das Handbuch beschreibt.",
          "Die Vorbehalte: PromptQuorum hat weder Transkriptionsgeschwindigkeit noch -qualität getestet, laut Handbuch sind automatische Übersetzung und Sprachausgabe Online-Dienste, GitHub kennzeichnet jede Version als Vorabversion, und PromptQuorum fand weder eine Datenschutzerklärung des Herstellers noch Firma oder Land auf dessen Seiten."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Website](https://uruworks.net) — Funktionen, Plattformen und Downloads.",
          "[GitHub](https://github.com/URUWorks/TeroSubtitler) — README und Lizenz.",
          "[Releases](https://github.com/URUWorks/TeroSubtitler/releases) — Version 1.0.2.3 und Nightly-Builds.",
          "[Handbook](https://handbook.uruworks.net) — Installation, Audio zu Text, automatische Übersetzung, Sprachausgabe und Dubbing.",
          "[Commits](https://github.com/URUWorks/TeroSubtitler/commits/main) — letztes Update des Hauptzweigs.",
          "[UW_WhisperCPP](https://github.com/URUWorks/UW_WhisperCPP) — whisper.cpp-Builds des Herstellers und GPU-Unterstützung."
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
    "heroImage": "/images/tero-subtitler-review-hero-es.webp",
    "title": "Reseña de Tero Subtitler: editor de subtítulos gratuito con Whisper",
    "seoTitle": "Reseña de Tero Subtitler: editor de subtítulos gratis",
    "intro": "Tero Subtitler es un editor de subtítulos de código abierto para Windows, macOS y Linux, de URUWorks, que su sitio web califica de gratuito. Además de editar, sincronizar y convertir subtítulos, puede generarlos a partir de audio con motores Whisper. Esta reseña cubre eso, el flujo de datos y las alternativas.",
    "metaDescription": "Tero Subtitler es un editor de subtítulos gratuito para Windows, Mac y Linux con audio a texto Whisper opcional. Funciones, datos y límites.",
    "twitterDescription": "Reseña de Tero Subtitler: editor de subtítulos gratuito y de código abierto con audio a texto Whisper opcional en Windows, Mac y Linux. Fuentes revisadas, sin pruebas prácticas.",
    "audience": "Subtituladores, editores de vídeo y creadores en Windows, Mac o Linux que quieren sincronizar, convertir y generar subtítulos en un solo editor y saber qué funciones usan la red según las páginas del fabricante.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tero subtitler review",
    "targetKeywords": [
      "reseña tero subtitler",
      "editor de subtítulos gratuito whisper",
      "editor de subtítulos código abierto windows mac linux",
      "generar subtítulos desde audio en local",
      "tero subtitler audio a texto"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Tero Subtitler es un editor de subtítulos de código abierto para Windows, macOS y Linux, descrito como gratuito en su sitio web, que puede generar subtítulos a partir de audio con los motores Whisper.cpp o Faster-Whisper, que el manual describe como ejecutados en tu propio equipo.** Según el manual, la traducción automática y el texto a voz usan servicios en línea. El código fuente está publicado en GitHub con licencia MPL-2.0. Esta reseña se basa en el sitio web, el repositorio, la página de versiones y el manual, no en pruebas prácticas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Tero Subtitler envía mi audio a la nube?",
        "answer": "Para audio a texto, el manual describe Whisper.cpp y Faster-Whisper como programas auxiliares que descargas y que se ejecutan en el procesador o en una tarjeta gráfica NVIDIA. Según el manual, la traducción automática usa Google Translate y necesita conexión a internet, y el texto a voz y el doblaje usan el servicio ElevenLabs con tu propia clave de API. PromptQuorum no encontró una política de privacidad del fabricante y no inspeccionó el tráfico de red.",
        "bullets": [
          "Gratuito y de código abierto, según el sitio web; GitHub indica la licencia MPL-2.0.",
          "Windows, macOS y Linux; motores Whisper.cpp y Faster-Whisper para audio a texto.",
          "Última versión numerada leída: 1.0.2.3, publicada el 18 de septiembre de 2026; hubo commits el 24 de diciembre de 2026."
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
        "label": "Obtener Tero Subtitler",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace Tero Subtitler",
        "anchor": "what-is-tero-subtitler"
      },
      {
        "label": "Motores y límites",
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
            "text": "Tero Subtitler es un editor de subtítulos de escritorio y de código abierto para Windows, macOS y Linux, gratuito según su sitio web, cuya herramienta de audio a texto usa motores Whisper que, según su manual, se ejecutan en tu propio equipo."
          },
          {
            "type": "plain-terms",
            "text": "Abres un vídeo, dejas que la app descargue un motor Whisper y un modelo, generas subtítulos con tiempos y luego los editas, revisas y conviertes; según el manual, la traducción y el texto a voz usan servicios en línea."
          }
        ],
        "items": [
          "Audio a texto: Whisper.cpp o Faster-Whisper como descargas opcionales; las etiquetas de hablante necesitan Faster-Whisper, según el manual.",
          "Edición: línea de tiempo con forma de onda, detección de cambios de plano, controles de calidad y más de 45 formatos de subtítulos, según el README.",
          "Partes en línea: Google Translate para la traducción automática; ElevenLabs para texto a voz y doblaje con tu propia clave de API, según el manual.",
          "Declaraciones del fabricante: el sitio web lo llama gratuito con una licencia para todos los usuarios; GitHub indica MPL-2.0; no se encontró una política de privacidad.",
          "Última versión numerada leída: 1.0.2.3, publicada el 18 de septiembre de 2026; el 22 de diciembre de 2026 siguió una compilación nightly."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener Tero Subtitler",
        "content": [
          "**Descarga Tero Subtitler desde el sitio web oficial, que enlaza con la página de versiones de GitHub.** La última versión numerada incluye un instalador de Windows y un zip portátil, un zip de macOS con la app y un zip de Linux."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[uruworks.net](https://uruworks.net)"
          },
          {
            "Elemento": "Descargas (todas las plataformas)",
            "Enlace": "[Versiones de Tero Subtitler](https://github.com/URUWorks/TeroSubtitler/releases)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Tero Subtitler en GitHub](https://github.com/URUWorks/TeroSubtitler)"
          },
          {
            "Elemento": "Manual",
            "Enlace": "[handbook.uruworks.net](https://handbook.uruworks.net)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "No se encontró en el sitio web, el README ni el manual"
          }
        ],
        "note": "Según el manual, el instalador de Windows puede descargar los programas auxiliares opcionales y un asistente de primer inicio ofrece instalar el resto. GitHub marca todas las versiones del proyecto como preliminares, y el proyecto publica además compilaciones nightly continuas."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Tero Subtitler"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Tero Subtitler": "1.0.2.3 (última versión numerada)"
          },
          {
            "Atributo": "Publicada",
            "Tero Subtitler": "18 de septiembre de 2026"
          },
          {
            "Atributo": "Compilación nightly",
            "Tero Subtitler": "1.0.2.4, 22 de diciembre de 2026"
          },
          {
            "Atributo": "Último commit",
            "Tero Subtitler": "24 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Tero Subtitler": "MPL-2.0 (GitHub)"
          },
          {
            "Atributo": "Plataforma",
            "Tero Subtitler": "Windows, macOS, Linux"
          },
          {
            "Atributo": "Audio a texto",
            "Tero Subtitler": "Motores Whisper, en el equipo (manual)"
          },
          {
            "Atributo": "Traducción y voz",
            "Tero Subtitler": "En línea: Google, ElevenLabs (manual)"
          },
          {
            "Atributo": "Precio",
            "Tero Subtitler": "Gratis (sitio web)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-tero-subtitler",
        "title": "Qué hace Tero Subtitler",
        "content": [
          "**Tero Subtitler es un editor de escritorio para crear, sincronizar, revisar y convertir subtítulos.** El README menciona una línea de tiempo con forma de onda y detección de cambios de plano integrada, buscar y reemplazar, copia de seguridad automática, memoria de traducción, herramientas de control de calidad y validación, y más de 45 formatos de subtítulos.",
          "La herramienta de audio a texto (Medio, Audio a texto) genera subtítulos desde un archivo de vídeo o audio con Whisper.cpp o Faster-Whisper. El manual enumera opciones para el idioma hablado o la detección automática, una segmentación inteligente que sigue reglas de velocidad de lectura, traducción al inglés e identificación de hablantes con Faster-Whisper.",
          "Otras herramientas citadas por el README: importar y exportar subtítulos Blu-ray SUP con OCR de Tesseract, conversión por lotes, vídeo con subtítulos incrustados, texto a voz y doblaje de vídeo mediante ElevenLabs, y abrir medios desde una URL con yt-dlp. El editor también puede sincronizar con el audio una transcripción en texto plano."
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "Motores y límites",
        "content": [
          "**El editor no incluye ningún modelo de voz; según el manual, los dos motores Whisper y sus modelos son descargas aparte.**"
        ],
        "columns": [
          "Elemento",
          "Según el fabricante",
          "Límite"
        ],
        "rows": [
          {
            "Elemento": "Motores",
            "Según el fabricante": "Whisper.cpp (cualquier equipo); Faster-Whisper (NVIDIA)",
            "Límite": "Opcional, se descarga en la app"
          },
          {
            "Elemento": "Modelos",
            "Según el fabricante": "tiny (unos 75 MB) a large-v3 (1.5 a 3 GB)",
            "Límite": "Precisión no probada aquí"
          },
          {
            "Elemento": "GPU de Whisper.cpp",
            "Según el fabricante": "Vulkan (Windows, Linux x64), Metal (Apple silicon)",
            "Límite": "Otros sistemas: solo procesador"
          },
          {
            "Elemento": "GPU NVIDIA",
            "Según el fabricante": "Faster-Whisper; unos 1.3 GB de bibliotecas NVIDIA",
            "Límite": "Sin ellas usa el procesador"
          },
          {
            "Elemento": "Etiquetas de hablante",
            "Según el fabricante": "Identificar hablantes, solo Faster-Whisper",
            "Límite": "Borrador, revisa a mano"
          },
          {
            "Elemento": "Idiomas",
            "Según el fabricante": "Idioma hablado o detección automática",
            "Límite": "No indica cuántos idiomas"
          },
          {
            "Elemento": "Dispositivos",
            "Según el fabricante": "Windows 7 a 11, macOS, Linux (sitio web)",
            "Límite": "No lista app móvil"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**El manual describe los motores Whisper como programas auxiliares que se ejecutan en tu equipo; según el manual, la traducción automática, el texto a voz y el doblaje usan servicios en línea.** PromptQuorum no inspeccionó el tráfico, y el fabricante no publica una política de privacidad ni datos de empresa que PromptQuorum haya podido encontrar."
        ],
        "items": [
          "Audio a texto: según el manual, Whisper.cpp se ejecuta en el procesador y Faster-Whisper puede usar una tarjeta gráfica NVIDIA; los modelos se descargan dentro de la app. No se comprobó de dónde se descargan los motores y los modelos.",
          "Traducción automática: el manual dice que usa Google Translate y que requiere conexión a internet, y aconseja revisar la traducción automática.",
          "Texto a voz y doblaje: el manual dice que ambos usan el servicio de voces ElevenLabs, con tu clave de API de ElevenLabs introducida en Ajustes; el uso cuenta contra tu cuota de ElevenLabs.",
          "Abrir medios desde una URL usa yt-dlp; revisa antes las condiciones del sitio y los derechos de autor del vídeo. Ayuda, Buscar actualizaciones indica si existe una versión más reciente, según el manual.",
          "Los detalles de los fallos se escriben en un archivo de registro en tu equipo, según el manual; lo adjuntas tú mismo al informar de un error en GitHub.",
          "No se encontró política de privacidad, términos ni aviso legal en el sitio web, el README ni el manual, así que el tratamiento de datos del fabricante más allá de estas descripciones no está indicado.",
          "Las voces de las grabaciones son datos personales y pueden estar protegidas por derechos de autor; transcribir, traducir o doblar grabaciones ajenas puede requerir el consentimiento de esas personas. Es una nota general, no asesoramiento jurídico, y sigues siendo responsable de lo que procesas."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Tero Subtitler frente a alternativas",
        "content": [
          "Estas herramientas de subtitulado y transcripción también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela cuando",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Tero Subtitler",
            "Elígela cuando": "Quieres un editor con audio a texto Whisper opcional",
            "Precio": "Gratis (sitio web)"
          },
          {
            "Herramienta": "[Subtitle Edit](/es/power-local-llm/subtitle-edit-review)",
            "Elígela cuando": "Quieres un editor con traducción local y en la nube",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Vibe](/es/power-local-llm/vibe-transcribe-review)",
            "Elígela cuando": "Quieres sobre todo transcripciones, no un editor de subtítulos",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Buzz Captions](/es/power-local-llm/buzz-captions-review)",
            "Elígela cuando": "Quieres una app que transcribe y exporta subtítulos",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Tero Subtitler es gratuito?",
            "a": "Sí, según el sitio web: es gratuito con una única licencia para todos los usuarios, incluido el trabajo, el ocio y la enseñanza. El repositorio de GitHub indica la Mozilla Public License 2.0, y el sitio web invita a donaciones opcionales."
          },
          {
            "q": "¿Qué partes de Tero Subtitler necesitan internet?",
            "a": "Según el manual: la traducción automática (Google Translate), el texto a voz y el doblaje (ElevenLabs con tu clave de API) y abrir medios desde una URL (yt-dlp). El manual dice que el asistente de configuración y los Ajustes descargan los programas auxiliares y los modelos de voz dentro de la app. PromptQuorum no probó el uso sin conexión."
          },
          {
            "q": "¿Tero Subtitler necesita una GPU?",
            "a": "No se indica ningún requisito de GPU. El manual describe Whisper.cpp como una opción para cualquier equipo que se ejecuta en el procesador, con buena velocidad en los modelos pequeños o cuantizados, y Faster-Whisper como la opción más rápida para tarjetas gráficas NVIDIA."
          },
          {
            "q": "¿Tero Subtitler puede etiquetar quién habla?",
            "a": "Sí, con el motor Faster-Whisper: el manual describe una opción Identificar hablantes que escribe Hablante 1, Hablante 2 en el campo Actor. Llama al resultado un primer borrador y señala que los archivos SubRip no tienen campo para ello."
          },
          {
            "q": "¿Qué formatos de subtítulos admite?",
            "a": "El README enumera más de 45 formatos, entre ellos SubRip, WebVTT, ASS, TTML, EBU STL y Netflix e iTunes Timed Text, además de importar y exportar subtítulos Blu-ray SUP."
          },
          {
            "q": "¿Cuál es la última versión de Tero Subtitler?",
            "a": "La última versión numerada en GitHub es la 1.0.2.3, publicada el 18 de septiembre de 2026, según la [página de versiones del proyecto](https://github.com/URUWorks/TeroSubtitler/releases) (comprobada el 24 de diciembre de 2026). GitHub la marca como preliminar, y el 22 de diciembre de 2026 siguió una compilación nightly continua, la 1.0.2.4. PromptQuorum no ha probado estas versiones."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Tero Subtitler encaja con subtituladores que quieren un editor de código abierto, gratuito según su sitio web, con línea de tiempo de forma de onda, controles de calidad y audio a texto Whisper opcional en su propio equipo, como describe el manual.",
          "Las reservas: PromptQuorum no probó la velocidad ni la calidad de la transcripción, según el manual la traducción automática y el texto a voz son servicios en línea, GitHub marca todas las versiones como preliminares, y PromptQuorum no encontró una política de privacidad del fabricante ni una empresa o un país nombrados en sus páginas."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Website](https://uruworks.net) — funciones, plataformas y descargas.",
          "[GitHub](https://github.com/URUWorks/TeroSubtitler) — README y licencia.",
          "[Releases](https://github.com/URUWorks/TeroSubtitler/releases) — versión 1.0.2.3 y compilaciones nightly.",
          "[Handbook](https://handbook.uruworks.net) — instalación, audio a texto, traducción automática, texto a voz y doblaje.",
          "[Commits](https://github.com/URUWorks/TeroSubtitler/commits/main) — última actualización de la rama principal.",
          "[UW_WhisperCPP](https://github.com/URUWorks/UW_WhisperCPP) — compilaciones de whisper.cpp del fabricante y compatibilidad con GPU."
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
    "heroImage": "/images/tero-subtitler-review-hero-fr.webp",
    "title": "Test de Tero Subtitler : éditeur de sous-titres gratuit avec Whisper",
    "seoTitle": "Test de Tero Subtitler : éditeur de sous-titres gratuit",
    "intro": "Tero Subtitler est un éditeur de sous-titres libre pour Windows, macOS et Linux, signé URUWorks, que son site web présente comme gratuit. Outre l’édition, le calage et la conversion des sous-titres, il peut en générer à partir de l’audio avec des moteurs Whisper. Ce test couvre cela, le flux de données et les alternatives.",
    "metaDescription": "Tero Subtitler est un éditeur de sous-titres gratuit pour Windows, Mac et Linux, avec audio vers texte Whisper facultatif. Fonctions, données, limites.",
    "twitterDescription": "Test de Tero Subtitler : éditeur de sous-titres libre et gratuit avec audio vers texte Whisper facultatif sous Windows, Mac et Linux. Sources vérifiées, non testé en pratique.",
    "audience": "Sous-titreurs, monteurs vidéo et créateurs sous Windows, Mac ou Linux qui veulent caler, convertir et générer des sous-titres dans un seul éditeur, et savoir quelles fonctions utilisent le réseau selon les pages de l’éditeur.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tero subtitler review",
    "targetKeywords": [
      "test tero subtitler",
      "éditeur de sous-titres gratuit whisper",
      "éditeur de sous-titres open source windows mac linux",
      "générer des sous-titres à partir de l’audio en local",
      "tero subtitler audio vers texte"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Tero Subtitler est un éditeur de sous-titres libre pour Windows, macOS et Linux, présenté comme gratuit sur son site web, capable de générer des sous-titres à partir de l’audio avec les moteurs Whisper.cpp ou Faster-Whisper, que le manuel décrit comme exécutés sur votre propre ordinateur.** Selon le manuel, la traduction automatique et la synthèse vocale passent par des services en ligne. Le code source est publié sur GitHub sous licence MPL-2.0. Ce test s’appuie sur le site web, le dépôt, la page des versions et le manuel, pas sur un test pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "Tero Subtitler envoie-t-il mon audio dans le cloud ?",
        "answer": "Pour l’audio vers texte, le manuel décrit Whisper.cpp et Faster-Whisper comme des programmes auxiliaires que vous téléchargez et qui s’exécutent sur le processeur ou sur une carte graphique NVIDIA. Selon le manuel, la traduction automatique utilise Google Translate et exige une connexion internet, et la synthèse vocale et le doublage utilisent le service ElevenLabs avec votre propre clé d’API. PromptQuorum n’a trouvé aucune politique de confidentialité de l’éditeur et n’a pas inspecté le trafic réseau.",
        "bullets": [
          "Gratuit et libre, selon le site web ; GitHub indique la licence MPL-2.0.",
          "Windows, macOS et Linux ; moteurs Whisper.cpp et Faster-Whisper pour l’audio vers texte.",
          "Dernière version numérotée lue : 1.0.2.3, publiée le 18 septembre 2026 ; des commits ont suivi le 24 décembre 2026."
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
        "label": "Obtenir Tero Subtitler",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait Tero Subtitler",
        "anchor": "what-is-tero-subtitler"
      },
      {
        "label": "Moteurs et limites",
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
            "text": "Tero Subtitler est un éditeur de sous-titres de bureau et libre pour Windows, macOS et Linux, gratuit selon son site web, dont l’outil audio vers texte utilise des moteurs Whisper qui, selon son manuel, s’exécutent sur votre propre ordinateur."
          },
          {
            "type": "plain-terms",
            "text": "Vous ouvrez une vidéo, laissez l’application télécharger un moteur Whisper et un modèle, générez des sous-titres horodatés, puis les modifiez, les contrôlez et les convertissez ; selon le manuel, la traduction et la synthèse vocale passent par des services en ligne."
          }
        ],
        "items": [
          "Audio vers texte : Whisper.cpp ou Faster-Whisper en téléchargements facultatifs ; les étiquettes de locuteur exigent Faster-Whisper, selon le manuel.",
          "Édition : timeline avec forme d’onde, détection des changements de plan, contrôles qualité et plus de 45 formats de sous-titres, selon le README.",
          "Parties en ligne : Google Translate pour la traduction automatique ; ElevenLabs pour la synthèse vocale et le doublage avec votre propre clé d’API, selon le manuel.",
          "Déclarations de l’éditeur : le site web le dit gratuit avec une licence unique pour tous les utilisateurs ; GitHub indique MPL-2.0 ; aucune politique de confidentialité n’a été trouvée.",
          "Dernière version numérotée lue : 1.0.2.3, publiée le 18 septembre 2026 ; une version nightly a suivi le 22 décembre 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Tero Subtitler",
        "content": [
          "**Téléchargez Tero Subtitler depuis le site web officiel, qui renvoie vers la page des versions GitHub.** La dernière version numérotée propose un installateur Windows et un zip portable, un zip macOS avec l’application et un zip Linux."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[uruworks.net](https://uruworks.net)"
          },
          {
            "Élément": "Téléchargements (toutes plateformes)",
            "Lien": "[Versions de Tero Subtitler](https://github.com/URUWorks/TeroSubtitler/releases)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Tero Subtitler sur GitHub](https://github.com/URUWorks/TeroSubtitler)"
          },
          {
            "Élément": "Manuel",
            "Lien": "[handbook.uruworks.net](https://handbook.uruworks.net)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "Aucune trouvée sur le site, le README ni le manuel"
          }
        ],
        "note": "Selon le manuel, l’installateur Windows peut télécharger les programmes auxiliaires facultatifs et un assistant de premier lancement propose d’installer le reste. GitHub signale toutes les versions du projet comme préversions, et le projet publie aussi des versions nightly en continu."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Tero Subtitler"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Tero Subtitler": "1.0.2.3 (dernière version numérotée)"
          },
          {
            "Critère": "Publication",
            "Tero Subtitler": "18 septembre 2026"
          },
          {
            "Critère": "Version nightly",
            "Tero Subtitler": "1.0.2.4, 22 décembre 2026"
          },
          {
            "Critère": "Dernier commit",
            "Tero Subtitler": "24 décembre 2026"
          },
          {
            "Critère": "Licence",
            "Tero Subtitler": "MPL-2.0 (GitHub)"
          },
          {
            "Critère": "Plateforme",
            "Tero Subtitler": "Windows, macOS, Linux"
          },
          {
            "Critère": "Audio vers texte",
            "Tero Subtitler": "Moteurs Whisper, sur l’ordinateur (manuel)"
          },
          {
            "Critère": "Traduction et voix",
            "Tero Subtitler": "En ligne : Google, ElevenLabs (manuel)"
          },
          {
            "Critère": "Prix",
            "Tero Subtitler": "Gratuit (site web)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-tero-subtitler",
        "title": "Ce que fait Tero Subtitler",
        "content": [
          "**Tero Subtitler est un éditeur de bureau pour créer, caler, contrôler et convertir des sous-titres.** Le README cite une timeline avec forme d’onde et détection intégrée des changements de plan, la recherche et le remplacement, la sauvegarde automatique, une mémoire de traduction, des outils de contrôle qualité et de validation, et plus de 45 formats de sous-titres.",
          "L’outil audio vers texte (Média, Audio vers texte) génère des sous-titres à partir d’un fichier vidéo ou audio avec Whisper.cpp ou Faster-Whisper. Le manuel liste des options pour la langue parlée ou la détection automatique, une segmentation intelligente qui suit des règles de vitesse de lecture, une traduction vers l’anglais et l’identification des locuteurs avec Faster-Whisper.",
          "Autres outils cités par le README : import et export de sous-titres Blu-ray SUP avec l’OCR Tesseract, conversion par lots, vidéo avec sous-titres incrustés, synthèse vocale et doublage vidéo via ElevenLabs, et ouverture de médias depuis une URL avec yt-dlp. L’éditeur peut aussi caler sur l’audio une transcription en texte brut."
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "Moteurs et limites",
        "content": [
          "**L’éditeur lui-même ne contient aucun modèle vocal ; selon le manuel, les deux moteurs Whisper et leurs modèles sont des téléchargements séparés.**"
        ],
        "columns": [
          "Élément",
          "Selon l’éditeur",
          "Limite"
        ],
        "rows": [
          {
            "Élément": "Moteurs",
            "Selon l’éditeur": "Whisper.cpp (tout ordinateur) ; Faster-Whisper (NVIDIA)",
            "Limite": "Facultatif, téléchargé dans l’app"
          },
          {
            "Élément": "Modèles",
            "Selon l’éditeur": "tiny (environ 75 Mo) à large-v3 (1.5 à 3 Go)",
            "Limite": "Précision non testée ici"
          },
          {
            "Élément": "GPU de Whisper.cpp",
            "Selon l’éditeur": "Vulkan (Windows, Linux x64), Metal (Apple silicon)",
            "Limite": "Autres systèmes : processeur seul"
          },
          {
            "Élément": "GPU NVIDIA",
            "Selon l’éditeur": "Faster-Whisper ; environ 1.3 Go de bibliothèques NVIDIA",
            "Limite": "Sans elles, il utilise le processeur"
          },
          {
            "Élément": "Étiquettes de locuteur",
            "Selon l’éditeur": "Identifier les locuteurs, Faster-Whisper seul",
            "Limite": "Premier jet, à vérifier à la main"
          },
          {
            "Élément": "Langues",
            "Selon l’éditeur": "Langue parlée ou détection automatique",
            "Limite": "Nombre de langues non indiqué"
          },
          {
            "Élément": "Appareils",
            "Selon l’éditeur": "Windows 7 à 11, macOS, Linux (site web)",
            "Limite": "Aucune app mobile listée"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Le manuel décrit les moteurs Whisper comme des programmes auxiliaires qui s’exécutent sur votre ordinateur ; selon le manuel, la traduction automatique, la synthèse vocale et le doublage passent par des services en ligne.** PromptQuorum n’a pas inspecté le trafic, et l’éditeur ne publie ni politique de confidentialité ni informations sur l’entreprise que PromptQuorum ait pu trouver."
        ],
        "items": [
          "Audio vers texte : selon le manuel, Whisper.cpp s’exécute sur le processeur et Faster-Whisper peut utiliser une carte graphique NVIDIA ; les modèles sont téléchargés dans l’app. L’origine des téléchargements des moteurs et des modèles n’a pas été vérifiée.",
          "Traduction automatique : le manuel indique qu’elle utilise Google Translate et qu’une connexion internet est requise, et il conseille de relire les traductions automatiques.",
          "Synthèse vocale et doublage : selon le manuel, les deux utilisent le service de voix ElevenLabs, avec votre clé d’API ElevenLabs saisie dans les paramètres ; l’usage est décompté de votre quota ElevenLabs.",
          "L’ouverture de médias depuis une URL utilise yt-dlp ; vérifiez d’abord les conditions du site et les droits d’auteur de la vidéo. Aide, Rechercher des mises à jour indique, selon le manuel, si une version plus récente existe.",
          "Les détails des plantages sont écrits dans un fichier journal sur votre ordinateur, selon le manuel ; vous le joignez vous-même lorsque vous signalez un bogue sur GitHub.",
          "Aucune politique de confidentialité, aucune condition d’utilisation ni mention légale n’a été trouvée sur le site, le README ou le manuel ; le traitement des données par l’éditeur au-delà de ces descriptions n’est donc pas indiqué.",
          "Les voix présentes dans les enregistrements sont des données personnelles et peuvent être protégées par le droit d’auteur ; transcrire, traduire ou doubler les enregistrements d’autres personnes peut exiger leur consentement. Il s’agit d’une remarque générale, pas d’un conseil juridique, et vous restez responsable de ce que vous traitez."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Tero Subtitler face aux alternatives",
        "content": [
          "Ces outils de sous-titrage et de transcription figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Tero Subtitler",
            "À choisir si": "Vous voulez un éditeur avec Whisper facultatif",
            "Prix": "Gratuit (site web)"
          },
          {
            "Outil": "[Subtitle Edit](/fr/power-local-llm/subtitle-edit-review)",
            "À choisir si": "Vous voulez un éditeur avec traduction locale et cloud",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Vibe](/fr/power-local-llm/vibe-transcribe-review)",
            "À choisir si": "Vous voulez surtout des transcriptions, pas un éditeur",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Buzz Captions](/fr/power-local-llm/buzz-captions-review)",
            "À choisir si": "Vous voulez une appli qui transcrit et exporte",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Tero Subtitler est-il gratuit ?",
            "a": "Oui, selon le site web : il est gratuit sous une licence unique pour tous les utilisateurs, y compris pour le travail, les loisirs et l’enseignement. Le dépôt GitHub indique la Mozilla Public License 2.0, et le site web invite à faire des dons facultatifs."
          },
          {
            "q": "Quelles parties de Tero Subtitler ont besoin d’internet ?",
            "a": "Selon le manuel : la traduction automatique (Google Translate), la synthèse vocale et le doublage (ElevenLabs avec votre clé d’API) et l’ouverture de médias depuis une URL (yt-dlp). Le manuel indique que l’assistant d’installation et les paramètres téléchargent les programmes auxiliaires et les modèles vocaux dans l’app. PromptQuorum n’a pas testé l’usage hors ligne."
          },
          {
            "q": "Tero Subtitler a-t-il besoin d’un GPU ?",
            "a": "Aucune exigence de GPU n’est indiquée. Le manuel décrit Whisper.cpp comme une option pour tout ordinateur, qui s’exécute sur le processeur avec une bonne vitesse sur les modèles plus petits ou quantifiés, et Faster-Whisper comme l’option la plus rapide pour les cartes graphiques NVIDIA."
          },
          {
            "q": "Tero Subtitler peut-il indiquer qui parle ?",
            "a": "Oui, avec le moteur Faster-Whisper : le manuel décrit une option Identifier les locuteurs qui écrit Locuteur 1, Locuteur 2 dans le champ Acteur. Il qualifie le résultat de premier jet et note que les fichiers SubRip n’ont pas de champ pour cela."
          },
          {
            "q": "Quels formats de sous-titres sont pris en charge ?",
            "a": "Le README liste plus de 45 formats, dont SubRip, WebVTT, ASS, TTML, EBU STL et Netflix et iTunes Timed Text, ainsi que l’import et l’export de sous-titres Blu-ray SUP."
          },
          {
            "q": "Quelle est la dernière version de Tero Subtitler ?",
            "a": "La dernière version numérotée sur GitHub est la 1.0.2.3, publiée le 18 septembre 2026, selon la [page des versions du projet](https://github.com/URUWorks/TeroSubtitler/releases) (vérifiée le 24 décembre 2026). GitHub la signale comme préversion, et une version nightly continue, la 1.0.2.4, a suivi le 22 décembre 2026. PromptQuorum n’a pas testé ces versions."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Tero Subtitler convient aux sous-titreurs qui veulent un éditeur libre, gratuit selon son site web, avec timeline à forme d’onde, contrôles qualité et audio vers texte Whisper facultatif sur leur propre ordinateur, comme le décrit le manuel.",
          "Les réserves : PromptQuorum n’a testé ni la vitesse ni la qualité de la transcription, selon le manuel la traduction automatique et la synthèse vocale sont des services en ligne, GitHub signale toutes les versions comme préversions, et PromptQuorum n’a trouvé ni politique de confidentialité de l’éditeur ni entreprise ou pays nommés sur ses pages."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Website](https://uruworks.net) — fonctions, plateformes et téléchargements.",
          "[GitHub](https://github.com/URUWorks/TeroSubtitler) — README et licence.",
          "[Releases](https://github.com/URUWorks/TeroSubtitler/releases) — version 1.0.2.3 et versions nightly.",
          "[Handbook](https://handbook.uruworks.net) — installation, audio vers texte, traduction automatique, synthèse vocale et doublage.",
          "[Commits](https://github.com/URUWorks/TeroSubtitler/commits/main) — dernière mise à jour de la branche principale.",
          "[UW_WhisperCPP](https://github.com/URUWorks/UW_WhisperCPP) — builds whisper.cpp de l’éditeur et prise en charge des GPU."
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
    "heroImage": "/images/tero-subtitler-review-hero-ja.webp",
    "title": "Tero Subtitlerレビュー：Whisper搭載の無料字幕エディタ",
    "seoTitle": "Tero Subtitlerレビュー：無料の字幕エディタ",
    "intro": "Tero Subtitlerは、URUWorksが公開しているWindows・macOS・Linux向けのオープンソース字幕エディタで、公式サイトは無料としています。字幕の編集・タイミング調整・変換に加えて、Whisperエンジンで音声から字幕を生成できます。このレビューでは、その機能、データの流れ、代替ツールを扱います。",
    "metaDescription": "Tero SubtitlerはWindows・Mac・Linux向けの無料字幕エディタで、Whisperによる音声のテキスト化を任意で使えます。機能とデータの流れ、限界、情報源を確認済み。",
    "twitterDescription": "Tero Subtitlerレビュー：Windows・Mac・Linuxで使える無料オープンソース字幕エディタ。Whisperの音声テキスト化は任意。情報源は確認済みですが、実機では試していません。",
    "audience": "Windows・Mac・Linuxで、字幕のタイミング調整・変換・生成を1つのエディタで行いたい字幕制作者、動画編集者、クリエイターの方、そして開発元のページによればどの機能がネットワークを使うのかを知りたい方向けです。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tero subtitler review",
    "targetKeywords": [
      "tero subtitler レビュー",
      "無料 字幕エディタ whisper",
      "オープンソース 字幕エディタ windows mac linux",
      "音声から字幕を生成 ローカル",
      "tero subtitler 音声テキスト化"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Tero Subtitlerは、Windows・macOS・Linux向けのオープンソース字幕エディタで（公式サイトは無料としています）、Whisper.cppまたはFaster-Whisperのエンジンを使って音声から字幕を生成できます。ハンドブックによると、これらのエンジンは利用者自身のコンピューター上で動作します。**ハンドブックによると、自動翻訳と音声合成はオンラインサービスを使います。ソースコードはMPL-2.0ライセンスでGitHubに公開されています。このレビューは公式サイト、リポジトリ、リリースページ、ハンドブックに基づくもので、実機での検証ではありません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Tero Subtitlerは音声をクラウドに送りますか？",
        "answer": "音声のテキスト化について、ハンドブックはWhisper.cppとFaster-Whisperを、利用者がダウンロードして使う補助プログラムとして説明しており、プロセッサーまたはNVIDIAのグラフィックスカード上で動作するとしています。ハンドブックによると、自動翻訳はGoogle翻訳を使いインターネット接続が必要で、音声合成と吹き替えはご自身のAPIキーでElevenLabsのサービスを使います。PromptQuorumは開発元のプライバシーポリシーを見つけられず、ネットワーク通信も調べていません。",
        "bullets": [
          "公式サイトによると無料のオープンソース。GitHubのライセンス表示はMPL-2.0。",
          "Windows・macOS・Linux。音声のテキスト化はWhisper.cppとFaster-Whisperのエンジン。",
          "確認した最新の番号付きリリース：1.0.2.3（2026年9月18日公開）。コミットは2026年12月24日まで続いています。"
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
        "label": "Tero Subtitlerの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-tero-subtitler"
      },
      {
        "label": "エンジンと限界",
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
            "text": "Tero Subtitlerは、Windows・macOS・Linux向けのオープンソースのデスクトップ字幕エディタで（公式サイトは無料としています）、音声テキスト化ツールにはWhisperエンジンを使います。ハンドブックによると、このエンジンは利用者自身のコンピューター上で動作します。"
          },
          {
            "type": "plain-terms",
            "text": "動画を開き、Whisperのエンジンとモデルをアプリにダウンロードさせ、タイムコード付きの字幕を生成して、編集・チェック・変換します。ハンドブックによると、翻訳と音声合成はオンラインサービスを使います。"
          }
        ],
        "items": [
          "音声のテキスト化：Whisper.cppまたはFaster-Whisperを任意でダウンロード。ハンドブックによると、話者ラベルにはFaster-Whisperが必要です。",
          "編集：波形付きタイムライン、ショットチェンジ検出、品質チェック、45種類を超える字幕形式（READMEによる）。",
          "オンラインの部分：自動翻訳はGoogle翻訳、音声合成と吹き替えはご自身のAPIキーでElevenLabs（ハンドブックによる）。",
          "開発元の説明：公式サイトは、全利用者向けの単一ライセンスで無料としています。GitHubの表示はMPL-2.0。プライバシーポリシーは見つかりませんでした。",
          "確認した最新の番号付きリリース：1.0.2.3（2026年9月18日公開）。2026年12月22日にナイトリービルドが続きました。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Tero Subtitlerを入手する",
        "content": [
          "**Tero Subtitlerは公式サイトからダウンロードできます。サイトはGitHubのリリースページにリンクしています。**最新の番号付きリリースには、Windows用インストーラーとポータブルzip、アプリ入りのmacOS用zip、Linux用zipがあります。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[uruworks.net](https://uruworks.net)"
          },
          {
            "項目": "ダウンロード（全プラットフォーム）",
            "リンク": "[Tero Subtitlerのリリース](https://github.com/URUWorks/TeroSubtitler/releases)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのTero Subtitler](https://github.com/URUWorks/TeroSubtitler)"
          },
          {
            "項目": "ハンドブック",
            "リンク": "[handbook.uruworks.net](https://handbook.uruworks.net)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "公式サイト、README、ハンドブックには見当たりません"
          }
        ],
        "note": "ハンドブックによると、Windows用インストーラーは任意の補助プログラムをダウンロードでき、初回起動のウィザードが残りのインストールを案内します。GitHubはこのプロジェクトの全リリースをプレリリースとして表示しており、プロジェクトはナイトリービルドも継続的に公開しています。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Tero Subtitler"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Tero Subtitler": "1.0.2.3（最新の番号付きリリース）"
          },
          {
            "項目": "公開日",
            "Tero Subtitler": "2026年9月18日"
          },
          {
            "項目": "ナイトリービルド",
            "Tero Subtitler": "1.0.2.4、2026年12月22日"
          },
          {
            "項目": "最終コミット",
            "Tero Subtitler": "2026年12月24日"
          },
          {
            "項目": "ライセンス",
            "Tero Subtitler": "MPL-2.0（GitHub）"
          },
          {
            "項目": "対応環境",
            "Tero Subtitler": "Windows、macOS、Linux"
          },
          {
            "項目": "音声のテキスト化",
            "Tero Subtitler": "Whisperエンジン、PC上で動作（ハンドブック）"
          },
          {
            "項目": "翻訳と音声",
            "Tero Subtitler": "オンライン：Google、ElevenLabs（ハンドブック）"
          },
          {
            "項目": "価格",
            "Tero Subtitler": "無料（公式サイト）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-tero-subtitler",
        "title": "Tero Subtitlerでできること",
        "content": [
          "**Tero Subtitlerは、字幕の作成・タイミング調整・チェック・変換を行うデスクトップエディタです。**READMEには、波形付きタイムラインと内蔵のショットチェンジ検出、検索と置換、自動バックアップ、翻訳メモリ、品質管理と検証のツール、45種類を超える字幕形式への対応が挙げられています。",
          "音声テキスト化ツール（メディア、音声からテキスト）は、動画または音声ファイルからWhisper.cppまたはFaster-Whisperで字幕を生成します。ハンドブックには、話している言語の指定または自動検出、読み取り速度のルールに沿った自動分割、英語への翻訳、Faster-Whisperによる話者識別のオプションが記載されています。",
          "READMEにはほかに、TesseractのOCRによるBlu-ray SUP字幕の読み込みと書き出し、一括変換、字幕を焼き込んだ動画の生成、ElevenLabsによる音声合成と動画の吹き替え、yt-dlpによるURLからのメディア読み込みが挙げられています。テキストのみの文字起こしを音声に合わせてタイミング調整することもできます。"
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "エンジンと限界",
        "content": [
          "**エディタ本体に音声モデルは含まれません。ハンドブックによると、2つのWhisperエンジンとそのモデルは別々にダウンロードします。**"
        ],
        "columns": [
          "項目",
          "開発元の説明",
          "限界"
        ],
        "rows": [
          {
            "項目": "エンジン",
            "開発元の説明": "Whisper.cpp（どのPCでも）、Faster-Whisper（NVIDIA）",
            "限界": "任意。アプリ内でダウンロード"
          },
          {
            "項目": "モデル",
            "開発元の説明": "tiny（約75 MB）からlarge-v3（1.5〜3 GB）",
            "限界": "精度はここでは未検証"
          },
          {
            "項目": "Whisper.cppのGPU",
            "開発元の説明": "Vulkan（Windows、Linux x64）、Metal（Apple silicon）",
            "限界": "ほかの環境はプロセッサーのみ"
          },
          {
            "項目": "NVIDIA GPU",
            "開発元の説明": "Faster-Whisper。NVIDIAライブラリ約1.3 GB",
            "限界": "なければプロセッサーで動作"
          },
          {
            "項目": "話者ラベル",
            "開発元の説明": "話者識別。Faster-Whisperのみ",
            "限界": "初稿のため手作業で確認"
          },
          {
            "項目": "言語",
            "開発元の説明": "話している言語、または自動検出",
            "限界": "対応言語数の記載なし"
          },
          {
            "項目": "対応機器",
            "開発元の説明": "Windows 7〜11、macOS、Linux（公式サイト）",
            "限界": "モバイルアプリの記載なし"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと限界",
        "content": [
          "**ハンドブックは、Whisperエンジンを利用者のコンピューター上で動作する補助プログラムとして説明しており、自動翻訳、音声合成、吹き替えはオンラインサービスを使うとしています。**PromptQuorumは通信を調べておらず、開発元がプライバシーポリシーや企業情報を公開しているのも確認できませんでした。"
        ],
        "items": [
          "音声のテキスト化：ハンドブックによると、Whisper.cppはプロセッサー上で動作し、Faster-WhisperはNVIDIAのグラフィックスカードを使えます。モデルはアプリ内でダウンロードします。エンジンとモデルの配布元は確認していません。",
          "自動翻訳：ハンドブックによると、Google翻訳を使いインターネット接続が必要です。機械翻訳は必ず見直すよう勧めています。",
          "音声合成と吹き替え：ハンドブックによると、どちらもElevenLabsの音声サービスを使い、設定にご自身のElevenLabs APIキーを入力します。使用量はElevenLabsの利用枠に計上されます。",
          "URLからメディアを開く機能はyt-dlpを使います。事前にサイトの利用規約と動画の著作権を確認してください。ハンドブックによると、ヘルプの「更新を確認」で新しいバージョンがあるか分かります。",
          "ハンドブックによると、クラッシュの詳細はお使いのコンピューター上のログファイルに書き込まれます。GitHubで不具合を報告するときは、ご自身で添付します。",
          "公式サイト、README、ハンドブックには、プライバシーポリシー、利用規約、運営者情報は見当たりませんでした。そのため、これらの説明以外の開発元のデータの扱いは示されていません。",
          "録音に含まれる声は個人データであり、著作権で保護されている場合もあります。他人の録音を文字起こし・翻訳・吹き替えする際は、本人の同意が必要になることがあります。これは一般的な注意書きで法的助言ではなく、処理する内容の責任はご自身にあります。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Tero Subtitlerと代替ツールの比較",
        "content": [
          "ディレクトリには次の字幕・文字起こしツールも載っています。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "価格"
        ],
        "rows": [
          {
            "ツール": "Tero Subtitler",
            "向いている場合": "Whisperを任意で使えるエディタがよい",
            "価格": "無料（公式サイト）"
          },
          {
            "ツール": "[Subtitle Edit](/ja/power-local-llm/subtitle-edit-review)",
            "向いている場合": "ローカルとクラウドの翻訳が使えるエディタがよい",
            "価格": "無料"
          },
          {
            "ツール": "[Vibe](/ja/power-local-llm/vibe-transcribe-review)",
            "向いている場合": "字幕エディタより文字起こしが主な目的",
            "価格": "無料"
          },
          {
            "ツール": "[Buzz Captions](/ja/power-local-llm/buzz-captions-review)",
            "向いている場合": "文字起こしと字幕の書き出しができるアプリがよい",
            "価格": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Tero Subtitlerは無料ですか？",
            "a": "はい。公式サイトによると、仕事・趣味・教育を含む全利用者向けの単一ライセンスで無料です。GitHubのリポジトリはMozilla Public License 2.0と表示しており、公式サイトは任意の寄付を呼びかけています。"
          },
          {
            "q": "Tero Subtitlerのどの機能にインターネットが必要ですか？",
            "a": "ハンドブックによると、自動翻訳（Google翻訳）、音声合成と吹き替え（ご自身のAPIキーでElevenLabs）、URLからのメディア読み込み（yt-dlp）です。ハンドブックには、セットアップウィザードと設定から、補助プログラムと音声モデルをアプリ内でダウンロードすると書かれています。オフラインでの利用はPromptQuorumでは試していません。"
          },
          {
            "q": "Tero SubtitlerにGPUは必要ですか？",
            "a": "GPUの要件は記載されていません。ハンドブックは、Whisper.cppをどのコンピューターでもプロセッサー上で動かせるもので、小さめまたは量子化したモデルなら実用的な速度が出るとし、Faster-WhisperをNVIDIAのグラフィックスカード向けの高速な選択肢と説明しています。"
          },
          {
            "q": "Tero Subtitlerは誰が話しているかを示せますか？",
            "a": "はい、Faster-Whisperエンジンを使う場合です。ハンドブックには、「話者を識別」オプションがあり、「話者1」「話者2」のように出演者欄へ書き込むと書かれています。結果は初稿とされ、SubRipファイルにはそのための欄がないとも注記されています。"
          },
          {
            "q": "どの字幕形式に対応していますか？",
            "a": "READMEには、SubRip、WebVTT、ASS、TTML、EBU STL、NetflixとiTunesのTimed Textなど45種類を超える形式と、Blu-ray SUP字幕の読み込み・書き出しが挙げられています。"
          },
          {
            "q": "Tero Subtitlerの最新バージョンは？",
            "a": "GitHubの[プロジェクトのリリースページ](https://github.com/URUWorks/TeroSubtitler/releases)（2026年12月24日確認）によると、最新の番号付きリリースは2026年9月18日公開の1.0.2.3です。GitHubはこれをプレリリースとして表示しており、2026年12月22日には継続的なナイトリービルド1.0.2.4が続きました。PromptQuorumはこれらのバージョンを試していません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Tero Subtitlerは、波形タイムライン、品質チェック、そしてハンドブックの説明どおり自分のコンピューター上で動くWhisperの音声テキスト化（任意）を備えた、オープンソースのエディタ（公式サイトは無料としています）を求める字幕制作者に向いています。",
          "留意点：PromptQuorumは文字起こしの速度も品質も検証しておらず、ハンドブックによると自動翻訳と音声合成はオンラインサービスで、GitHubは全リリースをプレリリースとして表示しており、PromptQuorumは開発元のプライバシーポリシーも、ページ上の企業名や国の記載も見つけられませんでした。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Website](https://uruworks.net) — 機能、対応環境、ダウンロード。",
          "[GitHub](https://github.com/URUWorks/TeroSubtitler) — READMEとライセンス。",
          "[Releases](https://github.com/URUWorks/TeroSubtitler/releases) — バージョン1.0.2.3とナイトリービルド。",
          "[Handbook](https://handbook.uruworks.net) — インストール、音声テキスト化、自動翻訳、音声合成、吹き替え。",
          "[Commits](https://github.com/URUWorks/TeroSubtitler/commits/main) — メインブランチの最終更新。",
          "[UW_WhisperCPP](https://github.com/URUWorks/UW_WhisperCPP) — 開発元のwhisper.cppビルドとGPU対応。"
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
    "heroImage": "/images/tero-subtitler-review-hero-zh.webp",
    "title": "Tero Subtitler 评测：内置 Whisper 的免费字幕编辑器",
    "seoTitle": "Tero Subtitler 评测：免费开源字幕编辑器",
    "intro": "Tero Subtitler 是 URUWorks 推出的开源字幕编辑器，适用于 Windows、macOS 和 Linux，官网称其免费。除了编辑、对时和转换字幕，它还能用 Whisper 引擎从音频生成字幕。本文介绍这些功能、数据流向和同类工具。",
    "metaDescription": "Tero Subtitler 是适用于 Windows、Mac 和 Linux 的免费字幕编辑器，可选用 Whisper 语音转文字。功能、数据流向与限制，来源已核对。",
    "twitterDescription": "Tero Subtitler 评测：适用于 Windows、Mac 和 Linux 的免费开源字幕编辑器，可选用 Whisper 语音转文字。来源已核对，未实际上手测试。",
    "audience": "在 Windows、Mac 或 Linux 上想用一个编辑器完成字幕对时、转换和生成的字幕制作者、视频剪辑师和创作者，以及想了解哪些功能据开发者页面会联网的读者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tero subtitler review",
    "targetKeywords": [
      "tero subtitler 评测",
      "免费字幕编辑器 whisper",
      "开源字幕编辑器 windows mac linux",
      "本地从音频生成字幕",
      "tero subtitler 语音转文字"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Tero Subtitler 是适用于 Windows、macOS 和 Linux 的开源字幕编辑器（官网称其免费），可用 Whisper.cpp 或 Faster-Whisper 引擎从音频生成字幕；据其手册，这些引擎在你自己的电脑上运行。**据手册，自动翻译和文字转语音使用在线服务。源代码以 MPL-2.0 许可发布在 GitHub 上。本文依据官网、代码仓库、发布页和手册，并非实际上手测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Tero Subtitler 会把我的音频发送到云端吗？",
        "answer": "就语音转文字而言，手册将 Whisper.cpp 和 Faster-Whisper 描述为需要你自行下载的辅助程序，在处理器或 NVIDIA 显卡上运行。据手册，自动翻译使用 Google 翻译并需要联网，文字转语音和配音则使用 ElevenLabs 服务，需要你自己的 API 密钥。PromptQuorum 没有找到开发者的隐私政策，也没有检查网络流量。",
        "bullets": [
          "据官网，免费且开源；GitHub 标注的许可为 MPL-2.0。",
          "Windows、macOS 和 Linux；语音转文字使用 Whisper.cpp 和 Faster-Whisper 引擎。",
          "已查阅的最新编号版本：1.0.2.3，发布于 2026 年 9 月 18 日；提交一直持续到 2026 年 12 月 24 日。"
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
        "label": "获取 Tero Subtitler",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "Tero Subtitler 能做什么",
        "anchor": "what-is-tero-subtitler"
      },
      {
        "label": "引擎与限制",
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
            "text": "Tero Subtitler 是适用于 Windows、macOS 和 Linux 的开源桌面字幕编辑器（官网称其免费），其语音转文字工具使用 Whisper 引擎；据其手册，这些引擎在你自己的电脑上运行。"
          },
          {
            "type": "plain-terms",
            "text": "你打开视频，让应用下载 Whisper 引擎和模型，生成带时间码的字幕，再进行编辑、检查和转换；据手册，翻译和文字转语音使用在线服务。"
          }
        ],
        "items": [
          "语音转文字：Whisper.cpp 或 Faster-Whisper，均为可选下载；据手册，说话人标签需要 Faster-Whisper。",
          "编辑：带波形的时间轴、镜头切换检测、质量检查，以及 45 种以上字幕格式（据 README）。",
          "在线部分：自动翻译使用 Google 翻译；文字转语音和配音使用 ElevenLabs，需要你自己的 API 密钥（据手册）。",
          "开发者的说法：官网称其免费，所有用户适用同一许可；GitHub 标注 MPL-2.0；未找到隐私政策。",
          "已查阅的最新编号版本：1.0.2.3，发布于 2026 年 9 月 18 日；2026 年 12 月 22 日随后出现了夜间构建版。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Tero Subtitler",
        "content": [
          "**请从官网下载 Tero Subtitler，官网链接到 GitHub 发布页。**最新编号版本提供 Windows 安装程序和便携版 zip、含应用的 macOS zip 以及 Linux zip。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[uruworks.net](https://uruworks.net)"
          },
          {
            "项目": "下载（全平台）",
            "链接": "[Tero Subtitler 发布页](https://github.com/URUWorks/TeroSubtitler/releases)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 Tero Subtitler](https://github.com/URUWorks/TeroSubtitler)"
          },
          {
            "项目": "手册",
            "链接": "[handbook.uruworks.net](https://handbook.uruworks.net)"
          },
          {
            "项目": "隐私政策",
            "链接": "官网、README 和手册中均未找到"
          }
        ],
        "note": "据手册，Windows 安装程序可以下载可选的辅助程序，首次运行向导会提示安装其余部分。GitHub 将该项目的每个版本都标为预发布版，项目还持续发布夜间构建版。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Tero Subtitler"
        ],
        "rows": [
          {
            "项目": "版本",
            "Tero Subtitler": "1.0.2.3（最新编号版本）"
          },
          {
            "项目": "发布日期",
            "Tero Subtitler": "2026 年 9 月 18 日"
          },
          {
            "项目": "夜间构建版",
            "Tero Subtitler": "1.0.2.4，2026 年 12 月 22 日"
          },
          {
            "项目": "最近提交",
            "Tero Subtitler": "2026 年 12 月 24 日"
          },
          {
            "项目": "许可",
            "Tero Subtitler": "MPL-2.0（GitHub）"
          },
          {
            "项目": "平台",
            "Tero Subtitler": "Windows、macOS、Linux"
          },
          {
            "项目": "语音转文字",
            "Tero Subtitler": "Whisper 引擎，在电脑上运行（手册）"
          },
          {
            "项目": "翻译与语音",
            "Tero Subtitler": "在线：Google、ElevenLabs（手册）"
          },
          {
            "项目": "价格",
            "Tero Subtitler": "免费（官网）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-tero-subtitler",
        "title": "Tero Subtitler 能做什么",
        "content": [
          "**Tero Subtitler 是用于创建、对时、检查和转换字幕的桌面编辑器。**README 列出了带波形和内置镜头切换检测的时间轴、查找替换、自动备份、翻译记忆库、质量控制与校验工具，以及 45 种以上字幕格式。",
          "语音转文字工具（媒体，语音转文字）用 Whisper.cpp 或 Faster-Whisper 从视频或音频文件生成字幕。手册列出的选项包括指定语音语言或自动检测、遵循阅读速度规则的智能分段、翻译为英语，以及用 Faster-Whisper 识别说话人。",
          "README 提到的其他工具有：用 Tesseract OCR 导入和导出蓝光 SUP 字幕、批量转换、生成带硬字幕的视频、通过 ElevenLabs 进行文字转语音和视频配音，以及用 yt-dlp 从 URL 打开媒体。编辑器还能把纯文本转录稿与音频对时。"
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "引擎与限制",
        "content": [
          "**编辑器本身不含语音模型；据手册，两个 Whisper 引擎及其模型需要单独下载。**"
        ],
        "columns": [
          "项目",
          "开发者所述",
          "限制"
        ],
        "rows": [
          {
            "项目": "引擎",
            "开发者所述": "Whisper.cpp（任何电脑）；Faster-Whisper（NVIDIA）",
            "限制": "可选，在应用内下载"
          },
          {
            "项目": "模型",
            "开发者所述": "tiny（约 75 MB）到 large-v3（1.5 至 3 GB）",
            "限制": "准确度此处未测试"
          },
          {
            "项目": "Whisper.cpp 的 GPU",
            "开发者所述": "Vulkan（Windows、Linux x64）、Metal（Apple silicon）",
            "限制": "其他系统：仅处理器"
          },
          {
            "项目": "NVIDIA GPU",
            "开发者所述": "Faster-Whisper；约 1.3 GB 的 NVIDIA 库",
            "限制": "没有这些库则用处理器"
          },
          {
            "项目": "说话人标签",
            "开发者所述": "识别说话人，仅限 Faster-Whisper",
            "限制": "仅为初稿，需人工检查"
          },
          {
            "项目": "语言",
            "开发者所述": "语音语言或自动检测",
            "限制": "未给出支持语言数量"
          },
          {
            "项目": "设备",
            "开发者所述": "Windows 7 至 11、macOS、Linux（官网）",
            "限制": "未列出移动端应用"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**手册将 Whisper 引擎描述为在你的电脑上运行的辅助程序；据手册，自动翻译、文字转语音和配音使用在线服务。**PromptQuorum 没有检查网络流量，也没有找到开发者发布的隐私政策或公司信息。"
        ],
        "items": [
          "语音转文字：据手册，Whisper.cpp 在处理器上运行，Faster-Whisper 可使用 NVIDIA 显卡；模型在应用内下载。引擎和模型的下载来源未做核查。",
          "自动翻译：手册称它使用 Google 翻译，需要联网，并建议复核机器翻译结果。",
          "文字转语音和配音：手册称两者都使用 ElevenLabs 语音服务，需在设置中填入你自己的 ElevenLabs API 密钥；用量计入你的 ElevenLabs 额度。",
          "从 URL 打开媒体使用 yt-dlp；请先查看该网站的条款和视频的版权。据手册，帮助菜单中的“检查更新”会告诉你是否有新版本。",
          "据手册，崩溃详情会写入你电脑上的日志文件；在 GitHub 上报告错误时，由你自己附上该文件。",
          "官网、README 和手册中均未找到隐私政策、使用条款或公司信息，因此除上述描述外，开发者如何处理数据并无说明。",
          "录音中的声音属于个人数据，也可能受版权保护；转录、翻译或为他人的录音配音可能需要对方同意。这只是一般性提示，不构成法律意见，你仍需对所处理的内容负责。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Tero Subtitler 与替代方案",
        "content": [
          "目录中还收录了以下字幕和转录工具。"
        ],
        "columns": [
          "工具",
          "适合的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "Tero Subtitler",
            "适合的情况": "想要带可选 Whisper 的编辑器",
            "价格": "免费（官网）"
          },
          {
            "工具": "[Subtitle Edit](/zh/power-local-llm/subtitle-edit-review)",
            "适合的情况": "想要支持本地和云端翻译的字幕编辑器",
            "价格": "免费"
          },
          {
            "工具": "[Vibe](/zh/power-local-llm/vibe-transcribe-review)",
            "适合的情况": "主要想要转录稿，而不是字幕编辑器",
            "价格": "免费"
          },
          {
            "工具": "[Buzz Captions](/zh/power-local-llm/buzz-captions-review)",
            "适合的情况": "想要能转录并导出字幕的应用",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Tero Subtitler 免费吗？",
            "a": "是的，据官网：所有用户适用同一许可，免费，包括工作、业余和教学用途。GitHub 仓库标注的是 Mozilla Public License 2.0，官网也欢迎自愿捐赠。"
          },
          {
            "q": "Tero Subtitler 的哪些功能需要联网？",
            "a": "据手册：自动翻译（Google 翻译）、文字转语音和配音（ElevenLabs，使用你自己的 API 密钥）以及从 URL 打开媒体（yt-dlp）。手册说明，安装向导和设置会在应用内下载辅助程序和语音模型。PromptQuorum 没有测试离线使用。"
          },
          {
            "q": "Tero Subtitler 需要 GPU 吗？",
            "a": "未说明有 GPU 要求。手册把 Whisper.cpp 描述为适用于任何电脑、在处理器上运行的方案，较小或量化的模型速度尚可；把 Faster-Whisper 描述为适合 NVIDIA 显卡的更快选择。"
          },
          {
            "q": "Tero Subtitler 能标注谁在说话吗？",
            "a": "可以，使用 Faster-Whisper 引擎：手册描述了“识别说话人”选项，会把“说话人 1”“说话人 2”写入演员字段。手册称结果只是初稿，并指出 SubRip 文件没有存放该信息的字段。"
          },
          {
            "q": "支持哪些字幕格式？",
            "a": "README 列出 45 种以上格式，包括 SubRip、WebVTT、ASS、TTML、EBU STL 以及 Netflix 和 iTunes Timed Text，另外支持导入和导出蓝光 SUP 字幕。"
          },
          {
            "q": "Tero Subtitler 的最新版本是什么？",
            "a": "据 GitHub 上的[项目发布页](https://github.com/URUWorks/TeroSubtitler/releases)（2026 年 12 月 24 日核对），最新编号版本是 2026 年 9 月 18 日发布的 1.0.2.3。GitHub 将其标为预发布版，2026 年 12 月 22 日随后又出现了持续更新的夜间构建版 1.0.2.4。PromptQuorum 没有测试这些版本。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Tero Subtitler 适合想要开源编辑器（官网称其免费）的字幕制作者：它带波形时间轴、质量检查，以及按手册所述在自己电脑上运行的可选 Whisper 语音转文字。",
          "保留意见：PromptQuorum 没有测试转录速度和质量；据手册，自动翻译和文字转语音是在线服务；GitHub 将每个版本都标为预发布版；PromptQuorum 没有找到开发者的隐私政策，也没有在其页面上找到公司或国家信息。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Website](https://uruworks.net) — 功能、平台和下载。",
          "[GitHub](https://github.com/URUWorks/TeroSubtitler) — README 和许可。",
          "[Releases](https://github.com/URUWorks/TeroSubtitler/releases) — 版本 1.0.2.3 和夜间构建版。",
          "[Handbook](https://handbook.uruworks.net) — 安装、语音转文字、自动翻译、文字转语音和配音。",
          "[Commits](https://github.com/URUWorks/TeroSubtitler/commits/main) — 主分支的最近更新。",
          "[UW_WhisperCPP](https://github.com/URUWorks/UW_WhisperCPP) — 开发者的 whisper.cpp 构建版和 GPU 支持。"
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
    "heroImage": "/images/tero-subtitler-review-hero-pt.webp",
    "title": "Análise do Tero Subtitler: editor de legendas gratuito com Whisper",
    "seoTitle": "Análise do Tero Subtitler: editor de legendas gratuito",
    "intro": "O Tero Subtitler é um editor de legendas de código aberto para Windows, macOS e Linux, da URUWorks, que o site descreve como gratuito. Além de editar, sincronizar e converter legendas, ele pode gerá-las a partir de áudio com motores Whisper. Esta análise cobre isso, o fluxo de dados e as alternativas.",
    "metaDescription": "O Tero Subtitler é um editor de legendas gratuito para Windows, Mac e Linux com áudio para texto Whisper opcional. Recursos, dados e limites.",
    "twitterDescription": "Análise do Tero Subtitler: editor de legendas gratuito e de código aberto com áudio para texto Whisper opcional no Windows, Mac e Linux. Fontes verificadas, sem teste prático.",
    "audience": "Legendadores, editores de vídeo e criadores no Windows, Mac ou Linux que querem sincronizar, converter e gerar legendas em um só editor e saber quais recursos usam a rede segundo as páginas do fabricante.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tero subtitler review",
    "targetKeywords": [
      "análise tero subtitler",
      "editor de legendas gratuito whisper",
      "editor de legendas código aberto windows mac linux",
      "gerar legendas a partir de áudio localmente",
      "tero subtitler áudio para texto"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Tero Subtitler é um editor de legendas de código aberto para Windows, macOS e Linux, descrito como gratuito no site, que pode gerar legendas a partir de áudio com os motores Whisper.cpp ou Faster-Whisper, que o manual descreve como executados no seu próprio computador.** Segundo o manual, a tradução automática e o texto para fala usam serviços online. O código-fonte está publicado no GitHub sob a licença MPL-2.0. Esta análise se baseia no site, no repositório, na página de versões e no manual, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Tero Subtitler envia meu áudio para a nuvem?",
        "answer": "Para áudio para texto, o manual descreve Whisper.cpp e Faster-Whisper como programas auxiliares que você baixa e que rodam no processador ou em uma placa de vídeo NVIDIA. Segundo o manual, a tradução automática usa o Google Tradutor e exige conexão com a internet, e o texto para fala e a dublagem usam o serviço ElevenLabs com a sua própria chave de API. O PromptQuorum não encontrou política de privacidade do fabricante e não inspecionou o tráfego de rede.",
        "bullets": [
          "Gratuito e de código aberto, segundo o site; o GitHub indica a licença MPL-2.0.",
          "Windows, macOS e Linux; motores Whisper.cpp e Faster-Whisper para áudio para texto.",
          "Última versão numerada lida: 1.0.2.3, publicada em 18 de setembro de 2026; houve commits em 24 de dezembro de 2026."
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
        "label": "Obter o Tero Subtitler",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que o Tero Subtitler faz",
        "anchor": "what-is-tero-subtitler"
      },
      {
        "label": "Motores e limites",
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
            "text": "O Tero Subtitler é um editor de legendas de desktop e de código aberto, para Windows, macOS e Linux, gratuito segundo o site, cuja ferramenta de áudio para texto usa motores Whisper que, segundo o manual, rodam no seu próprio computador."
          },
          {
            "type": "plain-terms",
            "text": "Você abre um vídeo, deixa o app baixar um motor Whisper e um modelo, gera legendas com marcação de tempo e depois as edita, revisa e converte; segundo o manual, a tradução e o texto para fala usam serviços online."
          }
        ],
        "items": [
          "Áudio para texto: Whisper.cpp ou Faster-Whisper como downloads opcionais; os rótulos de falante exigem o Faster-Whisper, segundo o manual.",
          "Edição: linha do tempo com forma de onda, detecção de mudanças de plano, verificações de qualidade e mais de 45 formatos de legenda, segundo o README.",
          "Partes online: Google Tradutor para a tradução automática; ElevenLabs para texto para fala e dublagem com a sua própria chave de API, segundo o manual.",
          "Declarações do fabricante: o site o chama de gratuito, com uma licença para todos os usuários; o GitHub indica MPL-2.0; não foi encontrada política de privacidade.",
          "Última versão numerada lida: 1.0.2.3, publicada em 18 de setembro de 2026; em 22 de dezembro de 2026 veio uma compilação nightly."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Tero Subtitler",
        "content": [
          "**Baixe o Tero Subtitler no site oficial, que leva à página de versões do GitHub.** A última versão numerada tem um instalador para Windows e um zip portátil, um zip do macOS com o app e um zip para Linux."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[uruworks.net](https://uruworks.net)"
          },
          {
            "Item": "Downloads (todas as plataformas)",
            "Link": "[Versões do Tero Subtitler](https://github.com/URUWorks/TeroSubtitler/releases)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Tero Subtitler no GitHub](https://github.com/URUWorks/TeroSubtitler)"
          },
          {
            "Item": "Manual",
            "Link": "[handbook.uruworks.net](https://handbook.uruworks.net)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "Não encontrada no site, no README nem no manual"
          }
        ],
        "note": "Segundo o manual, o instalador do Windows pode baixar os programas auxiliares opcionais e um assistente da primeira execução oferece instalar o restante. O GitHub marca todas as versões do projeto como pré-lançamento, e o projeto também publica compilações nightly contínuas."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Tero Subtitler"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Tero Subtitler": "1.0.2.3 (última versão numerada)"
          },
          {
            "Atributo": "Publicada em",
            "Tero Subtitler": "18 de setembro de 2026"
          },
          {
            "Atributo": "Compilação nightly",
            "Tero Subtitler": "1.0.2.4, 22 de dezembro de 2026"
          },
          {
            "Atributo": "Último commit",
            "Tero Subtitler": "24 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Tero Subtitler": "MPL-2.0 (GitHub)"
          },
          {
            "Atributo": "Plataforma",
            "Tero Subtitler": "Windows, macOS, Linux"
          },
          {
            "Atributo": "Áudio para texto",
            "Tero Subtitler": "Motores Whisper, no computador (manual)"
          },
          {
            "Atributo": "Tradução e voz",
            "Tero Subtitler": "Online: Google, ElevenLabs (manual)"
          },
          {
            "Atributo": "Preço",
            "Tero Subtitler": "Grátis (site)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-tero-subtitler",
        "title": "O que o Tero Subtitler faz",
        "content": [
          "**O Tero Subtitler é um editor de desktop para criar, sincronizar, revisar e converter legendas.** O README cita uma linha do tempo com forma de onda e detecção de mudanças de plano integrada, localizar e substituir, backup automático, memória de tradução, ferramentas de controle de qualidade e validação, e mais de 45 formatos de legenda.",
          "A ferramenta de áudio para texto (Mídia, Áudio para texto) gera legendas a partir de um arquivo de vídeo ou áudio com Whisper.cpp ou Faster-Whisper. O manual lista opções para o idioma falado ou a detecção automática, uma segmentação inteligente que segue regras de velocidade de leitura, tradução para o inglês e identificação de falantes com o Faster-Whisper.",
          "Outras ferramentas citadas pelo README: importar e exportar legendas Blu-ray SUP com o OCR Tesseract, conversão em lote, vídeo com legendas gravadas na imagem, texto para fala e dublagem de vídeo pelo ElevenLabs, e abrir mídia a partir de uma URL com o yt-dlp. O editor também pode sincronizar com o áudio uma transcrição em texto simples."
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "Motores e limites",
        "content": [
          "**O editor em si não tem modelo de voz; segundo o manual, os dois motores Whisper e seus modelos são downloads separados.**"
        ],
        "columns": [
          "Item",
          "Segundo o fabricante",
          "Limite"
        ],
        "rows": [
          {
            "Item": "Motores",
            "Segundo o fabricante": "Whisper.cpp (qualquer computador); Faster-Whisper (NVIDIA)",
            "Limite": "Opcional, baixado no app"
          },
          {
            "Item": "Modelos",
            "Segundo o fabricante": "tiny (cerca de 75 MB) a large-v3 (1.5 a 3 GB)",
            "Limite": "Precisão não testada aqui"
          },
          {
            "Item": "GPU do Whisper.cpp",
            "Segundo o fabricante": "Vulkan (Windows, Linux x64), Metal (Apple silicon)",
            "Limite": "Outros sistemas: só processador"
          },
          {
            "Item": "GPU NVIDIA",
            "Segundo o fabricante": "Faster-Whisper; cerca de 1.3 GB de bibliotecas NVIDIA",
            "Limite": "Sem elas usa o processador"
          },
          {
            "Item": "Rótulos de falante",
            "Segundo o fabricante": "Identificar falantes, só Faster-Whisper",
            "Limite": "Rascunho, confira à mão"
          },
          {
            "Item": "Idiomas",
            "Segundo o fabricante": "Idioma falado ou detecção automática",
            "Limite": "Não informa quantos idiomas"
          },
          {
            "Item": "Dispositivos",
            "Segundo o fabricante": "Windows 7 a 11, macOS, Linux (site)",
            "Limite": "Não lista app móvel"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**O manual descreve os motores Whisper como programas auxiliares que rodam no seu computador; segundo o manual, a tradução automática, o texto para fala e a dublagem usam serviços online.** O PromptQuorum não inspecionou o tráfego, e o fabricante não publica política de privacidade nem dados da empresa que o PromptQuorum tenha conseguido encontrar."
        ],
        "items": [
          "Áudio para texto: segundo o manual, o Whisper.cpp roda no processador e o Faster-Whisper pode usar uma placa de vídeo NVIDIA; os modelos são baixados dentro do app. Não foi verificado de onde os motores e os modelos são baixados.",
          "Tradução automática: o manual diz que ela usa o Google Tradutor e que é preciso conexão com a internet, e recomenda revisar a tradução automática.",
          "Texto para fala e dublagem: o manual diz que ambos usam o serviço de vozes ElevenLabs, com a sua chave de API da ElevenLabs informada nas configurações; o uso conta contra a sua cota da ElevenLabs.",
          "Abrir mídia a partir de uma URL usa o yt-dlp; confira antes os termos do site e os direitos autorais do vídeo. Ajuda, Verificar atualizações informa se há uma versão mais nova, segundo o manual.",
          "Os detalhes de travamentos são gravados em um arquivo de registro no seu computador, segundo o manual; você mesmo o anexa ao relatar um erro no GitHub.",
          "Não foram encontrados política de privacidade, termos nem dados legais da empresa no site, no README ou no manual; por isso, o tratamento de dados pelo fabricante além dessas descrições não é informado.",
          "As vozes nas gravações são dados pessoais e podem ter proteção de direitos autorais; transcrever, traduzir ou dublar gravações de outras pessoas pode exigir o consentimento delas. É uma observação geral, não aconselhamento jurídico, e você continua responsável pelo que processa."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Tero Subtitler vs. alternativas",
        "content": [
          "Estas ferramentas de legendagem e transcrição também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Tero Subtitler",
            "Escolha quando": "Você quer um editor com Whisper opcional",
            "Preço": "Grátis (site)"
          },
          {
            "Ferramenta": "[Subtitle Edit](/pt/power-local-llm/subtitle-edit-review)",
            "Escolha quando": "Você quer um editor com tradução local e na nuvem",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Vibe](/pt/power-local-llm/vibe-transcribe-review)",
            "Escolha quando": "Você quer sobretudo transcrições, não um editor",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Buzz Captions](/pt/power-local-llm/buzz-captions-review)",
            "Escolha quando": "Você quer um app que transcreve e exporta legendas",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Tero Subtitler é gratuito?",
            "a": "Sim, segundo o site: é gratuito sob uma única licença para todos os usuários, inclusive para trabalho, hobby e ensino. O repositório do GitHub indica a Mozilla Public License 2.0, e o site convida a doações opcionais."
          },
          {
            "q": "Quais partes do Tero Subtitler precisam de internet?",
            "a": "Segundo o manual: a tradução automática (Google Tradutor), o texto para fala e a dublagem (ElevenLabs com a sua chave de API) e abrir mídia a partir de uma URL (yt-dlp). O manual diz que o assistente de configuração e as Configurações baixam os programas auxiliares e os modelos de voz dentro do app. O PromptQuorum não testou o uso offline."
          },
          {
            "q": "O Tero Subtitler precisa de GPU?",
            "a": "Nenhum requisito de GPU é informado. O manual descreve o Whisper.cpp como uma opção para qualquer computador, que roda no processador com boa velocidade nos modelos menores ou quantizados, e o Faster-Whisper como a opção mais rápida para placas de vídeo NVIDIA."
          },
          {
            "q": "O Tero Subtitler consegue rotular quem está falando?",
            "a": "Sim, com o motor Faster-Whisper: o manual descreve uma opção Identificar falantes que grava Falante 1, Falante 2 no campo Ator. Ele chama o resultado de primeiro rascunho e observa que arquivos SubRip não têm campo para isso."
          },
          {
            "q": "Quais formatos de legenda ele aceita?",
            "a": "O README lista mais de 45 formatos, entre eles SubRip, WebVTT, ASS, TTML, EBU STL e Netflix e iTunes Timed Text, além de importar e exportar legendas Blu-ray SUP."
          },
          {
            "q": "Qual é a última versão do Tero Subtitler?",
            "a": "A última versão numerada no GitHub é a 1.0.2.3, publicada em 18 de setembro de 2026, segundo a [página de versões do projeto](https://github.com/URUWorks/TeroSubtitler/releases) (verificada em 24 de dezembro de 2026). O GitHub a marca como pré-lançamento, e em 22 de dezembro de 2026 veio uma compilação nightly contínua, a 1.0.2.4. O PromptQuorum não testou essas versões."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Tero Subtitler serve para legendadores que querem um editor de código aberto, gratuito segundo o site, com linha do tempo de forma de onda, verificações de qualidade e áudio para texto Whisper opcional no próprio computador, como o manual descreve.",
          "As ressalvas: o PromptQuorum não testou a velocidade nem a qualidade da transcrição, segundo o manual a tradução automática e o texto para fala são serviços online, o GitHub marca todas as versões como pré-lançamento, e o PromptQuorum não encontrou política de privacidade do fabricante nem empresa ou país nomeados em suas páginas."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Website](https://uruworks.net) — recursos, plataformas e downloads.",
          "[GitHub](https://github.com/URUWorks/TeroSubtitler) — README e licença.",
          "[Releases](https://github.com/URUWorks/TeroSubtitler/releases) — versão 1.0.2.3 e compilações nightly.",
          "[Handbook](https://handbook.uruworks.net) — instalação, áudio para texto, tradução automática, texto para fala e dublagem.",
          "[Commits](https://github.com/URUWorks/TeroSubtitler/commits/main) — última atualização do ramo principal.",
          "[UW_WhisperCPP](https://github.com/URUWorks/UW_WhisperCPP) — compilações do whisper.cpp do fabricante e suporte a GPU."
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
    "heroImage": "/images/tero-subtitler-review-hero-ar.webp",
    "title": "مراجعة Tero Subtitler: محرّر ترجمات مجاني مع Whisper",
    "seoTitle": "مراجعة Tero Subtitler: محرّر ترجمات مجاني مفتوح المصدر",
    "intro": "Tero Subtitler محرّر ترجمات نصية مفتوح المصدر لأنظمة Windows وmacOS وLinux من URUWorks، ويصفه موقعه بأنه مجاني. إلى جانب تحرير الترجمات وضبط توقيتها وتحويلها، يمكنه توليدها من الصوت بمحرّكات Whisper. تتناول هذه المراجعة ذلك مع مسار البيانات والبدائل.",
    "metaDescription": "Tero Subtitler محرّر ترجمات مجاني لويندوز وماك ولينكس مع تحويل صوت إلى نص بـ Whisper اختياريًا. الميزات ومسار البيانات والحدود، والمصادر مراجَعة.",
    "twitterDescription": "مراجعة Tero Subtitler: محرّر ترجمات مجاني ومفتوح المصدر مع تحويل الصوت إلى نص بـ Whisper اختياريًا على ويندوز وماك ولينكس. المصادر مراجَعة دون تجربة عملية.",
    "audience": "مُعدّو الترجمات النصية ومحرّرو الفيديو وصنّاع المحتوى على ويندوز أو ماك أو لينكس ممن يريدون ضبط توقيت الترجمات وتحويلها وتوليدها في محرّر واحد، ومعرفة الميزات التي تستخدم الشبكة بحسب صفحات المطوّر.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tero subtitler review",
    "targetKeywords": [
      "مراجعة tero subtitler",
      "محرر ترجمات مجاني whisper",
      "محرر ترجمات مفتوح المصدر ويندوز ماك لينكس",
      "توليد الترجمات من الصوت محليا",
      "tero subtitler تحويل الصوت إلى نص"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Tero Subtitler محرّر ترجمات مفتوح المصدر لأنظمة Windows وmacOS وLinux (يصفه موقعه بأنه مجاني)، ويمكنه توليد الترجمات من الصوت بمحرّكي Whisper.cpp وFaster-Whisper، اللذين يصفهما الدليل بأنهما يعملان على حاسوبك.** وبحسب الدليل، تستخدم الترجمة التلقائية وتحويل النص إلى كلام خدمات عبر الإنترنت. الشيفرة المصدرية منشورة على GitHub بترخيص MPL-2.0. تستند هذه المراجعة إلى الموقع والمستودع وصفحة الإصدارات والدليل، لا إلى تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يرسل Tero Subtitler صوتي إلى السحابة؟",
        "answer": "بالنسبة لتحويل الصوت إلى نص، يصف الدليل Whisper.cpp وFaster-Whisper بأنهما برنامجان مساعدان تنزّلهما بنفسك ويعملان على المعالج أو على بطاقة رسوميات NVIDIA. وبحسب الدليل، تستخدم الترجمة التلقائية Google Translate وتتطلب اتصالًا بالإنترنت، ويستخدم تحويل النص إلى كلام والدبلجة خدمة ElevenLabs بمفتاح API الخاص بك. لم تجد PromptQuorum سياسة خصوصية من المطوّر ولم تفحص حركة الشبكة.",
        "bullets": [
          "مجاني ومفتوح المصدر بحسب الموقع؛ ويذكر GitHub ترخيص MPL-2.0.",
          "ويندوز وmacOS ولينكس؛ محرّكا Whisper.cpp وFaster-Whisper لتحويل الصوت إلى نص.",
          "آخر إصدار مرقّم اطلعنا عليه: 1.0.2.3، نُشر في 18 سبتمبر 2026؛ واستمرت الإيداعات حتى 24 ديسمبر 2026."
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
        "label": "الحصول على Tero Subtitler",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما يفعله Tero Subtitler",
        "anchor": "what-is-tero-subtitler"
      },
      {
        "label": "المحرّكات والحدود",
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
            "text": "Tero Subtitler محرّر ترجمات مكتبي مفتوح المصدر لأنظمة Windows وmacOS وLinux (يصفه موقعه بأنه مجاني)، تستخدم أداته لتحويل الصوت إلى نص محرّكات Whisper التي تعمل على حاسوبك بحسب دليله."
          },
          {
            "type": "plain-terms",
            "text": "تفتح فيديو، وتدع التطبيق ينزّل محرّك Whisper ونموذجًا، ثم تولّد ترجمات بتوقيتاتها وتحرّرها وتفحصها وتحوّلها؛ وبحسب الدليل تستخدم الترجمة وتحويل النص إلى كلام خدمات عبر الإنترنت."
          }
        ],
        "items": [
          "تحويل الصوت إلى نص: Whisper.cpp أو Faster-Whisper كتنزيلين اختياريين؛ وتتطلب تسميات المتحدثين Faster-Whisper بحسب الدليل.",
          "التحرير: خط زمني بشكل الموجة، وكشف تغيّر اللقطات، وفحوص جودة، وأكثر من 45 صيغة ترجمة بحسب ملف README.",
          "الأجزاء عبر الإنترنت: Google Translate للترجمة التلقائية؛ وElevenLabs لتحويل النص إلى كلام والدبلجة بمفتاح API الخاص بك، بحسب الدليل.",
          "أقوال المطوّر: يصفه الموقع بأنه مجاني بترخيص واحد لجميع المستخدمين؛ ويذكر GitHub ترخيص MPL-2.0؛ ولم نجد سياسة خصوصية.",
          "آخر إصدار مرقّم اطلعنا عليه: 1.0.2.3، نُشر في 18 سبتمبر 2026؛ وتبعه إصدار ليلي (nightly) في 22 ديسمبر 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Tero Subtitler",
        "content": [
          "**نزّل Tero Subtitler من الموقع الرسمي الذي يربط بصفحة الإصدارات على GitHub.** يضم آخر إصدار مرقّم مثبّتًا لويندوز وملف zip محمولًا، وملف zip لنظام macOS يحوي التطبيق، وملف zip للينكس."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[uruworks.net](https://uruworks.net)"
          },
          {
            "البند": "التنزيلات (كل المنصات)",
            "الرابط": "[إصدارات Tero Subtitler](https://github.com/URUWorks/TeroSubtitler/releases)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[Tero Subtitler على GitHub](https://github.com/URUWorks/TeroSubtitler)"
          },
          {
            "البند": "الدليل",
            "الرابط": "[handbook.uruworks.net](https://handbook.uruworks.net)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "لم نجد سياسة في الموقع أو README أو الدليل"
          }
        ],
        "note": "بحسب الدليل، يمكن لمثبّت ويندوز تنزيل البرامج المساعدة الاختيارية، ويعرض معالج التشغيل الأول تثبيت الباقي. ويصنّف GitHub كل إصدارات المشروع على أنها إصدارات أولية، كما ينشر المشروع إصدارات ليلية (nightly) متتابعة."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Tero Subtitler"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Tero Subtitler": "1.0.2.3 (آخر إصدار مرقّم)"
          },
          {
            "البند": "تاريخ النشر",
            "Tero Subtitler": "18 سبتمبر 2026"
          },
          {
            "البند": "الإصدار الليلي",
            "Tero Subtitler": "1.0.2.4، 22 ديسمبر 2026"
          },
          {
            "البند": "آخر إيداع",
            "Tero Subtitler": "24 ديسمبر 2026"
          },
          {
            "البند": "الترخيص",
            "Tero Subtitler": "MPL-2.0 (GitHub)"
          },
          {
            "البند": "المنصة",
            "Tero Subtitler": "ويندوز وmacOS ولينكس"
          },
          {
            "البند": "الصوت إلى نص",
            "Tero Subtitler": "محرّكات Whisper على الحاسوب (الدليل)"
          },
          {
            "البند": "الترجمة والصوت",
            "Tero Subtitler": "عبر الإنترنت: Google وElevenLabs (الدليل)"
          },
          {
            "البند": "السعر",
            "Tero Subtitler": "مجاني (الموقع)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-tero-subtitler",
        "title": "ما يفعله Tero Subtitler",
        "content": [
          "**Tero Subtitler محرّر مكتبي لإنشاء الترجمات النصية وضبط توقيتها وفحصها وتحويلها.** يذكر README خطًا زمنيًا بشكل الموجة مع كشف مدمج لتغيّر اللقطات، والبحث والاستبدال، والنسخ الاحتياطي التلقائي، وذاكرة الترجمة، وأدوات مراقبة الجودة والتحقق، ودعم أكثر من 45 صيغة ترجمة.",
          "تولّد أداة تحويل الصوت إلى نص (الوسائط، الصوت إلى نص) ترجمات من ملف فيديو أو صوت باستخدام Whisper.cpp أو Faster-Whisper. ويسرد الدليل خيارات للغة المنطوقة أو الكشف التلقائي، وتقسيمًا ذكيًا يتبع قواعد سرعة القراءة، وترجمة إلى الإنجليزية، وتحديد المتحدثين باستخدام Faster-Whisper.",
          "ومن الأدوات الأخرى المذكورة في README: استيراد وتصدير ترجمات Blu-ray SUP بواسطة التعرّف الضوئي Tesseract، والتحويل الدفعي، وإنشاء فيديو بترجمات مدمجة في الصورة، وتحويل النص إلى كلام ودبلجة الفيديو عبر ElevenLabs، وفتح الوسائط من رابط باستخدام yt-dlp. كما يمكن للمحرّر ضبط توقيت نص مفرّغ عادي على الصوت."
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "المحرّكات والحدود",
        "content": [
          "**لا يتضمن المحرّر نفسه نموذجًا صوتيًا؛ وبحسب الدليل فإن محرّكَي Whisper ونماذجهما تنزيلات منفصلة.**"
        ],
        "columns": [
          "البند",
          "بحسب المطوّر",
          "الحد"
        ],
        "rows": [
          {
            "البند": "المحرّكات",
            "بحسب المطوّر": "Whisper.cpp (أي حاسوب)؛ Faster-Whisper (NVIDIA)",
            "الحد": "اختياري، يُنزَّل داخل التطبيق"
          },
          {
            "البند": "النماذج",
            "بحسب المطوّر": "من tiny (نحو 75 MB) إلى large-v3 (1.5 إلى 3 GB)",
            "الحد": "الدقة لم تُختبر هنا"
          },
          {
            "البند": "GPU لـ Whisper.cpp",
            "بحسب المطوّر": "Vulkan (ويندوز، Linux x64)، Metal (Apple silicon)",
            "الحد": "أنظمة أخرى: المعالج فقط"
          },
          {
            "البند": "GPU من NVIDIA",
            "بحسب المطوّر": "Faster-Whisper؛ نحو 1.3 GB من مكتبات NVIDIA",
            "الحد": "بدونها يعمل على المعالج"
          },
          {
            "البند": "تسميات المتحدثين",
            "بحسب المطوّر": "تحديد المتحدثين، مع Faster-Whisper فقط",
            "الحد": "مسودة أولى، راجعها يدويًا"
          },
          {
            "البند": "اللغات",
            "بحسب المطوّر": "اللغة المنطوقة أو الكشف التلقائي",
            "الحد": "لم يُذكر عدد اللغات"
          },
          {
            "البند": "الأجهزة",
            "بحسب المطوّر": "Windows 7 إلى 11 وmacOS وLinux (الموقع)",
            "الحد": "لا تطبيق جوال مذكور"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**يصف الدليل محرّكات Whisper بأنها برامج مساعدة تعمل على حاسوبك، ويقول إن الترجمة التلقائية وتحويل النص إلى كلام والدبلجة تستخدم خدمات عبر الإنترنت.** لم تفحص PromptQuorum حركة الشبكة، ولا ينشر المطوّر سياسة خصوصية أو بيانات شركة استطاعت PromptQuorum العثور عليها."
        ],
        "items": [
          "تحويل الصوت إلى نص: بحسب الدليل يعمل Whisper.cpp على المعالج ويمكن لـ Faster-Whisper استخدام بطاقة رسوميات NVIDIA؛ وتُنزَّل النماذج داخل التطبيق. لم نتحقق من مصدر تنزيل المحرّكات والنماذج.",
          "الترجمة التلقائية: يقول الدليل إنها تستخدم Google Translate وإن الاتصال بالإنترنت مطلوب، وينصح بمراجعة الترجمة الآلية.",
          "تحويل النص إلى كلام والدبلجة: يقول الدليل إن كليهما يستخدم خدمة الأصوات ElevenLabs، مع إدخال مفتاح API الخاص بك من ElevenLabs في الإعدادات؛ ويُحتسب الاستخدام من حصتك لدى ElevenLabs.",
          "يستخدم فتح الوسائط من رابط أداة yt-dlp؛ راجع شروط الموقع وحقوق نشر الفيديو أولًا. وبحسب الدليل، تخبرك القائمة مساعدة ثم التحقق من التحديثات بوجود إصدار أحدث.",
          "بحسب الدليل، تُكتب تفاصيل الأعطال في ملف سجل على حاسوبك؛ وترفقه بنفسك عند الإبلاغ عن خطأ على GitHub.",
          "لم يُعثر على سياسة خصوصية أو شروط استخدام أو بيانات قانونية للشركة في الموقع أو README أو الدليل، لذا فإن تعامل المطوّر مع البيانات خارج هذه الأوصاف غير مذكور.",
          "الأصوات في التسجيلات بيانات شخصية وقد تكون محمية بحقوق النشر؛ وقد يتطلب تفريغ تسجيلات الآخرين أو ترجمتها أو دبلجتها موافقتهم. هذه ملاحظة عامة وليست استشارة قانونية، وتبقى مسؤولًا عمّا تعالجه."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Tero Subtitler مقابل البدائل",
        "content": [
          "أدوات الترجمة والتفريغ هذه موجودة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Tero Subtitler",
            "اخترها عندما": "تريد محرّرًا مع Whisper اختياريًا",
            "السعر": "مجاني (الموقع)"
          },
          {
            "الأداة": "[Subtitle Edit](/ar/power-local-llm/subtitle-edit-review)",
            "اخترها عندما": "تريد محرّر ترجمات بترجمة محلية وسحابية",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Vibe](/ar/power-local-llm/vibe-transcribe-review)",
            "اخترها عندما": "تريد نصوصًا مفرّغة أساسًا لا محرّر ترجمات",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Buzz Captions](/ar/power-local-llm/buzz-captions-review)",
            "اخترها عندما": "تريد تطبيقًا يفرّغ ويصدّر الترجمات",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Tero Subtitler مجاني؟",
            "a": "نعم، بحسب الموقع: هو مجاني بترخيص واحد لجميع المستخدمين، بما في ذلك العمل والهواية والتعليم. ويذكر مستودع GitHub ترخيص Mozilla Public License 2.0، ويدعو الموقع إلى تبرعات اختيارية."
          },
          {
            "q": "ما أجزاء Tero Subtitler التي تحتاج إلى الإنترنت؟",
            "a": "بحسب الدليل: الترجمة التلقائية (Google Translate)، وتحويل النص إلى كلام والدبلجة (ElevenLabs بمفتاح API الخاص بك)، وفتح الوسائط من رابط (yt-dlp). ويقول الدليل إن معالج الإعداد والإعدادات ينزّلان البرامج المساعدة والنماذج الصوتية داخل التطبيق. لم تختبر PromptQuorum الاستخدام دون اتصال."
          },
          {
            "q": "هل يحتاج Tero Subtitler إلى بطاقة رسوميات؟",
            "a": "لا يُذكر أي شرط لبطاقة رسوميات. يصف الدليل Whisper.cpp بأنه خيار لأي حاسوب يعمل على المعالج بسرعة جيدة مع النماذج الأصغر أو المكمّمة، ويصف Faster-Whisper بأنه الخيار الأسرع لبطاقات NVIDIA."
          },
          {
            "q": "هل يستطيع Tero Subtitler تسمية من يتحدث؟",
            "a": "نعم، مع محرّك Faster-Whisper: يصف الدليل خيار تحديد المتحدثين الذي يكتب «متحدث 1» و«متحدث 2» في حقل الممثل. ويسمّي النتيجة مسودة أولى، ويشير إلى أن ملفات SubRip لا تحتوي على حقل لذلك."
          },
          {
            "q": "ما صيغ الترجمة التي يدعمها؟",
            "a": "يذكر README أكثر من 45 صيغة، منها SubRip وWebVTT وASS وTTML وEBU STL وNetflix وiTunes Timed Text، إضافة إلى استيراد وتصدير ترجمات Blu-ray SUP."
          },
          {
            "q": "ما أحدث إصدار من Tero Subtitler؟",
            "a": "أحدث إصدار مرقّم على GitHub هو 1.0.2.3، نُشر في 18 سبتمبر 2026، بحسب [صفحة إصدارات المشروع](https://github.com/URUWorks/TeroSubtitler/releases) (روجعت في 24 ديسمبر 2026). يصنّفه GitHub إصدارًا أوليًا، وتبعه في 22 ديسمبر 2026 إصدار ليلي متتابع هو 1.0.2.4. لم تختبر PromptQuorum هذين الإصدارين."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Tero Subtitler مُعدّي الترجمات الذين يريدون محرّرًا مفتوح المصدر (يصفه موقعه بأنه مجاني) بخط زمني بشكل الموجة وفحوص جودة وتحويل اختياري للصوت إلى نص بـ Whisper على حاسوبهم، كما يصفه الدليل.",
          "التحفظات: لم تختبر PromptQuorum سرعة التفريغ ولا جودته، وبحسب الدليل فإن الترجمة التلقائية وتحويل النص إلى كلام خدمتان عبر الإنترنت، ويصنّف GitHub كل الإصدارات إصدارات أولية، ولم تجد PromptQuorum سياسة خصوصية من المطوّر ولا اسم شركة أو بلد في صفحاته."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[Website](https://uruworks.net) — الميزات والمنصات والتنزيلات.",
          "[GitHub](https://github.com/URUWorks/TeroSubtitler) — README والترخيص.",
          "[Releases](https://github.com/URUWorks/TeroSubtitler/releases) — الإصدار 1.0.2.3 والإصدارات الليلية.",
          "[Handbook](https://handbook.uruworks.net) — التثبيت وتحويل الصوت إلى نص والترجمة التلقائية وتحويل النص إلى كلام والدبلجة.",
          "[Commits](https://github.com/URUWorks/TeroSubtitler/commits/main) — آخر تحديث للفرع الرئيسي.",
          "[UW_WhisperCPP](https://github.com/URUWorks/UW_WhisperCPP) — إصدارات whisper.cpp من المطوّر ودعم GPU."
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
    "heroImage": "/images/tero-subtitler-review-hero-ko.webp",
    "title": "Tero Subtitler 리뷰: Whisper를 쓰는 무료 자막 편집기",
    "seoTitle": "Tero Subtitler 리뷰: 무료 오픈소스 자막 편집기",
    "intro": "Tero Subtitler는 URUWorks가 만든 Windows, macOS, Linux용 오픈소스 자막 편집기로, 공식 사이트는 무료라고 설명합니다. 자막 편집, 싱크 조정, 변환에 더해 Whisper 엔진으로 오디오에서 자막을 만들 수 있습니다. 이 리뷰는 그 기능, 데이터 흐름, 대안을 다룹니다.",
    "metaDescription": "Tero Subtitler는 Windows·Mac·Linux용 무료 자막 편집기로 Whisper 음성-텍스트를 선택해 쓸 수 있습니다. 기능과 데이터 흐름, 한계. 출처를 확인했습니다.",
    "twitterDescription": "Tero Subtitler 리뷰: Windows·Mac·Linux용 무료 오픈소스 자막 편집기, Whisper 음성-텍스트는 선택 사항. 출처를 확인했으며 직접 사용해 보지는 않았습니다.",
    "audience": "Windows, Mac, Linux에서 자막의 싱크 조정, 변환, 생성을 한 편집기에서 하고 싶은 자막 제작자, 영상 편집자, 크리에이터와, 개발사 페이지에 따라 어떤 기능이 네트워크를 쓰는지 알고 싶은 분을 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tero subtitler review",
    "targetKeywords": [
      "tero subtitler 리뷰",
      "무료 자막 편집기 whisper",
      "오픈소스 자막 편집기 windows mac linux",
      "오디오에서 자막 생성 로컬",
      "tero subtitler 음성 텍스트 변환"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Tero Subtitler는 Windows, macOS, Linux용 오픈소스 자막 편집기(공식 사이트는 무료라고 설명)로, Whisper.cpp 또는 Faster-Whisper 엔진으로 오디오에서 자막을 만들 수 있으며, 핸드북은 이 엔진들이 사용자의 컴퓨터에서 실행된다고 설명합니다.** 핸드북에 따르면 자동 번역과 음성 합성은 온라인 서비스를 사용합니다. 소스 코드는 MPL-2.0 라이선스로 GitHub에 공개되어 있습니다. 이 리뷰는 공식 사이트, 저장소, 릴리스 페이지, 핸드북을 바탕으로 했으며 직접 사용해 본 결과가 아닙니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Tero Subtitler는 내 오디오를 클라우드로 보내나요?",
        "answer": "음성-텍스트 변환에 대해 핸드북은 Whisper.cpp와 Faster-Whisper를 사용자가 내려받아 쓰는 보조 프로그램으로 설명하며, 프로세서 또는 NVIDIA 그래픽카드에서 실행된다고 합니다. 핸드북에 따르면 자동 번역은 Google 번역을 사용하며 인터넷 연결이 필요하고, 음성 합성과 더빙은 사용자 본인의 API 키로 ElevenLabs 서비스를 사용합니다. PromptQuorum은 개발사의 개인정보 처리방침을 찾지 못했고 네트워크 트래픽도 확인하지 않았습니다.",
        "bullets": [
          "공식 사이트에 따르면 무료 오픈소스이며, GitHub에는 MPL-2.0 라이선스로 표시되어 있습니다.",
          "Windows, macOS, Linux. 음성-텍스트 변환은 Whisper.cpp와 Faster-Whisper 엔진.",
          "확인한 최신 번호 릴리스: 1.0.2.3(2026년 9월 18일 공개). 커밋은 2026년 12월 24일까지 이어졌습니다."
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
        "label": "Tero Subtitler 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "하는 일",
        "anchor": "what-is-tero-subtitler"
      },
      {
        "label": "엔진과 한계",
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
            "text": "Tero Subtitler는 Windows, macOS, Linux용 오픈소스 데스크톱 자막 편집기(공식 사이트는 무료라고 설명)로, 음성-텍스트 변환 도구는 Whisper 엔진을 쓰며 핸드북에 따르면 이 엔진은 사용자의 컴퓨터에서 실행됩니다."
          },
          {
            "type": "plain-terms",
            "text": "영상을 열고, 앱이 Whisper 엔진과 모델을 내려받게 한 뒤, 타임코드가 있는 자막을 만들고 편집·점검·변환합니다. 핸드북에 따르면 번역과 음성 합성은 온라인 서비스를 사용합니다."
          }
        ],
        "items": [
          "음성-텍스트 변환: Whisper.cpp 또는 Faster-Whisper를 선택해 내려받음. 핸드북에 따르면 화자 라벨에는 Faster-Whisper가 필요합니다.",
          "편집: 파형 타임라인, 샷 전환 감지, 품질 점검, 45개가 넘는 자막 형식(README 기준).",
          "온라인 부분: 자동 번역은 Google 번역, 음성 합성과 더빙은 본인 API 키로 ElevenLabs 사용(핸드북 기준).",
          "개발사의 설명: 공식 사이트는 모든 사용자에게 단일 라이선스로 무료라고 하며, GitHub에는 MPL-2.0으로 표시되어 있고, 개인정보 처리방침은 찾지 못했습니다.",
          "확인한 최신 번호 릴리스: 1.0.2.3(2026년 9월 18일 공개). 2026년 12월 22일에 나이틀리 빌드가 이어졌습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Tero Subtitler 받기",
        "content": [
          "**Tero Subtitler는 공식 사이트에서 내려받을 수 있으며, 사이트는 GitHub 릴리스 페이지로 연결됩니다.** 최신 번호 릴리스에는 Windows 설치 프로그램과 휴대용 zip, 앱이 든 macOS용 zip, Linux용 zip이 있습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "공식 사이트",
            "링크": "[uruworks.net](https://uruworks.net)"
          },
          {
            "항목": "다운로드(전체 플랫폼)",
            "링크": "[Tero Subtitler 릴리스](https://github.com/URUWorks/TeroSubtitler/releases)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 Tero Subtitler](https://github.com/URUWorks/TeroSubtitler)"
          },
          {
            "항목": "핸드북",
            "링크": "[handbook.uruworks.net](https://handbook.uruworks.net)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "공식 사이트, README, 핸드북에서 찾지 못함"
          }
        ],
        "note": "핸드북에 따르면 Windows 설치 프로그램은 선택형 보조 프로그램을 내려받을 수 있고, 처음 실행할 때 마법사가 나머지 설치를 안내합니다. GitHub는 이 프로젝트의 모든 릴리스를 사전 릴리스로 표시하며, 프로젝트는 나이틀리 빌드도 계속 공개합니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Tero Subtitler"
        ],
        "rows": [
          {
            "항목": "버전",
            "Tero Subtitler": "1.0.2.3(최신 번호 릴리스)"
          },
          {
            "항목": "공개일",
            "Tero Subtitler": "2026년 9월 18일"
          },
          {
            "항목": "나이틀리 빌드",
            "Tero Subtitler": "1.0.2.4, 2026년 12월 22일"
          },
          {
            "항목": "마지막 커밋",
            "Tero Subtitler": "2026년 12월 24일"
          },
          {
            "항목": "라이선스",
            "Tero Subtitler": "MPL-2.0(GitHub)"
          },
          {
            "항목": "플랫폼",
            "Tero Subtitler": "Windows, macOS, Linux"
          },
          {
            "항목": "음성-텍스트 변환",
            "Tero Subtitler": "Whisper 엔진, 컴퓨터에서 실행(핸드북)"
          },
          {
            "항목": "번역과 음성",
            "Tero Subtitler": "온라인: Google, ElevenLabs(핸드북)"
          },
          {
            "항목": "가격",
            "Tero Subtitler": "무료(공식 사이트)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-tero-subtitler",
        "title": "Tero Subtitler가 하는 일",
        "content": [
          "**Tero Subtitler는 자막을 만들고, 싱크를 맞추고, 점검하고, 변환하는 데스크톱 편집기입니다.** README에는 파형과 내장 샷 전환 감지가 있는 타임라인, 찾기 및 바꾸기, 자동 백업, 번역 메모리, 품질 관리·검증 도구, 45개가 넘는 자막 형식 지원이 나와 있습니다.",
          "음성-텍스트 변환 도구(미디어, 오디오를 텍스트로)는 영상이나 오디오 파일에서 Whisper.cpp 또는 Faster-Whisper로 자막을 만듭니다. 핸드북에는 말하는 언어 지정 또는 자동 감지, 읽기 속도 규칙을 따르는 스마트 분할, 영어로 번역, Faster-Whisper를 사용한 화자 식별 옵션이 나와 있습니다.",
          "README에 나온 다른 도구로는 Tesseract OCR을 이용한 Blu-ray SUP 자막 가져오기·내보내기, 일괄 변환, 자막이 영상에 입혀진 영상 생성, ElevenLabs를 통한 음성 합성과 영상 더빙, yt-dlp로 URL에서 미디어 열기가 있습니다. 편집기는 일반 텍스트 대본을 오디오에 맞춰 싱크할 수도 있습니다."
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "엔진과 한계",
        "content": [
          "**편집기 자체에는 음성 모델이 없으며, 핸드북에 따르면 두 Whisper 엔진과 모델은 따로 내려받습니다.**"
        ],
        "columns": [
          "항목",
          "개발사 설명",
          "한계"
        ],
        "rows": [
          {
            "항목": "엔진",
            "개발사 설명": "Whisper.cpp(모든 컴퓨터), Faster-Whisper(NVIDIA)",
            "한계": "선택 사항, 앱에서 내려받음"
          },
          {
            "항목": "모델",
            "개발사 설명": "tiny(약 75 MB)부터 large-v3(1.5~3 GB)까지",
            "한계": "정확도는 여기서 검증 안 함"
          },
          {
            "항목": "Whisper.cpp GPU",
            "개발사 설명": "Vulkan(Windows, Linux x64), Metal(Apple silicon)",
            "한계": "다른 시스템은 프로세서만"
          },
          {
            "항목": "NVIDIA GPU",
            "개발사 설명": "Faster-Whisper, NVIDIA 라이브러리 약 1.3 GB",
            "한계": "없으면 프로세서 사용"
          },
          {
            "항목": "화자 라벨",
            "개발사 설명": "화자 식별, Faster-Whisper에서만",
            "한계": "초안이므로 직접 확인"
          },
          {
            "항목": "언어",
            "개발사 설명": "말하는 언어 또는 자동 감지",
            "한계": "지원 언어 수 미기재"
          },
          {
            "항목": "기기",
            "개발사 설명": "Windows 7~11, macOS, Linux(공식 사이트)",
            "한계": "모바일 앱 미기재"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**핸드북은 Whisper 엔진을 사용자의 컴퓨터에서 실행되는 보조 프로그램으로 설명하며, 자동 번역, 음성 합성, 더빙은 온라인 서비스를 사용한다고 밝힙니다.** PromptQuorum은 트래픽을 확인하지 않았고, 개발사가 공개한 개인정보 처리방침이나 회사 정보도 찾지 못했습니다."
        ],
        "items": [
          "음성-텍스트 변환: 핸드북에 따르면 Whisper.cpp는 프로세서에서 실행되고 Faster-Whisper는 NVIDIA 그래픽카드를 쓸 수 있습니다. 모델은 앱 안에서 내려받습니다. 엔진과 모델을 어디서 내려받는지는 확인하지 않았습니다.",
          "자동 번역: 핸드북은 Google 번역을 사용하며 인터넷 연결이 필요하다고 하고, 기계 번역은 검토하라고 권합니다.",
          "음성 합성과 더빙: 핸드북은 둘 다 ElevenLabs 음성 서비스를 쓴다고 하며, 설정에 본인의 ElevenLabs API 키를 입력합니다. 사용량은 ElevenLabs 할당량에서 차감됩니다.",
          "URL에서 미디어를 여는 기능은 yt-dlp를 사용합니다. 먼저 해당 사이트의 약관과 영상의 저작권을 확인하세요. 핸드북에 따르면 도움말의 업데이트 확인에서 새 버전이 있는지 알려 줍니다.",
          "핸드북에 따르면 충돌 정보는 사용자 컴퓨터의 로그 파일에 기록되며, GitHub에 버그를 제보할 때 직접 첨부합니다.",
          "공식 사이트, README, 핸드북에서 개인정보 처리방침, 이용 약관, 사업자 정보를 찾지 못했으므로, 이 설명 외에 개발사가 데이터를 어떻게 다루는지는 밝혀져 있지 않습니다.",
          "녹음 속 목소리는 개인정보이며 저작권으로 보호될 수 있습니다. 다른 사람의 녹음을 받아쓰거나 번역하거나 더빙하려면 그 사람의 동의가 필요할 수 있습니다. 이는 일반적인 안내이며 법률 자문이 아니고, 처리하는 내용에 대한 책임은 사용자에게 있습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Tero Subtitler와 대안 비교",
        "content": [
          "디렉터리에는 다음 자막·변환 도구도 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Tero Subtitler",
            "이럴 때 선택": "선택형 Whisper가 있는 편집기를 원할 때",
            "가격": "무료(공식 사이트)"
          },
          {
            "도구": "[Subtitle Edit](/ko/power-local-llm/subtitle-edit-review)",
            "이럴 때 선택": "로컬·클라우드 번역이 되는 자막 편집기를 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Vibe](/ko/power-local-llm/vibe-transcribe-review)",
            "이럴 때 선택": "자막 편집기보다 받아쓰기 결과가 주목적일 때",
            "가격": "무료"
          },
          {
            "도구": "[Buzz Captions](/ko/power-local-llm/buzz-captions-review)",
            "이럴 때 선택": "받아쓰고 자막을 내보내는 앱을 원할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Tero Subtitler는 무료인가요?",
            "a": "네, 공식 사이트에 따르면 업무, 취미, 교육을 포함해 모든 사용자에게 단일 라이선스로 무료입니다. GitHub 저장소에는 Mozilla Public License 2.0으로 표시되어 있고, 사이트는 자발적인 후원을 안내합니다."
          },
          {
            "q": "Tero Subtitler의 어떤 기능에 인터넷이 필요한가요?",
            "a": "핸드북에 따르면 자동 번역(Google 번역), 음성 합성과 더빙(본인 API 키로 ElevenLabs), URL에서 미디어 열기(yt-dlp)입니다. 핸드북은 설정 마법사와 설정 화면이 보조 프로그램과 음성 모델을 앱 안에서 내려받는다고 설명합니다. PromptQuorum은 오프라인 사용을 시험하지 않았습니다."
          },
          {
            "q": "Tero Subtitler에 GPU가 필요한가요?",
            "a": "GPU 요구 사항은 나와 있지 않습니다. 핸드북은 Whisper.cpp를 어떤 컴퓨터에서든 프로세서로 실행되는 선택지로, 작거나 양자화된 모델에서는 속도가 괜찮다고 설명하고, Faster-Whisper를 NVIDIA 그래픽카드용 더 빠른 선택지로 설명합니다."
          },
          {
            "q": "Tero Subtitler는 누가 말하는지 표시할 수 있나요?",
            "a": "네, Faster-Whisper 엔진을 쓸 때 가능합니다. 핸드북에는 화자 식별 옵션이 있어 화자 1, 화자 2를 배우 필드에 기록한다고 나와 있습니다. 결과는 초안이며, SubRip 파일에는 이를 담을 필드가 없다고도 적혀 있습니다."
          },
          {
            "q": "어떤 자막 형식을 지원하나요?",
            "a": "README에는 SubRip, WebVTT, ASS, TTML, EBU STL, Netflix 및 iTunes Timed Text 등 45개가 넘는 형식과 Blu-ray SUP 자막 가져오기·내보내기가 나와 있습니다."
          },
          {
            "q": "Tero Subtitler의 최신 버전은 무엇인가요?",
            "a": "GitHub의 [프로젝트 릴리스 페이지](https://github.com/URUWorks/TeroSubtitler/releases)(2026년 12월 24일 확인)에 따르면 최신 번호 릴리스는 2026년 9월 18일에 공개된 1.0.2.3입니다. GitHub는 이를 사전 릴리스로 표시하며, 2026년 12월 22일에는 지속적인 나이틀리 빌드 1.0.2.4가 이어졌습니다. PromptQuorum은 이 버전들을 시험하지 않았습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Tero Subtitler는 파형 타임라인, 품질 점검, 그리고 핸드북 설명대로 자신의 컴퓨터에서 실행되는 선택형 Whisper 음성-텍스트 변환을 갖춘 오픈소스 편집기(공식 사이트는 무료라고 설명)를 원하는 자막 제작자에게 맞습니다.",
          "유의할 점: PromptQuorum은 받아쓰기 속도와 품질을 검증하지 않았고, 핸드북에 따르면 자동 번역과 음성 합성은 온라인 서비스이며, GitHub는 모든 릴리스를 사전 릴리스로 표시하고, PromptQuorum은 개발사의 개인정보 처리방침도 페이지에 명시된 회사나 국가도 찾지 못했습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Website](https://uruworks.net) — 기능, 플랫폼, 다운로드.",
          "[GitHub](https://github.com/URUWorks/TeroSubtitler) — README와 라이선스.",
          "[Releases](https://github.com/URUWorks/TeroSubtitler/releases) — 버전 1.0.2.3과 나이틀리 빌드.",
          "[Handbook](https://handbook.uruworks.net) — 설치, 음성-텍스트 변환, 자동 번역, 음성 합성, 더빙.",
          "[Commits](https://github.com/URUWorks/TeroSubtitler/commits/main) — 메인 브랜치의 마지막 업데이트.",
          "[UW_WhisperCPP](https://github.com/URUWorks/UW_WhisperCPP) — 개발사의 whisper.cpp 빌드와 GPU 지원."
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
