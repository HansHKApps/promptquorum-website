// Vibe Review: free open-source transcription app for audio and video files on Windows, macOS and Linux (local speech models)
// Slug: vibe-transcribe-review
// Facts read 2026-12-23 from the GitHub repository thewh1teagle/vibe (README, LICENSE, GitHub API, release v3.4.0, release notes 3.4.0, privacy policy, docs/ARCHITECTURE.md, model catalog models.json,
// website i18n strings) and the official website thewh1teagle.github.io/vibe. Not hands-on tested, no network capture.
// Stale-project warning is OFF (release 3.4.0 on 2026-12-01, last push 2026-12-01).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/vibe-transcribe-review-hero-en.webp",
    "title": "Vibe Review: Free Transcription App With Phone Recording",
    "seoTitle": "Vibe Review: Free Transcription App With Phone Recording",
    "intro": "Vibe is a free, open-source desktop app that turns audio and video files into text on your own computer, using Whisper, Parakeet and Nemotron speech models. This review covers features, privacy limits and alternatives.",
    "metaDescription": "Vibe Review: free MIT-licensed transcription for Windows, Mac and Linux that also takes recordings from your phone by QR code. Setup and privacy.",
    "twitterDescription": "Vibe review: free open-source transcription on Windows, Mac and Linux with local speech models, plus recording from your phone by QR code.",
    "audience": "People on Windows, Mac or Linux who want to turn recordings, videos or meetings into text and subtitles on their own computer, and who want to know which optional features use the network.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "vibe transcription review",
    "targetKeywords": [
      "vibe transcription app review",
      "free offline transcription app",
      "open source whisper desktop app",
      "transcribe audio and video locally",
      "vibe speech to text windows mac linux"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Vibe turns your phone into a recorder for your computer: scan a QR code once and the computer transcribes what you record, with no app to install on the phone, according to the README.** It is a free, MIT-licensed desktop app for Windows, macOS and Linux that transcribes audio and video files with local Whisper, Parakeet and Nemotron models and exports subtitles and documents.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Vibe send my audio to the cloud?",
        "answer": "Not for transcription, according to the maker. The README calls transcription fully offline, and the privacy policy says it happens on the device after the model download. The policy adds that anonymous analytics can be disabled and that the optional summary sends the transcript to the Claude API. The README also describes recording from your phone: scan a QR code once and your computer does the transcribing.",
        "bullets": [
          "Free and MIT-licensed, according to the repository.",
          "Windows, macOS and Linux; Whisper, Parakeet and Nemotron models.",
          "Latest release read: 3.4.0, published on 1 December 2026."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get Vibe",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What Vibe Does",
        "anchor": "what-is-vibe"
      },
      {
        "label": "Phone Recording and Custom Models",
        "anchor": "phone-recording-and-models"
      },
      {
        "label": "How to Set Up Vibe",
        "anchor": "setup"
      },
      {
        "label": "Models and Limits",
        "anchor": "model-and-limits"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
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
            "text": "Vibe is a free, open-source desktop app for Windows, macOS and Linux that transcribes audio and video on the computer."
          },
          {
            "type": "plain-terms",
            "text": "You add a file, paste a video link or record from the microphone or system audio, pick a speech model, and get text that you can export as subtitles or documents."
          }
        ],
        "items": [
          "Models: Whisper, Parakeet TDT v3 and Nemotron 3.5, downloaded inside the app.",
          "Export: SRT, VTT, TXT, HTML, PDF, JSON and DOCX, with optional speaker identification.",
          "Optional extras: summaries with the Claude API, or local analysis with Ollama.",
          "According to the privacy policy, transcription runs on the device; analytics can be disabled and summaries are off by default.",
          "Latest release read: 3.4.0, published on 1 December 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested Vibe. This review is based on the repository, the release notes and the privacy policy."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Vibe",
        "content": [
          "**Install Vibe from the official website or from the GitHub release page.** The release has disk images for Apple Silicon and Intel Macs, a Windows x64 installer and .deb and .rpm packages for Linux."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[thewh1teagle.github.io/vibe](https://thewh1teagle.github.io/vibe/)"
          },
          {
            "Item": "Downloads (all platforms)",
            "Link": "[Vibe releases](https://github.com/thewh1teagle/vibe/releases)"
          },
          {
            "Item": "Source code",
            "Link": "[Vibe on GitHub](https://github.com/thewh1teagle/vibe)"
          },
          {
            "Item": "Documentation",
            "Link": "[Vibe docs](https://github.com/thewh1teagle/vibe/tree/main/docs)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Privacy policy](https://github.com/thewh1teagle/vibe/blob/main/website/public/privacy_policy.md)"
          }
        ],
        "note": "On Linux the website also lists a quick-install script and an Arch package. The 3.4.0 release notes mention fixes for macOS 12 and for Intel Macs, where transcription now runs on the CPU."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Vibe"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Vibe": "3.4.0"
          },
          {
            "Attribute": "Released",
            "Vibe": "1 December 2026"
          },
          {
            "Attribute": "Last commit",
            "Vibe": "1 December 2026"
          },
          {
            "Attribute": "Licence",
            "Vibe": "MIT; models carry their own"
          },
          {
            "Attribute": "Platform",
            "Vibe": "Windows, macOS, Linux"
          },
          {
            "Attribute": "Processing",
            "Vibe": "On the device; GPU or CPU"
          },
          {
            "Attribute": "Price",
            "Vibe": "Free"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-vibe",
        "title": "What Vibe Does",
        "content": [
          "**Vibe is a transcription app for recordings: you add audio or video files, or record, and it writes the text on your computer.** It accepts formats such as MP4, MKV, MP3 and WAV, and can transcribe a video from a pasted link from sites such as YouTube.",
          "Whole folders can be queued for batch transcription. The README lists a live preview, export to SRT, VTT, TXT, HTML, PDF, JSON and DOCX, printing, speaker identification, translation to English and a stable-timestamps mode for subtitles.",
          "Optional extras are recording from the microphone or system audio (3.4.0 adds crash recovery for recordings), a command-line interface, an HTTP API with Swagger docs, summaries with the Claude API and local analysis with Ollama."
        ]
      },
      "localModels": {
        "id": "phone-recording-and-models",
        "title": "Phone Recording and Custom Models",
        "content": [
          "**Your phone can be the microphone while the computer does the work.** The README says it works on iOS and Android with nothing to install from an app store. The developer’s [commit note](https://github.com/thewh1teagle/vibe/commit/c9fc8af66259e1db1309d50fe27d2ae88205f1f0) says the traffic from the phone browser is relayed and end-to-end encrypted. Beyond the built-in catalogue, the 3.3.8 notes say any Parakeet TDT model in GGUF format now loads."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Vibe",
        "content": [
          "**Install, download a model, add a file.**"
        ],
        "numberedItems": [
          "Download the installer for your system from the [release page](https://github.com/thewh1teagle/vibe/releases): .dmg for Apple Silicon or Intel Macs, setup.exe for Windows, .deb or .rpm for Linux.",
          "Install and open Vibe, then download a speech model inside the app.",
          "Add audio or video files, paste a link, or record from the microphone or system audio.",
          "Check the text and export it, for example as SRT, DOCX or PDF.",
          "To record from a phone, scan the QR code shown by the app once."
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "Models and Limits",
        "content": [
          "**Vibe runs several speech models and downloads them on demand.** The models in the catalog carry their own licences, for example MIT for Whisper and CC BY 4.0 for Parakeet."
        ],
        "columns": [
          "Item",
          "What the project says",
          "Limit"
        ],
        "rows": [
          {
            "Item": "Models",
            "What the project says": "Whisper, Parakeet TDT v3, Nemotron 3.5",
            "Limit": "About 75 MB to 3 GB per download"
          },
          {
            "Item": "Languages",
            "What the project says": "Up to about 100 (website)",
            "Limit": "No per-language accuracy figures were found"
          },
          {
            "Item": "Hardware",
            "What the project says": "GPU via Vulkan or CoreML; CPU option",
            "Limit": "No RAM figure stated"
          },
          {
            "Item": "Devices",
            "What the project says": "Windows, macOS, Linux",
            "Limit": "No iOS or Android app listed"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Meeting:** record microphone and system audio together; 3.4.0 brings back an interrupted recording after a crash.",
          "**Subtitles:** transcribe a video and export SRT or VTT, with stable timestamps if timing matters.",
          "**Archive:** queue a whole folder for batch transcription."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Assuming the summary is local.** Summarize sends the transcript to the Claude API; use Ollama for local analysis.",
          "**Testing crashes with a custom model.** The [troubleshooting guide](https://github.com/thewh1teagle/vibe/blob/main/docs/DEBUG.md) asks you to retry with the default model.",
          "**Antivirus removing the engine.** The 3.4.0 notes say this is the usual reason the transcription engine file goes missing.",
          "**Forgetting analytics.** Turn it off in Settings or set DO_NOT_TRACK=1."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**According to the privacy policy, transcription happens on the device after the model download; analytics, link downloads and the optional summary use the network.**"
        ],
        "items": [
          "The privacy policy says transcription runs entirely on the local device once the model files are downloaded, and that the app can work with the internet disconnected.",
          "The policy says anonymous analytics (event names, error messages, OS name, app version and coarse country, no IP stored) are collected through Aptabase and can be disabled in Settings.",
          "Summarize, in the More Options menu, sends the transcript to the Claude API; the policy says it is off by default. The README presents Ollama for local analysis.",
          "Transcribing a pasted video link has to download that video from the site; check that site’s terms and the video’s copyright first. Updates come from GitHub releases.",
          "The policy states that the app applies no encryption; you choose where transcripts are saved.",
          "The developer’s [commit note](https://github.com/thewh1teagle/vibe/commit/c9fc8af66259e1db1309d50fe27d2ae88205f1f0) says the traffic from the phone browser is relayed and end-to-end encrypted."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Vibe vs. Alternatives",
        "content": [
          "These transcription tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Vibe",
            "Pick it when": "You want a free open-source app for audio and video files on Windows, Mac or Linux",
            "Price": "Free"
          },
          {
            "Tool": "[Buzz Captions](/power-local-llm/buzz-captions-review)",
            "Pick it when": "You want another free open-source desktop app that exports subtitles",
            "Price": "Free"
          },
          {
            "Tool": "[Aiko](/power-local-llm/aiko-review)",
            "Pick it when": "You use Apple devices and prefer a one-time price",
            "Price": "Paid"
          },
          {
            "Tool": "[MacWhisper](/power-local-llm/macwhisper-review)",
            "Pick it when": "You use a Mac or iPhone and want a free tier with paid options",
            "Price": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Vibe free?",
            "a": "Yes. The repository is MIT-licensed and the website calls Vibe free and open source."
          },
          {
            "q": "Which languages does Vibe support?",
            "a": "The website says up to about 100 languages. Whisper models are multilingual; the model catalog also lists language-specific models, and its Parakeet and Nemotron models cover 25 and 35 languages."
          },
          {
            "q": "Does Vibe need a GPU?",
            "a": "No GPU requirement is stated. The README says Vibe is optimized for GPUs through Vulkan and CoreML, and the 3.4.0 release notes mention a Transcribe on CPU option."
          },
          {
            "q": "Does Vibe work offline?",
            "a": "According to the privacy policy, yes: after the model files are downloaded, transcription runs without an internet connection. Updates, link downloads and the Claude API summary need the network."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Vibe suits people who want free, open-source transcription of audio and video files on Windows, Mac or Linux, with the speech models running on their own computer, as the maker describes.",
          "Keep in mind: the optional Claude API summary sends text to a third party, anonymous analytics are on until you turn them off, and the project is run by an individual developer whose pages name no company or country."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/thewh1teagle/vibe) — README and licence.",
          "[Releases](https://github.com/thewh1teagle/vibe/releases) — version 3.4.0.",
          "[Privacy policy](https://github.com/thewh1teagle/vibe/blob/main/website/public/privacy_policy.md) — data handling.",
          "[Release notes 3.4.0](https://github.com/thewh1teagle/vibe/blob/main/i18n/changelog/3.4.0.md) — recordings, downloads and fixes.",
          "[Model catalog](https://github.com/thewh1teagle/vibe/blob/main/website/public/models.json) — models, sizes and languages.",
          "[Architecture](https://github.com/thewh1teagle/vibe/blob/main/docs/ARCHITECTURE.md) — local server and engines.",
          "[Website](https://thewh1teagle.github.io/vibe/) — features and downloads."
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
    },
    "originalSource": "https://thewh1teagle.github.io/vibe/",
    "nugget": {
      "angle": "record on your phone, transcribe on your computer",
      "fact": "The README lists recording from your phone by scanning a QR code once, with the computer doing the transcribing and nothing to install from an app store.",
      "sourceUrl": "https://github.com/thewh1teagle/vibe#features-",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/vibe-transcribe-review-hero-de.webp",
    "title": "Vibe Review: Kostenlos transkribieren, auch vom Handy aus",
    "seoTitle": "Vibe Review: Kostenlos transkribieren, auch vom Handy aus",
    "intro": "Vibe ist eine kostenlose Open-Source-Desktop-App, die Audio- und Videodateien auf Ihrem eigenen Rechner in Text umwandelt, mit den Sprachmodellen Whisper, Parakeet und Nemotron. Diese Rezension behandelt Funktionen, Datenschutzgrenzen und Alternativen.",
    "metaDescription": "Vibe Review: kostenlose Transkription unter MIT-Lizenz für Windows, Mac und Linux, auch mit Handy-Aufnahme per QR-Code. Einrichtung und Datenschutz.",
    "twitterDescription": "Vibe Review: kostenlose Open-Source-Transkription auf Windows, Mac und Linux mit lokalen Sprachmodellen, dazu Handy-Aufnahme per QR-Code.",
    "audience": "Nutzer von Windows, Mac oder Linux, die Aufnahmen, Videos oder Meetings auf dem eigenen Rechner in Text und Untertitel umwandeln möchten und wissen wollen, welche optionalen Funktionen das Netz nutzen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "vibe transcription review",
    "targetKeywords": [
      "vibe transkription test",
      "kostenlose offline transkription app",
      "open source whisper desktop app",
      "audio und video lokal transkribieren",
      "vibe spracherkennung windows mac linux"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Vibe macht Ihr Handy zum Aufnahmegerät für den Rechner: Laut README scannen Sie einmal einen QR-Code, und der Computer transkribiert, ohne App auf dem Handy.** Die kostenlose Desktop-App unter MIT-Lizenz für Windows, macOS und Linux transkribiert Audio- und Videodateien mit lokalen Whisper-, Parakeet- und Nemotron-Modellen und exportiert Untertitel und Dokumente.",
    "quickAnswerTop": {
      "de": {
        "question": "Sendet Vibe meine Audiodaten in die Cloud?",
        "answer": "Für die Transkription nicht, laut Hersteller. Die README nennt die Transkription vollständig offline, und die Datenschutzerklärung sagt, sie finde nach dem Modell-Download auf dem Gerät statt. Die Erklärung ergänzt, dass anonyme Analysen abschaltbar sind und die optionale Zusammenfassung das Transkript an die Claude API sendet. Die README beschreibt außerdem die Aufnahme per Handy: einmal QR-Code scannen, transkribiert wird auf dem Rechner.",
        "bullets": [
          "Kostenlos und unter MIT-Lizenz, laut Repository.",
          "Windows, macOS und Linux; Modelle Whisper, Parakeet und Nemotron.",
          "Gelesene aktuelle Version: 3.4.0, veröffentlicht am 1. Dezember 2026."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vibe holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was Vibe kann",
        "anchor": "what-is-vibe"
      },
      {
        "label": "Handy-Aufnahme und eigene Modelle",
        "anchor": "phone-recording-and-models"
      },
      {
        "label": "Vibe einrichten",
        "anchor": "setup"
      },
      {
        "label": "Modelle und Grenzen",
        "anchor": "model-and-limits"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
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
            "text": "Vibe ist eine kostenlose Open-Source-Desktop-App für Windows, macOS und Linux, die Audio und Video auf dem Rechner transkribiert."
          },
          {
            "type": "plain-terms",
            "text": "Sie fügen eine Datei hinzu, fügen einen Videolink ein oder nehmen über Mikrofon oder Systemaudio auf, wählen ein Sprachmodell und erhalten Text, den Sie als Untertitel oder Dokument exportieren können."
          }
        ],
        "items": [
          "Modelle: Whisper, Parakeet TDT v3 und Nemotron 3.5, in der App heruntergeladen.",
          "Export: SRT, VTT, TXT, HTML, PDF, JSON und DOCX, optional mit Sprechererkennung.",
          "Optionale Extras: Zusammenfassungen mit der Claude API oder lokale Analyse mit Ollama.",
          "Laut Datenschutzerklärung läuft die Transkription auf dem Gerät; Analysen sind abschaltbar, Zusammenfassungen standardmäßig aus.",
          "Gelesene aktuelle Version: 3.4.0, veröffentlicht am 1. Dezember 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Vibe nicht selbst getestet. Diese Einschätzung beruht auf Repository, Release-Notizen und Datenschutzerklärung."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Vibe bekommen",
        "content": [
          "**Installieren Sie Vibe über die offizielle Website oder die GitHub-Release-Seite.** Das Release enthält Disk-Images für Macs mit Apple Silicon und Intel, einen Windows-x64-Installer sowie .deb- und .rpm-Pakete für Linux."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[thewh1teagle.github.io/vibe](https://thewh1teagle.github.io/vibe/)"
          },
          {
            "Angebot": "Downloads (alle Plattformen)",
            "Link": "[Vibe releases](https://github.com/thewh1teagle/vibe/releases)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Vibe on GitHub](https://github.com/thewh1teagle/vibe)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Vibe docs](https://github.com/thewh1teagle/vibe/tree/main/docs)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Privacy policy](https://github.com/thewh1teagle/vibe/blob/main/website/public/privacy_policy.md)"
          }
        ],
        "note": "Unter Linux nennt die Website zusätzlich ein Schnellinstallations-Skript und ein Arch-Paket. Die Versionshinweise zu 3.4.0 erwähnen Korrekturen für macOS 12 und für Intel-Macs, auf denen die Transkription nun auf der CPU läuft."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Vibe"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Vibe": "3.4.0"
          },
          {
            "Merkmal": "Veröffentlicht",
            "Vibe": "1. Dezember 2026"
          },
          {
            "Merkmal": "Letzter Commit",
            "Vibe": "1. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Vibe": "MIT; Modelle mit eigener Lizenz"
          },
          {
            "Merkmal": "Plattform",
            "Vibe": "Windows, macOS, Linux"
          },
          {
            "Merkmal": "Verarbeitung",
            "Vibe": "Auf dem Gerät; GPU oder CPU"
          },
          {
            "Merkmal": "Preis",
            "Vibe": "Kostenlos"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-vibe",
        "title": "Was Vibe kann",
        "content": [
          "**Vibe ist eine Transkriptions-App für Aufnahmen: Sie fügen Audio- oder Videodateien hinzu oder nehmen auf, und die App schreibt den Text auf Ihrem Rechner.** Sie versteht Formate wie MP4, MKV, MP3 und WAV und kann ein Video von einem eingefügten Link, etwa von YouTube, transkribieren.",
          "Ganze Ordner lassen sich für die Stapel-Transkription einreihen. Die README nennt eine Live-Vorschau, Export als SRT, VTT, TXT, HTML, PDF, JSON und DOCX, Drucken, Sprechererkennung, Übersetzung ins Englische und einen Modus für stabile Zeitstempel bei Untertiteln.",
          "Optionale Extras sind die Aufnahme über Mikrofon oder Systemaudio (3.4.0 ergänzt die Wiederherstellung von Aufnahmen nach einem Absturz), eine Kommandozeilen-Schnittstelle, eine HTTP-API mit Swagger-Doku, Zusammenfassungen mit der Claude API und lokale Analyse mit Ollama."
        ]
      },
      "localModels": {
        "id": "phone-recording-and-models",
        "title": "Handy-Aufnahme und eigene Modelle",
        "content": [
          "**Das Handy ist das Mikrofon, der Rechner macht die Arbeit.** Laut README funktioniert das unter iOS und Android ohne Installation aus einem App-Store. Laut [Commit-Notiz](https://github.com/thewh1teagle/vibe/commit/c9fc8af66259e1db1309d50fe27d2ae88205f1f0) des Entwicklers wird der Datenverkehr des Handy-Browsers über ein Relay geleitet und Ende-zu-Ende verschlüsselt. Über den Katalog hinaus lädt Vibe laut den Notizen zu 3.3.8 jedes Parakeet-TDT-Modell im GGUF-Format."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Vibe einrichten",
        "content": [
          "**Installieren, Modell laden, Datei hinzufügen.**"
        ],
        "numberedItems": [
          "Laden Sie den Installer von der [Release-Seite](https://github.com/thewh1teagle/vibe/releases): .dmg für Apple-Silicon- oder Intel-Macs, setup.exe für Windows, .deb oder .rpm für Linux.",
          "Installieren und öffnen Sie Vibe und laden Sie in der App ein Sprachmodell.",
          "Fügen Sie Audio- oder Videodateien hinzu, fügen Sie einen Link ein oder nehmen Sie Mikrofon oder Systemton auf.",
          "Prüfen Sie den Text und exportieren Sie ihn, etwa als SRT, DOCX oder PDF.",
          "Für Handy-Aufnahmen scannen Sie einmal den von der App angezeigten QR-Code."
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "Modelle und Grenzen",
        "content": [
          "**Vibe führt mehrere Sprachmodelle aus und lädt sie bei Bedarf herunter.** Die Modelle im Katalog haben eigene Lizenzen, zum Beispiel MIT für Whisper und CC BY 4.0 für Parakeet."
        ],
        "columns": [
          "Punkt",
          "Laut Projekt",
          "Grenze"
        ],
        "rows": [
          {
            "Punkt": "Modelle",
            "Laut Projekt": "Whisper, Parakeet TDT v3, Nemotron 3.5",
            "Grenze": "Ca. 75 MB bis 3 GB je Download"
          },
          {
            "Punkt": "Sprachen",
            "Laut Projekt": "Bis zu rund 100 (Website)",
            "Grenze": "Keine Genauigkeitswerte je Sprache gefunden"
          },
          {
            "Punkt": "Hardware",
            "Laut Projekt": "GPU über Vulkan oder CoreML; CPU-Option",
            "Grenze": "Kein RAM-Wert genannt"
          },
          {
            "Punkt": "Geräte",
            "Laut Projekt": "Windows, macOS, Linux",
            "Grenze": "Keine iOS- oder Android-App gelistet"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Meeting:** Mikrofon und Systemton gemeinsam aufnehmen; 3.4.0 stellt eine unterbrochene Aufnahme nach einem Absturz wieder her.",
          "**Untertitel:** Video transkribieren und als SRT oder VTT exportieren, bei Bedarf mit stabilen Zeitstempeln.",
          "**Archiv:** einen ganzen Ordner als Stapel verarbeiten."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Die Zusammenfassung für lokal halten.** „Summarize“ sendet das Transkript an die Claude API; für lokale Analyse Ollama nutzen.",
          "**Abstürze mit eigenem Modell prüfen.** Die [Fehlerhilfe](https://github.com/thewh1teagle/vibe/blob/main/docs/DEBUG.md) bittet, es mit dem Standardmodell zu wiederholen.",
          "**Virenscanner entfernt die Engine.** Laut Notizen zu 3.4.0 ist das meist der Grund, wenn die Engine-Datei fehlt.",
          "**Die Analyse vergessen.** In den Einstellungen abschalten oder DO_NOT_TRACK=1 setzen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Datenschutzerklärung läuft die Transkription nach dem Modell-Download auf dem Gerät; Analysen, Link-Downloads und die optionale Zusammenfassung nutzen das Netz.**"
        ],
        "items": [
          "Die Datenschutzerklärung sagt, die Transkription laufe vollständig auf dem lokalen Gerät, sobald die Modelldateien heruntergeladen sind, und die App könne ohne Internetverbindung arbeiten.",
          "Laut Erklärung werden anonyme Analysedaten (Ereignisnamen, Fehlermeldungen, Betriebssystem, App-Version und grobes Land, keine IP-Speicherung) über Aptabase erhoben und lassen sich in den Einstellungen abschalten.",
          "Zusammenfassen im Menü „More Options“ sendet das Transkript an die Claude API; laut Erklärung ist die Funktion standardmäßig aus. Die README stellt Ollama für lokale Analyse vor.",
          "Beim Transkribieren eines eingefügten Videolinks muss das Video von der Seite heruntergeladen werden; prüfen Sie vorher die Nutzungsbedingungen der Seite und das Urheberrecht am Video. Updates kommen von GitHub-Releases.",
          "Laut Erklärung wendet die App keine Verschlüsselung an; Sie bestimmen, wo Transkripte gespeichert werden.",
          "Laut [Commit-Notiz](https://github.com/thewh1teagle/vibe/commit/c9fc8af66259e1db1309d50fe27d2ae88205f1f0) des Entwicklers wird der Datenverkehr des Handy-Browsers über ein Relay geleitet und Ende-zu-Ende verschlüsselt."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Vibe im Vergleich",
        "content": [
          "Diese Transkriptions-Tools stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "Vibe",
            "Wählen, wenn": "Sie eine kostenlose Open-Source-App für Audio- und Videodateien unter Windows, Mac oder Linux möchten",
            "Preis": "Kostenlos"
          },
          {
            "Tool": "[Buzz Captions](/de/power-local-llm/buzz-captions-review)",
            "Wählen, wenn": "Sie eine weitere kostenlose Open-Source-Desktop-App mit Untertitel-Export möchten",
            "Preis": "Kostenlos"
          },
          {
            "Tool": "[Aiko](/de/power-local-llm/aiko-review)",
            "Wählen, wenn": "Sie Apple-Geräte nutzen und einen Einmalpreis bevorzugen",
            "Preis": "Bezahlt"
          },
          {
            "Tool": "[MacWhisper](/de/power-local-llm/macwhisper-review)",
            "Wählen, wenn": "Sie Mac oder iPhone nutzen und eine kostenlose Stufe mit bezahlten Optionen möchten",
            "Preis": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Vibe kostenlos?",
            "a": "Ja. Das Repository steht unter der MIT-Lizenz, und die Website nennt Vibe kostenlos und Open Source."
          },
          {
            "q": "Welche Sprachen unterstützt Vibe?",
            "a": "Die Website nennt bis zu rund 100 Sprachen. Whisper-Modelle sind mehrsprachig; der Modellkatalog führt zudem sprachspezifische Modelle, und seine Parakeet- und Nemotron-Modelle decken 25 und 35 Sprachen ab."
          },
          {
            "q": "Braucht Vibe eine GPU?",
            "a": "Eine GPU-Anforderung wird nicht genannt. Die README sagt, Vibe sei über Vulkan und CoreML für GPUs optimiert, und die Versionshinweise zu 3.4.0 erwähnen eine Option „Transcribe on CPU“."
          },
          {
            "q": "Funktioniert Vibe offline?",
            "a": "Laut Datenschutzerklärung ja: Nach dem Download der Modelldateien läuft die Transkription ohne Internetverbindung. Updates, Link-Downloads und die Zusammenfassung über die Claude API brauchen das Netz."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Vibe eignet sich für Nutzer, die Audio- und Videodateien kostenlos und quelloffen unter Windows, Mac oder Linux transkribieren möchten, mit Sprachmodellen auf dem eigenen Rechner, wie der Hersteller es beschreibt.",
          "Beachten: Die optionale Zusammenfassung über die Claude API sendet Text an einen Drittanbieter, die anonyme Analyse läuft, bis Sie sie abschalten, und ein einzelner Entwickler betreibt das Projekt; Firma oder Land werden nicht genannt."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/thewh1teagle/vibe) — README und Lizenz.",
          "[Releases](https://github.com/thewh1teagle/vibe/releases) — Version 3.4.0.",
          "[Privacy policy](https://github.com/thewh1teagle/vibe/blob/main/website/public/privacy_policy.md) — Datenverarbeitung.",
          "[Release notes 3.4.0](https://github.com/thewh1teagle/vibe/blob/main/i18n/changelog/3.4.0.md) — Aufnahmen, Downloads und Korrekturen.",
          "[Model catalog](https://github.com/thewh1teagle/vibe/blob/main/website/public/models.json) — Modelle, Größen und Sprachen.",
          "[Architecture](https://github.com/thewh1teagle/vibe/blob/main/docs/ARCHITECTURE.md) — lokaler Server und Engines.",
          "[Website](https://thewh1teagle.github.io/vibe/) — Funktionen und Downloads."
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
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/vibe-transcribe-review-hero-es.webp",
    "title": "Vibe Review: transcripción gratis, también desde el móvil",
    "seoTitle": "Vibe Review: transcripción gratis, también desde el móvil",
    "intro": "Vibe es una app de escritorio gratuita y de código abierto que convierte archivos de audio y vídeo en texto en tu propio equipo, con los modelos de voz Whisper, Parakeet y Nemotron. Esta reseña cubre funciones, límites de privacidad y alternativas.",
    "metaDescription": "Vibe Review: transcripción gratuita con licencia MIT para Windows, Mac y Linux, que también graba desde el móvil con un código QR. Instalación, privacidad.",
    "twitterDescription": "Vibe Review: transcripción gratuita y de código abierto en Windows, Mac y Linux con modelos locales, y grabación desde el móvil con un código QR.",
    "audience": "Personas con Windows, Mac o Linux que quieren convertir grabaciones, vídeos o reuniones en texto y subtítulos en su propio equipo, y saber qué funciones opcionales usan la red.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "vibe transcription review",
    "targetKeywords": [
      "reseña vibe transcripción",
      "app de transcripción gratuita sin conexión",
      "app de escritorio whisper código abierto",
      "transcribir audio y vídeo en local",
      "vibe voz a texto windows mac linux"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Vibe convierte tu móvil en la grabadora del ordenador: según el README, escaneas una vez un código QR y el ordenador transcribe, sin instalar ninguna app en el teléfono.** Es una app de escritorio gratuita con licencia MIT para Windows, macOS y Linux que transcribe audio y vídeo con modelos locales Whisper, Parakeet y Nemotron y exporta subtítulos y documentos.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Vibe envía mi audio a la nube?",
        "answer": "No para la transcripción, según el desarrollador. El README describe la transcripción como totalmente sin conexión, y la política de privacidad dice que se hace en el dispositivo tras descargar el modelo. La política añade que el análisis anónimo se puede desactivar y que el resumen opcional envía la transcripción a la API de Claude. El README también describe la grabación desde el móvil: escaneas un código QR una vez y el ordenador transcribe.",
        "bullets": [
          "Gratuita y con licencia MIT, según el repositorio.",
          "Windows, macOS y Linux; modelos Whisper, Parakeet y Nemotron.",
          "Última versión consultada: 3.4.0, publicada el 1 de diciembre de 2026."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtener Vibe",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace Vibe",
        "anchor": "what-is-vibe"
      },
      {
        "label": "Grabación desde el móvil y modelos propios",
        "anchor": "phone-recording-and-models"
      },
      {
        "label": "Cómo instalar Vibe",
        "anchor": "setup"
      },
      {
        "label": "Modelos y límites",
        "anchor": "model-and-limits"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores habituales",
        "anchor": "common-mistakes"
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
            "text": "Vibe es una app de escritorio gratuita y de código abierto para Windows, macOS y Linux que transcribe audio y vídeo en el equipo."
          },
          {
            "type": "plain-terms",
            "text": "Añades un archivo, pegas un enlace de vídeo o grabas con el micrófono o el audio del sistema, eliges un modelo de voz y obtienes texto que puedes exportar como subtítulos o documentos."
          }
        ],
        "items": [
          "Modelos: Whisper, Parakeet TDT v3 y Nemotron 3.5, descargados dentro de la app.",
          "Exportación: SRT, VTT, TXT, HTML, PDF, JSON y DOCX, con identificación de hablantes opcional.",
          "Extras opcionales: resúmenes con la API de Claude o análisis local con Ollama.",
          "Según la política de privacidad, la transcripción se ejecuta en el dispositivo; el análisis se puede desactivar y los resúmenes vienen desactivados por defecto.",
          "Última versión consultada: 3.4.0, publicada el 1 de diciembre de 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado Vibe de forma práctica. Esta reseña se basa en el repositorio, las notas de versión y la política de privacidad."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener Vibe",
        "content": [
          "**Instala Vibe desde el sitio web oficial o desde la página de versiones de GitHub.** La versión incluye imágenes de disco para Mac con Apple Silicon e Intel, un instalador de Windows x64 y paquetes .deb y .rpm para Linux."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Web",
            "Enlace": "[thewh1teagle.github.io/vibe](https://thewh1teagle.github.io/vibe/)"
          },
          {
            "Elemento": "Descargas (todas las plataformas)",
            "Enlace": "[Vibe releases](https://github.com/thewh1teagle/vibe/releases)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Vibe on GitHub](https://github.com/thewh1teagle/vibe)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Vibe docs](https://github.com/thewh1teagle/vibe/tree/main/docs)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Privacy policy](https://github.com/thewh1teagle/vibe/blob/main/website/public/privacy_policy.md)"
          }
        ],
        "note": "En Linux, el sitio web también indica un script de instalación rápida y un paquete para Arch. Las notas de la versión 3.4.0 mencionan correcciones para macOS 12 y para los Mac con Intel, donde la transcripción ahora se ejecuta en la CPU."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Vibe"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Vibe": "3.4.0"
          },
          {
            "Atributo": "Publicada",
            "Vibe": "1 de diciembre de 2026"
          },
          {
            "Atributo": "Último commit",
            "Vibe": "1 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Vibe": "MIT; los modelos tienen la suya"
          },
          {
            "Atributo": "Plataforma",
            "Vibe": "Windows, macOS, Linux"
          },
          {
            "Atributo": "Procesamiento",
            "Vibe": "En el dispositivo; GPU o CPU"
          },
          {
            "Atributo": "Precio",
            "Vibe": "Gratis"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-vibe",
        "title": "Qué hace Vibe",
        "content": [
          "**Vibe es una app de transcripción para grabaciones: añades archivos de audio o vídeo, o grabas, y escribe el texto en tu equipo.** Admite formatos como MP4, MKV, MP3 y WAV, y puede transcribir un vídeo a partir de un enlace pegado de sitios como YouTube.",
          "Se pueden poner carpetas enteras en cola para transcribir por lotes. El README menciona vista previa en directo, exportación a SRT, VTT, TXT, HTML, PDF, JSON y DOCX, impresión, identificación de hablantes, traducción al inglés y un modo de marcas de tiempo estables para subtítulos.",
          "Los extras opcionales son grabar desde el micrófono o el audio del sistema (3.4.0 añade recuperación de grabaciones tras un fallo), una interfaz de línea de comandos, una API HTTP con documentación Swagger, resúmenes con la API de Claude y análisis local con Ollama."
        ]
      },
      "localModels": {
        "id": "phone-recording-and-models",
        "title": "Grabación desde el móvil y modelos propios",
        "content": [
          "**El móvil hace de micrófono y el ordenador trabaja.** Según el README, funciona en iOS y Android sin instalar nada desde una tienda. La [nota del commit](https://github.com/thewh1teagle/vibe/commit/c9fc8af66259e1db1309d50fe27d2ae88205f1f0) del desarrollador indica que el tráfico del navegador del móvil pasa por un relé y va cifrado de extremo a extremo. Además del catálogo, las notas 3.3.8 indican que carga cualquier modelo Parakeet TDT en formato GGUF."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar Vibe",
        "content": [
          "**Instalar, descargar un modelo, añadir un archivo.**"
        ],
        "numberedItems": [
          "Descarga el instalador desde la [página de versiones](https://github.com/thewh1teagle/vibe/releases): .dmg para Mac Apple Silicon o Intel, setup.exe para Windows, .deb o .rpm para Linux.",
          "Instala y abre Vibe y descarga un modelo de voz dentro de la app.",
          "Añade archivos de audio o vídeo, pega un enlace o graba el micrófono o el sonido del sistema.",
          "Revisa el texto y expórtalo, por ejemplo en SRT, DOCX o PDF.",
          "Para grabar desde el móvil, escanea una vez el código QR que muestra la app."
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "Modelos y límites",
        "content": [
          "**Vibe ejecuta varios modelos de voz y los descarga cuando se necesitan.** Los modelos del catálogo tienen sus propias licencias, por ejemplo MIT para Whisper y CC BY 4.0 para Parakeet."
        ],
        "columns": [
          "Elemento",
          "Según el proyecto",
          "Límite"
        ],
        "rows": [
          {
            "Elemento": "Modelos",
            "Según el proyecto": "Whisper, Parakeet TDT v3, Nemotron 3.5",
            "Límite": "De unos 75 MB a 3 GB por descarga"
          },
          {
            "Elemento": "Idiomas",
            "Según el proyecto": "Hasta unos 100 (sitio web)",
            "Límite": "No se hallaron cifras de precisión por idioma"
          },
          {
            "Elemento": "Hardware",
            "Según el proyecto": "GPU con Vulkan o CoreML; opción CPU",
            "Límite": "No indica requisito de RAM"
          },
          {
            "Elemento": "Dispositivos",
            "Según el proyecto": "Windows, macOS, Linux",
            "Límite": "Sin app para iOS ni Android"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Reunión:** graba micrófono y sonido del sistema a la vez; la 3.4.0 recupera una grabación interrumpida por un fallo.",
          "**Subtítulos:** transcribe un vídeo y exporta SRT o VTT, con marcas de tiempo estables si importa.",
          "**Archivo:** pon en cola una carpeta entera."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores habituales",
        "items": [
          "**Creer que el resumen es local.** «Summarize» envía la transcripción a la API de Claude; para análisis local usa Ollama.",
          "**Diagnosticar fallos con un modelo propio.** La [guía de errores](https://github.com/thewh1teagle/vibe/blob/main/docs/DEBUG.md) pide repetir con el modelo predeterminado.",
          "**El antivirus borra el motor.** Según las notas 3.4.0, es la causa habitual de que falte el archivo del motor.",
          "**Olvidar la analítica.** Desactívala en Ajustes o define DO_NOT_TRACK=1."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según la política de privacidad, la transcripción se hace en el dispositivo tras descargar el modelo; el análisis, las descargas por enlace y el resumen opcional usan la red.**"
        ],
        "items": [
          "La política de privacidad dice que la transcripción se ejecuta por completo en el dispositivo local una vez descargados los archivos del modelo, y que la app puede funcionar sin conexión a internet.",
          "Según la política, se recogen datos de análisis anónimos (nombres de eventos, mensajes de error, sistema operativo, versión de la app y país aproximado, sin guardar la IP) mediante Aptabase, y se pueden desactivar en Ajustes.",
          "Resumir, en el menú More Options, envía la transcripción a la API de Claude; la política dice que está desactivado por defecto. El README presenta Ollama para el análisis local.",
          "Transcribir un enlace de vídeo pegado obliga a descargar ese vídeo del sitio; comprueba antes las condiciones del sitio y los derechos de autor del vídeo. Las actualizaciones llegan desde las versiones de GitHub.",
          "La política afirma que la app no aplica cifrado; tú eliges dónde se guardan las transcripciones.",
          "La [nota del commit](https://github.com/thewh1teagle/vibe/commit/c9fc8af66259e1db1309d50fe27d2ae88205f1f0) del desarrollador indica que el tráfico del navegador del móvil pasa por un relé y va cifrado de extremo a extremo."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Vibe frente a alternativas",
        "content": [
          "Estas herramientas de transcripción también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela cuando",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Vibe",
            "Elígela cuando": "Quieras una app gratuita y de código abierto para archivos de audio y vídeo en Windows, Mac o Linux",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Buzz Captions](/es/power-local-llm/buzz-captions-review)",
            "Elígela cuando": "Quieras otra app de escritorio gratuita y de código abierto que exporte subtítulos",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Aiko](/es/power-local-llm/aiko-review)",
            "Elígela cuando": "Uses dispositivos Apple y prefieras un pago único",
            "Precio": "De pago"
          },
          {
            "Herramienta": "[MacWhisper](/es/power-local-llm/macwhisper-review)",
            "Elígela cuando": "Uses Mac o iPhone y quieras un nivel gratuito con opciones de pago",
            "Precio": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Vibe es gratis?",
            "a": "Sí. El repositorio tiene licencia MIT y el sitio web describe Vibe como gratuito y de código abierto."
          },
          {
            "q": "¿Qué idiomas admite Vibe?",
            "a": "El sitio web habla de hasta unos 100 idiomas. Los modelos Whisper son multilingües; el catálogo también incluye modelos para idiomas concretos, y sus modelos Parakeet y Nemotron cubren 25 y 35 idiomas."
          },
          {
            "q": "¿Vibe necesita una GPU?",
            "a": "No se indica ningún requisito de GPU. El README dice que Vibe está optimizado para GPU mediante Vulkan y CoreML, y las notas de la versión 3.4.0 mencionan una opción Transcribe on CPU."
          },
          {
            "q": "¿Vibe funciona sin conexión?",
            "a": "Según la política de privacidad, sí: tras descargar los archivos del modelo, la transcripción se ejecuta sin conexión a internet. Las actualizaciones, las descargas por enlace y el resumen con la API de Claude necesitan la red."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Vibe encaja con quien quiere transcribir archivos de audio y vídeo de forma gratuita y de código abierto en Windows, Mac o Linux, con los modelos de voz ejecutándose en su propio equipo, tal como lo describe el desarrollador.",
          "Ten en cuenta: el resumen opcional con la API de Claude envía texto a un tercero, la analítica anónima está activa hasta que la desactivas y el proyecto lo lleva un desarrollador individual que no nombra empresa ni país."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/thewh1teagle/vibe) — README y licencia.",
          "[Releases](https://github.com/thewh1teagle/vibe/releases) — versión 3.4.0.",
          "[Privacy policy](https://github.com/thewh1teagle/vibe/blob/main/website/public/privacy_policy.md) — tratamiento de datos.",
          "[Release notes 3.4.0](https://github.com/thewh1teagle/vibe/blob/main/i18n/changelog/3.4.0.md) — grabaciones, descargas y correcciones.",
          "[Model catalog](https://github.com/thewh1teagle/vibe/blob/main/website/public/models.json) — modelos, tamaños e idiomas.",
          "[Architecture](https://github.com/thewh1teagle/vibe/blob/main/docs/ARCHITECTURE.md) — servidor local y motores.",
          "[Website](https://thewh1teagle.github.io/vibe/) — funciones y descargas."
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
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/vibe-transcribe-review-hero-fr.webp",
    "title": "Vibe Review : transcription gratuite, même via mobile",
    "seoTitle": "Vibe Review : transcription gratuite, même via mobile",
    "intro": "Vibe est une appli de bureau gratuite et open source qui transforme des fichiers audio et vidéo en texte sur votre propre ordinateur, avec les modèles vocaux Whisper, Parakeet et Nemotron. Cet article couvre les fonctions, les limites de confidentialité et les alternatives.",
    "metaDescription": "Vibe Review : transcription gratuite sous licence MIT pour Windows, Mac et Linux, avec enregistrement depuis le téléphone par QR code. Confidentialité.",
    "twitterDescription": "Vibe Review : transcription gratuite et open source sur Windows, Mac et Linux avec modèles locaux, et enregistrement depuis le téléphone par QR code.",
    "audience": "Utilisateurs de Windows, Mac ou Linux qui veulent transformer des enregistrements, des vidéos ou des réunions en texte et en sous-titres sur leur propre ordinateur, et savoir quelles fonctions facultatives utilisent le réseau.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "vibe transcription review",
    "targetKeywords": [
      "test vibe transcription",
      "appli de transcription gratuite hors ligne",
      "appli de bureau whisper open source",
      "transcrire audio et vidéo en local",
      "vibe reconnaissance vocale windows mac linux"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Vibe fait de votre téléphone un enregistreur pour l’ordinateur : selon le README, un seul scan de QR code suffit et l’ordinateur transcrit, sans appli à installer sur le mobile.** Cette appli de bureau gratuite sous licence MIT pour Windows, macOS et Linux transcrit audio et vidéo avec les modèles locaux Whisper, Parakeet et Nemotron et exporte sous-titres et documents.",
    "quickAnswerTop": {
      "fr": {
        "question": "Vibe envoie-t-il mon audio dans le cloud ?",
        "answer": "Pas pour la transcription, selon l’éditeur. Le README décrit la transcription comme entièrement hors ligne, et la politique de confidentialité indique qu’elle se fait sur l’appareil après le téléchargement du modèle. La politique ajoute que les statistiques anonymes peuvent être désactivées et que le résumé facultatif envoie la transcription à l’API Claude. Le README décrit aussi l’enregistrement depuis le téléphone : on scanne un QR code une fois et l’ordinateur transcrit.",
        "bullets": [
          "Gratuit et sous licence MIT, selon le dépôt.",
          "Windows, macOS et Linux ; modèles Whisper, Parakeet et Nemotron.",
          "Dernière version consultée : 3.4.0, publiée le 1er décembre 2026."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir Vibe",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait Vibe",
        "anchor": "what-is-vibe"
      },
      {
        "label": "Enregistrement mobile et modèles personnalisés",
        "anchor": "phone-recording-and-models"
      },
      {
        "label": "Installer Vibe",
        "anchor": "setup"
      },
      {
        "label": "Modèles et limites",
        "anchor": "model-and-limits"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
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
            "text": "Vibe est une appli de bureau gratuite et open source pour Windows, macOS et Linux qui transcrit l’audio et la vidéo sur l’ordinateur."
          },
          {
            "type": "plain-terms",
            "text": "Vous ajoutez un fichier, collez un lien vidéo ou enregistrez avec le micro ou l’audio du système, choisissez un modèle vocal et obtenez un texte exportable en sous-titres ou en documents."
          }
        ],
        "items": [
          "Modèles : Whisper, Parakeet TDT v3 et Nemotron 3.5, téléchargés dans l’appli.",
          "Export : SRT, VTT, TXT, HTML, PDF, JSON et DOCX, avec identification des locuteurs en option.",
          "Extras facultatifs : résumés avec l’API Claude ou analyse locale avec Ollama.",
          "Selon la politique de confidentialité, la transcription s’exécute sur l’appareil ; les statistiques peuvent être désactivées et les résumés sont désactivés par défaut.",
          "Dernière version consultée : 3.4.0, publiée le 1er décembre 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé Vibe en conditions réelles. Cet avis repose sur le dépôt, les notes de version et la politique de confidentialité."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Vibe",
        "content": [
          "**Installez Vibe depuis le site officiel ou depuis la page des versions de GitHub.** La version propose des images disque pour les Mac Apple Silicon et Intel, un installeur Windows x64 et des paquets .deb et .rpm pour Linux."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[thewh1teagle.github.io/vibe](https://thewh1teagle.github.io/vibe/)"
          },
          {
            "Élément": "Téléchargements (toutes plateformes)",
            "Lien": "[Vibe releases](https://github.com/thewh1teagle/vibe/releases)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Vibe on GitHub](https://github.com/thewh1teagle/vibe)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Vibe docs](https://github.com/thewh1teagle/vibe/tree/main/docs)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Privacy policy](https://github.com/thewh1teagle/vibe/blob/main/website/public/privacy_policy.md)"
          }
        ],
        "note": "Sous Linux, le site indique aussi un script d’installation rapide et un paquet Arch. Les notes de la version 3.4.0 mentionnent des correctifs pour macOS 12 et pour les Mac Intel, où la transcription s’exécute désormais sur le processeur."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Vibe"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Vibe": "3.4.0"
          },
          {
            "Critère": "Publiée le",
            "Vibe": "1er décembre 2026"
          },
          {
            "Critère": "Dernier commit",
            "Vibe": "1er décembre 2026"
          },
          {
            "Critère": "Licence",
            "Vibe": "MIT ; modèles sous leur licence"
          },
          {
            "Critère": "Plateforme",
            "Vibe": "Windows, macOS, Linux"
          },
          {
            "Critère": "Traitement",
            "Vibe": "Sur l’appareil ; GPU ou CPU"
          },
          {
            "Critère": "Prix",
            "Vibe": "Gratuit"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-vibe",
        "title": "Ce que fait Vibe",
        "content": [
          "**Vibe est une appli de transcription pour enregistrements : vous ajoutez des fichiers audio ou vidéo, ou vous enregistrez, et elle écrit le texte sur votre ordinateur.** Elle accepte des formats comme MP4, MKV, MP3 et WAV, et peut transcrire une vidéo à partir d’un lien collé, par exemple de YouTube.",
          "Des dossiers entiers peuvent être mis en file pour une transcription par lots. Le README cite un aperçu en direct, l’export en SRT, VTT, TXT, HTML, PDF, JSON et DOCX, l’impression, l’identification des locuteurs, la traduction vers l’anglais et un mode d’horodatage stable pour les sous-titres.",
          "Les extras facultatifs sont l’enregistrement depuis le micro ou l’audio du système (la 3.4.0 ajoute la récupération des enregistrements après un plantage), une interface en ligne de commande, une API HTTP avec documentation Swagger, des résumés avec l’API Claude et une analyse locale avec Ollama."
        ]
      },
      "localModels": {
        "id": "phone-recording-and-models",
        "title": "Enregistrement mobile et modèles personnalisés",
        "content": [
          "**Le téléphone sert de micro, l’ordinateur fait le travail.** Selon le README, cela fonctionne sur iOS et Android sans rien installer depuis une boutique. La [note de commit](https://github.com/thewh1teagle/vibe/commit/c9fc8af66259e1db1309d50fe27d2ae88205f1f0) du développeur indique que le trafic du navigateur mobile est relayé et chiffré de bout en bout. Au-delà du catalogue, les notes 3.3.8 indiquent que tout modèle Parakeet TDT au format GGUF se charge."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer Vibe",
        "content": [
          "**Installer, télécharger un modèle, ajouter un fichier.**"
        ],
        "numberedItems": [
          "Téléchargez l’installateur sur la [page des versions](https://github.com/thewh1teagle/vibe/releases) : .dmg pour Mac Apple Silicon ou Intel, setup.exe pour Windows, .deb ou .rpm pour Linux.",
          "Installez et ouvrez Vibe, puis téléchargez un modèle vocal dans l’appli.",
          "Ajoutez des fichiers audio ou vidéo, collez un lien ou enregistrez le micro ou le son système.",
          "Relisez le texte et exportez-le, par exemple en SRT, DOCX ou PDF.",
          "Pour enregistrer depuis un téléphone, scannez une fois le QR code affiché."
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "Modèles et limites",
        "content": [
          "**Vibe exécute plusieurs modèles vocaux et les télécharge à la demande.** Les modèles du catalogue ont leurs propres licences, par exemple MIT pour Whisper et CC BY 4.0 pour Parakeet."
        ],
        "columns": [
          "Élément",
          "Selon le projet",
          "Limite"
        ],
        "rows": [
          {
            "Élément": "Modèles",
            "Selon le projet": "Whisper, Parakeet TDT v3, Nemotron 3.5",
            "Limite": "Env. 75 Mo à 3 Go par modèle"
          },
          {
            "Élément": "Langues",
            "Selon le projet": "Jusqu’à environ 100 (site web)",
            "Limite": "Aucun chiffre de précision par langue trouvé"
          },
          {
            "Élément": "Matériel",
            "Selon le projet": "GPU via Vulkan ou CoreML ; option CPU",
            "Limite": "Pas de RAM indiquée"
          },
          {
            "Élément": "Appareils",
            "Selon le projet": "Windows, macOS, Linux",
            "Limite": "Pas d’appli iOS ni Android"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Réunion :** enregistrez micro et son système ensemble ; la 3.4.0 récupère un enregistrement interrompu par un plantage.",
          "**Sous-titres :** transcrivez une vidéo et exportez en SRT ou VTT, avec horodatages stables au besoin.",
          "**Archives :** mettez tout un dossier en file d’attente."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Croire le résumé local.** « Summarize » envoie la transcription à l’API Claude ; pour une analyse locale, utilisez Ollama.",
          "**Diagnostiquer avec un modèle personnalisé.** Le [guide de dépannage](https://github.com/thewh1teagle/vibe/blob/main/docs/DEBUG.md) demande de réessayer avec le modèle par défaut.",
          "**L’antivirus supprime le moteur.** Selon les notes 3.4.0, c’est la cause habituelle d’un fichier moteur absent.",
          "**Oublier les statistiques.** Désactivez-les dans les réglages ou définissez DO_NOT_TRACK=1."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon la politique de confidentialité, la transcription se fait sur l’appareil après le téléchargement du modèle ; les statistiques, les téléchargements par lien et le résumé facultatif utilisent le réseau.**"
        ],
        "items": [
          "La politique de confidentialité indique que la transcription s’exécute entièrement sur l’appareil local une fois les fichiers du modèle téléchargés, et que l’appli peut fonctionner sans connexion internet.",
          "Selon la politique, des statistiques anonymes (noms d’événements, messages d’erreur, système d’exploitation, version de l’appli et pays approximatif, sans enregistrement de l’IP) sont collectées via Aptabase et peuvent être désactivées dans les réglages.",
          "Résumer, dans le menu More Options, envoie la transcription à l’API Claude ; la politique indique que cette option est désactivée par défaut. Le README présente Ollama pour l’analyse locale.",
          "Transcrire un lien vidéo collé oblige à télécharger cette vidéo depuis le site ; vérifiez d’abord les conditions d’utilisation du site et les droits d’auteur de la vidéo. Les mises à jour viennent des versions GitHub.",
          "La politique précise que l’appli n’applique aucun chiffrement ; vous choisissez où enregistrer les transcriptions.",
          "La [note de commit](https://github.com/thewh1teagle/vibe/commit/c9fc8af66259e1db1309d50fe27d2ae88205f1f0) du développeur indique que le trafic du navigateur mobile est relayé et chiffré de bout en bout."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Vibe face aux alternatives",
        "content": [
          "Ces outils de transcription figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Vibe",
            "À choisir si": "Vous voulez une appli gratuite et open source pour fichiers audio et vidéo sous Windows, Mac ou Linux",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Buzz Captions](/fr/power-local-llm/buzz-captions-review)",
            "À choisir si": "Vous voulez une autre appli de bureau gratuite et open source qui exporte des sous-titres",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Aiko](/fr/power-local-llm/aiko-review)",
            "À choisir si": "Vous utilisez des appareils Apple et préférez un prix unique",
            "Prix": "Payant"
          },
          {
            "Outil": "[MacWhisper](/fr/power-local-llm/macwhisper-review)",
            "À choisir si": "Vous utilisez un Mac ou un iPhone et voulez une offre gratuite avec options payantes",
            "Prix": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Vibe est-il gratuit ?",
            "a": "Oui. Le dépôt est sous licence MIT et le site web présente Vibe comme gratuit et open source."
          },
          {
            "q": "Quelles langues Vibe prend-il en charge ?",
            "a": "Le site web annonce jusqu’à environ 100 langues. Les modèles Whisper sont multilingues ; le catalogue liste aussi des modèles propres à certaines langues, et ses modèles Parakeet et Nemotron couvrent 25 et 35 langues."
          },
          {
            "q": "Vibe a-t-il besoin d’un GPU ?",
            "a": "Aucune exigence de GPU n’est indiquée. Le README dit que Vibe est optimisé pour les GPU via Vulkan et CoreML, et les notes de la version 3.4.0 mentionnent une option Transcribe on CPU."
          },
          {
            "q": "Vibe fonctionne-t-il hors ligne ?",
            "a": "Selon la politique de confidentialité, oui : une fois les fichiers du modèle téléchargés, la transcription s’exécute sans connexion internet. Les mises à jour, les téléchargements par lien et le résumé via l’API Claude nécessitent le réseau."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Vibe convient à ceux qui veulent transcrire gratuitement et en open source des fichiers audio et vidéo sous Windows, Mac ou Linux, avec des modèles vocaux exécutés sur leur propre ordinateur, comme le décrit l’éditeur.",
          "À garder en tête : le résumé facultatif via l’API Claude envoie du texte à un tiers, les statistiques anonymes sont actives tant que vous ne les coupez pas, et un développeur individuel mène le projet sans nommer de société ni de pays."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/thewh1teagle/vibe) — README et licence.",
          "[Releases](https://github.com/thewh1teagle/vibe/releases) — version 3.4.0.",
          "[Privacy policy](https://github.com/thewh1teagle/vibe/blob/main/website/public/privacy_policy.md) — traitement des données.",
          "[Release notes 3.4.0](https://github.com/thewh1teagle/vibe/blob/main/i18n/changelog/3.4.0.md) — enregistrements, téléchargements et correctifs.",
          "[Model catalog](https://github.com/thewh1teagle/vibe/blob/main/website/public/models.json) — modèles, tailles et langues.",
          "[Architecture](https://github.com/thewh1teagle/vibe/blob/main/docs/ARCHITECTURE.md) — serveur local et moteurs.",
          "[Website](https://thewh1teagle.github.io/vibe/) — fonctions et téléchargements."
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
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/vibe-transcribe-review-hero-ja.webp",
    "title": "Vibeレビュー：スマホ録音もPCで文字起こし、無料",
    "seoTitle": "Vibeレビュー：スマホ録音もPCで文字起こし、無料",
    "intro": "Vibeは、Whisper・Parakeet・Nemotronの音声モデルを使い、音声ファイルや動画ファイルを自分のコンピューター上でテキストにする、無料のオープンソース・デスクトップアプリです。このレビューでは、機能、プライバシー上の限界、代替ツールを扱います。",
    "metaDescription": "Vibeレビュー：Windows・Mac・Linux向けの無料MITライセンス文字起こしアプリ。QRコードでスマホ録音もPCで変換できます。導入手順とプライバシーを解説。",
    "twitterDescription": "Vibeレビュー：Windows・Mac・Linuxでローカル音声モデルを使う無料オープンソースの文字起こし。QRコードでスマホから録音もできます。",
    "audience": "Windows・Mac・Linuxで、録音や動画、会議を自分のコンピューター上でテキストや字幕にしたい方、そしてどの任意機能がネットワークを使うかを知りたい方向けです。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "vibe transcription review",
    "targetKeywords": [
      "vibe 文字起こし レビュー",
      "無料 オフライン 文字起こしアプリ",
      "オープンソース Whisper デスクトップ",
      "音声 動画 ローカル 文字起こし",
      "vibe 音声認識 windows mac linux"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**VibeはスマホをPCのレコーダーにできます。READMEによると、QRコードを一度読み取るだけで、スマホにアプリを入れずにPCが文字起こしします。** Windows、macOS、Linux向けの無料MITライセンスのデスクトップアプリで、音声や動画をローカルのWhisper、Parakeet、Nemotronモデルで文字にし、字幕や文書として書き出せます。",
    "quickAnswerTop": {
      "ja": {
        "question": "Vibeは音声をクラウドへ送りますか？",
        "answer": "開発者によれば、文字起こしでは送りません。READMEは文字起こしを完全オフラインとしており、プライバシーポリシーはモデルのダウンロード後は端末上で行われると述べています。ポリシーはさらに、匿名の分析は無効にでき、任意の要約機能ではテキストがClaude APIへ送られると記しています。READMEにはスマホ録音の機能もあり、QRコードを一度読み取ればPCが文字起こしします。",
        "bullets": [
          "リポジトリによれば、無料でMITライセンスです。",
          "Windows・macOS・Linux対応で、Whisper・Parakeet・Nemotronのモデルを使います。",
          "確認した最新版は3.4.0で、2026年12月1日に公開されました。"
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "Vibeの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-vibe"
      },
      {
        "label": "スマホ録音と独自モデル",
        "anchor": "phone-recording-and-models"
      },
      {
        "label": "Vibeの導入手順",
        "anchor": "setup"
      },
      {
        "label": "モデルと限界",
        "anchor": "model-and-limits"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある間違い",
        "anchor": "common-mistakes"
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
            "text": "VibeはWindows・macOS・Linux向けの無料オープンソースのデスクトップアプリで、音声と動画をコンピューター上で文字起こしします。"
          },
          {
            "type": "plain-terms",
            "text": "ファイルを追加するか、動画のリンクを貼るか、マイクやシステム音声を録音し、音声モデルを選ぶと、字幕やドキュメントとして書き出せるテキストが得られます。"
          }
        ],
        "items": [
          "モデル：Whisper、Parakeet TDT v3、Nemotron 3.5。アプリ内でダウンロードします。",
          "書き出し：SRT、VTT、TXT、HTML、PDF、JSON、DOCXに対応し、話者識別も任意で使えます。",
          "任意の追加機能：Claude APIによる要約、またはOllamaによるローカル分析。",
          "プライバシーポリシーによれば、文字起こしは端末上で行われ、分析は無効にでき、要約は初期設定でオフです。",
          "確認した最新版は3.4.0で、2026年12月1日に公開されました。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはVibeを実機で検証していません。本レビューはリポジトリ、リリースノート、プライバシーポリシーに基づきます。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Vibeを入手する",
        "content": [
          "**公式サイトまたはGitHubのリリースページからインストールします。** リリースには、Apple SiliconとIntel向けのMacディスクイメージ、Windows x64のインストーラー、Linux向けの.debと.rpmパッケージがあります。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[thewh1teagle.github.io/vibe](https://thewh1teagle.github.io/vibe/)"
          },
          {
            "項目": "ダウンロード（全プラットフォーム）",
            "リンク": "[Vibe releases](https://github.com/thewh1teagle/vibe/releases)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[Vibe on GitHub](https://github.com/thewh1teagle/vibe)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[Vibe docs](https://github.com/thewh1teagle/vibe/tree/main/docs)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[Privacy policy](https://github.com/thewh1teagle/vibe/blob/main/website/public/privacy_policy.md)"
          }
        ],
        "note": "Linuxについては、公式サイトにクイックインストール用スクリプトとArch用パッケージも掲載されています。3.4.0のリリースノートには、macOS 12とIntel Mac向けの修正が記載されており、Intel Macでは文字起こしがCPUで動作します。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Vibe"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Vibe": "3.4.0"
          },
          {
            "項目": "公開日",
            "Vibe": "2026年12月1日"
          },
          {
            "項目": "最終コミット",
            "Vibe": "2026年12月1日"
          },
          {
            "項目": "ライセンス",
            "Vibe": "MIT（モデルは各自のライセンス）"
          },
          {
            "項目": "対応環境",
            "Vibe": "Windows、macOS、Linux"
          },
          {
            "項目": "処理",
            "Vibe": "端末内（GPUまたはCPU）"
          },
          {
            "項目": "価格",
            "Vibe": "無料"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-vibe",
        "title": "Vibeでできること",
        "content": [
          "**Vibeは録音向けの文字起こしアプリで、音声・動画ファイルを追加するか録音すると、コンピューター上でテキストを書き起こします。** MP4、MKV、MP3、WAVなどの形式に対応し、YouTubeなどの動画リンクを貼って文字起こしすることもできます。",
          "フォルダーごとキューに入れて一括で文字起こしできます。READMEには、リアルタイムのプレビュー、SRT・VTT・TXT・HTML・PDF・JSON・DOCXでの書き出し、印刷、話者識別、英語への翻訳、字幕向けの安定タイムスタンプモードが挙げられています。",
          "任意の追加機能は、マイクやシステム音声の録音（3.4.0で録音のクラッシュ復旧を追加）、コマンドラインインターフェース、Swaggerドキュメント付きのHTTP API、Claude APIによる要約、Ollamaによるローカル分析です。"
        ]
      },
      "localModels": {
        "id": "phone-recording-and-models",
        "title": "スマホ録音と独自モデル",
        "content": [
          "**スマホがマイクになり、処理はPCが担います。** READMEによると、iOSとAndroidでストアからのインストールは不要です。開発者の[コミットの説明](https://github.com/thewh1teagle/vibe/commit/c9fc8af66259e1db1309d50fe27d2ae88205f1f0)によると、スマホのブラウザからの通信は中継サーバーを経由し、エンドツーエンドで暗号化されます。カタログ以外にも、3.3.8のノートによればGGUF形式のParakeet TDTモデルを読み込めます。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Vibeの導入手順",
        "content": [
          "**インストールし、モデルを取得して、ファイルを追加します。**"
        ],
        "numberedItems": [
          "[リリースページ](https://github.com/thewh1teagle/vibe/releases)からインストーラーを入手します。Apple SiliconまたはIntel Mac用の.dmg、Windows用のsetup.exe、Linux用の.debや.rpmがあります。",
          "Vibeを起動し、アプリ内で音声モデルをダウンロードします。",
          "音声や動画を追加するか、リンクを貼るか、マイクやシステム音声を録音します。",
          "テキストを確認し、SRT、DOCX、PDFなどで書き出します。",
          "スマホから録音する場合は、アプリに表示されるQRコードを一度読み取ります。"
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "モデルと限界",
        "content": [
          "**Vibeは複数の音声モデルを使い、必要に応じてダウンロードします。** カタログのモデルはそれぞれ独自のライセンスで、たとえばWhisperはMIT、ParakeetはCC BY 4.0です。"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明",
          "限界"
        ],
        "rows": [
          {
            "項目": "モデル",
            "プロジェクトの説明": "Whisper、Parakeet TDT v3、Nemotron 3.5",
            "限界": "1回あたり約75MB〜3GB"
          },
          {
            "項目": "言語",
            "プロジェクトの説明": "最大約100言語（公式サイト）",
            "限界": "言語別の精度データは見つからず"
          },
          {
            "項目": "ハードウェア",
            "プロジェクトの説明": "Vulkan/CoreMLのGPU、CPUも選択可",
            "限界": "RAMの目安は記載なし"
          },
          {
            "項目": "対応機器",
            "プロジェクトの説明": "Windows、macOS、Linux",
            "限界": "iOS・Androidアプリの記載なし"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**会議：**マイクとシステム音声を同時に録音します。3.4.0はクラッシュで中断した録音を復元します。",
          "**字幕：**動画を文字起こししてSRTやVTTで書き出します。タイミング重視なら安定タイムスタンプを使います。",
          "**保存資料：**フォルダごと一括処理に登録します。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "items": [
          "**要約もローカルだと思う。** 「Summarize」は文字起こしをClaude APIに送ります。ローカル分析にはOllamaを使います。",
          "**独自モデルのまま不具合を調べる。** [トラブル対応ガイド](https://github.com/thewh1teagle/vibe/blob/main/docs/DEBUG.md)は標準モデルで再試行するよう求めています。",
          "**ウイルス対策ソフトがエンジンを削除する。** 3.4.0のノートによると、エンジンファイルが消える主な原因です。",
          "**分析を忘れる。** 設定でオフにするか、DO_NOT_TRACK=1を指定します。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと限界",
        "content": [
          "**プライバシーポリシーによれば、文字起こしはモデルのダウンロード後に端末上で行われますが、分析、リンクからのダウンロード、任意の要約はネットワークを使います。**"
        ],
        "items": [
          "プライバシーポリシーは、モデルファイルのダウンロード後は文字起こしがすべてローカル端末上で行われ、インターネット接続を切っても動作すると述べています。",
          "ポリシーによれば、匿名の分析データ（イベント名、エラーメッセージ、OS名、アプリのバージョン、大まかな国。IPは保存しない）がAptabase経由で収集され、設定で無効にできます。",
          "「More Options」メニューの要約は、テキストをClaude APIへ送ります。ポリシーによれば、初期設定ではオフです。READMEはローカル分析用にOllamaを紹介しています。",
          "貼り付けた動画リンクを文字起こしするには、そのサイトから動画をダウンロードする必要があります。事前に、そのサイトの利用規約と動画の著作権を確認してください。アップデートはGitHubのリリースから届きます。",
          "ポリシーによれば、アプリは暗号化を行いません。文字起こしの保存先は自分で選べます。",
          "開発者の[コミットの説明](https://github.com/thewh1teagle/vibe/commit/c9fc8af66259e1db1309d50fe27d2ae88205f1f0)によると、スマホのブラウザからの通信は中継サーバーを経由し、エンドツーエンドで暗号化されます。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Vibeと代替ツールの比較",
        "content": [
          "ディレクトリには次の文字起こしツールも載っています。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "価格"
        ],
        "rows": [
          {
            "ツール": "Vibe",
            "向いている場合": "Windows・Mac・Linuxで音声・動画ファイル向けの無料オープンソースアプリが欲しい",
            "価格": "無料"
          },
          {
            "ツール": "[Buzz Captions](/ja/power-local-llm/buzz-captions-review)",
            "向いている場合": "字幕を書き出せる、もう一つの無料オープンソースのデスクトップアプリが欲しい",
            "価格": "無料"
          },
          {
            "ツール": "[Aiko](/ja/power-local-llm/aiko-review)",
            "向いている場合": "Apple製品を使っていて、買い切り価格がよい",
            "価格": "有料"
          },
          {
            "ツール": "[MacWhisper](/ja/power-local-llm/macwhisper-review)",
            "向いている場合": "MacやiPhoneで、無料枠と有料オプションがあるアプリが欲しい",
            "価格": "フリーミアム"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Vibeは無料ですか？",
            "a": "はい。リポジトリはMITライセンスで、公式サイトはVibeを無料のオープンソースと説明しています。"
          },
          {
            "q": "Vibeはどの言語に対応していますか？",
            "a": "公式サイトは最大約100言語としています。Whisperのモデルは多言語対応で、モデルカタログには特定の言語向けモデルもあり、ParakeetとNemotronのモデルはそれぞれ25言語と35言語に対応します。アプリの画面については、リポジトリに日本語（ja-JP）の翻訳ファイルがあります。"
          },
          {
            "q": "VibeにはGPUが必要ですか？",
            "a": "GPUの要件は記載されていません。READMEはVulkanとCoreMLによるGPU最適化をうたい、3.4.0のリリースノートには「Transcribe on CPU」の設定が記載されています。"
          },
          {
            "q": "Vibeはオフラインで動きますか？",
            "a": "プライバシーポリシーによれば、はい。モデルファイルのダウンロード後は、インターネット接続なしで文字起こしできます。アップデート、リンクからのダウンロード、Claude APIによる要約にはネットワークが必要です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Vibeは、Windows・Mac・Linuxで音声・動画ファイルを無料かつオープンソースで文字起こししたい方に向いています。開発者の説明では、音声モデルは自分のコンピューター上で動きます。",
          "留意点：任意のClaude API要約は第三者にテキストを送り、匿名の分析はオフにするまで有効です。個人の開発者が運営しており、会社名や国名は記載されていません。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/thewh1teagle/vibe) — READMEとライセンス。",
          "[Releases](https://github.com/thewh1teagle/vibe/releases) — バージョン3.4.0。",
          "[Privacy policy](https://github.com/thewh1teagle/vibe/blob/main/website/public/privacy_policy.md) — データの扱い。",
          "[Release notes 3.4.0](https://github.com/thewh1teagle/vibe/blob/main/i18n/changelog/3.4.0.md) — 録音、ダウンロード、修正点。",
          "[Model catalog](https://github.com/thewh1teagle/vibe/blob/main/website/public/models.json) — モデル、サイズ、言語。",
          "[Architecture](https://github.com/thewh1teagle/vibe/blob/main/docs/ARCHITECTURE.md) — ローカルサーバーとエンジン。",
          "[Website](https://thewh1teagle.github.io/vibe/) — 機能とダウンロード。"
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
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/vibe-transcribe-review-hero-zh.webp",
    "title": "Vibe 评测：手机录音、电脑转录的免费应用",
    "seoTitle": "Vibe 评测：手机录音、电脑转录的免费应用",
    "intro": "Vibe 是一款免费开源的桌面应用，使用 Whisper、Parakeet 和 Nemotron 语音模型，在你自己的电脑上把音频和视频文件转成文字。本评测涵盖功能、隐私限制和替代方案。",
    "metaDescription": "Vibe 评测：适用于 Windows、Mac、Linux 的免费 MIT 许可转录应用，扫描二维码即可用手机录音、由电脑转写。本文介绍安装步骤、本地模型、隐私设置与常见错误。",
    "twitterDescription": "Vibe 评测：在 Windows、Mac、Linux 上用本地语音模型的免费开源转录工具，还能扫码用手机录音。",
    "audience": "使用 Windows、Mac 或 Linux、想在自己电脑上把录音、视频或会议转成文字和字幕，并想了解哪些可选功能会联网的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "vibe transcription review",
    "targetKeywords": [
      "vibe 转录 评测",
      "免费 离线 转录应用",
      "开源 whisper 桌面应用",
      "本地转录音频和视频",
      "vibe 语音转文字 windows mac linux"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Vibe 能把手机变成电脑的录音器：据 README，扫一次二维码即可，由电脑完成转写，手机上无需安装应用。** 它是适用于 Windows、macOS 和 Linux 的免费 MIT 许可桌面应用，用本地 Whisper、Parakeet 和 Nemotron 模型转写音视频，并导出字幕和文档。",
    "quickAnswerTop": {
      "zh": {
        "question": "Vibe 会把我的音频发送到云端吗？",
        "answer": "据开发者称，转录不会。README 称转录完全离线，隐私政策称模型下载后转录在设备上完成。政策还提到匿名统计可以关闭，而可选的摘要功能会把转录文本发送到 Claude API。README 还介绍了手机录音：扫一次二维码，由电脑负责转写。",
        "bullets": [
          "据代码仓库，免费且采用 MIT 许可。",
          "支持 Windows、macOS 和 Linux；使用 Whisper、Parakeet 和 Nemotron 模型。",
          "已查阅的最新版本：3.4.0，发布于 2026 年 12 月 1 日。"
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 Vibe",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "Vibe 能做什么",
        "anchor": "what-is-vibe"
      },
      {
        "label": "手机录音与自定义模型",
        "anchor": "phone-recording-and-models"
      },
      {
        "label": "Vibe 安装步骤",
        "anchor": "setup"
      },
      {
        "label": "模型与限制",
        "anchor": "model-and-limits"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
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
            "text": "Vibe 是适用于 Windows、macOS 和 Linux 的免费开源桌面应用，在电脑上转录音频和视频。"
          },
          {
            "type": "plain-terms",
            "text": "添加文件、粘贴视频链接，或用麦克风或系统声音录音，选择语音模型，即可得到可导出为字幕或文档的文字。"
          }
        ],
        "items": [
          "模型：Whisper、Parakeet TDT v3 和 Nemotron 3.5，在应用内下载。",
          "导出：SRT、VTT、TXT、HTML、PDF、JSON 和 DOCX，可选说话人识别。",
          "可选扩展：用 Claude API 生成摘要，或用 Ollama 做本地分析。",
          "据隐私政策，转录在设备上运行；统计可以关闭，摘要默认关闭。",
          "已查阅的最新版本：3.4.0，发布于 2026 年 12 月 1 日。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 Vibe 做实机测试。本评测依据代码仓库、版本说明和隐私政策。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Vibe",
        "content": [
          "**从官方网站或 GitHub 发布页安装 Vibe。** 发布版本包含适用于 Apple Silicon 和 Intel Mac 的磁盘映像、Windows x64 安装程序，以及适用于 Linux 的 .deb 和 .rpm 软件包。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[thewh1teagle.github.io/vibe](https://thewh1teagle.github.io/vibe/)"
          },
          {
            "项目": "下载（所有平台）",
            "链接": "[Vibe releases](https://github.com/thewh1teagle/vibe/releases)"
          },
          {
            "项目": "源代码",
            "链接": "[Vibe on GitHub](https://github.com/thewh1teagle/vibe)"
          },
          {
            "项目": "文档",
            "链接": "[Vibe docs](https://github.com/thewh1teagle/vibe/tree/main/docs)"
          },
          {
            "项目": "隐私政策",
            "链接": "[Privacy policy](https://github.com/thewh1teagle/vibe/blob/main/website/public/privacy_policy.md)"
          }
        ],
        "note": "在 Linux 上，官网还提供快速安装脚本和 Arch 软件包。3.4.0 版本说明提到了针对 macOS 12 和 Intel Mac 的修复，Intel Mac 上的转录现在使用 CPU 运行。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Vibe"
        ],
        "rows": [
          {
            "项目": "版本",
            "Vibe": "3.4.0"
          },
          {
            "项目": "发布日期",
            "Vibe": "2026 年 12 月 1 日"
          },
          {
            "项目": "最近提交",
            "Vibe": "2026 年 12 月 1 日"
          },
          {
            "项目": "许可",
            "Vibe": "MIT；模型各有许可"
          },
          {
            "项目": "平台",
            "Vibe": "Windows、macOS、Linux"
          },
          {
            "项目": "处理方式",
            "Vibe": "设备上；GPU 或 CPU"
          },
          {
            "项目": "价格",
            "Vibe": "免费"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-vibe",
        "title": "Vibe 能做什么",
        "content": [
          "**Vibe 是面向录音的转录应用：添加音频或视频文件，或直接录音，它就在你的电脑上生成文字。** 支持 MP4、MKV、MP3、WAV 等格式，也可以转录粘贴链接（例如 YouTube）中的视频。",
          "整个文件夹可以排队批量转录。README 列出的功能包括实时预览，导出为 SRT、VTT、TXT、HTML、PDF、JSON 和 DOCX，打印，说话人识别，翻译成英语，以及面向字幕的稳定时间戳模式。",
          "可选扩展包括用麦克风或系统声音录音（3.4.0 新增录音崩溃恢复）、命令行界面、带 Swagger 文档的 HTTP API、用 Claude API 生成摘要，以及用 Ollama 做本地分析。"
        ]
      },
      "localModels": {
        "id": "phone-recording-and-models",
        "title": "手机录音与自定义模型",
        "content": [
          "**手机当麦克风，电脑做处理。** 据 README，iOS 和 Android 均无需从应用商店安装任何东西。开发者的[提交说明](https://github.com/thewh1teagle/vibe/commit/c9fc8af66259e1db1309d50fe27d2ae88205f1f0)称，手机浏览器的流量经中继转发并端到端加密。除内置目录外，3.3.8 的说明称任何 GGUF 格式的 Parakeet TDT 模型现在都可加载。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Vibe 安装步骤",
        "content": [
          "**安装、下载模型、添加文件。**"
        ],
        "numberedItems": [
          "从[发布页](https://github.com/thewh1teagle/vibe/releases)下载安装包：Apple 芯片或 Intel Mac 用 .dmg，Windows 用 setup.exe，Linux 用 .deb 或 .rpm。",
          "安装并打开 Vibe，在应用内下载语音模型。",
          "添加音视频文件、粘贴链接，或录制麦克风与系统声音。",
          "检查文本后导出，例如 SRT、DOCX 或 PDF。",
          "要用手机录音，扫一次应用显示的二维码即可。"
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "模型与限制",
        "content": [
          "**Vibe 可运行多种语音模型，并按需下载。** 目录中的模型各有许可，例如 Whisper 为 MIT，Parakeet 为 CC BY 4.0。"
        ],
        "columns": [
          "项目",
          "项目所述",
          "限制"
        ],
        "rows": [
          {
            "项目": "模型",
            "项目所述": "Whisper、Parakeet TDT v3、Nemotron 3.5",
            "限制": "每次下载约 75 MB 至 3 GB"
          },
          {
            "项目": "语言",
            "项目所述": "最多约 100 种（官网）",
            "限制": "未找到分语言的准确度数据"
          },
          {
            "项目": "硬件",
            "项目所述": "Vulkan 或 CoreML 的 GPU；可选 CPU",
            "限制": "未给出内存要求"
          },
          {
            "项目": "设备",
            "项目所述": "Windows、macOS、Linux",
            "限制": "未列出 iOS 或 Android 应用"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**会议：**同时录制麦克风和系统声音；3.4.0 能找回因崩溃中断的录音。",
          "**字幕：**转写视频并导出 SRT 或 VTT，对时间要求高时可用稳定时间戳。",
          "**归档：**把整个文件夹加入批量队列。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**以为摘要在本地完成。**“Summarize”会把转录文本发给 Claude API；本地分析请用 Ollama。",
          "**用自定义模型排查崩溃。**[排错指南](https://github.com/thewh1teagle/vibe/blob/main/docs/DEBUG.md)要求改用默认模型重试。",
          "**杀毒软件删掉引擎。**3.4.0 说明称这是引擎文件丢失的常见原因。",
          "**忘了统计功能。**在设置中关闭，或设置 DO_NOT_TRACK=1。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据隐私政策，模型下载后转录在设备上完成；统计、链接下载和可选摘要会使用网络。**"
        ],
        "items": [
          "隐私政策称，模型文件下载完成后，转录完全在本地设备上运行，应用在断开互联网时也能工作。",
          "据政策，匿名统计数据（事件名称、错误信息、操作系统名称、应用版本和大致国家，不保存 IP）通过 Aptabase 收集，可在设置中关闭。",
          "“More Options” 菜单中的摘要功能会把转录文本发送到 Claude API；政策称该功能默认关闭。README 介绍了用 Ollama 做本地分析。",
          "转录粘贴的视频链接时，必须先从该网站下载视频；请先确认该网站的使用条款和视频的版权。更新来自 GitHub 发布版本。",
          "政策称应用不做加密；转录文件保存在哪里由你决定。",
          "开发者的[提交说明](https://github.com/thewh1teagle/vibe/commit/c9fc8af66259e1db1309d50fe27d2ae88205f1f0)称，手机浏览器的流量经中继转发并端到端加密。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Vibe 与替代方案",
        "content": [
          "目录中还收录了以下转录工具。"
        ],
        "columns": [
          "工具",
          "适合的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "Vibe",
            "适合的情况": "想在 Windows、Mac 或 Linux 上用免费开源应用处理音视频文件",
            "价格": "免费"
          },
          {
            "工具": "[Buzz Captions](/zh/power-local-llm/buzz-captions-review)",
            "适合的情况": "想要另一款可导出字幕的免费开源桌面应用",
            "价格": "免费"
          },
          {
            "工具": "[Aiko](/zh/power-local-llm/aiko-review)",
            "适合的情况": "使用苹果设备，并且偏好一次性付费",
            "价格": "付费"
          },
          {
            "工具": "[MacWhisper](/zh/power-local-llm/macwhisper-review)",
            "适合的情况": "使用 Mac 或 iPhone，想要有免费层和付费选项的应用",
            "价格": "免费增值"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Vibe 免费吗？",
            "a": "是的。代码仓库采用 MIT 许可，官网称 Vibe 免费且开源。"
          },
          {
            "q": "Vibe 支持哪些语言？",
            "a": "官网称最多约 100 种语言。Whisper 模型支持多语言；模型目录还列有针对特定语言的模型，其中 Parakeet 和 Nemotron 模型分别覆盖 25 种和 35 种语言。"
          },
          {
            "q": "Vibe 需要 GPU 吗？",
            "a": "文档未提出 GPU 要求。README 称 Vibe 通过 Vulkan 和 CoreML 针对 GPU 做了优化，3.4.0 版本说明提到了 “Transcribe on CPU” 选项。"
          },
          {
            "q": "Vibe 可以离线使用吗？",
            "a": "据隐私政策，可以：模型文件下载完成后，转录无需联网。更新、链接下载和 Claude API 摘要需要网络。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Vibe 适合想在 Windows、Mac 或 Linux 上免费、开源地转录音频和视频文件的用户，按开发者的说法，语音模型在自己的电脑上运行。",
          "请注意：可选的 Claude API 摘要会把文本发给第三方，匿名统计在关闭前一直开启，项目由个人开发者运营，未写明公司或国家。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/thewh1teagle/vibe) — README 和许可。",
          "[Releases](https://github.com/thewh1teagle/vibe/releases) — 3.4.0 版本。",
          "[Privacy policy](https://github.com/thewh1teagle/vibe/blob/main/website/public/privacy_policy.md) — 数据处理。",
          "[Release notes 3.4.0](https://github.com/thewh1teagle/vibe/blob/main/i18n/changelog/3.4.0.md) — 录音、下载和修复。",
          "[Model catalog](https://github.com/thewh1teagle/vibe/blob/main/website/public/models.json) — 模型、大小和语言。",
          "[Architecture](https://github.com/thewh1teagle/vibe/blob/main/docs/ARCHITECTURE.md) — 本地服务器和引擎。",
          "[Website](https://thewh1teagle.github.io/vibe/) — 功能和下载。"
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
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/vibe-transcribe-review-hero-pt.webp",
    "title": "Vibe Review: transcrição grátis, também pelo celular",
    "seoTitle": "Vibe Review: transcrição grátis, também pelo celular",
    "intro": "O Vibe é um app de desktop gratuito e de código aberto que transforma arquivos de áudio e vídeo em texto no seu próprio computador, com os modelos de voz Whisper, Parakeet e Nemotron. Esta análise cobre recursos, limites de privacidade e alternativas.",
    "metaDescription": "Vibe Review: transcrição grátis com licença MIT para Windows, Mac e Linux, que também grava pelo celular com um QR code. Instalação e privacidade.",
    "twitterDescription": "Vibe Review: transcrição grátis e de código aberto no Windows, Mac e Linux com modelos locais, e gravação pelo celular com um QR code.",
    "audience": "Pessoas com Windows, Mac ou Linux que querem transformar gravações, vídeos ou reuniões em texto e legendas no próprio computador e saber quais recursos opcionais usam a rede.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "vibe transcription review",
    "targetKeywords": [
      "análise vibe transcrição",
      "app de transcrição gratuito offline",
      "app desktop whisper código aberto",
      "transcrever áudio e vídeo localmente",
      "vibe voz para texto windows mac linux"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Vibe transforma seu celular no gravador do computador: segundo o README, você escaneia um QR code uma vez e o computador transcreve, sem instalar app no telefone.** É um app de desktop grátis com licença MIT para Windows, macOS e Linux que transcreve áudio e vídeo com modelos locais Whisper, Parakeet e Nemotron e exporta legendas e documentos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Vibe envia meu áudio para a nuvem?",
        "answer": "Não para a transcrição, segundo o desenvolvedor. O README descreve a transcrição como totalmente offline, e a política de privacidade diz que ela ocorre no dispositivo depois do download do modelo. A política acrescenta que a análise anônima pode ser desativada e que o resumo opcional envia a transcrição à API do Claude. O README também descreve a gravação pelo celular: escaneie um QR code uma vez e o computador transcreve.",
        "bullets": [
          "Gratuito e com licença MIT, segundo o repositório.",
          "Windows, macOS e Linux; modelos Whisper, Parakeet e Nemotron.",
          "Última versão consultada: 3.4.0, publicada em 1 de dezembro de 2026."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o Vibe",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que o Vibe faz",
        "anchor": "what-is-vibe"
      },
      {
        "label": "Gravação pelo celular e modelos próprios",
        "anchor": "phone-recording-and-models"
      },
      {
        "label": "Como instalar o Vibe",
        "anchor": "setup"
      },
      {
        "label": "Modelos e limites",
        "anchor": "model-and-limits"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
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
            "text": "O Vibe é um app de desktop gratuito e de código aberto para Windows, macOS e Linux que transcreve áudio e vídeo no computador."
          },
          {
            "type": "plain-terms",
            "text": "Você adiciona um arquivo, cola um link de vídeo ou grava pelo microfone ou pelo áudio do sistema, escolhe um modelo de voz e recebe um texto que pode exportar como legendas ou documentos."
          }
        ],
        "items": [
          "Modelos: Whisper, Parakeet TDT v3 e Nemotron 3.5, baixados dentro do app.",
          "Exportação: SRT, VTT, TXT, HTML, PDF, JSON e DOCX, com identificação de falantes opcional.",
          "Extras opcionais: resumos com a API do Claude ou análise local com o Ollama.",
          "Segundo a política de privacidade, a transcrição roda no dispositivo; a análise pode ser desativada e os resumos vêm desativados por padrão.",
          "Última versão consultada: 3.4.0, publicada em 1 de dezembro de 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "O PromptQuorum não testou o Vibe na prática. Esta análise se baseia no repositório, nas notas de versão e na política de privacidade."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Vibe",
        "content": [
          "**Instale o Vibe pelo site oficial ou pela página de versões do GitHub.** A versão traz imagens de disco para Macs com Apple Silicon e Intel, um instalador para Windows x64 e pacotes .deb e .rpm para Linux."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[thewh1teagle.github.io/vibe](https://thewh1teagle.github.io/vibe/)"
          },
          {
            "Item": "Downloads (todas as plataformas)",
            "Link": "[Vibe releases](https://github.com/thewh1teagle/vibe/releases)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Vibe on GitHub](https://github.com/thewh1teagle/vibe)"
          },
          {
            "Item": "Documentação",
            "Link": "[Vibe docs](https://github.com/thewh1teagle/vibe/tree/main/docs)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Privacy policy](https://github.com/thewh1teagle/vibe/blob/main/website/public/privacy_policy.md)"
          }
        ],
        "note": "No Linux, o site também lista um script de instalação rápida e um pacote para Arch. As notas da versão 3.4.0 mencionam correções para o macOS 12 e para Macs Intel, nos quais a transcrição agora roda na CPU."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Vibe"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Vibe": "3.4.0"
          },
          {
            "Atributo": "Publicada em",
            "Vibe": "1 de dezembro de 2026"
          },
          {
            "Atributo": "Último commit",
            "Vibe": "1 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Vibe": "MIT; modelos com licença própria"
          },
          {
            "Atributo": "Plataforma",
            "Vibe": "Windows, macOS, Linux"
          },
          {
            "Atributo": "Processamento",
            "Vibe": "No dispositivo; GPU ou CPU"
          },
          {
            "Atributo": "Preço",
            "Vibe": "Grátis"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-vibe",
        "title": "O que o Vibe faz",
        "content": [
          "**O Vibe é um app de transcrição para gravações: você adiciona arquivos de áudio ou vídeo, ou grava, e ele escreve o texto no seu computador.** Aceita formatos como MP4, MKV, MP3 e WAV e pode transcrever um vídeo a partir de um link colado, de sites como o YouTube.",
          "Pastas inteiras podem entrar na fila para transcrição em lote. O README cita pré-visualização ao vivo, exportação para SRT, VTT, TXT, HTML, PDF, JSON e DOCX, impressão, identificação de falantes, tradução para o inglês e um modo de marcas de tempo estáveis para legendas.",
          "Os extras opcionais são gravar pelo microfone ou pelo áudio do sistema (a 3.4.0 adiciona recuperação de gravações após uma falha), uma interface de linha de comando, uma API HTTP com documentação Swagger, resumos com a API do Claude e análise local com o Ollama."
        ]
      },
      "localModels": {
        "id": "phone-recording-and-models",
        "title": "Gravação pelo celular e modelos próprios",
        "content": [
          "**O celular é o microfone e o computador faz o trabalho.** Segundo o README, funciona no iOS e no Android sem instalar nada de uma loja. A [nota do commit](https://github.com/thewh1teagle/vibe/commit/c9fc8af66259e1db1309d50fe27d2ae88205f1f0) do desenvolvedor diz que o tráfego do navegador do celular passa por um relay e é criptografado de ponta a ponta. Além do catálogo, as notas 3.3.8 dizem que qualquer modelo Parakeet TDT em GGUF é carregado."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o Vibe",
        "content": [
          "**Instalar, baixar um modelo, adicionar um arquivo.**"
        ],
        "numberedItems": [
          "Baixe o instalador na [página de versões](https://github.com/thewh1teagle/vibe/releases): .dmg para Macs Apple Silicon ou Intel, setup.exe para Windows, .deb ou .rpm para Linux.",
          "Instale e abra o Vibe e baixe um modelo de voz dentro do app.",
          "Adicione arquivos de áudio ou vídeo, cole um link ou grave o microfone ou o som do sistema.",
          "Revise o texto e exporte, por exemplo em SRT, DOCX ou PDF.",
          "Para gravar pelo celular, escaneie uma vez o QR code mostrado pelo app."
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "Modelos e limites",
        "content": [
          "**O Vibe executa vários modelos de voz e os baixa sob demanda.** Os modelos do catálogo têm licenças próprias, por exemplo MIT para o Whisper e CC BY 4.0 para o Parakeet."
        ],
        "columns": [
          "Item",
          "Segundo o projeto",
          "Limite"
        ],
        "rows": [
          {
            "Item": "Modelos",
            "Segundo o projeto": "Whisper, Parakeet TDT v3, Nemotron 3.5",
            "Limite": "De uns 75 MB a 3 GB por download"
          },
          {
            "Item": "Idiomas",
            "Segundo o projeto": "Até cerca de 100 (site)",
            "Limite": "Nenhum número de precisão por idioma encontrado"
          },
          {
            "Item": "Hardware",
            "Segundo o projeto": "GPU via Vulkan ou CoreML; opção CPU",
            "Limite": "Sem requisito de RAM"
          },
          {
            "Item": "Dispositivos",
            "Segundo o projeto": "Windows, macOS, Linux",
            "Limite": "Sem app para iOS ou Android"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Reunião:** grave microfone e som do sistema juntos; a 3.4.0 recupera uma gravação interrompida por uma falha.",
          "**Legendas:** transcreva um vídeo e exporte SRT ou VTT, com marcações de tempo estáveis se precisar.",
          "**Arquivo:** coloque uma pasta inteira na fila."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Achar que o resumo é local.** “Summarize” envia a transcrição à API do Claude; para análise local use o Ollama.",
          "**Diagnosticar falhas com modelo próprio.** O [guia de erros](https://github.com/thewh1teagle/vibe/blob/main/docs/DEBUG.md) pede para repetir com o modelo padrão.",
          "**O antivírus remove o motor.** Segundo as notas 3.4.0, é a causa comum de o arquivo do motor sumir.",
          "**Esquecer a análise.** Desative nas configurações ou defina DO_NOT_TRACK=1."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo a política de privacidade, a transcrição ocorre no dispositivo depois do download do modelo; a análise, os downloads por link e o resumo opcional usam a rede.**"
        ],
        "items": [
          "A política de privacidade diz que a transcrição roda inteiramente no dispositivo local depois que os arquivos do modelo são baixados, e que o app pode funcionar sem conexão com a internet.",
          "Segundo a política, dados de análise anônimos (nomes de eventos, mensagens de erro, sistema operacional, versão do app e país aproximado, sem guardar o IP) são coletados pelo Aptabase e podem ser desativados nas configurações.",
          "Resumir, no menu More Options, envia a transcrição à API do Claude; a política diz que a opção vem desativada por padrão. O README apresenta o Ollama para análise local.",
          "Transcrever um link de vídeo colado exige baixar esse vídeo do site; verifique antes os termos do site e os direitos autorais do vídeo. As atualizações vêm das versões do GitHub.",
          "A política afirma que o app não aplica criptografia; você escolhe onde salvar as transcrições.",
          "A [nota do commit](https://github.com/thewh1teagle/vibe/commit/c9fc8af66259e1db1309d50fe27d2ae88205f1f0) do desenvolvedor diz que o tráfego do navegador do celular passa por um relay e é criptografado de ponta a ponta."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Vibe vs. alternativas",
        "content": [
          "Estas ferramentas de transcrição também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Vibe",
            "Escolha quando": "Você quer um app gratuito e de código aberto para arquivos de áudio e vídeo no Windows, Mac ou Linux",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Buzz Captions](/pt/power-local-llm/buzz-captions-review)",
            "Escolha quando": "Você quer outro app de desktop gratuito e de código aberto que exporte legendas",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Aiko](/pt/power-local-llm/aiko-review)",
            "Escolha quando": "Você usa dispositivos Apple e prefere pagamento único",
            "Preço": "Pago"
          },
          {
            "Ferramenta": "[MacWhisper](/pt/power-local-llm/macwhisper-review)",
            "Escolha quando": "Você usa Mac ou iPhone e quer um nível gratuito com opções pagas",
            "Preço": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Vibe é gratuito?",
            "a": "Sim. O repositório tem licença MIT e o site descreve o Vibe como gratuito e de código aberto."
          },
          {
            "q": "Quais idiomas o Vibe suporta?",
            "a": "O site fala em até cerca de 100 idiomas. Os modelos Whisper são multilíngues; o catálogo também lista modelos para idiomas específicos, e seus modelos Parakeet e Nemotron cobrem 25 e 35 idiomas."
          },
          {
            "q": "O Vibe precisa de GPU?",
            "a": "Nenhum requisito de GPU é informado. O README diz que o Vibe é otimizado para GPUs via Vulkan e CoreML, e as notas da versão 3.4.0 mencionam uma opção Transcribe on CPU."
          },
          {
            "q": "O Vibe funciona offline?",
            "a": "Segundo a política de privacidade, sim: depois que os arquivos do modelo são baixados, a transcrição roda sem conexão com a internet. Atualizações, downloads por link e o resumo pela API do Claude precisam da rede."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Vibe serve a quem quer transcrever arquivos de áudio e vídeo de forma gratuita e de código aberto no Windows, Mac ou Linux, com os modelos de voz rodando no próprio computador, como o desenvolvedor descreve.",
          "Tenha em mente: o resumo opcional pela API do Claude envia texto a um terceiro, a análise anônima fica ligada até você desativar, e um desenvolvedor individual mantém o projeto sem citar empresa nem país."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/thewh1teagle/vibe) — README e licença.",
          "[Releases](https://github.com/thewh1teagle/vibe/releases) — versão 3.4.0.",
          "[Privacy policy](https://github.com/thewh1teagle/vibe/blob/main/website/public/privacy_policy.md) — tratamento de dados.",
          "[Release notes 3.4.0](https://github.com/thewh1teagle/vibe/blob/main/i18n/changelog/3.4.0.md) — gravações, downloads e correções.",
          "[Model catalog](https://github.com/thewh1teagle/vibe/blob/main/website/public/models.json) — modelos, tamanhos e idiomas.",
          "[Architecture](https://github.com/thewh1teagle/vibe/blob/main/docs/ARCHITECTURE.md) — servidor local e motores.",
          "[Website](https://thewh1teagle.github.io/vibe/) — recursos e downloads."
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
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/vibe-transcribe-review-hero-ar.webp",
    "title": "مراجعة Vibe: تفريغ مجاني محلي، ومن هاتفك أيضًا",
    "seoTitle": "مراجعة Vibe: تفريغ مجاني محلي، ومن هاتفك أيضًا",
    "intro": "Vibe تطبيق مكتبي مجاني ومفتوح المصدر يحوّل ملفات الصوت والفيديو إلى نص على حاسوبك، باستخدام نماذج الكلام Whisper وParakeet وNemotron. تتناول المراجعة الميزات وحدود الخصوصية والبدائل.",
    "metaDescription": "مراجعة Vibe: تفريغ صوتي مجاني برخصة MIT لويندوز وماك ولينكس، مع التسجيل من الهاتف عبر رمز QR. خطوات التثبيت والنماذج المحلية والخصوصية والأخطاء.",
    "twitterDescription": "مراجعة Vibe: تفريغ صوتي مجاني ومفتوح المصدر على ويندوز وماك ولينكس بنماذج محلية، مع التسجيل من الهاتف عبر رمز QR.",
    "audience": "مستخدمو ويندوز أو ماك أو لينكس الذين يريدون تحويل التسجيلات أو مقاطع الفيديو أو الاجتماعات إلى نص وترجمات على حاسوبهم، ويريدون معرفة أي الميزات الاختيارية تستخدم الشبكة.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "vibe transcription review",
    "targetKeywords": [
      "مراجعة vibe تفريغ",
      "تطبيق تفريغ مجاني دون اتصال",
      "تطبيق whisper مكتبي مفتوح المصدر",
      "تفريغ الصوت والفيديو محليًا",
      "vibe تحويل الكلام إلى نص ويندوز ماك لينكس"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يحوّل Vibe هاتفك إلى مسجّل لحاسوبك: بحسب README تمسح رمز QR مرة واحدة فيتولى الحاسوب التفريغ دون تثبيت تطبيق على الهاتف.** وهو تطبيق مكتبي مجاني برخصة MIT لويندوز وماك ولينكس، يفرّغ الصوت والفيديو بنماذج Whisper وParakeet وNemotron المحلية ويصدّر الترجمات والمستندات.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يرسل Vibe صوتي إلى السحابة؟",
        "answer": "ليس للتفريغ، بحسب المطوّر. يصف ملف README التفريغ بأنه دون اتصال بالكامل، وتقول سياسة الخصوصية إنه يتم على الجهاز بعد تنزيل النموذج. وتضيف السياسة أن التحليلات المجهولة يمكن إيقافها وأن الملخص الاختياري يرسل النص المفرّغ إلى Claude API. ويصف README أيضًا التسجيل من الهاتف: تمسح رمز QR مرة واحدة ويتولى الحاسوب التفريغ.",
        "bullets": [
          "مجاني وبترخيص MIT، بحسب المستودع.",
          "ويندوز وmacOS ولينكس؛ نماذج Whisper وParakeet وNemotron.",
          "آخر إصدار اطلعنا عليه: 3.4.0، نُشر في 1 ديسمبر 2026."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على Vibe",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما يفعله Vibe",
        "anchor": "what-is-vibe"
      },
      {
        "label": "التسجيل من الهاتف والنماذج الخاصة",
        "anchor": "phone-recording-and-models"
      },
      {
        "label": "طريقة تثبيت Vibe",
        "anchor": "setup"
      },
      {
        "label": "النماذج والحدود",
        "anchor": "model-and-limits"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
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
            "text": "Vibe تطبيق مكتبي مجاني ومفتوح المصدر لويندوز وmacOS ولينكس يفرّغ الصوت والفيديو على الحاسوب."
          },
          {
            "type": "plain-terms",
            "text": "تضيف ملفًا أو تلصق رابط فيديو أو تسجّل من الميكروفون أو صوت النظام، وتختار نموذج كلام، فتحصل على نص يمكنك تصديره كترجمات أو مستندات."
          }
        ],
        "items": [
          "النماذج: Whisper وParakeet TDT v3 وNemotron 3.5، وتُنزَّل من داخل التطبيق.",
          "التصدير: SRT وVTT وTXT وHTML وPDF وJSON وDOCX، مع تمييز المتحدثين اختياريًا.",
          "إضافات اختيارية: ملخصات عبر Claude API أو تحليل محلي عبر Ollama.",
          "بحسب سياسة الخصوصية يعمل التفريغ على الجهاز؛ ويمكن إيقاف التحليلات، والملخصات متوقفة افتراضيًا.",
          "آخر إصدار اطلعنا عليه: 3.4.0، نُشر في 1 ديسمبر 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يختبر PromptQuorum تطبيق Vibe عمليًا. تستند هذه المراجعة إلى المستودع وملاحظات الإصدار وسياسة الخصوصية."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Vibe",
        "content": [
          "**ثبّت Vibe من الموقع الرسمي أو من صفحة الإصدارات على GitHub.** يضم الإصدار صور أقراص لأجهزة ماك بمعالج Apple Silicon وIntel، ومثبّتًا لويندوز x64، وحزمتي .deb و.rpm للينكس."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[thewh1teagle.github.io/vibe](https://thewh1teagle.github.io/vibe/)"
          },
          {
            "البند": "التنزيلات (كل المنصات)",
            "الرابط": "[Vibe releases](https://github.com/thewh1teagle/vibe/releases)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[Vibe on GitHub](https://github.com/thewh1teagle/vibe)"
          },
          {
            "البند": "الوثائق",
            "الرابط": "[Vibe docs](https://github.com/thewh1teagle/vibe/tree/main/docs)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[Privacy policy](https://github.com/thewh1teagle/vibe/blob/main/website/public/privacy_policy.md)"
          }
        ],
        "note": "على لينكس يذكر الموقع أيضًا سكربت تثبيت سريعًا وحزمة لـ Arch. وتشير ملاحظات الإصدار 3.4.0 إلى إصلاحات لنظام macOS 12 ولأجهزة ماك بمعالج Intel، حيث يعمل التفريغ الآن على المعالج المركزي."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Vibe"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Vibe": "3.4.0"
          },
          {
            "البند": "تاريخ النشر",
            "Vibe": "1 ديسمبر 2026"
          },
          {
            "البند": "آخر commit",
            "Vibe": "1 ديسمبر 2026"
          },
          {
            "البند": "الترخيص",
            "Vibe": "MIT؛ وللنماذج تراخيصها"
          },
          {
            "البند": "المنصة",
            "Vibe": "ويندوز وmacOS ولينكس"
          },
          {
            "البند": "المعالجة",
            "Vibe": "على الجهاز؛ GPU أو CPU"
          },
          {
            "البند": "السعر",
            "Vibe": "مجاني"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-vibe",
        "title": "ما يفعله Vibe",
        "content": [
          "**Vibe تطبيق تفريغ للتسجيلات: تضيف ملفات صوت أو فيديو أو تسجّل، فيكتب النص على حاسوبك.** يقبل صيغًا مثل MP4 وMKV وMP3 وWAV، ويمكنه تفريغ فيديو من رابط ملصوق من مواقع مثل YouTube.",
          "يمكن وضع مجلدات كاملة في قائمة انتظار للتفريغ الدفعي. يذكر README معاينة مباشرة، وتصديرًا إلى SRT وVTT وTXT وHTML وPDF وJSON وDOCX، وطباعة، وتمييز المتحدثين، وترجمة إلى الإنجليزية، ووضع طوابع زمنية مستقرة للترجمات.",
          "الإضافات الاختيارية هي التسجيل من الميكروفون أو صوت النظام (يضيف الإصدار 3.4.0 استرجاع التسجيلات بعد الانهيار)، وواجهة سطر الأوامر، وواجهة HTTP API مع وثائق Swagger، وملخصات عبر Claude API، وتحليل محلي عبر Ollama."
        ]
      },
      "localModels": {
        "id": "phone-recording-and-models",
        "title": "التسجيل من الهاتف والنماذج الخاصة",
        "content": [
          "**الهاتف هو الميكروفون والحاسوب يقوم بالعمل.** بحسب README يعمل ذلك على iOS وAndroid دون تثبيت أي شيء من متجر. وتفيد [ملاحظة الإيداع](https://github.com/thewh1teagle/vibe/commit/c9fc8af66259e1db1309d50fe27d2ae88205f1f0) من المطوّر بأن حركة متصفح الهاتف تمر عبر خادم وسيط وتكون مشفّرة من الطرف إلى الطرف. وإضافةً إلى القائمة المدمجة، تذكر ملاحظات 3.3.8 أن أي نموذج Parakeet TDT بصيغة GGUF يمكن تحميله."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "طريقة تثبيت Vibe",
        "content": [
          "**ثبّت، ونزّل نموذجًا، وأضف ملفًا.**"
        ],
        "numberedItems": [
          "نزّل المثبّت من [صفحة الإصدارات](https://github.com/thewh1teagle/vibe/releases): ملف .dmg لأجهزة ماك (Apple Silicon أو إنتل)، وsetup.exe لويندوز، و.deb أو .rpm للينكس.",
          "ثبّت Vibe وافتحه ثم نزّل نموذج كلام من داخل التطبيق.",
          "أضف ملفات صوت أو فيديو، أو الصق رابطًا، أو سجّل من الميكروفون أو صوت النظام.",
          "راجع النص وصدّره مثلًا بصيغة SRT أو DOCX أو PDF.",
          "للتسجيل من الهاتف امسح مرة واحدة رمز QR الذي يعرضه التطبيق."
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "النماذج والحدود",
        "content": [
          "**يشغّل Vibe عدة نماذج كلام وينزّلها عند الحاجة.** للنماذج في الكتالوج تراخيصها الخاصة، مثل MIT لـ Whisper وCC BY 4.0 لـ Parakeet."
        ],
        "columns": [
          "البند",
          "بحسب المشروع",
          "الحد"
        ],
        "rows": [
          {
            "البند": "النماذج",
            "بحسب المشروع": "Whisper وParakeet TDT v3 وNemotron 3.5",
            "الحد": "من نحو 75 MB إلى 3 GB للتنزيل"
          },
          {
            "البند": "اللغات",
            "بحسب المشروع": "حتى نحو 100 (الموقع)",
            "الحد": "لم نعثر على أرقام دقة لكل لغة"
          },
          {
            "البند": "العتاد",
            "بحسب المشروع": "GPU عبر Vulkan أو CoreML؛ خيار CPU",
            "الحد": "لا يذكر حجم RAM"
          },
          {
            "البند": "الأجهزة",
            "بحسب المشروع": "ويندوز وmacOS ولينكس",
            "الحد": "لا تطبيق iOS أو Android"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**اجتماع:** سجّل الميكروفون وصوت النظام معًا؛ ويستعيد 3.4.0 التسجيل الذي قطعه عطل.",
          "**ترجمات:** فرّغ فيديو وصدّره بصيغة SRT أو VTT، مع طوابع زمنية ثابتة عند الحاجة.",
          "**أرشيف:** أضف مجلدًا كاملًا إلى قائمة الدفعة."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**الظن أن الملخص محلي.** يرسل Summarize النص إلى Claude API؛ وللتحليل المحلي استخدم Ollama.",
          "**تشخيص الأعطال بنموذج خاص.** يطلب [دليل استكشاف الأخطاء](https://github.com/thewh1teagle/vibe/blob/main/docs/DEBUG.md) إعادة المحاولة بالنموذج الافتراضي.",
          "**حذف مضاد الفيروسات للمحرك.** تذكر ملاحظات 3.4.0 أن هذا السبب المعتاد لغياب ملف المحرك.",
          "**نسيان التحليلات.** أوقفها من الإعدادات أو عيّن DO_NOT_TRACK=1."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**بحسب سياسة الخصوصية يتم التفريغ على الجهاز بعد تنزيل النموذج؛ أما التحليلات وتنزيل الروابط والملخص الاختياري فتستخدم الشبكة.**"
        ],
        "items": [
          "تقول سياسة الخصوصية إن التفريغ يعمل بالكامل على الجهاز المحلي بعد تنزيل ملفات النموذج، وإن التطبيق يستطيع العمل دون اتصال بالإنترنت.",
          "بحسب السياسة تُجمع تحليلات مجهولة (أسماء الأحداث ورسائل الأخطاء واسم نظام التشغيل وإصدار التطبيق والبلد التقريبي، دون حفظ عنوان IP) عبر Aptabase، ويمكن إيقافها من الإعدادات.",
          "خيار التلخيص في قائمة More Options يرسل النص المفرّغ إلى Claude API؛ وتقول السياسة إنه متوقف افتراضيًا. ويقدّم README أداة Ollama للتحليل المحلي.",
          "تفريغ رابط فيديو ملصوق يتطلب تنزيل ذلك الفيديو من الموقع؛ تحقق أولًا من شروط الموقع وحقوق نشر الفيديو. وتأتي التحديثات من إصدارات GitHub.",
          "تذكر السياسة أن التطبيق لا يطبّق أي تشفير؛ وأنت تختار مكان حفظ النصوص المفرّغة.",
          "وتفيد [ملاحظة الإيداع](https://github.com/thewh1teagle/vibe/commit/c9fc8af66259e1db1309d50fe27d2ae88205f1f0) من المطوّر بأن حركة متصفح الهاتف تمر عبر خادم وسيط وتكون مشفّرة من الطرف إلى الطرف."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Vibe مقابل البدائل",
        "content": [
          "أدوات التفريغ هذه موجودة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Vibe",
            "اخترها عندما": "تريد تطبيقًا مجانيًا ومفتوح المصدر لملفات الصوت والفيديو على ويندوز أو ماك أو لينكس",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Buzz Captions](/ar/power-local-llm/buzz-captions-review)",
            "اخترها عندما": "تريد تطبيقًا مكتبيًا مجانيًا ومفتوح المصدر آخر يصدّر الترجمات",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Aiko](/ar/power-local-llm/aiko-review)",
            "اخترها عندما": "تستخدم أجهزة Apple وتفضّل الدفع مرة واحدة",
            "السعر": "مدفوع"
          },
          {
            "الأداة": "[MacWhisper](/ar/power-local-llm/macwhisper-review)",
            "اخترها عندما": "تستخدم ماك أو iPhone وتريد مستوى مجانيًا مع خيارات مدفوعة",
            "السعر": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Vibe مجاني؟",
            "a": "نعم. المستودع بترخيص MIT، ويصف الموقع Vibe بأنه مجاني ومفتوح المصدر."
          },
          {
            "q": "ما اللغات التي يدعمها Vibe؟",
            "a": "يذكر الموقع حتى نحو 100 لغة. نماذج Whisper متعددة اللغات؛ ويضم كتالوج النماذج أيضًا نماذج للغات محددة، وتغطي نماذج Parakeet وNemotron فيه 25 و35 لغة."
          },
          {
            "q": "هل يحتاج Vibe إلى GPU؟",
            "a": "لا يُذكر أي شرط لوحدة GPU. يقول README إن Vibe محسَّن لوحدات GPU عبر Vulkan وCoreML، وتذكر ملاحظات الإصدار 3.4.0 خيار Transcribe on CPU."
          },
          {
            "q": "هل يعمل Vibe دون اتصال؟",
            "a": "بحسب سياسة الخصوصية نعم: بعد تنزيل ملفات النموذج يعمل التفريغ دون اتصال بالإنترنت. أما التحديثات وتنزيل الروابط والملخص عبر Claude API فتحتاج إلى الشبكة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Vibe من يريد تفريغ ملفات الصوت والفيديو مجانًا وبمصدر مفتوح على ويندوز أو ماك أو لينكس، مع تشغيل نماذج الكلام على حاسوبه، كما يصف المطوّر.",
          "ضع في اعتبارك: الملخص الاختياري عبر Claude API يرسل النص إلى طرف ثالث، والتحليلات المجهولة مفعّلة حتى توقفها، ويديره مطوّر فرد لا تذكر صفحاته شركة ولا بلدًا."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/thewh1teagle/vibe) — README والترخيص.",
          "[Releases](https://github.com/thewh1teagle/vibe/releases) — الإصدار 3.4.0.",
          "[Privacy policy](https://github.com/thewh1teagle/vibe/blob/main/website/public/privacy_policy.md) — معالجة البيانات.",
          "[Release notes 3.4.0](https://github.com/thewh1teagle/vibe/blob/main/i18n/changelog/3.4.0.md) — التسجيلات والتنزيلات والإصلاحات.",
          "[Model catalog](https://github.com/thewh1teagle/vibe/blob/main/website/public/models.json) — النماذج والأحجام واللغات.",
          "[Architecture](https://github.com/thewh1teagle/vibe/blob/main/docs/ARCHITECTURE.md) — الخادم المحلي والمحركات.",
          "[Website](https://thewh1teagle.github.io/vibe/) — الميزات والتنزيلات."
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
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/vibe-transcribe-review-hero-ko.webp",
    "title": "Vibe 리뷰: 휴대폰 녹음도 PC에서 변환, 무료",
    "seoTitle": "Vibe 리뷰: 휴대폰 녹음도 PC에서 변환, 무료",
    "intro": "Vibe는 Whisper, Parakeet, Nemotron 음성 모델로 오디오와 영상 파일을 내 컴퓨터에서 텍스트로 바꾸는 무료 오픈소스 데스크톱 앱입니다. 이 리뷰는 기능, 개인정보 한계, 대안을 다룹니다.",
    "metaDescription": "Vibe 리뷰: Windows·Mac·Linux용 무료 MIT 라이선스 변환 앱으로, QR 코드만 스캔하면 휴대폰 녹음도 PC에서 글로 바꿉니다. 설치와 개인정보 설정까지 정리했습니다.",
    "twitterDescription": "Vibe 리뷰: Windows·Mac·Linux에서 로컬 음성 모델을 쓰는 무료 오픈소스 변환 앱. QR 코드로 휴대폰에서 녹음할 수도 있습니다.",
    "audience": "Windows, Mac, Linux에서 녹음, 영상, 회의를 내 컴퓨터에서 텍스트와 자막으로 바꾸고 싶으며, 어떤 선택 기능이 네트워크를 쓰는지 알고 싶은 분을 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "vibe transcription review",
    "targetKeywords": [
      "vibe 변환 리뷰",
      "무료 오프라인 받아쓰기 앱",
      "오픈소스 whisper 데스크톱 앱",
      "오디오 영상 로컬 변환",
      "vibe 음성 인식 windows mac linux"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Vibe는 휴대폰을 컴퓨터의 녹음기로 만듭니다. README에 따르면 QR 코드를 한 번 스캔하면 휴대폰에 앱을 설치하지 않고도 컴퓨터가 변환합니다.** Windows, macOS, Linux용 무료 MIT 라이선스 데스크톱 앱으로, 로컬 Whisper, Parakeet, Nemotron 모델로 오디오와 영상을 글로 바꾸고 자막과 문서로 내보냅니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Vibe는 내 오디오를 클라우드로 보내나요?",
        "answer": "개발자에 따르면 변환 과정에서는 보내지 않습니다. README는 변환이 완전히 오프라인이라고 하고, 개인정보 처리방침은 모델을 내려받은 뒤 기기에서 처리된다고 설명합니다. 방침은 익명 분석을 끌 수 있으며, 선택 기능인 요약은 변환된 텍스트를 Claude API로 보낸다고 덧붙입니다. README는 휴대폰 녹음도 설명합니다. QR 코드를 한 번 스캔하면 변환은 컴퓨터가 합니다.",
        "bullets": [
          "저장소에 따르면 무료이며 MIT 라이선스입니다.",
          "Windows, macOS, Linux 지원, Whisper·Parakeet·Nemotron 모델 사용.",
          "확인한 최신 버전은 3.4.0으로 2026년 12월 1일에 공개되었습니다."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "Vibe 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "하는 일",
        "anchor": "what-is-vibe"
      },
      {
        "label": "휴대폰 녹음과 사용자 모델",
        "anchor": "phone-recording-and-models"
      },
      {
        "label": "Vibe 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "모델과 한계",
        "anchor": "model-and-limits"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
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
            "text": "Vibe는 컴퓨터에서 오디오와 영상을 변환하는 Windows·macOS·Linux용 무료 오픈소스 데스크톱 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "파일을 추가하거나 영상 링크를 붙여 넣거나 마이크·시스템 소리를 녹음하고 음성 모델을 고르면, 자막이나 문서로 내보낼 수 있는 텍스트가 만들어집니다."
          }
        ],
        "items": [
          "모델: Whisper, Parakeet TDT v3, Nemotron 3.5를 앱 안에서 내려받습니다.",
          "내보내기: SRT, VTT, TXT, HTML, PDF, JSON, DOCX 지원, 화자 구분은 선택 사항입니다.",
          "선택 기능: Claude API로 요약하거나 Ollama로 로컬 분석을 할 수 있습니다.",
          "개인정보 처리방침에 따르면 변환은 기기에서 이루어지고, 분석은 끌 수 있으며 요약은 기본으로 꺼져 있습니다.",
          "확인한 최신 버전은 3.4.0으로 2026년 12월 1일에 공개되었습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Vibe를 직접 테스트하지 않았습니다. 이 리뷰는 저장소, 릴리스 노트, 개인정보 처리방침을 근거로 합니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Vibe 받기",
        "content": [
          "**공식 웹사이트 또는 GitHub 릴리스 페이지에서 설치합니다.** 릴리스에는 Apple Silicon·Intel Mac용 디스크 이미지, Windows x64 설치 프로그램, Linux용 .deb·.rpm 패키지가 있습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[thewh1teagle.github.io/vibe](https://thewh1teagle.github.io/vibe/)"
          },
          {
            "항목": "다운로드(모든 플랫폼)",
            "링크": "[Vibe releases](https://github.com/thewh1teagle/vibe/releases)"
          },
          {
            "항목": "소스 코드",
            "링크": "[Vibe on GitHub](https://github.com/thewh1teagle/vibe)"
          },
          {
            "항목": "문서",
            "링크": "[Vibe docs](https://github.com/thewh1teagle/vibe/tree/main/docs)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[Privacy policy](https://github.com/thewh1teagle/vibe/blob/main/website/public/privacy_policy.md)"
          }
        ],
        "note": "Linux에서는 웹사이트에 빠른 설치 스크립트와 Arch 패키지도 안내되어 있습니다. 3.4.0 릴리스 노트에는 macOS 12와 Intel Mac 관련 수정이 언급되어 있으며, Intel Mac에서는 이제 CPU로 변환합니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Vibe"
        ],
        "rows": [
          {
            "항목": "버전",
            "Vibe": "3.4.0"
          },
          {
            "항목": "공개일",
            "Vibe": "2026년 12월 1일"
          },
          {
            "항목": "마지막 커밋",
            "Vibe": "2026년 12월 1일"
          },
          {
            "항목": "라이선스",
            "Vibe": "MIT, 모델은 각자 라이선스"
          },
          {
            "항목": "플랫폼",
            "Vibe": "Windows, macOS, Linux"
          },
          {
            "항목": "처리 방식",
            "Vibe": "기기 내, GPU 또는 CPU"
          },
          {
            "항목": "가격",
            "Vibe": "무료"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-vibe",
        "title": "Vibe가 하는 일",
        "content": [
          "**Vibe는 녹음된 자료를 위한 변환 앱으로, 오디오·영상 파일을 추가하거나 녹음하면 컴퓨터에서 텍스트를 만들어 줍니다.** MP4, MKV, MP3, WAV 같은 형식을 지원하며, YouTube 등의 영상 링크를 붙여 넣어 변환할 수도 있습니다.",
          "폴더 전체를 대기열에 넣어 일괄 변환할 수 있습니다. README에는 실시간 미리보기, SRT·VTT·TXT·HTML·PDF·JSON·DOCX 내보내기, 인쇄, 화자 구분, 영어 번역, 자막용 안정적 타임스탬프 모드가 나옵니다.",
          "선택 기능으로는 마이크·시스템 소리 녹음(3.4.0에서 녹음 충돌 복구 추가), 명령줄 인터페이스, Swagger 문서가 있는 HTTP API, Claude API 요약, Ollama 로컬 분석이 있습니다."
        ]
      },
      "localModels": {
        "id": "phone-recording-and-models",
        "title": "휴대폰 녹음과 사용자 모델",
        "content": [
          "**휴대폰이 마이크가 되고 작업은 컴퓨터가 합니다.** README에 따르면 iOS와 Android 모두 앱 스토어에서 설치할 것이 없습니다. 개발자의 [커밋 설명](https://github.com/thewh1teagle/vibe/commit/c9fc8af66259e1db1309d50fe27d2ae88205f1f0)에 따르면 휴대폰 브라우저의 통신은 중계 서버를 거치며 종단 간 암호화됩니다. 기본 목록 외에도 3.3.8 노트에 따르면 GGUF 형식의 모든 Parakeet TDT 모델을 불러올 수 있습니다."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Vibe 설치 방법",
        "content": [
          "**설치하고, 모델을 받고, 파일을 추가합니다.**"
        ],
        "numberedItems": [
          "[릴리스 페이지](https://github.com/thewh1teagle/vibe/releases)에서 설치 파일을 받습니다. Apple 실리콘 또는 Intel Mac용 .dmg, Windows용 setup.exe, Linux용 .deb 또는 .rpm이 있습니다.",
          "Vibe를 설치해 열고 앱 안에서 음성 모델을 내려받습니다.",
          "오디오·영상 파일을 추가하거나 링크를 붙여 넣거나 마이크와 시스템 소리를 녹음합니다.",
          "텍스트를 확인하고 SRT, DOCX, PDF 등으로 내보냅니다.",
          "휴대폰에서 녹음하려면 앱이 보여 주는 QR 코드를 한 번 스캔합니다."
        ]
      },
      "details": {
        "id": "model-and-limits",
        "title": "모델과 한계",
        "content": [
          "**Vibe는 여러 음성 모델을 실행하며 필요할 때 내려받습니다.** 카탈로그의 모델은 각자의 라이선스를 가지며, 예를 들어 Whisper는 MIT, Parakeet는 CC BY 4.0입니다."
        ],
        "columns": [
          "항목",
          "프로젝트 설명",
          "한계"
        ],
        "rows": [
          {
            "항목": "모델",
            "프로젝트 설명": "Whisper, Parakeet TDT v3, Nemotron 3.5",
            "한계": "다운로드당 약 75MB~3GB"
          },
          {
            "항목": "언어",
            "프로젝트 설명": "최대 약 100개(웹사이트)",
            "한계": "언어별 정확도 수치는 찾지 못함"
          },
          {
            "항목": "하드웨어",
            "프로젝트 설명": "Vulkan·CoreML GPU, CPU 선택 가능",
            "한계": "RAM 요구량 언급 없음"
          },
          {
            "항목": "기기",
            "프로젝트 설명": "Windows, macOS, Linux",
            "한계": "iOS·Android 앱 언급 없음"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**회의:** 마이크와 시스템 소리를 함께 녹음합니다. 3.4.0은 충돌로 끊긴 녹음을 복구합니다.",
          "**자막:** 영상을 변환해 SRT나 VTT로 내보내고, 타이밍이 중요하면 안정 타임스탬프를 씁니다.",
          "**자료 정리:** 폴더 전체를 일괄 작업에 넣습니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**요약도 로컬이라고 생각하기.** Summarize는 변환 결과를 Claude API로 보냅니다. 로컬 분석에는 Ollama를 쓰세요.",
          "**사용자 모델로 오류 진단하기.** [문제 해결 안내](https://github.com/thewh1teagle/vibe/blob/main/docs/DEBUG.md)는 기본 모델로 다시 시도하라고 합니다.",
          "**백신이 엔진을 지우는 경우.** 3.4.0 노트에 따르면 엔진 파일이 없어지는 흔한 원인입니다.",
          "**분석 기능 잊기.** 설정에서 끄거나 DO_NOT_TRACK=1을 지정합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**개인정보 처리방침에 따르면 변환은 모델을 내려받은 뒤 기기에서 이루어지지만, 분석, 링크 다운로드, 선택 요약은 네트워크를 사용합니다.**"
        ],
        "items": [
          "개인정보 처리방침은 모델 파일을 내려받은 뒤에는 변환이 전적으로 로컬 기기에서 이루어지며 인터넷 연결 없이도 앱이 동작한다고 설명합니다.",
          "방침에 따르면 익명 분석 데이터(이벤트 이름, 오류 메시지, OS 이름, 앱 버전, 대략적인 국가, IP는 저장하지 않음)를 Aptabase로 수집하며 설정에서 끌 수 있습니다.",
          "More Options 메뉴의 요약은 변환된 텍스트를 Claude API로 보내며, 방침에 따르면 기본으로 꺼져 있습니다. README는 로컬 분석용으로 Ollama를 소개합니다.",
          "붙여 넣은 영상 링크를 변환하려면 해당 사이트에서 영상을 내려받아야 하므로, 먼저 사이트 약관과 영상 저작권을 확인하십시오. 업데이트는 GitHub 릴리스에서 제공됩니다.",
          "방침에 따르면 앱은 암호화를 적용하지 않으며, 변환 결과를 저장할 위치는 사용자가 정합니다.",
          "개발자의 [커밋 설명](https://github.com/thewh1teagle/vibe/commit/c9fc8af66259e1db1309d50fe27d2ae88205f1f0)에 따르면 휴대폰 브라우저의 통신은 중계 서버를 거치며 종단 간 암호화됩니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Vibe와 대안 비교",
        "content": [
          "디렉터리에는 다음 변환 도구도 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Vibe",
            "이럴 때 선택": "Windows·Mac·Linux에서 오디오·영상 파일용 무료 오픈소스 앱이 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[Buzz Captions](/ko/power-local-llm/buzz-captions-review)",
            "이럴 때 선택": "자막을 내보내는 또 다른 무료 오픈소스 데스크톱 앱이 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[Aiko](/ko/power-local-llm/aiko-review)",
            "이럴 때 선택": "Apple 기기를 쓰며 일회성 결제를 선호할 때",
            "가격": "유료"
          },
          {
            "도구": "[MacWhisper](/ko/power-local-llm/macwhisper-review)",
            "이럴 때 선택": "Mac이나 iPhone에서 무료 구간과 유료 옵션이 있는 앱이 필요할 때",
            "가격": "프리미엄"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Vibe는 무료인가요?",
            "a": "네. 저장소는 MIT 라이선스이며, 웹사이트는 Vibe를 무료 오픈소스라고 설명합니다."
          },
          {
            "q": "Vibe는 어떤 언어를 지원하나요?",
            "a": "웹사이트는 최대 약 100개 언어라고 밝힙니다. Whisper 모델은 다국어를 지원하고, 모델 카탈로그에는 특정 언어용 모델도 있으며 Parakeet와 Nemotron 모델은 각각 25개와 35개 언어를 다룹니다. 앱 화면은 저장소에 한국어(ko-KR) 번역 파일이 있습니다."
          },
          {
            "q": "Vibe에는 GPU가 필요한가요?",
            "a": "GPU 요구 사항은 언급되어 있지 않습니다. README는 Vulkan과 CoreML을 통한 GPU 최적화를 내세우며, 3.4.0 릴리스 노트에는 Transcribe on CPU 옵션이 나옵니다."
          },
          {
            "q": "Vibe는 오프라인에서 작동하나요?",
            "a": "개인정보 처리방침에 따르면 그렇습니다. 모델 파일을 내려받은 뒤에는 인터넷 연결 없이 변환할 수 있습니다. 업데이트, 링크 다운로드, Claude API 요약에는 네트워크가 필요합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Vibe는 Windows, Mac, Linux에서 오디오·영상 파일을 무료 오픈소스로 변환하고 싶은 분께 맞습니다. 개발자 설명에 따르면 음성 모델이 내 컴퓨터에서 실행됩니다.",
          "유의할 점: 선택 기능인 Claude API 요약은 텍스트를 제3자에게 보내고, 익명 분석은 끄기 전까지 켜져 있으며, 개인 개발자가 운영하고 회사나 국가는 나와 있지 않습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/thewh1teagle/vibe) — README와 라이선스.",
          "[Releases](https://github.com/thewh1teagle/vibe/releases) — 버전 3.4.0.",
          "[Privacy policy](https://github.com/thewh1teagle/vibe/blob/main/website/public/privacy_policy.md) — 데이터 처리.",
          "[Release notes 3.4.0](https://github.com/thewh1teagle/vibe/blob/main/i18n/changelog/3.4.0.md) — 녹음, 다운로드, 수정 사항.",
          "[Model catalog](https://github.com/thewh1teagle/vibe/blob/main/website/public/models.json) — 모델, 크기, 언어.",
          "[Architecture](https://github.com/thewh1teagle/vibe/blob/main/docs/ARCHITECTURE.md) — 로컬 서버와 엔진.",
          "[Website](https://thewh1teagle.github.io/vibe/) — 기능과 다운로드."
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
  }
}
