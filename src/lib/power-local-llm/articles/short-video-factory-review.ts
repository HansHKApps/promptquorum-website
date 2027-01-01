// AI Short Video Factory Review: open-source desktop app that turns a prompt and your clips into short videos
// Slug: short-video-factory-review
// Facts read 2026-12-22 from short-video-factory.yils.blog (home, introduction, download, manual), github.com/YILS-LIN/short-video-factory (README.en.md, LICENSE, releases v1.4.0 to v1.5.0, commits, GitHub API) and the edge-tts README. No privacy policy or terms page exists. Not hands-on tested, no network capture.
// Stale-project warning is OFF (release 1.5.0 on 2026-12-12, last commit 2026-12-18). HQ flag unset (no policy, imprint or address; individual developer).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/short-video-factory-review-hero-en.webp",
    "title": "AI Short Video Factory Review: Batch Videos From Clips",
    "seoTitle": "AI Short Video Factory Review: Batch Videos From Clips",
    "intro": "AI Short Video Factory is an open-source desktop app that turns a prompt and your own video clips into short videos with an AI-written script, a voice-over and subtitles. It runs on Windows, macOS and Linux and is free under AGPL-3.0. This review covers the AI services it uses, privacy and limits.",
    "metaDescription": "AI Short Video Factory review: free AGPL-3.0 desktop app that batch-renders short videos from your own clips, with Ollama or LM Studio scripts.",
    "twitterDescription": "AI Short Video Factory review: batch short videos from your own clips, with a local or cloud script model.",
    "audience": "Creators who want to batch-produce short videos from their own clips, and who want to know which parts run on their machine and which call outside AI services.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "short video factory review",
    "targetKeywords": [
      "short video factory review",
      "ai short video generator open source",
      "short video maker ollama",
      "batch video editing ai desktop",
      "edge tts video voiceover"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AI Short Video Factory can keep producing short videos from your own clips: in batch mode it asks your language model for a new script after each video, according to the user guide.** That model can run locally through Ollama or LM Studio. The app is free under AGPL-3.0 for Windows, macOS and Linux; the voice-over uses EdgeTTS, an online service.",
    "quickAnswerTop": {
      "en": {
        "question": "What makes AI Short Video Factory worth trying?",
        "answer": "Batch rendering from your own footage: the app writes the next script and renders the next video until you stop it. According to the project, video processing runs locally and scripts can come from Ollama or LM Studio; cloud presets and EdgeTTS are outside services.",
        "bullets": [
          "AGPL-3.0, no paid plan listed; installers for Windows, macOS and Linux.",
          "Script models: 30+ provider presets plus Ollama and LM Studio.",
          "Latest release read: 1.5.0, published on 12 December 2026."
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
        "label": "Get AI Short Video Factory",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-short-video-factory"
      },
      {
        "label": "How to Set Up AI Short Video Factory",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "AI Services",
        "anchor": "ai-and-limits"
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
            "text": "AI Short Video Factory is a free, open-source desktop app that turns a prompt and video clips into short videos with script, voice-over and subtitles."
          },
          {
            "type": "plain-terms",
            "text": "You describe the video, add folders of clips and pick an LLM and a voice. The app writes the script, speaks it, cuts the clips to match and burns in subtitles, and it can repeat this as a batch."
          }
        ],
        "items": [
          "Licence: AGPL-3.0; the website and README list no paid plan, only donation links.",
          "Script generation uses an LLM through the OpenAI-compatible API format, with 30+ provider presets and Ollama and LM Studio presets for local models.",
          "Voice-over uses EdgeTTS; the credited edge-tts libraries are clients for a Microsoft online service, according to their README.",
          "The website says video processing runs locally.",
          "Latest release read: 1.5.0, published on 12 December 2026; last commit on 29 December 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested AI Short Video Factory. This review rests on the project’s own documentation, repository and releases."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get AI Short Video Factory",
        "content": [
          "**Download the installer for Windows, macOS or Linux from the project website or GitHub Releases.** Release 1.5.0 lists a Windows setup file, a macOS universal disk image and a Linux AppImage."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[short-video-factory.yils.blog](https://short-video-factory.yils.blog/en/)"
          },
          {
            "Item": "Desktop download",
            "Link": "[Desktop download](https://short-video-factory.yils.blog/en/download.html)"
          },
          {
            "Item": "Releases",
            "Link": "[Releases](https://github.com/YILS-LIN/short-video-factory/releases)"
          },
          {
            "Item": "Source code",
            "Link": "[Source code](https://github.com/YILS-LIN/short-video-factory)"
          },
          {
            "Item": "Documentation",
            "Link": "[Documentation](https://short-video-factory.yils.blog/en/manual/)"
          }
        ],
        "note": "The website supports Windows 7 to 11 (x64), macOS on Intel and Apple Silicon, and Linux x64. For users in mainland China it also links cloud-storage downloads."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "AI Short Video Factory"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "AI Short Video Factory": "1.5.0"
          },
          {
            "Attribute": "Released",
            "AI Short Video Factory": "12 December 2026"
          },
          {
            "Attribute": "Last updated",
            "AI Short Video Factory": "Last commit 29 December 2026"
          },
          {
            "Attribute": "Licence",
            "AI Short Video Factory": "AGPL-3.0"
          },
          {
            "Attribute": "Platform",
            "AI Short Video Factory": "Windows, macOS, Linux"
          },
          {
            "Attribute": "Price",
            "AI Short Video Factory": "Free (donations accepted)"
          },
          {
            "Attribute": "Maker",
            "AI Short Video Factory": "YILS-LIN (individual developer)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-short-video-factory",
        "title": "What AI Short Video Factory Does",
        "content": [
          "**The app combines script writing, voice-over, clip editing and subtitles in one workflow.** The README lists script generation from prompts, speech synthesis, automatic editing of your clips and subtitle effects.",
          "Batch tasks render videos continuously from presets. Release 1.4.1 added three footage modes (standard segments, segments up to 30 seconds and whole clips) and clip stitching in filename order.",
          "Release 1.5.0 added a cover editor with text layers and a provider settings screen that saves several AI configurations."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up AI Short Video Factory",
        "content": [
          "**The order follows the project’s user guide.**"
        ],
        "numberedItems": [
          "Install the file for your system from [GitHub Releases](https://github.com/YILS-LIN/short-video-factory/releases).",
          "In the LLM panel click Configure, pick the Ollama or LM Studio preset or enter an API URL, key and model name, then test and save.",
          "Enter a prompt that describes the topic and audience, generate the script and edit it.",
          "Select a folder with your .mp4 clips.",
          "Choose language, voice and speaking rate and preview the voice.",
          "Set resolution (default 1080×1920), file name and output folder, then click Start Rendering."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "**Windows:** 7, 8, 10 or 11 (x64); the installer is 106.8 MB.",
          "**macOS:** Intel or Apple Silicon; the universal disk image is 267.4 MB.",
          "**Linux:** x64; the AppImage is 147.9 MB.",
          "**Local scripts:** Ollama or LM Studio runs the model, so its memory use comes on top of the app."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI Services: Cloud and Local Script Models",
        "content": [
          "**The app has no model of its own: you connect an LLM for the script and use EdgeTTS for the voice.** Release 1.5.0 added more than 30 provider presets, with DeepSeek, Qwen, Doubao, GLM, Kimi, OpenAI and Gemini named.",
          "It also added presets for Ollama and LM Studio, so scripts can be generated with locally hosted models."
        ],
        "columns": [
          "Part",
          "What the project says"
        ],
        "rows": [
          {
            "Part": "Script LLM",
            "What the project says": "OpenAI-compatible API format; 30+ provider presets; custom endpoints"
          },
          {
            "Part": "Local models",
            "What the project says": "Ollama and LM Studio presets (release 1.5.0)"
          },
          {
            "Part": "Voice-over",
            "What the project says": "EdgeTTS; README credits the edge-tts libraries"
          },
          {
            "Part": "Video processing",
            "What the project says": "Runs locally, according to the website; GPU rendering is mentioned"
          },
          {
            "Part": "Network proxy",
            "What the project says": "Covers AI requests, speech synthesis, update checks and announcements"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**A series of videos.** Enable Automatic Batch Rendering; the app numbers the output files and continues until you click Stop Rendering.",
          "**Your own script.** If the script field already has text, the app uses it instead of calling the model.",
          "**Fixed clip order.** Release 1.4.1 stitches clips in filename order, for example with the prefixes 01- and 02-."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Wrong file type.** The user guide asks for .mp4 files with a lowercase extension.",
          "**Mixed aspect ratios.** The guide says they can cause black bars or cropping.",
          "**Voice synthesis fails.** EdgeTTS needs a network connection; a [user report](https://github.com/YILS-LIN/short-video-factory/issues/80) shows this error, and the maintainer asked users to update to the latest version."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**What stays on your machine depends on the script model and the voice service you choose, and we found no privacy policy on the website or in the repository.**"
        ],
        "items": [
          "The website says video processing runs locally and that configured AI services receive the requests needed for their features.",
          "With a cloud provider preset, your prompts go to that provider; with the Ollama or LM Studio preset they go to the local server you run.",
          "The edge-tts libraries credited in the README are clients for Microsoft Edge's online text-to-speech service, according to their README, so voice-over text may leave your machine.",
          "The proxy settings list update checks and announcements, so the app contacts the network for those too.",
          "Shengsuan Yun is a named sponsor and a built-in provider preset; the README describes it as a model API platform.",
          "The developer is listed as YILS-LIN with no company address, so no headquarters country is shown."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AI Short Video Factory vs. Alternatives",
        "content": [
          "These video tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "AI Short Video Factory",
            "Pick it when": "You want a free desktop app that builds scripted short videos from your own clips",
            "Price": "Free; AGPL-3.0"
          },
          {
            "Tool": "[OpenShorts](/power-local-llm/openshorts-review)",
            "Pick it when": "You want long videos cut into captioned vertical clips, self-hosted or hosted",
            "Price": "Free self-hosted; paid cloud"
          },
          {
            "Tool": "[pyVideoTrans](/power-local-llm/pyvideotrans-review)",
            "Pick it when": "You want to translate and dub videos in several languages",
            "Price": "Free; GPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is AI Short Video Factory free?",
            "a": "The website and README list no paid plan. The code is AGPL-3.0 and the project accepts donations."
          },
          {
            "q": "Can it use local AI models?",
            "a": "Yes, for the script: release 1.5.0 added Ollama and LM Studio presets for locally hosted models. The voice-over uses EdgeTTS."
          },
          {
            "q": "Which platforms does it support?",
            "a": "Windows 7 to 11 (x64), macOS on Intel and Apple Silicon, and Linux x64, according to the download page."
          },
          {
            "q": "Does it upload my videos?",
            "a": "The website says video processing runs locally. Script prompts and voice-over text go to the services you configure; no privacy policy was found."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "AI Short Video Factory suits creators who want a free desktop tool to batch-produce short videos from their own clips, with the choice of a local or cloud script model.",
          "Check before you rely on it: we found no privacy policy or terms page, the voice-over uses an online service and no company or country is named."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Project website](https://short-video-factory.yils.blog/en/) — features, download and release history.",
          "[Download page](https://short-video-factory.yils.blog/en/download.html) — platforms, files and release notes.",
          "[GitHub](https://github.com/YILS-LIN/short-video-factory) — README and licence.",
          "[Releases](https://github.com/YILS-LIN/short-video-factory/releases) — versions 1.4.0 to 1.5.0.",
          "[edge-tts](https://github.com/rany2/edge-tts) — README of the credited speech library."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local LLM Images and Video Compared](/power-local-llm/local-llm-images-video-compared) — video and image tools side by side.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "originalSource": "https://github.com/YILS-LIN/short-video-factory",
    "nugget": {
      "angle": "batch rendering from your own clips",
      "fact": "The user guide says that in automatic batch rendering the app calls the LLM for the next script after each video; release 1.5.0 adds Ollama and LM Studio presets.",
      "sourceUrl": "https://short-video-factory.yils.blog/en/manual/basic/render-batch.html",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/short-video-factory-review-hero-de.webp",
    "title": "AI Short Video Factory Review: Videos in Serie aus eigenen Clips",
    "seoTitle": "AI Short Video Factory Review: Videos in Serie aus Clips",
    "intro": "AI Short Video Factory ist eine quelloffene Desktop-App, die aus einem Prompt und Ihren eigenen Videoclips Kurzvideos mit KI-Skript, Sprechertext und Untertiteln erstellt. Sie läuft unter Windows, macOS und Linux und ist unter AGPL-3.0 kostenlos. Diese Rezension behandelt die genutzten KI-Dienste, Datenschutz und Grenzen.",
    "metaDescription": "AI Short Video Factory: kostenlose AGPL-3.0-Desktop-App, die Kurzvideos aus eigenen Clips in Serie rendert, mit Skripten aus Ollama oder LM Studio.",
    "twitterDescription": "AI Short Video Factory: Kurzvideos in Serie aus eigenen Clips, mit lokalem oder Cloud-Skriptmodell.",
    "audience": "Kreative, die aus eigenen Clips Kurzvideos im Stapel erzeugen wollen und wissen möchten, was auf dem eigenen Rechner läuft und was externe KI-Dienste aufruft.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "short video factory review",
    "targetKeywords": [
      "short video factory test",
      "ki kurzvideo generator open source",
      "kurzvideo ersteller ollama",
      "stapel videoschnitt ki desktop",
      "edge tts video sprecher"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AI Short Video Factory kann aus Ihren eigenen Clips fortlaufend Kurzvideos erzeugen: Im Stapelbetrieb fragt die App laut Handbuch nach jedem Video ein neues Skript beim Sprachmodell an.** Das Modell kann lokal über Ollama oder LM Studio laufen. Die App ist unter AGPL-3.0 kostenlos für Windows, macOS und Linux; der Sprechertext kommt von EdgeTTS, einem Online-Dienst.",
    "quickAnswerTop": {
      "de": {
        "question": "Warum lohnt sich AI Short Video Factory?",
        "answer": "Serienrendering aus eigenem Material: Die App schreibt das nächste Skript und rendert das nächste Video, bis Sie stoppen. Laut Projekt läuft die Videoverarbeitung lokal und Skripte können aus Ollama oder LM Studio kommen; Cloud-Vorlagen und EdgeTTS sind externe Dienste.",
        "bullets": [
          "AGPL-3.0, kein kostenpflichtiger Tarif genannt; Installer für Windows, macOS und Linux.",
          "Skriptmodelle: über 30 Anbieter-Presets sowie Ollama und LM Studio.",
          "Zuletzt gelesenes Release: 1.5.0 vom 12. Dezember 2026."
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
        "label": "AI Short Video Factory holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-short-video-factory"
      },
      {
        "label": "AI Short Video Factory einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "KI-Dienste",
        "anchor": "ai-and-limits"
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
            "text": "AI Short Video Factory ist eine kostenlose, quelloffene Desktop-App, die aus einem Prompt und Videoclips Kurzvideos mit Skript, Sprechertext und Untertiteln erstellt."
          },
          {
            "type": "plain-terms",
            "text": "Sie beschreiben das Video, fügen Ordner mit Clips hinzu und wählen ein LLM und eine Stimme. Die App schreibt das Skript, spricht es, schneidet die Clips passend und blendet Untertitel ein, und das auch im Stapel."
          }
        ],
        "items": [
          "Lizenz: AGPL-3.0; Website und README nennen keinen kostenpflichtigen Tarif, nur Spendenlinks.",
          "Die Skripterstellung nutzt ein LLM über das OpenAI-kompatible API-Format, mit über 30 Anbieter-Presets sowie Presets für Ollama und LM Studio für lokale Modelle.",
          "Der Sprechertext nutzt EdgeTTS; die genannten edge-tts-Bibliotheken sind laut ihrem README Clients für einen Online-Dienst von Microsoft.",
          "Laut Website läuft die Videoverarbeitung lokal.",
          "Geprüftes Release: 1.5.0 vom 12. Dezember 2026; letzter Commit am 29. Dezember 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat AI Short Video Factory nicht selbst ausprobiert. Diese Rezension stützt sich auf Dokumentation, Repository und Releases des Projekts."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "AI Short Video Factory bekommen",
        "content": [
          "**Laden Sie den Installer für Windows, macOS oder Linux von der Projektwebsite oder von GitHub Releases herunter.** Release 1.5.0 enthält eine Windows-Setup-Datei, ein universelles macOS-Disk-Image und ein Linux-AppImage."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[short-video-factory.yils.blog](https://short-video-factory.yils.blog/en/)"
          },
          {
            "Angebot": "Desktop-Download",
            "Link": "[Desktop-Download](https://short-video-factory.yils.blog/en/download.html)"
          },
          {
            "Angebot": "Releases",
            "Link": "[Releases](https://github.com/YILS-LIN/short-video-factory/releases)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Quellcode](https://github.com/YILS-LIN/short-video-factory)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Dokumentation](https://short-video-factory.yils.blog/en/manual/)"
          }
        ],
        "note": "Die Website nennt Windows 7 bis 11 (x64), macOS auf Intel und Apple Silicon sowie Linux x64. Für Nutzer in Festlandchina verlinkt sie zusätzlich Cloud-Speicher-Downloads."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "AI Short Video Factory"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "AI Short Video Factory": "1.5.0"
          },
          {
            "Merkmal": "Veröffentlicht",
            "AI Short Video Factory": "12. Dezember 2026"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "AI Short Video Factory": "Letzter Commit 29. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "AI Short Video Factory": "AGPL-3.0"
          },
          {
            "Merkmal": "Plattform",
            "AI Short Video Factory": "Windows, macOS, Linux"
          },
          {
            "Merkmal": "Preis",
            "AI Short Video Factory": "Kostenlos (Spenden möglich)"
          },
          {
            "Merkmal": "Entwickler",
            "AI Short Video Factory": "YILS-LIN (Einzelentwickler)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-short-video-factory",
        "title": "Was AI Short Video Factory kann",
        "content": [
          "**Die App vereint Skripterstellung, Sprechertext, Clip-Schnitt und Untertitel in einem Ablauf.** Das README nennt Skripte aus Prompts, Sprachsynthese, automatischen Schnitt Ihrer Clips und Untertitel-Effekte.",
          "Stapelaufgaben rendern Videos fortlaufend aus Vorlagen. Release 1.4.1 brachte drei Material-Modi (Standardsegmente, Segmente bis 30 Sekunden und ganze Clips) sowie das Aneinanderreihen von Clips nach Dateinamen.",
          "Release 1.5.0 brachte einen Cover-Editor mit Textebenen und einen Anbieter-Bildschirm, der mehrere KI-Konfigurationen speichert."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "AI Short Video Factory einrichten",
        "content": [
          "**Die Reihenfolge folgt dem Benutzerhandbuch des Projekts.**"
        ],
        "numberedItems": [
          "Installieren Sie die Datei für Ihr System von [GitHub Releases](https://github.com/YILS-LIN/short-video-factory/releases).",
          "Klicken Sie im LLM-Bereich auf die Konfiguration, wählen Sie die Vorlage Ollama oder LM Studio oder tragen Sie API-URL, Schlüssel und Modellname ein, testen und speichern Sie.",
          "Beschreiben Sie Thema und Zielgruppe, erzeugen Sie das Skript und überarbeiten Sie es.",
          "Wählen Sie einen Ordner mit Ihren .mp4-Clips.",
          "Wählen Sie Sprache, Stimme und Sprechtempo und hören Sie eine Vorschau.",
          "Legen Sie Auflösung (Standard 1080×1920), Dateiname und Ausgabeordner fest und starten Sie das Rendern."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "items": [
          "**Windows:** 7, 8, 10 oder 11 (x64); Installationsdatei 106,8 MB.",
          "**macOS:** Intel oder Apple Silicon; universelles Disk-Image 267,4 MB.",
          "**Linux:** x64; AppImage 147,9 MB.",
          "**Lokale Skripte:** Ollama oder LM Studio führt das Modell aus, dessen Speicherbedarf kommt zur App hinzu."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "KI-Dienste: Cloud- und lokale Skriptmodelle",
        "content": [
          "**Die App hat kein eigenes Modell: Sie binden ein LLM für das Skript an und nutzen EdgeTTS für die Stimme.** Release 1.5.0 brachte mehr als 30 Anbieter-Presets, genannt werden DeepSeek, Qwen, Doubao, GLM, Kimi, OpenAI und Gemini.",
          "Außerdem kamen Vorlagen für Ollama und LM Studio hinzu, sodass Skripte mit lokal betriebenen Modellen entstehen können."
        ],
        "columns": [
          "Baustein",
          "Laut Projekt"
        ],
        "rows": [
          {
            "Baustein": "Skript-LLM",
            "Laut Projekt": "OpenAI-kompatibles API-Format; über 30 Anbieter-Presets; eigene Endpunkte"
          },
          {
            "Baustein": "Lokale Modelle",
            "Laut Projekt": "Presets für Ollama und LM Studio (Release 1.5.0)"
          },
          {
            "Baustein": "Sprechertext",
            "Laut Projekt": "EdgeTTS; das README nennt die edge-tts-Bibliotheken"
          },
          {
            "Baustein": "Videoverarbeitung",
            "Laut Projekt": "Läuft laut Website lokal; GPU-Rendering wird erwähnt"
          },
          {
            "Baustein": "Netzwerk-Proxy",
            "Laut Projekt": "Gilt für KI-Anfragen, Sprachsynthese, Update-Prüfungen und Ankündigungen"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Eine Videoserie.** Aktivieren Sie das automatische Stapelrendern; die App nummeriert die Dateien und läuft, bis Sie stoppen.",
          "**Eigenes Skript.** Steht bereits Text im Skriptfeld, verwendet die App ihn, ohne das Modell aufzurufen.",
          "**Feste Reihenfolge.** Release 1.4.1 fügt Clips in Dateinamen-Reihenfolge zusammen, etwa mit den Präfixen 01- und 02-."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Falsches Format.** Das Handbuch verlangt .mp4-Dateien mit kleingeschriebener Endung.",
          "**Gemischte Seitenverhältnisse.** Laut Handbuch können schwarze Balken oder Beschnitt entstehen.",
          "**Sprachausgabe schlägt fehl.** EdgeTTS braucht eine Netzverbindung; eine [Nutzermeldung](https://github.com/YILS-LIN/short-video-factory/issues/80) zeigt diesen Fehler, der Entwickler bat um Update auf die neueste Version."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Was auf Ihrem Rechner bleibt, hängt vom Skriptmodell und vom Sprachdienst ab, und auf der Website und im Repository fanden wir keine Datenschutzerklärung.**"
        ],
        "items": [
          "Laut Website läuft die Videoverarbeitung lokal, und eingerichtete KI-Dienste erhalten die Anfragen, die ihre Funktionen brauchen.",
          "Mit einem Cloud-Anbieter-Preset gehen Ihre Prompts an diesen Anbieter; mit dem Preset für Ollama oder LM Studio gehen sie an den lokalen Server, den Sie betreiben.",
          "Die im README genannten edge-tts-Bibliotheken sind laut ihrem README Clients für Microsofts Online-Sprachdienst von Edge, daher kann der Sprechertext Ihren Rechner verlassen.",
          "Die Proxy-Einstellungen nennen Update-Prüfungen und Ankündigungen, die App greift dafür also ebenfalls auf das Netzwerk zu.",
          "Shengsuan Yun ist als Sponsor genannt und als Anbieter-Preset eingebaut; das README beschreibt den Dienst als Plattform für Modell-APIs.",
          "Als Entwickler ist YILS-LIN ohne Firmenadresse genannt, daher wird kein Sitzland angezeigt."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AI Short Video Factory im Vergleich",
        "content": [
          "Diese Video-Tools stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "AI Short Video Factory",
            "Wählen, wenn": "Sie eine kostenlose Desktop-App wollen, die aus eigenen Clips Kurzvideos mit Skript baut",
            "Preis": "Kostenlos; AGPL-3.0"
          },
          {
            "Tool": "[OpenShorts](/de/power-local-llm/openshorts-review)",
            "Wählen, wenn": "Sie lange Videos in untertitelte Hochformat-Clips schneiden wollen, selbst gehostet oder als Dienst",
            "Preis": "Selbst gehostet kostenlos; Cloud kostenpflichtig"
          },
          {
            "Tool": "[pyVideoTrans](/de/power-local-llm/pyvideotrans-review)",
            "Wählen, wenn": "Sie Videos in mehreren Sprachen übersetzen und vertonen wollen",
            "Preis": "Kostenlos; GPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist AI Short Video Factory kostenlos?",
            "a": "Website und README nennen keinen kostenpflichtigen Tarif. Der Code steht unter AGPL-3.0, das Projekt nimmt Spenden an."
          },
          {
            "q": "Kann es lokale KI-Modelle nutzen?",
            "a": "Ja, für das Skript: Release 1.5.0 brachte Vorlagen für Ollama und LM Studio mit lokalen Modellen. Der Sprechertext nutzt EdgeTTS."
          },
          {
            "q": "Welche Plattformen unterstützt es?",
            "a": "Laut Download-Seite Windows 7 bis 11 (x64), macOS auf Intel und Apple Silicon sowie Linux x64."
          },
          {
            "q": "Lädt es meine Videos hoch?",
            "a": "Laut Website läuft die Videoverarbeitung lokal. Skript-Prompts und Sprechertext gehen an die von Ihnen eingerichteten Dienste; eine Datenschutzerklärung wurde nicht gefunden."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "AI Short Video Factory eignet sich für Kreative, die mit einem kostenlosen Desktop-Tool Kurzvideos aus eigenen Clips im Stapel erzeugen wollen und dabei ein lokales oder ein Cloud-Skriptmodell wählen.",
          "Vor dem Einsatz prüfen: Wir fanden keine Datenschutz- oder Nutzungsbedingungen-Seite, die Stimme kommt von einem Online-Dienst und es wird weder Firma noch Land genannt."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Projektwebsite](https://short-video-factory.yils.blog/en/) — Funktionen, Download und Release-Verlauf.",
          "[Download-Seite](https://short-video-factory.yils.blog/en/download.html) — Plattformen, Dateien und Release Notes.",
          "[GitHub](https://github.com/YILS-LIN/short-video-factory) — README und Lizenz.",
          "[Releases](https://github.com/YILS-LIN/short-video-factory/releases) — Versionen 1.4.0 bis 1.5.0.",
          "[edge-tts](https://github.com/rany2/edge-tts) — README der genannten Sprachbibliothek."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Lokale LLMs für Bild und Video im Vergleich](/de/power-local-llm/local-llm-images-video-compared) — Video- und Bild-Tools nebeneinander.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — mehr lokale KI-Tools."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/short-video-factory-review-hero-es.webp",
    "title": "AI Short Video Factory reseña: vídeos en serie de clips",
    "seoTitle": "AI Short Video Factory reseña: vídeos en serie de clips",
    "intro": "AI Short Video Factory es una aplicación de escritorio de código abierto que convierte un prompt y tus propios clips en vídeos cortos con guion escrito por IA, voz en off y subtítulos. Funciona en Windows, macOS y Linux y es gratis bajo AGPL-3.0. Esta reseña cubre los servicios de IA que usa, la privacidad y los límites.",
    "metaDescription": "Reseña de AI Short Video Factory: app de escritorio gratis AGPL-3.0 que genera vídeos cortos en serie con tus clips y guiones de Ollama o LM Studio.",
    "twitterDescription": "AI Short Video Factory: vídeos cortos en serie con tus propios clips, con modelo de guion local o en la nube.",
    "audience": "Creadores que quieren producir vídeos cortos por lotes con sus propios clips y saber qué se ejecuta en su equipo y qué llama a servicios de IA externos.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "short video factory review",
    "targetKeywords": [
      "reseña short video factory",
      "generador de vídeos cortos ia código abierto",
      "creador de vídeos cortos ollama",
      "edición de vídeo por lotes con ia",
      "edge tts voz en off vídeo"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AI Short Video Factory puede producir vídeos cortos en serie con tus propios clips: en el modo por lotes pide a tu modelo de lenguaje un guion nuevo tras cada vídeo, según la guía de usuario.** Ese modelo puede ejecutarse en local con Ollama o LM Studio. La app es gratis bajo AGPL-3.0 para Windows, macOS y Linux; la voz usa EdgeTTS, un servicio en línea.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Por qué merece la pena probar AI Short Video Factory?",
        "answer": "Por el renderizado por lotes con tu material: la app escribe el siguiente guion y genera el siguiente vídeo hasta que la detengas. Según el proyecto, el vídeo se procesa en local y los guiones pueden salir de Ollama o LM Studio; los ajustes en la nube y EdgeTTS son servicios externos.",
        "bullets": [
          "AGPL-3.0, sin plan de pago listado; instaladores para Windows, macOS y Linux.",
          "Modelos de guion: más de 30 proveedores preestablecidos, además de Ollama y LM Studio.",
          "Última versión leída: 1.5.0, publicada el 12 de diciembre de 2026."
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
        "label": "Obtener AI Short Video Factory",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-short-video-factory"
      },
      {
        "label": "Cómo configurar AI Short Video Factory",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Servicios de IA",
        "anchor": "ai-and-limits"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores comunes",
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
            "text": "AI Short Video Factory es una app de escritorio gratuita y de código abierto que convierte un prompt y clips de vídeo en vídeos cortos con guion, voz en off y subtítulos."
          },
          {
            "type": "plain-terms",
            "text": "Describes el vídeo, añades carpetas de clips y eliges un LLM y una voz. La app escribe el guion, lo locuta, recorta los clips para que encajen y quema los subtítulos, y puede repetirlo por lotes."
          }
        ],
        "items": [
          "Licencia: AGPL-3.0; el sitio web y el README no listan ningún plan de pago, solo enlaces de donación.",
          "El guion usa un LLM con el formato de API compatible con OpenAI, con más de 30 proveedores preestablecidos y ajustes de Ollama y LM Studio para modelos locales.",
          "La voz en off usa EdgeTTS; las bibliotecas edge-tts citadas son clientes de un servicio en línea de Microsoft, según su README.",
          "Según el sitio web, el procesamiento de vídeo es local.",
          "Versión consultada: 1.5.0, publicada el 12 de diciembre de 2026; último commit el 29 de diciembre de 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado AI Short Video Factory de forma práctica. Esta reseña se basa en la documentación, el repositorio y las versiones publicadas del proyecto."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir AI Short Video Factory",
        "content": [
          "**Descarga el instalador para Windows, macOS o Linux desde el sitio del proyecto o desde GitHub Releases.** La versión 1.5.0 incluye un instalador de Windows, una imagen de disco universal de macOS y un AppImage de Linux."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[short-video-factory.yils.blog](https://short-video-factory.yils.blog/en/)"
          },
          {
            "Elemento": "Descarga de escritorio",
            "Enlace": "[Descarga de escritorio](https://short-video-factory.yils.blog/en/download.html)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[Versiones](https://github.com/YILS-LIN/short-video-factory/releases)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Código fuente](https://github.com/YILS-LIN/short-video-factory)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación](https://short-video-factory.yils.blog/en/manual/)"
          }
        ],
        "note": "El sitio web admite Windows 7 a 11 (x64), macOS en Intel y Apple Silicon y Linux x64. Para usuarios de China continental enlaza además descargas desde almacenamiento en la nube."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "AI Short Video Factory"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "AI Short Video Factory": "1.5.0"
          },
          {
            "Atributo": "Publicada",
            "AI Short Video Factory": "12 de diciembre de 2026"
          },
          {
            "Atributo": "Última actualización",
            "AI Short Video Factory": "Último commit 29 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "AI Short Video Factory": "AGPL-3.0"
          },
          {
            "Atributo": "Plataforma",
            "AI Short Video Factory": "Windows, macOS, Linux"
          },
          {
            "Atributo": "Precio",
            "AI Short Video Factory": "Gratis (se aceptan donaciones)"
          },
          {
            "Atributo": "Autor",
            "AI Short Video Factory": "YILS-LIN (desarrollador individual)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-short-video-factory",
        "title": "Qué hace AI Short Video Factory",
        "content": [
          "**La app reúne guion, voz en off, edición de clips y subtítulos en un solo flujo.** El README cita guiones a partir de prompts, síntesis de voz, edición automática de tus clips y efectos de subtítulos.",
          "Las tareas por lotes renderizan vídeos de forma continua a partir de ajustes guardados. La versión 1.4.1 añadió tres modos de material (segmentos estándar, segmentos de hasta 30 segundos y clips completos) y la unión de clips por nombre de archivo.",
          "La versión 1.5.0 añadió un editor de portadas con capas de texto y una pantalla de proveedores que guarda varias configuraciones de IA."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar AI Short Video Factory",
        "content": [
          "**El orden sigue la guía de usuario del proyecto.**"
        ],
        "numberedItems": [
          "Instala el archivo de tu sistema desde [GitHub Releases](https://github.com/YILS-LIN/short-video-factory/releases).",
          "En el panel del LLM pulsa configurar, elige el ajuste de Ollama o LM Studio o escribe URL de la API, clave y nombre del modelo; prueba y guarda.",
          "Describe el tema y el público, genera el guion y edítalo.",
          "Selecciona una carpeta con tus clips .mp4.",
          "Elige idioma, voz y velocidad y escucha una muestra.",
          "Define resolución (por defecto 1080×1920), nombre y carpeta de salida y pulsa iniciar renderizado."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Windows:** 7, 8, 10 u 11 (x64); el instalador ocupa 106,8 MB.",
          "**macOS:** Intel o Apple Silicon; la imagen de disco universal ocupa 267,4 MB.",
          "**Linux:** x64; el AppImage ocupa 147,9 MB.",
          "**Guiones en local:** Ollama o LM Studio ejecutan el modelo, cuya memoria se suma a la de la app."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "Servicios de IA: modelos de guion en la nube y locales",
        "content": [
          "**La app no tiene modelo propio: conectas un LLM para el guion y usas EdgeTTS para la voz.** La versión 1.5.0 añadió más de 30 proveedores preestablecidos; se citan DeepSeek, Qwen, Doubao, GLM, Kimi, OpenAI y Gemini.",
          "También añadió ajustes para Ollama y LM Studio, así que los guiones pueden generarse con modelos alojados en local."
        ],
        "columns": [
          "Parte",
          "Qué dice el proyecto"
        ],
        "rows": [
          {
            "Parte": "LLM del guion",
            "Qué dice el proyecto": "Formato de API compatible con OpenAI; más de 30 proveedores; endpoints propios"
          },
          {
            "Parte": "Modelos locales",
            "Qué dice el proyecto": "Ajustes de Ollama y LM Studio (versión 1.5.0)"
          },
          {
            "Parte": "Voz en off",
            "Qué dice el proyecto": "EdgeTTS; el README cita las bibliotecas edge-tts"
          },
          {
            "Parte": "Procesamiento de vídeo",
            "Qué dice el proyecto": "Local, según el sitio web; se menciona el renderizado con GPU"
          },
          {
            "Parte": "Proxy de red",
            "Qué dice el proyecto": "Cubre peticiones de IA, síntesis de voz, búsqueda de actualizaciones y anuncios"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Una serie de vídeos.** Activa el renderizado automático por lotes; la app numera los archivos y sigue hasta que la detengas.",
          "**Tu propio guion.** Si el campo de guion ya tiene texto, la app lo usa sin llamar al modelo.",
          "**Orden fijo.** La versión 1.4.1 une los clips por orden de nombre, por ejemplo con los prefijos 01- y 02-."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Formato incorrecto.** La guía pide archivos .mp4 con la extensión en minúsculas.",
          "**Relaciones de aspecto mezcladas.** Según la guía pueden aparecer barras negras o recortes.",
          "**Falla la voz.** EdgeTTS necesita conexión; un [informe de usuario](https://github.com/YILS-LIN/short-video-factory/issues/80) muestra este error y el desarrollador pidió actualizar a la última versión."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Lo que permanece en tu equipo depende del modelo de guion y del servicio de voz que elijas, y no encontramos política de privacidad en la web ni en el repositorio.**"
        ],
        "items": [
          "El sitio web dice que el procesamiento de vídeo es local y que los servicios de IA configurados reciben las peticiones que necesitan sus funciones.",
          "Con un proveedor en la nube, tus prompts van a ese proveedor; con el ajuste de Ollama o LM Studio van al servidor local que ejecutes.",
          "Las bibliotecas edge-tts citadas en el README son clientes del servicio de voz en línea de Microsoft Edge, según su README, así que el texto de la voz en off puede salir de tu equipo.",
          "Los ajustes de proxy citan búsqueda de actualizaciones y anuncios, por lo que la app también usa la red para eso.",
          "Shengsuan Yun figura como patrocinador y como proveedor preestablecido; el README lo describe como plataforma de API de modelos.",
          "El desarrollador figura como YILS-LIN sin dirección de empresa, así que no se muestra país de sede."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AI Short Video Factory frente a alternativas",
        "content": [
          "Estas herramientas de vídeo también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela cuando",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "AI Short Video Factory",
            "Elígela cuando": "Quieres una app de escritorio gratis que cree vídeos cortos con guion a partir de tus clips",
            "Precio": "Gratis; AGPL-3.0"
          },
          {
            "Herramienta": "[OpenShorts](/es/power-local-llm/openshorts-review)",
            "Elígela cuando": "Quieres cortar vídeos largos en clips verticales con subtítulos, autoalojado o como servicio",
            "Precio": "Gratis autoalojado; nube de pago"
          },
          {
            "Herramienta": "[pyVideoTrans](/es/power-local-llm/pyvideotrans-review)",
            "Elígela cuando": "Quieres traducir y doblar vídeos a varios idiomas",
            "Precio": "Gratis; GPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿AI Short Video Factory es gratis?",
            "a": "El sitio web y el README no listan ningún plan de pago. El código es AGPL-3.0 y el proyecto acepta donaciones."
          },
          {
            "q": "¿Puede usar modelos de IA locales?",
            "a": "Sí, para el guion: la versión 1.5.0 añadió ajustes de Ollama y LM Studio para modelos locales. La voz usa EdgeTTS."
          },
          {
            "q": "¿Qué plataformas admite?",
            "a": "Windows 7 a 11 (x64), macOS en Intel y Apple Silicon y Linux x64, según la página de descarga."
          },
          {
            "q": "¿Sube mis vídeos?",
            "a": "El sitio web dice que el procesamiento de vídeo es local. Los prompts del guion y el texto de voz van a los servicios que configures; no se encontró política de privacidad."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "AI Short Video Factory encaja con creadores que quieren una herramienta de escritorio gratuita para producir por lotes vídeos cortos con sus propios clips, con modelo de guion local o en la nube a elegir.",
          "Antes de depender de ella, ten en cuenta que no encontramos política de privacidad ni términos, que la voz usa un servicio en línea y que no se indica empresa ni país."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio del proyecto](https://short-video-factory.yils.blog/en/) — funciones, descarga e historial de versiones.",
          "[Página de descarga](https://short-video-factory.yils.blog/en/download.html) — plataformas, archivos y notas de versión.",
          "[GitHub](https://github.com/YILS-LIN/short-video-factory) — README y licencia.",
          "[Versiones](https://github.com/YILS-LIN/short-video-factory/releases) — de la 1.4.0 a la 1.5.0.",
          "[edge-tts](https://github.com/rany2/edge-tts) — README de la biblioteca de voz citada."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Imagen y vídeo con LLM locales: comparativa](/es/power-local-llm/local-llm-images-video-compared) — herramientas de vídeo e imagen lado a lado.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/short-video-factory-review-hero-fr.webp",
    "title": "Avis AI Short Video Factory : vidéos en série de vos clips",
    "seoTitle": "Avis AI Short Video Factory : vidéos en série de vos clips",
    "intro": "AI Short Video Factory est une application de bureau open source qui transforme un prompt et vos propres clips en vidéos courtes avec script écrit par IA, voix off et sous-titres. Elle fonctionne sous Windows, macOS et Linux et est gratuite sous AGPL-3.0. Cet avis couvre les services d’IA utilisés, la confidentialité et les limites.",
    "metaDescription": "Avis AI Short Video Factory : appli gratuite AGPL-3.0 qui génère des vidéos courtes en série depuis vos clips, scripts via Ollama ou LM Studio.",
    "twitterDescription": "AI Short Video Factory : des vidéos courtes en série depuis vos clips, avec un modèle de script local ou cloud.",
    "audience": "Créateurs qui veulent produire des vidéos courtes par lots à partir de leurs propres clips et savoir ce qui tourne sur leur machine et ce qui appelle des services d’IA externes.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "short video factory review",
    "targetKeywords": [
      "test short video factory",
      "générateur de vidéos courtes ia open source",
      "créateur de vidéos courtes ollama",
      "montage vidéo par lots ia bureau",
      "edge tts voix off vidéo"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AI Short Video Factory peut enchaîner des vidéos courtes à partir de vos propres clips : en mode par lots, l’appli demande à votre modèle de langage un nouveau script après chaque vidéo, selon le guide.** Ce modèle peut tourner en local avec Ollama ou LM Studio. L’appli est gratuite sous AGPL-3.0 pour Windows, macOS et Linux ; la voix passe par EdgeTTS, un service en ligne.",
    "quickAnswerTop": {
      "fr": {
        "question": "Pourquoi essayer AI Short Video Factory ?",
        "answer": "Pour le rendu par lots avec vos images : l’appli écrit le script suivant et rend la vidéo suivante jusqu’à l’arrêt. Selon le projet, le traitement vidéo est local et les scripts peuvent venir d’Ollama ou de LM Studio ; les préréglages cloud et EdgeTTS sont des services externes.",
        "bullets": [
          "AGPL-3.0, aucune formule payante listée ; installateurs pour Windows, macOS et Linux.",
          "Modèles de script : plus de 30 fournisseurs préréglés, plus Ollama et LM Studio.",
          "Dernière version lue : 1.5.0, publiée le 12 décembre 2026."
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
        "label": "Obtenir AI Short Video Factory",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait l’appli",
        "anchor": "what-is-short-video-factory"
      },
      {
        "label": "Installer et configurer AI Short Video Factory",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Services d’IA",
        "anchor": "ai-and-limits"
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
            "text": "AI Short Video Factory est une appli de bureau gratuite et open source qui transforme un prompt et des clips vidéo en vidéos courtes avec script, voix off et sous-titres."
          },
          {
            "type": "plain-terms",
            "text": "Vous décrivez la vidéo, ajoutez des dossiers de clips et choisissez un LLM et une voix. L’appli écrit le script, le lit à voix haute, découpe les clips en conséquence et incruste les sous-titres, et peut le refaire par lots."
          }
        ],
        "items": [
          "Licence : AGPL-3.0 ; le site et le README ne listent aucune formule payante, seulement des liens de don.",
          "Le script utilise un LLM via le format d’API compatible OpenAI, avec plus de 30 fournisseurs préréglés et des préréglages Ollama et LM Studio pour les modèles locaux.",
          "La voix off utilise EdgeTTS ; les bibliothèques edge-tts citées sont des clients d’un service en ligne de Microsoft, selon leur README.",
          "Selon le site, le traitement vidéo est local.",
          "Version consultée : 1.5.0, publiée le 12 décembre 2026 ; dernier commit le 29 décembre 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas essayé AI Short Video Factory en pratique. Cet avis repose sur la documentation, le dépôt et les versions publiées par le projet."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir AI Short Video Factory",
        "content": [
          "**Téléchargez l’installateur pour Windows, macOS ou Linux sur le site du projet ou sur GitHub Releases.** La version 1.5.0 propose un installateur Windows, une image disque macOS universelle et un AppImage Linux."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[short-video-factory.yils.blog](https://short-video-factory.yils.blog/en/)"
          },
          {
            "Élément": "Téléchargement de bureau",
            "Lien": "[Téléchargement de bureau](https://short-video-factory.yils.blog/en/download.html)"
          },
          {
            "Élément": "Versions",
            "Lien": "[Versions](https://github.com/YILS-LIN/short-video-factory/releases)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Code source](https://github.com/YILS-LIN/short-video-factory)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation](https://short-video-factory.yils.blog/en/manual/)"
          }
        ],
        "note": "Le site indique Windows 7 à 11 (x64), macOS sur Intel et Apple Silicon et Linux x64. Pour les utilisateurs de Chine continentale, il renvoie aussi vers des téléchargements sur stockage cloud."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "AI Short Video Factory"
        ],
        "rows": [
          {
            "Critère": "Version",
            "AI Short Video Factory": "1.5.0"
          },
          {
            "Critère": "Publiée le",
            "AI Short Video Factory": "12 décembre 2026"
          },
          {
            "Critère": "Dernière mise à jour",
            "AI Short Video Factory": "Dernier commit 29 décembre 2026"
          },
          {
            "Critère": "Licence",
            "AI Short Video Factory": "AGPL-3.0"
          },
          {
            "Critère": "Plateforme",
            "AI Short Video Factory": "Windows, macOS, Linux"
          },
          {
            "Critère": "Prix",
            "AI Short Video Factory": "Gratuit (dons acceptés)"
          },
          {
            "Critère": "Auteur",
            "AI Short Video Factory": "YILS-LIN (développeur individuel)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-short-video-factory",
        "title": "Ce que fait AI Short Video Factory",
        "content": [
          "**L’appli réunit script, voix off, montage des clips et sous-titres dans un seul flux.** Le README cite la génération de scripts depuis des prompts, la synthèse vocale, le montage automatique de vos clips et des effets de sous-titres.",
          "Les tâches par lots rendent des vidéos en continu à partir de préréglages. La version 1.4.1 a ajouté trois modes de séquences (segments standard, segments jusqu’à 30 secondes et clips entiers) et l’assemblage des clips par nom de fichier.",
          "La version 1.5.0 a ajouté un éditeur de couverture avec calques de texte et un écran de fournisseurs qui enregistre plusieurs configurations d’IA."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer et configurer AI Short Video Factory",
        "content": [
          "**L’ordre suit le guide utilisateur du projet.**"
        ],
        "numberedItems": [
          "Installez le fichier de votre système depuis [GitHub Releases](https://github.com/YILS-LIN/short-video-factory/releases).",
          "Dans le panneau LLM, ouvrez la configuration, choisissez le préréglage Ollama ou LM Studio ou saisissez URL d’API, clé et nom du modèle, puis testez et enregistrez.",
          "Décrivez le sujet et le public, générez le script et corrigez-le.",
          "Sélectionnez un dossier contenant vos clips .mp4.",
          "Choisissez langue, voix et débit, puis écoutez un aperçu.",
          "Réglez la résolution (1080×1920 par défaut), le nom et le dossier de sortie, puis lancez le rendu."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "items": [
          "**Windows :** 7, 8, 10 ou 11 (x64) ; installateur de 106,8 Mo.",
          "**macOS :** Intel ou Apple Silicon ; image disque universelle de 267,4 Mo.",
          "**Linux :** x64 ; AppImage de 147,9 Mo.",
          "**Scripts en local :** Ollama ou LM Studio exécute le modèle, dont la mémoire s’ajoute à celle de l’appli."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "Services d’IA : modèles de script cloud et locaux",
        "content": [
          "**L’appli n’a pas de modèle propre : vous branchez un LLM pour le script et utilisez EdgeTTS pour la voix.** La version 1.5.0 a ajouté plus de 30 fournisseurs préréglés ; DeepSeek, Qwen, Doubao, GLM, Kimi, OpenAI et Gemini sont cités.",
          "Elle a aussi ajouté des préréglages Ollama et LM Studio, pour générer les scripts avec des modèles hébergés en local."
        ],
        "columns": [
          "Élément",
          "Selon le projet"
        ],
        "rows": [
          {
            "Élément": "LLM du script",
            "Selon le projet": "Format d’API compatible OpenAI ; plus de 30 fournisseurs ; points d’accès personnalisés"
          },
          {
            "Élément": "Modèles locaux",
            "Selon le projet": "Préréglages Ollama et LM Studio (version 1.5.0)"
          },
          {
            "Élément": "Voix off",
            "Selon le projet": "EdgeTTS ; le README cite les bibliothèques edge-tts"
          },
          {
            "Élément": "Traitement vidéo",
            "Selon le projet": "Local selon le site ; le rendu GPU est mentionné"
          },
          {
            "Élément": "Proxy réseau",
            "Selon le projet": "Couvre les requêtes d’IA, la synthèse vocale, la recherche de mises à jour et les annonces"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Une série de vidéos.** Activez le rendu automatique par lots ; l’appli numérote les fichiers et continue jusqu’à l’arrêt.",
          "**Votre propre script.** Si le champ contient déjà un texte, l’appli l’utilise sans appeler le modèle.",
          "**Ordre fixe.** La version 1.4.1 assemble les clips dans l’ordre des noms de fichiers, par exemple avec les préfixes 01- et 02-."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Mauvais format.** Le guide demande des fichiers .mp4 avec une extension en minuscules.",
          "**Formats d’image mélangés.** Selon le guide, cela peut créer des bandes noires ou un recadrage.",
          "**La synthèse vocale échoue.** EdgeTTS a besoin du réseau ; un [signalement d’utilisateur](https://github.com/YILS-LIN/short-video-factory/issues/80) montre cette erreur et le développeur a demandé de passer à la dernière version."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Ce qui reste sur votre machine dépend du modèle de script et du service vocal choisis, et nous n’avons trouvé aucune politique de confidentialité sur le site ou dans le dépôt.**"
        ],
        "items": [
          "Le site dit que le traitement vidéo est local et que les services d’IA configurés reçoivent les requêtes nécessaires à leurs fonctions.",
          "Avec un fournisseur cloud, vos prompts vont à ce fournisseur ; avec le préréglage Ollama ou LM Studio, ils vont au serveur local que vous faites tourner.",
          "Les bibliothèques edge-tts citées dans le README sont des clients du service vocal en ligne de Microsoft Edge, selon leur README ; le texte de la voix off peut donc quitter votre machine.",
          "Les réglages de proxy citent la recherche de mises à jour et les annonces : l’appli utilise donc aussi le réseau pour cela.",
          "Shengsuan Yun est cité comme sponsor et intégré comme fournisseur préréglé ; le README le décrit comme une plateforme d’API de modèles.",
          "Le développeur est indiqué comme YILS-LIN sans adresse d’entreprise ; aucun pays de siège n’est donc affiché."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AI Short Video Factory face aux alternatives",
        "content": [
          "Ces outils vidéo figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "AI Short Video Factory",
            "À choisir si": "Vous voulez une appli de bureau gratuite qui crée des vidéos courtes scénarisées depuis vos clips",
            "Prix": "Gratuit ; AGPL-3.0"
          },
          {
            "Outil": "[OpenShorts](/fr/power-local-llm/openshorts-review)",
            "À choisir si": "Vous voulez découper de longues vidéos en clips verticaux sous-titrés, auto-hébergés ou en service",
            "Prix": "Gratuit en auto-hébergement ; cloud payant"
          },
          {
            "Outil": "[pyVideoTrans](/fr/power-local-llm/pyvideotrans-review)",
            "À choisir si": "Vous voulez traduire et doubler des vidéos en plusieurs langues",
            "Prix": "Gratuit ; GPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "AI Short Video Factory est-il gratuit ?",
            "a": "Le site et le README ne listent aucune formule payante. Le code est sous AGPL-3.0 et le projet accepte les dons."
          },
          {
            "q": "Peut-il utiliser des modèles d’IA locaux ?",
            "a": "Oui, pour le script : la version 1.5.0 a ajouté les préréglages Ollama et LM Studio pour des modèles locaux. La voix utilise EdgeTTS."
          },
          {
            "q": "Quelles plateformes prend-il en charge ?",
            "a": "Windows 7 à 11 (x64), macOS sur Intel et Apple Silicon et Linux x64, selon la page de téléchargement."
          },
          {
            "q": "Envoie-t-il mes vidéos en ligne ?",
            "a": "Le site dit que le traitement vidéo est local. Les prompts du script et le texte de la voix vont aux services que vous configurez ; aucune politique de confidentialité n’a été trouvée."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "AI Short Video Factory convient aux créateurs qui veulent un outil de bureau gratuit pour produire par lots des vidéos courtes à partir de leurs clips, avec un modèle de script local ou cloud au choix.",
          "À vérifier avant de vous y fier : nous n’avons trouvé ni page de confidentialité ni conditions, la voix passe par un service en ligne et aucune société ni pays n’est indiqué."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site du projet](https://short-video-factory.yils.blog/en/) — fonctionnalités, téléchargement et historique des versions.",
          "[Page de téléchargement](https://short-video-factory.yils.blog/en/download.html) — plateformes, fichiers et notes de version.",
          "[GitHub](https://github.com/YILS-LIN/short-video-factory) — README et licence.",
          "[Versions](https://github.com/YILS-LIN/short-video-factory/releases) — 1.4.0 à 1.5.0.",
          "[edge-tts](https://github.com/rany2/edge-tts) — README de la bibliothèque vocale citée."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Images et vidéo avec des LLM locaux : comparatif](/fr/power-local-llm/local-llm-images-video-compared) — outils vidéo et image côte à côte.",
          "[Annuaire des applications d’IA locale](/fr/directory) — plus d’outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/short-video-factory-review-hero-ja.webp",
    "title": "AI Short Video Factoryレビュー：一括生成",
    "seoTitle": "AI Short Video Factoryレビュー：一括生成",
    "intro": "AI Short Video Factoryは、プロンプトと手持ちの動画クリップから、AIが書いた台本・ナレーション・字幕付きのショート動画を作るオープンソースのデスクトップアプリです。Windows、macOS、Linuxで動き、AGPL-3.0で無料です。このレビューでは、利用するAIサービス、プライバシー、制約を確認します。",
    "metaDescription": "AI Short Video Factoryレビュー：手持ちのクリップからショート動画を連続レンダリングする無料のAGPL-3.0アプリ。台本はOllamaやLM Studioでも生成できます。",
    "twitterDescription": "AI Short Video Factory：手持ちのクリップからショート動画を連続生成。台本モデルはローカルでもクラウドでも。",
    "audience": "手持ちのクリップからショート動画をまとめて作りたい人で、どこまでが自分のPC内で動き、どこから外部のAIサービスを呼ぶのかを知りたい人。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "short video factory review",
    "targetKeywords": [
      "short video factory レビュー",
      "AI ショート動画 自動生成 オープンソース",
      "ショート動画 作成 Ollama",
      "動画 一括編集 AI デスクトップ",
      "edge tts ナレーション 動画"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AI Short Video Factoryは手持ちのクリップからショート動画を連続して作れます。ユーザーガイドによると、バッチ処理では動画1本ごとに言語モデルへ次の台本を依頼します。** モデルはOllamaやLM Studioでローカル実行できます。AGPL-3.0で無料、Windows・macOS・Linuxに対応し、音声はオンラインサービスのEdgeTTSを使います。",
    "quickAnswerTop": {
      "ja": {
        "question": "AI Short Video Factoryを試す理由は？",
        "answer": "自分の素材からのバッチ生成です。停止するまで次の台本を作り、次の動画を書き出します。開発元によると動画処理はローカルで、台本はOllamaやLM Studioでも作れます。クラウドのプリセットとEdgeTTSは外部サービスです。",
        "bullets": [
          "AGPL-3.0で、有料プランの記載なし。Windows、macOS、Linux用インストーラーあり。",
          "台本モデル：30以上の事業者プリセットに加え、OllamaとLM Studio。",
          "確認した最新リリース：2026年12月12日公開の1.5.0。"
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
        "label": "AI Short Video Factoryの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-short-video-factory"
      },
      {
        "label": "AI Short Video Factoryのセットアップ手順",
        "anchor": "setup"
      },
      {
        "label": "ハードウェア要件",
        "anchor": "hardware-requirements"
      },
      {
        "label": "AIサービス",
        "anchor": "ai-and-limits"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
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
            "text": "AI Short Video Factoryは、プロンプトと動画クリップから台本・ナレーション・字幕付きのショート動画を作る、無料のオープンソースのデスクトップアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "動画の内容を書き、クリップのフォルダを追加し、LLMと音声を選びます。アプリが台本を書いて読み上げ、クリップを合わせて切り出し、字幕を焼き込みます。これを一括で繰り返すこともできます。"
          }
        ],
        "items": [
          "ライセンスはAGPL-3.0。WebサイトとREADMEに有料プランの記載はなく、寄付のリンクのみです。",
          "台本はOpenAI互換のAPI形式でLLMを呼び出して生成します。30以上の事業者プリセットと、ローカルモデル用のOllama・LM Studioプリセットがあります。",
          "ナレーションにはEdgeTTSを使います。READMEで挙げられているedge-ttsライブラリは、そのREADMEによるとMicrosoftのオンラインサービスのクライアントです。",
          "Webサイトによると動画処理はローカルで行われます。",
          "確認したリリース：1.5.0（2026年12月12日公開）。最終コミットは2026年12月29日。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはAI Short Video Factoryを実機で検証していません。本レビューは公式ドキュメント、リポジトリ、リリース情報に基づいています。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "AI Short Video Factoryを入手する",
        "content": [
          "**Windows、macOS、Linux用のインストーラーは、プロジェクトのWebサイトまたはGitHub Releasesからダウンロードできます。** リリース1.5.0には、Windowsのセットアップファイル、macOSのユニバーサルディスクイメージ、LinuxのAppImageがあります。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[short-video-factory.yils.blog](https://short-video-factory.yils.blog/en/)"
          },
          {
            "項目": "デスクトップ版",
            "リンク": "[デスクトップ版](https://short-video-factory.yils.blog/en/download.html)"
          },
          {
            "項目": "リリース",
            "リンク": "[リリース](https://github.com/YILS-LIN/short-video-factory/releases)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[ソースコード](https://github.com/YILS-LIN/short-video-factory)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[ドキュメント](https://short-video-factory.yils.blog/en/manual/)"
          }
        ],
        "note": "Webサイトの対応環境は、Windows 7〜11（x64）、Intel・Apple SiliconのmacOS、Linux x64です。中国本土向けにクラウドストレージのダウンロードリンクも掲載されています。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "AI Short Video Factory"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "AI Short Video Factory": "1.5.0"
          },
          {
            "項目": "公開日",
            "AI Short Video Factory": "2026年12月12日"
          },
          {
            "項目": "最終更新",
            "AI Short Video Factory": "最終コミット 2026年12月29日"
          },
          {
            "項目": "ライセンス",
            "AI Short Video Factory": "AGPL-3.0"
          },
          {
            "項目": "プラットフォーム",
            "AI Short Video Factory": "Windows、macOS、Linux"
          },
          {
            "項目": "価格",
            "AI Short Video Factory": "無料（寄付可）"
          },
          {
            "項目": "作者",
            "AI Short Video Factory": "YILS-LIN（個人開発者）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-short-video-factory",
        "title": "AI Short Video Factoryでできること",
        "content": [
          "**このアプリは、台本作成、ナレーション、クリップ編集、字幕を一つの流れにまとめています。** READMEには、プロンプトからの台本生成、音声合成、クリップの自動編集、字幕エフェクトが挙げられています。",
          "バッチタスクでは、プリセットを使って動画を連続でレンダリングできます。リリース1.4.1では素材モードが3種類（標準セグメント、最長30秒のセグメント、クリップ全体）と、ファイル名順のクリップ連結が加わりました。",
          "リリース1.5.0では、テキストレイヤー付きのカバーエディターと、複数のAI設定を保存できる事業者設定画面が加わりました。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "AI Short Video Factoryのセットアップ手順",
        "content": [
          "**手順はプロジェクトのユーザーガイドに沿っています。**"
        ],
        "numberedItems": [
          "[GitHub Releases](https://github.com/YILS-LIN/short-video-factory/releases)から自分のOS用ファイルをインストールします。",
          "LLMパネルの設定を開き、OllamaかLM Studioのプリセットを選ぶか、API URL・キー・モデル名を入力して、テスト後に保存します。",
          "テーマと視聴者を書いたプロンプトを入力し、台本を生成して手直しします。",
          ".mp4クリップを入れたフォルダーを選びます。",
          "言語・音声・話速を選び、試聴します。",
          "解像度（初期値1080×1920）、ファイル名、出力先を設定して書き出しを開始します。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "ハードウェア要件",
        "items": [
          "**Windows：** 7・8・10・11（x64）。インストーラーは106.8 MB。",
          "**macOS：** IntelまたはApple Silicon。ユニバーサルDMGは267.4 MB。",
          "**Linux：** x64。AppImageは147.9 MB。",
          "**ローカル台本：** モデルはOllamaやLM Studioが実行するため、そのメモリがアプリ分に加わります。"
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AIサービス：クラウドとローカルの台本モデル",
        "content": [
          "**アプリ自体にはモデルがなく、台本用のLLMを接続し、音声にはEdgeTTSを使います。** リリース1.5.0で30以上の事業者プリセットが加わり、DeepSeek、Qwen、Doubao、GLM、Kimi、OpenAI、Geminiが挙げられています。",
          "OllamaとLM Studioのプリセットも追加され、ローカルで動かすモデルで台本を生成できます。"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明"
        ],
        "rows": [
          {
            "項目": "台本用LLM",
            "プロジェクトの説明": "OpenAI互換のAPI形式、30以上の事業者プリセット、カスタムエンドポイント"
          },
          {
            "項目": "ローカルモデル",
            "プロジェクトの説明": "OllamaとLM Studioのプリセット（リリース1.5.0）"
          },
          {
            "項目": "ナレーション",
            "プロジェクトの説明": "EdgeTTS。READMEでedge-ttsライブラリを紹介"
          },
          {
            "項目": "動画処理",
            "プロジェクトの説明": "Webサイトによるとローカルで実行。GPUレンダリングにも言及"
          },
          {
            "項目": "ネットワークプロキシ",
            "プロジェクトの説明": "AIリクエスト、音声合成、更新確認、お知らせが対象"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**動画のシリーズ制作。** 自動バッチレンダリングを有効にすると、連番を付けながら停止するまで続きます。",
          "**自作の台本。** 台本欄に文章があれば、モデルを呼ばずにそれを使います。",
          "**順番の固定。** 1.4.1ではファイル名順に結合できます（例：01-、02-の接頭辞）。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**形式違い。** ユーザーガイドは拡張子が小文字の.mp4を指定しています。",
          "**縦横比の混在。** ガイドによると黒帯やトリミングが出ることがあります。",
          "**音声合成の失敗。** EdgeTTSにはネット接続が必要です。[ユーザー報告](https://github.com/YILS-LIN/short-video-factory/issues/80)があり、開発者は最新版への更新を案内しました。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**何が手元に残るかは選ぶ台本モデルと音声サービス次第で、公式サイトとリポジトリにプライバシーポリシーは見つかりませんでした。**"
        ],
        "items": [
          "Webサイトによると、動画処理はローカルで行われ、設定したAIサービスにはその機能に必要なリクエストが送られます。",
          "クラウド事業者のプリセットでは、プロンプトがその事業者に送られます。OllamaまたはLM Studioのプリセットでは、自分で動かすローカルサーバーに送られます。",
          "READMEで挙げられているedge-ttsライブラリは、そのREADMEによるとMicrosoft Edgeのオンライン音声合成サービスのクライアントです。そのためナレーション用のテキストがPCの外に出る可能性があります。",
          "プロキシ設定には更新確認とお知らせも含まれており、アプリはこれらのためにもネットワークに接続します。",
          "Shengsuan Yun（胜算云）はスポンサーとして挙げられ、事業者プリセットにも組み込まれています。READMEはモデルAPIのプラットフォームと説明しています。",
          "開発者はYILS-LINと表記され、会社の住所はないため、本社所在国は表示していません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AI Short Video Factoryと他のツールの比較",
        "content": [
          "ディレクトリには次の動画ツールもあります。"
        ],
        "columns": [
          "ツール",
          "こんなときに",
          "価格"
        ],
        "rows": [
          {
            "ツール": "AI Short Video Factory",
            "こんなときに": "自分のクリップから台本付きのショート動画を作る無料のデスクトップアプリがほしいとき",
            "価格": "無料、AGPL-3.0"
          },
          {
            "ツール": "[OpenShorts](/ja/power-local-llm/openshorts-review)",
            "こんなときに": "長い動画を字幕付きの縦型クリップに切り出したい（セルフホストまたはホスト版）とき",
            "価格": "セルフホストは無料、クラウドは有料"
          },
          {
            "ツール": "[pyVideoTrans](/ja/power-local-llm/pyvideotrans-review)",
            "こんなときに": "動画を複数言語に翻訳して吹き替えたいとき",
            "価格": "無料、GPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "AI Short Video Factoryは無料ですか？",
            "a": "WebサイトとREADMEに有料プランの記載はありません。コードはAGPL-3.0で、プロジェクトは寄付を受け付けています。"
          },
          {
            "q": "ローカルのAIモデルを使えますか？",
            "a": "台本については可能です。1.5.0でローカルモデル向けのOllamaとLM Studioのプリセットが追加されました。音声はEdgeTTSです。"
          },
          {
            "q": "対応プラットフォームは？",
            "a": "ダウンロードページによると、Windows 7〜11（x64）、Intel・Apple SiliconのmacOS、Linux x64です。"
          },
          {
            "q": "動画はアップロードされますか？",
            "a": "Webサイトによると動画処理はローカルで行われます。台本のプロンプトとナレーションのテキストは設定したサービスに送られます。プライバシーポリシーは見つかりませんでした。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "AI Short Video Factoryは、手持ちのクリップからショート動画をまとめて作る無料のデスクトップツールがほしく、ローカルかクラウドの台本モデルを選びたい人に向いています。",
          "利用前の確認点：プライバシーポリシーや利用規約のページは見つからず、音声はオンラインサービスで、会社名や国の記載もありません。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[プロジェクトのWebサイト](https://short-video-factory.yils.blog/en/) — 機能、ダウンロード、リリース履歴。",
          "[ダウンロードページ](https://short-video-factory.yils.blog/en/download.html) — 対応環境、ファイル、リリースノート。",
          "[GitHub](https://github.com/YILS-LIN/short-video-factory) — READMEとライセンス。",
          "[Releases](https://github.com/YILS-LIN/short-video-factory/releases) — バージョン1.4.0〜1.5.0。",
          "[edge-tts](https://github.com/rany2/edge-tts) — READMEで挙げられている音声ライブラリのREADME。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルLLMの画像・動画ツール比較](/ja/power-local-llm/local-llm-images-video-compared) — 動画・画像ツールを並べて比較。",
          "[ローカルAIアプリ一覧](/ja/directory) — そのほかのローカルAIツール。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/short-video-factory-review-hero-zh.webp",
    "title": "AI Short Video Factory 评测：批量生成",
    "seoTitle": "AI Short Video Factory 评测：批量生成",
    "intro": "AI Short Video Factory 是一款开源桌面应用，可根据提示词和你自己的视频素材，生成带 AI 文案、配音和字幕的短视频。它支持 Windows、macOS 和 Linux，采用 AGPL-3.0 许可，免费使用。本评测涵盖它用到的 AI 服务、隐私和限制。",
    "metaDescription": "AI Short Video Factory 评测：免费的 AGPL-3.0 桌面应用，用自己的素材批量渲染短视频，文案可由 Ollama 或 LM Studio 生成。",
    "twitterDescription": "AI Short Video Factory：用自己的素材批量生成短视频，文案模型可本地可云端。",
    "audience": "想用自己的素材批量制作短视频的创作者，以及想弄清哪些环节在本机运行、哪些会调用外部 AI 服务的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "short video factory review",
    "targetKeywords": [
      "short video factory 评测",
      "AI 短视频生成 开源",
      "短视频制作 Ollama",
      "批量视频剪辑 AI 桌面",
      "edge tts 视频配音"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AI Short Video Factory 能用你自己的素材持续产出短视频：用户指南称，批量模式下每完成一条视频，应用就向语言模型请求下一段文案。** 模型可以通过 Ollama 或 LM Studio 在本地运行。应用按 AGPL-3.0 免费提供，支持 Windows、macOS 和 Linux；配音使用在线服务 EdgeTTS。",
    "quickAnswerTop": {
      "zh": {
        "question": "AI Short Video Factory 为什么值得一试？",
        "answer": "在于用自有素材批量渲染：应用不断写出下一段文案并渲染下一条视频，直到你停止。项目方称视频处理在本地完成，文案可来自 Ollama 或 LM Studio；云端预设和 EdgeTTS 属于外部服务。",
        "bullets": [
          "AGPL-3.0，未列出付费方案；提供 Windows、macOS、Linux 安装包。",
          "文案模型：30 多个服务商预设，另有 Ollama 和 LM Studio。",
          "已查看的最新版本：1.5.0，发布于 2026 年 12 月 12 日。"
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
        "label": "获取 AI Short Video Factory",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能概览",
        "anchor": "what-is-short-video-factory"
      },
      {
        "label": "AI Short Video Factory 设置步骤",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "AI 服务",
        "anchor": "ai-and-limits"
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
            "text": "AI Short Video Factory 是一款免费开源的桌面应用，可根据提示词和视频素材生成带文案、配音和字幕的短视频。"
          },
          {
            "type": "plain-terms",
            "text": "你描述视频内容，添加素材文件夹，选择 LLM 和声音。应用会写文案、朗读、按文案剪辑素材并烧录字幕，还能批量重复这一流程。"
          }
        ],
        "items": [
          "许可证：AGPL-3.0；网站和 README 未列出付费方案，只有捐赠链接。",
          "文案通过 OpenAI 兼容的 API 格式调用 LLM，内置 30 多个服务商预设，以及用于本地模型的 Ollama 和 LM Studio 预设。",
          "配音使用 EdgeTTS；据 README 所述，所致谢的 edge-tts 库是微软在线服务的客户端。",
          "据网站介绍，视频处理在本地运行。",
          "查阅的版本：1.5.0，发布于2026年12月12日；最后一次提交为2026年12月29日。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 AI Short Video Factory 进行实机测试。本文依据该项目的官方文档、代码仓库和版本发布信息。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 AI Short Video Factory",
        "content": [
          "**可从项目网站或 GitHub Releases 下载 Windows、macOS 或 Linux 安装包。** 1.5.0 版提供 Windows 安装程序、macOS 通用磁盘映像和 Linux AppImage。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[short-video-factory.yils.blog](https://short-video-factory.yils.blog/en/)"
          },
          {
            "项目": "桌面版下载",
            "链接": "[桌面版下载](https://short-video-factory.yils.blog/en/download.html)"
          },
          {
            "项目": "发布版本",
            "链接": "[发布版本](https://github.com/YILS-LIN/short-video-factory/releases)"
          },
          {
            "项目": "源代码",
            "链接": "[源代码](https://github.com/YILS-LIN/short-video-factory)"
          },
          {
            "项目": "文档",
            "链接": "[文档](https://short-video-factory.yils.blog/en/manual/)"
          }
        ],
        "note": "网站支持 Windows 7 至 11（x64）、Intel 和 Apple Silicon 的 macOS，以及 Linux x64。面向中国大陆用户，还提供网盘下载链接。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "AI Short Video Factory"
        ],
        "rows": [
          {
            "项目": "版本",
            "AI Short Video Factory": "1.5.0"
          },
          {
            "项目": "发布日期",
            "AI Short Video Factory": "2026 年 12 月 12 日"
          },
          {
            "项目": "最近更新",
            "AI Short Video Factory": "最后提交 2026年12月29日"
          },
          {
            "项目": "许可证",
            "AI Short Video Factory": "AGPL-3.0"
          },
          {
            "项目": "平台",
            "AI Short Video Factory": "Windows、macOS、Linux"
          },
          {
            "项目": "价格",
            "AI Short Video Factory": "免费（接受捐赠）"
          },
          {
            "项目": "作者",
            "AI Short Video Factory": "YILS-LIN（个人开发者）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-short-video-factory",
        "title": "AI Short Video Factory 能做什么",
        "content": [
          "**应用把文案、配音、素材剪辑和字幕整合在同一个流程里。** README 列出了根据提示词生成文案、语音合成、自动剪辑素材和字幕特效。",
          "批量任务可按预设连续渲染视频。1.4.1 版新增三种素材模式（标准片段、最长 30 秒的片段、整段素材），并支持按文件名顺序拼接素材。",
          "1.5.0 版新增带文字图层的封面编辑器，以及可保存多套 AI 配置的服务商设置界面。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "AI Short Video Factory 设置步骤",
        "content": [
          "**步骤顺序依据项目的用户指南。**"
        ],
        "numberedItems": [
          "从 [GitHub Releases](https://github.com/YILS-LIN/short-video-factory/releases) 下载并安装对应系统的文件。",
          "在 LLM 面板点击配置，选择 Ollama 或 LM Studio 预设，或填写 API 地址、密钥和模型名，测试后保存。",
          "输入说明主题和受众的提示词，生成文案并修改。",
          "选择存放 .mp4 素材的文件夹。",
          "选择语言、音色和语速并试听。",
          "设置分辨率（默认 1080×1920）、文件名和输出文件夹，然后开始渲染。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "**Windows：**7、8、10 或 11（x64）；安装包 106.8 MB。",
          "**macOS：**Intel 或 Apple Silicon；通用 DMG 267.4 MB。",
          "**Linux：**x64；AppImage 147.9 MB。",
          "**本地文案：**模型由 Ollama 或 LM Studio 运行，其内存占用要在应用之外另算。"
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI 服务：云端与本地文案模型",
        "content": [
          "**应用本身不带模型：你需要接入一个 LLM 来写文案，并用 EdgeTTS 生成语音。** 1.5.0 版新增 30 多个服务商预设，其中提到 DeepSeek、通义千问、豆包、智谱、Kimi、OpenAI 和 Gemini。",
          "该版本还新增了 Ollama 和 LM Studio 预设，可用本地部署的模型生成文案。"
        ],
        "columns": [
          "环节",
          "项目的说法"
        ],
        "rows": [
          {
            "环节": "文案 LLM",
            "项目的说法": "OpenAI 兼容 API 格式；30 多个服务商预设；自定义接口"
          },
          {
            "环节": "本地模型",
            "项目的说法": "Ollama 和 LM Studio 预设（1.5.0 版）"
          },
          {
            "环节": "配音",
            "项目的说法": "EdgeTTS；README 致谢 edge-tts 库"
          },
          {
            "环节": "视频处理",
            "项目的说法": "据网站介绍在本地运行；提到 GPU 渲染"
          },
          {
            "环节": "网络代理",
            "项目的说法": "适用于 AI 请求、语音合成、更新检查和公告"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**系列视频。**启用自动批量渲染，应用会给文件编号并持续运行，直到你点击停止。",
          "**自写文案。**文案框中已有内容时，应用直接使用，不调用模型。",
          "**固定顺序。**1.4.1 版支持按文件名顺序拼接，例如用 01-、02- 前缀。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**格式不符。**用户指南要求使用扩展名为小写的 .mp4 文件。",
          "**画面比例混用。**指南称可能出现黑边或裁切。",
          "**语音合成失败。**EdgeTTS 需要联网；有[用户反馈](https://github.com/YILS-LIN/short-video-factory/issues/80)过此错误，开发者建议更新到最新版。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**哪些数据留在本机，取决于你选择的文案模型和语音服务；我们在官网和代码仓库中未找到隐私政策。**"
        ],
        "items": [
          "网站称视频处理在本地运行，已配置的 AI 服务会收到其功能所需的请求。",
          "使用云端服务商预设时，提示词会发给该服务商；使用 Ollama 或 LM Studio 预设时，则发给你自己运行的本地服务器。",
          "README 致谢的 edge-tts 库，据其 README 是微软 Edge 在线语音合成服务的客户端，因此配音文本可能离开你的电脑。",
          "代理设置中列出了更新检查和公告，说明应用为此也会访问网络。",
          "胜算云（Shengsuan Yun）被列为赞助商，也是内置的服务商预设；README 称其为模型 API 平台。",
          "开发者署名为 YILS-LIN，没有公司地址，因此不显示总部所在国家。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AI Short Video Factory 与其他工具对比",
        "content": [
          "目录中还有下面这些视频工具。"
        ],
        "columns": [
          "工具",
          "适合选它的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "AI Short Video Factory",
            "适合选它的情况": "想要一款免费桌面应用，用自己的素材制作带文案的短视频",
            "价格": "免费；AGPL-3.0"
          },
          {
            "工具": "[OpenShorts](/zh/power-local-llm/openshorts-review)",
            "适合选它的情况": "想把长视频剪成带字幕的竖屏片段，可自托管或用托管服务",
            "价格": "自托管免费；云服务付费"
          },
          {
            "工具": "[pyVideoTrans](/zh/power-local-llm/pyvideotrans-review)",
            "适合选它的情况": "想把视频翻译成多种语言并配音",
            "价格": "免费；GPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "AI Short Video Factory 免费吗？",
            "a": "网站和 README 未列出付费方案。代码采用 AGPL-3.0，项目接受捐赠。"
          },
          {
            "q": "能使用本地 AI 模型吗？",
            "a": "可以，用于生成文案：1.5.0 版新增了面向本地模型的 Ollama 和 LM Studio 预设。配音使用 EdgeTTS。"
          },
          {
            "q": "支持哪些平台？",
            "a": "据下载页面，支持 Windows 7 至 11（x64）、Intel 和 Apple Silicon 的 macOS，以及 Linux x64。"
          },
          {
            "q": "它会上传我的视频吗？",
            "a": "网站称视频处理在本地运行。文案提示词和配音文本会发给你配置的服务；未找到隐私政策。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "AI Short Video Factory 适合想用免费桌面工具、基于自己素材批量制作短视频，并想在本地或云端文案模型之间选择的创作者。",
          "使用前请留意：我们未找到隐私政策或服务条款页面，配音依赖在线服务，也未注明公司或国家。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[项目网站](https://short-video-factory.yils.blog/en/) — 功能、下载和版本历史。",
          "[下载页面](https://short-video-factory.yils.blog/en/download.html) — 平台、文件和发行说明。",
          "[GitHub](https://github.com/YILS-LIN/short-video-factory) — README 与许可证。",
          "[Releases](https://github.com/YILS-LIN/short-video-factory/releases) — 1.4.0 至 1.5.0 版本。",
          "[edge-tts](https://github.com/rany2/edge-tts) — 所致谢语音库的 README。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地 LLM 图像与视频工具对比](/zh/power-local-llm/local-llm-images-video-compared) — 视频和图像工具并排比较。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/short-video-factory-review-hero-pt.webp",
    "title": "Análise do AI Short Video Factory: vídeos em lote com seus clipes",
    "seoTitle": "AI Short Video Factory análise: vídeos em lote com clipes",
    "intro": "O AI Short Video Factory é um aplicativo de desktop de código aberto que transforma um prompt e seus próprios clipes em vídeos curtos com roteiro escrito por IA, narração e legendas. Funciona no Windows, macOS e Linux e é gratuito sob AGPL-3.0. Esta análise cobre os serviços de IA que ele usa, a privacidade e os limites.",
    "metaDescription": "Análise do AI Short Video Factory: app de desktop grátis AGPL-3.0 que gera vídeos curtos em lote com seus clipes e roteiros do Ollama ou LM Studio.",
    "twitterDescription": "AI Short Video Factory: vídeos curtos em lote com seus clipes, com modelo de roteiro local ou na nuvem.",
    "audience": "Criadores que querem produzir vídeos curtos em lote com seus próprios clipes e saber o que roda na própria máquina e o que chama serviços de IA externos.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "short video factory review",
    "targetKeywords": [
      "análise short video factory",
      "gerador de vídeos curtos ia código aberto",
      "criador de vídeos curtos ollama",
      "edição de vídeo em lote com ia",
      "edge tts narração vídeo"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O AI Short Video Factory consegue produzir vídeos curtos em sequência com seus próprios clipes: no modo em lote, ele pede ao seu modelo de linguagem um novo roteiro após cada vídeo, segundo o guia.** Esse modelo pode rodar localmente com Ollama ou LM Studio. O app é grátis sob AGPL-3.0 para Windows, macOS e Linux; a narração usa o EdgeTTS, um serviço online.",
    "quickAnswerTop": {
      "pt": {
        "question": "Por que vale a pena testar o AI Short Video Factory?",
        "answer": "Pela renderização em lote com seu material: o app escreve o próximo roteiro e gera o próximo vídeo até você parar. Segundo o projeto, o vídeo é processado localmente e os roteiros podem vir do Ollama ou do LM Studio; predefinições na nuvem e o EdgeTTS são serviços externos.",
        "bullets": [
          "AGPL-3.0, sem plano pago listado; instaladores para Windows, macOS e Linux.",
          "Modelos de roteiro: mais de 30 provedores predefinidos, além de Ollama e LM Studio.",
          "Última versão lida: 1.5.0, publicada em 12 de dezembro de 2026."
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
        "label": "Obter o AI Short Video Factory",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-short-video-factory"
      },
      {
        "label": "Como configurar o AI Short Video Factory",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Serviços de IA",
        "anchor": "ai-and-limits"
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
            "text": "O AI Short Video Factory é um app de desktop gratuito e de código aberto que transforma um prompt e clipes de vídeo em vídeos curtos com roteiro, narração e legendas."
          },
          {
            "type": "plain-terms",
            "text": "Você descreve o vídeo, adiciona pastas de clipes e escolhe um LLM e uma voz. O app escreve o roteiro, narra, corta os clipes para combinar e queima as legendas, e pode repetir tudo em lote."
          }
        ],
        "items": [
          "Licença: AGPL-3.0; o site e o README não listam plano pago, apenas links de doação.",
          "O roteiro usa um LLM pelo formato de API compatível com a OpenAI, com mais de 30 provedores predefinidos e presets de Ollama e LM Studio para modelos locais.",
          "A narração usa EdgeTTS; as bibliotecas edge-tts citadas são clientes de um serviço online da Microsoft, segundo o README delas.",
          "Segundo o site, o processamento de vídeo é local.",
          "Versão consultada: 1.5.0, publicada em 12 de dezembro de 2026; último commit em 29 de dezembro de 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o AI Short Video Factory na prática. Esta análise se baseia na documentação, no repositório e nas versões publicadas pelo projeto."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o AI Short Video Factory",
        "content": [
          "**Baixe o instalador para Windows, macOS ou Linux no site do projeto ou no GitHub Releases.** A versão 1.5.0 traz um instalador para Windows, uma imagem de disco universal para macOS e um AppImage para Linux."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[short-video-factory.yils.blog](https://short-video-factory.yils.blog/en/)"
          },
          {
            "Item": "Download para desktop",
            "Link": "[Download para desktop](https://short-video-factory.yils.blog/en/download.html)"
          },
          {
            "Item": "Versões",
            "Link": "[Versões](https://github.com/YILS-LIN/short-video-factory/releases)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Código-fonte](https://github.com/YILS-LIN/short-video-factory)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação](https://short-video-factory.yils.blog/en/manual/)"
          }
        ],
        "note": "O site indica Windows 7 a 11 (x64), macOS em Intel e Apple Silicon e Linux x64. Para usuários da China continental, também liga a downloads em armazenamento na nuvem."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "AI Short Video Factory"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "AI Short Video Factory": "1.5.0"
          },
          {
            "Atributo": "Publicada em",
            "AI Short Video Factory": "12 de dezembro de 2026"
          },
          {
            "Atributo": "Última atualização",
            "AI Short Video Factory": "Último commit em 29 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "AI Short Video Factory": "AGPL-3.0"
          },
          {
            "Atributo": "Plataforma",
            "AI Short Video Factory": "Windows, macOS, Linux"
          },
          {
            "Atributo": "Preço",
            "AI Short Video Factory": "Grátis (aceita doações)"
          },
          {
            "Atributo": "Autor",
            "AI Short Video Factory": "YILS-LIN (desenvolvedor individual)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-short-video-factory",
        "title": "O que o AI Short Video Factory faz",
        "content": [
          "**O app reúne roteiro, narração, edição de clipes e legendas em um único fluxo.** O README cita roteiros a partir de prompts, síntese de voz, edição automática dos seus clipes e efeitos de legenda.",
          "As tarefas em lote renderizam vídeos continuamente a partir de predefinições. A versão 1.4.1 acrescentou três modos de material (segmentos padrão, segmentos de até 30 segundos e clipes inteiros) e a junção de clipes por nome de arquivo.",
          "A versão 1.5.0 acrescentou um editor de capas com camadas de texto e uma tela de provedores que salva várias configurações de IA."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o AI Short Video Factory",
        "content": [
          "**A ordem segue o guia do usuário do projeto.**"
        ],
        "numberedItems": [
          "Instale o arquivo do seu sistema a partir do [GitHub Releases](https://github.com/YILS-LIN/short-video-factory/releases).",
          "No painel do LLM, abra a configuração, escolha a predefinição Ollama ou LM Studio ou informe URL da API, chave e nome do modelo; teste e salve.",
          "Descreva o tema e o público, gere o roteiro e edite.",
          "Selecione uma pasta com seus clipes .mp4.",
          "Escolha idioma, voz e velocidade e ouça uma prévia.",
          "Defina resolução (padrão 1080×1920), nome e pasta de saída e inicie a renderização."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Windows:** 7, 8, 10 ou 11 (x64); instalador de 106,8 MB.",
          "**macOS:** Intel ou Apple Silicon; imagem de disco universal de 267,4 MB.",
          "**Linux:** x64; AppImage de 147,9 MB.",
          "**Roteiros locais:** o Ollama ou o LM Studio executa o modelo, e a memória dele se soma à do app."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "Serviços de IA: modelos de roteiro na nuvem e locais",
        "content": [
          "**O app não tem modelo próprio: você conecta um LLM para o roteiro e usa o EdgeTTS para a voz.** A versão 1.5.0 acrescentou mais de 30 provedores predefinidos; são citados DeepSeek, Qwen, Doubao, GLM, Kimi, OpenAI e Gemini.",
          "Também trouxe predefinições para Ollama e LM Studio, então os roteiros podem ser gerados com modelos hospedados localmente."
        ],
        "columns": [
          "Parte",
          "O que o projeto diz"
        ],
        "rows": [
          {
            "Parte": "LLM do roteiro",
            "O que o projeto diz": "Formato de API compatível com a OpenAI; mais de 30 provedores; endpoints próprios"
          },
          {
            "Parte": "Modelos locais",
            "O que o projeto diz": "Presets de Ollama e LM Studio (versão 1.5.0)"
          },
          {
            "Parte": "Narração",
            "O que o projeto diz": "EdgeTTS; o README cita as bibliotecas edge-tts"
          },
          {
            "Parte": "Processamento de vídeo",
            "O que o projeto diz": "Local, segundo o site; renderização com GPU é mencionada"
          },
          {
            "Parte": "Proxy de rede",
            "O que o projeto diz": "Cobre pedidos de IA, síntese de voz, verificação de atualizações e avisos"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Série de vídeos.** Ative a renderização automática em lote; o app numera os arquivos e continua até você parar.",
          "**Roteiro próprio.** Se o campo já tiver texto, o app o usa sem chamar o modelo.",
          "**Ordem fixa.** A versão 1.4.1 junta os clipes pela ordem dos nomes, por exemplo com os prefixos 01- e 02-."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Formato errado.** O guia pede arquivos .mp4 com extensão em minúsculas.",
          "**Proporções misturadas.** Segundo o guia, podem surgir barras pretas ou cortes.",
          "**A voz falha.** O EdgeTTS precisa de internet; um [relato de usuário](https://github.com/YILS-LIN/short-video-factory/issues/80) mostra esse erro e o desenvolvedor pediu a atualização para a versão mais recente."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**O que fica no seu computador depende do modelo de roteiro e do serviço de voz escolhidos, e não encontramos política de privacidade no site nem no repositório.**"
        ],
        "items": [
          "O site diz que o processamento de vídeo é local e que os serviços de IA configurados recebem os pedidos de que suas funções precisam.",
          "Com um provedor na nuvem, seus prompts vão para esse provedor; com o preset de Ollama ou LM Studio, vão para o servidor local que você executa.",
          "As bibliotecas edge-tts citadas no README são clientes do serviço de voz online do Microsoft Edge, segundo o README delas, então o texto da narração pode sair da sua máquina.",
          "As configurações de proxy citam verificação de atualizações e avisos, ou seja, o app também usa a rede para isso.",
          "A Shengsuan Yun consta como patrocinadora e como provedor predefinido; o README a descreve como plataforma de APIs de modelos.",
          "O desenvolvedor consta como YILS-LIN sem endereço de empresa, então nenhum país de sede é exibido."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AI Short Video Factory x alternativas",
        "content": [
          "Estas ferramentas de vídeo também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "AI Short Video Factory",
            "Escolha quando": "Você quer um app de desktop gratuito que crie vídeos curtos com roteiro a partir dos seus clipes",
            "Preço": "Grátis; AGPL-3.0"
          },
          {
            "Ferramenta": "[OpenShorts](/pt/power-local-llm/openshorts-review)",
            "Escolha quando": "Você quer cortar vídeos longos em clipes verticais legendados, auto-hospedado ou como serviço",
            "Preço": "Grátis auto-hospedado; nuvem paga"
          },
          {
            "Ferramenta": "[pyVideoTrans](/pt/power-local-llm/pyvideotrans-review)",
            "Escolha quando": "Você quer traduzir e dublar vídeos em vários idiomas",
            "Preço": "Grátis; GPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O AI Short Video Factory é gratuito?",
            "a": "O site e o README não listam plano pago. O código é AGPL-3.0 e o projeto aceita doações."
          },
          {
            "q": "Ele pode usar modelos de IA locais?",
            "a": "Sim, para o roteiro: a versão 1.5.0 adicionou predefinições de Ollama e LM Studio para modelos locais. A narração usa o EdgeTTS."
          },
          {
            "q": "Quais plataformas ele suporta?",
            "a": "Windows 7 a 11 (x64), macOS em Intel e Apple Silicon e Linux x64, segundo a página de download."
          },
          {
            "q": "Ele envia meus vídeos para a internet?",
            "a": "O site diz que o processamento de vídeo é local. Os prompts do roteiro e o texto da narração vão para os serviços que você configurar; não foi encontrada política de privacidade."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O AI Short Video Factory serve a criadores que querem uma ferramenta de desktop gratuita para produzir vídeos curtos em lote com seus próprios clipes, escolhendo entre modelo de roteiro local ou na nuvem.",
          "Antes de depender dele, note: não encontramos política de privacidade nem termos, a voz usa um serviço online e nenhuma empresa ou país é informado."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do projeto](https://short-video-factory.yils.blog/en/) — recursos, download e histórico de versões.",
          "[Página de download](https://short-video-factory.yils.blog/en/download.html) — plataformas, arquivos e notas de versão.",
          "[GitHub](https://github.com/YILS-LIN/short-video-factory) — README e licença.",
          "[Releases](https://github.com/YILS-LIN/short-video-factory/releases) — versões 1.4.0 a 1.5.0.",
          "[edge-tts](https://github.com/rany2/edge-tts) — README da biblioteca de voz citada."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Imagem e vídeo com LLMs locais: comparativo](/pt/power-local-llm/local-llm-images-video-compared) — ferramentas de vídeo e imagem lado a lado.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/short-video-factory-review-hero-ar.webp",
    "title": "مراجعة AI Short Video Factory: فيديوهات من مقاطعك",
    "seoTitle": "مراجعة AI Short Video Factory: فيديوهات من مقاطعك",
    "intro": "AI Short Video Factory تطبيق مكتبي مفتوح المصدر يحوّل موجّهًا ومقاطع الفيديو الخاصة بك إلى فيديوهات قصيرة بنص كتبه الذكاء الاصطناعي وتعليق صوتي وترجمة نصية. يعمل على Windows وmacOS وLinux وهو مجاني برخصة AGPL-3.0. تغطي المراجعة خدمات الذكاء الاصطناعي التي يستخدمها والخصوصية والحدود.",
    "metaDescription": "مراجعة AI Short Video Factory: تطبيق مجاني برخصة AGPL-3.0 ينتج فيديوهات قصيرة على دفعات من مقاطعك، بنصوص من Ollama أو LM Studio.",
    "twitterDescription": "AI Short Video Factory: فيديوهات قصيرة على دفعات من مقاطعك، بنموذج نص محلي أو سحابي.",
    "audience": "صنّاع المحتوى الذين يريدون إنتاج فيديوهات قصيرة بالدفعات من مقاطعهم الخاصة ومعرفة ما يعمل على جهازهم وما يستدعي خدمات ذكاء اصطناعي خارجية.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "short video factory review",
    "targetKeywords": [
      "مراجعة short video factory",
      "مولد فيديو قصير بالذكاء الاصطناعي مفتوح المصدر",
      "صانع فيديو قصير Ollama",
      "مونتاج فيديو بالدفعات بالذكاء الاصطناعي",
      "edge tts تعليق صوتي فيديو"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يستطيع AI Short Video Factory إنتاج فيديوهات قصيرة متتالية من مقاطعك: ففي وضع الدفعات يطلب من نموذج اللغة نصاً جديداً بعد كل فيديو، وفق دليل المستخدم.** ويمكن تشغيل النموذج محلياً عبر Ollama أو LM Studio. التطبيق مجاني برخصة AGPL-3.0 على Windows وmacOS وLinux؛ أما التعليق الصوتي فيستخدم EdgeTTS، وهي خدمة عبر الإنترنت.",
    "quickAnswerTop": {
      "ar": {
        "question": "لماذا يستحق AI Short Video Factory التجربة؟",
        "answer": "بسبب الإنتاج على دفعات من لقطاتك: يكتب النص التالي وينتج الفيديو التالي حتى توقفه. وبحسب المشروع تجري معالجة الفيديو محلياً ويمكن أن تأتي النصوص من Ollama أو LM Studio؛ أما الإعدادات السحابية وEdgeTTS فخدمات خارجية.",
        "bullets": [
          "AGPL-3.0 ولا توجد خطة مدفوعة مذكورة؛ مثبّتات لـ Windows وmacOS وLinux.",
          "نماذج النص: أكثر من 30 إعدادًا مسبقًا لمزوّدين، إضافةً إلى Ollama وLM Studio.",
          "آخر إصدار قُرئ: 1.5.0 المنشور في 12 ديسمبر 2026."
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
        "label": "الحصول على AI Short Video Factory",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-short-video-factory"
      },
      {
        "label": "خطوات إعداد AI Short Video Factory",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "خدمات الذكاء الاصطناعي",
        "anchor": "ai-and-limits"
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
            "text": "AI Short Video Factory تطبيق مكتبي مجاني ومفتوح المصدر يحوّل موجّهًا ومقاطع فيديو إلى فيديوهات قصيرة بنص وتعليق صوتي وترجمة نصية."
          },
          {
            "type": "plain-terms",
            "text": "تصف الفيديو وتضيف مجلدات المقاطع وتختار نموذجًا لغويًا وصوتًا. يكتب التطبيق النص ويقرؤه ويقصّ المقاطع بما يناسبه ويدمج الترجمة، ويمكنه تكرار ذلك بالدفعات."
          }
        ],
        "items": [
          "الرخصة: AGPL-3.0؛ لا يذكر الموقع ولا ملف README خطة مدفوعة، بل روابط تبرّع فقط.",
          "يولّد النص عبر نموذج لغوي بصيغة واجهة برمجية متوافقة مع OpenAI، مع أكثر من 30 إعدادًا مسبقًا لمزوّدين وإعدادات Ollama وLM Studio للنماذج المحلية.",
          "يستخدم التعليق الصوتي EdgeTTS؛ ومكتبات edge-tts المذكورة هي عملاء لخدمة مايكروسوفت عبر الإنترنت بحسب README الخاص بها.",
          "بحسب الموقع تتم معالجة الفيديو محليًا.",
          "الإصدار المطّلع عليه: 1.5.0 بتاريخ 12 ديسمبر 2026؛ وآخر commit في 29 ديسمبر 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum AI Short Video Factory عملياً. تستند هذه المراجعة إلى وثائق المشروع ومستودعه وإصداراته."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على AI Short Video Factory",
        "content": [
          "**نزّل مثبّت Windows أو macOS أو Linux من موقع المشروع أو من GitHub Releases.** يضم الإصدار 1.5.0 ملف تثبيت لـ Windows وصورة قرص عامة لـ macOS وملف AppImage لـ Linux."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[short-video-factory.yils.blog](https://short-video-factory.yils.blog/en/)"
          },
          {
            "البند": "تنزيل سطح المكتب",
            "الرابط": "[تنزيل سطح المكتب](https://short-video-factory.yils.blog/en/download.html)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[الإصدارات](https://github.com/YILS-LIN/short-video-factory/releases)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[الشيفرة المصدرية](https://github.com/YILS-LIN/short-video-factory)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[التوثيق](https://short-video-factory.yils.blog/en/manual/)"
          }
        ],
        "note": "يذكر الموقع دعم Windows 7 إلى 11 (x64) وmacOS على Intel وApple Silicon وLinux x64. ولمستخدمي البر الرئيسي للصين يضع كذلك روابط تنزيل عبر التخزين السحابي."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "AI Short Video Factory"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "AI Short Video Factory": "1.5.0"
          },
          {
            "البند": "تاريخ النشر",
            "AI Short Video Factory": "12 ديسمبر 2026"
          },
          {
            "البند": "آخر تحديث",
            "AI Short Video Factory": "آخر commit في 29 ديسمبر 2026"
          },
          {
            "البند": "الترخيص",
            "AI Short Video Factory": "AGPL-3.0"
          },
          {
            "البند": "المنصة",
            "AI Short Video Factory": "Windows وmacOS وLinux"
          },
          {
            "البند": "السعر",
            "AI Short Video Factory": "مجاني (التبرعات مقبولة)"
          },
          {
            "البند": "المطوّر",
            "AI Short Video Factory": "YILS-LIN (مطوّر فردي)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-short-video-factory",
        "title": "ما الذي يفعله AI Short Video Factory",
        "content": [
          "**يجمع التطبيق كتابة النص والتعليق الصوتي وتركيب المقاطع والترجمة النصية في مسار واحد.** يذكر README توليد النصوص من الموجّهات وتوليف الصوت والتركيب التلقائي لمقاطعك وتأثيرات الترجمة النصية.",
          "تعالج المهام الدفعية الفيديوهات تباعًا من إعدادات محفوظة. أضاف الإصدار 1.4.1 ثلاثة أنماط للمواد (مقاطع قياسية ومقاطع حتى 30 ثانية ومقاطع كاملة) ودمج المقاطع حسب اسم الملف.",
          "أضاف الإصدار 1.5.0 محرّر أغلفة بطبقات نصية وشاشة مزوّدين تحفظ عدة إعدادات للذكاء الاصطناعي."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "خطوات إعداد AI Short Video Factory",
        "content": [
          "**يتبع الترتيب دليل المستخدم الخاص بالمشروع.**"
        ],
        "numberedItems": [
          "ثبّت الملف المناسب لنظامك من [GitHub Releases](https://github.com/YILS-LIN/short-video-factory/releases).",
          "في لوحة LLM افتح الإعداد واختر Ollama أو LM Studio، أو أدخل عنوان API والمفتاح واسم النموذج، ثم اختبر واحفظ.",
          "اكتب موجّهاً يصف الموضوع والجمهور، وولّد النص ثم عدّله.",
          "اختر مجلداً يحوي مقاطع .mp4.",
          "اختر اللغة والصوت وسرعة الكلام واستمع إلى معاينة.",
          "حدّد الدقة (الافتراضي 1080×1920) واسم الملف ومجلد الإخراج، ثم ابدأ المعالجة."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "**Windows:** 7 أو 8 أو 10 أو 11 (x64)؛ حجم المثبّت 106.8 MB.",
          "**macOS:** Intel أو Apple Silicon؛ صورة القرص العامة 267.4 MB.",
          "**Linux:** x64؛ حجم AppImage هو 147.9 MB.",
          "**النصوص المحلية:** يشغّل Ollama أو LM Studio النموذج، فتُضاف ذاكرته إلى ذاكرة التطبيق."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "خدمات الذكاء الاصطناعي: نماذج نص سحابية ومحلية",
        "content": [
          "**لا يملك التطبيق نموذجًا خاصًا به: تربط نموذجًا لغويًا لكتابة النص وتستخدم EdgeTTS للصوت.** أضاف الإصدار 1.5.0 أكثر من 30 إعدادًا مسبقًا لمزوّدين، ويُذكر منها DeepSeek وQwen وDoubao وGLM وKimi وOpenAI وGemini.",
          "كما أضاف إعدادات جاهزة لـ Ollama وLM Studio، فيمكن توليد النصوص بنماذج مستضافة محلياً."
        ],
        "columns": [
          "الجزء",
          "ما يقوله المشروع"
        ],
        "rows": [
          {
            "الجزء": "نموذج النص",
            "ما يقوله المشروع": "صيغة واجهة متوافقة مع OpenAI؛ أكثر من 30 مزوّدًا؛ نقاط وصول مخصصة"
          },
          {
            "الجزء": "النماذج المحلية",
            "ما يقوله المشروع": "إعدادات Ollama وLM Studio (الإصدار 1.5.0)"
          },
          {
            "الجزء": "التعليق الصوتي",
            "ما يقوله المشروع": "EdgeTTS؛ يذكر README مكتبات edge-tts"
          },
          {
            "الجزء": "معالجة الفيديو",
            "ما يقوله المشروع": "محلية بحسب الموقع؛ ويُذكر التصيير بوحدة GPU"
          },
          {
            "الجزء": "وكيل الشبكة",
            "ما يقوله المشروع": "يشمل طلبات الذكاء الاصطناعي وتوليف الصوت وفحص التحديثات والإعلانات"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**سلسلة فيديوهات.** فعّل المعالجة التلقائية على دفعات؛ يرقّم التطبيق الملفات ويستمر حتى توقفه.",
          "**نصك الخاص.** إذا كان حقل النص ممتلئاً يستخدمه التطبيق دون استدعاء النموذج.",
          "**ترتيب ثابت.** يدمج الإصدار 1.4.1 المقاطع بترتيب أسماء الملفات، مثل البادئتين 01- و02-."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**صيغة غير مناسبة.** يطلب دليل المستخدم ملفات .mp4 بامتداد بأحرف صغيرة.",
          "**خلط نسب الأبعاد.** قد يسبب أشرطة سوداء أو قصّاً وفق الدليل.",
          "**فشل توليد الصوت.** يحتاج EdgeTTS إلى الإنترنت؛ ويوجد [بلاغ مستخدم](https://github.com/YILS-LIN/short-video-factory/issues/80) بهذا الخطأ، وطلب المطوّر التحديث إلى أحدث إصدار."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**ما يبقى على جهازك يتوقف على نموذج النص وخدمة الصوت التي تختارها، ولم نجد سياسة خصوصية في الموقع أو المستودع.**"
        ],
        "items": [
          "يقول الموقع إن معالجة الفيديو تتم محليًا وإن خدمات الذكاء الاصطناعي المضبوطة تتلقى الطلبات التي تحتاجها ميزاتها.",
          "مع إعداد مزوّد سحابي تذهب موجّهاتك إلى ذلك المزوّد؛ ومع إعداد Ollama أو LM Studio تذهب إلى الخادم المحلي الذي تشغّله.",
          "مكتبات edge-tts المذكورة في README هي عملاء لخدمة تحويل النص إلى كلام عبر الإنترنت في Microsoft Edge بحسب README الخاص بها، لذا قد يغادر نص التعليق الصوتي جهازك.",
          "تذكر إعدادات الوكيل فحص التحديثات والإعلانات، أي أن التطبيق يتصل بالشبكة لهذين الغرضين أيضًا.",
          "ترد Shengsuan Yun راعيةً للمشروع وإعدادًا مسبقًا مدمجًا لمزوّد؛ ويصفها README بأنها منصة واجهات برمجية للنماذج.",
          "يظهر المطوّر باسم YILS-LIN دون عنوان شركة، لذلك لا يُعرض بلد المقر."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AI Short Video Factory مقابل البدائل",
        "content": [
          "توجد في الدليل أيضًا أدوات الفيديو التالية."
        ],
        "columns": [
          "الأداة",
          "اختَرها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "AI Short Video Factory",
            "اختَرها عندما": "تريد تطبيقًا مكتبيًا مجانيًا ينشئ فيديوهات قصيرة بنص من مقاطعك",
            "السعر": "مجاني؛ AGPL-3.0"
          },
          {
            "الأداة": "[OpenShorts](/ar/power-local-llm/openshorts-review)",
            "اختَرها عندما": "تريد قصّ الفيديوهات الطويلة إلى مقاطع رأسية مترجمة، استضافة ذاتية أو خدمة مستضافة",
            "السعر": "مجاني عند الاستضافة الذاتية؛ السحابة مدفوعة"
          },
          {
            "الأداة": "[pyVideoTrans](/ar/power-local-llm/pyvideotrans-review)",
            "اختَرها عندما": "تريد ترجمة الفيديوهات ودبلجتها بعدة لغات",
            "السعر": "مجاني؛ GPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل AI Short Video Factory مجاني؟",
            "a": "لا يذكر الموقع ولا README خطة مدفوعة. الشيفرة برخصة AGPL-3.0 ويقبل المشروع التبرعات."
          },
          {
            "q": "هل يستطيع استخدام نماذج ذكاء اصطناعي محلية؟",
            "a": "نعم، للنص: أضاف الإصدار 1.5.0 إعدادات Ollama وLM Studio للنماذج المحلية. ويستخدم التعليق الصوتي EdgeTTS."
          },
          {
            "q": "ما المنصات المدعومة؟",
            "a": "بحسب صفحة التنزيل: Windows 7 إلى 11 (x64) وmacOS على Intel وApple Silicon وLinux x64."
          },
          {
            "q": "هل يرفع فيديوهاتي؟",
            "a": "يقول الموقع إن معالجة الفيديو تتم محليًا. أما موجّهات النص ونص التعليق الصوتي فتذهب إلى الخدمات التي تضبطها؛ ولم نجد سياسة خصوصية."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب AI Short Video Factory صنّاع المحتوى الذين يريدون أداة مكتبية مجانية لإنتاج فيديوهات قصيرة بالدفعات من مقاطعهم الخاصة، مع اختيار نموذج نص محلي أو سحابي.",
          "قبل الاعتماد عليه لاحظ: لم نجد صفحة خصوصية أو شروط، والصوت يأتي من خدمة عبر الإنترنت، ولا تُذكر شركة أو دولة."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع المشروع](https://short-video-factory.yils.blog/en/) — الميزات والتنزيل وسجل الإصدارات.",
          "[صفحة التنزيل](https://short-video-factory.yils.blog/en/download.html) — المنصات والملفات وملاحظات الإصدار.",
          "[GitHub](https://github.com/YILS-LIN/short-video-factory) — README والرخصة.",
          "[Releases](https://github.com/YILS-LIN/short-video-factory/releases) — الإصدارات من 1.4.0 إلى 1.5.0.",
          "[edge-tts](https://github.com/rany2/edge-tts) — README مكتبة الصوت المذكورة."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مقارنة أدوات الصور والفيديو بنماذج محلية](/ar/power-local-llm/local-llm-images-video-compared) — أدوات الفيديو والصور جنبًا إلى جنب.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلية](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلية."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/short-video-factory-review-hero-ko.webp",
    "title": "AI Short Video Factory 리뷰: 영상 연속 제작",
    "seoTitle": "AI Short Video Factory 리뷰: 영상 연속 제작",
    "intro": "AI Short Video Factory는 프롬프트와 직접 가진 영상 클립으로 AI가 쓴 대본, 음성 해설, 자막이 들어간 숏폼 영상을 만들어 주는 오픈소스 데스크톱 앱입니다. Windows, macOS, Linux에서 실행되며 AGPL-3.0으로 무료입니다. 이 리뷰는 사용하는 AI 서비스, 개인정보, 한계를 다룹니다.",
    "metaDescription": "AI Short Video Factory 리뷰: 내 클립으로 숏폼 영상을 일괄 렌더링하는 무료 AGPL-3.0 앱. 대본은 Ollama나 LM Studio로도 만들 수 있습니다.",
    "twitterDescription": "AI Short Video Factory: 내 클립으로 숏폼을 연속 제작, 대본 모델은 로컬 또는 클라우드.",
    "audience": "직접 가진 클립으로 숏폼 영상을 일괄 제작하려는 크리에이터, 그리고 어디까지 내 컴퓨터에서 실행되고 어디서 외부 AI 서비스를 호출하는지 알고 싶은 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "short video factory review",
    "targetKeywords": [
      "short video factory 리뷰",
      "AI 숏폼 영상 생성 오픈소스",
      "숏폼 제작 Ollama",
      "영상 일괄 편집 AI 데스크톱",
      "edge tts 영상 음성 해설"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AI Short Video Factory는 내 클립으로 숏폼 영상을 연속해서 만들 수 있습니다. 사용자 가이드에 따르면 일괄 모드에서는 영상 하나를 마칠 때마다 언어 모델에 다음 대본을 요청합니다.** 모델은 Ollama나 LM Studio로 로컬에서 실행할 수 있습니다. AGPL-3.0 무료 앱이며 Windows·macOS·Linux를 지원하고, 음성 해설은 온라인 서비스인 EdgeTTS를 씁니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "AI Short Video Factory를 써 볼 이유는?",
        "answer": "내 영상 소재로 일괄 렌더링하는 기능입니다. 중지할 때까지 다음 대본을 쓰고 다음 영상을 만듭니다. 개발사에 따르면 영상 처리는 로컬에서 하며 대본은 Ollama나 LM Studio에서 받을 수 있고, 클라우드 프리셋과 EdgeTTS는 외부 서비스입니다.",
        "bullets": [
          "AGPL-3.0이며 유료 플랜은 나와 있지 않습니다. Windows, macOS, Linux 설치 파일이 있습니다.",
          "대본 모델: 30개 이상의 제공업체 프리셋과 Ollama, LM Studio.",
          "확인한 최신 릴리스: 2026년 12월 12일 공개된 1.5.0."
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
        "label": "AI Short Video Factory 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "하는 일",
        "anchor": "what-is-short-video-factory"
      },
      {
        "label": "AI Short Video Factory 설정 방법",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "AI 서비스",
        "anchor": "ai-and-limits"
      },
      {
        "label": "활용 예시",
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
            "text": "AI Short Video Factory는 프롬프트와 영상 클립으로 대본, 음성 해설, 자막이 있는 숏폼 영상을 만드는 무료 오픈소스 데스크톱 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "영상 내용을 적고 클립 폴더를 추가한 뒤 LLM과 음성을 고릅니다. 앱이 대본을 쓰고 읽어 주며, 클립을 맞춰 자르고 자막을 입히고, 이를 일괄로 반복할 수도 있습니다."
          }
        ],
        "items": [
          "라이선스는 AGPL-3.0이며, 웹사이트와 README에는 유료 플랜 없이 후원 링크만 있습니다.",
          "대본은 OpenAI 호환 API 형식으로 LLM을 호출해 생성합니다. 30개 이상의 제공업체 프리셋과 로컬 모델용 Ollama·LM Studio 프리셋이 있습니다.",
          "음성 해설은 EdgeTTS를 씁니다. README에 언급된 edge-tts 라이브러리는 해당 README에 따르면 Microsoft 온라인 서비스의 클라이언트입니다.",
          "웹사이트에 따르면 영상 처리는 로컬에서 실행됩니다.",
          "확인한 릴리스: 1.5.0(2026년 12월 12일 공개). 마지막 커밋은 2026년 12월 29일."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 AI Short Video Factory를 직접 사용해 검증하지 않았습니다. 이 리뷰는 프로젝트의 공식 문서, 저장소, 릴리스를 바탕으로 합니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "AI Short Video Factory 받기",
        "content": [
          "**Windows, macOS, Linux용 설치 파일은 프로젝트 웹사이트나 GitHub Releases에서 내려받습니다.** 릴리스 1.5.0에는 Windows 설치 파일, macOS 유니버설 디스크 이미지, Linux AppImage가 있습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[short-video-factory.yils.blog](https://short-video-factory.yils.blog/en/)"
          },
          {
            "항목": "데스크톱 다운로드",
            "링크": "[데스크톱 다운로드](https://short-video-factory.yils.blog/en/download.html)"
          },
          {
            "항목": "릴리스",
            "링크": "[릴리스](https://github.com/YILS-LIN/short-video-factory/releases)"
          },
          {
            "항목": "소스 코드",
            "링크": "[소스 코드](https://github.com/YILS-LIN/short-video-factory)"
          },
          {
            "항목": "문서",
            "링크": "[문서](https://short-video-factory.yils.blog/en/manual/)"
          }
        ],
        "note": "웹사이트는 Windows 7~11(x64), Intel 및 Apple Silicon macOS, Linux x64를 지원한다고 안내합니다. 중국 본토 사용자를 위해 클라우드 저장소 다운로드 링크도 제공합니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "AI Short Video Factory"
        ],
        "rows": [
          {
            "항목": "버전",
            "AI Short Video Factory": "1.5.0"
          },
          {
            "항목": "공개일",
            "AI Short Video Factory": "2026년 12월 12일"
          },
          {
            "항목": "최근 업데이트",
            "AI Short Video Factory": "마지막 커밋 2026년 12월 29일"
          },
          {
            "항목": "라이선스",
            "AI Short Video Factory": "AGPL-3.0"
          },
          {
            "항목": "플랫폼",
            "AI Short Video Factory": "Windows, macOS, Linux"
          },
          {
            "항목": "가격",
            "AI Short Video Factory": "무료(후원 가능)"
          },
          {
            "항목": "개발자",
            "AI Short Video Factory": "YILS-LIN(개인 개발자)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-short-video-factory",
        "title": "AI Short Video Factory가 하는 일",
        "content": [
          "**이 앱은 대본 작성, 음성 해설, 클립 편집, 자막을 하나의 흐름으로 묶습니다.** README는 프롬프트로 대본 생성, 음성 합성, 클립 자동 편집, 자막 효과를 소개합니다.",
          "일괄 작업은 저장한 프리셋으로 영상을 연속해서 렌더링합니다. 릴리스 1.4.1에서는 소재 모드 3가지(표준 세그먼트, 최대 30초 세그먼트, 전체 클립)와 파일 이름 순서대로 클립을 잇는 기능이 추가되었습니다.",
          "릴리스 1.5.0에서는 텍스트 레이어가 있는 커버 편집기와 여러 AI 설정을 저장하는 제공업체 설정 화면이 추가되었습니다."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "AI Short Video Factory 설정 방법",
        "content": [
          "**순서는 프로젝트 사용자 가이드를 따릅니다.**"
        ],
        "numberedItems": [
          "[GitHub Releases](https://github.com/YILS-LIN/short-video-factory/releases)에서 내 OS용 파일을 설치합니다.",
          "LLM 패널에서 설정을 열고 Ollama 또는 LM Studio 프리셋을 고르거나 API URL, 키, 모델명을 입력한 뒤 테스트하고 저장합니다.",
          "주제와 대상을 설명하는 프롬프트를 입력해 대본을 만들고 다듬습니다.",
          ".mp4 클립이 있는 폴더를 선택합니다.",
          "언어, 목소리, 말하기 속도를 고르고 미리 들어 봅니다.",
          "해상도(기본 1080×1920), 파일 이름, 출력 폴더를 정하고 렌더링을 시작합니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "**Windows:** 7, 8, 10, 11(x64). 설치 파일 106.8 MB.",
          "**macOS:** Intel 또는 Apple Silicon. 유니버설 DMG 267.4 MB.",
          "**Linux:** x64. AppImage 147.9 MB.",
          "**로컬 대본:** 모델은 Ollama나 LM Studio가 실행하므로 그 메모리가 앱과 별도로 필요합니다."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI 서비스: 클라우드와 로컬 대본 모델",
        "content": [
          "**앱에는 자체 모델이 없습니다. 대본용 LLM을 연결하고 음성에는 EdgeTTS를 씁니다.** 릴리스 1.5.0에서 30개 이상의 제공업체 프리셋이 추가되었고, DeepSeek, Qwen, Doubao, GLM, Kimi, OpenAI, Gemini가 언급됩니다.",
          "Ollama와 LM Studio 프리셋도 추가되어 로컬에서 운영하는 모델로 대본을 만들 수 있습니다."
        ],
        "columns": [
          "항목",
          "프로젝트의 설명"
        ],
        "rows": [
          {
            "항목": "대본용 LLM",
            "프로젝트의 설명": "OpenAI 호환 API 형식, 30개 이상의 제공업체 프리셋, 사용자 지정 엔드포인트"
          },
          {
            "항목": "로컬 모델",
            "프로젝트의 설명": "Ollama와 LM Studio 프리셋(릴리스 1.5.0)"
          },
          {
            "항목": "음성 해설",
            "프로젝트의 설명": "EdgeTTS. README에서 edge-tts 라이브러리를 소개"
          },
          {
            "항목": "영상 처리",
            "프로젝트의 설명": "웹사이트에 따르면 로컬 실행, GPU 렌더링도 언급"
          },
          {
            "항목": "네트워크 프록시",
            "프로젝트의 설명": "AI 요청, 음성 합성, 업데이트 확인, 공지에 적용"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "활용 예시",
        "items": [
          "**영상 시리즈.** 자동 일괄 렌더링을 켜면 파일에 번호를 붙이며 중지할 때까지 계속합니다.",
          "**직접 쓴 대본.** 대본 칸에 글이 있으면 모델을 부르지 않고 그대로 씁니다.",
          "**순서 고정.** 1.4.1부터 파일명 순서로 이어 붙일 수 있습니다(예: 01-, 02- 접두어)."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**형식 오류.** 사용자 가이드는 확장자가 소문자인 .mp4 파일을 요구합니다.",
          "**화면비 혼용.** 가이드에 따르면 검은 여백이나 잘림이 생길 수 있습니다.",
          "**음성 합성 실패.** EdgeTTS는 네트워크가 필요합니다. [사용자 보고](https://github.com/YILS-LIN/short-video-factory/issues/80)가 있었고 개발자는 최신 버전 업데이트를 안내했습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**무엇이 내 컴퓨터에 남는지는 선택한 대본 모델과 음성 서비스에 달려 있으며, 웹사이트와 저장소에서 개인정보 처리방침을 찾지 못했습니다.**"
        ],
        "items": [
          "웹사이트는 영상 처리가 로컬에서 실행되고, 설정한 AI 서비스는 해당 기능에 필요한 요청을 받는다고 설명합니다.",
          "클라우드 제공업체 프리셋에서는 프롬프트가 그 제공업체로 가고, Ollama나 LM Studio 프리셋에서는 직접 실행하는 로컬 서버로 갑니다.",
          "README에 언급된 edge-tts 라이브러리는 해당 README에 따르면 Microsoft Edge의 온라인 음성 합성 서비스 클라이언트이므로, 음성 해설용 텍스트가 컴퓨터 밖으로 나갈 수 있습니다.",
          "프록시 설정에 업데이트 확인과 공지가 포함되어 있어, 앱은 이를 위해서도 네트워크에 접속합니다.",
          "Shengsuan Yun(胜算云)은 후원사로 언급되며 내장 제공업체 프리셋이기도 합니다. README는 모델 API 플랫폼이라고 설명합니다.",
          "개발자는 회사 주소 없이 YILS-LIN으로 표기되어 있어 본사 소재 국가는 표시하지 않습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AI Short Video Factory와 대안 비교",
        "content": [
          "디렉터리에는 다음 영상 도구도 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "AI Short Video Factory",
            "이럴 때 선택": "내 클립으로 대본이 있는 숏폼 영상을 만드는 무료 데스크톱 앱이 필요할 때",
            "가격": "무료, AGPL-3.0"
          },
          {
            "도구": "[OpenShorts](/ko/power-local-llm/openshorts-review)",
            "이럴 때 선택": "긴 영상을 자막이 있는 세로형 클립으로 자르고 싶을 때(셀프 호스팅 또는 호스팅 서비스)",
            "가격": "셀프 호스팅 무료, 클라우드 유료"
          },
          {
            "도구": "[pyVideoTrans](/ko/power-local-llm/pyvideotrans-review)",
            "이럴 때 선택": "영상을 여러 언어로 번역하고 더빙하고 싶을 때",
            "가격": "무료, GPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "AI Short Video Factory는 무료입니까?",
            "a": "웹사이트와 README에 유료 플랜은 나와 있지 않습니다. 코드는 AGPL-3.0이고 프로젝트는 후원을 받습니다."
          },
          {
            "q": "로컬 AI 모델을 쓸 수 있습니까?",
            "a": "네, 대본에 쓸 수 있습니다. 1.5.0에서 로컬 모델용 Ollama·LM Studio 프리셋이 추가되었습니다. 음성은 EdgeTTS를 씁니다."
          },
          {
            "q": "어떤 플랫폼을 지원합니까?",
            "a": "다운로드 페이지에 따르면 Windows 7~11(x64), Intel 및 Apple Silicon macOS, Linux x64입니다."
          },
          {
            "q": "내 영상을 업로드합니까?",
            "a": "웹사이트는 영상 처리가 로컬에서 실행된다고 설명합니다. 대본 프롬프트와 음성 해설 텍스트는 사용자가 설정한 서비스로 전송되며, 개인정보 처리방침은 찾지 못했습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "AI Short Video Factory는 직접 가진 클립으로 숏폼 영상을 일괄 제작할 무료 데스크톱 도구를 원하고, 로컬 또는 클라우드 대본 모델을 고르고 싶은 크리에이터에게 맞습니다.",
          "사용 전에 확인하세요. 개인정보 처리방침이나 이용약관 페이지를 찾지 못했고, 음성은 온라인 서비스를 쓰며, 회사나 국가가 표기되어 있지 않습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[프로젝트 웹사이트](https://short-video-factory.yils.blog/en/) — 기능, 다운로드, 릴리스 기록.",
          "[다운로드 페이지](https://short-video-factory.yils.blog/en/download.html) — 플랫폼, 파일, 릴리스 노트.",
          "[GitHub](https://github.com/YILS-LIN/short-video-factory) — README와 라이선스.",
          "[Releases](https://github.com/YILS-LIN/short-video-factory/releases) — 버전 1.4.0~1.5.0.",
          "[edge-tts](https://github.com/rany2/edge-tts) — README에 언급된 음성 라이브러리의 README."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 LLM 이미지·영상 도구 비교](/ko/power-local-llm/local-llm-images-video-compared) — 영상·이미지 도구를 나란히 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
