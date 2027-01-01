// Murmure Review: free open-source dictation for Windows, macOS and Linux with an on-device Parakeet model
// Slug: murmure-review
// 2027-01-01: README, releases, latest commit (2026-12-31) and privacy policy re-checked. Facts read 2026-12-22 from the GitHub repository (README, LICENSE, PRIVACY_POLICY, releases, API), murmure.app and docs.murmure.app (About). Not hands-on tested, no network capture.
// Stale-project warning is OFF (release 2.1.0 on 2026-12-07, last commit 2026-12-31).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/murmure-review-hero-en.webp",
    title: "Murmure Review: Free Offline Dictation for Windows, Mac and Linux",
    seoTitle: "Murmure Review: Free Open-Source Dictation, AGPL-3.0",
    intro: "Murmure is a free, open-source dictation app for Windows, macOS and Linux. You press a shortcut, speak, and the text is inserted into the active app, using a speech model that runs on the CPU. This review covers features, privacy limits and alternatives.",
    metaDescription: "Murmure is a free AGPL-3.0 dictation app for Windows, Mac and Linux: on-device Parakeet model, 25 European languages and no telemetry.",
    twitterDescription: "Murmure is a free AGPL-3.0 dictation app for Windows, Mac and Linux: on-device Parakeet model, 25 European languages and no telemetry.",
    audience: "People on Windows, Mac or Linux who want free dictation into any app with transcription on the computer, and who want to know which optional features use the network.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "murmure review",
    targetKeywords: [
      "murmure review",
      "free offline dictation app",
      "open source speech to text windows",
      "parakeet dictation linux",
      "local dictation no telemetry"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Murmure is a free, open-source dictation app that transcribes on your computer and types into the app you are using, in 25 European languages with automatic detection.** It runs on Windows, macOS and Linux and needs no GPU. The source is AGPL-3.0.",
    quickAnswerTop: {
      en: {
        question: "Does Murmure send my audio to the cloud?",
        answer: "No. According to the project, transcription always runs on the device and audio is deleted after transcription. Text only leaves the computer if you connect the optional Prompt Mode to a remote server yourself.",
        bullets: [
          "Free, AGPL-3.0, no account and no telemetry, according to the project.",
          "Runs on the CPU; 25 European languages, detected automatically.",
          "Latest release: 2.1.0, published on 7 December 2026."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Get Murmure",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Murmure",
        anchor: "setup"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware-requirements"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What It Does",
        anchor: "what-is-murmure"
      },
      {
        label: "Model and Limits",
        anchor: "model-and-limits"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Privacy and Limits",
        anchor: "privacy"
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "Related Reading",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Murmure is a free dictation app for Windows, macOS and Linux that transcribes on the computer."
          },
          {
            type: "plain-terms",
            text: "You press a shortcut, speak, and the text is inserted into the active app. Optional modes can rewrite the text with a local or remote language model."
          }
        ],
        items: [
          "Speech model: a fine-tune of NVIDIA Parakeet TDT 0.6B v3, run on the CPU.",
          "25 European languages; Korean, Japanese and Chinese are not covered.",
          "Optional Prompt Mode uses Ollama or an OpenAI-compatible server you choose.",
          "The documentation lists no meeting transcription, no speaker identification and no mobile app.",
          "Latest release: 2.1.0, published on 7 December 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the repository and documentation; PromptQuorum has not hands-on tested Murmure."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get Murmure",
        content: [
          "**Install Murmure from the release page, with WinGet on Windows, or with the install script on Debian-based Linux.** There are also macOS disk images for Apple Silicon and Intel."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[murmure.app](https://www.murmure.app)"
          },
          {
            Item: "Downloads (all platforms)",
            Link: "[Murmure releases](https://github.com/Kieirra/murmure/releases)"
          },
          {
            Item: "WinGet (Windows)",
            Link: "[WinGet package](https://winstall.app/apps/Kieirra.Murmure)"
          },
          {
            Item: "Source code",
            Link: "[Murmure on GitHub](https://github.com/Kieirra/murmure)"
          },
          {
            Item: "Documentation",
            Link: "[Murmure documentation](https://docs.murmure.app)"
          },
          {
            Item: "Privacy policy",
            Link: "[Privacy policy](https://github.com/Kieirra/murmure/blob/main/PRIVACY_POLICY.md)"
          }
        ],
        note: "Windows needs version 10 or later and the Microsoft Visual C++ Redistributable, which most PCs already have. On GNOME under Wayland the shortcut must be set up by hand, and push-to-talk is not available there."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Murmure",
        content: [
          "**The steps follow the README.**"
        ],
        numberedItems: [
          "Windows: use the installer from the [releases page](https://github.com/Kieirra/murmure/releases) or run `winget install Kieirra.Murmure`.",
          "Debian-based Linux: run `curl -fsSL https://raw.githubusercontent.com/Kieirra/murmure/main/install.sh | sh` after reading the script, or install the .deb file.",
          "macOS: open the disk image for your processor, then allow microphone and accessibility access and restart the app.",
          "Set your shortcut and pick the microphone under Settings > System > Microphone.",
          "Hold or tap the shortcut, speak, and check that the text appears in your app."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware Requirements",
        items: [
          "**Processor.** The speech model runs on the CPU; no GPU is needed.",
          "**System.** Windows 10 or later with the Microsoft Visual C++ Redistributable, macOS (Apple Silicon or Intel) or Linux.",
          "**Microphone.** A good microphone matters; the troubleshooting notes list weak laptop and cheap USB microphones as causes of poor results."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "Murmure"
        ],
        rows: [
          {
            Attribute: "Version",
            Murmure: "2.1.0"
          },
          {
            Attribute: "Released",
            Murmure: "7 December 2026"
          },
          {
            Attribute: "Last commit",
            Murmure: "31 December 2026"
          },
          {
            Attribute: "Licence",
            Murmure: "AGPL-3.0; model CC BY 4.0"
          },
          {
            Attribute: "Platform",
            Murmure: "Windows 10+, macOS, Linux"
          },
          {
            Attribute: "Processing",
            Murmure: "On the CPU; no GPU needed"
          },
          {
            Attribute: "Price",
            Murmure: "Free"
          }
        ]
      },
      whatIs: {
        id: "what-is-murmure",
        title: "What Murmure Does",
        content: [
          "**Murmure is a push-to-talk and hands-free dictation tool that inserts the transcript into any app.** The default record mode lets you hold the shortcut or tap it to start and stop.",
          "A custom dictionary and formatting rules correct names, capitalization, punctuation and replacements. Transcription history is kept in memory only, for the last 5 entries.",
          "Optional extensions are Prompt Mode (rewrite text with a language model), Voice Mode (hands-free control with trigger words), Smart Speech Mic (a phone as microphone) and a local HTTP API."
        ]
      },
      details: {
        id: "model-and-limits",
        title: "Model and Limits",
        content: [
          "**Murmure ships one speech model and covers European languages only.** The model is a fine-tune of NVIDIA Parakeet TDT 0.6B v3 and is released under CC BY 4.0."
        ],
        columns: [
          "Item",
          "What the project says",
          "Limit"
        ],
        rows: [
          {
            Item: "Languages",
            "What the project says": "25 European languages, auto-detected",
            Limit: "No Korean, Japanese or Chinese"
          },
          {
            Item: "Hardware",
            "What the project says": "Runs on the CPU, no GPU",
            Limit: "Speed depends on the computer"
          },
          {
            Item: "Meetings",
            "What the project says": "Not part of the app",
            Limit: "No speaker identification"
          },
          {
            Item: "Devices",
            "What the project says": "Windows, macOS, Linux",
            Limit: "No mobile app, no web version"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Write a message.** Put the cursor in any app, hold the shortcut and speak.",
          "**Fix names.** Add product and personal names to the custom dictionary.",
          "**Rewrite text.** Turn on Prompt Mode with Ollama or an OpenAI-compatible server to tidy the transcript.",
          "**Script it.** Use the local HTTP API on 127.0.0.1 from another program."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Using the wrong microphone.** Choose a specific device, raise the input volume and reduce background noise.",
          "**Releasing the key too early.** In push-to-talk, keep holding the key while you speak.",
          "**Expecting push-to-talk on GNOME Wayland.** Set up a system shortcut; push-to-talk is not available there.",
          "**Missing the Windows runtime.** An MSVCP140.dll error means the Visual C++ Redistributable is missing."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacy and Limits",
        content: [
          "**Transcription stays on the device; the update check and the optional features use the network.**"
        ],
        items: [
          "The privacy policy says no analytics or telemetry is included and no transcription is saved to disk by default.",
          "The app checks for updates at launch through GitHub; the policy says this can be switched off in Settings.",
          "Prompt Mode sends the transcript text and your prompt to the server you configure; a remote server therefore receives the text.",
          "The local HTTP API, if enabled, listens on 127.0.0.1 and can be reached by other software on the same computer."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Murmure vs. Alternatives",
        content: [
          "These dictation tools are also in the directory."
        ],
        columns: [
          "Tool",
          "Pick it when",
          "Price"
        ],
        rows: [
          {
            Tool: "Murmure",
            "Pick it when": "You want free dictation on Windows, Mac or Linux for European languages",
            Price: "Free"
          },
          {
            Tool: "[Handy](/power-local-llm/handy-review)",
            "Pick it when": "You want free desktop dictation with a different model choice",
            Price: "Free"
          },
          {
            Tool: "[MacParakeet](/power-local-llm/macparakeet-review)",
            "Pick it when": "You use an Apple Silicon Mac and want meeting recording too",
            Price: "Free"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Murmure free?",
            a: "Yes. The project states that it is free, open source under AGPL-3.0 and has no business model."
          },
          {
            q: "Which languages does Murmure support?",
            a: "25 European languages, detected automatically. Korean, Japanese and Chinese are not covered."
          },
          {
            q: "Does Murmure need a GPU?",
            a: "No. The project says the model runs on the CPU."
          },
          {
            q: "Does Murmure work offline?",
            a: "Yes. Transcription needs no internet connection. Only the update check and optional features such as a remote language model use the network."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Murmure suits people who want free, open-source dictation for European languages on Windows, Mac or Linux, with transcription on the computer.",
          "The limits: no Korean, Japanese or Chinese, and no meeting transcription or speaker identification."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/Kieirra/murmure) — README and licence.",
          "[Releases](https://github.com/Kieirra/murmure/releases) — version 2.1.0.",
          "[Privacy policy](https://github.com/Kieirra/murmure/blob/main/PRIVACY_POLICY.md) — data handling.",
          "[Documentation](https://docs.murmure.app/about/) — scope and licence.",
          "[murmure.app](https://www.murmure.app) — features and languages."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Local LLM Voice and Audio Compared](/power-local-llm/local-llm-voice-audio-compared) — speech tools side by side.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    nugget: {
      angle: "25-language offline dictation on the CPU",
      fact: "Murmure transcribes on the CPU in 25 European languages with automatic detection and inserts the text into the app in use.",
      sourceUrl: "https://github.com/Kieirra/murmure#readme",
      readDate: "2027-01-01"
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/murmure-review-hero-de.webp",
    title: "Murmure Rezension: Kostenloses Offline-Diktat für Windows, Mac und Linux",
    seoTitle: "Murmure Rezension: Freies Open-Source-Diktat, AGPL-3.0",
    intro: "Murmure ist eine kostenlose Open-Source-Diktier-App für Windows, macOS und Linux. Sie drücken ein Tastenkürzel, sprechen, und der Text wird in die aktive App eingefügt, mit einem Sprachmodell, das auf der CPU läuft. Diese Rezension behandelt Funktionen, Datenschutzgrenzen und Alternativen.",
    metaDescription: "Murmure ist eine kostenlose AGPL-3.0-Diktier-App für Windows, Mac und Linux: lokales Parakeet-Modell, 25 europäische Sprachen, ohne Telemetrie.",
    twitterDescription: "Murmure ist eine kostenlose AGPL-3.0-Diktier-App für Windows, Mac und Linux: lokales Parakeet-Modell, 25 europäische Sprachen, ohne Telemetrie.",
    audience: "Nutzer von Windows, Mac oder Linux, die kostenloses Diktat in jede App mit Transkription auf dem Rechner möchten und wissen wollen, welche optionalen Funktionen das Netz nutzen.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "murmure review",
    targetKeywords: [
      "murmure test",
      "kostenlose offline diktier app",
      "open source spracherkennung windows",
      "parakeet diktat linux",
      "lokales diktat ohne telemetrie"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Murmure ist eine kostenlose Open-Source-Diktier-App, die auf Ihrem Rechner transkribiert und in die gerade genutzte App schreibt, in 25 europäischen Sprachen mit automatischer Erkennung.** Sie läuft unter Windows, macOS und Linux und braucht keine GPU. Der Quellcode steht unter AGPL-3.0.",
    quickAnswerTop: {
      de: {
        question: "Sendet Murmure meine Audiodaten in die Cloud?",
        answer: "Nein. Laut Projekt läuft die Transkription immer auf dem Gerät, und Audio wird nach der Transkription gelöscht. Text verlässt den Rechner nur, wenn Sie den optionalen Prompt-Modus selbst mit einem entfernten Server verbinden.",
        bullets: [
          "Kostenlos, AGPL-3.0, kein Konto und keine Telemetrie, laut Projekt.",
          "Läuft auf der CPU; 25 europäische Sprachen, automatisch erkannt.",
          "Neueste Version: 2.1.0, veröffentlicht am 7. Dezember 2026."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Murmure holen",
        anchor: "get-it"
      },
      {
        label: "Murmure einrichten",
        anchor: "setup"
      },
      {
        label: "Hardware-Anforderungen",
        anchor: "hardware-requirements"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Was die App kann",
        anchor: "what-is-murmure"
      },
      {
        label: "Modell und Grenzen",
        anchor: "model-and-limits"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Datenschutz und Grenzen",
        anchor: "privacy"
      },
      {
        label: "Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
        anchor: "faq"
      },
      {
        label: "Fazit",
        anchor: "verdict"
      },
      {
        label: "Quellen",
        anchor: "sources"
      },
      {
        label: "Weiterlesen",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Murmure ist eine kostenlose Diktier-App für Windows, macOS und Linux, die auf dem Rechner transkribiert."
          },
          {
            type: "plain-terms",
            text: "Sie drücken ein Tastenkürzel, sprechen, und der Text wird in die aktive App eingefügt. Optionale Modi können den Text mit einem lokalen oder entfernten Sprachmodell umschreiben."
          }
        ],
        items: [
          "Sprachmodell: ein Feintuning von NVIDIA Parakeet TDT 0.6B v3, auf der CPU ausgeführt.",
          "25 europäische Sprachen; Koreanisch, Japanisch und Chinesisch sind nicht abgedeckt.",
          "Der optionale Prompt-Modus nutzt Ollama oder einen OpenAI-kompatiblen Server Ihrer Wahl.",
          "Laut Dokumentation gibt es keine Meeting-Transkription, keine Sprechererkennung und keine mobile App.",
          "Neueste Version: 2.1.0, veröffentlicht am 7. Dezember 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Beruht auf Repository und Dokumentation; PromptQuorum hat Murmure nicht selbst ausprobiert."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Murmure bekommen",
        content: [
          "**Installieren Sie Murmure von der Release-Seite, unter Windows mit WinGet oder unter Debian-basiertem Linux mit dem Installationsskript.** Für macOS gibt es Disk-Images für Apple Silicon und Intel."
        ],
        columns: [
          "Angebot",
          "Link"
        ],
        rows: [
          {
            Angebot: "Website",
            Link: "[murmure.app](https://www.murmure.app)"
          },
          {
            Angebot: "Downloads (alle Plattformen)",
            Link: "[Murmure releases](https://github.com/Kieirra/murmure/releases)"
          },
          {
            Angebot: "WinGet (Windows)",
            Link: "[WinGet package](https://winstall.app/apps/Kieirra.Murmure)"
          },
          {
            Angebot: "Quellcode",
            Link: "[Murmure on GitHub](https://github.com/Kieirra/murmure)"
          },
          {
            Angebot: "Dokumentation",
            Link: "[Murmure documentation](https://docs.murmure.app)"
          },
          {
            Angebot: "Datenschutzerklärung",
            Link: "[Privacy policy](https://github.com/Kieirra/murmure/blob/main/PRIVACY_POLICY.md)"
          }
        ],
        note: "Windows braucht Version 10 oder neuer und das Microsoft Visual C++ Redistributable, das die meisten PCs schon haben. Unter GNOME mit Wayland muss das Tastenkürzel von Hand eingerichtet werden, Push-to-talk ist dort nicht verfügbar."
      },
      setup: {
        id: "setup",
        title: "Murmure einrichten",
        content: [
          "**Die Schritte folgen dem README.**"
        ],
        numberedItems: [
          "Windows: Installer von der [Release-Seite](https://github.com/Kieirra/murmure/releases) nutzen oder `winget install Kieirra.Murmure` ausführen.",
          "Debian-basiertes Linux: das Skript lesen und `curl -fsSL https://raw.githubusercontent.com/Kieirra/murmure/main/install.sh | sh` ausführen oder die .deb-Datei installieren.",
          "macOS: das Image für Ihren Prozessor öffnen, Mikrofon- und Bedienungshilfen-Zugriff erlauben und die App neu starten.",
          "Tastenkürzel festlegen und unter Settings > System > Microphone das Mikrofon wählen.",
          "Kürzel halten oder antippen, sprechen und prüfen, ob der Text in Ihrer App erscheint."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware-Anforderungen",
        items: [
          "**Prozessor.** Das Sprachmodell läuft auf der CPU; eine GPU ist nicht nötig.",
          "**System.** Windows 10 oder neuer mit Microsoft Visual C++ Redistributable, macOS (Apple Silicon oder Intel) oder Linux.",
          "**Mikrofon.** Die Hilfeseiten nennen schwache Laptop- und billige USB-Mikrofone als Ursache für schlechte Ergebnisse."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "Murmure"
        ],
        rows: [
          {
            Merkmal: "Version",
            Murmure: "2.1.0"
          },
          {
            Merkmal: "Veröffentlicht",
            Murmure: "7. Dezember 2026"
          },
          {
            Merkmal: "Letzter Commit",
            Murmure: "31. Dezember 2026"
          },
          {
            Merkmal: "Lizenz",
            Murmure: "AGPL-3.0; Modell CC BY 4.0"
          },
          {
            Merkmal: "Plattform",
            Murmure: "Windows 10+, macOS, Linux"
          },
          {
            Merkmal: "Verarbeitung",
            Murmure: "Auf der CPU; keine GPU nötig"
          },
          {
            Merkmal: "Preis",
            Murmure: "Kostenlos"
          }
        ]
      },
      whatIs: {
        id: "what-is-murmure",
        title: "Was Murmure kann",
        content: [
          "**Murmure ist ein Push-to-talk- und Freihand-Diktierwerkzeug, das das Transkript in jede App einfügt.** Im Standard-Aufnahmemodus halten Sie das Tastenkürzel oder tippen es kurz an, um zu starten und zu stoppen.",
          "Ein eigenes Wörterbuch und Formatierungsregeln korrigieren Namen, Groß- und Kleinschreibung, Zeichensetzung und Ersetzungen. Der Transkriptionsverlauf liegt nur im Arbeitsspeicher, für die letzten 5 Einträge.",
          "Optionale Erweiterungen sind der Prompt-Modus (Text mit einem Sprachmodell umschreiben), der Sprachmodus (Freihandsteuerung mit Auslösewörtern), Smart Speech Mic (ein Smartphone als Mikrofon) und eine lokale HTTP-API."
        ]
      },
      details: {
        id: "model-and-limits",
        title: "Modell und Grenzen",
        content: [
          "**Murmure liefert ein Sprachmodell mit und deckt nur europäische Sprachen ab.** Das Modell ist ein Feintuning von NVIDIA Parakeet TDT 0.6B v3 und steht unter CC BY 4.0."
        ],
        columns: [
          "Punkt",
          "Laut Projekt",
          "Grenze"
        ],
        rows: [
          {
            Punkt: "Sprachen",
            "Laut Projekt": "25 europäische, automatisch erkannt",
            Grenze: "Kein Koreanisch, Japanisch, Chinesisch"
          },
          {
            Punkt: "Hardware",
            "Laut Projekt": "Läuft auf der CPU, keine GPU",
            Grenze: "Tempo hängt vom Rechner ab"
          },
          {
            Punkt: "Meetings",
            "Laut Projekt": "Nicht Teil der App",
            Grenze: "Keine Sprechererkennung"
          },
          {
            Punkt: "Geräte",
            "Laut Projekt": "Windows, macOS, Linux",
            Grenze: "Keine mobile App, keine Webversion"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Nachricht schreiben.** Cursor in eine App setzen, Kürzel halten und sprechen.",
          "**Namen korrigieren.** Produkt- und Personennamen ins eigene Wörterbuch eintragen.",
          "**Text überarbeiten.** Den Prompt-Modus mit Ollama oder einem OpenAI-kompatiblen Server aktivieren.",
          "**Automatisieren.** Die lokale HTTP-API auf 127.0.0.1 aus anderen Programmen nutzen."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Falsches Mikrofon.** Ein bestimmtes Gerät wählen, Eingangslautstärke erhöhen, Lärm verringern.",
          "**Taste zu früh loslassen.** Bei Push-to-Talk die Taste beim Sprechen gedrückt halten.",
          "**Push-to-Talk unter GNOME Wayland erwarten.** Ein System-Kürzel einrichten; Push-to-Talk gibt es dort nicht.",
          "**Fehlende Windows-Laufzeit.** Ein MSVCP140.dll-Fehler bedeutet, dass das Visual C++ Redistributable fehlt."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenschutz und Grenzen",
        content: [
          "**Die Transkription bleibt auf dem Gerät; die Update-Prüfung und die optionalen Funktionen nutzen das Netz.**"
        ],
        items: [
          "Laut Datenschutzerklärung enthält die App keine Analyse- oder Telemetrie-Funktionen und speichert standardmäßig keine Transkription auf der Festplatte.",
          "Die App prüft beim Start über GitHub auf Updates; laut Erklärung lässt sich das in den Einstellungen abschalten.",
          "Der Prompt-Modus sendet Transkripttext und Ihren Prompt an den von Ihnen konfigurierten Server; ein entfernter Server erhält den Text also.",
          "Die lokale HTTP-API lauscht, sofern aktiviert, auf 127.0.0.1 und ist für andere Software auf demselben Rechner erreichbar."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Murmure im Vergleich",
        content: [
          "Diese Diktier-Tools stehen ebenfalls im Verzeichnis."
        ],
        columns: [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        rows: [
          {
            Tool: "Murmure",
            "Wählen, wenn": "Sie kostenloses Diktat für europäische Sprachen unter Windows, Mac oder Linux möchten",
            Preis: "Kostenlos"
          },
          {
            Tool: "[Handy](/de/power-local-llm/handy-review)",
            "Wählen, wenn": "Sie kostenloses Desktop-Diktat mit anderer Modellauswahl möchten",
            Preis: "Kostenlos"
          },
          {
            Tool: "[MacParakeet](/de/power-local-llm/macparakeet-review)",
            "Wählen, wenn": "Sie einen Apple-Silicon-Mac nutzen und auch Meetings aufnehmen möchten",
            Preis: "Kostenlos"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Murmure kostenlos?",
            a: "Ja. Laut Projekt ist es kostenlos, Open Source unter AGPL-3.0 und hat kein Geschäftsmodell."
          },
          {
            q: "Welche Sprachen unterstützt Murmure?",
            a: "25 europäische Sprachen, automatisch erkannt. Koreanisch, Japanisch und Chinesisch sind nicht abgedeckt."
          },
          {
            q: "Braucht Murmure eine GPU?",
            a: "Nein. Laut Projekt läuft das Modell auf der CPU."
          },
          {
            q: "Funktioniert Murmure offline?",
            a: "Ja. Die Transkription braucht keine Internetverbindung. Nur die Update-Prüfung und optionale Funktionen wie ein entferntes Sprachmodell nutzen das Netz."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "Murmure eignet sich für Nutzer, die kostenloses Open-Source-Diktat für europäische Sprachen unter Windows, Mac oder Linux mit Transkription auf dem Rechner wollen.",
          "Die Grenzen: kein Koreanisch, Japanisch oder Chinesisch und keine Meeting-Transkription oder Sprechererkennung."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[GitHub](https://github.com/Kieirra/murmure) — README und Lizenz.",
          "[Releases](https://github.com/Kieirra/murmure/releases) — Version 2.1.0.",
          "[Privacy policy](https://github.com/Kieirra/murmure/blob/main/PRIVACY_POLICY.md) — Datenverarbeitung.",
          "[Documentation](https://docs.murmure.app/about/) — Umfang und Lizenz.",
          "[murmure.app](https://www.murmure.app) — Funktionen und Sprachen."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Lokale LLMs für Sprache und Audio im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared) — Sprach-Tools nebeneinander.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Tools."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/murmure-review-hero-es.webp",
    title: "Reseña de Murmure: dictado gratis sin conexión para Windows, Mac y Linux",
    seoTitle: "Reseña de Murmure: dictado libre y gratis, AGPL-3.0",
    intro: "Murmure es una app gratuita y de código abierto de dictado para Windows, macOS y Linux. Pulsas un atajo, hablas y el texto se inserta en la app activa, con un modelo de voz que se ejecuta en la CPU. La reseña cubre funciones, límites de privacidad y alternativas.",
    metaDescription: "Murmure es una app de dictado gratuita AGPL-3.0 para Windows, Mac y Linux: modelo Parakeet local, 25 idiomas europeos y sin telemetría.",
    twitterDescription: "Murmure es una app de dictado gratuita AGPL-3.0 para Windows, Mac y Linux: modelo Parakeet local, 25 idiomas europeos y sin telemetría.",
    audience: "Personas con Windows, Mac o Linux que quieren dictado gratis en cualquier app con transcripción en el equipo y saber qué funciones opcionales usan la red.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "murmure review",
    targetKeywords: [
      "reseña murmure",
      "app de dictado gratis sin conexión",
      "voz a texto código abierto windows",
      "dictado parakeet linux",
      "dictado local sin telemetría"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Murmure es una app de dictado gratuita y de código abierto que transcribe en tu equipo y escribe en la app que usas, en 25 idiomas europeos con detección automática.** Funciona en Windows, macOS y Linux y no necesita GPU. El código es AGPL-3.0.",
    quickAnswerTop: {
      es: {
        question: "¿Murmure envía mi audio a la nube?",
        answer: "No. Según el proyecto, la transcripción siempre se ejecuta en el dispositivo y el audio se borra tras transcribir. El texto solo sale del equipo si conectas tú mismo el Modo Prompt opcional a un servidor remoto.",
        bullets: [
          "Gratis, AGPL-3.0, sin cuenta y sin telemetría, según el proyecto.",
          "Funciona en la CPU; 25 idiomas europeos, detectados automáticamente.",
          "Última versión: 2.1.0, publicada el 7 de diciembre de 2026."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obtener Murmure",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar Murmure",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace",
        anchor: "what-is-murmure"
      },
      {
        label: "Modelo y límites",
        anchor: "model-and-limits"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Errores comunes",
        anchor: "common-mistakes"
      },
      {
        label: "Privacidad y límites",
        anchor: "privacy"
      },
      {
        label: "Alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
        anchor: "faq"
      },
      {
        label: "Veredicto",
        anchor: "verdict"
      },
      {
        label: "Fuentes",
        anchor: "sources"
      },
      {
        label: "Lecturas relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Murmure es una app de dictado gratuita para Windows, macOS y Linux que transcribe en el equipo."
          },
          {
            type: "plain-terms",
            text: "Pulsas un atajo, hablas y el texto se inserta en la app activa. Modos opcionales pueden reescribir el texto con un modelo de lenguaje local o remoto."
          }
        ],
        items: [
          "Modelo de voz: un ajuste fino de NVIDIA Parakeet TDT 0.6B v3, ejecutado en la CPU.",
          "25 idiomas europeos; coreano, japonés y chino no están cubiertos.",
          "El Modo Prompt opcional usa Ollama o un servidor compatible con OpenAI que elijas.",
          "Según la documentación, no hay transcripción de reuniones, identificación de hablantes ni app móvil.",
          "Última versión: 2.1.0, publicada el 7 de diciembre de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en el repositorio y la documentación; PromptQuorum no ha probado Murmure."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Conseguir Murmure",
        content: [
          "**Instala Murmure desde la página de versiones, con WinGet en Windows o con el script de instalación en Linux basado en Debian.** También hay imágenes de disco de macOS para Apple Silicon e Intel."
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Web",
            Enlace: "[murmure.app](https://www.murmure.app)"
          },
          {
            Elemento: "Descargas (todas las plataformas)",
            Enlace: "[Murmure releases](https://github.com/Kieirra/murmure/releases)"
          },
          {
            Elemento: "WinGet (Windows)",
            Enlace: "[WinGet package](https://winstall.app/apps/Kieirra.Murmure)"
          },
          {
            Elemento: "Código fuente",
            Enlace: "[Murmure on GitHub](https://github.com/Kieirra/murmure)"
          },
          {
            Elemento: "Documentación",
            Enlace: "[Murmure documentation](https://docs.murmure.app)"
          },
          {
            Elemento: "Política de privacidad",
            Enlace: "[Privacy policy](https://github.com/Kieirra/murmure/blob/main/PRIVACY_POLICY.md)"
          }
        ],
        note: "Windows requiere la versión 10 o posterior y el Microsoft Visual C++ Redistributable, que la mayoría de los PC ya tiene. En GNOME con Wayland el atajo se configura a mano y no hay pulsar para hablar."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar Murmure",
        content: [
          "**Los pasos siguen el README.**"
        ],
        numberedItems: [
          "Windows: usa el instalador de la [página de versiones](https://github.com/Kieirra/murmure/releases) o ejecuta `winget install Kieirra.Murmure`.",
          "Linux basado en Debian: lee el script y ejecuta `curl -fsSL https://raw.githubusercontent.com/Kieirra/murmure/main/install.sh | sh`, o instala el archivo .deb.",
          "macOS: abre la imagen de tu procesador, permite micrófono y accesibilidad y reinicia la app.",
          "Define tu atajo y elige el micrófono en Settings > System > Microphone.",
          "Mantén o pulsa el atajo, habla y comprueba que el texto aparece en tu app."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        items: [
          "**Procesador.** El modelo de voz corre en la CPU; no hace falta GPU.",
          "**Sistema.** Windows 10 o posterior con Microsoft Visual C++ Redistributable, macOS (Apple Silicon o Intel) o Linux.",
          "**Micrófono.** La ayuda señala micrófonos de portátil flojos y USB baratos como causa de malos resultados."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "Murmure"
        ],
        rows: [
          {
            Atributo: "Versión",
            Murmure: "2.1.0"
          },
          {
            Atributo: "Publicada",
            Murmure: "7 de diciembre de 2026"
          },
          {
            Atributo: "Último commit",
            Murmure: "31 de diciembre de 2026"
          },
          {
            Atributo: "Licencia",
            Murmure: "AGPL-3.0; modelo CC BY 4.0"
          },
          {
            Atributo: "Plataforma",
            Murmure: "Windows 10+, macOS, Linux"
          },
          {
            Atributo: "Procesamiento",
            Murmure: "En la CPU; sin GPU"
          },
          {
            Atributo: "Precio",
            Murmure: "Gratis"
          }
        ]
      },
      whatIs: {
        id: "what-is-murmure",
        title: "Qué hace Murmure",
        content: [
          "**Murmure es una herramienta de dictado de pulsar para hablar y manos libres que inserta la transcripción en cualquier app.** En el modo de grabación por defecto mantienes el atajo o lo tocas para empezar y parar.",
          "Un diccionario propio y reglas de formato corrigen nombres, mayúsculas, puntuación y reemplazos. El historial de transcripciones solo está en memoria, con las últimas 5 entradas.",
          "Las extensiones opcionales son el Modo Prompt (reescribir texto con un modelo de lenguaje), el Modo Voz (control manos libres con palabras clave), Smart Speech Mic (el móvil como micrófono) y una API HTTP local."
        ]
      },
      details: {
        id: "model-and-limits",
        title: "Modelo y límites",
        content: [
          "**Murmure incluye un solo modelo de voz y cubre solo idiomas europeos.** El modelo es un ajuste fino de NVIDIA Parakeet TDT 0.6B v3 y se publica bajo CC BY 4.0."
        ],
        columns: [
          "Elemento",
          "Según el proyecto",
          "Límite"
        ],
        rows: [
          {
            Elemento: "Idiomas",
            "Según el proyecto": "25 europeos, autodetectados",
            "Límite": "Sin coreano, japonés ni chino"
          },
          {
            Elemento: "Hardware",
            "Según el proyecto": "Funciona en la CPU, sin GPU",
            "Límite": "La velocidad depende del equipo"
          },
          {
            Elemento: "Reuniones",
            "Según el proyecto": "No forman parte de la app",
            "Límite": "Sin identificación de hablantes"
          },
          {
            Elemento: "Dispositivos",
            "Según el proyecto": "Windows, macOS, Linux",
            "Límite": "Sin app móvil ni versión web"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Escribir un mensaje.** Pon el cursor en una app, mantén el atajo y habla.",
          "**Corregir nombres.** Añade nombres de productos y personas al diccionario propio.",
          "**Reescribir texto.** Activa el Modo Prompt con Ollama o un servidor compatible con OpenAI.",
          "**Automatizar.** Usa la API HTTP local en 127.0.0.1 desde otro programa."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Usar el micrófono equivocado.** Elige un dispositivo, sube el volumen de entrada y reduce el ruido.",
          "**Soltar la tecla antes de tiempo.** En push-to-talk, mantenla mientras hablas.",
          "**Esperar push-to-talk en GNOME Wayland.** Configura un atajo del sistema; allí no hay push-to-talk.",
          "**Falta el runtime de Windows.** Un error MSVCP140.dll indica que falta Visual C++ Redistributable."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidad y límites",
        content: [
          "**La transcripción se queda en el dispositivo; la comprobación de actualizaciones y las funciones opcionales usan la red.**"
        ],
        items: [
          "La política de privacidad dice que no incluye analítica ni telemetría y que no guarda transcripciones en disco por defecto.",
          "La app busca actualizaciones al iniciar a través de GitHub; según la política, se puede desactivar en Ajustes.",
          "El Modo Prompt envía el texto transcrito y tu prompt al servidor que configures; un servidor remoto recibe, por tanto, el texto.",
          "La API HTTP local, si se activa, escucha en 127.0.0.1 y otro software del mismo equipo puede acceder a ella."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Murmure frente a alternativas",
        content: [
          "Estas herramientas de dictado también están en el directorio."
        ],
        columns: [
          "Herramienta",
          "Elígela cuando",
          "Precio"
        ],
        rows: [
          {
            Herramienta: "Murmure",
            "Elígela cuando": "Quieres dictado gratis para idiomas europeos en Windows, Mac o Linux",
            Precio: "Gratis"
          },
          {
            Herramienta: "[Handy](/es/power-local-llm/handy-review)",
            "Elígela cuando": "Quieres dictado de escritorio gratis con otra elección de modelos",
            Precio: "Gratis"
          },
          {
            Herramienta: "[MacParakeet](/es/power-local-llm/macparakeet-review)",
            "Elígela cuando": "Usas un Mac con Apple Silicon y quieres grabar reuniones",
            Precio: "Gratis"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Murmure es gratis?",
            a: "Sí. El proyecto afirma que es gratis, de código abierto bajo AGPL-3.0 y sin modelo de negocio."
          },
          {
            q: "¿Qué idiomas admite Murmure?",
            a: "25 idiomas europeos, detectados automáticamente. Coreano, japonés y chino no están cubiertos."
          },
          {
            q: "¿Murmure necesita GPU?",
            a: "No. Según el proyecto, el modelo funciona en la CPU."
          },
          {
            q: "¿Murmure funciona sin conexión?",
            a: "Sí. La transcripción no necesita internet. Solo la comprobación de actualizaciones y funciones opcionales, como un modelo de lenguaje remoto, usan la red."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "Murmure encaja con quienes quieren dictado gratis y de código abierto para idiomas europeos en Windows, Mac o Linux, con transcripción en el equipo.",
          "Los límites: ni coreano, japonés ni chino, y no hay transcripción de reuniones ni identificación de hablantes."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[GitHub](https://github.com/Kieirra/murmure) — README y licencia.",
          "[Releases](https://github.com/Kieirra/murmure/releases) — versión 2.1.0.",
          "[Privacy policy](https://github.com/Kieirra/murmure/blob/main/PRIVACY_POLICY.md) — tratamiento de datos.",
          "[Documentation](https://docs.murmure.app/about/) — alcance y licencia.",
          "[murmure.app](https://www.murmure.app) — funciones e idiomas."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[LLM locales de voz y audio: comparativa](/es/power-local-llm/local-llm-voice-audio-compared) — herramientas de voz lado a lado.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/murmure-review-hero-fr.webp",
    title: "Avis Murmure : dictée gratuite hors ligne pour Windows, Mac et Linux",
    seoTitle: "Avis Murmure : dictée gratuite open source, AGPL-3.0",
    intro: "Murmure est une appli de dictée gratuite et open source pour Windows, macOS et Linux. Vous appuyez sur un raccourci, vous parlez, et le texte est inséré dans l’appli active, avec un modèle vocal qui tourne sur le processeur. Cet avis couvre fonctions, limites de confidentialité et alternatives.",
    metaDescription: "Murmure, appli de dictée gratuite AGPL-3.0 pour Windows, Mac et Linux : modèle Parakeet local, 25 langues européennes, sans télémétrie.",
    twitterDescription: "Murmure, appli de dictée gratuite AGPL-3.0 pour Windows, Mac et Linux : modèle Parakeet local, 25 langues européennes, sans télémétrie.",
    audience: "Utilisateurs de Windows, Mac ou Linux qui veulent une dictée gratuite dans n’importe quelle appli avec transcription sur l’ordinateur et savoir quelles fonctions optionnelles utilisent le réseau.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "murmure review",
    targetKeywords: [
      "test murmure",
      "appli de dictée gratuite hors ligne",
      "reconnaissance vocale open source windows",
      "dictée parakeet linux",
      "dictée locale sans télémétrie"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Murmure est une appli de dictée gratuite et open source qui transcrit sur votre ordinateur et écrit dans l’appli utilisée, en 25 langues européennes avec détection automatique.** Elle fonctionne sous Windows, macOS et Linux sans GPU. Le code est sous AGPL-3.0.",
    quickAnswerTop: {
      fr: {
        question: "Murmure envoie-t-il mon audio dans le cloud ?",
        answer: "Non. Selon le projet, la transcription s’exécute toujours sur l’appareil et l’audio est supprimé après la transcription. Le texte ne quitte l’ordinateur que si vous connectez vous-même le mode Prompt optionnel à un serveur distant.",
        bullets: [
          "Gratuit, AGPL-3.0, sans compte ni télémétrie, selon le projet.",
          "Fonctionne sur le processeur ; 25 langues européennes, détectées automatiquement.",
          "Dernière version : 2.1.0, parue le 7 décembre 2026."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Obtenir Murmure",
        anchor: "get-it"
      },
      {
        label: "Installer Murmure",
        anchor: "setup"
      },
      {
        label: "Matériel requis",
        anchor: "hardware-requirements"
      },
      {
        label: "En bref",
        anchor: "at-a-glance"
      },
      {
        label: "Ce que fait l’appli",
        anchor: "what-is-murmure"
      },
      {
        label: "Modèle et limites",
        anchor: "model-and-limits"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Confidentialité et limites",
        anchor: "privacy"
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "Lectures associées",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Murmure est une appli de dictée gratuite pour Windows, macOS et Linux qui transcrit sur l’ordinateur."
          },
          {
            type: "plain-terms",
            text: "Vous appuyez sur un raccourci, vous parlez, et le texte est inséré dans l’appli active. Des modes optionnels peuvent réécrire le texte avec un modèle de langage local ou distant."
          }
        ],
        items: [
          "Modèle vocal : un réglage fin de NVIDIA Parakeet TDT 0.6B v3, exécuté sur le processeur.",
          "25 langues européennes ; coréen, japonais et chinois ne sont pas couverts.",
          "Le mode Prompt optionnel utilise Ollama ou un serveur compatible OpenAI de votre choix.",
          "Selon la documentation, pas de transcription de réunions, pas d’identification des locuteurs et pas d’appli mobile.",
          "Dernière version : 2.1.0, parue le 7 décembre 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Basé sur le dépôt et la documentation ; PromptQuorum n’a pas essayé Murmure."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir Murmure",
        content: [
          "**Installez Murmure depuis la page des versions, avec WinGet sous Windows ou avec le script d’installation sous Linux dérivé de Debian.** Des images disque macOS existent pour Apple Silicon et Intel."
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[murmure.app](https://www.murmure.app)"
          },
          {
            "Élément": "Téléchargements (toutes plateformes)",
            Lien: "[Murmure releases](https://github.com/Kieirra/murmure/releases)"
          },
          {
            "Élément": "WinGet (Windows)",
            Lien: "[WinGet package](https://winstall.app/apps/Kieirra.Murmure)"
          },
          {
            "Élément": "Code source",
            Lien: "[Murmure on GitHub](https://github.com/Kieirra/murmure)"
          },
          {
            "Élément": "Documentation",
            Lien: "[Murmure documentation](https://docs.murmure.app)"
          },
          {
            "Élément": "Politique de confidentialité",
            Lien: "[Privacy policy](https://github.com/Kieirra/murmure/blob/main/PRIVACY_POLICY.md)"
          }
        ],
        note: "Windows requiert la version 10 ou plus et le Microsoft Visual C++ Redistributable, déjà présent sur la plupart des PC. Sous GNOME avec Wayland, le raccourci se configure à la main et l’appui pour parler n’est pas disponible."
      },
      setup: {
        id: "setup",
        title: "Installer Murmure",
        content: [
          "**Les étapes suivent le README.**"
        ],
        numberedItems: [
          "Windows : utilisez l’installeur de la [page des versions](https://github.com/Kieirra/murmure/releases) ou lancez `winget install Kieirra.Murmure`.",
          "Linux basé sur Debian : lisez le script puis lancez `curl -fsSL https://raw.githubusercontent.com/Kieirra/murmure/main/install.sh | sh`, ou installez le fichier .deb.",
          "macOS : ouvrez l’image adaptée à votre processeur, autorisez micro et accessibilité puis relancez l’appli.",
          "Choisissez votre raccourci et le micro dans Settings > System > Microphone.",
          "Maintenez ou tapez le raccourci, parlez et vérifiez que le texte apparaît."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Matériel requis",
        items: [
          "**Processeur.** Le modèle vocal tourne sur le CPU ; pas besoin de GPU.",
          "**Système.** Windows 10 ou plus avec Microsoft Visual C++ Redistributable, macOS (Apple Silicon ou Intel) ou Linux.",
          "**Micro.** L’aide cite les micros de portable faibles et les USB bon marché parmi les causes de mauvais résultats."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En bref",
        columns: [
          "Critère",
          "Murmure"
        ],
        rows: [
          {
            "Critère": "Version",
            Murmure: "2.1.0"
          },
          {
            "Critère": "Publiée le",
            Murmure: "7 décembre 2026"
          },
          {
            "Critère": "Dernier commit",
            Murmure: "31 décembre 2026"
          },
          {
            "Critère": "Licence",
            Murmure: "AGPL-3.0 ; modèle CC BY 4.0"
          },
          {
            "Critère": "Plateforme",
            Murmure: "Windows 10+, macOS, Linux"
          },
          {
            "Critère": "Traitement",
            Murmure: "Sur le processeur ; sans GPU"
          },
          {
            "Critère": "Prix",
            Murmure: "Gratuit"
          }
        ]
      },
      whatIs: {
        id: "what-is-murmure",
        title: "Ce que fait Murmure",
        content: [
          "**Murmure est un outil de dictée en appui pour parler et mains libres qui insère la transcription dans n’importe quelle appli.** Dans le mode d’enregistrement par défaut, vous maintenez le raccourci ou l’effleurez pour démarrer et arrêter.",
          "Un dictionnaire personnel et des règles de mise en forme corrigent noms, majuscules, ponctuation et remplacements. L’historique des transcriptions reste en mémoire, pour les 5 dernières entrées.",
          "Les extensions optionnelles sont le mode Prompt (réécrire le texte avec un modèle de langage), le mode Voix (commande mains libres par mots déclencheurs), Smart Speech Mic (le téléphone comme micro) et une API HTTP locale."
        ]
      },
      details: {
        id: "model-and-limits",
        title: "Modèle et limites",
        content: [
          "**Murmure livre un seul modèle vocal et ne couvre que des langues européennes.** Le modèle est un réglage fin de NVIDIA Parakeet TDT 0.6B v3, publié sous CC BY 4.0."
        ],
        columns: [
          "Élément",
          "Selon le projet",
          "Limite"
        ],
        rows: [
          {
            "Élément": "Langues",
            "Selon le projet": "25 européennes, détectées auto",
            Limite: "Pas de coréen, japonais, chinois"
          },
          {
            "Élément": "Matériel",
            "Selon le projet": "Tourne sur le processeur, sans GPU",
            Limite: "Vitesse selon l’ordinateur"
          },
          {
            "Élément": "Réunions",
            "Selon le projet": "Hors du périmètre de l’appli",
            Limite: "Pas d’identification des locuteurs"
          },
          {
            "Élément": "Appareils",
            "Selon le projet": "Windows, macOS, Linux",
            Limite: "Pas d’appli mobile ni de version web"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Écrire un message.** Placez le curseur, maintenez le raccourci et parlez.",
          "**Corriger les noms.** Ajoutez les noms de produits et de personnes au dictionnaire.",
          "**Reformuler.** Activez le mode Prompt avec Ollama ou un serveur compatible OpenAI.",
          "**Automatiser.** Utilisez l’API HTTP locale sur 127.0.0.1 depuis un autre programme."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Mauvais micro.** Choisissez un périphérique précis, montez le volume d’entrée et réduisez le bruit.",
          "**Lâcher la touche trop tôt.** En push-to-talk, gardez-la enfoncée en parlant.",
          "**Attendre le push-to-talk sous GNOME Wayland.** Créez un raccourci système ; il n’y en a pas là.",
          "**Runtime Windows manquant.** Une erreur MSVCP140.dll signale l’absence du Visual C++ Redistributable."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Confidentialité et limites",
        content: [
          "**La transcription reste sur l’appareil ; la recherche de mises à jour et les fonctions optionnelles utilisent le réseau.**"
        ],
        items: [
          "La politique de confidentialité indique qu’il n’y a ni analyse ni télémétrie et qu’aucune transcription n’est écrite sur le disque par défaut.",
          "L’appli cherche des mises à jour au lancement via GitHub ; selon la politique, cela peut se désactiver dans les réglages.",
          "Le mode Prompt envoie le texte transcrit et votre prompt au serveur que vous configurez ; un serveur distant reçoit donc le texte.",
          "L’API HTTP locale, si elle est activée, écoute sur 127.0.0.1 et d’autres logiciels du même ordinateur peuvent y accéder."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Murmure face aux alternatives",
        content: [
          "Ces outils de dictée figurent aussi dans l’annuaire."
        ],
        columns: [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        rows: [
          {
            Outil: "Murmure",
            "À choisir si": "Vous voulez une dictée gratuite pour les langues européennes sous Windows, Mac ou Linux",
            Prix: "Gratuit"
          },
          {
            Outil: "[Handy](/fr/power-local-llm/handy-review)",
            "À choisir si": "Vous voulez une dictée de bureau gratuite avec un autre choix de modèles",
            Prix: "Gratuit"
          },
          {
            Outil: "[MacParakeet](/fr/power-local-llm/macparakeet-review)",
            "À choisir si": "Vous utilisez un Mac Apple Silicon et voulez aussi enregistrer des réunions",
            Prix: "Gratuit"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Murmure est-il gratuit ?",
            a: "Oui. Le projet indique qu’il est gratuit, open source sous AGPL-3.0 et sans modèle économique."
          },
          {
            q: "Quelles langues Murmure prend-il en charge ?",
            a: "25 langues européennes, détectées automatiquement. Le coréen, le japonais et le chinois ne sont pas couverts."
          },
          {
            q: "Murmure a-t-il besoin d’un GPU ?",
            a: "Non. Selon le projet, le modèle tourne sur le processeur."
          },
          {
            q: "Murmure fonctionne-t-il hors ligne ?",
            a: "Oui. La transcription n’a pas besoin d’Internet. Seules la recherche de mises à jour et des fonctions optionnelles, comme un modèle de langage distant, utilisent le réseau."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Murmure convient à ceux qui veulent une dictée gratuite et open source pour les langues européennes sous Windows, Mac ou Linux, avec transcription sur l’ordinateur.",
          "Les limites : ni coréen, ni japonais, ni chinois, et pas de transcription de réunions ni d’identification des locuteurs."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/Kieirra/murmure) — README et licence.",
          "[Releases](https://github.com/Kieirra/murmure/releases) — version 2.1.0.",
          "[Privacy policy](https://github.com/Kieirra/murmure/blob/main/PRIVACY_POLICY.md) — traitement des données.",
          "[Documentation](https://docs.murmure.app/about/) — périmètre et licence.",
          "[murmure.app](https://www.murmure.app) — fonctions et langues."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[LLM locaux pour la voix et l’audio : comparatif](/fr/power-local-llm/local-llm-voice-audio-compared) — outils vocaux côte à côte.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/murmure-review-hero-ja.webp",
    title: "Murmureレビュー：Windows・Mac・Linux向けの無料オフライン音声入力",
    seoTitle: "Murmureレビュー：無料のOSS音声入力、AGPL-3.0",
    intro: "Murmureは、Windows、macOS、Linux向けの無料のオープンソース音声入力アプリです。ショートカットを押して話すと、CPUで動く音声モデルが文字にして、使用中のアプリに挿入します。機能、プライバシー上の限界、代替ツールを扱います。",
    metaDescription: "MurmureはWindows・Mac・Linux向けの無料AGPL-3.0音声入力アプリ。端末内のParakeetモデル、欧州25言語、テレメトリーなし。",
    twitterDescription: "MurmureはWindows・Mac・Linux向けの無料AGPL-3.0音声入力アプリ。端末内のParakeetモデル、欧州25言語、テレメトリーなし。",
    audience: "Windows、Mac、Linuxで、コンピューター上の文字起こしにより任意のアプリへ無料で音声入力したい方、どの任意機能が通信するかを知りたい方向けです。",
    readTime: "読了5分",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "murmure review",
    targetKeywords: [
      "murmure レビュー",
      "無料 オフライン 音声入力",
      "オープンソース 音声認識 windows",
      "parakeet 音声入力 linux",
      "ローカル 音声入力 テレメトリーなし"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Murmureは、コンピューター上で文字起こしして使用中のアプリに入力する無料のオープンソース音声入力アプリで、欧州25言語を自動検出します。** Windows、macOS、Linuxで動作し、GPUは不要です。ソースはAGPL-3.0です。",
    quickAnswerTop: {
      ja: {
        question: "Murmureは音声をクラウドへ送りますか？",
        answer: "いいえ。プロジェクトによれば、文字起こしは常に端末上で行われ、音声は文字起こし後に削除されます。任意のPromptモードを自分でリモートサーバーにつないだ場合に限り、テキストがコンピューターの外へ出ます。",
        bullets: [
          "プロジェクトによれば無料、AGPL-3.0で、アカウントもテレメトリーもありません。",
          "CPUで動作し、欧州25言語を自動検出します。",
          "最新版：2.1.0（2026年12月7日公開）。"
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "すぐ分かる答え",
        anchor: "quick-answer"
      },
      {
        label: "Murmureの入手",
        anchor: "get-it"
      },
      {
        label: "Murmureの導入手順",
        anchor: "setup"
      },
      {
        label: "ハードウェア要件",
        anchor: "hardware-requirements"
      },
      {
        label: "概要表",
        anchor: "at-a-glance"
      },
      {
        label: "できること",
        anchor: "what-is-murmure"
      },
      {
        label: "モデルと限界",
        anchor: "model-and-limits"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "プライバシーと限界",
        anchor: "privacy"
      },
      {
        label: "代替候補",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "結論",
        anchor: "verdict"
      },
      {
        label: "出典",
        anchor: "sources"
      },
      {
        label: "関連記事",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Murmureは、コンピューター上で文字起こしするWindows・macOS・Linux向けの無料音声入力アプリです。"
          },
          {
            type: "plain-terms",
            text: "ショートカットを押して話すと、使用中のアプリにテキストが挿入されます。任意のモードで、ローカルまたはリモートの言語モデルによる書き直しもできます。"
          }
        ],
        items: [
          "音声モデルはNVIDIA Parakeet TDT 0.6B v3のファインチューニング版で、CPUで動作します。",
          "欧州25言語に対応し、韓国語・日本語・中国語は対象外です。",
          "任意のPromptモードは、Ollamaまたは自分で選んだOpenAI互換サーバーを使います。",
          "ドキュメントによれば、会議の文字起こし、話者識別、モバイルアプリはありません。",
          "最新版：2.1.0（2026年12月7日公開）。"
        ],
        callouts: [
          {
            type: "note",
            text: "リポジトリとドキュメントに基づきます。PromptQuorumはMurmureの実機検証をしていません。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Murmureを入手する",
        content: [
          "**リリースページからインストールするか、WindowsならWinGet、Debian系Linuxならインストールスクリプトを使います。** macOSにはApple Silicon用とIntel用のディスクイメージがあります。"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "リンク": "[murmure.app](https://www.murmure.app)"
          },
          {
            "項目": "ダウンロード（全プラットフォーム）",
            "リンク": "[Murmure releases](https://github.com/Kieirra/murmure/releases)"
          },
          {
            "項目": "WinGet（Windows）",
            "リンク": "[WinGet package](https://winstall.app/apps/Kieirra.Murmure)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[Murmure on GitHub](https://github.com/Kieirra/murmure)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[Murmure documentation](https://docs.murmure.app)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[Privacy policy](https://github.com/Kieirra/murmure/blob/main/PRIVACY_POLICY.md)"
          }
        ],
        note: "WindowsはバージョンWindows 10以降とMicrosoft Visual C++ Redistributableが必要で、多くのPCには入っています。Wayland上のGNOMEではショートカットを手動で設定する必要があり、プッシュ・トゥ・トークは使えません。"
      },
      setup: {
        id: "setup",
        title: "Murmureの導入手順",
        content: [
          "**手順はREADMEに沿っています。**"
        ],
        numberedItems: [
          "Windows：[リリースページ](https://github.com/Kieirra/murmure/releases)のインストーラーを使うか、`winget install Kieirra.Murmure` を実行します。",
          "Debian系Linux：スクリプトを読んでから `curl -fsSL https://raw.githubusercontent.com/Kieirra/murmure/main/install.sh | sh` を実行するか、.debをインストールします。",
          "macOS：プロセッサに合うディスクイメージを開き、マイクとアクセシビリティを許可してアプリを再起動します。",
          "ショートカットを設定し、Settings > System > Microphoneでマイクを選びます。",
          "ショートカットを押しながら、または押して話し、アプリに文字が入るか確認します。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "ハードウェア要件",
        items: [
          "**プロセッサ。** 音声モデルはCPUで動き、GPUは不要です。",
          "**OS。** Microsoft Visual C++ Redistributableを備えたWindows 10以降、macOS（AppleシリコンまたはIntel）、Linux。",
          "**マイク。** トラブルシューティングでは、性能の低いノートPC内蔵マイクや安価なUSBマイクが精度低下の原因に挙げられています。"
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要表",
        columns: [
          "項目",
          "Murmure"
        ],
        rows: [
          {
            "項目": "バージョン",
            Murmure: "2.1.0"
          },
          {
            "項目": "公開日",
            Murmure: "2026年12月7日"
          },
          {
            "項目": "最終コミット",
            Murmure: "2026年12月31日"
          },
          {
            "項目": "ライセンス",
            Murmure: "AGPL-3.0、モデルはCC BY 4.0"
          },
          {
            "項目": "対応環境",
            Murmure: "Windows 10以降、macOS、Linux"
          },
          {
            "項目": "処理",
            Murmure: "CPUで動作、GPU不要"
          },
          {
            "項目": "価格",
            Murmure: "無料"
          }
        ]
      },
      whatIs: {
        id: "what-is-murmure",
        title: "Murmureでできること",
        content: [
          "**Murmureは、押している間だけ話すプッシュ・トゥ・トークとハンズフリーの音声入力ツールで、文字起こしを任意のアプリに挿入します。** 標準の録音モードでは、ショートカットを押し続けるか、軽く押して開始・停止します。",
          "個人辞書と書式ルールで、名前、大文字小文字、句読点、置換を整えます。文字起こしの履歴はメモリ上だけに、直近5件が保持されます。",
          "任意の拡張機能は、Promptモード（言語モデルで書き直し）、Voiceモード（トリガーワードによるハンズフリー操作）、Smart Speech Mic（スマートフォンをマイクにする）、ローカルHTTP APIです。"
        ]
      },
      details: {
        id: "model-and-limits",
        title: "モデルと限界",
        content: [
          "**Murmureは音声モデルを1つ同梱し、対応は欧州の言語だけです。** モデルはNVIDIA Parakeet TDT 0.6B v3のファインチューニングで、CC BY 4.0で公開されています。"
        ],
        columns: [
          "項目",
          "プロジェクトの説明",
          "限界"
        ],
        rows: [
          {
            "項目": "言語",
            "プロジェクトの説明": "欧州25言語、自動検出",
            "限界": "韓国語・日本語・中国語は不可"
          },
          {
            "項目": "ハードウェア",
            "プロジェクトの説明": "CPUで動作、GPU不要",
            "限界": "速度はPC次第"
          },
          {
            "項目": "会議",
            "プロジェクトの説明": "アプリの対象外",
            "限界": "話者識別なし"
          },
          {
            "項目": "デバイス",
            "プロジェクトの説明": "Windows、macOS、Linux",
            "限界": "モバイル版・Web版なし"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "**メッセージを書く。** アプリにカーソルを置き、ショートカットを押して話します。",
          "**固有名詞を直す。** 製品名や人名を辞書に登録します。",
          "**文章を整える。** OllamaやOpenAI互換サーバーでPromptモードを有効にします。",
          "**自動化する。** 127.0.0.1のローカルHTTP APIを他のプログラムから使います。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**違うマイクを使う。** 特定の機器を選び、入力音量を上げ、雑音を減らします。",
          "**キーを早く離す。** プッシュトゥトークでは話し終えるまで押し続けます。",
          "**GNOME Waylandでプッシュトゥトークを期待する。** OSのショートカットを設定します。そこでは使えません。",
          "**Windowsのランタイム不足。** MSVCP140.dllエラーはVisual C++ Redistributableがないことを示します。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "プライバシーと限界",
        content: [
          "**文字起こしは端末上にとどまりますが、アップデート確認と任意の機能は通信を使います。**"
        ],
        items: [
          "プライバシーポリシーによると、分析やテレメトリーは含まれず、既定では文字起こしをディスクに保存しません。",
          "アプリは起動時にGitHub経由でアップデートを確認します。ポリシーによれば、設定でオフにできます。",
          "Promptモードは、文字起こしテキストとプロンプトを、設定したサーバーに送ります。リモートサーバーにはテキストが渡ります。",
          "ローカルHTTP APIは有効にすると127.0.0.1で待ち受け、同じコンピューター上の他のソフトからアクセスできます。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Murmureと代替ツールの比較",
        content: [
          "ディレクトリには次の音声入力ツールも載っています。"
        ],
        columns: [
          "ツール",
          "向いている場合",
          "価格"
        ],
        rows: [
          {
            "ツール": "Murmure",
            "向いている場合": "Windows・Mac・Linuxで欧州言語向けの無料音声入力が欲しい",
            "価格": "無料"
          },
          {
            "ツール": "[Handy](/ja/power-local-llm/handy-review)",
            "向いている場合": "モデルの選択肢が異なる無料のデスクトップ音声入力が欲しい",
            "価格": "無料"
          },
          {
            "ツール": "[MacParakeet](/ja/power-local-llm/macparakeet-review)",
            "向いている場合": "Apple Silicon Macで会議録音も使いたい",
            "価格": "無料"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Murmureは無料ですか？",
            a: "はい。プロジェクトによれば無料で、AGPL-3.0のオープンソースであり、ビジネスモデルはありません。"
          },
          {
            q: "対応言語は？",
            a: "欧州25言語を自動検出します。韓国語・日本語・中国語は対象外です。"
          },
          {
            q: "GPUは必要ですか？",
            a: "いいえ。プロジェクトによれば、モデルはCPUで動作します。"
          },
          {
            q: "オフラインで使えますか？",
            a: "はい。文字起こしにインターネット接続は不要です。アップデート確認と、リモート言語モデルなどの任意機能だけが通信します。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: [
          "Murmureは、Windows・Mac・Linuxで、コンピューター上の文字起こしによる欧州言語向けの無料オープンソース音声入力を求める人に向いています。",
          "制約：韓国語・日本語・中国語には非対応で、会議の文字起こしや話者識別もありません。"
        ]
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[GitHub](https://github.com/Kieirra/murmure) — READMEとライセンス。",
          "[Releases](https://github.com/Kieirra/murmure/releases) — バージョン2.1.0。",
          "[Privacy policy](https://github.com/Kieirra/murmure/blob/main/PRIVACY_POLICY.md) — データの扱い。",
          "[Documentation](https://docs.murmure.app/about/) — 対象範囲とライセンス。",
          "[murmure.app](https://www.murmure.app) — 機能と言語。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[ローカルLLMの音声・オーディオ比較](/ja/power-local-llm/local-llm-voice-audio-compared) — 音声ツールの並列比較。",
          "[ローカルAIアプリ ディレクトリ](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/murmure-review-hero-zh.webp",
    title: "Murmure 评测：适用于 Windows、Mac 和 Linux 的免费离线听写",
    seoTitle: "Murmure 评测：免费开源听写，AGPL-3.0",
    intro: "Murmure 是适用于 Windows、macOS 和 Linux 的免费开源听写应用。按下快捷键说话，运行在 CPU 上的语音模型会把语音转成文字并插入当前应用。本文介绍功能、隐私限制和替代方案。",
    metaDescription: "Murmure 是适用于 Windows、Mac 和 Linux 的免费 AGPL-3.0 听写应用：本机 Parakeet 模型，支持 25 种欧洲语言，无遥测。",
    twitterDescription: "Murmure 是适用于 Windows、Mac 和 Linux 的免费 AGPL-3.0 听写应用：本机 Parakeet 模型，支持 25 种欧洲语言，无遥测。",
    audience: "使用 Windows、Mac 或 Linux、想在本机转写并免费在任意应用中听写的用户，以及想了解哪些可选功能会联网的读者。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "murmure review",
    targetKeywords: [
      "murmure 评测",
      "免费离线听写应用",
      "开源语音识别 windows",
      "parakeet 听写 linux",
      "本地听写 无遥测"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Murmure 是免费的开源听写应用，在你的电脑上转写并把文字输入当前应用，支持 25 种欧洲语言并自动识别。** 它可在 Windows、macOS 和 Linux 上运行，不需要 GPU。源码为 AGPL-3.0。",
    quickAnswerTop: {
      zh: {
        question: "Murmure 会把我的音频发到云端吗？",
        answer: "不会。据项目所述，转写始终在设备上运行，音频在转写后即被删除。只有当你自己把可选的 Prompt 模式连接到远程服务器时，文本才会离开电脑。",
        bullets: [
          "据项目所述免费、AGPL-3.0，无需账号，无遥测。",
          "在 CPU 上运行；自动检测 25 种欧洲语言。",
          "最新版本：2.1.0，发布于 2026 年 12 月 7 日。"
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "获取 Murmure",
        anchor: "get-it"
      },
      {
        label: "如何安装 Murmure",
        anchor: "setup"
      },
      {
        label: "硬件要求",
        anchor: "hardware-requirements"
      },
      {
        label: "概览",
        anchor: "at-a-glance"
      },
      {
        label: "功能",
        anchor: "what-is-murmure"
      },
      {
        label: "模型与限制",
        anchor: "model-and-limits"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "隐私与限制",
        anchor: "privacy"
      },
      {
        label: "同类工具",
        anchor: "vs-alternatives"
      },
      {
        label: "常见问题",
        anchor: "faq"
      },
      {
        label: "结论",
        anchor: "verdict"
      },
      {
        label: "来源",
        anchor: "sources"
      },
      {
        label: "相关阅读",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Murmure 是在电脑上转写的免费听写应用，支持 Windows、macOS 和 Linux。"
          },
          {
            type: "plain-terms",
            text: "按下快捷键说话，文字就会插入当前应用。可选模式可用本地或远程语言模型改写文字。"
          }
        ],
        items: [
          "语音模型是 NVIDIA Parakeet TDT 0.6B v3 的微调版本，在 CPU 上运行。",
          "支持 25 种欧洲语言，不涵盖韩语、日语和中文。",
          "可选的 Prompt 模式使用 Ollama 或你选择的 OpenAI 兼容服务器。",
          "据文档所述，没有会议转写、说话人识别和移动应用。",
          "最新版本：2.1.0，发布于 2026 年 12 月 7 日。"
        ],
        callouts: [
          {
            type: "note",
            text: "依据代码仓库和文档；PromptQuorum 未对 Murmure 做实机试用。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 Murmure",
        content: [
          "**可从发布页安装，Windows 上用 WinGet，Debian 系 Linux 上用安装脚本。** macOS 提供 Apple 芯片版和 Intel 版磁盘映像。"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
          {
            "项目": "官网",
            "链接": "[murmure.app](https://www.murmure.app)"
          },
          {
            "项目": "下载（所有平台）",
            "链接": "[Murmure releases](https://github.com/Kieirra/murmure/releases)"
          },
          {
            "项目": "WinGet（Windows）",
            "链接": "[WinGet package](https://winstall.app/apps/Kieirra.Murmure)"
          },
          {
            "项目": "源代码",
            "链接": "[Murmure on GitHub](https://github.com/Kieirra/murmure)"
          },
          {
            "项目": "文档",
            "链接": "[Murmure documentation](https://docs.murmure.app)"
          },
          {
            "项目": "隐私政策",
            "链接": "[Privacy policy](https://github.com/Kieirra/murmure/blob/main/PRIVACY_POLICY.md)"
          }
        ],
        note: "Windows 需要 Windows 10 或更高版本和 Microsoft Visual C++ Redistributable，多数电脑已自带。在 Wayland 下的 GNOME 中需要手动设置快捷键，且不支持按住说话。"
      },
      setup: {
        id: "setup",
        title: "如何安装 Murmure",
        content: [
          "**步骤按照 README 排列。**"
        ],
        numberedItems: [
          "Windows：使用[发布页](https://github.com/Kieirra/murmure/releases)的安装程序，或运行 `winget install Kieirra.Murmure`。",
          "基于 Debian 的 Linux：阅读脚本后运行 `curl -fsSL https://raw.githubusercontent.com/Kieirra/murmure/main/install.sh | sh`，或安装 .deb 文件。",
          "macOS：打开对应处理器的磁盘映像，授予麦克风和辅助功能权限后重启应用。",
          "设置快捷键，在 Settings > System > Microphone 中选择麦克风。",
          "按住或轻按快捷键说话，确认文字出现在应用中。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "硬件要求",
        items: [
          "**处理器。** 语音模型在 CPU 上运行，无需 GPU。",
          "**系统。** Windows 10 或更新版本（需 Microsoft Visual C++ Redistributable）、macOS（Apple 芯片或 Intel）或 Linux。",
          "**麦克风。** 故障说明指出，性能差的笔记本麦克风和廉价 USB 麦克风会导致识别效果差。"
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概览",
        columns: [
          "项目",
          "Murmure"
        ],
        rows: [
          {
            "项目": "版本",
            Murmure: "2.1.0"
          },
          {
            "项目": "发布日期",
            Murmure: "2026 年 12 月 7 日"
          },
          {
            "项目": "最近提交",
            Murmure: "2026 年 12 月 31 日"
          },
          {
            "项目": "许可",
            Murmure: "AGPL-3.0；模型 CC BY 4.0"
          },
          {
            "项目": "平台",
            Murmure: "Windows 10+、macOS、Linux"
          },
          {
            "项目": "处理方式",
            Murmure: "在 CPU 上运行，无需 GPU"
          },
          {
            "项目": "价格",
            Murmure: "免费"
          }
        ]
      },
      whatIs: {
        id: "what-is-murmure",
        title: "Murmure 能做什么",
        content: [
          "**Murmure 是按住说话和免提两用的听写工具，把转写结果插入任意应用。** 默认录音模式下，按住快捷键，或轻按一下开始、再按一下停止。",
          "个人词典和格式规则可修正姓名、大小写、标点和替换。转写历史只保存在内存中，保留最近 5 条。",
          "可选扩展包括 Prompt 模式（用语言模型改写文字）、语音模式（用触发词免提控制）、Smart Speech Mic（把手机当麦克风）和本地 HTTP API。"
        ]
      },
      details: {
        id: "model-and-limits",
        title: "模型与限制",
        content: [
          "**Murmure 自带一个语音模型，只覆盖欧洲语言。** 该模型是 NVIDIA Parakeet TDT 0.6B v3 的微调版本，以 CC BY 4.0 发布。"
        ],
        columns: [
          "项目",
          "项目所述",
          "限制"
        ],
        rows: [
          {
            "项目": "语言",
            "项目所述": "25 种欧洲语言，自动检测",
            "限制": "不含韩语、日语、中文"
          },
          {
            "项目": "硬件",
            "项目所述": "在 CPU 上运行，无需 GPU",
            "限制": "速度取决于电脑"
          },
          {
            "项目": "会议",
            "项目所述": "不属于该应用",
            "限制": "无说话人识别"
          },
          {
            "项目": "设备",
            "项目所述": "Windows、macOS、Linux",
            "限制": "无移动应用和网页版"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**写消息。** 把光标放进应用，按住快捷键说话。",
          "**纠正专名。** 把产品名和人名加入自定义词典。",
          "**改写文字。** 用 Ollama 或 OpenAI 兼容服务器开启 Prompt 模式。",
          "**自动化。** 从其他程序调用 127.0.0.1 上的本地 HTTP API。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**用错麦克风。** 指定设备，提高输入音量，减少噪声。",
          "**过早松开按键。** 按键说话时要一直按住直到说完。",
          "**期望在 GNOME Wayland 上按键说话。** 需设置系统快捷键；那里不支持按住说话。",
          "**缺少 Windows 运行库。** MSVCP140.dll 错误表示缺少 Visual C++ Redistributable。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "隐私与限制",
        content: [
          "**转写留在设备上；更新检查和可选功能会使用网络。**"
        ],
        items: [
          "隐私政策称应用不含分析或遥测，且默认不把转写内容写入磁盘。",
          "应用在启动时通过 GitHub 检查更新；据政策所述，可在设置中关闭。",
          "Prompt 模式会把转写文本和你的提示词发送到你配置的服务器；因此远程服务器会收到文本。",
          "本地 HTTP API 启用后监听 127.0.0.1，同一台电脑上的其他软件可以访问。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Murmure 与替代方案",
        content: [
          "目录中还收录了这些听写工具。"
        ],
        columns: [
          "工具",
          "适合的情况",
          "价格"
        ],
        rows: [
          {
            "工具": "Murmure",
            "适合的情况": "想在 Windows、Mac 或 Linux 上免费听写欧洲语言",
            "价格": "免费"
          },
          {
            "工具": "[Handy](/zh/power-local-llm/handy-review)",
            "适合的情况": "想要模型选择不同的免费桌面听写",
            "价格": "免费"
          },
          {
            "工具": "[MacParakeet](/zh/power-local-llm/macparakeet-review)",
            "适合的情况": "使用 Apple 芯片 Mac 并想同时录制会议",
            "价格": "免费"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Murmure 免费吗？",
            a: "免费。项目称它免费、以 AGPL-3.0 开源，没有商业模式。"
          },
          {
            q: "支持哪些语言？",
            a: "25 种欧洲语言，自动检测。不涵盖韩语、日语和中文。"
          },
          {
            q: "需要 GPU 吗？",
            a: "不需要。据项目所述，模型在 CPU 上运行。"
          },
          {
            q: "能离线使用吗？",
            a: "可以。转写不需要网络。只有更新检查和远程语言模型等可选功能会联网。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "Murmure 适合想在 Windows、Mac 或 Linux 上免费、开源地听写欧洲语言，并在本机完成转写的用户。",
          "局限：不支持韩语、日语和中文，也没有会议转写和说话人识别。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[GitHub](https://github.com/Kieirra/murmure) — README 和许可。",
          "[Releases](https://github.com/Kieirra/murmure/releases) — 版本 2.1.0。",
          "[Privacy policy](https://github.com/Kieirra/murmure/blob/main/PRIVACY_POLICY.md) — 数据处理。",
          "[Documentation](https://docs.murmure.app/about/) — 范围和许可。",
          "[murmure.app](https://www.murmure.app) — 功能和语言。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[本地 LLM 语音与音频对比](/zh/power-local-llm/local-llm-voice-audio-compared) — 语音工具并排比较。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/murmure-review-hero-pt.webp",
    title: "Análise do Murmure: ditado grátis offline para Windows, Mac e Linux",
    seoTitle: "Análise do Murmure: ditado livre e grátis, AGPL-3.0",
    intro: "O Murmure é um app gratuito e de código aberto de ditado para Windows, macOS e Linux. Você aperta um atalho, fala e o texto é inserido no app ativo, com um modelo de voz que roda na CPU. A análise cobre recursos, limites de privacidade e alternativas.",
    metaDescription: "Murmure é um app de ditado gratuito AGPL-3.0 para Windows, Mac e Linux: modelo Parakeet local, 25 idiomas europeus e sem telemetria.",
    twitterDescription: "Murmure é um app de ditado gratuito AGPL-3.0 para Windows, Mac e Linux: modelo Parakeet local, 25 idiomas europeus e sem telemetria.",
    audience: "Pessoas com Windows, Mac ou Linux que querem ditado grátis em qualquer app com transcrição no computador e saber quais recursos opcionais usam a rede.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "murmure review",
    targetKeywords: [
      "análise murmure",
      "app de ditado grátis offline",
      "voz para texto código aberto windows",
      "ditado parakeet linux",
      "ditado local sem telemetria"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O Murmure é um app de ditado gratuito e de código aberto que transcreve no seu computador e escreve no app em uso, em 25 idiomas europeus com detecção automática.** Funciona em Windows, macOS e Linux e não exige GPU. O código é AGPL-3.0.",
    quickAnswerTop: {
      pt: {
        question: "O Murmure envia meu áudio para a nuvem?",
        answer: "Não. Segundo o projeto, a transcrição sempre roda no dispositivo e o áudio é apagado depois de transcrever. O texto só sai do computador se você mesmo conectar o Modo Prompt opcional a um servidor remoto.",
        bullets: [
          "Grátis, AGPL-3.0, sem conta e sem telemetria, segundo o projeto.",
          "Roda na CPU; 25 idiomas europeus, detectados automaticamente.",
          "Última versão: 2.1.0, publicada em 7 de dezembro de 2026."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obter o Murmure",
        anchor: "get-it"
      },
      {
        label: "Como instalar o Murmure",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que faz",
        anchor: "what-is-murmure"
      },
      {
        label: "Modelo e limites",
        anchor: "model-and-limits"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Privacidade e limites",
        anchor: "privacy"
      },
      {
        label: "Alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
        anchor: "faq"
      },
      {
        label: "Veredito",
        anchor: "verdict"
      },
      {
        label: "Fontes",
        anchor: "sources"
      },
      {
        label: "Leituras relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O Murmure é um app de ditado gratuito para Windows, macOS e Linux que transcreve no computador."
          },
          {
            type: "plain-terms",
            text: "Você aperta um atalho, fala e o texto é inserido no app ativo. Modos opcionais podem reescrever o texto com um modelo de linguagem local ou remoto."
          }
        ],
        items: [
          "Modelo de voz: um ajuste fino do NVIDIA Parakeet TDT 0.6B v3, executado na CPU.",
          "25 idiomas europeus; coreano, japonês e chinês não são cobertos.",
          "O Modo Prompt opcional usa o Ollama ou um servidor compatível com OpenAI à sua escolha.",
          "Segundo a documentação, não há transcrição de reuniões, identificação de falantes nem app móvel.",
          "Última versão: 2.1.0, publicada em 7 de dezembro de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Baseado no repositório e na documentação; o PromptQuorum não testou o Murmure."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obter o Murmure",
        content: [
          "**Instale o Murmure pela página de versões, com o WinGet no Windows ou com o script de instalação no Linux baseado em Debian.** Há também imagens de disco do macOS para Apple Silicon e Intel."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[murmure.app](https://www.murmure.app)"
          },
          {
            Item: "Downloads (todas as plataformas)",
            Link: "[Murmure releases](https://github.com/Kieirra/murmure/releases)"
          },
          {
            Item: "WinGet (Windows)",
            Link: "[WinGet package](https://winstall.app/apps/Kieirra.Murmure)"
          },
          {
            Item: "Código-fonte",
            Link: "[Murmure on GitHub](https://github.com/Kieirra/murmure)"
          },
          {
            Item: "Documentação",
            Link: "[Murmure documentation](https://docs.murmure.app)"
          },
          {
            Item: "Política de privacidade",
            Link: "[Privacy policy](https://github.com/Kieirra/murmure/blob/main/PRIVACY_POLICY.md)"
          }
        ],
        note: "O Windows exige a versão 10 ou posterior e o Microsoft Visual C++ Redistributable, que a maioria dos PCs já tem. No GNOME com Wayland, o atalho é configurado à mão e não há apertar para falar."
      },
      setup: {
        id: "setup",
        title: "Como instalar o Murmure",
        content: [
          "**Os passos seguem o README.**"
        ],
        numberedItems: [
          "Windows: use o instalador da [página de versões](https://github.com/Kieirra/murmure/releases) ou rode `winget install Kieirra.Murmure`.",
          "Linux baseado em Debian: leia o script e rode `curl -fsSL https://raw.githubusercontent.com/Kieirra/murmure/main/install.sh | sh`, ou instale o arquivo .deb.",
          "macOS: abra a imagem do seu processador, permita microfone e acessibilidade e reinicie o app.",
          "Defina o atalho e escolha o microfone em Settings > System > Microphone.",
          "Segure ou toque o atalho, fale e confira se o texto aparece no app."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        items: [
          "**Processador.** O modelo de voz roda na CPU; não precisa de GPU.",
          "**Sistema.** Windows 10 ou mais novo com Microsoft Visual C++ Redistributable, macOS (Apple Silicon ou Intel) ou Linux.",
          "**Microfone.** A ajuda cita microfones fracos de notebook e USB baratos como causa de resultados ruins."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "Murmure"
        ],
        rows: [
          {
            Atributo: "Versão",
            Murmure: "2.1.0"
          },
          {
            Atributo: "Publicada em",
            Murmure: "7 de dezembro de 2026"
          },
          {
            Atributo: "Último commit",
            Murmure: "31 de dezembro de 2026"
          },
          {
            Atributo: "Licença",
            Murmure: "AGPL-3.0; modelo CC BY 4.0"
          },
          {
            Atributo: "Plataforma",
            Murmure: "Windows 10+, macOS, Linux"
          },
          {
            Atributo: "Processamento",
            Murmure: "Na CPU; sem GPU"
          },
          {
            Atributo: "Preço",
            Murmure: "Grátis"
          }
        ]
      },
      whatIs: {
        id: "what-is-murmure",
        title: "O que o Murmure faz",
        content: [
          "**O Murmure é uma ferramenta de ditado de apertar para falar e mãos livres que insere a transcrição em qualquer app.** No modo de gravação padrão você segura o atalho ou o toca para iniciar e parar.",
          "Um dicionário próprio e regras de formatação corrigem nomes, maiúsculas, pontuação e substituições. O histórico de transcrições fica só na memória, com as últimas 5 entradas.",
          "As extensões opcionais são o Modo Prompt (reescrever o texto com um modelo de linguagem), o Modo Voz (controle por palavras de ativação), o Smart Speech Mic (o celular como microfone) e uma API HTTP local."
        ]
      },
      details: {
        id: "model-and-limits",
        title: "Modelo e limites",
        content: [
          "**O Murmure traz um único modelo de voz e cobre apenas idiomas europeus.** O modelo é um ajuste fino do NVIDIA Parakeet TDT 0.6B v3 e é publicado sob CC BY 4.0."
        ],
        columns: [
          "Item",
          "Segundo o projeto",
          "Limite"
        ],
        rows: [
          {
            Item: "Idiomas",
            "Segundo o projeto": "25 europeus, detectados auto",
            Limite: "Sem coreano, japonês, chinês"
          },
          {
            Item: "Hardware",
            "Segundo o projeto": "Roda na CPU, sem GPU",
            Limite: "Velocidade depende do computador"
          },
          {
            Item: "Reuniões",
            "Segundo o projeto": "Fora do escopo do app",
            Limite: "Sem identificação de falantes"
          },
          {
            Item: "Dispositivos",
            "Segundo o projeto": "Windows, macOS, Linux",
            Limite: "Sem app móvel nem versão web"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Escrever uma mensagem.** Ponha o cursor no app, segure o atalho e fale.",
          "**Corrigir nomes.** Adicione nomes de produtos e pessoas ao dicionário.",
          "**Reescrever.** Ative o Modo Prompt com Ollama ou um servidor compatível com OpenAI.",
          "**Automatizar.** Use a API HTTP local em 127.0.0.1 a partir de outro programa."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Microfone errado.** Escolha um dispositivo, aumente o volume de entrada e reduza o ruído.",
          "**Soltar a tecla cedo.** No push-to-talk, segure enquanto fala.",
          "**Esperar push-to-talk no GNOME Wayland.** Crie um atalho do sistema; lá não há push-to-talk.",
          "**Runtime do Windows ausente.** Erro MSVCP140.dll indica falta do Visual C++ Redistributable."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidade e limites",
        content: [
          "**A transcrição fica no dispositivo; a verificação de atualizações e os recursos opcionais usam a rede.**"
        ],
        items: [
          "A política de privacidade diz que não há análise nem telemetria e que nenhuma transcrição é salva em disco por padrão.",
          "O app verifica atualizações na inicialização pelo GitHub; segundo a política, dá para desligar nos Ajustes.",
          "O Modo Prompt envia o texto transcrito e seu prompt ao servidor que você configurar; um servidor remoto recebe, portanto, o texto.",
          "A API HTTP local, se ativada, escuta em 127.0.0.1 e outros programas do mesmo computador podem acessá-la."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Murmure vs. alternativas",
        content: [
          "Estas ferramentas de ditado também estão no diretório."
        ],
        columns: [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        rows: [
          {
            Ferramenta: "Murmure",
            "Escolha quando": "Você quer ditado grátis para idiomas europeus em Windows, Mac ou Linux",
            "Preço": "Grátis"
          },
          {
            Ferramenta: "[Handy](/pt/power-local-llm/handy-review)",
            "Escolha quando": "Você quer ditado de desktop grátis com outra escolha de modelos",
            "Preço": "Grátis"
          },
          {
            Ferramenta: "[MacParakeet](/pt/power-local-llm/macparakeet-review)",
            "Escolha quando": "Você usa um Mac com Apple Silicon e quer gravar reuniões",
            "Preço": "Grátis"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Murmure é grátis?",
            a: "Sim. O projeto afirma que é grátis, de código aberto sob AGPL-3.0 e sem modelo de negócio."
          },
          {
            q: "Quais idiomas o Murmure suporta?",
            a: "25 idiomas europeus, detectados automaticamente. Coreano, japonês e chinês não são cobertos."
          },
          {
            q: "O Murmure precisa de GPU?",
            a: "Não. Segundo o projeto, o modelo roda na CPU."
          },
          {
            q: "O Murmure funciona offline?",
            a: "Sim. A transcrição não precisa de internet. Só a verificação de atualizações e recursos opcionais, como um modelo de linguagem remoto, usam a rede."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O Murmure serve a quem quer ditado grátis e de código aberto para idiomas europeus em Windows, Mac ou Linux, com transcrição no computador.",
          "Os limites: nada de coreano, japonês ou chinês, e sem transcrição de reuniões ou identificação de falantes."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[GitHub](https://github.com/Kieirra/murmure) — README e licença.",
          "[Releases](https://github.com/Kieirra/murmure/releases) — versão 2.1.0.",
          "[Privacy policy](https://github.com/Kieirra/murmure/blob/main/PRIVACY_POLICY.md) — tratamento de dados.",
          "[Documentation](https://docs.murmure.app/about/) — escopo e licença.",
          "[murmure.app](https://www.murmure.app) — recursos e idiomas."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[LLMs locais de voz e áudio comparados](/pt/power-local-llm/local-llm-voice-audio-compared) — ferramentas de voz lado a lado.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/murmure-review-hero-ar.webp",
    title: "مراجعة Murmure: إملاء مجاني دون اتصال لويندوز وماك ولينكس",
    seoTitle: "مراجعة Murmure: إملاء مجاني مفتوح المصدر، AGPL-3.0",
    intro: "Murmure تطبيق إملاء مجاني ومفتوح المصدر لويندوز وmacOS ولينكس. تضغط اختصارًا وتتكلم فيُدرج النص في التطبيق النشط بنموذج صوتي يعمل على المعالج. تغطي المراجعة الميزات وحدود الخصوصية والبدائل.",
    metaDescription: "Murmure تطبيق إملاء مجاني برخصة AGPL-3.0 لويندوز وماك ولينكس: نموذج Parakeet محلي و25 لغة أوروبية دون قياس عن بُعد.",
    twitterDescription: "Murmure تطبيق إملاء مجاني برخصة AGPL-3.0 لويندوز وماك ولينكس: نموذج Parakeet محلي و25 لغة أوروبية دون قياس عن بُعد.",
    audience: "مستخدمو ويندوز أو ماك أو لينكس الذين يريدون إملاءً مجانيًا في أي تطبيق مع تفريغ على الحاسوب، ويريدون معرفة أي الميزات الاختيارية تستخدم الشبكة.",
    readTime: "قراءة 5 دقائق",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "murmure review",
    targetKeywords: [
      "مراجعة murmure",
      "تطبيق إملاء مجاني دون اتصال",
      "تعرف على الكلام مفتوح المصدر ويندوز",
      "إملاء parakeet لينكس",
      "إملاء محلي دون قياس عن بعد"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Murmure تطبيق إملاء مجاني ومفتوح المصدر يفرّغ الكلام على حاسوبك ويكتب في التطبيق الذي تستخدمه، بـ25 لغة أوروبية مع كشف تلقائي.** يعمل على ويندوز وmacOS ولينكس دون GPU. الشيفرة بترخيص AGPL-3.0.",
    quickAnswerTop: {
      ar: {
        question: "هل يرسل Murmure صوتي إلى السحابة؟",
        answer: "لا. بحسب المشروع يعمل التفريغ دائمًا على الجهاز ويُحذف الصوت بعد التفريغ. لا يغادر النص الحاسوب إلا إذا ربطت وضع Prompt الاختياري بخادم بعيد بنفسك.",
        bullets: [
          "مجاني وبترخيص AGPL-3.0 دون حساب أو قياس عن بُعد، بحسب المشروع.",
          "يعمل على المعالج؛ 25 لغة أوروبية تُكتشف تلقائيًا.",
          "أحدث إصدار: 2.1.0، نُشر في 7 ديسمبر 2026."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "الحصول على Murmure",
        anchor: "get-it"
      },
      {
        label: "كيفية إعداد Murmure",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware-requirements"
      },
      {
        label: "نظرة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ما يفعله",
        anchor: "what-is-murmure"
      },
      {
        label: "النموذج والحدود",
        anchor: "model-and-limits"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "الخصوصية والحدود",
        anchor: "privacy"
      },
      {
        label: "البدائل",
        anchor: "vs-alternatives"
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "faq"
      },
      {
        label: "الخلاصة",
        anchor: "verdict"
      },
      {
        label: "المصادر",
        anchor: "sources"
      },
      {
        label: "قراءات ذات صلة",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Murmure تطبيق إملاء مجاني لويندوز وmacOS ولينكس يفرّغ الكلام على الحاسوب."
          },
          {
            type: "plain-terms",
            text: "تضغط اختصارًا وتتكلم فيُدرج النص في التطبيق النشط. يمكن لأوضاع اختيارية إعادة صياغة النص بنموذج لغوي محلي أو بعيد."
          }
        ],
        items: [
          "النموذج الصوتي ضبط دقيق لـ NVIDIA Parakeet TDT 0.6B v3 ويعمل على المعالج.",
          "25 لغة أوروبية؛ لا تشمل الكورية واليابانية والصينية.",
          "يستخدم وضع Prompt الاختياري Ollama أو خادمًا متوافقًا مع OpenAI تختاره.",
          "بحسب الوثائق لا يوجد تفريغ اجتماعات ولا تمييز متحدثين ولا تطبيق للجوال.",
          "أحدث إصدار: 2.1.0، نُشر في 7 ديسمبر 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "استنادًا إلى المستودع والوثائق؛ لم تختبر PromptQuorum تطبيق Murmure عمليًا."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على Murmure",
        content: [
          "**ثبّت Murmure من صفحة الإصدارات، أو عبر WinGet على ويندوز، أو بسكربت التثبيت على لينكس المبني على Debian.** وتتوفر صور أقراص لـ macOS لمعالجي Apple Silicon وIntel."
        ],
        columns: [
          "البند",
          "الرابط"
        ],
        rows: [
          {
            "البند": "الموقع",
            "الرابط": "[murmure.app](https://www.murmure.app)"
          },
          {
            "البند": "التنزيلات (كل المنصات)",
            "الرابط": "[Murmure releases](https://github.com/Kieirra/murmure/releases)"
          },
          {
            "البند": "WinGet (ويندوز)",
            "الرابط": "[WinGet package](https://winstall.app/apps/Kieirra.Murmure)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[Murmure on GitHub](https://github.com/Kieirra/murmure)"
          },
          {
            "البند": "الوثائق",
            "الرابط": "[Murmure documentation](https://docs.murmure.app)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[Privacy policy](https://github.com/Kieirra/murmure/blob/main/PRIVACY_POLICY.md)"
          }
        ],
        note: "يتطلب ويندوز الإصدار 10 أو أحدث وMicrosoft Visual C++ Redistributable الموجود في معظم الأجهزة. في GNOME على Wayland يجب ضبط الاختصار يدويًا ولا يتوفر الضغط للتحدث."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد Murmure",
        content: [
          "**الخطوات تتبع README.**"
        ],
        numberedItems: [
          "ويندوز: استخدم المثبّت من [صفحة الإصدارات](https://github.com/Kieirra/murmure/releases) أو نفّذ `winget install Kieirra.Murmure`.",
          "لينكس المبني على Debian: اقرأ السكربت ثم نفّذ `curl -fsSL https://raw.githubusercontent.com/Kieirra/murmure/main/install.sh | sh`، أو ثبّت ملف .deb.",
          "macOS: افتح صورة القرص المناسبة لمعالجك، واسمح بالميكروفون وتسهيلات الاستخدام ثم أعد تشغيل التطبيق.",
          "حدد الاختصار واختر الميكروفون من Settings > System > Microphone.",
          "اضغط مطولًا أو انقر الاختصار وتكلم وتأكد من ظهور النص."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات العتاد",
        items: [
          "**المعالج.** يعمل النموذج الصوتي على المعالج المركزي دون GPU.",
          "**النظام.** ويندوز 10 أو أحدث مع Microsoft Visual C++ Redistributable، أو macOS (Apple Silicon أو Intel)، أو لينكس.",
          "**الميكروفون.** تذكر ملاحظات الأعطال أن ميكروفونات الحواسيب الضعيفة وميكروفونات USB الرخيصة تسبب نتائج سيئة."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "نظرة سريعة",
        columns: [
          "البند",
          "Murmure"
        ],
        rows: [
          {
            "البند": "الإصدار",
            Murmure: "2.1.0"
          },
          {
            "البند": "تاريخ النشر",
            Murmure: "7 ديسمبر 2026"
          },
          {
            "البند": "آخر commit",
            Murmure: "31 ديسمبر 2026"
          },
          {
            "البند": "الترخيص",
            Murmure: "AGPL-3.0؛ النموذج CC BY 4.0"
          },
          {
            "البند": "المنصة",
            Murmure: "ويندوز 10+ وmacOS ولينكس"
          },
          {
            "البند": "المعالجة",
            Murmure: "على المعالج؛ دون GPU"
          },
          {
            "البند": "السعر",
            Murmure: "مجاني"
          }
        ]
      },
      whatIs: {
        id: "what-is-murmure",
        title: "ما يفعله Murmure",
        content: [
          "**Murmure أداة إملاء بالضغط للتحدث وبدون استخدام اليدين تُدرج التفريغ في أي تطبيق.** في وضع التسجيل الافتراضي تضغط الاختصار مطولًا أو تنقره لبدء التسجيل وإيقافه.",
          "يصحح قاموس خاص وقواعد تنسيق الأسماء وحالة الأحرف وعلامات الترقيم والاستبدالات. يبقى سجل التفريغات في الذاكرة فقط وبآخر 5 عناصر.",
          "الإضافات الاختيارية هي وضع Prompt (إعادة صياغة النص بنموذج لغوي) ووضع الصوت (تحكم بكلمات تنشيط) وSmart Speech Mic (الهاتف ميكروفونًا) وواجهة HTTP محلية."
        ]
      },
      details: {
        id: "model-and-limits",
        title: "النموذج والحدود",
        content: [
          "**يأتي Murmure بنموذج صوتي واحد ويغطي اللغات الأوروبية فقط.** النموذج ضبط دقيق لـ NVIDIA Parakeet TDT 0.6B v3 ويُنشر بترخيص CC BY 4.0."
        ],
        columns: [
          "البند",
          "بحسب المشروع",
          "الحد"
        ],
        rows: [
          {
            "البند": "اللغات",
            "بحسب المشروع": "25 أوروبية تُكتشف تلقائيًا",
            "الحد": "لا كورية ولا يابانية ولا صينية"
          },
          {
            "البند": "العتاد",
            "بحسب المشروع": "يعمل على المعالج دون GPU",
            "الحد": "السرعة حسب الحاسوب"
          },
          {
            "البند": "الاجتماعات",
            "بحسب المشروع": "ليست جزءًا من التطبيق",
            "الحد": "لا تمييز للمتحدثين"
          },
          {
            "البند": "الأجهزة",
            "بحسب المشروع": "ويندوز وmacOS ولينكس",
            "الحد": "لا تطبيق جوال ولا نسخة ويب"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة الاستخدام",
        items: [
          "**كتابة رسالة.** ضع المؤشر في التطبيق واضغط الاختصار وتكلم.",
          "**تصحيح الأسماء.** أضف أسماء المنتجات والأشخاص إلى القاموس.",
          "**إعادة الصياغة.** فعّل وضع Prompt مع Ollama أو خادم متوافق مع OpenAI.",
          "**الأتمتة.** استخدم واجهة HTTP المحلية على 127.0.0.1 من برنامج آخر."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**ميكروفون خاطئ.** اختر جهازًا محددًا وارفع مستوى الإدخال وقلل الضجيج.",
          "**ترك المفتاح مبكرًا.** في وضع الضغط للتحدث أبقِ المفتاح مضغوطًا أثناء الكلام.",
          "**توقع الضغط للتحدث على GNOME Wayland.** أنشئ اختصار نظام؛ فهذا الوضع غير متاح هناك.",
          "**نقص مكتبة ويندوز.** يعني خطأ MSVCP140.dll غياب Visual C++ Redistributable."
        ]
      },
      privacy: {
        id: "privacy",
        title: "الخصوصية والحدود",
        content: [
          "**يبقى التفريغ على الجهاز؛ لكن فحص التحديثات والميزات الاختيارية يستخدمان الشبكة.**"
        ],
        items: [
          "تقول سياسة الخصوصية إن التطبيق لا يتضمن تحليلات ولا قياسًا عن بُعد وإنه لا يحفظ أي تفريغ على القرص افتراضيًا.",
          "يفحص التطبيق التحديثات عند التشغيل عبر GitHub؛ وبحسب السياسة يمكن إيقاف ذلك من الإعدادات.",
          "يرسل وضع Prompt نص التفريغ وتعليماتك إلى الخادم الذي تضبطه؛ لذا يتلقى الخادم البعيد النص.",
          "واجهة HTTP المحلية، إن فُعّلت، تستمع على 127.0.0.1 ويمكن لبرامج أخرى على الحاسوب نفسه الوصول إليها."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Murmure مقابل البدائل",
        content: [
          "هذه أدوات الإملاء موجودة أيضًا في الدليل."
        ],
        columns: [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        rows: [
          {
            "الأداة": "Murmure",
            "اخترها عندما": "تريد إملاءً مجانيًا للغات الأوروبية على ويندوز أو ماك أو لينكس",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Handy](/ar/power-local-llm/handy-review)",
            "اخترها عندما": "تريد إملاءً مجانيًا لسطح المكتب باختيارات نماذج مختلفة",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[MacParakeet](/ar/power-local-llm/macparakeet-review)",
            "اخترها عندما": "تستخدم ماك بمعالج Apple Silicon وتريد تسجيل الاجتماعات",
            "السعر": "مجاني"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Murmure مجاني؟",
            a: "نعم. يذكر المشروع أنه مجاني ومفتوح المصدر بترخيص AGPL-3.0 وليس له نموذج أعمال."
          },
          {
            q: "ما اللغات المدعومة؟",
            a: "25 لغة أوروبية تُكتشف تلقائيًا. الكورية واليابانية والصينية غير مشمولة."
          },
          {
            q: "هل يحتاج إلى GPU؟",
            a: "لا. بحسب المشروع يعمل النموذج على المعالج."
          },
          {
            q: "هل يعمل دون اتصال؟",
            a: "نعم. لا يحتاج التفريغ إلى الإنترنت. فقط فحص التحديثات والميزات الاختيارية مثل نموذج لغوي بعيد تستخدم الشبكة."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يناسب Murmure من يريد إملاءً مجانيًا ومفتوح المصدر للغات الأوروبية على ويندوز أو ماك أو لينكس مع تفريغ على الحاسوب.",
          "الحدود: لا تشمل الكورية واليابانية والصينية، ولا يوجد تفريغ اجتماعات ولا تمييز متحدثين."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[GitHub](https://github.com/Kieirra/murmure) — README والترخيص.",
          "[Releases](https://github.com/Kieirra/murmure/releases) — الإصدار 2.1.0.",
          "[Privacy policy](https://github.com/Kieirra/murmure/blob/main/PRIVACY_POLICY.md) — معالجة البيانات.",
          "[Documentation](https://docs.murmure.app/about/) — النطاق والترخيص.",
          "[murmure.app](https://www.murmure.app) — الميزات واللغات."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مقارنة نماذج LLM المحلية للصوت](/ar/power-local-llm/local-llm-voice-audio-compared) — أدوات الصوت جنبًا إلى جنب.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/murmure-review-hero-ko.webp",
    title: "Murmure 리뷰: Windows·Mac·Linux용 무료 오프라인 받아쓰기",
    seoTitle: "Murmure 리뷰: 무료 오픈소스 받아쓰기, AGPL-3.0",
    intro: "Murmure는 Windows, macOS, Linux용 무료 오픈소스 받아쓰기 앱입니다. 단축키를 누르고 말하면 CPU에서 실행되는 음성 모델이 텍스트로 바꿔 사용 중인 앱에 넣어 줍니다. 기능, 개인정보 한계, 대안을 다룹니다.",
    metaDescription: "Murmure는 Windows·Mac·Linux용 무료 AGPL-3.0 받아쓰기 앱입니다. 기기 내 Parakeet 모델, 유럽 25개 언어, 원격 측정 없음.",
    twitterDescription: "Murmure는 Windows·Mac·Linux용 무료 AGPL-3.0 받아쓰기 앱입니다. 기기 내 Parakeet 모델, 유럽 25개 언어, 원격 측정 없음.",
    audience: "Windows, Mac, Linux에서 컴퓨터 안의 변환으로 모든 앱에 무료로 받아쓰기를 하려는 사용자와, 어떤 선택 기능이 네트워크를 쓰는지 알고 싶은 분을 위한 글입니다.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "murmure review",
    targetKeywords: [
      "murmure 리뷰",
      "무료 오프라인 받아쓰기 앱",
      "오픈소스 음성 인식 windows",
      "parakeet 받아쓰기 linux",
      "로컬 받아쓰기 원격 측정 없음"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Murmure는 컴퓨터에서 받아 적어 사용 중인 앱에 입력하는 무료 오픈소스 받아쓰기 앱이며, 유럽 25개 언어를 자동 감지합니다.** Windows, macOS, Linux에서 GPU 없이 동작합니다. 소스는 AGPL-3.0입니다.",
    quickAnswerTop: {
      ko: {
        question: "Murmure는 내 음성을 클라우드로 보내나요?",
        answer: "아니요. 프로젝트에 따르면 변환은 항상 기기에서 실행되고 음성은 변환 후 삭제됩니다. 선택형 Prompt 모드를 직접 원격 서버에 연결할 때만 텍스트가 컴퓨터 밖으로 나갑니다.",
        bullets: [
          "프로젝트에 따르면 무료, AGPL-3.0이며 계정과 원격 측정이 없습니다.",
          "CPU에서 실행되며 유럽 25개 언어를 자동으로 감지합니다.",
          "최신 버전: 2.1.0, 2026년 12월 7일 공개."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "빠른 답",
        anchor: "quick-answer"
      },
      {
        label: "Murmure 받기",
        anchor: "get-it"
      },
      {
        label: "Murmure 설치 방법",
        anchor: "setup"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware-requirements"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "하는 일",
        anchor: "what-is-murmure"
      },
      {
        label: "모델과 한계",
        anchor: "model-and-limits"
      },
      {
        label: "사용 예",
        anchor: "usage-examples"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "개인정보와 한계",
        anchor: "privacy"
      },
      {
        label: "대안",
        anchor: "vs-alternatives"
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq"
      },
      {
        label: "결론",
        anchor: "verdict"
      },
      {
        label: "출처",
        anchor: "sources"
      },
      {
        label: "관련 글",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Murmure는 컴퓨터에서 받아 적는 Windows·macOS·Linux용 무료 받아쓰기 앱입니다."
          },
          {
            type: "plain-terms",
            text: "단축키를 누르고 말하면 사용 중인 앱에 텍스트가 들어갑니다. 선택형 모드는 로컬 또는 원격 언어 모델로 글을 다시 쓸 수 있습니다."
          }
        ],
        items: [
          "음성 모델은 NVIDIA Parakeet TDT 0.6B v3를 미세 조정한 것으로 CPU에서 실행됩니다.",
          "유럽 25개 언어를 지원하며 한국어·일본어·중국어는 대상이 아닙니다.",
          "선택형 Prompt 모드는 Ollama 또는 직접 고른 OpenAI 호환 서버를 사용합니다.",
          "문서에 따르면 회의 변환, 화자 식별, 모바일 앱은 없습니다.",
          "최신 버전: 2.1.0, 2026년 12월 7일 공개."
        ],
        callouts: [
          {
            type: "note",
            text: "저장소와 문서를 바탕으로 하며 PromptQuorum은 Murmure를 직접 사용해 보지 않았습니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Murmure 받기",
        content: [
          "**릴리스 페이지에서 설치하거나, Windows에서는 WinGet, Debian 계열 Linux에서는 설치 스크립트를 쓰면 됩니다.** macOS에는 Apple Silicon용과 Intel용 디스크 이미지가 있습니다."
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "링크": "[murmure.app](https://www.murmure.app)"
          },
          {
            "항목": "다운로드(모든 플랫폼)",
            "링크": "[Murmure releases](https://github.com/Kieirra/murmure/releases)"
          },
          {
            "항목": "WinGet(Windows)",
            "링크": "[WinGet package](https://winstall.app/apps/Kieirra.Murmure)"
          },
          {
            "항목": "소스 코드",
            "링크": "[Murmure on GitHub](https://github.com/Kieirra/murmure)"
          },
          {
            "항목": "문서",
            "링크": "[Murmure documentation](https://docs.murmure.app)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[Privacy policy](https://github.com/Kieirra/murmure/blob/main/PRIVACY_POLICY.md)"
          }
        ],
        note: "Windows는 10 이상과 Microsoft Visual C++ Redistributable이 필요하며 대부분의 PC에 이미 있습니다. Wayland의 GNOME에서는 단축키를 직접 설정해야 하고 누르고 말하기는 쓸 수 없습니다."
      },
      setup: {
        id: "setup",
        title: "Murmure 설치 방법",
        content: [
          "**단계는 README를 따릅니다.**"
        ],
        numberedItems: [
          "Windows: [릴리스 페이지](https://github.com/Kieirra/murmure/releases)의 설치 파일을 쓰거나 `winget install Kieirra.Murmure`를 실행합니다.",
          "Debian 계열 Linux: 스크립트를 읽은 뒤 `curl -fsSL https://raw.githubusercontent.com/Kieirra/murmure/main/install.sh | sh`를 실행하거나 .deb 파일을 설치합니다.",
          "macOS: 프로세서에 맞는 디스크 이미지를 열고 마이크와 손쉬운 사용을 허용한 뒤 앱을 다시 실행합니다.",
          "단축키를 정하고 Settings > System > Microphone에서 마이크를 고릅니다.",
          "단축키를 누른 채 또는 눌러 말하고 앱에 글이 들어가는지 확인합니다."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "하드웨어 요구 사항",
        items: [
          "**프로세서.** 음성 모델은 CPU에서 실행되며 GPU가 필요 없습니다.",
          "**시스템.** Microsoft Visual C++ Redistributable이 있는 Windows 10 이상, macOS(Apple 실리콘 또는 Intel), Linux.",
          "**마이크.** 문제 해결 안내는 성능이 낮은 노트북 내장 마이크와 저가 USB 마이크를 인식 저하 원인으로 꼽습니다."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "Murmure"
        ],
        rows: [
          {
            "항목": "버전",
            Murmure: "2.1.0"
          },
          {
            "항목": "공개일",
            Murmure: "2026년 12월 7일"
          },
          {
            "항목": "마지막 커밋",
            Murmure: "2026년 12월 31일"
          },
          {
            "항목": "라이선스",
            Murmure: "AGPL-3.0, 모델은 CC BY 4.0"
          },
          {
            "항목": "플랫폼",
            Murmure: "Windows 10 이상, macOS, Linux"
          },
          {
            "항목": "처리 방식",
            Murmure: "CPU에서 실행, GPU 불필요"
          },
          {
            "항목": "가격",
            Murmure: "무료"
          }
        ]
      },
      whatIs: {
        id: "what-is-murmure",
        title: "Murmure가 하는 일",
        content: [
          "**Murmure는 누르고 말하기와 핸즈프리를 모두 지원하는 받아쓰기 도구로, 변환 결과를 모든 앱에 넣어 줍니다.** 기본 녹음 모드에서는 단축키를 누르고 있거나 짧게 눌러 시작하고 멈춥니다.",
          "개인 사전과 서식 규칙으로 이름, 대소문자, 문장 부호, 치환을 바로잡습니다. 변환 기록은 메모리에만 최근 5건이 보관됩니다.",
          "선택형 확장은 Prompt 모드(언어 모델로 글 다시 쓰기), Voice 모드(트리거 단어로 핸즈프리 제어), Smart Speech Mic(휴대폰을 마이크로 사용), 로컬 HTTP API입니다."
        ]
      },
      details: {
        id: "model-and-limits",
        title: "모델과 한계",
        content: [
          "**Murmure는 음성 모델 하나를 포함하며 유럽 언어만 지원합니다.** 이 모델은 NVIDIA Parakeet TDT 0.6B v3를 미세 조정한 것으로 CC BY 4.0으로 공개됩니다."
        ],
        columns: [
          "항목",
          "프로젝트 설명",
          "한계"
        ],
        rows: [
          {
            "항목": "언어",
            "프로젝트 설명": "유럽 25개, 자동 감지",
            "한계": "한국어·일본어·중국어 불가"
          },
          {
            "항목": "하드웨어",
            "프로젝트 설명": "CPU에서 실행, GPU 불필요",
            "한계": "속도는 컴퓨터에 따라 다름"
          },
          {
            "항목": "회의",
            "프로젝트 설명": "앱의 범위 밖",
            "한계": "화자 식별 없음"
          },
          {
            "항목": "기기",
            "프로젝트 설명": "Windows, macOS, Linux",
            "한계": "모바일 앱·웹 버전 없음"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        items: [
          "**메시지 작성.** 앱에 커서를 두고 단축키를 누른 채 말합니다.",
          "**이름 교정.** 제품명과 인명을 사전에 추가합니다.",
          "**문장 다듬기.** Ollama나 OpenAI 호환 서버로 Prompt 모드를 켭니다.",
          "**자동화.** 다른 프로그램에서 127.0.0.1의 로컬 HTTP API를 사용합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**다른 마이크 사용.** 특정 장치를 고르고 입력 음량을 높이며 소음을 줄입니다.",
          "**키를 일찍 놓기.** 누른 채 말하기에서는 말이 끝날 때까지 누릅니다.",
          "**GNOME Wayland에서 누른 채 말하기 기대.** 시스템 단축키를 설정해야 하며 거기서는 지원되지 않습니다.",
          "**Windows 런타임 누락.** MSVCP140.dll 오류는 Visual C++ Redistributable이 없다는 뜻입니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "개인정보와 한계",
        content: [
          "**변환은 기기에 머물지만, 업데이트 확인과 선택 기능은 네트워크를 사용합니다.**"
        ],
        items: [
          "개인정보 처리방침에 따르면 분석이나 원격 측정이 없고, 기본적으로 변환 내용을 디스크에 저장하지 않습니다.",
          "앱은 실행할 때 GitHub를 통해 업데이트를 확인하며, 방침에 따르면 설정에서 끌 수 있습니다.",
          "Prompt 모드는 변환된 텍스트와 프롬프트를 설정한 서버로 보내므로 원격 서버가 텍스트를 받게 됩니다.",
          "로컬 HTTP API는 켜면 127.0.0.1에서 대기하며 같은 컴퓨터의 다른 소프트웨어가 접근할 수 있습니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Murmure와 대안 비교",
        content: [
          "디렉터리에는 다음 받아쓰기 도구도 있습니다."
        ],
        columns: [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        rows: [
          {
            "도구": "Murmure",
            "이럴 때 선택": "Windows·Mac·Linux에서 유럽 언어용 무료 받아쓰기를 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Handy](/ko/power-local-llm/handy-review)",
            "이럴 때 선택": "모델 선택이 다른 무료 데스크톱 받아쓰기를 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[MacParakeet](/ko/power-local-llm/macparakeet-review)",
            "이럴 때 선택": "Apple Silicon Mac에서 회의 녹음도 원할 때",
            "가격": "무료"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Murmure는 무료인가요?",
            a: "네. 프로젝트에 따르면 무료이며 AGPL-3.0 오픈소스이고 비즈니스 모델이 없습니다."
          },
          {
            q: "어떤 언어를 지원하나요?",
            a: "유럽 25개 언어를 자동 감지합니다. 한국어·일본어·중국어는 지원하지 않습니다."
          },
          {
            q: "GPU가 필요한가요?",
            a: "아니요. 프로젝트에 따르면 모델은 CPU에서 실행됩니다."
          },
          {
            q: "오프라인에서 되나요?",
            a: "네. 변환에는 인터넷이 필요 없습니다. 업데이트 확인과 원격 언어 모델 같은 선택 기능만 네트워크를 씁니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: [
          "Murmure는 Windows·Mac·Linux에서 컴퓨터 안의 변환으로 유럽 언어용 무료 오픈소스 받아쓰기를 원하는 사용자에게 맞습니다.",
          "한계: 한국어·일본어·중국어를 지원하지 않으며 회의 변환과 화자 식별 기능이 없습니다."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[GitHub](https://github.com/Kieirra/murmure) — README와 라이선스.",
          "[Releases](https://github.com/Kieirra/murmure/releases) — 버전 2.1.0.",
          "[Privacy policy](https://github.com/Kieirra/murmure/blob/main/PRIVACY_POLICY.md) — 데이터 처리.",
          "[Documentation](https://docs.murmure.app/about/) — 범위와 라이선스.",
          "[murmure.app](https://www.murmure.app) — 기능과 언어."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[로컬 LLM 음성·오디오 비교](/ko/power-local-llm/local-llm-voice-audio-compared) — 음성 도구 나란히 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
