// Phorminx Review: open-source Windows app for dictation, live meeting transcription and translation (speech recognition and Ollama models on the PC per the maker; MIT)
// Slug: phorminx-review
// Facts read 2026-12-24 from the official website phorminx.net (home, /privacy, /download, /benchmarks), the GitHub repository impossibleG/phorminx (README, LICENSE, GitHub API, releases v0.2.0-v0.2.10, commits)
// and impossibleg.org (organisation page, no address or country). Not hands-on tested, no network capture.
// Stale-project warning is OFF (release 0.2.10 on 2026-12-11, last push 2026-12-11).
// No HQ flag: no page read names a company, address, country or governing law.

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
    "heroImage": "/images/phorminx-review-hero-en.webp",
    "title": "Phorminx Review: Open-Source Windows Dictation and Meeting Notes",
    "seoTitle": "Phorminx Review: Open-Source Windows Dictation, MIT",
    "intro": "According to its maker, Phorminx is a local-first, open-source Windows app for dictation, live meeting transcription and translation, and searchable notes. Speech recognition runs on your PC, the maker says. This review covers features, limits and alternatives.",
    "metaDescription": "Phorminx is an MIT-licensed Windows app for dictation and meeting notes that, according to the maker, runs speech recognition on your PC. Limits, sources.",
    "twitterDescription": "Phorminx review: open-source Windows dictation and meeting transcription that, per the maker, runs speech models and Ollama on the PC. Alpha. Sources checked, not hands-on tested.",
    "audience": "Windows 10 and 11 users who want to dictate into any app or follow and translate meetings, and who want to know what the maker says about where audio and text are processed and where the limits are.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "phorminx review",
    "targetKeywords": [
      "phorminx review",
      "windows dictation app open source",
      "meeting transcription and translation windows",
      "whisper vosk ollama windows app",
      "phorminx dictation meetings"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**According to the maker, Phorminx is an open-source Windows app that turns speech into text in any app with a shortcut, transcribes and translates meetings, and runs speech recognition and its Ollama models on your PC.** It is alpha software for Windows 10 and 11 on x64 and is MIT-licensed. This review is based on the repository, the maker’s website and the release page, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Phorminx send my voice to the cloud?",
        "answer": "Not by default, according to the maker. The privacy page says audio is held in memory while it is transcribed and is not uploaded, and the README says speech recognition runs locally. Optional remote assistants, HTTP actions and the AI link send text to the destination you choose, and the README says they are not a local-only privacy guarantee. PromptQuorum did not inspect the traffic.",
        "bullets": [
          "MIT-licensed, according to the repository; the website calls Phorminx free and open source.",
          "Windows 10 (version 1809 or later) and Windows 11 on x64; the README calls it alpha software.",
          "Latest release read: 0.2.10, published on 11 December 2026."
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
        "label": "Get Phorminx",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What Phorminx Does",
        "anchor": "what-is-phorminx"
      },
      {
        "label": "Engines and Limits",
        "anchor": "engines-and-limits"
      },
      {
        "label": "Privacy, Consent and Limits",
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
            "text": "According to the maker, Phorminx is an open-source Windows app for dictation, live meeting transcription and translation, and searchable notes, with speech recognition on the PC."
          },
          {
            "type": "plain-terms",
            "text": "You press Ctrl+Alt+Space, choose Dictate, speak, and the text is typed into the app you were using; the README says meetings capture your microphone and the computer’s audio together and can be translated line by line."
          }
        ],
        "items": [
          "Engines, per the README: Vosk for Instant mode, Whisper for Accurate mode with optional Vulkan GPU use, and Ollama models for formatting, translation and the assistant.",
          "Privacy, according to the maker: speech recognition runs on the PC and audio is held in memory; remote assistants and HTTP actions are opt-in.",
          "Extras: a prompt library, investigations with screenshot OCR, and peer-to-peer messaging over Tor that is off by default.",
          "Requirements: Windows 10 (version 1809 or later) or Windows 11 on x64, several GB of disk for models; the README calls it alpha software.",
          "Latest release read: 0.2.10, published on 11 December 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Phorminx",
        "content": [
          "**Download Phorminx from the official website or from the GitHub release page.** The release carries a Phorminx-x64-setup.exe installer; according to the download page, alpha installers are not code-signed, so Windows SmartScreen may warn on first run, and the setup then downloads speech models and Ollama."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[phorminx.net](https://phorminx.net)"
          },
          {
            "Item": "Downloads (latest release)",
            "Link": "[Phorminx releases](https://github.com/impossibleG/phorminx/releases)"
          },
          {
            "Item": "Source code",
            "Link": "[Phorminx on GitHub](https://github.com/impossibleG/phorminx)"
          },
          {
            "Item": "Privacy page",
            "Link": "[Phorminx privacy page](https://phorminx.net/privacy)"
          },
          {
            "Item": "Getting started",
            "Link": "[Getting started guide](https://github.com/impossibleG/phorminx/blob/main/docs/GETTING-STARTED.md)"
          }
        ],
        "note": "The download page tells readers to run only installers from its own page or the GitHub releases, and it lists no checksums. According to the README, building from source is described in the [development guide](https://github.com/impossibleG/phorminx/blob/main/docs/DEVELOPMENT.md)."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Phorminx"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Phorminx": "0.2.10"
          },
          {
            "Attribute": "Released",
            "Phorminx": "11 December 2026"
          },
          {
            "Attribute": "Last commit",
            "Phorminx": "11 December 2026"
          },
          {
            "Attribute": "Licence",
            "Phorminx": "MIT, per the repository"
          },
          {
            "Attribute": "Platform",
            "Phorminx": "Windows 10 and 11, x64"
          },
          {
            "Attribute": "Processing",
            "Phorminx": "On the PC, per the maker"
          },
          {
            "Attribute": "Price",
            "Phorminx": "Free, per the maker"
          },
          {
            "Attribute": "Maker",
            "Phorminx": "Impossible G (website); no country named"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-phorminx",
        "title": "What Phorminx Does",
        "content": [
          "**Phorminx is a Windows app for dictation, meetings and notes: you press Ctrl+Alt+Space, speak, and the text is typed into the app you were using.** According to the README, live text shows in a status pill while you talk, hold-to-talk and toggle modes exist, and dictation history is kept for 7 days by default (1 day, 30 days, forever or off).",
          "Formatting runs through an Ollama model with strengths from Raw to Structured. A lexicon fixes names and jargon, app profiles set the style per program, and a prompt library stores named, versioned instructions that you insert with @. A review panel lets you edit, reformat or replace the last dictation.",
          "For meetings, the README says Phorminx captures your microphone and the computer’s audio together with timestamps, can show the original, a translation or both, and offers a side companion where you ask an assistant what you missed. Investigations collect clipboard text, screenshots read by OCR, links and voice notes as cards, and messaging over Tor is off by default."
        ]
      },
      "details": {
        "id": "engines-and-limits",
        "title": "Engines and Limits",
        "content": [
          "**Phorminx combines two speech engines with Ollama models for the text work.** According to the README, Instant mode uses Vosk for speed and Accurate mode uses Whisper, with an optional Vulkan GPU path; Ollama handles formatting, meeting translation and assistant commentary."
        ],
        "columns": [
          "Item",
          "What the project says",
          "Limit"
        ],
        "rows": [
          {
            "Item": "Speech engines",
            "What the project says": "Vosk (Instant), Whisper (Accurate), per README",
            "Limit": "Accuracy not tested here"
          },
          {
            "Item": "Languages",
            "What the project says": "Instant is English-only (benchmarks page)",
            "Limit": "No language list stated"
          },
          {
            "Item": "Formatting and translation",
            "What the project says": "Ollama models chosen in the app (README)",
            "Limit": "Depends on device and model"
          },
          {
            "Item": "Hardware",
            "What the project says": "Several GB of disk; Vulkan GPU optional",
            "Limit": "No RAM figure stated"
          },
          {
            "Item": "Platform",
            "What the project says": "Windows 10 (1809+) and 11, x64",
            "Limit": "No macOS, Linux or mobile app"
          },
          {
            "Item": "Installer",
            "What the project says": "Per-user; alpha builds not code-signed",
            "Limit": "SmartScreen may warn"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy, Consent and Limits",
        "content": [
          "**According to the maker, Phorminx does its speech work on the PC: the privacy page says audio is held in memory while it is transcribed and is not uploaded, and the README says speech recognition runs locally.** PromptQuorum did not inspect the traffic."
        ],
        "items": [
          "The README says the production capture path keeps audio in memory rather than saving recordings to disk. The website’s meetings section also mentions an encrypted recording that is run again for a final transcript; the pages do not explain how this fits together, so check what a saved meeting keeps.",
          "Optional remote features send text outside the PC. The AI link (off by default) sends transcript text to your own Claude or ChatGPT account through the Claude Code or Codex CLI, and remote assistant providers and HTTP actions send the configured context to the destination you pick. The README says these options are not a local-only privacy guarantee and that remote providers may charge and apply their own data policies.",
          "The maker describes other network use: model downloads, a daily update check against GitHub Releases that is on by default (signed metadata and installer hash checks; it can be turned off in Settings), and feedback that is sent only when you click Send. The privacy page says the website uses no cookies or analytics.",
          "Saved text lives in %LOCALAPPDATA%\\Phorminx, according to the README. Turning off dictation history does not delete saved meeting sessions, and investigations are kept until you delete them.",
          "Dictation and meeting capture handle what you and other people say. If you record calls or other people, you are responsible for getting consent and following the recording and privacy rules that apply to you. The pages PromptQuorum read do not address this, and this is not legal advice."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Phorminx vs. Alternatives",
        "content": [
          "These dictation and meeting tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price (per the makers)"
        ],
        "rows": [
          {
            "Tool": "Phorminx",
            "Pick it when": "You want dictation, live meeting transcription and translation in one open-source Windows app",
            "Price (per the makers)": "Free"
          },
          {
            "Tool": "[Handy](/power-local-llm/handy-review)",
            "Pick it when": "You want an open-source dictation app that also runs on Mac and Linux",
            "Price (per the makers)": "Free"
          },
          {
            "Tool": "[Note67](/power-local-llm/note67-review)",
            "Pick it when": "You want an open-source meeting-notes app for Windows and Mac",
            "Price (per the makers)": "Free"
          },
          {
            "Tool": "[Meetily](/power-local-llm/meetily-review)",
            "Pick it when": "You want a meeting assistant with speaker labels and Ollama summaries",
            "Price (per the makers)": "Freemium"
          },
          {
            "Tool": "[Superwhisper](/power-local-llm/superwhisper-review)",
            "Pick it when": "You want one dictation app across computers and phones, with optional cloud models",
            "Price (per the makers)": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Phorminx free?",
            "a": "Yes, according to the maker: the website calls it free and open source, and the repository carries the MIT licence for the original source. Third-party libraries, runtimes and downloaded models keep their own licences, and the README says remote providers you connect may charge for usage."
          },
          {
            "q": "Which Windows versions does Phorminx run on?",
            "a": "Windows 10 version 1809 or later and Windows 11, on x64, according to the download page. No macOS, Linux or mobile build is listed."
          },
          {
            "q": "Does Phorminx need Ollama?",
            "a": "No, according to the README: Ollama is optional and dictation works without AI formatting. The setup can install Ollama with a small formatting model, and meeting translation and the assistant’s automatic commentary use Ollama models."
          },
          {
            "q": "Does Phorminx work offline?",
            "a": "The maker says Phorminx does its work on your computer, but the setup first downloads models over the network, and update checks (daily by default), feedback and remote assistants also use it. The pages do not describe a tested offline mode, and PromptQuorum did not test one."
          },
          {
            "q": "Which languages does Phorminx support?",
            "a": "No full list is published. According to the maker’s benchmarks page, Instant mode (Vosk) is English-only, Accurate mode was checked on Portuguese, and the starter bundle is English. PromptQuorum did not test accuracy per language."
          },
          {
            "q": "Can I use Phorminx to record meetings or other people?",
            "a": "The pages PromptQuorum read do not address recording other people. Depending on where you live, recording a call can require everyone’s consent, so check the rules that apply to you. This is not legal advice."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Phorminx suits Windows users who want dictation, live meeting transcription and translation in one open-source app, with speech recognition on the PC, as the maker describes.",
          "The reservations: PromptQuorum did not test speed or accuracy; according to the README and the download page, the project is alpha software, the installer is not code-signed and the optional remote assistants and the AI link send text to third parties. It is also a few months old (the repository was created in September 2026, the first release followed in October), and the pages read name no company, address or country."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/impossibleG/phorminx) — README and licence.",
          "[Releases](https://github.com/impossibleG/phorminx/releases) — version 0.2.10 and download.",
          "[Website](https://phorminx.net) — features and the maker’s statements.",
          "[Privacy page](https://phorminx.net/privacy) — what is stored and every connection.",
          "[Download page](https://phorminx.net/download) — requirements and install notes.",
          "[Benchmarks page](https://phorminx.net/benchmarks) — the maker’s own quick check.",
          "[Impossible G](https://impossibleg.org) — the organisation behind the project."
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
    "heroImage": "/images/phorminx-review-hero-de.webp",
    "title": "Phorminx Test: Open-Source-Diktat und Meeting-Notizen für Windows",
    "seoTitle": "Phorminx Test: Open-Source-Diktat für Windows, MIT",
    "intro": "Laut Hersteller ist Phorminx eine Local-first-Open-Source-App für Windows mit Diktat, Live-Transkription und Übersetzung von Meetings sowie durchsuchbaren Notizen. Die Spracherkennung läuft nach Angaben des Herstellers auf Ihrem PC. Der Test behandelt Funktionen, Grenzen und Alternativen.",
    "metaDescription": "Phorminx: MIT-lizenzierte Windows-App für Diktat und Meeting-Notizen, die laut Hersteller die Spracherkennung auf Ihrem PC ausführt. Grenzen und Quellen.",
    "twitterDescription": "Phorminx im Test: Open-Source-Diktat und Meeting-Transkription für Windows, die laut Hersteller Sprachmodelle und Ollama auf dem PC nutzt. Alpha. Quellen geprüft, nicht praktisch getestet.",
    "audience": "Nutzer von Windows 10 und 11, die in jede App diktieren oder Meetings verfolgen und übersetzen möchten und wissen wollen, was der Hersteller dazu sagt, wo Audio und Text verarbeitet werden und wo die Grenzen liegen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "phorminx review",
    "targetKeywords": [
      "phorminx test",
      "open source diktier app windows",
      "meeting transkription übersetzung windows",
      "whisper vosk ollama windows app",
      "phorminx diktat meetings"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Laut Hersteller ist Phorminx eine Open-Source-App für Windows, die Sprache per Tastenkürzel in jeder App in Text umwandelt, Meetings transkribiert und übersetzt und die Spracherkennung sowie ihre Ollama-Modelle auf Ihrem PC ausführt.** Sie ist Alpha-Software für Windows 10 und 11 auf x64 und steht unter MIT-Lizenz. Dieser Test beruht auf dem Repository, der Website des Herstellers und der Release-Seite, nicht auf praktischem Testen.",
    "quickAnswerTop": {
      "de": {
        "question": "Sendet Phorminx meine Stimme in die Cloud?",
        "answer": "Laut Hersteller standardmäßig nicht. Die Datenschutzseite sagt, das Audio werde beim Transkribieren im Arbeitsspeicher gehalten und nicht hochgeladen, und die README sagt, die Spracherkennung laufe lokal. Optionale Remote-Assistenten, HTTP-Aktionen und der KI-Link senden Text an das von Ihnen gewählte Ziel; die README sagt, diese Optionen seien keine Datenschutzgarantie für rein lokale Nutzung. PromptQuorum hat den Datenverkehr nicht geprüft.",
        "bullets": [
          "Laut Repository unter MIT-Lizenz; die Website nennt Phorminx kostenlos und Open Source.",
          "Windows 10 (Version 1809 oder neuer) und Windows 11 auf x64; die README nennt es Alpha-Software.",
          "Gelesene aktuelle Version: 0.2.10, veröffentlicht am 11. Dezember 2026."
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
        "label": "Phorminx holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was Phorminx kann",
        "anchor": "what-is-phorminx"
      },
      {
        "label": "Engines und Grenzen",
        "anchor": "engines-and-limits"
      },
      {
        "label": "Datenschutz, Einwilligung und Grenzen",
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
            "text": "Laut Hersteller ist Phorminx eine Open-Source-App für Windows mit Diktat, Live-Transkription und Übersetzung von Meetings sowie durchsuchbaren Notizen, bei der die Spracherkennung auf dem PC läuft."
          },
          {
            "type": "plain-terms",
            "text": "Sie drücken Strg+Alt+Leertaste, wählen „Dictate“, sprechen, und der Text wird in die zuvor genutzte App getippt; laut README erfassen Meetings Mikrofon und Computer-Audio gemeinsam und können zeilenweise übersetzt werden."
          }
        ],
        "items": [
          "Engines laut README: Vosk im Modus „Instant“, Whisper im Modus „Accurate“ mit optionaler Vulkan-GPU-Nutzung und Ollama-Modelle für Formatierung, Übersetzung und Assistent.",
          "Datenschutz laut Hersteller: Die Spracherkennung läuft auf dem PC, das Audio bleibt im Arbeitsspeicher; Remote-Assistenten und HTTP-Aktionen sind optional.",
          "Extras: Prompt-Bibliothek, Recherche-Sammlungen mit Screenshot-OCR und Peer-to-Peer-Nachrichten über Tor, standardmäßig aus.",
          "Voraussetzungen: Windows 10 (Version 1809 oder neuer) oder Windows 11 auf x64, mehrere GB Speicher für Modelle; die README nennt es Alpha-Software.",
          "Gelesene aktuelle Version: 0.2.10, veröffentlicht am 11. Dezember 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Phorminx holen",
        "content": [
          "**Laden Sie Phorminx von der offiziellen Website oder von der GitHub-Release-Seite herunter.** Das Release enthält den Installer Phorminx-x64-setup.exe; laut Download-Seite sind Alpha-Installer nicht codesigniert, sodass Windows SmartScreen beim ersten Start warnen kann; das Setup lädt danach Sprachmodelle und Ollama herunter."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[phorminx.net](https://phorminx.net)"
          },
          {
            "Angebot": "Downloads (aktuelles Release)",
            "Link": "[Phorminx-Releases](https://github.com/impossibleG/phorminx/releases)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Phorminx auf GitHub](https://github.com/impossibleG/phorminx)"
          },
          {
            "Angebot": "Datenschutzseite",
            "Link": "[Phorminx-Datenschutzseite](https://phorminx.net/privacy)"
          },
          {
            "Angebot": "Erste Schritte",
            "Link": "[Einstiegsanleitung](https://github.com/impossibleG/phorminx/blob/main/docs/GETTING-STARTED.md)"
          }
        ],
        "note": "Die Download-Seite rät, nur Installer von der eigenen Seite oder aus den GitHub-Releases auszuführen, und nennt keine Prüfsummen. Laut README steht der Bau aus dem Quellcode im [Entwicklungsleitfaden](https://github.com/impossibleG/phorminx/blob/main/docs/DEVELOPMENT.md)."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Phorminx"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Phorminx": "0.2.10"
          },
          {
            "Merkmal": "Veröffentlicht",
            "Phorminx": "11. Dezember 2026"
          },
          {
            "Merkmal": "Letzter Commit",
            "Phorminx": "11. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Phorminx": "MIT, laut Repository"
          },
          {
            "Merkmal": "Plattform",
            "Phorminx": "Windows 10 und 11, x64"
          },
          {
            "Merkmal": "Verarbeitung",
            "Phorminx": "Auf dem PC, laut Hersteller"
          },
          {
            "Merkmal": "Preis",
            "Phorminx": "Kostenlos, laut Hersteller"
          },
          {
            "Merkmal": "Hersteller",
            "Phorminx": "Impossible G (Website); kein Land genannt"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-phorminx",
        "title": "Was Phorminx kann",
        "content": [
          "**Phorminx ist eine Windows-App für Diktat, Meetings und Notizen: Sie drücken Strg+Alt+Leertaste, sprechen, und der Text wird in die zuvor genutzte App getippt.** Laut README erscheint der Live-Text beim Sprechen in einer Statusanzeige, es gibt Halten-zum-Sprechen und einen Umschalt-Modus, und der Diktatverlauf wird standardmäßig 7 Tage gespeichert (1 Tag, 30 Tage, unbegrenzt oder aus).",
          "Die Formatierung läuft über ein Ollama-Modell mit Stufen von „Raw“ bis „Structured“. Ein Lexikon korrigiert Namen und Fachbegriffe, App-Profile legen den Stil pro Programm fest, und eine Prompt-Bibliothek speichert benannte, versionierte Anweisungen, die Sie mit @ einfügen. Im Prüfbereich können Sie das letzte Diktat bearbeiten, neu formatieren oder ersetzen.",
          "Für Meetings erfasst Phorminx laut README Mikrofon und Computer-Audio gemeinsam mit Zeitstempeln, zeigt Original, Übersetzung oder beides und bietet einen Begleiter am Rand, in dem ein Assistent beantwortet, was Sie verpasst haben. Recherche-Sammlungen halten Text aus der Zwischenablage, per OCR gelesene Screenshots, Links und Sprachnotizen als Karten fest; Nachrichten über Tor sind standardmäßig aus."
        ]
      },
      "details": {
        "id": "engines-and-limits",
        "title": "Engines und Grenzen",
        "content": [
          "**Phorminx kombiniert zwei Spracherkennungs-Engines mit Ollama-Modellen für die Textarbeit.** Laut README nutzt der Modus „Instant“ Vosk für Tempo und der Modus „Accurate“ Whisper, mit optionalem Vulkan-GPU-Pfad; Ollama übernimmt Formatierung, Meeting-Übersetzung und Assistenten-Kommentare."
        ],
        "columns": [
          "Punkt",
          "Laut Projekt",
          "Grenze"
        ],
        "rows": [
          {
            "Punkt": "Spracherkennung",
            "Laut Projekt": "Vosk (Instant), Whisper (Accurate), laut README",
            "Grenze": "Genauigkeit hier nicht getestet"
          },
          {
            "Punkt": "Sprachen",
            "Laut Projekt": "Instant nur Englisch (Benchmark-Seite)",
            "Grenze": "Keine Sprachliste genannt"
          },
          {
            "Punkt": "Formatierung und Übersetzung",
            "Laut Projekt": "Ollama-Modelle, in der App gewählt (README)",
            "Grenze": "Abhängig von Gerät und Modell"
          },
          {
            "Punkt": "Hardware",
            "Laut Projekt": "Mehrere GB Speicher; Vulkan-GPU optional",
            "Grenze": "Keine RAM-Angabe"
          },
          {
            "Punkt": "Plattform",
            "Laut Projekt": "Windows 10 (1809+) und 11, x64",
            "Grenze": "Kein macOS, Linux oder Mobil"
          },
          {
            "Punkt": "Installer",
            "Laut Projekt": "Pro Benutzer; Alpha-Builds nicht signiert",
            "Grenze": "SmartScreen kann warnen"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz, Einwilligung und Grenzen",
        "content": [
          "**Laut Hersteller erledigt Phorminx die Sprachverarbeitung auf dem PC: Die Datenschutzseite sagt, das Audio werde beim Transkribieren im Arbeitsspeicher gehalten und nicht hochgeladen, und die README sagt, die Spracherkennung laufe lokal.** PromptQuorum hat den Datenverkehr nicht geprüft."
        ],
        "items": [
          "Die README sagt, der Aufnahmepfad der Produktivversion halte Audio im Arbeitsspeicher, statt Aufnahmen auf die Festplatte zu schreiben. Der Meeting-Abschnitt der Website erwähnt zudem eine verschlüsselte Aufnahme, die für ein finales Transkript erneut verarbeitet wird; die Seiten erklären nicht, wie beides zusammenpasst; prüfen Sie daher, was ein gespeichertes Meeting enthält.",
          "Optionale Remote-Funktionen senden Text aus dem PC heraus. Der KI-Link (standardmäßig aus) sendet Transkripttext über die Claude-Code- oder Codex-CLI an Ihr eigenes Claude- oder ChatGPT-Konto, und Remote-Assistenten sowie HTTP-Aktionen senden den konfigurierten Kontext an das von Ihnen gewählte Ziel. Die README sagt, diese Optionen seien keine Datenschutzgarantie für rein lokale Nutzung und Remote-Anbieter könnten Kosten verlangen und eigene Datenrichtlinien anwenden.",
          "Der Hersteller beschreibt weitere Netzwerknutzung: Modell-Downloads, eine tägliche Update-Prüfung bei GitHub Releases, die standardmäßig aktiv ist (signierte Metadaten und Installer-Hashprüfung; in den Einstellungen abschaltbar), und Feedback, das nur beim Klick auf „Send“ gesendet wird. Laut Datenschutzseite verwendet die Website weder Cookies noch Analyse.",
          "Gespeicherter Text liegt laut README unter %LOCALAPPDATA%\\Phorminx. Das Abschalten des Diktatverlaufs löscht gespeicherte Meeting-Sitzungen nicht, und Recherche-Sammlungen bleiben bis zum Löschen erhalten.",
          "Diktat und Meeting-Aufnahme verarbeiten, was Sie und andere sagen. Wenn Sie Gespräche oder andere Personen aufzeichnen, sind Sie selbst dafür verantwortlich, Einwilligungen einzuholen und die für Sie geltenden Aufzeichnungs- und Datenschutzregeln einzuhalten. Die von PromptQuorum gelesenen Seiten gehen darauf nicht ein; dies ist keine Rechtsberatung."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Phorminx im Vergleich",
        "content": [
          "Diese Diktier- und Meeting-Tools stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen, wenn",
          "Preis (laut Herstellern)"
        ],
        "rows": [
          {
            "Tool": "Phorminx",
            "Wählen, wenn": "Sie Diktat, Live-Meeting-Transkription und Übersetzung in einer Open-Source-App für Windows wollen",
            "Preis (laut Herstellern)": "Kostenlos"
          },
          {
            "Tool": "[Handy](/de/power-local-llm/handy-review)",
            "Wählen, wenn": "Sie eine quelloffene Diktier-App wollen, die auch auf Mac und Linux läuft",
            "Preis (laut Herstellern)": "Kostenlos"
          },
          {
            "Tool": "[Note67](/de/power-local-llm/note67-review)",
            "Wählen, wenn": "Sie eine quelloffene Meeting-Notizen-App für Windows und Mac wollen",
            "Preis (laut Herstellern)": "Kostenlos"
          },
          {
            "Tool": "[Meetily](/de/power-local-llm/meetily-review)",
            "Wählen, wenn": "Sie einen Meeting-Assistenten mit Sprecherkennung und Ollama-Zusammenfassungen wollen",
            "Preis (laut Herstellern)": "Freemium"
          },
          {
            "Tool": "[Superwhisper](/de/power-local-llm/superwhisper-review)",
            "Wählen, wenn": "Sie eine Diktier-App für Computer und Smartphones mit optionalen Cloud-Modellen wollen",
            "Preis (laut Herstellern)": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Phorminx kostenlos?",
            "a": "Ja, laut Hersteller: Die Website nennt es kostenlos und Open Source, und das Repository trägt die MIT-Lizenz für den ursprünglichen Quellcode. Bibliotheken, Laufzeiten und heruntergeladene Modelle von Dritten behalten ihre eigenen Lizenzen, und laut README können verbundene Remote-Anbieter Nutzungsgebühren verlangen."
          },
          {
            "q": "Unter welchen Windows-Versionen läuft Phorminx?",
            "a": "Laut Download-Seite unter Windows 10 ab Version 1809 und Windows 11, jeweils auf x64. Ein Build für macOS, Linux oder Mobilgeräte wird nicht genannt."
          },
          {
            "q": "Braucht Phorminx Ollama?",
            "a": "Nein, laut README: Ollama ist optional, und das Diktat funktioniert auch ohne KI-Formatierung. Das Setup kann Ollama mit einem kleinen Formatierungsmodell installieren; Meeting-Übersetzung und die automatischen Kommentare des Assistenten nutzen Ollama-Modelle."
          },
          {
            "q": "Funktioniert Phorminx offline?",
            "a": "Der Hersteller sagt, Phorminx arbeite auf Ihrem Computer, doch das Setup lädt zuerst Modelle über das Netzwerk herunter, und Update-Prüfungen (standardmäßig täglich), Feedback und Remote-Assistenten nutzen es ebenfalls. Die Seiten beschreiben keinen getesteten Offline-Modus, und PromptQuorum hat keinen getestet."
          },
          {
            "q": "Welche Sprachen unterstützt Phorminx?",
            "a": "Eine vollständige Liste wird nicht veröffentlicht. Laut Benchmark-Seite des Herstellers ist der Modus „Instant“ (Vosk) nur Englisch, der Modus „Accurate“ wurde mit Portugiesisch geprüft, und das Starterpaket ist englisch. PromptQuorum hat die Genauigkeit je Sprache nicht getestet."
          },
          {
            "q": "Kann ich mit Phorminx Meetings oder andere Personen aufzeichnen?",
            "a": "Die von PromptQuorum gelesenen Seiten gehen auf das Aufzeichnen anderer Personen nicht ein. Je nach Wohnort kann die Aufzeichnung eines Gesprächs die Einwilligung aller Beteiligten erfordern; prüfen Sie daher die für Sie geltenden Regeln. Dies ist keine Rechtsberatung."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Phorminx passt zu Windows-Nutzern, die Diktat sowie Live-Transkription und Übersetzung von Meetings in einer Open-Source-App wollen, bei der die Spracherkennung auf dem PC läuft, wie der Hersteller es beschreibt.",
          "Die Vorbehalte: PromptQuorum hat Tempo und Genauigkeit nicht getestet; laut README und Download-Seite ist das Projekt Alpha-Software, der Installer nicht codesigniert, und die optionalen Remote-Assistenten und der KI-Link senden Text an Dritte. Hinzu kommt, dass das Projekt erst wenige Monate alt ist (das Repository entstand im September 2026, das erste Release folgte im Oktober) und die gelesenen Seiten weder Firma noch Adresse oder Land nennen."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/impossibleG/phorminx) — README und Lizenz.",
          "[Releases](https://github.com/impossibleG/phorminx/releases) — Version 0.2.10 und Download.",
          "[Website](https://phorminx.net) — Funktionen und Aussagen des Herstellers.",
          "[Datenschutzseite](https://phorminx.net/privacy) — was gespeichert wird und jede Verbindung.",
          "[Download-Seite](https://phorminx.net/download) — Voraussetzungen und Installationshinweise.",
          "[Benchmark-Seite](https://phorminx.net/benchmarks) — der eigene Kurztest des Herstellers.",
          "[Impossible G](https://impossibleg.org) — die Organisation hinter dem Projekt."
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
    "heroImage": "/images/phorminx-review-hero-es.webp",
    "title": "Reseña de Phorminx: dictado y notas de reuniones de código abierto para Windows",
    "seoTitle": "Reseña de Phorminx: dictado de código abierto, MIT",
    "intro": "Según su creador, Phorminx es una app de código abierto para Windows, con enfoque «local-first», para dictado, transcripción y traducción de reuniones en directo y notas con búsqueda. El reconocimiento de voz se ejecuta en tu PC, afirma el creador. Esta reseña cubre funciones, límites y alternativas.",
    "metaDescription": "Phorminx es una app de Windows con licencia MIT para dictado y reuniones que, según el creador, ejecuta el reconocimiento de voz en tu PC. Fuentes.",
    "twitterDescription": "Reseña de Phorminx: dictado y transcripción de reuniones de código abierto para Windows que, según el creador, usa modelos de voz y Ollama en el PC. Alfa. Fuentes revisadas, sin pruebas propias.",
    "audience": "Usuarios de Windows 10 y 11 que quieren dictar en cualquier app o seguir y traducir reuniones, y que quieren saber qué dice el creador sobre dónde se procesan el audio y el texto y cuáles son los límites.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "phorminx review",
    "targetKeywords": [
      "reseña phorminx",
      "app de dictado código abierto windows",
      "transcripción y traducción de reuniones windows",
      "app windows whisper vosk ollama",
      "phorminx dictado reuniones"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Según el creador, Phorminx es una app de código abierto para Windows que convierte la voz en texto en cualquier app con un atajo, transcribe y traduce reuniones y ejecuta el reconocimiento de voz y sus modelos de Ollama en tu PC.** Es software en fase alfa para Windows 10 y 11 en x64 y tiene licencia MIT. Esta reseña se basa en el repositorio, la web del creador y la página de versiones, no en pruebas propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Phorminx envía mi voz a la nube?",
        "answer": "No por defecto, según el creador. La página de privacidad dice que el audio se mantiene en memoria mientras se transcribe y no se sube, y el README dice que el reconocimiento de voz se ejecuta en local. Los asistentes remotos opcionales, las acciones HTTP y el enlace de IA envían texto al destino que elijas, y el README dice que esas opciones no son una garantía de privacidad solo local. PromptQuorum no inspeccionó el tráfico.",
        "bullets": [
          "Con licencia MIT, según el repositorio; la web llama a Phorminx gratuito y de código abierto.",
          "Windows 10 (versión 1809 o posterior) y Windows 11 en x64; el README lo llama software en fase alfa.",
          "Última versión leída: 0.2.10, publicada el 11 de diciembre de 2026."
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
        "label": "Obtener Phorminx",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace Phorminx",
        "anchor": "what-is-phorminx"
      },
      {
        "label": "Motores y límites",
        "anchor": "engines-and-limits"
      },
      {
        "label": "Privacidad, consentimiento y límites",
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
            "text": "Según el creador, Phorminx es una app de código abierto para Windows con dictado, transcripción y traducción de reuniones en directo y notas con búsqueda, con el reconocimiento de voz en el PC."
          },
          {
            "type": "plain-terms",
            "text": "Pulsas Ctrl+Alt+Espacio, eliges Dictate, hablas y el texto se escribe en la app que usabas; según el README, las reuniones capturan a la vez tu micrófono y el audio del equipo y pueden traducirse línea a línea."
          }
        ],
        "items": [
          "Motores, según el README: Vosk en el modo Instant, Whisper en el modo Accurate con uso opcional de GPU Vulkan, y modelos de Ollama para formato, traducción y asistente.",
          "Privacidad, según el creador: el reconocimiento de voz se ejecuta en el PC y el audio se mantiene en memoria; los asistentes remotos y las acciones HTTP son opcionales.",
          "Extras: biblioteca de prompts, investigaciones con OCR de capturas y mensajería entre pares por Tor, desactivada por defecto.",
          "Requisitos: Windows 10 (versión 1809 o posterior) o Windows 11 en x64 y varios GB de disco para modelos; el README lo llama software en fase alfa.",
          "Última versión leída: 0.2.10, publicada el 11 de diciembre de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener Phorminx",
        "content": [
          "**Descarga Phorminx desde la web oficial o desde la página de versiones de GitHub.** La versión incluye el instalador Phorminx-x64-setup.exe; según la página de descarga, los instaladores alfa no están firmados, por lo que Windows SmartScreen puede avisar al primer inicio, y el asistente de configuración descarga después modelos de voz y Ollama."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Web",
            "Enlace": "[phorminx.net](https://phorminx.net)"
          },
          {
            "Elemento": "Descargas (última versión)",
            "Enlace": "[Versiones de Phorminx](https://github.com/impossibleG/phorminx/releases)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Phorminx en GitHub](https://github.com/impossibleG/phorminx)"
          },
          {
            "Elemento": "Página de privacidad",
            "Enlace": "[Página de privacidad de Phorminx](https://phorminx.net/privacy)"
          },
          {
            "Elemento": "Primeros pasos",
            "Enlace": "[Guía de inicio](https://github.com/impossibleG/phorminx/blob/main/docs/GETTING-STARTED.md)"
          }
        ],
        "note": "La página de descarga indica ejecutar solo instaladores de su propia página o de las versiones de GitHub, y no lista sumas de comprobación. Según el README, compilar desde el código fuente se describe en la [guía de desarrollo](https://github.com/impossibleG/phorminx/blob/main/docs/DEVELOPMENT.md)."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Phorminx"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Phorminx": "0.2.10"
          },
          {
            "Atributo": "Publicada",
            "Phorminx": "11 de diciembre de 2026"
          },
          {
            "Atributo": "Último commit",
            "Phorminx": "11 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Phorminx": "MIT, según el repositorio"
          },
          {
            "Atributo": "Plataforma",
            "Phorminx": "Windows 10 y 11, x64"
          },
          {
            "Atributo": "Procesamiento",
            "Phorminx": "En el PC, según el creador"
          },
          {
            "Atributo": "Precio",
            "Phorminx": "Gratis, según el creador"
          },
          {
            "Atributo": "Creador",
            "Phorminx": "Impossible G (web); sin país indicado"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-phorminx",
        "title": "Qué hace Phorminx",
        "content": [
          "**Phorminx es una app de Windows para dictado, reuniones y notas: pulsas Ctrl+Alt+Espacio, hablas y el texto se escribe en la app que usabas.** Según el README, el texto en directo aparece en una píldora de estado mientras hablas, hay modos de mantener para hablar y de alternar, y el historial de dictados se conserva 7 días por defecto (1 día, 30 días, siempre o desactivado).",
          "El formato pasa por un modelo de Ollama con niveles de Raw a Structured. Un léxico corrige nombres y jerga, los perfiles por app fijan el estilo en cada programa y una biblioteca de prompts guarda instrucciones con nombre y versiones que insertas con @. Un panel de revisión permite editar, reformatear o reemplazar el último dictado.",
          "En reuniones, según el README, Phorminx captura a la vez tu micrófono y el audio del equipo con marcas de tiempo, puede mostrar el original, una traducción o ambos y ofrece un acompañante lateral donde un asistente responde qué te perdiste. Las investigaciones reúnen texto del portapapeles, capturas leídas con OCR, enlaces y notas de voz como tarjetas, y la mensajería por Tor está desactivada por defecto."
        ]
      },
      "details": {
        "id": "engines-and-limits",
        "title": "Motores y límites",
        "content": [
          "**Phorminx combina dos motores de voz con modelos de Ollama para el trabajo con el texto.** Según el README, el modo Instant usa Vosk por velocidad y el modo Accurate usa Whisper, con una ruta opcional de GPU Vulkan; Ollama se encarga del formato, la traducción de reuniones y los comentarios del asistente."
        ],
        "columns": [
          "Elemento",
          "Según el proyecto",
          "Límite"
        ],
        "rows": [
          {
            "Elemento": "Motores de voz",
            "Según el proyecto": "Vosk (Instant), Whisper (Accurate), según README",
            "Límite": "Precisión no probada aquí"
          },
          {
            "Elemento": "Idiomas",
            "Según el proyecto": "Instant solo inglés (página de benchmarks)",
            "Límite": "Sin lista de idiomas"
          },
          {
            "Elemento": "Formato y traducción",
            "Según el proyecto": "Modelos de Ollama elegidos en la app (README)",
            "Límite": "Depende del equipo y el modelo"
          },
          {
            "Elemento": "Hardware",
            "Según el proyecto": "Varios GB de disco; GPU Vulkan opcional",
            "Límite": "Sin cifra de RAM"
          },
          {
            "Elemento": "Plataforma",
            "Según el proyecto": "Windows 10 (1809+) y 11, x64",
            "Límite": "Sin macOS, Linux ni móvil"
          },
          {
            "Elemento": "Instalador",
            "Según el proyecto": "Por usuario; builds alfa sin firmar",
            "Límite": "SmartScreen puede avisar"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad, consentimiento y límites",
        "content": [
          "**Según el creador, Phorminx hace su trabajo de voz en el PC: la página de privacidad dice que el audio se mantiene en memoria mientras se transcribe y no se sube, y el README dice que el reconocimiento de voz se ejecuta en local.** PromptQuorum no inspeccionó el tráfico."
        ],
        "items": [
          "El README dice que la ruta de captura de producción mantiene el audio en memoria en lugar de guardar grabaciones en disco. La sección de reuniones de la web menciona además una grabación cifrada que se vuelve a procesar para una transcripción final; las páginas no explican cómo encaja una cosa con la otra, así que comprueba qué conserva una reunión guardada.",
          "Las funciones remotas opcionales envían texto fuera del PC. El enlace de IA (desactivado por defecto) envía el texto de la transcripción a tu propia cuenta de Claude o ChatGPT mediante la CLI de Claude Code o Codex, y los proveedores de asistente remoto y las acciones HTTP envían el contexto configurado al destino que elijas. El README dice que estas opciones no son una garantía de privacidad solo local y que los proveedores remotos pueden cobrar y aplicar sus propias políticas de datos.",
          "El creador describe otros usos de red: descargas de modelos, una comprobación diaria de actualizaciones en GitHub Releases activa por defecto (metadatos firmados y verificación del hash del instalador; se puede desactivar en Ajustes) y comentarios que solo se envían al pulsar Send. La página de privacidad dice que la web no usa cookies ni analítica.",
          "El texto guardado se encuentra en %LOCALAPPDATA%\\Phorminx, según el README. Desactivar el historial de dictados no borra las sesiones de reunión guardadas, y las investigaciones se conservan hasta que las borres.",
          "El dictado y la captura de reuniones procesan lo que tú y otras personas decís. Si grabas llamadas u otras personas, eres responsable de obtener el consentimiento y de cumplir las normas de grabación y privacidad que te apliquen. Las páginas que leyó PromptQuorum no tratan este tema, y esto no es asesoramiento jurídico."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Phorminx frente a alternativas",
        "content": [
          "Estas herramientas de dictado y reuniones también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela cuando",
          "Precio (según creadores)"
        ],
        "rows": [
          {
            "Herramienta": "Phorminx",
            "Elígela cuando": "Quieres dictado, transcripción de reuniones en directo y traducción en una sola app de código abierto para Windows",
            "Precio (según creadores)": "Gratis"
          },
          {
            "Herramienta": "[Handy](/es/power-local-llm/handy-review)",
            "Elígela cuando": "Quieres una app de dictado de código abierto que también funcione en Mac y Linux",
            "Precio (según creadores)": "Gratis"
          },
          {
            "Herramienta": "[Note67](/es/power-local-llm/note67-review)",
            "Elígela cuando": "Quieres una app de notas de reuniones de código abierto para Windows y Mac",
            "Precio (según creadores)": "Gratis"
          },
          {
            "Herramienta": "[Meetily](/es/power-local-llm/meetily-review)",
            "Elígela cuando": "Quieres un asistente de reuniones con etiquetas de hablante y resúmenes con Ollama",
            "Precio (según creadores)": "Freemium"
          },
          {
            "Herramienta": "[Superwhisper](/es/power-local-llm/superwhisper-review)",
            "Elígela cuando": "Quieres una app de dictado para ordenadores y móviles, con modelos en la nube opcionales",
            "Precio (según creadores)": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Phorminx es gratis?",
            "a": "Sí, según el creador: la web lo llama gratuito y de código abierto, y el repositorio incluye la licencia MIT para el código original. Las bibliotecas, entornos de ejecución y modelos descargados de terceros conservan sus propias licencias, y según el README los proveedores remotos que conectes pueden cobrar por el uso."
          },
          {
            "q": "¿En qué versiones de Windows funciona Phorminx?",
            "a": "En Windows 10 versión 1809 o posterior y en Windows 11, ambos en x64, según la página de descarga. No se indica ninguna versión para macOS, Linux ni móvil."
          },
          {
            "q": "¿Phorminx necesita Ollama?",
            "a": "No, según el README: Ollama es opcional y el dictado funciona sin formato con IA. El asistente de configuración puede instalar Ollama con un modelo de formato pequeño, y la traducción de reuniones y los comentarios automáticos del asistente usan modelos de Ollama."
          },
          {
            "q": "¿Phorminx funciona sin conexión?",
            "a": "El creador dice que Phorminx trabaja en tu ordenador, pero la configuración primero descarga modelos por la red, y las comprobaciones de actualizaciones (diarias por defecto), los comentarios y los asistentes remotos también la usan. Las páginas no describen un modo sin conexión probado, y PromptQuorum no probó ninguno."
          },
          {
            "q": "¿Qué idiomas admite Phorminx?",
            "a": "No se publica una lista completa. Según la página de benchmarks del creador, el modo Instant (Vosk) es solo en inglés, el modo Accurate se comprobó con portugués y el paquete inicial es en inglés. PromptQuorum no probó la precisión por idioma."
          },
          {
            "q": "¿Puedo usar Phorminx para grabar reuniones u otras personas?",
            "a": "Las páginas que leyó PromptQuorum no tratan la grabación de otras personas. Según dónde vivas, grabar una llamada puede requerir el consentimiento de todos, así que revisa las normas que te apliquen. Esto no es asesoramiento jurídico."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Phorminx encaja con usuarios de Windows que quieren dictado y transcripción y traducción de reuniones en directo en una sola app de código abierto, con el reconocimiento de voz en el PC, como describe el creador.",
          "Las reservas: PromptQuorum no probó la velocidad ni la precisión; según el README y la página de descarga, el proyecto es software en fase alfa, el instalador no está firmado y los asistentes remotos opcionales y el enlace de IA envían texto a terceros. Además, tiene pocos meses de vida (el repositorio se creó en septiembre de 2026 y la primera versión llegó en octubre) y las páginas leídas no nombran empresa, dirección ni país."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/impossibleG/phorminx) — README y licencia.",
          "[Releases](https://github.com/impossibleG/phorminx/releases) — versión 0.2.10 y descarga.",
          "[Web](https://phorminx.net) — funciones y declaraciones del creador.",
          "[Página de privacidad](https://phorminx.net/privacy) — qué se guarda y cada conexión.",
          "[Página de descarga](https://phorminx.net/download) — requisitos y notas de instalación.",
          "[Página de benchmarks](https://phorminx.net/benchmarks) — la comprobación rápida del propio creador.",
          "[Impossible G](https://impossibleg.org) — la organización detrás del proyecto."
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
    "heroImage": "/images/phorminx-review-hero-fr.webp",
    "title": "Test de Phorminx : dictée et notes de réunion open source pour Windows",
    "seoTitle": "Test de Phorminx : dictée open source pour Windows, MIT",
    "intro": "Selon son éditeur, Phorminx est une application Windows open source, « local-first », pour la dictée, la transcription et la traduction de réunions en direct et des notes consultables. La reconnaissance vocale s’exécute sur votre PC, affirme l’éditeur. Ce test couvre les fonctions, les limites et les alternatives.",
    "metaDescription": "Phorminx est une appli Windows sous licence MIT pour la dictée et les réunions qui, selon l’éditeur, exécute la reconnaissance vocale sur votre PC.",
    "twitterDescription": "Test de Phorminx : dictée et transcription de réunions open source pour Windows qui, selon l’éditeur, utilise des modèles vocaux et Ollama sur le PC. Alpha. Sources vérifiées, non testé en pratique.",
    "audience": "Utilisateurs de Windows 10 et 11 qui veulent dicter dans n’importe quelle appli ou suivre et traduire des réunions, et qui veulent savoir ce que dit l’éditeur sur le lieu de traitement de l’audio et du texte et sur les limites.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "phorminx review",
    "targetKeywords": [
      "test phorminx",
      "appli de dictée open source windows",
      "transcription et traduction de réunions windows",
      "appli windows whisper vosk ollama",
      "phorminx dictée réunions"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Selon l’éditeur, Phorminx est une appli Windows open source qui transforme la voix en texte dans n’importe quelle appli avec un raccourci, transcrit et traduit les réunions et exécute la reconnaissance vocale et ses modèles Ollama sur votre PC.** C’est un logiciel alpha pour Windows 10 et 11 en x64, sous licence MIT. Ce test s’appuie sur le dépôt, le site de l’éditeur et la page des versions, pas sur un test en pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "Phorminx envoie-t-il ma voix dans le cloud ?",
        "answer": "Pas par défaut, selon l’éditeur. La page de confidentialité indique que l’audio est conservé en mémoire pendant la transcription et n’est pas envoyé, et le README indique que la reconnaissance vocale s’exécute en local. Les assistants distants facultatifs, les actions HTTP et le lien IA envoient du texte vers la destination que vous choisissez, et le README précise que ces options ne garantissent pas une confidentialité purement locale. PromptQuorum n’a pas inspecté le trafic.",
        "bullets": [
          "Sous licence MIT selon le dépôt ; le site présente Phorminx comme gratuit et open source.",
          "Windows 10 (version 1809 ou ultérieure) et Windows 11 en x64 ; le README parle d’un logiciel alpha.",
          "Dernière version lue : 0.2.10, publiée le 11 décembre 2026."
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
        "label": "Obtenir Phorminx",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait Phorminx",
        "anchor": "what-is-phorminx"
      },
      {
        "label": "Moteurs et limites",
        "anchor": "engines-and-limits"
      },
      {
        "label": "Confidentialité, consentement et limites",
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
            "text": "Selon l’éditeur, Phorminx est une appli Windows open source de dictée, de transcription et de traduction de réunions en direct et de notes consultables, avec la reconnaissance vocale sur le PC."
          },
          {
            "type": "plain-terms",
            "text": "Vous appuyez sur Ctrl+Alt+Espace, choisissez Dictate, parlez, et le texte est saisi dans l’appli utilisée ; selon le README, les réunions capturent ensemble votre micro et l’audio de l’ordinateur et peuvent être traduites ligne par ligne."
          }
        ],
        "items": [
          "Moteurs, selon le README : Vosk en mode Instant, Whisper en mode Accurate avec GPU Vulkan facultatif, et modèles Ollama pour la mise en forme, la traduction et l’assistant.",
          "Confidentialité, selon l’éditeur : la reconnaissance vocale s’exécute sur le PC et l’audio reste en mémoire ; les assistants distants et les actions HTTP sont facultatifs.",
          "Extras : bibliothèque de prompts, enquêtes avec OCR de captures d’écran et messagerie pair à pair via Tor, désactivée par défaut.",
          "Prérequis : Windows 10 (version 1809 ou ultérieure) ou Windows 11 en x64, plusieurs Go de disque pour les modèles ; le README parle d’un logiciel alpha.",
          "Dernière version lue : 0.2.10, publiée le 11 décembre 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Phorminx",
        "content": [
          "**Téléchargez Phorminx depuis le site officiel ou depuis la page des versions GitHub.** La version fournit l’installeur Phorminx-x64-setup.exe ; selon la page de téléchargement, les installeurs alpha ne sont pas signés, si bien que Windows SmartScreen peut avertir au premier lancement, et l’assistant de configuration télécharge ensuite des modèles vocaux et Ollama."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[phorminx.net](https://phorminx.net)"
          },
          {
            "Élément": "Téléchargements (dernière version)",
            "Lien": "[Versions de Phorminx](https://github.com/impossibleG/phorminx/releases)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Phorminx sur GitHub](https://github.com/impossibleG/phorminx)"
          },
          {
            "Élément": "Page de confidentialité",
            "Lien": "[Page de confidentialité de Phorminx](https://phorminx.net/privacy)"
          },
          {
            "Élément": "Prise en main",
            "Lien": "[Guide de prise en main](https://github.com/impossibleG/phorminx/blob/main/docs/GETTING-STARTED.md)"
          }
        ],
        "note": "La page de téléchargement recommande de n’exécuter que des installeurs issus de sa propre page ou des versions GitHub, et n’indique aucune somme de contrôle. Selon le README, la compilation depuis les sources est décrite dans le [guide de développement](https://github.com/impossibleG/phorminx/blob/main/docs/DEVELOPMENT.md)."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Phorminx"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Phorminx": "0.2.10"
          },
          {
            "Critère": "Publiée le",
            "Phorminx": "11 décembre 2026"
          },
          {
            "Critère": "Dernier commit",
            "Phorminx": "11 décembre 2026"
          },
          {
            "Critère": "Licence",
            "Phorminx": "MIT, selon le dépôt"
          },
          {
            "Critère": "Plateforme",
            "Phorminx": "Windows 10 et 11, x64"
          },
          {
            "Critère": "Traitement",
            "Phorminx": "Sur le PC, selon l’éditeur"
          },
          {
            "Critère": "Prix",
            "Phorminx": "Gratuit, selon l’éditeur"
          },
          {
            "Critère": "Éditeur",
            "Phorminx": "Impossible G (site) ; aucun pays indiqué"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-phorminx",
        "title": "Ce que fait Phorminx",
        "content": [
          "**Phorminx est une appli Windows pour la dictée, les réunions et les notes : vous appuyez sur Ctrl+Alt+Espace, vous parlez, et le texte est saisi dans l’appli utilisée.** Selon le README, le texte en direct s’affiche dans une pastille d’état pendant que vous parlez, il existe un mode maintenir pour parler et un mode bascule, et l’historique des dictées est conservé 7 jours par défaut (1 jour, 30 jours, sans limite ou désactivé).",
          "La mise en forme passe par un modèle Ollama, avec des niveaux de Raw à Structured. Un lexique corrige les noms et le jargon, des profils par appli définissent le style selon le programme, et une bibliothèque de prompts conserve des instructions nommées et versionnées que vous insérez avec @. Un panneau de relecture permet de modifier, remettre en forme ou remplacer la dernière dictée.",
          "Pour les réunions, selon le README, Phorminx capture ensemble votre micro et l’audio de l’ordinateur avec des horodatages, peut afficher l’original, une traduction ou les deux, et propose un compagnon latéral où un assistant répond à ce que vous avez manqué. Les enquêtes rassemblent texte du presse-papiers, captures lues par OCR, liens et notes vocales sous forme de cartes, et la messagerie via Tor est désactivée par défaut."
        ]
      },
      "details": {
        "id": "engines-and-limits",
        "title": "Moteurs et limites",
        "content": [
          "**Phorminx associe deux moteurs vocaux à des modèles Ollama pour le travail sur le texte.** Selon le README, le mode Instant utilise Vosk pour la vitesse et le mode Accurate utilise Whisper, avec une voie GPU Vulkan facultative ; Ollama gère la mise en forme, la traduction des réunions et les commentaires de l’assistant."
        ],
        "columns": [
          "Élément",
          "Selon le projet",
          "Limite"
        ],
        "rows": [
          {
            "Élément": "Moteurs vocaux",
            "Selon le projet": "Vosk (Instant), Whisper (Accurate), selon README",
            "Limite": "Précision non testée ici"
          },
          {
            "Élément": "Langues",
            "Selon le projet": "Instant : anglais seulement (page benchmarks)",
            "Limite": "Aucune liste de langues"
          },
          {
            "Élément": "Mise en forme et traduction",
            "Selon le projet": "Modèles Ollama choisis dans l’appli (README)",
            "Limite": "Dépend du PC et du modèle"
          },
          {
            "Élément": "Matériel",
            "Selon le projet": "Plusieurs Go de disque ; GPU Vulkan facultatif",
            "Limite": "Aucune valeur de RAM"
          },
          {
            "Élément": "Plateforme",
            "Selon le projet": "Windows 10 (1809+) et 11, x64",
            "Limite": "Pas de macOS, Linux ni mobile"
          },
          {
            "Élément": "Installeur",
            "Selon le projet": "Par utilisateur ; builds alpha non signés",
            "Limite": "SmartScreen peut avertir"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité, consentement et limites",
        "content": [
          "**Selon l’éditeur, Phorminx effectue son travail vocal sur le PC : la page de confidentialité indique que l’audio est conservé en mémoire pendant la transcription et n’est pas envoyé, et le README indique que la reconnaissance vocale s’exécute en local.** PromptQuorum n’a pas inspecté le trafic."
        ],
        "items": [
          "Le README indique que le chemin de capture de production garde l’audio en mémoire plutôt que d’enregistrer sur disque. La section réunions du site mentionne en outre un enregistrement chiffré retraité pour une transcription finale ; les pages n’expliquent pas comment les deux s’articulent, vérifiez donc ce que conserve une réunion enregistrée.",
          "Les fonctions distantes facultatives envoient du texte hors du PC. Le lien IA (désactivé par défaut) envoie le texte de la transcription à votre propre compte Claude ou ChatGPT via la CLI Claude Code ou Codex, et les fournisseurs d’assistant distant et les actions HTTP envoient le contexte configuré vers la destination choisie. Le README précise que ces options ne garantissent pas une confidentialité purement locale et que les fournisseurs distants peuvent facturer et appliquer leurs propres politiques de données.",
          "L’éditeur décrit d’autres usages du réseau : téléchargements de modèles, une vérification quotidienne des mises à jour auprès de GitHub Releases, activée par défaut (métadonnées signées et contrôle du hash de l’installeur ; désactivable dans les Paramètres), et un retour d’expérience envoyé seulement au clic sur Send. La page de confidentialité indique que le site n’utilise ni cookies ni outil d’analyse.",
          "Selon le README, le texte enregistré se trouve dans %LOCALAPPDATA%\\Phorminx. Désactiver l’historique des dictées ne supprime pas les sessions de réunion enregistrées, et les enquêtes sont conservées jusqu’à leur suppression.",
          "La dictée et la capture de réunions traitent ce que vous et d’autres personnes dites. Si vous enregistrez des appels ou d’autres personnes, il vous incombe d’obtenir leur consentement et de respecter les règles d’enregistrement et de confidentialité qui s’appliquent à vous. Les pages lues par PromptQuorum n’abordent pas ce point, et ceci n’est pas un conseil juridique."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Phorminx face aux alternatives",
        "content": [
          "Ces outils de dictée et de réunion figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix (selon les éditeurs)"
        ],
        "rows": [
          {
            "Outil": "Phorminx",
            "À choisir si": "Vous voulez dictée, transcription de réunions en direct et traduction dans une seule appli Windows open source",
            "Prix (selon les éditeurs)": "Gratuit"
          },
          {
            "Outil": "[Handy](/fr/power-local-llm/handy-review)",
            "À choisir si": "Vous voulez une appli de dictée open source qui fonctionne aussi sur Mac et Linux",
            "Prix (selon les éditeurs)": "Gratuit"
          },
          {
            "Outil": "[Note67](/fr/power-local-llm/note67-review)",
            "À choisir si": "Vous voulez une appli de notes de réunion open source pour Windows et Mac",
            "Prix (selon les éditeurs)": "Gratuit"
          },
          {
            "Outil": "[Meetily](/fr/power-local-llm/meetily-review)",
            "À choisir si": "Vous voulez un assistant de réunion avec étiquettes de locuteur et résumés Ollama",
            "Prix (selon les éditeurs)": "Freemium"
          },
          {
            "Outil": "[Superwhisper](/fr/power-local-llm/superwhisper-review)",
            "À choisir si": "Vous voulez une appli de dictée pour ordinateurs et téléphones, avec modèles cloud facultatifs",
            "Prix (selon les éditeurs)": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Phorminx est-il gratuit ?",
            "a": "Oui, selon l’éditeur : le site le présente comme gratuit et open source, et le dépôt porte la licence MIT pour le code d’origine. Les bibliothèques, environnements d’exécution et modèles tiers téléchargés gardent leurs propres licences, et selon le README les fournisseurs distants que vous connectez peuvent facturer l’usage."
          },
          {
            "q": "Sur quelles versions de Windows Phorminx fonctionne-t-il ?",
            "a": "Sur Windows 10 version 1809 ou ultérieure et sur Windows 11, tous deux en x64, selon la page de téléchargement. Aucune version pour macOS, Linux ou mobile n’est indiquée."
          },
          {
            "q": "Phorminx a-t-il besoin d’Ollama ?",
            "a": "Non, selon le README : Ollama est facultatif et la dictée fonctionne sans mise en forme par IA. L’assistant de configuration peut installer Ollama avec un petit modèle de mise en forme, et la traduction des réunions et les commentaires automatiques de l’assistant utilisent des modèles Ollama."
          },
          {
            "q": "Phorminx fonctionne-t-il hors ligne ?",
            "a": "L’éditeur dit que Phorminx travaille sur votre ordinateur, mais la configuration télécharge d’abord des modèles par le réseau, et les vérifications de mises à jour (quotidiennes par défaut), les retours d’expérience et les assistants distants l’utilisent aussi. Les pages ne décrivent pas de mode hors ligne testé, et PromptQuorum n’en a pas testé."
          },
          {
            "q": "Quelles langues Phorminx prend-il en charge ?",
            "a": "Aucune liste complète n’est publiée. Selon la page de benchmarks de l’éditeur, le mode Instant (Vosk) ne gère que l’anglais, le mode Accurate a été vérifié sur le portugais, et le pack de départ est en anglais. PromptQuorum n’a pas testé la précision par langue."
          },
          {
            "q": "Puis-je utiliser Phorminx pour enregistrer des réunions ou d’autres personnes ?",
            "a": "Les pages lues par PromptQuorum n’abordent pas l’enregistrement d’autres personnes. Selon l’endroit où vous vivez, enregistrer un appel peut exiger le consentement de tous ; vérifiez donc les règles qui s’appliquent à vous. Ceci n’est pas un conseil juridique."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Phorminx convient aux utilisateurs de Windows qui veulent dictée ainsi que transcription et traduction de réunions en direct dans une seule appli open source, avec la reconnaissance vocale sur le PC, comme le décrit l’éditeur.",
          "Les réserves : PromptQuorum n’a testé ni la vitesse ni la précision ; selon le README et la page de téléchargement, le projet est un logiciel alpha, l’installeur n’est pas signé et les assistants distants facultatifs et le lien IA envoient du texte à des tiers. Il date en outre de quelques mois (dépôt créé en septembre 2026, première version en octobre), et les pages lues ne nomment ni entreprise, ni adresse, ni pays."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/impossibleG/phorminx) — README et licence.",
          "[Releases](https://github.com/impossibleG/phorminx/releases) — version 0.2.10 et téléchargement.",
          "[Site web](https://phorminx.net) — fonctions et déclarations de l’éditeur.",
          "[Page de confidentialité](https://phorminx.net/privacy) — ce qui est enregistré et chaque connexion.",
          "[Page de téléchargement](https://phorminx.net/download) — prérequis et notes d’installation.",
          "[Page de benchmarks](https://phorminx.net/benchmarks) — le test rapide de l’éditeur lui-même.",
          "[Impossible G](https://impossibleg.org) — l’organisation derrière le projet."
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
    "heroImage": "/images/phorminx-review-hero-ja.webp",
    "title": "Phorminxレビュー：Windows向けオープンソースの音声入力・会議ノート",
    "seoTitle": "Phorminxレビュー：Windows向け音声入力、MIT",
    "intro": "開発元によると、Phorminxは音声入力、会議のライブ文字起こしと翻訳、検索できるノートを備えた、Windows向けのローカルファーストなオープンソースアプリです。音声認識はPC上で動作すると開発元は説明しています。このレビューでは機能、限界、代替ツールを扱います。",
    "metaDescription": "Phorminxは音声入力と会議ノート向けのMITライセンスのWindowsアプリで、開発元によると音声認識をPC上で実行します。限界と出典を解説します。",
    "twitterDescription": "Phorminxレビュー：開発元によると音声モデルとOllamaをPC上で使う、Windows向けオープンソースの音声入力・会議文字起こし。アルファ版。出典確認済み、実機検証なし。",
    "audience": "Windows 10/11で、どのアプリにも音声入力したい、または会議を追って翻訳したい方。音声とテキストをどこで処理するかについて開発元が何を説明しているか、限界はどこかを知りたい方向けです。",
    "readTime": "読了6分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "phorminx review",
    "targetKeywords": [
      "phorminx レビュー",
      "windows 音声入力 オープンソース",
      "会議 文字起こし 翻訳 windows",
      "whisper vosk ollama windows アプリ",
      "phorminx 音声入力 会議"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**開発元によると、Phorminxはショートカットでどのアプリにも音声をテキスト入力し、会議を文字起こし・翻訳し、音声認識とOllamaモデルをPC上で実行する、オープンソースのWindowsアプリです。** Windows 10/11（x64）向けのアルファ版で、MITライセンスです。このレビューはリポジトリ、開発元のウェブサイト、リリースページに基づいており、実機での検証は行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Phorminxは音声をクラウドに送りますか？",
        "answer": "開発元によると、既定では送りません。プライバシーのページには、音声は文字起こし中メモリ上に保持されアップロードされないとあり、READMEには音声認識はローカルで動作するとあります。オプションのリモートアシスタント、HTTPアクション、AIリンクは、選んだ送信先へテキストを送り、READMEはこれらを「ローカルのみのプライバシー保証ではない」としています。PromptQuorumは通信を検査していません。",
        "bullets": [
          "リポジトリによるとMITライセンス。ウェブサイトはPhorminxを無料のオープンソースとしています。",
          "Windows 10（バージョン1809以降）とWindows 11のx64。READMEはアルファ版ソフトウェアとしています。",
          "確認した最新リリース：0.2.10、2026年12月11日公開。"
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
        "label": "Phorminxの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "Phorminxでできること",
        "anchor": "what-is-phorminx"
      },
      {
        "label": "エンジンと限界",
        "anchor": "engines-and-limits"
      },
      {
        "label": "プライバシー、同意、限界",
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
            "text": "開発元によると、Phorminxは音声入力、会議のライブ文字起こしと翻訳、検索できるノートを備え、音声認識をPC上で行うWindows向けオープンソースアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "Ctrl+Alt+Spaceを押してDictateを選び、話すと、使っていたアプリにテキストが入力されます。READMEによると、会議ではマイクとコンピューターの音声を同時に取り込み、行ごとに翻訳できます。"
          }
        ],
        "items": [
          "READMEによるエンジン：InstantモードはVosk、AccurateモードはWhisper（Vulkan GPUは任意）、整形・翻訳・アシスタントにはOllamaモデルを使用。",
          "開発元の説明によるプライバシー：音声認識はPC上で動作し、音声はメモリ上に保持。リモートアシスタントとHTTPアクションは任意です。",
          "追加機能：プロンプトライブラリ、スクリーンショットOCR付きの調査ノート、既定でオフのTor経由P2Pメッセージ。",
          "要件：Windows 10（バージョン1809以降）またはWindows 11のx64、モデル用に数GBのディスク。READMEはアルファ版としています。",
          "確認した最新リリース：0.2.10、2026年12月11日公開。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Phorminxの入手",
        "content": [
          "**Phorminxは公式サイトまたはGitHubのリリースページから入手できます。** リリースにはPhorminx-x64-setup.exeがあり、ダウンロードページによるとアルファ版のインストーラーはコード署名されていないため、初回起動時にWindows SmartScreenが警告することがあります。セットアップでは続いて音声モデルとOllamaをダウンロードします。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[phorminx.net](https://phorminx.net)"
          },
          {
            "項目": "ダウンロード（最新リリース）",
            "リンク": "[Phorminxのリリース](https://github.com/impossibleG/phorminx/releases)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのPhorminx](https://github.com/impossibleG/phorminx)"
          },
          {
            "項目": "プライバシーのページ",
            "リンク": "[Phorminxのプライバシーのページ](https://phorminx.net/privacy)"
          },
          {
            "項目": "はじめに",
            "リンク": "[スタートガイド](https://github.com/impossibleG/phorminx/blob/main/docs/GETTING-STARTED.md)"
          }
        ],
        "note": "ダウンロードページは、自サイトまたはGitHubリリースのインストーラーだけを実行するよう案内しており、チェックサムは掲載していません。READMEによると、ソースからのビルドは[開発ガイド](https://github.com/impossibleG/phorminx/blob/main/docs/DEVELOPMENT.md)に記載されています。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Phorminx"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Phorminx": "0.2.10"
          },
          {
            "項目": "公開日",
            "Phorminx": "2026年12月11日"
          },
          {
            "項目": "最終コミット",
            "Phorminx": "2026年12月11日"
          },
          {
            "項目": "ライセンス",
            "Phorminx": "MIT（リポジトリによる）"
          },
          {
            "項目": "対応環境",
            "Phorminx": "Windows 10/11、x64"
          },
          {
            "項目": "処理",
            "Phorminx": "PC上（開発元の説明）"
          },
          {
            "項目": "価格",
            "Phorminx": "無料（開発元の説明）"
          },
          {
            "項目": "開発元",
            "Phorminx": "Impossible G（サイトより）、国の記載なし"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-phorminx",
        "title": "Phorminxでできること",
        "content": [
          "**Phorminxは音声入力、会議、ノートのためのWindowsアプリです。Ctrl+Alt+Spaceを押して話すと、使っていたアプリにテキストが入力されます。** READMEによると、話している間はステータス表示にライブテキストが出て、押している間だけ話すモードと切り替えモードがあり、音声入力の履歴は既定で7日間保存されます（1日、30日、無期限、オフから選択）。",
          "整形はOllamaモデルで行い、強さはRawからStructuredまであります。辞書で名前や専門用語を直し、アプリ別プロファイルでプログラムごとにスタイルを指定でき、プロンプトライブラリには名前・バージョン付きの指示を保存して@で挿入できます。レビューパネルでは直前の音声入力の編集、再整形、置き換えができます。",
          "会議では、READMEによると、マイクとコンピューターの音声をタイムスタンプ付きで同時に取り込み、原文・翻訳・両方を表示でき、聞き逃した内容をアシスタントに尋ねるサイドコンパニオンがあります。調査ノートはクリップボードのテキスト、OCRで読み取ったスクリーンショット、リンク、音声メモをカードにまとめ、Tor経由のメッセージは既定でオフです。"
        ]
      },
      "details": {
        "id": "engines-and-limits",
        "title": "エンジンと限界",
        "content": [
          "**Phorminxは2つの音声認識エンジンと、テキスト処理用のOllamaモデルを組み合わせています。** READMEによると、Instantモードは速度重視でVosk、AccurateモードはWhisperを使い、Vulkan GPU経由は任意です。整形、会議翻訳、アシスタントのコメントはOllamaが担当します。"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明",
          "限界"
        ],
        "rows": [
          {
            "項目": "音声エンジン",
            "プロジェクトの説明": "Vosk（Instant）、Whisper（Accurate）（README）",
            "限界": "精度は未検証"
          },
          {
            "項目": "言語",
            "プロジェクトの説明": "Instantは英語のみ（ベンチマークページ）",
            "限界": "言語一覧の記載なし"
          },
          {
            "項目": "整形と翻訳",
            "プロジェクトの説明": "アプリ内で選ぶOllamaモデル（README）",
            "限界": "PCとモデルに依存"
          },
          {
            "項目": "ハードウェア",
            "プロジェクトの説明": "モデル用に数GB、Vulkan GPUは任意",
            "限界": "RAMの記載なし"
          },
          {
            "項目": "対応環境",
            "プロジェクトの説明": "Windows 10（1809以降）/11、x64",
            "限界": "macOS・Linux・モバイルなし"
          },
          {
            "項目": "インストーラー",
            "プロジェクトの説明": "ユーザー単位、アルファ版は未署名",
            "限界": "SmartScreenが警告する場合"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシー、同意、限界",
        "content": [
          "**開発元によると、Phorminxは音声処理をPC上で行います。プライバシーのページには、音声は文字起こし中メモリ上に保持されアップロードされないとあり、READMEには音声認識はローカルで動作するとあります。** PromptQuorumは通信を検査していません。"
        ],
        "items": [
          "READMEによると、製品版の取り込み経路は録音をディスクに保存せず、音声をメモリ上に保持します。一方、ウェブサイトの会議の説明には、最終的な文字起こしのために暗号化された録音を再処理するとの記載もあり、READMEの記述とどう両立するかは説明されていません。保存した会議に何が残るかは各自で確認してください。",
          "オプションのリモート機能はテキストをPCの外へ送ります。AIリンク（既定でオフ）は、Claude CodeまたはCodexのCLI経由で、文字起こしテキストをご自身のClaudeまたはChatGPTアカウントへ送ります。リモートアシスタントプロバイダーとHTTPアクションは、設定した内容を選んだ送信先へ送ります。READMEは、これらがローカルのみのプライバシー保証ではなく、リモートの提供元が課金や独自のデータポリシーを適用する場合があると述べています。",
          "開発元が説明するその他の通信：モデルのダウンロード、既定で有効なGitHub Releasesへの1日1回の更新確認（署名付きメタデータとインストーラーのハッシュ確認、設定でオフ可能）、Sendをクリックしたときだけ送られるフィードバック。プライバシーのページによると、ウェブサイトはCookieや解析を使用していません。",
          "READMEによると、保存されたテキストは %LOCALAPPDATA%\\Phorminx にあります。音声入力の履歴をオフにしても保存済みの会議セッションは削除されず、調査ノートは削除するまで残ります。",
          "音声入力と会議の取り込みは、あなたと他の人が話した内容を扱います。通話や他の人を録音する場合は、同意を得ること、および適用される録音とプライバシーの規則に従うことは利用者の責任です。PromptQuorumが読んだページはこの点に触れておらず、これは法的助言ではありません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Phorminxと代替ツールの比較",
        "content": [
          "ディレクトリには次の音声入力・会議ツールもあります。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "価格（各開発元の説明）"
        ],
        "rows": [
          {
            "ツール": "Phorminx",
            "向いている場合": "音声入力と会議のライブ文字起こし・翻訳を1つのオープンソースWindowsアプリでまとめたい",
            "価格（各開発元の説明）": "無料"
          },
          {
            "ツール": "[Handy](/ja/power-local-llm/handy-review)",
            "向いている場合": "MacやLinuxでも使えるオープンソースの音声入力アプリがほしい",
            "価格（各開発元の説明）": "無料"
          },
          {
            "ツール": "[Note67](/ja/power-local-llm/note67-review)",
            "向いている場合": "WindowsとMacで使えるオープンソースの会議ノートアプリがほしい",
            "価格（各開発元の説明）": "無料"
          },
          {
            "ツール": "[Meetily](/ja/power-local-llm/meetily-review)",
            "向いている場合": "話者ラベルとOllamaによる要約付きの会議アシスタントがほしい",
            "価格（各開発元の説明）": "フリーミアム"
          },
          {
            "ツール": "[Superwhisper](/ja/power-local-llm/superwhisper-review)",
            "向いている場合": "PCとスマートフォンで使える、クラウドモデルも選べる音声入力アプリがほしい",
            "価格（各開発元の説明）": "フリーミアム"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Phorminxは無料ですか？",
            "a": "開発元によると無料です。ウェブサイトは無料のオープンソースとしており、リポジトリはオリジナルのソースにMITライセンスを付しています。第三者のライブラリ、ランタイム、ダウンロードしたモデルはそれぞれのライセンスに従い、READMEによると、接続するリモートの提供元は利用料を課す場合があります。"
          },
          {
            "q": "PhorminxはどのWindowsで動きますか？",
            "a": "ダウンロードページによると、Windows 10バージョン1809以降とWindows 11のx64です。macOS、Linux、モバイル向けのビルドは記載されていません。"
          },
          {
            "q": "PhorminxにOllamaは必要ですか？",
            "a": "READMEによると不要です。Ollamaは任意で、AI整形なしでも音声入力は使えます。セットアップでは小さな整形モデルとともにOllamaをインストールでき、会議翻訳とアシスタントの自動コメントにはOllamaモデルを使います。"
          },
          {
            "q": "Phorminxはオフラインで使えますか？",
            "a": "開発元はPhorminxがPC上で処理すると説明していますが、セットアップではまずネットワーク経由でモデルをダウンロードし、更新確認（既定で毎日）、フィードバック、リモートアシスタントもネットワークを使います。各ページにオフラインモードの検証結果はなく、PromptQuorumも検証していません。"
          },
          {
            "q": "Phorminxはどの言語に対応していますか？",
            "a": "完全な一覧は公開されていません。開発元のベンチマークページによると、Instantモード（Vosk）は英語のみで、Accurateモードはポルトガル語で確認され、スターターバンドルは英語です。PromptQuorumは言語別の精度を検証していません。"
          },
          {
            "q": "Phorminxで会議や他の人を録音してもよいですか？",
            "a": "PromptQuorumが読んだページは、他の人の録音について触れていません。お住まいの地域によっては通話の録音に全員の同意が必要な場合があるため、適用される規則を確認してください。これは法的助言ではありません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Phorminxは、音声入力と会議のライブ文字起こし・翻訳を、開発元の説明どおり音声認識をPC上で行う1つのオープンソースアプリでまとめたいWindowsユーザーに向いています。",
          "留意点：PromptQuorumは速度と精度を検証していません。READMEとダウンロードページによると、プロジェクトはアルファ版で、インストーラーはコード署名されておらず、オプションのリモートアシスタントとAIリンクはテキストを第三者に送ります。また開始から数か月で（リポジトリは2026年9月作成、初回リリースは10月）、確認したページには企業名・住所・国の記載がありません。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/impossibleG/phorminx) — READMEとライセンス。",
          "[Releases](https://github.com/impossibleG/phorminx/releases) — バージョン0.2.10とダウンロード。",
          "[ウェブサイト](https://phorminx.net) — 機能と開発元の説明。",
          "[プライバシーのページ](https://phorminx.net/privacy) — 保存内容とすべての接続。",
          "[ダウンロードページ](https://phorminx.net/download) — 要件とインストールの注意点。",
          "[ベンチマークページ](https://phorminx.net/benchmarks) — 開発元自身による簡易チェック。",
          "[Impossible G](https://impossibleg.org) — プロジェクトの母体となる組織。"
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
    "heroImage": "/images/phorminx-review-hero-zh.webp",
    "title": "Phorminx 评测：面向 Windows 的开源听写与会议笔记应用",
    "seoTitle": "Phorminx 评测：Windows 开源听写应用，MIT",
    "intro": "据开发者称，Phorminx 是一款本地优先的 Windows 开源应用，提供听写、会议实时转录与翻译以及可搜索的笔记。开发者表示语音识别在你的电脑上运行。本评测涵盖功能、限制和同类工具。",
    "metaDescription": "Phorminx 是 MIT 许可的 Windows 听写与会议笔记应用，据开发者称语音识别在你的电脑上运行。本文介绍它的限制、信息来源和同类工具。",
    "twitterDescription": "Phorminx 评测：据开发者称在电脑上使用语音模型和 Ollama 的 Windows 开源听写与会议转录应用。Alpha 版。已核对来源，未亲自实测。",
    "audience": "使用 Windows 10 和 11、想在任意应用中听写或跟进并翻译会议的用户，以及想了解开发者如何说明音频和文字的处理位置及其限制的读者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "phorminx review",
    "targetKeywords": [
      "phorminx 评测",
      "windows 开源听写应用",
      "会议转录 翻译 windows",
      "whisper vosk ollama windows 应用",
      "phorminx 听写 会议"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**据开发者称，Phorminx 是一款开源 Windows 应用：用快捷键在任意应用中把语音转成文字，转录并翻译会议，并在你的电脑上运行语音识别及其 Ollama 模型。** 它是面向 Windows 10 和 11（x64）的 Alpha 版软件，采用 MIT 许可。本评测基于代码仓库、开发者网站和发布页面，并非亲自实测。",
    "quickAnswerTop": {
      "zh": {
        "question": "Phorminx 会把我的语音发送到云端吗？",
        "answer": "据开发者称，默认不会。隐私页面说音频在转录期间保存在内存中，不会上传；README 说语音识别在本机运行。可选的远程助手、HTTP 操作和 AI 链接会把文字发送到你选择的目的地，README 称这些选项不是纯本地的隐私保证。PromptQuorum 没有检查网络流量。",
        "bullets": [
          "据代码仓库为 MIT 许可；网站称 Phorminx 免费且开源。",
          "Windows 10（1809 版或更高）和 Windows 11，x64；README 称其为 Alpha 版软件。",
          "已查阅的最新版本：0.2.10，发布于 2026 年 12 月 11 日。"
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
        "label": "获取 Phorminx",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "Phorminx 能做什么",
        "anchor": "what-is-phorminx"
      },
      {
        "label": "引擎与限制",
        "anchor": "engines-and-limits"
      },
      {
        "label": "隐私、同意与限制",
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
            "text": "据开发者称，Phorminx 是一款 Windows 开源应用，提供听写、会议实时转录与翻译和可搜索笔记，语音识别在电脑上进行。"
          },
          {
            "type": "plain-terms",
            "text": "按下 Ctrl+Alt+Space，选择 Dictate，开口说话，文字就会输入到你之前使用的应用；据 README，会议会同时采集麦克风和电脑音频，并可逐行翻译。"
          }
        ],
        "items": [
          "据 README 的引擎：Instant 模式用 Vosk，Accurate 模式用 Whisper（可选 Vulkan GPU），格式整理、翻译和助手使用 Ollama 模型。",
          "据开发者称的隐私：语音识别在电脑上运行，音频保存在内存中；远程助手和 HTTP 操作为可选项。",
          "附加功能：提示词库、带截图 OCR 的调查笔记，以及默认关闭的 Tor 点对点消息。",
          "要求：Windows 10（1809 版或更高）或 Windows 11（x64），模型需要数 GB 磁盘空间；README 称其为 Alpha 版软件。",
          "已查阅的最新版本：0.2.10，发布于 2026 年 12 月 11 日。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Phorminx",
        "content": [
          "**可从官方网站或 GitHub 发布页面下载 Phorminx。** 发布版包含安装程序 Phorminx-x64-setup.exe；据下载页面，Alpha 版安装程序未做代码签名，因此首次运行时 Windows SmartScreen 可能会发出警告，安装后的设置程序会再下载语音模型和 Ollama。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[phorminx.net](https://phorminx.net)"
          },
          {
            "项目": "下载（最新版本）",
            "链接": "[Phorminx 发布页](https://github.com/impossibleG/phorminx/releases)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 Phorminx](https://github.com/impossibleG/phorminx)"
          },
          {
            "项目": "隐私页面",
            "链接": "[Phorminx 隐私页面](https://phorminx.net/privacy)"
          },
          {
            "项目": "入门",
            "链接": "[入门指南](https://github.com/impossibleG/phorminx/blob/main/docs/GETTING-STARTED.md)"
          }
        ],
        "note": "下载页面提示只运行来自其自身页面或 GitHub 发布页的安装程序，并未列出校验和。据 README，从源码构建的方法见[开发指南](https://github.com/impossibleG/phorminx/blob/main/docs/DEVELOPMENT.md)。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Phorminx"
        ],
        "rows": [
          {
            "项目": "版本",
            "Phorminx": "0.2.10"
          },
          {
            "项目": "发布日期",
            "Phorminx": "2026 年 12 月 11 日"
          },
          {
            "项目": "最近提交",
            "Phorminx": "2026 年 12 月 11 日"
          },
          {
            "项目": "许可",
            "Phorminx": "MIT（据代码仓库）"
          },
          {
            "项目": "平台",
            "Phorminx": "Windows 10 和 11，x64"
          },
          {
            "项目": "处理方式",
            "Phorminx": "在电脑上（据开发者）"
          },
          {
            "项目": "价格",
            "Phorminx": "免费（据开发者）"
          },
          {
            "项目": "开发者",
            "Phorminx": "Impossible G（网站）；未注明国家"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-phorminx",
        "title": "Phorminx 能做什么",
        "content": [
          "**Phorminx 是一款用于听写、会议和笔记的 Windows 应用：按下 Ctrl+Alt+Space，开口说话，文字就会输入到你之前使用的应用。** 据 README，说话时实时文字显示在状态胶囊中，支持按住说话和切换两种模式，听写历史默认保留 7 天（可选 1 天、30 天、永久或关闭）。",
          "格式整理通过 Ollama 模型完成，强度从 Raw 到 Structured。词库可纠正人名和术语，按应用设置的配置可为每个程序指定风格，提示词库保存带名称和版本的指令，用 @ 即可插入。复核面板可以编辑、重新整理或替换上一次听写。",
          "在会议中，据 README，Phorminx 会带时间戳同时采集麦克风和电脑音频，可显示原文、译文或两者，并提供侧边伴侣面板，让助手回答你错过了什么。调查笔记把剪贴板文字、经 OCR 读取的截图、链接和语音笔记整理成卡片，通过 Tor 的消息功能默认关闭。"
        ]
      },
      "details": {
        "id": "engines-and-limits",
        "title": "引擎与限制",
        "content": [
          "**Phorminx 把两个语音识别引擎与用于文字处理的 Ollama 模型结合在一起。** 据 README，Instant 模式使用 Vosk 追求速度，Accurate 模式使用 Whisper，并可选 Vulkan GPU 路径；Ollama 负责格式整理、会议翻译和助手评论。"
        ],
        "columns": [
          "项目",
          "项目所述",
          "限制"
        ],
        "rows": [
          {
            "项目": "语音引擎",
            "项目所述": "Vosk（Instant）、Whisper（Accurate），据 README",
            "限制": "准确度未在此测试"
          },
          {
            "项目": "语言",
            "项目所述": "Instant 仅支持英语（基准页面）",
            "限制": "未给出语言列表"
          },
          {
            "项目": "格式与翻译",
            "项目所述": "在应用中选择的 Ollama 模型（README）",
            "限制": "取决于设备和模型"
          },
          {
            "项目": "硬件",
            "项目所述": "模型需数 GB 磁盘；Vulkan GPU 可选",
            "限制": "未给出内存数值"
          },
          {
            "项目": "平台",
            "项目所述": "Windows 10（1809+）和 11，x64",
            "限制": "无 macOS、Linux 或移动版"
          },
          {
            "项目": "安装程序",
            "项目所述": "按用户安装；Alpha 版未签名",
            "限制": "SmartScreen 可能警告"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私、同意与限制",
        "content": [
          "**据开发者称，Phorminx 在电脑上完成语音处理：隐私页面说音频在转录期间保存在内存中，不会上传；README 说语音识别在本机运行。** PromptQuorum 没有检查网络流量。"
        ],
        "items": [
          "README 说正式版的采集路径把音频保留在内存中，而不是把录音保存到磁盘。网站的会议部分还提到，为生成最终转录会再次处理加密录音；页面没有说明两者如何衔接，请自行确认已保存的会议会保留什么。",
          "可选的远程功能会把文字发送到电脑之外。AI 链接（默认关闭）通过 Claude Code 或 Codex 命令行，把转录文字发送到你自己的 Claude 或 ChatGPT 账户；远程助手提供商和 HTTP 操作会把配置的内容发送到你选择的目的地。README 称这些选项不是纯本地的隐私保证，远程提供商可能收费并适用其自己的数据政策。",
          "开发者还描述了其他网络使用：模型下载、默认开启的每日 GitHub Releases 更新检查（签名元数据和安装程序哈希校验，可在设置中关闭），以及只有点击 Send 才会发送的反馈。隐私页面称网站不使用 Cookie 或分析工具。",
          "据 README，保存的文字位于 %LOCALAPPDATA%\\Phorminx。关闭听写历史不会删除已保存的会议记录，调查笔记会保留到你删除为止。",
          "听写和会议采集会处理你和他人所说的内容。如果你录制通话或他人的声音，需自行负责取得同意并遵守适用于你的录音和隐私规定。PromptQuorum 查阅的页面没有涉及这一点，这也不是法律意见。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Phorminx 与替代方案",
        "content": [
          "目录中还收录了以下听写与会议工具。"
        ],
        "columns": [
          "工具",
          "适合的情况",
          "价格（据各开发者）"
        ],
        "rows": [
          {
            "工具": "Phorminx",
            "适合的情况": "想在一个开源 Windows 应用中同时获得听写、会议实时转录和翻译",
            "价格（据各开发者）": "免费"
          },
          {
            "工具": "[Handy](/zh/power-local-llm/handy-review)",
            "适合的情况": "想要同样可在 Mac 和 Linux 上运行的开源听写应用",
            "价格（据各开发者）": "免费"
          },
          {
            "工具": "[Note67](/zh/power-local-llm/note67-review)",
            "适合的情况": "想要适用于 Windows 和 Mac 的开源会议笔记应用",
            "价格（据各开发者）": "免费"
          },
          {
            "工具": "[Meetily](/zh/power-local-llm/meetily-review)",
            "适合的情况": "想要带说话人标签和 Ollama 摘要的会议助手",
            "价格（据各开发者）": "免费增值"
          },
          {
            "工具": "[Superwhisper](/zh/power-local-llm/superwhisper-review)",
            "适合的情况": "想要覆盖电脑和手机、可选云端模型的听写应用",
            "价格（据各开发者）": "免费增值"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Phorminx 免费吗？",
            "a": "据开发者称是免费的：网站称其免费且开源，代码仓库对原始源码采用 MIT 许可。第三方库、运行时和下载的模型沿用各自的许可，据 README，你连接的远程提供商可能按使用量收费。"
          },
          {
            "q": "Phorminx 可在哪些 Windows 版本上运行？",
            "a": "据下载页面，支持 Windows 10 1809 版或更高以及 Windows 11，均为 x64。页面未列出 macOS、Linux 或移动版本。"
          },
          {
            "q": "Phorminx 需要 Ollama 吗？",
            "a": "据 README，不需要：Ollama 是可选的，不用 AI 格式整理也能听写。设置程序可以安装 Ollama 和一个小型格式整理模型，会议翻译和助手的自动评论使用 Ollama 模型。"
          },
          {
            "q": "Phorminx 可以离线使用吗？",
            "a": "开发者说 Phorminx 在你的电脑上工作，但设置过程要先通过网络下载模型，更新检查（默认每天）、反馈和远程助手也会用到网络。各页面没有描述经过测试的离线模式，PromptQuorum 也没有测试。"
          },
          {
            "q": "Phorminx 支持哪些语言？",
            "a": "没有公布完整列表。据开发者的基准页面，Instant 模式（Vosk）仅支持英语，Accurate 模式在葡萄牙语上做过检查，入门包为英语。PromptQuorum 没有测试各语言的准确度。"
          },
          {
            "q": "可以用 Phorminx 录制会议或他人的声音吗？",
            "a": "PromptQuorum 查阅的页面没有涉及录制他人。根据你所在的地区，录制通话可能需要所有人同意，请核对适用于你的规定。这不是法律意见。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "如开发者所述，Phorminx 适合想在一个开源应用中同时获得听写与会议实时转录、翻译，并且语音识别在电脑上运行的 Windows 用户。",
          "保留意见：PromptQuorum 没有测试速度和准确度；据 README 和下载页面，项目是 Alpha 版软件，安装程序未做代码签名，可选的远程助手和 AI 链接会把文字发送给第三方。此外项目只有几个月历史（仓库创建于 2026 年 9 月，首个发布版在 10 月），已查阅的页面也没有注明公司、地址或国家。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/impossibleG/phorminx) — README 与许可。",
          "[Releases](https://github.com/impossibleG/phorminx/releases) — 版本 0.2.10 与下载。",
          "[网站](https://phorminx.net) — 功能与开发者的说明。",
          "[隐私页面](https://phorminx.net/privacy) — 保存的内容和每一项连接。",
          "[下载页面](https://phorminx.net/download) — 要求与安装说明。",
          "[基准页面](https://phorminx.net/benchmarks) — 开发者自己的快速检查。",
          "[Impossible G](https://impossibleg.org) — 项目背后的组织。"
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
    "heroImage": "/images/phorminx-review-hero-pt.webp",
    "title": "Análise do Phorminx: ditado e notas de reuniões de código aberto para Windows",
    "seoTitle": "Análise do Phorminx: ditado de código aberto, MIT",
    "intro": "Segundo seu criador, o Phorminx é um app de código aberto para Windows, com foco «local-first», para ditado, transcrição e tradução de reuniões ao vivo e notas pesquisáveis. O reconhecimento de voz roda no seu PC, afirma o criador. Esta análise cobre recursos, limites e alternativas.",
    "metaDescription": "O Phorminx é um app de Windows com licença MIT para ditado e reuniões que, segundo o criador, roda o reconhecimento de voz no seu PC. Limites e fontes.",
    "twitterDescription": "Análise do Phorminx: ditado e transcrição de reuniões de código aberto para Windows que, segundo o criador, usa modelos de voz e Ollama no PC. Alfa. Fontes verificadas, sem teste prático.",
    "audience": "Usuários de Windows 10 e 11 que querem ditar em qualquer app ou acompanhar e traduzir reuniões, e que querem saber o que o criador diz sobre onde áudio e texto são processados e quais são os limites.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "phorminx review",
    "targetKeywords": [
      "análise phorminx",
      "app de ditado código aberto windows",
      "transcrição e tradução de reuniões windows",
      "app windows whisper vosk ollama",
      "phorminx ditado reuniões"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Segundo o criador, o Phorminx é um app de código aberto para Windows que transforma voz em texto em qualquer app com um atalho, transcreve e traduz reuniões e roda o reconhecimento de voz e seus modelos do Ollama no seu PC.** É software em fase alfa para Windows 10 e 11 em x64, com licença MIT. Esta análise se baseia no repositório, no site do criador e na página de versões, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Phorminx envia minha voz para a nuvem?",
        "answer": "Não por padrão, segundo o criador. A página de privacidade diz que o áudio fica na memória enquanto é transcrito e não é enviado, e o README diz que o reconhecimento de voz roda localmente. Assistentes remotos opcionais, ações HTTP e o link de IA enviam texto ao destino que você escolher, e o README diz que essas opções não são uma garantia de privacidade apenas local. A PromptQuorum não inspecionou o tráfego.",
        "bullets": [
          "Licença MIT, segundo o repositório; o site chama o Phorminx de gratuito e de código aberto.",
          "Windows 10 (versão 1809 ou posterior) e Windows 11 em x64; o README o chama de software em fase alfa.",
          "Última versão lida: 0.2.10, publicada em 11 de dezembro de 2026."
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
        "label": "Obter o Phorminx",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que o Phorminx faz",
        "anchor": "what-is-phorminx"
      },
      {
        "label": "Motores e limites",
        "anchor": "engines-and-limits"
      },
      {
        "label": "Privacidade, consentimento e limites",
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
            "text": "Segundo o criador, o Phorminx é um app de código aberto para Windows com ditado, transcrição e tradução de reuniões ao vivo e notas pesquisáveis, com o reconhecimento de voz no PC."
          },
          {
            "type": "plain-terms",
            "text": "Você pressiona Ctrl+Alt+Espaço, escolhe Dictate, fala, e o texto é digitado no app que você usava; segundo o README, as reuniões capturam juntos seu microfone e o áudio do computador e podem ser traduzidas linha a linha."
          }
        ],
        "items": [
          "Motores, segundo o README: Vosk no modo Instant, Whisper no modo Accurate com uso opcional de GPU Vulkan, e modelos do Ollama para formatação, tradução e assistente.",
          "Privacidade, segundo o criador: o reconhecimento de voz roda no PC e o áudio fica na memória; assistentes remotos e ações HTTP são opcionais.",
          "Extras: biblioteca de prompts, investigações com OCR de capturas de tela e mensagens ponto a ponto via Tor, desativadas por padrão.",
          "Requisitos: Windows 10 (versão 1809 ou posterior) ou Windows 11 em x64 e vários GB de disco para modelos; o README o chama de software em fase alfa.",
          "Última versão lida: 0.2.10, publicada em 11 de dezembro de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Phorminx",
        "content": [
          "**Baixe o Phorminx no site oficial ou na página de versões do GitHub.** A versão traz o instalador Phorminx-x64-setup.exe; segundo a página de download, os instaladores alfa não têm assinatura de código, então o Windows SmartScreen pode avisar na primeira execução, e a configuração depois baixa modelos de voz e o Ollama."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[phorminx.net](https://phorminx.net)"
          },
          {
            "Item": "Downloads (última versão)",
            "Link": "[Versões do Phorminx](https://github.com/impossibleG/phorminx/releases)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Phorminx no GitHub](https://github.com/impossibleG/phorminx)"
          },
          {
            "Item": "Página de privacidade",
            "Link": "[Página de privacidade do Phorminx](https://phorminx.net/privacy)"
          },
          {
            "Item": "Primeiros passos",
            "Link": "[Guia de início](https://github.com/impossibleG/phorminx/blob/main/docs/GETTING-STARTED.md)"
          }
        ],
        "note": "A página de download recomenda executar apenas instaladores da própria página ou das versões do GitHub, e não lista somas de verificação. Segundo o README, a compilação a partir do código-fonte está descrita no [guia de desenvolvimento](https://github.com/impossibleG/phorminx/blob/main/docs/DEVELOPMENT.md)."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Phorminx"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Phorminx": "0.2.10"
          },
          {
            "Atributo": "Publicada em",
            "Phorminx": "11 de dezembro de 2026"
          },
          {
            "Atributo": "Último commit",
            "Phorminx": "11 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Phorminx": "MIT, segundo o repositório"
          },
          {
            "Atributo": "Plataforma",
            "Phorminx": "Windows 10 e 11, x64"
          },
          {
            "Atributo": "Processamento",
            "Phorminx": "No PC, segundo o criador"
          },
          {
            "Atributo": "Preço",
            "Phorminx": "Grátis, segundo o criador"
          },
          {
            "Atributo": "Criador",
            "Phorminx": "Impossible G (site); país não indicado"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-phorminx",
        "title": "O que o Phorminx faz",
        "content": [
          "**O Phorminx é um app de Windows para ditado, reuniões e notas: você pressiona Ctrl+Alt+Espaço, fala, e o texto é digitado no app que você usava.** Segundo o README, o texto ao vivo aparece em uma pílula de status enquanto você fala, há modos de segurar para falar e de alternar, e o histórico de ditados é mantido por 7 dias por padrão (1 dia, 30 dias, para sempre ou desligado).",
          "A formatação passa por um modelo do Ollama com níveis de Raw a Structured. Um léxico corrige nomes e jargões, perfis por app definem o estilo em cada programa e uma biblioteca de prompts guarda instruções nomeadas e versionadas que você insere com @. Um painel de revisão permite editar, reformatar ou substituir o último ditado.",
          "Em reuniões, segundo o README, o Phorminx captura juntos seu microfone e o áudio do computador com marcas de tempo, pode mostrar o original, a tradução ou ambos e oferece um acompanhante lateral em que um assistente responde o que você perdeu. As investigações reúnem texto da área de transferência, capturas de tela lidas por OCR, links e notas de voz como cartões, e as mensagens via Tor ficam desativadas por padrão."
        ]
      },
      "details": {
        "id": "engines-and-limits",
        "title": "Motores e limites",
        "content": [
          "**O Phorminx combina dois motores de voz com modelos do Ollama para o trabalho com o texto.** Segundo o README, o modo Instant usa o Vosk pela velocidade e o modo Accurate usa o Whisper, com um caminho opcional de GPU Vulkan; o Ollama cuida da formatação, da tradução de reuniões e dos comentários do assistente."
        ],
        "columns": [
          "Item",
          "Segundo o projeto",
          "Limite"
        ],
        "rows": [
          {
            "Item": "Motores de voz",
            "Segundo o projeto": "Vosk (Instant), Whisper (Accurate), segundo o README",
            "Limite": "Precisão não testada aqui"
          },
          {
            "Item": "Idiomas",
            "Segundo o projeto": "Instant só em inglês (página de benchmarks)",
            "Limite": "Sem lista de idiomas"
          },
          {
            "Item": "Formatação e tradução",
            "Segundo o projeto": "Modelos do Ollama escolhidos no app (README)",
            "Limite": "Depende do PC e do modelo"
          },
          {
            "Item": "Hardware",
            "Segundo o projeto": "Vários GB de disco; GPU Vulkan opcional",
            "Limite": "Sem valor de RAM"
          },
          {
            "Item": "Plataforma",
            "Segundo o projeto": "Windows 10 (1809+) e 11, x64",
            "Limite": "Sem macOS, Linux ou celular"
          },
          {
            "Item": "Instalador",
            "Segundo o projeto": "Por usuário; builds alfa sem assinatura",
            "Limite": "SmartScreen pode avisar"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade, consentimento e limites",
        "content": [
          "**Segundo o criador, o Phorminx faz o trabalho de voz no PC: a página de privacidade diz que o áudio fica na memória enquanto é transcrito e não é enviado, e o README diz que o reconhecimento de voz roda localmente.** A PromptQuorum não inspecionou o tráfego."
        ],
        "items": [
          "O README diz que o caminho de captura de produção mantém o áudio na memória em vez de salvar gravações no disco. A seção de reuniões do site também menciona uma gravação criptografada que é reprocessada para uma transcrição final; as páginas não explicam como as duas coisas se encaixam, então verifique o que uma reunião salva guarda.",
          "Os recursos remotos opcionais enviam texto para fora do PC. O link de IA (desativado por padrão) envia o texto da transcrição à sua própria conta do Claude ou do ChatGPT pela CLI do Claude Code ou do Codex, e provedores de assistente remoto e ações HTTP enviam o contexto configurado ao destino que você escolher. O README diz que essas opções não são uma garantia de privacidade apenas local e que provedores remotos podem cobrar e aplicar suas próprias políticas de dados.",
          "O criador descreve outros usos de rede: downloads de modelos, uma verificação diária de atualizações no GitHub Releases ativada por padrão (metadados assinados e checagem de hash do instalador; pode ser desligada nas Configurações) e feedback enviado só ao clicar em Send. A página de privacidade diz que o site não usa cookies nem análise.",
          "O texto salvo fica em %LOCALAPPDATA%\\Phorminx, segundo o README. Desligar o histórico de ditados não apaga as sessões de reunião salvas, e as investigações ficam até você apagá-las.",
          "O ditado e a captura de reuniões processam o que você e outras pessoas dizem. Se você grava chamadas ou outras pessoas, é sua responsabilidade obter o consentimento e seguir as regras de gravação e privacidade aplicáveis a você. As páginas que a PromptQuorum leu não tratam disso, e isto não é aconselhamento jurídico."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Phorminx vs. alternativas",
        "content": [
          "Estas ferramentas de ditado e reuniões também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço (segundo criadores)"
        ],
        "rows": [
          {
            "Ferramenta": "Phorminx",
            "Escolha quando": "Você quer ditado, transcrição de reuniões ao vivo e tradução em um único app de código aberto para Windows",
            "Preço (segundo criadores)": "Grátis"
          },
          {
            "Ferramenta": "[Handy](/pt/power-local-llm/handy-review)",
            "Escolha quando": "Você quer um app de ditado de código aberto que também rode em Mac e Linux",
            "Preço (segundo criadores)": "Grátis"
          },
          {
            "Ferramenta": "[Note67](/pt/power-local-llm/note67-review)",
            "Escolha quando": "Você quer um app de notas de reuniões de código aberto para Windows e Mac",
            "Preço (segundo criadores)": "Grátis"
          },
          {
            "Ferramenta": "[Meetily](/pt/power-local-llm/meetily-review)",
            "Escolha quando": "Você quer um assistente de reuniões com rótulos de falantes e resumos com Ollama",
            "Preço (segundo criadores)": "Freemium"
          },
          {
            "Ferramenta": "[Superwhisper](/pt/power-local-llm/superwhisper-review)",
            "Escolha quando": "Você quer um app de ditado para computadores e celulares, com modelos em nuvem opcionais",
            "Preço (segundo criadores)": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Phorminx é grátis?",
            "a": "Sim, segundo o criador: o site o chama de gratuito e de código aberto, e o repositório traz a licença MIT para o código original. Bibliotecas, ambientes de execução e modelos de terceiros baixados mantêm suas próprias licenças, e segundo o README os provedores remotos que você conectar podem cobrar pelo uso."
          },
          {
            "q": "Em quais versões do Windows o Phorminx roda?",
            "a": "No Windows 10 versão 1809 ou posterior e no Windows 11, ambos em x64, segundo a página de download. Nenhuma versão para macOS, Linux ou celular é listada."
          },
          {
            "q": "O Phorminx precisa do Ollama?",
            "a": "Não, segundo o README: o Ollama é opcional e o ditado funciona sem formatação com IA. A configuração pode instalar o Ollama com um pequeno modelo de formatação, e a tradução de reuniões e os comentários automáticos do assistente usam modelos do Ollama."
          },
          {
            "q": "O Phorminx funciona offline?",
            "a": "O criador diz que o Phorminx trabalha no seu computador, mas a configuração primeiro baixa modelos pela rede, e as verificações de atualização (diárias por padrão), o feedback e os assistentes remotos também a usam. As páginas não descrevem um modo offline testado, e a PromptQuorum não testou nenhum."
          },
          {
            "q": "Quais idiomas o Phorminx suporta?",
            "a": "Não há uma lista completa publicada. Segundo a página de benchmarks do criador, o modo Instant (Vosk) é só em inglês, o modo Accurate foi verificado com português e o pacote inicial é em inglês. A PromptQuorum não testou a precisão por idioma."
          },
          {
            "q": "Posso usar o Phorminx para gravar reuniões ou outras pessoas?",
            "a": "As páginas que a PromptQuorum leu não tratam da gravação de outras pessoas. Dependendo de onde você mora, gravar uma chamada pode exigir o consentimento de todos, então confira as regras que se aplicam a você. Isto não é aconselhamento jurídico."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Phorminx combina com usuários de Windows que querem ditado e transcrição e tradução de reuniões ao vivo em um único app de código aberto, com o reconhecimento de voz no PC, como o criador descreve.",
          "As ressalvas: a PromptQuorum não testou velocidade nem precisão; segundo o README e a página de download, o projeto é software em fase alfa, o instalador não tem assinatura de código e os assistentes remotos opcionais e o link de IA enviam texto a terceiros. Ele também tem poucos meses de vida (o repositório foi criado em setembro de 2026 e a primeira versão saiu em outubro), e as páginas lidas não citam empresa, endereço nem país."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/impossibleG/phorminx) — README e licença.",
          "[Releases](https://github.com/impossibleG/phorminx/releases) — versão 0.2.10 e download.",
          "[Site](https://phorminx.net) — recursos e declarações do criador.",
          "[Página de privacidade](https://phorminx.net/privacy) — o que é guardado e cada conexão.",
          "[Página de download](https://phorminx.net/download) — requisitos e notas de instalação.",
          "[Página de benchmarks](https://phorminx.net/benchmarks) — a verificação rápida do próprio criador.",
          "[Impossible G](https://impossibleg.org) — a organização por trás do projeto."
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
    "heroImage": "/images/phorminx-review-hero-ar.webp",
    "title": "مراجعة Phorminx: إملاء وملاحظات اجتماعات مفتوحة المصدر لنظام ويندوز",
    "seoTitle": "مراجعة Phorminx: إملاء مفتوح المصدر لويندوز، MIT",
    "intro": "بحسب مطوّره، Phorminx تطبيق ويندوز مفتوح المصدر يعتمد مبدأ «المحلي أولًا» للإملاء والتفريغ الفوري للاجتماعات وترجمتها وملاحظات قابلة للبحث. ويقول المطوّر إن التعرّف على الكلام يعمل على حاسوبك. تغطي هذه المراجعة الميزات والحدود والبدائل.",
    "metaDescription": "Phorminx تطبيق ويندوز بترخيص MIT للإملاء وملاحظات الاجتماعات يشغّل بحسب المطوّر التعرّف على الكلام على حاسوبك. الحدود والمصادر.",
    "twitterDescription": "مراجعة Phorminx: إملاء وتفريغ اجتماعات مفتوح المصدر لويندوز يستخدم بحسب المطوّر نماذج صوتية وOllama على الحاسوب. نسخة ألفا. المصادر مراجعة وبلا تجربة عملية.",
    "audience": "مستخدمو ويندوز 10 و11 الذين يريدون الإملاء في أي تطبيق أو متابعة الاجتماعات وترجمتها، ويريدون معرفة ما يقوله المطوّر عن مكان معالجة الصوت والنص وعن الحدود.",
    "readTime": "قراءة 6 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "phorminx review",
    "targetKeywords": [
      "مراجعة phorminx",
      "تطبيق إملاء مفتوح المصدر ويندوز",
      "تفريغ وترجمة الاجتماعات ويندوز",
      "تطبيق ويندوز whisper vosk ollama",
      "phorminx إملاء اجتماعات"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**بحسب المطوّر، Phorminx تطبيق ويندوز مفتوح المصدر يحوّل الكلام إلى نص في أي تطبيق باختصار لوحة المفاتيح، ويفرّغ الاجتماعات ويترجمها، ويشغّل التعرّف على الكلام ونماذج Ollama الخاصة به على حاسوبك.** وهو برنامج في مرحلة ألفا لويندوز 10 و11 بمعمارية x64 وبترخيص MIT. تستند هذه المراجعة إلى المستودع وموقع المطوّر وصفحة الإصدارات، لا إلى تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يرسل Phorminx صوتي إلى السحابة؟",
        "answer": "ليس افتراضيًا بحسب المطوّر. تقول صفحة الخصوصية إن الصوت يُحفظ في الذاكرة أثناء التفريغ ولا يُرفع، ويقول README إن التعرّف على الكلام يعمل محليًا. أما المساعدات البعيدة الاختيارية وإجراءات HTTP وارتباط الذكاء الاصطناعي فترسل نصًا إلى الوجهة التي تختارها، ويقول README إن هذه الخيارات ليست ضمانًا لخصوصية محلية بالكامل. لم تفحص PromptQuorum حركة الشبكة.",
        "bullets": [
          "بترخيص MIT بحسب المستودع؛ ويصف الموقع Phorminx بأنه مجاني ومفتوح المصدر.",
          "ويندوز 10 (الإصدار 1809 أو أحدث) وويندوز 11 بمعمارية x64؛ ويصفه README بأنه برنامج في مرحلة ألفا.",
          "آخر إصدار اطلعنا عليه: 0.2.10، نُشر في 11 ديسمبر 2026."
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
        "label": "الحصول على Phorminx",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما يفعله Phorminx",
        "anchor": "what-is-phorminx"
      },
      {
        "label": "المحركات والحدود",
        "anchor": "engines-and-limits"
      },
      {
        "label": "الخصوصية والموافقة والحدود",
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
            "text": "بحسب المطوّر، Phorminx تطبيق ويندوز مفتوح المصدر للإملاء والتفريغ الفوري للاجتماعات وترجمتها وملاحظات قابلة للبحث، مع تشغيل التعرّف على الكلام على الحاسوب."
          },
          {
            "type": "plain-terms",
            "text": "تضغط Ctrl+Alt+Space وتختار Dictate وتتكلم، فيُكتب النص في التطبيق الذي كنت تستخدمه؛ وبحسب README تلتقط الاجتماعات الميكروفون وصوت الحاسوب معًا ويمكن ترجمتها سطرًا بسطر."
          }
        ],
        "items": [
          "المحركات بحسب README: Vosk في وضع Instant وWhisper في وضع Accurate مع استخدام اختياري لمعالج Vulkan الرسومي، ونماذج Ollama للتنسيق والترجمة والمساعد.",
          "الخصوصية بحسب المطوّر: يعمل التعرّف على الكلام على الحاسوب ويبقى الصوت في الذاكرة؛ والمساعدات البعيدة وإجراءات HTTP اختيارية.",
          "إضافات: مكتبة موجّهات وتحقيقات مع OCR للقطات الشاشة ومراسلة نظير إلى نظير عبر Tor معطّلة افتراضيًا.",
          "المتطلبات: ويندوز 10 (الإصدار 1809 أو أحدث) أو ويندوز 11 بمعمارية x64 ومساحة قرص من عدة جيجابايت للنماذج؛ ويصفه README بأنه برنامج في مرحلة ألفا.",
          "آخر إصدار اطلعنا عليه: 0.2.10، نُشر في 11 ديسمبر 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Phorminx",
        "content": [
          "**نزّل Phorminx من الموقع الرسمي أو من صفحة الإصدارات على GitHub.** يضم الإصدار مثبّتًا باسم Phorminx-x64-setup.exe؛ وبحسب صفحة التنزيل فإن مثبّتات ألفا غير موقّعة برمجيًا، لذلك قد يحذّر Windows SmartScreen عند أول تشغيل، ثم ينزّل الإعداد نماذج صوتية وOllama."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[phorminx.net](https://phorminx.net)"
          },
          {
            "البند": "التنزيلات (آخر إصدار)",
            "الرابط": "[إصدارات Phorminx](https://github.com/impossibleG/phorminx/releases)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[Phorminx على GitHub](https://github.com/impossibleG/phorminx)"
          },
          {
            "البند": "صفحة الخصوصية",
            "الرابط": "[صفحة خصوصية Phorminx](https://phorminx.net/privacy)"
          },
          {
            "البند": "البدء",
            "الرابط": "[دليل البدء](https://github.com/impossibleG/phorminx/blob/main/docs/GETTING-STARTED.md)"
          }
        ],
        "note": "تنصح صفحة التنزيل بتشغيل المثبّتات الواردة من صفحتها أو من إصدارات GitHub فقط، ولا تعرض مجاميع تحقق. وبحسب README يوجد شرح البناء من الشيفرة المصدرية في [دليل التطوير](https://github.com/impossibleG/phorminx/blob/main/docs/DEVELOPMENT.md)."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Phorminx"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Phorminx": "0.2.10"
          },
          {
            "البند": "تاريخ النشر",
            "Phorminx": "11 ديسمبر 2026"
          },
          {
            "البند": "آخر commit",
            "Phorminx": "11 ديسمبر 2026"
          },
          {
            "البند": "الترخيص",
            "Phorminx": "MIT بحسب المستودع"
          },
          {
            "البند": "المنصة",
            "Phorminx": "ويندوز 10 و11 وx64"
          },
          {
            "البند": "المعالجة",
            "Phorminx": "على الحاسوب بحسب المطوّر"
          },
          {
            "البند": "السعر",
            "Phorminx": "مجاني بحسب المطوّر"
          },
          {
            "البند": "المطوّر",
            "Phorminx": "Impossible G (الموقع)؛ دون ذكر بلد"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-phorminx",
        "title": "ما يفعله Phorminx",
        "content": [
          "**Phorminx تطبيق ويندوز للإملاء والاجتماعات والملاحظات: تضغط Ctrl+Alt+Space وتتكلم، فيُكتب النص في التطبيق الذي كنت تستخدمه.** وبحسب README يظهر النص المباشر في شريط حالة أثناء الكلام، وهناك وضعا الضغط المطوّل للكلام والتبديل، ويُحفظ سجل الإملاء 7 أيام افتراضيًا (يوم واحد أو 30 يومًا أو دائمًا أو معطّل).",
          "يمرّ التنسيق عبر نموذج Ollama بمستويات من Raw إلى Structured. يصحّح معجم خاص الأسماء والمصطلحات، وتحدد ملفات التعريف لكل تطبيق الأسلوب في كل برنامج، وتحفظ مكتبة الموجّهات تعليمات مسمّاة ومرقّمة النسخ تُدرجها بالرمز @. وتتيح لوحة المراجعة تعديل آخر إملاء أو إعادة تنسيقه أو استبداله.",
          "وفي الاجتماعات، بحسب README، يلتقط Phorminx الميكروفون وصوت الحاسوب معًا مع طوابع زمنية، ويعرض الأصل أو الترجمة أو كليهما، ويوفّر مرافقًا جانبيًا يجيب فيه مساعد عمّا فاتك. وتجمع التحقيقات نص الحافظة ولقطات الشاشة المقروءة بـ OCR والروابط والملاحظات الصوتية على شكل بطاقات، والمراسلة عبر Tor معطّلة افتراضيًا."
        ]
      },
      "details": {
        "id": "engines-and-limits",
        "title": "المحركات والحدود",
        "content": [
          "**يجمع Phorminx بين محركَي كلام ونماذج Ollama للعمل على النص.** وبحسب README يستخدم وضع Instant محرك Vosk للسرعة ويستخدم وضع Accurate محرك Whisper مع مسار اختياري لمعالج Vulkan الرسومي؛ ويتولى Ollama التنسيق وترجمة الاجتماعات وتعليقات المساعد."
        ],
        "columns": [
          "البند",
          "بحسب المشروع",
          "الحد"
        ],
        "rows": [
          {
            "البند": "محركات الكلام",
            "بحسب المشروع": "Vosk (Instant) وWhisper (Accurate) بحسب README",
            "الحد": "الدقة لم تُختبر هنا"
          },
          {
            "البند": "اللغات",
            "بحسب المشروع": "Instant بالإنجليزية فقط (صفحة المقاييس)",
            "الحد": "لا توجد قائمة لغات"
          },
          {
            "البند": "التنسيق والترجمة",
            "بحسب المشروع": "نماذج Ollama تُختار في التطبيق (README)",
            "الحد": "تعتمد على الجهاز والنموذج"
          },
          {
            "البند": "العتاد",
            "بحسب المشروع": "عدة جيجابايت من القرص؛ Vulkan اختياري",
            "الحد": "لا توجد قيمة للذاكرة"
          },
          {
            "البند": "المنصة",
            "بحسب المشروع": "ويندوز 10 (1809+) و11 وx64",
            "الحد": "لا macOS ولا لينكس ولا جوال"
          },
          {
            "البند": "المثبّت",
            "بحسب المشروع": "لكل مستخدم؛ إصدارات ألفا غير موقّعة",
            "الحد": "قد يحذّر SmartScreen"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والموافقة والحدود",
        "content": [
          "**بحسب المطوّر، ينجز Phorminx معالجة الكلام على الحاسوب: تقول صفحة الخصوصية إن الصوت يُحفظ في الذاكرة أثناء التفريغ ولا يُرفع، ويقول README إن التعرّف على الكلام يعمل محليًا.** لم تفحص PromptQuorum حركة الشبكة."
        ],
        "items": [
          "يقول README إن مسار الالتقاط في النسخة الإنتاجية يُبقي الصوت في الذاكرة بدل حفظ التسجيلات على القرص. ويذكر قسم الاجتماعات في الموقع أيضًا تسجيلًا مشفّرًا يُعاد تشغيله للحصول على تفريغ نهائي؛ ولا توضح الصفحات كيف يتوافق الأمران، فتحقق مما يحتفظ به الاجتماع المحفوظ.",
          "ترسل الميزات البعيدة الاختيارية نصًا خارج الحاسوب. فارتباط الذكاء الاصطناعي (معطّل افتراضيًا) يرسل نص التفريغ إلى حسابك الخاص في Claude أو ChatGPT عبر واجهة Claude Code أو Codex، ويرسل مزوّدو المساعد البعيد وإجراءات HTTP السياق المهيّأ إلى الوجهة التي تختارها. ويقول README إن هذه الخيارات ليست ضمانًا لخصوصية محلية بالكامل وإن المزوّدين البعيدين قد يفرضون رسومًا ويطبقون سياسات بيانات خاصة بهم.",
          "ويصف المطوّر استخدامات أخرى للشبكة: تنزيل النماذج، وفحصًا يوميًا للتحديثات من GitHub Releases مفعّلًا افتراضيًا (بيانات وصفية موقّعة وفحص تجزئة المثبّت؛ ويمكن إيقافه من الإعدادات)، وملاحظات لا تُرسل إلا عند النقر على Send. وتقول صفحة الخصوصية إن الموقع لا يستخدم ملفات تعريف الارتباط ولا أدوات تحليل.",
          "بحسب README يوجد النص المحفوظ في %LOCALAPPDATA%\\Phorminx. إيقاف سجل الإملاء لا يحذف جلسات الاجتماعات المحفوظة، وتبقى التحقيقات حتى تحذفها.",
          "يعالج الإملاء والتقاط الاجتماعات ما تقوله أنت وما يقوله الآخرون. إذا سجّلت مكالمات أو أشخاصًا آخرين فأنت مسؤول عن الحصول على الموافقة والالتزام بقواعد التسجيل والخصوصية المنطبقة عليك. الصفحات التي قرأتها PromptQuorum لا تتناول هذا الأمر، وهذا ليس استشارة قانونية."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Phorminx مقابل البدائل",
        "content": [
          "هذه أدوات الإملاء والاجتماعات الموجودة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر (بحسب المطوّرين)"
        ],
        "rows": [
          {
            "الأداة": "Phorminx",
            "اخترها عندما": "تريد الإملاء والتفريغ الفوري للاجتماعات والترجمة في تطبيق ويندوز واحد مفتوح المصدر",
            "السعر (بحسب المطوّرين)": "مجاني"
          },
          {
            "الأداة": "[Handy](/ar/power-local-llm/handy-review)",
            "اخترها عندما": "تريد تطبيق إملاء مفتوح المصدر يعمل أيضًا على Mac ولينكس",
            "السعر (بحسب المطوّرين)": "مجاني"
          },
          {
            "الأداة": "[Note67](/ar/power-local-llm/note67-review)",
            "اخترها عندما": "تريد تطبيق ملاحظات اجتماعات مفتوح المصدر لويندوز وMac",
            "السعر (بحسب المطوّرين)": "مجاني"
          },
          {
            "الأداة": "[Meetily](/ar/power-local-llm/meetily-review)",
            "اخترها عندما": "تريد مساعد اجتماعات مع وسوم للمتحدثين وملخصات عبر Ollama",
            "السعر (بحسب المطوّرين)": "Freemium"
          },
          {
            "الأداة": "[Superwhisper](/ar/power-local-llm/superwhisper-review)",
            "اخترها عندما": "تريد تطبيق إملاء للحواسيب والهواتف مع نماذج سحابية اختيارية",
            "السعر (بحسب المطوّرين)": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Phorminx مجاني؟",
            "a": "نعم بحسب المطوّر: يصفه الموقع بأنه مجاني ومفتوح المصدر، ويحمل المستودع ترخيص MIT للشيفرة الأصلية. وتحتفظ المكتبات وبيئات التشغيل والنماذج المنزّلة من أطراف ثالثة بتراخيصها الخاصة، وبحسب README قد يفرض المزوّدون البعيدون الذين تربطهم رسومًا على الاستخدام."
          },
          {
            "q": "على أي إصدارات ويندوز يعمل Phorminx؟",
            "a": "على ويندوز 10 الإصدار 1809 أو أحدث وعلى ويندوز 11، كلاهما بمعمارية x64، بحسب صفحة التنزيل. ولا يُذكر أي إصدار لـ macOS أو لينكس أو الجوال."
          },
          {
            "q": "هل يحتاج Phorminx إلى Ollama؟",
            "a": "لا بحسب README: Ollama اختياري ويعمل الإملاء دون تنسيق بالذكاء الاصطناعي. يمكن للإعداد تثبيت Ollama مع نموذج تنسيق صغير، وتستخدم ترجمة الاجتماعات والتعليقات التلقائية للمساعد نماذج Ollama."
          },
          {
            "q": "هل يعمل Phorminx دون اتصال؟",
            "a": "يقول المطوّر إن Phorminx يعمل على حاسوبك، لكن الإعداد ينزّل النماذج أولًا عبر الشبكة، كما تستخدمها فحوص التحديث (يوميًا افتراضيًا) والملاحظات والمساعدات البعيدة. ولا تصف الصفحات وضعًا دون اتصال جرى اختباره، ولم تختبر PromptQuorum أيًّا منها."
          },
          {
            "q": "ما اللغات التي يدعمها Phorminx؟",
            "a": "لا تُنشر قائمة كاملة. بحسب صفحة المقاييس لدى المطوّر، وضع Instant (Vosk) بالإنجليزية فقط، وجرى فحص وضع Accurate على البرتغالية، والحزمة الأولية بالإنجليزية. لم تختبر PromptQuorum الدقة لكل لغة."
          },
          {
            "q": "هل يمكنني استخدام Phorminx لتسجيل الاجتماعات أو أشخاص آخرين؟",
            "a": "الصفحات التي قرأتها PromptQuorum لا تتناول تسجيل أشخاص آخرين. وبحسب مكان إقامتك قد يتطلب تسجيل مكالمة موافقة جميع الأطراف، فراجع القواعد المنطبقة عليك. وهذا ليس استشارة قانونية."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Phorminx مستخدمي ويندوز الذين يريدون الإملاء والتفريغ الفوري للاجتماعات وترجمتها في تطبيق مفتوح المصدر واحد، مع تشغيل التعرّف على الكلام على الحاسوب كما يصفه المطوّر.",
          "التحفظات: لم تختبر PromptQuorum السرعة ولا الدقة؛ وبحسب README وصفحة التنزيل فإن المشروع برنامج في مرحلة ألفا، والمثبّت غير موقّع برمجيًا، وترسل المساعدات البعيدة الاختيارية وارتباط الذكاء الاصطناعي نصًا إلى أطراف ثالثة. كما أن عمره بضعة أشهر (أُنشئ المستودع في سبتمبر 2026 وصدر أول إصدار في أكتوبر)، ولا تذكر الصفحات المقروءة شركة ولا عنوانًا ولا بلدًا."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/impossibleG/phorminx) — README والترخيص.",
          "[Releases](https://github.com/impossibleG/phorminx/releases) — الإصدار 0.2.10 والتنزيل.",
          "[الموقع](https://phorminx.net) — الميزات وتصريحات المطوّر.",
          "[صفحة الخصوصية](https://phorminx.net/privacy) — ما يُخزَّن وكل اتصال.",
          "[صفحة التنزيل](https://phorminx.net/download) — المتطلبات وملاحظات التثبيت.",
          "[صفحة المقاييس](https://phorminx.net/benchmarks) — الفحص السريع الذي أجراه المطوّر بنفسه.",
          "[Impossible G](https://impossibleg.org) — المنظمة التي تقف وراء المشروع."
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
    "heroImage": "/images/phorminx-review-hero-ko.webp",
    "title": "Phorminx 리뷰: Windows용 오픈소스 받아쓰기·회의 노트 앱",
    "seoTitle": "Phorminx 리뷰: Windows 오픈소스 받아쓰기, MIT",
    "intro": "개발사에 따르면 Phorminx는 받아쓰기, 회의 실시간 전사와 번역, 검색 가능한 노트를 제공하는 로컬 우선 방식의 Windows용 오픈소스 앱입니다. 음성 인식은 내 PC에서 실행된다고 개발사는 설명합니다. 이 리뷰는 기능, 한계, 대안을 다룹니다.",
    "metaDescription": "Phorminx는 받아쓰기와 회의 노트용 MIT 라이선스 Windows 앱으로, 개발사에 따르면 음성 인식을 내 PC에서 실행합니다. 한계와 출처를 정리했습니다.",
    "twitterDescription": "Phorminx 리뷰: 개발사에 따르면 PC에서 음성 모델과 Ollama를 사용하는 Windows용 오픈소스 받아쓰기·회의 전사 앱. 알파 버전. 출처 확인, 직접 테스트 없음.",
    "audience": "어떤 앱에서든 받아쓰기를 하거나 회의를 따라가며 번역하고 싶은 Windows 10·11 사용자, 그리고 오디오와 텍스트가 어디서 처리되는지와 한계가 무엇인지 개발사 설명을 알고 싶은 분.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "phorminx review",
    "targetKeywords": [
      "phorminx 리뷰",
      "windows 오픈소스 받아쓰기 앱",
      "회의 전사 번역 windows",
      "whisper vosk ollama windows 앱",
      "phorminx 받아쓰기 회의"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**개발사에 따르면 Phorminx는 단축키로 어떤 앱에서든 음성을 텍스트로 바꾸고, 회의를 전사·번역하며, 음성 인식과 Ollama 모델을 내 PC에서 실행하는 오픈소스 Windows 앱입니다.** x64용 Windows 10·11을 지원하는 알파 버전 소프트웨어이며 MIT 라이선스입니다. 이 리뷰는 저장소, 개발사 웹사이트, 릴리스 페이지를 바탕으로 했으며 직접 테스트한 것이 아닙니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Phorminx는 내 음성을 클라우드로 보내나요?",
        "answer": "개발사에 따르면 기본값으로는 보내지 않습니다. 개인정보 페이지는 오디오가 전사되는 동안 메모리에 보관되며 업로드되지 않는다고 하고, README는 음성 인식이 로컬에서 실행된다고 합니다. 선택 사항인 원격 어시스턴트, HTTP 액션, AI 링크는 사용자가 고른 대상으로 텍스트를 보내며, README는 이 옵션들이 로컬 전용 개인정보 보장은 아니라고 밝힙니다. PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다.",
        "bullets": [
          "저장소 기준 MIT 라이선스이며, 웹사이트는 Phorminx를 무료 오픈소스라고 소개합니다.",
          "x64용 Windows 10(버전 1809 이상)과 Windows 11. README는 알파 버전 소프트웨어라고 합니다.",
          "확인한 최신 릴리스: 0.2.10, 2026년 12월 11일 공개."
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
        "label": "Phorminx 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "Phorminx가 하는 일",
        "anchor": "what-is-phorminx"
      },
      {
        "label": "엔진과 한계",
        "anchor": "engines-and-limits"
      },
      {
        "label": "개인정보, 동의, 한계",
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
            "text": "개발사에 따르면 Phorminx는 받아쓰기, 회의 실시간 전사와 번역, 검색 가능한 노트를 제공하며 음성 인식을 PC에서 실행하는 Windows용 오픈소스 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "Ctrl+Alt+Space를 누르고 Dictate를 고른 뒤 말하면 사용 중이던 앱에 텍스트가 입력됩니다. README에 따르면 회의에서는 마이크와 컴퓨터 오디오를 함께 캡처하고 줄 단위로 번역할 수 있습니다."
          }
        ],
        "items": [
          "README 기준 엔진: Instant 모드는 Vosk, Accurate 모드는 Whisper(Vulkan GPU는 선택), 서식 정리·번역·어시스턴트에는 Ollama 모델.",
          "개발사 설명에 따른 개인정보: 음성 인식은 PC에서 실행되고 오디오는 메모리에 보관됩니다. 원격 어시스턴트와 HTTP 액션은 선택 사항입니다.",
          "추가 기능: 프롬프트 라이브러리, 스크린샷 OCR을 쓰는 조사 노트, 기본값이 꺼짐인 Tor 기반 P2P 메시지.",
          "요구 사항: x64용 Windows 10(버전 1809 이상) 또는 Windows 11, 모델용 디스크 수 GB. README는 알파 버전 소프트웨어라고 합니다.",
          "확인한 최신 릴리스: 0.2.10, 2026년 12월 11일 공개."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Phorminx 받기",
        "content": [
          "**Phorminx는 공식 웹사이트나 GitHub 릴리스 페이지에서 내려받을 수 있습니다.** 릴리스에는 Phorminx-x64-setup.exe 설치 파일이 있으며, 다운로드 페이지에 따르면 알파 설치 파일은 코드 서명이 없어 처음 실행할 때 Windows SmartScreen이 경고할 수 있습니다. 설치 후 설정 과정에서 음성 모델과 Ollama를 내려받습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[phorminx.net](https://phorminx.net)"
          },
          {
            "항목": "다운로드(최신 릴리스)",
            "링크": "[Phorminx 릴리스](https://github.com/impossibleG/phorminx/releases)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 Phorminx](https://github.com/impossibleG/phorminx)"
          },
          {
            "항목": "개인정보 페이지",
            "링크": "[Phorminx 개인정보 페이지](https://phorminx.net/privacy)"
          },
          {
            "항목": "시작하기",
            "링크": "[시작 가이드](https://github.com/impossibleG/phorminx/blob/main/docs/GETTING-STARTED.md)"
          }
        ],
        "note": "다운로드 페이지는 자체 페이지나 GitHub 릴리스의 설치 파일만 실행하라고 안내하며 체크섬은 제공하지 않습니다. README에 따르면 소스 빌드 방법은 [개발 가이드](https://github.com/impossibleG/phorminx/blob/main/docs/DEVELOPMENT.md)에 있습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Phorminx"
        ],
        "rows": [
          {
            "항목": "버전",
            "Phorminx": "0.2.10"
          },
          {
            "항목": "공개일",
            "Phorminx": "2026년 12월 11일"
          },
          {
            "항목": "마지막 커밋",
            "Phorminx": "2026년 12월 11일"
          },
          {
            "항목": "라이선스",
            "Phorminx": "MIT(저장소 기준)"
          },
          {
            "항목": "플랫폼",
            "Phorminx": "Windows 10·11, x64"
          },
          {
            "항목": "처리 방식",
            "Phorminx": "PC에서(개발사 설명)"
          },
          {
            "항목": "가격",
            "Phorminx": "무료(개발사 설명)"
          },
          {
            "항목": "개발사",
            "Phorminx": "Impossible G(웹사이트), 국가 미표기"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-phorminx",
        "title": "Phorminx가 하는 일",
        "content": [
          "**Phorminx는 받아쓰기, 회의, 노트를 위한 Windows 앱입니다. Ctrl+Alt+Space를 누르고 말하면 사용 중이던 앱에 텍스트가 입력됩니다.** README에 따르면 말하는 동안 상태 표시줄에 실시간 텍스트가 나타나고, 누르고 말하기와 토글 모드가 있으며, 받아쓰기 기록은 기본 7일간 보관됩니다(1일, 30일, 무제한, 끄기 선택 가능).",
          "서식 정리는 Ollama 모델로 처리하며 강도는 Raw부터 Structured까지입니다. 사전이 이름과 전문 용어를 바로잡고, 앱별 프로필로 프로그램마다 스타일을 정하며, 프롬프트 라이브러리에는 이름과 버전이 있는 지시문을 저장해 @로 삽입할 수 있습니다. 검토 패널에서는 직전 받아쓰기를 편집, 재정리, 교체할 수 있습니다.",
          "회의에서는 README에 따르면 마이크와 컴퓨터 오디오를 타임스탬프와 함께 캡처하고, 원문·번역·둘 다 보기를 지원하며, 놓친 내용을 어시스턴트에게 묻는 사이드 컴패니언을 제공합니다. 조사 노트는 클립보드 텍스트, OCR로 읽은 스크린샷, 링크, 음성 메모를 카드로 모으고, Tor 기반 메시지는 기본값이 꺼짐입니다."
        ]
      },
      "details": {
        "id": "engines-and-limits",
        "title": "엔진과 한계",
        "content": [
          "**Phorminx는 두 가지 음성 엔진과 텍스트 작업용 Ollama 모델을 함께 씁니다.** README에 따르면 Instant 모드는 속도를 위해 Vosk를, Accurate 모드는 Whisper를 사용하고 Vulkan GPU 경로는 선택 사항이며, Ollama가 서식 정리, 회의 번역, 어시스턴트 코멘트를 맡습니다."
        ],
        "columns": [
          "항목",
          "프로젝트 설명",
          "한계"
        ],
        "rows": [
          {
            "항목": "음성 엔진",
            "프로젝트 설명": "Vosk(Instant), Whisper(Accurate), README 기준",
            "한계": "정확도는 여기서 테스트 안 함"
          },
          {
            "항목": "언어",
            "프로젝트 설명": "Instant는 영어만(벤치마크 페이지)",
            "한계": "언어 목록 없음"
          },
          {
            "항목": "서식 정리와 번역",
            "프로젝트 설명": "앱에서 고르는 Ollama 모델(README)",
            "한계": "기기와 모델에 따라 다름"
          },
          {
            "항목": "하드웨어",
            "프로젝트 설명": "모델용 디스크 수 GB, Vulkan GPU 선택",
            "한계": "RAM 수치 없음"
          },
          {
            "항목": "플랫폼",
            "프로젝트 설명": "Windows 10(1809+)·11, x64",
            "한계": "macOS·Linux·모바일 없음"
          },
          {
            "항목": "설치 파일",
            "프로젝트 설명": "사용자별 설치, 알파 빌드는 서명 없음",
            "한계": "SmartScreen이 경고할 수 있음"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보, 동의, 한계",
        "content": [
          "**개발사에 따르면 Phorminx는 음성 처리를 PC에서 합니다. 개인정보 페이지는 오디오가 전사되는 동안 메모리에 보관되며 업로드되지 않는다고 하고, README는 음성 인식이 로컬에서 실행된다고 합니다.** PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다."
        ],
        "items": [
          "README는 정식 빌드의 캡처 경로가 녹음을 디스크에 저장하지 않고 오디오를 메모리에 보관한다고 합니다. 웹사이트의 회의 설명에는 최종 전사를 위해 암호화된 녹음을 다시 처리한다는 언급도 있어 두 설명이 어떻게 맞물리는지 페이지에 나와 있지 않으므로, 저장된 회의에 무엇이 남는지 직접 확인하세요.",
          "선택 사항인 원격 기능은 텍스트를 PC 밖으로 보냅니다. AI 링크(기본값 꺼짐)는 Claude Code 또는 Codex CLI를 통해 전사 텍스트를 본인의 Claude 또는 ChatGPT 계정으로 보내고, 원격 어시스턴트 제공자와 HTTP 액션은 설정한 컨텍스트를 선택한 대상으로 보냅니다. README는 이 옵션들이 로컬 전용 개인정보 보장은 아니며, 원격 제공자가 요금을 부과하고 자체 데이터 정책을 적용할 수 있다고 밝힙니다.",
          "개발사는 그 밖의 네트워크 사용도 설명합니다. 모델 다운로드, 기본값으로 켜져 있는 GitHub Releases 일일 업데이트 확인(서명된 메타데이터와 설치 파일 해시 검증, 설정에서 끌 수 있음), Send를 눌렀을 때만 전송되는 피드백이 그것입니다. 개인정보 페이지는 웹사이트가 쿠키나 분석 도구를 쓰지 않는다고 합니다.",
          "README에 따르면 저장된 텍스트는 %LOCALAPPDATA%\\Phorminx 아래에 있습니다. 받아쓰기 기록을 꺼도 저장된 회의 세션은 삭제되지 않으며, 조사 노트는 직접 삭제할 때까지 유지됩니다.",
          "받아쓰기와 회의 캡처는 본인과 다른 사람이 말한 내용을 처리합니다. 통화나 다른 사람을 녹음한다면 동의를 받고 적용되는 녹음 및 개인정보 규정을 지킬 책임은 사용자에게 있습니다. PromptQuorum이 읽은 페이지는 이 점을 다루지 않으며, 이는 법률 자문이 아닙니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Phorminx와 대안 비교",
        "content": [
          "디렉터리에는 다음 받아쓰기·회의 도구도 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격(각 개발사 설명)"
        ],
        "rows": [
          {
            "도구": "Phorminx",
            "이럴 때 선택": "받아쓰기와 회의 실시간 전사·번역을 하나의 오픈소스 Windows 앱으로 쓰고 싶을 때",
            "가격(각 개발사 설명)": "무료"
          },
          {
            "도구": "[Handy](/ko/power-local-llm/handy-review)",
            "이럴 때 선택": "Mac과 Linux에서도 쓸 수 있는 오픈소스 받아쓰기 앱을 원할 때",
            "가격(각 개발사 설명)": "무료"
          },
          {
            "도구": "[Note67](/ko/power-local-llm/note67-review)",
            "이럴 때 선택": "Windows와 Mac용 오픈소스 회의 노트 앱을 원할 때",
            "가격(각 개발사 설명)": "무료"
          },
          {
            "도구": "[Meetily](/ko/power-local-llm/meetily-review)",
            "이럴 때 선택": "화자 구분과 Ollama 요약이 있는 회의 어시스턴트를 원할 때",
            "가격(각 개발사 설명)": "프리미엄"
          },
          {
            "도구": "[Superwhisper](/ko/power-local-llm/superwhisper-review)",
            "이럴 때 선택": "컴퓨터와 휴대폰에서 쓰고 클라우드 모델도 선택할 수 있는 받아쓰기 앱을 원할 때",
            "가격(각 개발사 설명)": "프리미엄"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Phorminx는 무료인가요?",
            "a": "개발사에 따르면 그렇습니다. 웹사이트는 무료 오픈소스라고 하며, 저장소는 원본 소스에 MIT 라이선스를 적용합니다. 서드파티 라이브러리, 런타임, 내려받은 모델은 각자의 라이선스를 유지하고, README에 따르면 연결하는 원격 제공자는 사용 요금을 부과할 수 있습니다."
          },
          {
            "q": "Phorminx는 어떤 Windows 버전에서 실행되나요?",
            "a": "다운로드 페이지에 따르면 x64용 Windows 10 버전 1809 이상과 Windows 11입니다. macOS, Linux, 모바일 빌드는 나와 있지 않습니다."
          },
          {
            "q": "Phorminx에 Ollama가 필요한가요?",
            "a": "README에 따르면 필요하지 않습니다. Ollama는 선택 사항이며 AI 서식 정리 없이도 받아쓰기는 동작합니다. 설정 과정에서 작은 서식 정리 모델과 함께 Ollama를 설치할 수 있고, 회의 번역과 어시스턴트의 자동 코멘트는 Ollama 모델을 사용합니다."
          },
          {
            "q": "Phorminx는 오프라인에서 작동하나요?",
            "a": "개발사는 Phorminx가 내 컴퓨터에서 작업을 처리한다고 하지만, 설정 과정에서 먼저 네트워크로 모델을 내려받고 업데이트 확인(기본 매일), 피드백, 원격 어시스턴트도 네트워크를 씁니다. 페이지에는 테스트를 거친 오프라인 모드 설명이 없으며 PromptQuorum도 테스트하지 않았습니다."
          },
          {
            "q": "Phorminx는 어떤 언어를 지원하나요?",
            "a": "전체 목록은 공개되어 있지 않습니다. 개발사의 벤치마크 페이지에 따르면 Instant 모드(Vosk)는 영어만 지원하고, Accurate 모드는 포르투갈어로 확인되었으며, 스타터 번들은 영어입니다. PromptQuorum은 언어별 정확도를 테스트하지 않았습니다."
          },
          {
            "q": "Phorminx로 회의나 다른 사람을 녹음해도 되나요?",
            "a": "PromptQuorum이 읽은 페이지는 다른 사람의 녹음을 다루지 않습니다. 거주 지역에 따라 통화 녹음에 모든 참여자의 동의가 필요할 수 있으니 적용되는 규정을 확인하세요. 이는 법률 자문이 아닙니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Phorminx는 개발사의 설명대로 음성 인식을 PC에서 실행하면서 받아쓰기와 회의 실시간 전사·번역을 하나의 오픈소스 앱으로 쓰고 싶은 Windows 사용자에게 맞습니다.",
          "유의할 점: PromptQuorum은 속도와 정확도를 테스트하지 않았습니다. README와 다운로드 페이지에 따르면 프로젝트는 알파 버전 소프트웨어이고 설치 파일에 코드 서명이 없으며, 선택 사항인 원격 어시스턴트와 AI 링크는 텍스트를 제3자에게 보냅니다. 또한 시작한 지 몇 달 안 되었고(저장소는 2026년 9월 생성, 첫 릴리스는 10월), 확인한 페이지에는 회사, 주소, 국가가 나와 있지 않습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/impossibleG/phorminx) — README와 라이선스.",
          "[Releases](https://github.com/impossibleG/phorminx/releases) — 버전 0.2.10과 다운로드.",
          "[웹사이트](https://phorminx.net) — 기능과 개발사 설명.",
          "[개인정보 페이지](https://phorminx.net/privacy) — 저장되는 내용과 모든 연결.",
          "[다운로드 페이지](https://phorminx.net/download) — 요구 사항과 설치 안내.",
          "[벤치마크 페이지](https://phorminx.net/benchmarks) — 개발사가 직접 한 간단한 점검.",
          "[Impossible G](https://impossibleg.org) — 프로젝트를 운영하는 조직."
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
