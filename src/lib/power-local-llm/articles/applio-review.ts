// Applio Review: free open-source voice conversion suite that runs on your own machine
// Slug: applio-review
// Facts read 2026-12-22 from applio.org (home, download, security), docs.applio.org (installation), github.com/IAHispano/Applio (README, TERMS_OF_USE.md, releases, commits, GitHub API) and github.com/IAHispano/Applio-App (releases, commits). No privacy policy page (404). Not hands-on tested, no network capture.
// Stale-project warning is OFF (engine commit 2026-12-19, Desktop v1.1.1 on 2026-12-09). HQ flag unset (no country in Terms of Use or on the site; community project).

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
    "heroImage": "/images/applio-review-hero-en.webp",
    "title": "Applio Review: Free Open-Source Voice Conversion Suite for Your Own Machine",
    "seoTitle": "Applio Review: Free MIT Voice Conversion, Runs Locally",
    "intro": "Applio is a free, open-source voice conversion suite that converts audio into another voice, changes your voice in real time and trains custom voice models. It ships as a desktop app and as a Python app with a browser interface, for Windows, macOS and Linux. This review covers setup, features, privacy, the Terms of Use and limits.",
    "metaDescription": "Applio is a free MIT-licensed voice conversion suite for Windows, macOS and Linux: audio conversion, real-time voice change and model training on your own machine. Setup, privacy and Terms of Use checked.",
    "twitterDescription": "Applio review: free open-source voice conversion with a desktop app and a Gradio interface, real-time voice change and model training. Sources checked, not hands-on tested.",
    "audience": "People who convert or cover audio with voice models, train their own voice from a dataset, or want a local alternative to online voice changers, and who need to know the setup steps and the usage rules.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "applio review",
    "targetKeywords": [
      "applio review",
      "applio voice conversion",
      "applio desktop download",
      "local voice changer open source",
      "applio train voice model"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Applio is a free, open-source (MIT) voice conversion suite that converts audio into another voice, changes your voice in real time and trains custom voice models on your own computer.** It comes as Applio Desktop for Windows, macOS and Linux and as a Python app with a Gradio browser interface. The project describes itself as local-first with no account and no telemetry, but setup, downloads and the Edge TTS voices need internet access. This review rests on the website, documentation and repositories, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Applio run locally?",
        "answer": "According to the project, yes: conversion and training run on your own machine, with no account, no telemetry and no cloud dependency for core features. First-run setup, model downloads and the Edge TTS text-to-speech voices need internet access.",
        "bullets": [
          "MIT licence, free; Desktop installers for Windows, macOS and Linux.",
          "Features: voice conversion, real-time voice change, model training, voice blending, text to speech and audio separation.",
          "Latest releases read: Desktop 1.1.1 (9 December 2026) and engine 3.7.2 (19 November 2026)."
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
        "label": "Get Applio",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-applio"
      },
      {
        "label": "Ways to run it",
        "anchor": "ai-and-limits"
      },
      {
        "label": "Privacy and Rules",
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
            "text": "Applio is a free, open-source voice conversion suite that converts audio to another voice, changes your voice in real time and trains custom voice models on your own machine."
          },
          {
            "type": "plain-terms",
            "text": "You load a voice model, add a recording and Applio returns the same words in the model’s voice. You can also train a model from your own recordings or change your voice live."
          }
        ],
        "items": [
          "Licence: MIT for the engine and the Desktop app; the official version also asks you to follow its Terms of Use.",
          "Two interfaces share one engine: Applio Desktop (version 1.1.1) and a Python app with a Gradio browser interface (engine release 3.7.2).",
          "The security page says there is no account, no telemetry and no cloud dependency for core features; setup, downloads and Edge TTS voices need the internet.",
          "The engine README says Applio will no longer receive frequent updates, only security patches, dependency updates and occasional features.",
          "The Terms of Use prohibit harmful, deceptive and unauthorised uses, and ask that you own or have permission for the audio you process."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Applio",
        "content": [
          "**Download Applio Desktop for Windows, macOS or Linux from applio.org, or run the Python app from GitHub.** The download page lists a Windows setup .exe, macOS disk images and portable zips for Apple Silicon and Intel, and a Linux AppImage and .deb package."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[applio.org](https://applio.org)"
          },
          {
            "Item": "Desktop download",
            "Link": "[Desktop download](https://applio.org/download)"
          },
          {
            "Item": "Documentation",
            "Link": "[Documentation](https://docs.applio.org)"
          },
          {
            "Item": "Source code",
            "Link": "[Source code](https://github.com/IAHispano/Applio)"
          },
          {
            "Item": "Releases",
            "Link": "[Releases](https://github.com/IAHispano/Applio-App/releases)"
          }
        ],
        "note": "The download page says the macOS build is not Apple-notarized yet and shows a Terminal command to clear the quarantine flag if macOS reports it as damaged. First-run setup installs the Python environment and needs internet access."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Applio"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Applio": "Desktop 1.1.1; engine 3.7.2"
          },
          {
            "Attribute": "Released",
            "Applio": "Desktop 1.1.1 on 9 December 2026"
          },
          {
            "Attribute": "Last updated",
            "Applio": "Last engine commit 19 December 2026"
          },
          {
            "Attribute": "Licence",
            "Applio": "MIT (plus the official Terms of Use)"
          },
          {
            "Attribute": "Platform",
            "Applio": "Windows, macOS, Linux"
          },
          {
            "Attribute": "Price",
            "Applio": "Free (donations accepted)"
          },
          {
            "Attribute": "Maker",
            "Applio": "IAHispano (community project)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-applio",
        "title": "What Applio Does",
        "content": [
          "**Applio converts audio from one voice to another using voice models.** The website lists voice conversion with pitch and clean-up settings, real-time voice change, model training, a voice blender, text to speech, an audio analyzer and audio separation.",
          "Training means preparing a dataset, choosing automatic or manual training and exporting a model. Downloaded voice models can be used for conversion locally, according to the documentation.",
          "The text-to-speech feature generates speech and then runs it through a voice model; the documentation says the Edge TTS voices need internet access."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "Ways to Install and Run Applio",
        "content": [
          "**Choose one route: the Desktop app, the compiled Windows Gradio package or a source install.** The documentation says you do not need both interfaces.",
          "PromptQuorum did not install or run any of them."
        ],
        "columns": [
          "Route",
          "What the project says"
        ],
        "rows": [
          {
            "Route": "Applio Desktop",
            "What the project says": "Windows 10/11 64-bit, macOS 12 or newer, Linux AppImage or .deb"
          },
          {
            "Route": "Gradio, compiled Windows",
            "What the project says": "Zip on Hugging Face with its own Python environment"
          },
          {
            "Route": "Gradio, from source",
            "What the project says": "Clone the repository; install script for Windows, Linux and macOS"
          },
          {
            "Route": "Cloud options",
            "What the project says": "Google Colab and community one-click runners are listed"
          },
          {
            "Route": "GPU",
            "What the project says": "Docs name NVIDIA CUDA, supported AMD setups and Apple MPS"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy, Terms of Use and Limits",
        "content": [
          "**Applio describes itself as local-first, but PromptQuorum found no privacy policy.** The page applio.org/privacy returns not-found, and PromptQuorum did not inspect network traffic."
        ],
        "items": [
          "The security page says Applio runs on your machine and that audio and models do not leave it unless you share them, with no account and no telemetry.",
          "The documentation says setup, downloads and Edge TTS need internet access, and audio separation may download packages and models on first use.",
          "The Terms of Use say you must own the audio or have permission, and they prohibit content that defames or harms others, unauthorised distribution and deceptive practices.",
          "The Terms of Use state that Applio and its contributors disclaim liability for misuse; legal duties around voice likeness and consent depend on your country and are not covered here.",
          "The engine README says development will focus mainly on security patches, dependency updates and occasional improvements. No company or address is given, so no headquarters country is shown."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Applio vs. Alternatives",
        "content": [
          "These local voice tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Applio",
            "Pick it when": "You want to convert audio with trained voice models and train your own",
            "Price": "Free; MIT"
          },
          {
            "Tool": "[Voicebox](/power-local-llm/voicebox-review)",
            "Pick it when": "You want a voice studio with several speech engines and dictation",
            "Price": "Free; MIT"
          },
          {
            "Tool": "[XTTS-v2](/power-local-llm/xtts-v2-review)",
            "Pick it when": "You want a text-to-speech model that clones a voice from a short sample",
            "Price": "Free; CPML licence"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Applio free?",
            "a": "Yes. The website calls it free and open source, the code is MIT-licensed, and the project accepts donations. The official version also asks you to follow its Terms of Use."
          },
          {
            "q": "Does Applio need an internet connection?",
            "a": "Setup, downloads and the Edge TTS voices need it. Once models are downloaded, the documentation says they can be used for local conversion; PromptQuorum did not test offline use."
          },
          {
            "q": "Can I use Applio for commercial work?",
            "a": "The README says commercial use is permitted if you obtain the appropriate rights and permissions and follow the MIT licence and Terms of Use, and it recommends contacting the project at its support address first."
          },
          {
            "q": "Is Applio still developed?",
            "a": "Yes, with a lower pace: the README says it will no longer receive frequent updates, and the repository showed commits as recently as 19 December 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Applio suits people who want to convert, cover or train voices on their own machine with a free tool that has both a desktop app and a browser interface, and who accept the Terms of Use.",
          "The reservations: setup needs the internet and a suitable GPU is advisable, there is no privacy policy, the macOS build is not notarized, the pace of updates has slowed by the project’s own statement, and it was not hands-on tested."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Project website](https://applio.org) — features and download.",
          "[Download page](https://applio.org/download) — platforms and installers.",
          "[Security page](https://applio.org/security) — local-first statement.",
          "[Installation docs](https://docs.applio.org/getting-started/installation) — setup, hardware and network notes.",
          "[GitHub engine repository](https://github.com/IAHispano/Applio) — README, licence and releases.",
          "[Terms of Use](https://github.com/IAHispano/Applio/blob/main/TERMS_OF_USE.md) — permitted and prohibited uses.",
          "[Desktop releases](https://github.com/IAHispano/Applio-App/releases) — version 1.1.1 and release notes."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local LLM Voice and Audio Compared](/power-local-llm/local-llm-voice-audio-compared) — voice tools side by side.",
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
    "heroImage": "/images/applio-review-hero-de.webp",
    "title": "Applio im Test: Kostenlose quelloffene Sprachkonvertierung für den eigenen Rechner",
    "seoTitle": "Applio im Test: Gratis MIT Sprachkonvertierung, lokal",
    "intro": "Applio ist eine kostenlose, quelloffene Suite zur Sprachkonvertierung: Sie wandelt Audio in eine andere Stimme um, verändert Ihre Stimme in Echtzeit und trainiert eigene Stimmmodelle. Sie kommt als Desktop-App und als Python-App mit Browser-Oberfläche für Windows, macOS und Linux. Der Test behandelt Einrichtung, Funktionen, Datenschutz, Nutzungsbedingungen und Grenzen.",
    "metaDescription": "Applio: kostenlose Sprachkonvertierung unter MIT-Lizenz für Windows, macOS und Linux mit Audio-Umwandlung, Echtzeit-Stimmwechsel und Modelltraining auf dem eigenen Rechner. Einrichtung, Datenschutz und Bedingungen geprüft.",
    "twitterDescription": "Applio im Test: kostenlose quelloffene Sprachkonvertierung mit Desktop-App und Gradio-Oberfläche, Echtzeit-Stimmwechsel und Modelltraining. Quellen geprüft, nicht praktisch getestet.",
    "audience": "Menschen, die Audio mit Stimmmodellen umwandeln oder covern, ihre eigene Stimme aus einem Datensatz trainieren oder eine lokale Alternative zu Online-Stimmwechslern suchen und die Einrichtungsschritte und Nutzungsregeln kennen müssen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "applio review",
    "targetKeywords": [
      "applio test",
      "applio sprachkonvertierung",
      "applio desktop download",
      "lokaler stimmwechsler open source",
      "applio stimmmodell trainieren"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Applio ist eine kostenlose, quelloffene (MIT) Suite zur Sprachkonvertierung, die Audio in eine andere Stimme umwandelt, Ihre Stimme in Echtzeit verändert und eigene Stimmmodelle auf Ihrem Computer trainiert.** Sie gibt es als Applio Desktop für Windows, macOS und Linux und als Python-App mit Gradio-Browseroberfläche. Das Projekt beschreibt sich als lokal ausgerichtet, ohne Konto und ohne Telemetrie, doch Einrichtung, Downloads und die Edge-TTS-Stimmen brauchen Internet. Der Test beruht auf Website, Dokumentation und Repositories, nicht auf einem praktischen Test.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft Applio lokal?",
        "answer": "Laut Projekt ja: Konvertierung und Training laufen auf Ihrem eigenen Rechner, ohne Konto, ohne Telemetrie und ohne Cloud-Abhängigkeit für die Kernfunktionen. Die Ersteinrichtung, Modell-Downloads und die Text-to-Speech-Stimmen von Edge TTS brauchen Internet.",
        "bullets": [
          "MIT-Lizenz, kostenlos; Desktop-Installer für Windows, macOS und Linux.",
          "Funktionen: Sprachkonvertierung, Echtzeit-Stimmwechsel, Modelltraining, Stimmenmischung, Text-to-Speech und Audiotrennung.",
          "Zuletzt gelesene Releases: Desktop 1.1.1 (9. Dezember 2026) und Engine 3.7.2 (19. November 2026)."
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
        "label": "Applio holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-applio"
      },
      {
        "label": "Wege zur Nutzung",
        "anchor": "ai-and-limits"
      },
      {
        "label": "Datenschutz und Regeln",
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
            "text": "Applio ist eine kostenlose, quelloffene Suite zur Sprachkonvertierung, die Audio in eine andere Stimme umwandelt, Ihre Stimme in Echtzeit verändert und eigene Stimmmodelle auf Ihrem Rechner trainiert."
          },
          {
            "type": "plain-terms",
            "text": "Sie laden ein Stimmmodell, fügen eine Aufnahme hinzu, und Applio gibt dieselben Worte in der Stimme des Modells zurück. Sie können auch ein Modell aus eigenen Aufnahmen trainieren oder Ihre Stimme live verändern."
          }
        ],
        "items": [
          "Lizenz: MIT für die Engine und die Desktop-App; die offizielle Version verlangt zusätzlich die Einhaltung ihrer Nutzungsbedingungen.",
          "Zwei Oberflächen teilen sich eine Engine: Applio Desktop (Version 1.1.1) und eine Python-App mit Gradio-Browseroberfläche (Engine-Release 3.7.2).",
          "Laut Sicherheitsseite gibt es kein Konto, keine Telemetrie und keine Cloud-Abhängigkeit für die Kernfunktionen; Einrichtung, Downloads und Edge-TTS-Stimmen brauchen Internet.",
          "Das README der Engine sagt, Applio erhalte künftig keine häufigen Updates mehr, nur noch Sicherheitspatches, Abhängigkeits-Updates und gelegentliche Funktionen.",
          "Die Nutzungsbedingungen verbieten schädliche, täuschende und unbefugte Verwendung und verlangen, dass Sie die Rechte am verarbeiteten Audio besitzen oder eine Erlaubnis haben."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Applio bekommen",
        "content": [
          "**Laden Sie Applio Desktop für Windows, macOS oder Linux von applio.org herunter oder führen Sie die Python-App von GitHub aus.** Die Download-Seite nennt eine Windows-Setup-.exe, macOS-Disk-Images und portable Zips für Apple Silicon und Intel sowie ein Linux-AppImage und ein .deb-Paket."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[applio.org](https://applio.org)"
          },
          {
            "Angebot": "Desktop-Download",
            "Link": "[Desktop-Download](https://applio.org/download)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Dokumentation](https://docs.applio.org)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Quellcode](https://github.com/IAHispano/Applio)"
          },
          {
            "Angebot": "Releases",
            "Link": "[Releases](https://github.com/IAHispano/Applio-App/releases)"
          }
        ],
        "note": "Laut Download-Seite ist der macOS-Build noch nicht von Apple notarisiert; sie zeigt einen Terminal-Befehl, der das Quarantäne-Flag entfernt, falls macOS ihn als beschädigt meldet. Die Ersteinrichtung installiert die Python-Umgebung und braucht Internet."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Applio"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Applio": "Desktop 1.1.1; Engine 3.7.2"
          },
          {
            "Merkmal": "Veröffentlicht",
            "Applio": "Desktop 1.1.1 am 9. Dezember 2026"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "Applio": "Letzter Engine-Commit am 19. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Applio": "MIT (plus offizielle Nutzungsbedingungen)"
          },
          {
            "Merkmal": "Plattform",
            "Applio": "Windows, macOS, Linux"
          },
          {
            "Merkmal": "Preis",
            "Applio": "Kostenlos (Spenden möglich)"
          },
          {
            "Merkmal": "Entwickler",
            "Applio": "IAHispano (Community-Projekt)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-applio",
        "title": "Was Applio kann",
        "content": [
          "**Applio wandelt Audio mithilfe von Stimmmodellen von einer Stimme in eine andere um.** Die Website nennt Sprachkonvertierung mit Tonhöhen- und Bereinigungseinstellungen, Echtzeit-Stimmwechsel, Modelltraining, einen Voice Blender, Text-to-Speech, einen Audio-Analyzer und Audiotrennung.",
          "Training heißt: Datensatz vorbereiten, automatisches oder manuelles Training wählen und ein Modell exportieren. Heruntergeladene Stimmmodelle lassen sich laut Dokumentation lokal für die Konvertierung nutzen.",
          "Die Text-to-Speech-Funktion erzeugt Sprache und schickt sie dann durch ein Stimmmodell; laut Dokumentation brauchen die Edge-TTS-Stimmen Internet."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "Wege, Applio zu installieren und auszuführen",
        "content": [
          "**Wählen Sie einen Weg: die Desktop-App, das kompilierte Windows-Gradio-Paket oder eine Quellinstallation.** Laut Dokumentation brauchen Sie nicht beide Oberflächen.",
          "PromptQuorum hat keinen davon installiert oder ausgeführt."
        ],
        "columns": [
          "Weg",
          "Laut Projekt"
        ],
        "rows": [
          {
            "Weg": "Applio Desktop",
            "Laut Projekt": "Windows 10/11 64-Bit, macOS 12 oder neuer, Linux AppImage oder .deb"
          },
          {
            "Weg": "Gradio, kompiliert für Windows",
            "Laut Projekt": "Zip auf Hugging Face mit eigener Python-Umgebung"
          },
          {
            "Weg": "Gradio, aus dem Quellcode",
            "Laut Projekt": "Repository klonen; Installationsskript für Windows, Linux und macOS"
          },
          {
            "Weg": "Cloud-Optionen",
            "Laut Projekt": "Google Colab und Community-Runner mit einem Klick werden genannt"
          },
          {
            "Weg": "GPU",
            "Laut Projekt": "Dokumentation nennt NVIDIA CUDA, unterstützte AMD-Setups und Apple MPS"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz, Nutzungsbedingungen und Grenzen",
        "content": [
          "**Applio beschreibt sich als lokal ausgerichtet, aber PromptQuorum fand keine Datenschutzerklärung.** Die Seite applio.org/privacy liefert „nicht gefunden“, und PromptQuorum hat den Netzwerkverkehr nicht untersucht."
        ],
        "items": [
          "Laut Sicherheitsseite läuft Applio auf Ihrem Rechner, Audio und Modelle verlassen ihn nicht, solange Sie sie nicht teilen, ohne Konto und ohne Telemetrie.",
          "Laut Dokumentation brauchen Einrichtung, Downloads und Edge TTS Internet, und die Audiotrennung kann beim ersten Einsatz Pakete und Modelle herunterladen.",
          "Die Nutzungsbedingungen verlangen, dass Sie das Audio besitzen oder eine Erlaubnis haben, und verbieten Inhalte, die andere diffamieren oder schädigen, unbefugte Verbreitung und täuschende Praktiken.",
          "Die Nutzungsbedingungen schließen die Haftung von Applio und seinen Mitwirkenden bei Missbrauch aus; rechtliche Pflichten rund um Stimmähnlichkeit und Einwilligung hängen von Ihrem Land ab und werden hier nicht behandelt.",
          "Das README der Engine sagt, die Entwicklung konzentriere sich vor allem auf Sicherheitspatches, Abhängigkeits-Updates und gelegentliche Verbesserungen. Es gibt weder Firma noch Adresse, daher wird kein Sitzland angezeigt."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Applio im Vergleich",
        "content": [
          "Diese lokalen Sprach-Tools stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "Applio",
            "Wählen, wenn": "Sie Audio mit trainierten Stimmmodellen umwandeln und eigene trainieren wollen",
            "Preis": "Kostenlos; MIT"
          },
          {
            "Tool": "[Voicebox](/de/power-local-llm/voicebox-review)",
            "Wählen, wenn": "Sie ein Sprachstudio mit mehreren Sprach-Engines und Diktat wollen",
            "Preis": "Kostenlos; MIT"
          },
          {
            "Tool": "[XTTS-v2](/de/power-local-llm/xtts-v2-review)",
            "Wählen, wenn": "Sie ein Text-to-Speech-Modell wollen, das eine Stimme aus einer kurzen Probe klont",
            "Preis": "Kostenlos; CPML-Lizenz"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Applio kostenlos?",
            "a": "Ja. Die Website nennt es kostenlos und quelloffen, der Code steht unter der MIT-Lizenz, und das Projekt nimmt Spenden an. Die offizielle Version verlangt zusätzlich die Einhaltung ihrer Nutzungsbedingungen."
          },
          {
            "q": "Braucht Applio eine Internetverbindung?",
            "a": "Einrichtung, Downloads und die Edge-TTS-Stimmen brauchen sie. Laut Dokumentation lassen sich heruntergeladene Modelle danach lokal für die Konvertierung nutzen; PromptQuorum hat den Offline-Betrieb nicht getestet."
          },
          {
            "q": "Darf ich Applio gewerblich nutzen?",
            "a": "Laut README ist die kommerzielle Nutzung erlaubt, wenn Sie die nötigen Rechte und Erlaubnisse einholen und MIT-Lizenz und Nutzungsbedingungen befolgen; das Projekt empfiehlt, vorher seine Support-Adresse zu kontaktieren."
          },
          {
            "q": "Wird Applio noch entwickelt?",
            "a": "Ja, aber langsamer: Laut README gibt es keine häufigen Updates mehr, und das Repository zeigte Commits bis zum 19. Dezember 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Applio eignet sich für Menschen, die Stimmen auf dem eigenen Rechner umwandeln, covern oder trainieren wollen, mit einem kostenlosen Tool mit Desktop-App und Browseroberfläche, und die die Nutzungsbedingungen akzeptieren.",
          "Die Vorbehalte: Die Einrichtung braucht Internet, eine passende GPU ist ratsam, es gibt keine Datenschutzerklärung, der macOS-Build ist nicht notarisiert, das Update-Tempo ist laut Projekt gesunken, und es wurde nicht praktisch getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Projektwebsite](https://applio.org) — Funktionen und Download.",
          "[Download-Seite](https://applio.org/download) — Plattformen und Installer.",
          "[Sicherheitsseite](https://applio.org/security) — Aussage zur lokalen Ausrichtung.",
          "[Installationsdokumentation](https://docs.applio.org/getting-started/installation) — Einrichtung, Hardware- und Netzwerkhinweise.",
          "[GitHub-Repository der Engine](https://github.com/IAHispano/Applio) — README, Lizenz und Releases.",
          "[Nutzungsbedingungen](https://github.com/IAHispano/Applio/blob/main/TERMS_OF_USE.md) — erlaubte und verbotene Nutzung.",
          "[Desktop-Releases](https://github.com/IAHispano/Applio-App/releases) — Version 1.1.1 und Release Notes."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Lokale Sprach- und Audio-KI im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared) — Sprach-Tools nebeneinander.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — mehr lokale KI-Tools."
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
    "heroImage": "/images/applio-review-hero-es.webp",
    "title": "Reseña de Applio: conversión de voz gratuita y de código abierto para tu propio equipo",
    "seoTitle": "Reseña de Applio: conversión de voz gratis MIT, local",
    "intro": "Applio es una suite gratuita y de código abierto de conversión de voz: convierte audio a otra voz, cambia tu voz en tiempo real y entrena modelos de voz propios. Se ofrece como app de escritorio y como app de Python con interfaz en el navegador, para Windows, macOS y Linux. Esta reseña cubre instalación, funciones, privacidad, condiciones de uso y límites.",
    "metaDescription": "Applio es una suite gratuita de conversión de voz con licencia MIT para Windows, macOS y Linux: conversión de audio, cambio de voz en tiempo real y entrenamiento de modelos en tu equipo. Instalación, privacidad y condiciones revisadas.",
    "twitterDescription": "Reseña de Applio: conversión de voz gratuita y de código abierto con app de escritorio e interfaz Gradio, cambio de voz en tiempo real y entrenamiento de modelos. Fuentes revisadas, sin pruebas prácticas.",
    "audience": "Personas que convierten o versionan audio con modelos de voz, entrenan su propia voz a partir de un conjunto de datos o buscan una alternativa local a los cambiadores de voz en línea, y necesitan conocer los pasos de instalación y las reglas de uso.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "applio review",
    "targetKeywords": [
      "reseña applio",
      "applio conversión de voz",
      "descargar applio desktop",
      "cambiador de voz local código abierto",
      "applio entrenar modelo de voz"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Applio es una suite gratuita y de código abierto (MIT) de conversión de voz que convierte audio a otra voz, cambia tu voz en tiempo real y entrena modelos de voz propios en tu ordenador.** Se ofrece como Applio Desktop para Windows, macOS y Linux y como app de Python con interfaz web Gradio. El proyecto se describe como local, sin cuenta y sin telemetría, pero la instalación, las descargas y las voces de Edge TTS necesitan internet. Esta reseña se basa en el sitio web, la documentación y los repositorios, no en pruebas prácticas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Applio funciona en local?",
        "answer": "Según el proyecto, sí: la conversión y el entrenamiento se ejecutan en tu propio equipo, sin cuenta, sin telemetría y sin dependencia de la nube para las funciones principales. La instalación inicial, las descargas de modelos y las voces de texto a voz de Edge TTS necesitan internet.",
        "bullets": [
          "Licencia MIT, gratis; instaladores de escritorio para Windows, macOS y Linux.",
          "Funciones: conversión de voz, cambio de voz en tiempo real, entrenamiento de modelos, mezcla de voces, texto a voz y separación de audio.",
          "Últimas versiones leídas: Desktop 1.1.1 (9 de diciembre de 2026) y motor 3.7.2 (19 de noviembre de 2026)."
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
        "label": "Obtener Applio",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-applio"
      },
      {
        "label": "Formas de usarlo",
        "anchor": "ai-and-limits"
      },
      {
        "label": "Privacidad y reglas",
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
            "text": "Applio es una suite gratuita y de código abierto de conversión de voz que convierte audio a otra voz, cambia tu voz en tiempo real y entrena modelos de voz propios en tu equipo."
          },
          {
            "type": "plain-terms",
            "text": "Cargas un modelo de voz, añades una grabación y Applio devuelve las mismas palabras con la voz del modelo. También puedes entrenar un modelo con tus grabaciones o cambiar tu voz en directo."
          }
        ],
        "items": [
          "Licencia: MIT para el motor y la app de escritorio; la versión oficial pide además cumplir sus condiciones de uso.",
          "Dos interfaces comparten un motor: Applio Desktop (versión 1.1.1) y una app de Python con interfaz de navegador Gradio (versión 3.7.2 del motor).",
          "La página de seguridad dice que no hay cuenta, ni telemetría, ni dependencia de la nube para las funciones principales; la instalación, las descargas y las voces de Edge TTS necesitan internet.",
          "El README del motor dice que Applio dejará de recibir actualizaciones frecuentes, solo parches de seguridad, actualizaciones de dependencias y funciones ocasionales.",
          "Las condiciones de uso prohíben usos dañinos, engañosos y no autorizados, y piden que seas titular del audio que procesas o tengas permiso."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir Applio",
        "content": [
          "**Descarga Applio Desktop para Windows, macOS o Linux desde applio.org, o ejecuta la app de Python desde GitHub.** La página de descargas lista un instalador .exe para Windows, imágenes de disco y zips portátiles de macOS para Apple Silicon e Intel, y un AppImage y un paquete .deb para Linux."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[applio.org](https://applio.org)"
          },
          {
            "Elemento": "Descarga de escritorio",
            "Enlace": "[Descarga de escritorio](https://applio.org/download)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación](https://docs.applio.org)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Código fuente](https://github.com/IAHispano/Applio)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[Versiones](https://github.com/IAHispano/Applio-App/releases)"
          }
        ],
        "note": "La página de descargas indica que la versión de macOS aún no está notarizada por Apple y muestra un comando de Terminal para quitar la marca de cuarentena si macOS la declara dañada. La instalación inicial prepara el entorno de Python y necesita internet."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Applio"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Applio": "Desktop 1.1.1; motor 3.7.2"
          },
          {
            "Atributo": "Publicada",
            "Applio": "Desktop 1.1.1 el 9 de diciembre de 2026"
          },
          {
            "Atributo": "Última actualización",
            "Applio": "Último commit del motor el 19 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Applio": "MIT (más las condiciones de uso oficiales)"
          },
          {
            "Atributo": "Plataforma",
            "Applio": "Windows, macOS, Linux"
          },
          {
            "Atributo": "Precio",
            "Applio": "Gratis (se aceptan donaciones)"
          },
          {
            "Atributo": "Autor",
            "Applio": "IAHispano (proyecto comunitario)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-applio",
        "title": "Qué hace Applio",
        "content": [
          "**Applio convierte audio de una voz a otra con modelos de voz.** El sitio web enumera conversión de voz con ajustes de tono y limpieza, cambio de voz en tiempo real, entrenamiento de modelos, un mezclador de voces, texto a voz, un analizador de audio y separación de audio.",
          "Entrenar significa preparar un conjunto de datos, elegir entrenamiento automático o manual y exportar un modelo. Según la documentación, los modelos de voz descargados se pueden usar para la conversión en local.",
          "La función de texto a voz genera habla y la pasa por un modelo de voz; la documentación dice que las voces de Edge TTS necesitan internet."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "Formas de instalar y ejecutar Applio",
        "content": [
          "**Elige una vía: la app de escritorio, el paquete Gradio compilado para Windows o una instalación desde el código fuente.** La documentación dice que no necesitas las dos interfaces.",
          "PromptQuorum no instaló ni ejecutó ninguna."
        ],
        "columns": [
          "Vía",
          "Qué dice el proyecto"
        ],
        "rows": [
          {
            "Vía": "Applio Desktop",
            "Qué dice el proyecto": "Windows 10/11 de 64 bits, macOS 12 o posterior, Linux AppImage o .deb"
          },
          {
            "Vía": "Gradio compilado para Windows",
            "Qué dice el proyecto": "Zip en Hugging Face con su propio entorno de Python"
          },
          {
            "Vía": "Gradio desde el código fuente",
            "Qué dice el proyecto": "Clonar el repositorio; script de instalación para Windows, Linux y macOS"
          },
          {
            "Vía": "Opciones en la nube",
            "Qué dice el proyecto": "Se citan Google Colab y ejecutores comunitarios de un clic"
          },
          {
            "Vía": "GPU",
            "Qué dice el proyecto": "La documentación nombra NVIDIA CUDA, configuraciones AMD compatibles y Apple MPS"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad, condiciones de uso y límites",
        "content": [
          "**Applio se describe como local, pero PromptQuorum no encontró política de privacidad.** La página applio.org/privacy devuelve «no encontrado», y PromptQuorum no inspeccionó el tráfico de red."
        ],
        "items": [
          "La página de seguridad dice que Applio funciona en tu equipo y que el audio y los modelos no salen de él salvo que los compartas, sin cuenta y sin telemetría.",
          "La documentación dice que la instalación, las descargas y Edge TTS necesitan internet, y que la separación de audio puede descargar paquetes y modelos en el primer uso.",
          "Las condiciones de uso piden que seas titular del audio o tengas permiso, y prohíben contenido que difame o dañe a otros, la distribución no autorizada y las prácticas engañosas.",
          "Las condiciones de uso excluyen la responsabilidad de Applio y sus colaboradores por el mal uso; las obligaciones legales sobre la semejanza de la voz y el consentimiento dependen de tu país y no se tratan aquí.",
          "El README del motor dice que el desarrollo se centrará sobre todo en parches de seguridad, actualizaciones de dependencias y mejoras ocasionales. No se indica empresa ni dirección, así que no se muestra país de sede."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Applio frente a alternativas",
        "content": [
          "Estas herramientas de voz locales también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela cuando",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Applio",
            "Elígela cuando": "Quieres convertir audio con modelos de voz entrenados y entrenar los tuyos",
            "Precio": "Gratis; MIT"
          },
          {
            "Herramienta": "[Voicebox](/es/power-local-llm/voicebox-review)",
            "Elígela cuando": "Quieres un estudio de voz con varios motores de habla y dictado",
            "Precio": "Gratis; MIT"
          },
          {
            "Herramienta": "[XTTS-v2](/es/power-local-llm/xtts-v2-review)",
            "Elígela cuando": "Quieres un modelo de texto a voz que clone una voz a partir de una muestra corta",
            "Precio": "Gratis; licencia CPML"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Applio es gratis?",
            "a": "Sí. El sitio web lo describe como gratuito y de código abierto, el código tiene licencia MIT y el proyecto acepta donaciones. La versión oficial pide además cumplir sus condiciones de uso."
          },
          {
            "q": "¿Applio necesita conexión a internet?",
            "a": "La instalación, las descargas y las voces de Edge TTS la necesitan. Según la documentación, los modelos descargados se pueden usar después para la conversión local; PromptQuorum no probó el uso sin conexión."
          },
          {
            "q": "¿Puedo usar Applio para trabajo comercial?",
            "a": "El README dice que el uso comercial está permitido si obtienes los derechos y permisos adecuados y cumples la licencia MIT y las condiciones de uso, y recomienda contactar antes con la dirección de soporte del proyecto."
          },
          {
            "q": "¿Applio sigue en desarrollo?",
            "a": "Sí, a un ritmo menor: el README dice que ya no recibirá actualizaciones frecuentes, y el repositorio mostraba commits hasta el 19 de diciembre de 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Applio encaja con quienes quieren convertir, versionar o entrenar voces en su propio equipo con una herramienta gratuita que ofrece app de escritorio e interfaz de navegador, y aceptan las condiciones de uso.",
          "Las reservas: la instalación necesita internet y conviene una GPU adecuada, no hay política de privacidad, la versión de macOS no está notarizada, el ritmo de actualizaciones ha bajado según el propio proyecto y no se probó en la práctica."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio del proyecto](https://applio.org) — funciones y descarga.",
          "[Página de descargas](https://applio.org/download) — plataformas e instaladores.",
          "[Página de seguridad](https://applio.org/security) — declaración sobre el uso local.",
          "[Documentación de instalación](https://docs.applio.org/getting-started/installation) — instalación, hardware y red.",
          "[Repositorio del motor en GitHub](https://github.com/IAHispano/Applio) — README, licencia y versiones.",
          "[Condiciones de uso](https://github.com/IAHispano/Applio/blob/main/TERMS_OF_USE.md) — usos permitidos y prohibidos.",
          "[Versiones de Desktop](https://github.com/IAHispano/Applio-App/releases) — versión 1.1.1 y notas de versión."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Voz y audio con IA local: comparativa](/es/power-local-llm/local-llm-voice-audio-compared) — herramientas de voz lado a lado.",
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
    "heroImage": "/images/applio-review-hero-fr.webp",
    "title": "Test d’Applio : suite de conversion vocale gratuite et open source pour votre propre machine",
    "seoTitle": "Test d’Applio : conversion vocale gratuite MIT, locale",
    "intro": "Applio est une suite de conversion vocale gratuite et open source : elle convertit un audio vers une autre voix, change votre voix en temps réel et entraîne des modèles de voix personnalisés. Elle existe en application de bureau et en application Python avec interface dans le navigateur, pour Windows, macOS et Linux. Ce test couvre l’installation, les fonctions, la confidentialité, les conditions d’utilisation et les limites.",
    "metaDescription": "Applio : suite de conversion vocale gratuite sous licence MIT pour Windows, macOS et Linux, avec conversion audio, changement de voix en temps réel et entraînement de modèles sur votre machine. Installation, confidentialité et conditions vérifiées.",
    "twitterDescription": "Test d’Applio : conversion vocale gratuite et open source avec appli de bureau et interface Gradio, changement de voix en temps réel et entraînement de modèles. Sources vérifiées, pas de test pratique.",
    "audience": "Personnes qui convertissent ou reprennent de l’audio avec des modèles de voix, entraînent leur propre voix à partir d’un jeu de données ou cherchent une alternative locale aux changeurs de voix en ligne, et doivent connaître les étapes d’installation et les règles d’usage.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "applio review",
    "targetKeywords": [
      "test applio",
      "applio conversion vocale",
      "télécharger applio desktop",
      "changeur de voix local open source",
      "applio entraîner un modèle de voix"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Applio est une suite de conversion vocale gratuite et open source (MIT) qui convertit un audio vers une autre voix, change votre voix en temps réel et entraîne des modèles de voix personnalisés sur votre ordinateur.** Elle existe sous la forme d’Applio Desktop pour Windows, macOS et Linux et d’une appli Python avec interface web Gradio. Le projet se décrit comme local, sans compte ni télémétrie, mais l’installation, les téléchargements et les voix Edge TTS nécessitent internet. Ce test s’appuie sur le site web, la documentation et les dépôts, pas sur un test pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "Applio fonctionne-t-il en local ?",
        "answer": "Selon le projet, oui : la conversion et l’entraînement s’exécutent sur votre propre machine, sans compte, sans télémétrie et sans dépendance au cloud pour les fonctions principales. L’installation initiale, les téléchargements de modèles et les voix de synthèse vocale d’Edge TTS nécessitent internet.",
        "bullets": [
          "Licence MIT, gratuit ; installateurs de bureau pour Windows, macOS et Linux.",
          "Fonctions : conversion vocale, changement de voix en temps réel, entraînement de modèles, mélange de voix, synthèse vocale et séparation audio.",
          "Dernières versions lues : Desktop 1.1.1 (9 décembre 2026) et moteur 3.7.2 (19 novembre 2026)."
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
        "label": "Obtenir Applio",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait l’appli",
        "anchor": "what-is-applio"
      },
      {
        "label": "Façons de l’utiliser",
        "anchor": "ai-and-limits"
      },
      {
        "label": "Confidentialité et règles",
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
            "text": "Applio est une suite de conversion vocale gratuite et open source qui convertit un audio vers une autre voix, change votre voix en temps réel et entraîne des modèles de voix personnalisés sur votre machine."
          },
          {
            "type": "plain-terms",
            "text": "Vous chargez un modèle de voix, ajoutez un enregistrement et Applio rend les mêmes mots avec la voix du modèle. Vous pouvez aussi entraîner un modèle à partir de vos enregistrements ou changer votre voix en direct."
          }
        ],
        "items": [
          "Licence : MIT pour le moteur et l’appli de bureau ; la version officielle demande aussi de respecter ses conditions d’utilisation.",
          "Deux interfaces partagent un moteur : Applio Desktop (version 1.1.1) et une appli Python avec interface navigateur Gradio (version 3.7.2 du moteur).",
          "La page de sécurité indique qu’il n’y a ni compte, ni télémétrie, ni dépendance au cloud pour les fonctions principales ; l’installation, les téléchargements et les voix Edge TTS nécessitent internet.",
          "Le README du moteur dit qu’Applio ne recevra plus de mises à jour fréquentes, seulement des correctifs de sécurité, des mises à jour de dépendances et des fonctions occasionnelles.",
          "Les conditions d’utilisation interdisent les usages nuisibles, trompeurs et non autorisés, et demandent que vous déteniez les droits sur l’audio traité ou ayez une autorisation."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Applio",
        "content": [
          "**Téléchargez Applio Desktop pour Windows, macOS ou Linux sur applio.org, ou lancez l’appli Python depuis GitHub.** La page de téléchargement liste un installateur .exe pour Windows, des images disque et des zips portables macOS pour Apple Silicon et Intel, ainsi qu’un AppImage et un paquet .deb pour Linux."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[applio.org](https://applio.org)"
          },
          {
            "Élément": "Téléchargement de bureau",
            "Lien": "[Téléchargement de bureau](https://applio.org/download)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation](https://docs.applio.org)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Code source](https://github.com/IAHispano/Applio)"
          },
          {
            "Élément": "Versions",
            "Lien": "[Versions](https://github.com/IAHispano/Applio-App/releases)"
          }
        ],
        "note": "La page de téléchargement précise que la version macOS n’est pas encore notarisée par Apple et donne une commande Terminal pour retirer le drapeau de quarantaine si macOS la déclare endommagée. L’installation initiale prépare l’environnement Python et nécessite internet."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Applio"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Applio": "Desktop 1.1.1 ; moteur 3.7.2"
          },
          {
            "Critère": "Publiée le",
            "Applio": "Desktop 1.1.1 le 9 décembre 2026"
          },
          {
            "Critère": "Dernière mise à jour",
            "Applio": "Dernier commit du moteur le 19 décembre 2026"
          },
          {
            "Critère": "Licence",
            "Applio": "MIT (plus les conditions d’utilisation officielles)"
          },
          {
            "Critère": "Plateforme",
            "Applio": "Windows, macOS, Linux"
          },
          {
            "Critère": "Prix",
            "Applio": "Gratuit (dons acceptés)"
          },
          {
            "Critère": "Auteur",
            "Applio": "IAHispano (projet communautaire)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-applio",
        "title": "Ce que fait Applio",
        "content": [
          "**Applio convertit un audio d’une voix vers une autre grâce à des modèles de voix.** Le site liste la conversion vocale avec réglages de hauteur et de nettoyage, le changement de voix en temps réel, l’entraînement de modèles, un mélangeur de voix, la synthèse vocale, un analyseur audio et la séparation audio.",
          "Entraîner signifie préparer un jeu de données, choisir un entraînement automatique ou manuel et exporter un modèle. Selon la documentation, les modèles de voix téléchargés peuvent servir à la conversion en local.",
          "La fonction de synthèse vocale génère de la parole puis la fait passer par un modèle de voix ; la documentation précise que les voix Edge TTS nécessitent internet."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "Façons d’installer et de lancer Applio",
        "content": [
          "**Choisissez une voie : l’appli de bureau, le paquet Gradio compilé pour Windows ou une installation depuis les sources.** La documentation précise qu’il n’est pas nécessaire d’avoir les deux interfaces.",
          "PromptQuorum n’en a installé ni lancé aucune."
        ],
        "columns": [
          "Voie",
          "Selon le projet"
        ],
        "rows": [
          {
            "Voie": "Applio Desktop",
            "Selon le projet": "Windows 10/11 64 bits, macOS 12 ou plus récent, Linux AppImage ou .deb"
          },
          {
            "Voie": "Gradio compilé pour Windows",
            "Selon le projet": "Zip sur Hugging Face avec son propre environnement Python"
          },
          {
            "Voie": "Gradio depuis les sources",
            "Selon le projet": "Cloner le dépôt ; script d’installation pour Windows, Linux et macOS"
          },
          {
            "Voie": "Options cloud",
            "Selon le projet": "Google Colab et lanceurs communautaires en un clic sont cités"
          },
          {
            "Voie": "GPU",
            "Selon le projet": "La documentation cite NVIDIA CUDA, des configurations AMD prises en charge et Apple MPS"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité, conditions d’utilisation et limites",
        "content": [
          "**Applio se décrit comme local, mais PromptQuorum n’a trouvé aucune politique de confidentialité.** La page applio.org/privacy renvoie « introuvable », et PromptQuorum n’a pas inspecté le trafic réseau."
        ],
        "items": [
          "La page de sécurité indique qu’Applio fonctionne sur votre machine et que l’audio et les modèles n’en sortent pas sauf si vous les partagez, sans compte et sans télémétrie.",
          "La documentation précise que l’installation, les téléchargements et Edge TTS nécessitent internet, et que la séparation audio peut télécharger des paquets et des modèles à la première utilisation.",
          "Les conditions d’utilisation demandent que vous déteniez l’audio ou ayez une autorisation, et interdisent les contenus qui diffament ou nuisent à autrui, la diffusion non autorisée et les pratiques trompeuses.",
          "Les conditions d’utilisation excluent la responsabilité d’Applio et de ses contributeurs en cas de mauvais usage ; les obligations légales liées à la ressemblance vocale et au consentement dépendent de votre pays et ne sont pas traitées ici.",
          "Le README du moteur dit que le développement portera surtout sur les correctifs de sécurité, les mises à jour de dépendances et des améliorations occasionnelles. Ni société ni adresse ne sont indiquées, aucun pays de siège n’est donc affiché."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Applio face aux alternatives",
        "content": [
          "Ces outils vocaux locaux figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Applio",
            "À choisir si": "Vous voulez convertir de l’audio avec des modèles de voix entraînés et entraîner les vôtres",
            "Prix": "Gratuit ; MIT"
          },
          {
            "Outil": "[Voicebox](/fr/power-local-llm/voicebox-review)",
            "À choisir si": "Vous voulez un studio vocal avec plusieurs moteurs de parole et la dictée",
            "Prix": "Gratuit ; MIT"
          },
          {
            "Outil": "[XTTS-v2](/fr/power-local-llm/xtts-v2-review)",
            "À choisir si": "Vous voulez un modèle de synthèse vocale qui clone une voix à partir d’un court échantillon",
            "Prix": "Gratuit ; licence CPML"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Applio est-il gratuit ?",
            "a": "Oui. Le site le présente comme gratuit et open source, le code est sous licence MIT et le projet accepte les dons. La version officielle demande aussi de respecter ses conditions d’utilisation."
          },
          {
            "q": "Applio a-t-il besoin d’internet ?",
            "a": "L’installation, les téléchargements et les voix Edge TTS en ont besoin. Selon la documentation, les modèles téléchargés peuvent ensuite servir à la conversion en local ; PromptQuorum n’a pas testé l’usage hors ligne."
          },
          {
            "q": "Puis-je utiliser Applio pour un usage commercial ?",
            "a": "Le README indique que l’usage commercial est permis si vous obtenez les droits et autorisations nécessaires et respectez la licence MIT et les conditions d’utilisation, et recommande de contacter d’abord l’adresse de support du projet."
          },
          {
            "q": "Applio est-il toujours développé ?",
            "a": "Oui, à un rythme plus lent : le README dit qu’il ne recevra plus de mises à jour fréquentes, et le dépôt montrait des commits jusqu’au 19 décembre 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Applio convient aux personnes qui veulent convertir, reprendre ou entraîner des voix sur leur propre machine avec un outil gratuit offrant une appli de bureau et une interface navigateur, et qui acceptent les conditions d’utilisation.",
          "Les réserves : l’installation nécessite internet et un GPU adapté est conseillé, il n’y a pas de politique de confidentialité, la version macOS n’est pas notarisée, le rythme des mises à jour a ralenti selon le projet lui-même, et l’outil n’a pas été testé en pratique."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site du projet](https://applio.org) — fonctionnalités et téléchargement.",
          "[Page de téléchargement](https://applio.org/download) — plateformes et installateurs.",
          "[Page de sécurité](https://applio.org/security) — déclaration sur l’usage local.",
          "[Documentation d’installation](https://docs.applio.org/getting-started/installation) — installation, matériel et réseau.",
          "[Dépôt GitHub du moteur](https://github.com/IAHispano/Applio) — README, licence et versions.",
          "[Conditions d’utilisation](https://github.com/IAHispano/Applio/blob/main/TERMS_OF_USE.md) — usages permis et interdits.",
          "[Versions de Desktop](https://github.com/IAHispano/Applio-App/releases) — version 1.1.1 et notes de version."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Voix et audio avec l’IA locale : comparatif](/fr/power-local-llm/local-llm-voice-audio-compared) — outils vocaux côte à côte.",
          "[Annuaire des applications d’IA locale](/fr/directory) — plus d’outils d’IA locale."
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
    "heroImage": "/images/applio-review-hero-ja.webp",
    "title": "Applioレビュー：自分のマシンで使える無料オープンソースの音声変換スイート",
    "seoTitle": "Applioレビュー：無料MITの音声変換、ローカル動作",
    "intro": "Applioは、音声を別の声に変換し、リアルタイムで声を変え、独自の音声モデルを学習できる、無料のオープンソース音声変換スイートです。Windows、macOS、Linux向けに、デスクトップアプリとブラウザー画面を持つPythonアプリの2種類があります。このレビューでは、セットアップ、機能、プライバシー、利用規約、制約を確認します。",
    "metaDescription": "ApplioはWindows・macOS・Linux対応の無料MITライセンス音声変換スイート。音声変換、リアルタイム音声チェンジ、モデル学習を自分のマシンで実行。セットアップ、プライバシー、利用規約を確認。",
    "twitterDescription": "Applioのレビュー：デスクトップアプリとGradio画面を備えた、無料のオープンソース音声変換。リアルタイム音声チェンジとモデル学習に対応。出典確認済み、実機検証なし。",
    "audience": "音声モデルで音声を変換したりカバーしたりする人、データセットから自分の声を学習したい人、オンラインのボイスチェンジャーのローカルな代替を探す人で、セットアップ手順と利用ルールを知りたい人。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "applio review",
    "targetKeywords": [
      "applio レビュー",
      "applio 音声変換",
      "applio デスクトップ ダウンロード",
      "ローカル ボイスチェンジャー オープンソース",
      "applio 音声モデル 学習"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Applioは、音声を別の声に変換し、リアルタイムで声を変え、独自の音声モデルを自分のPCで学習できる、無料のオープンソース（MIT）音声変換スイートです。** Windows、macOS、Linux向けのApplio Desktopと、Gradioのブラウザー画面を持つPythonアプリがあります。プロジェクトはアカウント不要・テレメトリーなしのローカル重視と説明していますが、セットアップ、ダウンロード、Edge TTSの音声にはインターネットが必要です。このレビューはWebサイト、ドキュメント、リポジトリに基づくもので、実機での検証は行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Applioはローカルで動きますか？",
        "answer": "プロジェクトによれば動きます。変換と学習は自分のマシン上で実行され、主要機能にアカウント、テレメトリー、クラウド依存はありません。初回セットアップ、モデルのダウンロード、Edge TTSの音声合成にはインターネットが必要です。",
        "bullets": [
          "MITライセンスで無料。Windows、macOS、Linux用のデスクトップインストーラーあり。",
          "機能：音声変換、リアルタイム音声チェンジ、モデル学習、声のブレンド、音声合成、音声分離。",
          "確認した最新リリース：Desktop 1.1.1（2026年12月9日）とエンジン3.7.2（2026年11月19日）。"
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
        "label": "Applioの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-applio"
      },
      {
        "label": "使い方の選択肢",
        "anchor": "ai-and-limits"
      },
      {
        "label": "プライバシーとルール",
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
            "text": "Applioは、音声を別の声に変換し、リアルタイムで声を変え、独自の音声モデルを自分のマシンで学習できる、無料のオープンソース音声変換スイートです。"
          },
          {
            "type": "plain-terms",
            "text": "音声モデルを読み込み、録音を追加すると、Applioが同じ内容をモデルの声で返します。自分の録音からモデルを学習したり、声をその場で変えたりすることもできます。"
          }
        ],
        "items": [
          "ライセンスは、エンジンとデスクトップアプリがMIT。公式版は加えて利用規約の順守を求めています。",
          "2つの画面が1つのエンジンを共有します：Applio Desktop（バージョン1.1.1）と、Gradioブラウザー画面のPythonアプリ（エンジンのリリース3.7.2）。",
          "セキュリティページによれば、主要機能にアカウント、テレメトリー、クラウド依存はありません。セットアップ、ダウンロード、Edge TTSの音声にはインターネットが必要です。",
          "エンジンのREADMEには、Applioは今後頻繁な更新を受けず、セキュリティパッチ、依存関係の更新、時折の機能追加が中心になるとあります。",
          "利用規約は、有害、欺瞞的、無許可の利用を禁じ、処理する音声の権利を持つか許可を得ることを求めています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Applioを入手する",
        "content": [
          "**Applio Desktopはapplio.orgからWindows、macOS、Linux向けをダウンロードでき、PythonアプリはGitHubから実行できます。** ダウンロードページには、Windowsのセットアップ.exe、Apple SiliconとIntel向けのmacOSディスクイメージとポータブルzip、LinuxのAppImageと.debパッケージが並んでいます。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[applio.org](https://applio.org)"
          },
          {
            "項目": "デスクトップ版",
            "リンク": "[デスクトップ版](https://applio.org/download)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[ドキュメント](https://docs.applio.org)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[ソースコード](https://github.com/IAHispano/Applio)"
          },
          {
            "項目": "リリース",
            "リンク": "[リリース](https://github.com/IAHispano/Applio-App/releases)"
          }
        ],
        "note": "ダウンロードページによると、macOS版はまだAppleの公証を受けておらず、macOSが「壊れている」と表示した場合に隔離フラグを外すTerminalコマンドが示されています。初回セットアップではPython環境をインストールし、インターネット接続が必要です。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Applio"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Applio": "Desktop 1.1.1、エンジン3.7.2"
          },
          {
            "項目": "公開日",
            "Applio": "Desktop 1.1.1：2026年12月9日"
          },
          {
            "項目": "最終更新",
            "Applio": "エンジンの最終コミット 2026年12月19日"
          },
          {
            "項目": "ライセンス",
            "Applio": "MIT（公式の利用規約を併用）"
          },
          {
            "項目": "プラットフォーム",
            "Applio": "Windows、macOS、Linux"
          },
          {
            "項目": "価格",
            "Applio": "無料（寄付可）"
          },
          {
            "項目": "作者",
            "Applio": "IAHispano（コミュニティプロジェクト）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-applio",
        "title": "Applioでできること",
        "content": [
          "**Applioは、音声モデルを使って音声をある声から別の声へ変換します。** Webサイトには、音程とノイズ除去の設定つき音声変換、リアルタイム音声チェンジ、モデル学習、ボイスブレンダー、音声合成、オーディオアナライザー、音声分離が挙げられています。",
          "学習では、データセットを用意し、自動または手動の学習を選び、モデルを書き出します。ドキュメントによれば、ダウンロードした音声モデルはローカルでの変換に使えます。",
          "音声合成機能は音声を生成してから音声モデルに通します。ドキュメントによると、Edge TTSの音声にはインターネットが必要です。"
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "Applioのインストールと実行方法",
        "content": [
          "**方法は、デスクトップアプリ、コンパイル済みのWindows向けGradioパッケージ、ソースからのインストールのいずれかを選びます。** ドキュメントによると、両方の画面は必要ありません。",
          "PromptQuorumはどれもインストールも実行もしていません。"
        ],
        "columns": [
          "方法",
          "プロジェクトの説明"
        ],
        "rows": [
          {
            "方法": "Applio Desktop",
            "プロジェクトの説明": "Windows 10/11 64ビット、macOS 12以降、LinuxはAppImageまたは.deb"
          },
          {
            "方法": "Windows向けコンパイル済みGradio",
            "プロジェクトの説明": "Hugging Face上のzip。専用のPython環境を同梱"
          },
          {
            "方法": "ソースからのGradio",
            "プロジェクトの説明": "リポジトリをクローン。Windows・Linux・macOS向けのインストールスクリプトあり"
          },
          {
            "方法": "クラウドの選択肢",
            "プロジェクトの説明": "Google Colabとコミュニティのワンクリック実行環境が紹介されている"
          },
          {
            "方法": "GPU",
            "プロジェクトの説明": "ドキュメントはNVIDIA CUDA、対応するAMD構成、Apple MPSに言及"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシー、利用規約、制約",
        "content": [
          "**Applioはローカル重視と説明していますが、PromptQuorumはプライバシーポリシーを見つけられませんでした。** applio.org/privacyのページは「見つかりません」となり、ネットワーク通信の確認も行っていません。"
        ],
        "items": [
          "セキュリティページによると、Applioは自分のマシン上で動作し、共有しない限り音声とモデルはマシンの外に出ません。アカウントもテレメトリーもありません。",
          "ドキュメントによると、セットアップ、ダウンロード、Edge TTSにはインターネットが必要で、音声分離は初回利用時にパッケージとモデルをダウンロードすることがあります。",
          "利用規約は、音声の権利を持つか許可を得ることを求め、他者を中傷・害する内容、無許可の配布、欺瞞的な行為を禁じています。",
          "利用規約は、悪用についてApplioと貢献者の責任を負わないとしています。声の類似性や同意に関する法的義務は国によって異なり、ここでは扱いません。",
          "エンジンのREADMEには、開発はセキュリティパッチ、依存関係の更新、時折の改善が中心になるとあります。会社や住所の記載はないため、本社所在国は表示していません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Applioと他のツールの比較",
        "content": [
          "ディレクトリには次のローカル音声ツールもあります。"
        ],
        "columns": [
          "ツール",
          "こんなときに",
          "価格"
        ],
        "rows": [
          {
            "ツール": "Applio",
            "こんなときに": "学習済みの音声モデルで音声を変換し、自分のモデルも学習したいとき",
            "価格": "無料、MIT"
          },
          {
            "ツール": "[Voicebox](/ja/power-local-llm/voicebox-review)",
            "こんなときに": "複数の音声エンジンと音声入力を備えた音声スタジオがほしいとき",
            "価格": "無料、MIT"
          },
          {
            "ツール": "[XTTS-v2](/ja/power-local-llm/xtts-v2-review)",
            "こんなときに": "短いサンプルから声をクローンする音声合成モデルがほしいとき",
            "価格": "無料、CPMLライセンス"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Applioは無料ですか？",
            "a": "はい。Webサイトは無料のオープンソースとしており、コードはMITライセンスで、プロジェクトは寄付を受け付けています。公式版は加えて利用規約の順守を求めています。"
          },
          {
            "q": "インターネット接続は必要ですか？",
            "a": "セットアップ、ダウンロード、Edge TTSの音声には必要です。ドキュメントによれば、ダウンロードしたモデルはその後ローカルの変換に使えます。オフライン利用はPromptQuorumでは試していません。"
          },
          {
            "q": "商用利用はできますか？",
            "a": "READMEによると、必要な権利と許可を得て、MITライセンスと利用規約に従えば商用利用は可能で、事前にプロジェクトのサポート窓口へ連絡することを勧めています。"
          },
          {
            "q": "Applioは今も開発されていますか？",
            "a": "はい。ただしペースは落ちています。READMEは今後頻繁な更新は行わないとしており、リポジトリには2026年12月19日までのコミットがありました。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Applioは、デスクトップアプリとブラウザー画面を備えた無料ツールで、声の変換、カバー、学習を自分のマシンで行いたく、利用規約を受け入れられる人に向いています。",
          "留保点：セットアップにインターネットが必要で適したGPUがあると望ましいこと、プライバシーポリシーがないこと、macOS版が公証されていないこと、プロジェクト自身の説明で更新ペースが落ちていること、実機での検証を行っていないこと。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[プロジェクトのWebサイト](https://applio.org) — 機能とダウンロード。",
          "[ダウンロードページ](https://applio.org/download) — 対応環境とインストーラー。",
          "[セキュリティページ](https://applio.org/security) — ローカル重視の説明。",
          "[インストールのドキュメント](https://docs.applio.org/getting-started/installation) — セットアップ、ハードウェア、ネットワークの注意。",
          "[エンジンのGitHubリポジトリ](https://github.com/IAHispano/Applio) — README、ライセンス、リリース。",
          "[利用規約](https://github.com/IAHispano/Applio/blob/main/TERMS_OF_USE.md) — 許可される利用と禁止される利用。",
          "[Desktopのリリース](https://github.com/IAHispano/Applio-App/releases) — バージョン1.1.1とリリースノート。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルLLMの音声・オーディオツール比較](/ja/power-local-llm/local-llm-voice-audio-compared) — 音声ツールを並べて比較。",
          "[ローカルAIアプリ一覧](/ja/directory) — そのほかのローカルAIツール。"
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
    "heroImage": "/images/applio-review-hero-zh.webp",
    "title": "Applio 评测：可在自己电脑上使用的免费开源语音转换套件",
    "seoTitle": "Applio 评测：免费 MIT 语音转换，本地运行",
    "intro": "Applio 是一款免费的开源语音转换套件，可把音频转换成另一种声音、实时变声，并训练自定义声音模型。它提供桌面应用和带浏览器界面的 Python 应用，支持 Windows、macOS 和 Linux。本评测涵盖安装、功能、隐私、使用条款和限制。",
    "metaDescription": "Applio 是支持 Windows、macOS、Linux 的免费 MIT 许可语音转换套件：音频转换、实时变声，并在你自己的电脑上训练模型。已核查安装、隐私与使用条款。",
    "twitterDescription": "Applio 评测：免费开源的语音转换，提供桌面应用和 Gradio 界面，支持实时变声和模型训练。已核查来源，未实机测试。",
    "audience": "用声音模型转换或翻唱音频、用数据集训练自己声音、或想找在线变声器本地替代品的用户，需要了解安装步骤和使用规则。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "applio review",
    "targetKeywords": [
      "applio 评测",
      "applio 语音转换",
      "applio 桌面版 下载",
      "本地变声器 开源",
      "applio 训练声音模型"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Applio 是一款免费开源（MIT）的语音转换套件，可把音频转换成另一种声音、实时变声，并在你自己的电脑上训练自定义声音模型。** 它提供面向 Windows、macOS 和 Linux 的 Applio Desktop，以及带 Gradio 浏览器界面的 Python 应用。项目称自己以本地为先、无需账号、无遥测，但安装、下载和 Edge TTS 语音都需要联网。本评测依据网站、文档和代码仓库，未做实机测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Applio 在本地运行吗？",
        "answer": "据项目介绍是的：转换和训练在你自己的电脑上运行，核心功能无需账号、无遥测，也不依赖云。首次安装、模型下载以及 Edge TTS 的语音合成需要联网。",
        "bullets": [
          "MIT 许可证，免费；提供 Windows、macOS、Linux 桌面安装包。",
          "功能：语音转换、实时变声、模型训练、声音混合、语音合成和音频分离。",
          "已查看的最新版本：Desktop 1.1.1（2026 年 12 月 9 日）和引擎 3.7.2（2026 年 11 月 19 日）。"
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
        "label": "获取 Applio",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能概览",
        "anchor": "what-is-applio"
      },
      {
        "label": "使用方式",
        "anchor": "ai-and-limits"
      },
      {
        "label": "隐私与规则",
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
            "text": "Applio 是一款免费开源的语音转换套件，可把音频转换成另一种声音、实时变声，并在你自己的电脑上训练自定义声音模型。"
          },
          {
            "type": "plain-terms",
            "text": "你加载一个声音模型，加入一段录音，Applio 就用该模型的声音返回同样的内容。你也可以用自己的录音训练模型，或现场变声。"
          }
        ],
        "items": [
          "许可证：引擎和桌面应用为 MIT；官方版本还要求遵守其使用条款。",
          "两个界面共用一个引擎：Applio Desktop（1.1.1 版）和带 Gradio 浏览器界面的 Python 应用（引擎 3.7.2 版）。",
          "安全页面称核心功能无需账号、无遥测、不依赖云；安装、下载和 Edge TTS 语音需要联网。",
          "引擎 README 称 Applio 今后不再频繁更新，只做安全补丁、依赖更新和偶尔的新功能。",
          "使用条款禁止有害、欺骗性和未经授权的用途，并要求你拥有所处理音频的权利或已获许可。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Applio",
        "content": [
          "**可从 applio.org 下载适用于 Windows、macOS 或 Linux 的 Applio Desktop，也可从 GitHub 运行 Python 应用。** 下载页面列出 Windows 安装程序 .exe、适用于 Apple Silicon 和 Intel 的 macOS 磁盘映像与便携版 zip，以及 Linux 的 AppImage 和 .deb 包。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[applio.org](https://applio.org)"
          },
          {
            "项目": "桌面版下载",
            "链接": "[桌面版下载](https://applio.org/download)"
          },
          {
            "项目": "文档",
            "链接": "[文档](https://docs.applio.org)"
          },
          {
            "项目": "源代码",
            "链接": "[源代码](https://github.com/IAHispano/Applio)"
          },
          {
            "项目": "发布版本",
            "链接": "[发布版本](https://github.com/IAHispano/Applio-App/releases)"
          }
        ],
        "note": "下载页面称 macOS 版尚未通过 Apple 公证，并给出了在 macOS 提示“已损坏”时清除隔离标记的终端命令。首次安装会搭建 Python 环境，需要联网。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Applio"
        ],
        "rows": [
          {
            "项目": "版本",
            "Applio": "Desktop 1.1.1；引擎 3.7.2"
          },
          {
            "项目": "发布日期",
            "Applio": "Desktop 1.1.1：2026 年 12 月 9 日"
          },
          {
            "项目": "最近更新",
            "Applio": "引擎最后一次提交：2026 年 12 月 19 日"
          },
          {
            "项目": "许可证",
            "Applio": "MIT（另需遵守官方使用条款）"
          },
          {
            "项目": "平台",
            "Applio": "Windows、macOS、Linux"
          },
          {
            "项目": "价格",
            "Applio": "免费（接受捐赠）"
          },
          {
            "项目": "作者",
            "Applio": "IAHispano（社区项目）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-applio",
        "title": "Applio 能做什么",
        "content": [
          "**Applio 用声音模型把音频从一种声音转换成另一种。** 网站列出的功能有：带音高和清理设置的语音转换、实时变声、模型训练、声音混合器、语音合成、音频分析器和音频分离。",
          "训练的流程是准备数据集、选择自动或手动训练，然后导出模型。据文档，下载的声音模型可在本地用于转换。",
          "语音合成功能先生成语音，再交给声音模型处理；文档称 Edge TTS 语音需要联网。"
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "安装和运行 Applio 的方式",
        "content": [
          "**可在桌面应用、已编译的 Windows Gradio 包或源码安装中选择一种。** 文档称不需要两种界面都装。",
          "PromptQuorum 没有安装或运行其中任何一种。"
        ],
        "columns": [
          "方式",
          "项目的说法"
        ],
        "rows": [
          {
            "方式": "Applio Desktop",
            "项目的说法": "Windows 10/11 64 位、macOS 12 或更高、Linux AppImage 或 .deb"
          },
          {
            "方式": "Windows 编译版 Gradio",
            "项目的说法": "Hugging Face 上的 zip，自带 Python 环境"
          },
          {
            "方式": "源码版 Gradio",
            "项目的说法": "克隆仓库；提供 Windows、Linux、macOS 安装脚本"
          },
          {
            "方式": "云端选项",
            "项目的说法": "提到 Google Colab 和社区一键运行器"
          },
          {
            "方式": "GPU",
            "项目的说法": "文档提到 NVIDIA CUDA、受支持的 AMD 配置和 Apple MPS"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私、使用条款与限制",
        "content": [
          "**Applio 称自己以本地为先，但 PromptQuorum 未找到隐私政策。** applio.org/privacy 页面返回“未找到”，PromptQuorum 也未检查网络流量。"
        ],
        "items": [
          "安全页面称 Applio 在你的电脑上运行，除非你主动分享，音频和模型不会离开设备，无需账号，也无遥测。",
          "据文档，安装、下载和 Edge TTS 需要联网，音频分离在首次使用时可能下载软件包和模型。",
          "使用条款要求你拥有音频的权利或已获许可，并禁止诽谤或伤害他人的内容、未经授权的传播和欺骗性做法。",
          "使用条款声明 Applio 及其贡献者对滥用不承担责任；与声音肖像和同意有关的法律义务因国家而异，本文不涉及。",
          "引擎 README 称开发将主要集中在安全补丁、依赖更新和偶尔的改进。没有提供公司或地址信息，因此不显示总部所在国家。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Applio 与其他工具对比",
        "content": [
          "目录中还有下面这些本地语音工具。"
        ],
        "columns": [
          "工具",
          "适合选它的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "Applio",
            "适合选它的情况": "想用训练好的声音模型转换音频，并训练自己的模型",
            "价格": "免费；MIT"
          },
          {
            "工具": "[Voicebox](/zh/power-local-llm/voicebox-review)",
            "适合选它的情况": "想要带多种语音引擎和听写的语音工作室",
            "价格": "免费；MIT"
          },
          {
            "工具": "[XTTS-v2](/zh/power-local-llm/xtts-v2-review)",
            "适合选它的情况": "想要能用一小段样本克隆声音的语音合成模型",
            "价格": "免费；CPML 许可"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Applio 免费吗？",
            "a": "免费。网站称其免费且开源，代码采用 MIT 许可证，项目接受捐赠。官方版本还要求遵守其使用条款。"
          },
          {
            "q": "Applio 需要联网吗？",
            "a": "安装、下载和 Edge TTS 语音需要联网。据文档，下载后的模型之后可在本地用于转换；PromptQuorum 未测试离线使用。"
          },
          {
            "q": "可以用于商业用途吗？",
            "a": "README 称，只要取得相应的权利和许可，并遵守 MIT 许可证和使用条款，就允许商业使用，并建议先联系项目的支持邮箱。"
          },
          {
            "q": "Applio 还在开发吗？",
            "a": "是，但节奏放缓：README 称不再频繁更新，仓库最近的提交是 2026 年 12 月 19 日。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Applio 适合想在自己电脑上转换、翻唱或训练声音的用户，它免费，同时提供桌面应用和浏览器界面，前提是接受其使用条款。",
          "需要保留的地方：安装需要联网，且最好有合适的 GPU；没有隐私政策；macOS 版未经公证；项目自己说明更新节奏已放缓；也未做实机测试。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[项目网站](https://applio.org) — 功能与下载。",
          "[下载页面](https://applio.org/download) — 平台和安装包。",
          "[安全页面](https://applio.org/security) — 关于本地优先的说明。",
          "[安装文档](https://docs.applio.org/getting-started/installation) — 安装、硬件和网络说明。",
          "[引擎的 GitHub 仓库](https://github.com/IAHispano/Applio) — README、许可证和发行版。",
          "[使用条款](https://github.com/IAHispano/Applio/blob/main/TERMS_OF_USE.md) — 允许和禁止的用途。",
          "[Desktop 发行版](https://github.com/IAHispano/Applio-App/releases) — 1.1.1 版和发行说明。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地 LLM 语音与音频工具对比](/zh/power-local-llm/local-llm-voice-audio-compared) — 语音工具并排比较。",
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
    "heroImage": "/images/applio-review-hero-pt.webp",
    "title": "Análise do Applio: conversão de voz gratuita e de código aberto para a sua própria máquina",
    "seoTitle": "Análise do Applio: conversão de voz grátis MIT, local",
    "intro": "O Applio é uma suíte gratuita e de código aberto de conversão de voz: converte áudio para outra voz, muda sua voz em tempo real e treina modelos de voz próprios. Vem como app de desktop e como app Python com interface no navegador, para Windows, macOS e Linux. Esta análise cobre instalação, recursos, privacidade, termos de uso e limites.",
    "metaDescription": "O Applio é uma suíte gratuita de conversão de voz com licença MIT para Windows, macOS e Linux: conversão de áudio, troca de voz em tempo real e treino de modelos na sua máquina. Instalação, privacidade e termos verificados.",
    "twitterDescription": "Análise do Applio: conversão de voz gratuita e de código aberto com app de desktop e interface Gradio, troca de voz em tempo real e treino de modelos. Fontes verificadas, sem testes práticos.",
    "audience": "Pessoas que convertem ou fazem covers de áudio com modelos de voz, treinam a própria voz a partir de um conjunto de dados ou buscam uma alternativa local aos modificadores de voz online, e precisam conhecer as etapas de instalação e as regras de uso.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "applio review",
    "targetKeywords": [
      "análise applio",
      "applio conversão de voz",
      "baixar applio desktop",
      "modificador de voz local código aberto",
      "applio treinar modelo de voz"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Applio é uma suíte gratuita e de código aberto (MIT) de conversão de voz que converte áudio para outra voz, muda sua voz em tempo real e treina modelos de voz próprios no seu computador.** Vem como Applio Desktop para Windows, macOS e Linux e como app Python com interface de navegador Gradio. O projeto se descreve como local, sem conta e sem telemetria, mas a instalação, os downloads e as vozes do Edge TTS precisam de internet. Esta análise se baseia no site, na documentação e nos repositórios, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Applio roda localmente?",
        "answer": "Segundo o projeto, sim: a conversão e o treino rodam na sua própria máquina, sem conta, sem telemetria e sem dependência de nuvem nas funções principais. A instalação inicial, os downloads de modelos e as vozes de texto para fala do Edge TTS precisam de internet.",
        "bullets": [
          "Licença MIT, grátis; instaladores de desktop para Windows, macOS e Linux.",
          "Recursos: conversão de voz, troca de voz em tempo real, treino de modelos, mistura de vozes, texto para fala e separação de áudio.",
          "Últimas versões lidas: Desktop 1.1.1 (9 de dezembro de 2026) e motor 3.7.2 (19 de novembro de 2026)."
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
        "label": "Obter o Applio",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-applio"
      },
      {
        "label": "Formas de usar",
        "anchor": "ai-and-limits"
      },
      {
        "label": "Privacidade e regras",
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
            "text": "O Applio é uma suíte gratuita e de código aberto de conversão de voz que converte áudio para outra voz, muda sua voz em tempo real e treina modelos de voz próprios na sua máquina."
          },
          {
            "type": "plain-terms",
            "text": "Você carrega um modelo de voz, adiciona uma gravação e o Applio devolve as mesmas palavras na voz do modelo. Também dá para treinar um modelo com suas gravações ou mudar a voz ao vivo."
          }
        ],
        "items": [
          "Licença: MIT para o motor e o app de desktop; a versão oficial também pede que você siga seus termos de uso.",
          "Duas interfaces compartilham um motor: Applio Desktop (versão 1.1.1) e um app Python com interface de navegador Gradio (versão 3.7.2 do motor).",
          "A página de segurança diz que não há conta, telemetria nem dependência de nuvem nas funções principais; instalação, downloads e vozes do Edge TTS precisam de internet.",
          "O README do motor diz que o Applio deixará de receber atualizações frequentes, apenas correções de segurança, atualizações de dependências e recursos ocasionais.",
          "Os termos de uso proíbem usos prejudiciais, enganosos e não autorizados e pedem que você tenha os direitos do áudio processado ou permissão."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o Applio",
        "content": [
          "**Baixe o Applio Desktop para Windows, macOS ou Linux em applio.org ou execute o app Python a partir do GitHub.** A página de download lista um instalador .exe para Windows, imagens de disco e zips portáteis do macOS para Apple Silicon e Intel, e um AppImage e um pacote .deb para Linux."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[applio.org](https://applio.org)"
          },
          {
            "Item": "Download para desktop",
            "Link": "[Download para desktop](https://applio.org/download)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação](https://docs.applio.org)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Código-fonte](https://github.com/IAHispano/Applio)"
          },
          {
            "Item": "Versões",
            "Link": "[Versões](https://github.com/IAHispano/Applio-App/releases)"
          }
        ],
        "note": "A página de download diz que a versão para macOS ainda não é notarizada pela Apple e mostra um comando de Terminal para remover o sinalizador de quarentena caso o macOS a declare danificada. A instalação inicial prepara o ambiente Python e precisa de internet."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Applio"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Applio": "Desktop 1.1.1; motor 3.7.2"
          },
          {
            "Atributo": "Publicada em",
            "Applio": "Desktop 1.1.1 em 9 de dezembro de 2026"
          },
          {
            "Atributo": "Última atualização",
            "Applio": "Último commit do motor em 19 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Applio": "MIT (mais os termos de uso oficiais)"
          },
          {
            "Atributo": "Plataforma",
            "Applio": "Windows, macOS, Linux"
          },
          {
            "Atributo": "Preço",
            "Applio": "Grátis (aceita doações)"
          },
          {
            "Atributo": "Autor",
            "Applio": "IAHispano (projeto comunitário)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-applio",
        "title": "O que o Applio faz",
        "content": [
          "**O Applio converte áudio de uma voz para outra usando modelos de voz.** O site lista conversão de voz com ajustes de tom e limpeza, troca de voz em tempo real, treino de modelos, um misturador de vozes, texto para fala, um analisador de áudio e separação de áudio.",
          "Treinar significa preparar um conjunto de dados, escolher treino automático ou manual e exportar um modelo. Segundo a documentação, modelos de voz baixados podem ser usados para conversão local.",
          "O recurso de texto para fala gera fala e depois a passa por um modelo de voz; a documentação diz que as vozes do Edge TTS precisam de internet."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "Formas de instalar e executar o Applio",
        "content": [
          "**Escolha um caminho: o app de desktop, o pacote Gradio compilado para Windows ou a instalação a partir do código-fonte.** A documentação diz que você não precisa das duas interfaces.",
          "A PromptQuorum não instalou nem executou nenhum deles."
        ],
        "columns": [
          "Caminho",
          "O que o projeto diz"
        ],
        "rows": [
          {
            "Caminho": "Applio Desktop",
            "O que o projeto diz": "Windows 10/11 de 64 bits, macOS 12 ou mais recente, Linux AppImage ou .deb"
          },
          {
            "Caminho": "Gradio compilado para Windows",
            "O que o projeto diz": "Zip no Hugging Face com ambiente Python próprio"
          },
          {
            "Caminho": "Gradio a partir do código-fonte",
            "O que o projeto diz": "Clonar o repositório; script de instalação para Windows, Linux e macOS"
          },
          {
            "Caminho": "Opções na nuvem",
            "O que o projeto diz": "Google Colab e executores comunitários de um clique são citados"
          },
          {
            "Caminho": "GPU",
            "O que o projeto diz": "A documentação cita NVIDIA CUDA, configurações AMD compatíveis e Apple MPS"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade, termos de uso e limites",
        "content": [
          "**O Applio se descreve como local, mas a PromptQuorum não encontrou política de privacidade.** A página applio.org/privacy retorna «não encontrado», e a PromptQuorum não inspecionou o tráfego de rede."
        ],
        "items": [
          "A página de segurança diz que o Applio roda na sua máquina e que áudio e modelos não saem dela, a menos que você os compartilhe, sem conta e sem telemetria.",
          "A documentação diz que instalação, downloads e Edge TTS precisam de internet, e que a separação de áudio pode baixar pacotes e modelos no primeiro uso.",
          "Os termos de uso pedem que você tenha o áudio ou permissão, e proíbem conteúdo que difame ou prejudique outras pessoas, distribuição não autorizada e práticas enganosas.",
          "Os termos de uso excluem a responsabilidade do Applio e de seus colaboradores por mau uso; as obrigações legais sobre semelhança de voz e consentimento dependem do seu país e não são tratadas aqui.",
          "O README do motor diz que o desenvolvimento se concentrará principalmente em correções de segurança, atualizações de dependências e melhorias ocasionais. Não há empresa nem endereço, então nenhum país de sede é exibido."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Applio x alternativas",
        "content": [
          "Estas ferramentas de voz locais também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Applio",
            "Escolha quando": "Você quer converter áudio com modelos de voz treinados e treinar os seus",
            "Preço": "Grátis; MIT"
          },
          {
            "Ferramenta": "[Voicebox](/pt/power-local-llm/voicebox-review)",
            "Escolha quando": "Você quer um estúdio de voz com vários motores de fala e ditado",
            "Preço": "Grátis; MIT"
          },
          {
            "Ferramenta": "[XTTS-v2](/pt/power-local-llm/xtts-v2-review)",
            "Escolha quando": "Você quer um modelo de texto para fala que clone uma voz a partir de uma amostra curta",
            "Preço": "Grátis; licença CPML"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Applio é gratuito?",
            "a": "Sim. O site o descreve como gratuito e de código aberto, o código tem licença MIT e o projeto aceita doações. A versão oficial também pede que você siga seus termos de uso."
          },
          {
            "q": "O Applio precisa de internet?",
            "a": "Instalação, downloads e vozes do Edge TTS precisam. Segundo a documentação, modelos baixados podem depois ser usados para conversão local; a PromptQuorum não testou o uso offline."
          },
          {
            "q": "Posso usar o Applio em trabalho comercial?",
            "a": "O README diz que o uso comercial é permitido se você obtiver os direitos e permissões adequados e seguir a licença MIT e os termos de uso, e recomenda contatar antes o endereço de suporte do projeto."
          },
          {
            "q": "O Applio ainda é desenvolvido?",
            "a": "Sim, em ritmo menor: o README diz que não receberá mais atualizações frequentes, e o repositório mostrava commits até 19 de dezembro de 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Applio serve a quem quer converter, fazer covers ou treinar vozes na própria máquina com uma ferramenta gratuita que oferece app de desktop e interface de navegador, e aceita os termos de uso.",
          "As ressalvas: a instalação precisa de internet e convém ter uma GPU adequada, não há política de privacidade, a versão para macOS não é notarizada, o ritmo de atualizações diminuiu segundo o próprio projeto e não foi testado na prática."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do projeto](https://applio.org) — recursos e download.",
          "[Página de download](https://applio.org/download) — plataformas e instaladores.",
          "[Página de segurança](https://applio.org/security) — declaração sobre o uso local.",
          "[Documentação de instalação](https://docs.applio.org/getting-started/installation) — instalação, hardware e rede.",
          "[Repositório do motor no GitHub](https://github.com/IAHispano/Applio) — README, licença e versões.",
          "[Termos de uso](https://github.com/IAHispano/Applio/blob/main/TERMS_OF_USE.md) — usos permitidos e proibidos.",
          "[Versões do Desktop](https://github.com/IAHispano/Applio-App/releases) — versão 1.1.1 e notas de versão."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Voz e áudio com IA local: comparativo](/pt/power-local-llm/local-llm-voice-audio-compared) — ferramentas de voz lado a lado.",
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
    "heroImage": "/images/applio-review-hero-ar.webp",
    "title": "مراجعة Applio: حزمة تحويل صوت مجانية ومفتوحة المصدر لجهازك الخاص",
    "seoTitle": "مراجعة Applio: تحويل صوت مجاني MIT يعمل محليًا",
    "intro": "Applio حزمة تحويل صوت مجانية ومفتوحة المصدر: تحوّل الصوت إلى صوت آخر وتغيّر صوتك لحظيًا وتدرّب نماذج صوت مخصصة. تأتي تطبيقَ سطح مكتب وتطبيق Python بواجهة في المتصفح لأنظمة Windows وmacOS وLinux. تغطي المراجعة الإعداد والميزات والخصوصية وشروط الاستخدام والحدود.",
    "metaDescription": "Applio حزمة تحويل صوت مجانية برخصة MIT لأنظمة Windows وmacOS وLinux: تحويل الصوت وتغيير الصوت لحظيًا وتدريب النماذج على جهازك. راجعنا الإعداد والخصوصية وشروط الاستخدام.",
    "twitterDescription": "مراجعة Applio: تحويل صوت مجاني ومفتوح المصدر بتطبيق سطح مكتب وواجهة Gradio وتغيير صوت لحظي وتدريب نماذج. المصادر مراجعة ولم يُجرَّب عمليًا.",
    "audience": "من يحوّلون الصوت أو يعيدون أداءه بنماذج صوتية، أو يدرّبون صوتهم من مجموعة بيانات، أو يبحثون عن بديل محلي لمغيّرات الصوت عبر الإنترنت، ويحتاجون إلى معرفة خطوات الإعداد وقواعد الاستخدام.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "applio review",
    "targetKeywords": [
      "مراجعة applio",
      "applio تحويل الصوت",
      "تنزيل applio desktop",
      "مغيّر صوت محلي مفتوح المصدر",
      "applio تدريب نموذج صوت"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Applio حزمة تحويل صوت مجانية ومفتوحة المصدر (MIT) تحوّل الصوت إلى صوت آخر وتغيّر صوتك لحظيًا وتدرّب نماذج صوت مخصصة على حاسوبك.** تأتي بصيغة Applio Desktop لأنظمة Windows وmacOS وLinux وتطبيق Python بواجهة Gradio في المتصفح. يصف المشروع نفسه بأنه محلي أولًا بلا حساب وبلا قياس عن بُعد، لكن الإعداد والتنزيلات وأصوات Edge TTS تحتاج إلى الإنترنت. تستند المراجعة إلى الموقع والوثائق والمستودعات، لا إلى تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Applio محليًا؟",
        "answer": "نعم بحسب المشروع: يجري التحويل والتدريب على جهازك، بلا حساب وبلا قياس عن بُعد وبلا اعتماد على السحابة في الوظائف الأساسية. أما الإعداد الأول وتنزيل النماذج وأصوات تحويل النص إلى كلام من Edge TTS فتحتاج إلى الإنترنت.",
        "bullets": [
          "رخصة MIT ومجاني؛ مثبّتات سطح المكتب لـ Windows وmacOS وLinux.",
          "الميزات: تحويل الصوت وتغيير الصوت لحظيًا وتدريب النماذج ومزج الأصوات وتحويل النص إلى كلام وفصل الصوت.",
          "آخر إصدارين قُرئا: Desktop 1.1.1 (9 ديسمبر 2026) والمحرك 3.7.2 (19 نوفمبر 2026)."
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
        "label": "الحصول على Applio",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-applio"
      },
      {
        "label": "طرق التشغيل",
        "anchor": "ai-and-limits"
      },
      {
        "label": "الخصوصية والقواعد",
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
            "text": "Applio حزمة تحويل صوت مجانية ومفتوحة المصدر تحوّل الصوت إلى صوت آخر وتغيّر صوتك لحظيًا وتدرّب نماذج صوت مخصصة على جهازك."
          },
          {
            "type": "plain-terms",
            "text": "تحمّل نموذج صوت وتضيف تسجيلًا فيعيد Applio الكلمات نفسها بصوت النموذج. ويمكنك أيضًا تدريب نموذج من تسجيلاتك أو تغيير صوتك مباشرةً."
          }
        ],
        "items": [
          "الرخصة: MIT للمحرك وتطبيق سطح المكتب؛ وتطلب النسخة الرسمية أيضًا الالتزام بشروط استخدامها.",
          "واجهتان تتشاركان محركًا واحدًا: Applio Desktop (الإصدار 1.1.1) وتطبيق Python بواجهة متصفح Gradio (إصدار المحرك 3.7.2).",
          "تقول صفحة الأمان إنه لا حساب ولا قياس عن بُعد ولا اعتماد على السحابة في الوظائف الأساسية؛ والإعداد والتنزيلات وأصوات Edge TTS تحتاج إلى الإنترنت.",
          "يذكر README الخاص بالمحرك أن Applio لن يتلقى تحديثات متكررة بعد الآن، بل تصحيحات أمنية وتحديثات للتبعيات وميزات عرضية.",
          "تحظر شروط الاستخدام الاستخدامات الضارة والمضللة وغير المصرّح بها، وتطلب أن تملك حقوق الصوت الذي تعالجه أو تحصل على إذن."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Applio",
        "content": [
          "**نزّل Applio Desktop لأنظمة Windows أو macOS أو Linux من applio.org، أو شغّل تطبيق Python من GitHub.** تعرض صفحة التنزيل مثبّت Windows بصيغة .exe وصور أقراص وملفات zip محمولة لـ macOS لمعالجات Apple Silicon وIntel، وحزمة AppImage وحزمة .deb لـ Linux."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[applio.org](https://applio.org)"
          },
          {
            "البند": "تنزيل سطح المكتب",
            "الرابط": "[تنزيل سطح المكتب](https://applio.org/download)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[التوثيق](https://docs.applio.org)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[الشيفرة المصدرية](https://github.com/IAHispano/Applio)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[الإصدارات](https://github.com/IAHispano/Applio-App/releases)"
          }
        ],
        "note": "تذكر صفحة التنزيل أن نسخة macOS لم تحصل بعد على توثيق Apple (notarization) وتعرض أمر Terminal لإزالة علامة الحجر إذا أبلغ macOS أنها تالفة. ويثبّت الإعداد الأول بيئة Python ويحتاج إلى الإنترنت."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Applio"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Applio": "Desktop 1.1.1؛ المحرك 3.7.2"
          },
          {
            "البند": "تاريخ النشر",
            "Applio": "Desktop 1.1.1 في 9 ديسمبر 2026"
          },
          {
            "البند": "آخر تحديث",
            "Applio": "آخر commit للمحرك في 19 ديسمبر 2026"
          },
          {
            "البند": "الترخيص",
            "Applio": "MIT (مع شروط الاستخدام الرسمية)"
          },
          {
            "البند": "المنصة",
            "Applio": "Windows وmacOS وLinux"
          },
          {
            "البند": "السعر",
            "Applio": "مجاني (التبرعات مقبولة)"
          },
          {
            "البند": "المطوّر",
            "Applio": "IAHispano (مشروع مجتمعي)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-applio",
        "title": "ما الذي يفعله Applio",
        "content": [
          "**يحوّل Applio الصوت من صوت إلى آخر باستخدام نماذج صوتية.** يعرض الموقع تحويل الصوت مع إعدادات النغمة والتنظيف، وتغيير الصوت لحظيًا، وتدريب النماذج، وخالط أصوات، وتحويل النص إلى كلام، ومحلل صوت، وفصل الصوت.",
          "يعني التدريب تجهيز مجموعة بيانات واختيار تدريب تلقائي أو يدوي وتصدير نموذج. وبحسب الوثائق يمكن استخدام النماذج الصوتية المنزّلة للتحويل محليًا.",
          "تولّد ميزة تحويل النص إلى كلام الكلام ثم تمرّره عبر نموذج صوتي؛ وتذكر الوثائق أن أصوات Edge TTS تحتاج إلى الإنترنت."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "طرق تثبيت Applio وتشغيله",
        "content": [
          "**اختر مسارًا واحدًا: تطبيق سطح المكتب أو حزمة Gradio المجمّعة لـ Windows أو التثبيت من المصدر.** تقول الوثائق إنك لا تحتاج إلى الواجهتين معًا.",
          "لم تثبّت PromptQuorum أيًّا منها ولم تشغّله."
        ],
        "columns": [
          "المسار",
          "ما يقوله المشروع"
        ],
        "rows": [
          {
            "المسار": "Applio Desktop",
            "ما يقوله المشروع": "Windows 10/11 بنظام 64 بت، وmacOS 12 أو أحدث، وLinux بصيغة AppImage أو .deb"
          },
          {
            "المسار": "Gradio مجمّع لـ Windows",
            "ما يقوله المشروع": "ملف zip على Hugging Face ببيئة Python خاصة"
          },
          {
            "المسار": "Gradio من المصدر",
            "ما يقوله المشروع": "استنسخ المستودع؛ سكربت تثبيت لـ Windows وLinux وmacOS"
          },
          {
            "المسار": "خيارات سحابية",
            "ما يقوله المشروع": "يُذكر Google Colab ومشغّلات مجتمعية بنقرة واحدة"
          },
          {
            "المسار": "GPU",
            "ما يقوله المشروع": "تذكر الوثائق NVIDIA CUDA وإعدادات AMD المدعومة وApple MPS"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية وشروط الاستخدام والحدود",
        "content": [
          "**يصف Applio نفسه بأنه محلي أولًا، لكن PromptQuorum لم تجد سياسة خصوصية.** صفحة applio.org/privacy تعيد «غير موجود»، ولم تفحص PromptQuorum حركة الشبكة."
        ],
        "items": [
          "تقول صفحة الأمان إن Applio يعمل على جهازك وإن الصوت والنماذج لا تغادره ما لم تشاركها، بلا حساب وبلا قياس عن بُعد.",
          "تذكر الوثائق أن الإعداد والتنزيلات وEdge TTS تحتاج إلى الإنترنت، وأن فصل الصوت قد ينزّل حزمًا ونماذج عند أول استخدام.",
          "تطلب شروط الاستخدام أن تملك الصوت أو تحصل على إذن، وتحظر المحتوى الذي يشهّر بالآخرين أو يضرّهم، والتوزيع غير المصرّح به، والممارسات المضللة.",
          "تنفي شروط الاستخدام مسؤولية Applio ومساهميه عن إساءة الاستخدام؛ أما الالتزامات القانونية المتعلقة بتشابه الصوت والموافقة فتختلف بحسب بلدك ولا تتناولها هذه المراجعة.",
          "يذكر README الخاص بالمحرك أن التطوير سيركّز أساسًا على التصحيحات الأمنية وتحديثات التبعيات وتحسينات عرضية. ولا يُذكر اسم شركة ولا عنوان، لذلك لا يُعرض بلد المقر."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Applio مقابل البدائل",
        "content": [
          "توجد في الدليل أيضًا أدوات الصوت المحلية التالية."
        ],
        "columns": [
          "الأداة",
          "اختَرها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Applio",
            "اختَرها عندما": "تريد تحويل الصوت بنماذج صوتية مدرَّبة وتدريب نماذجك",
            "السعر": "مجاني؛ MIT"
          },
          {
            "الأداة": "[Voicebox](/ar/power-local-llm/voicebox-review)",
            "اختَرها عندما": "تريد استوديو صوت بعدة محركات كلام وإملاء",
            "السعر": "مجاني؛ MIT"
          },
          {
            "الأداة": "[XTTS-v2](/ar/power-local-llm/xtts-v2-review)",
            "اختَرها عندما": "تريد نموذج تحويل نص إلى كلام يستنسخ صوتًا من عيّنة قصيرة",
            "السعر": "مجاني؛ رخصة CPML"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Applio مجاني؟",
            "a": "نعم. يصفه الموقع بأنه مجاني ومفتوح المصدر، والشيفرة برخصة MIT، ويقبل المشروع التبرعات. وتطلب النسخة الرسمية أيضًا الالتزام بشروط استخدامها."
          },
          {
            "q": "هل يحتاج Applio إلى اتصال بالإنترنت؟",
            "a": "يحتاج إليه الإعداد والتنزيلات وأصوات Edge TTS. وبحسب الوثائق يمكن بعد ذلك استخدام النماذج المنزّلة للتحويل محليًا؛ ولم تجرّب PromptQuorum الاستخدام دون اتصال."
          },
          {
            "q": "هل يمكن استخدام Applio تجاريًا؟",
            "a": "يذكر README أن الاستخدام التجاري مسموح إذا حصلت على الحقوق والأذونات المناسبة والتزمت برخصة MIT وشروط الاستخدام، وينصح بالتواصل أولًا مع عنوان دعم المشروع."
          },
          {
            "q": "هل لا يزال Applio قيد التطوير؟",
            "a": "نعم، لكن بوتيرة أقل: يذكر README أنه لن يتلقى تحديثات متكررة، وأظهر المستودع commits حتى 19 ديسمبر 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Applio من يريدون تحويل الأصوات أو إعادة أدائها أو تدريبها على جهازهم بأداة مجانية بتطبيق سطح مكتب وواجهة متصفح، ويقبلون شروط الاستخدام.",
          "التحفظات: يحتاج الإعداد إلى الإنترنت ويُستحسن وجود GPU مناسبة، ولا توجد سياسة خصوصية، ونسخة macOS غير موثّقة، وقد تباطأ وتيرة التحديثات بحسب المشروع نفسه، ولم يُجرَّب عمليًا."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع المشروع](https://applio.org) — الميزات والتنزيل.",
          "[صفحة التنزيل](https://applio.org/download) — المنصات والمثبّتات.",
          "[صفحة الأمان](https://applio.org/security) — بيان العمل المحلي.",
          "[وثائق التثبيت](https://docs.applio.org/getting-started/installation) — الإعداد والعتاد والشبكة.",
          "[مستودع المحرك على GitHub](https://github.com/IAHispano/Applio) — README والرخصة والإصدارات.",
          "[شروط الاستخدام](https://github.com/IAHispano/Applio/blob/main/TERMS_OF_USE.md) — الاستخدامات المسموحة والمحظورة.",
          "[إصدارات Desktop](https://github.com/IAHispano/Applio-App/releases) — الإصدار 1.1.1 وملاحظات الإصدار."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مقارنة أدوات الصوت بنماذج محلية](/ar/power-local-llm/local-llm-voice-audio-compared) — أدوات الصوت جنبًا إلى جنب.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلية](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلية."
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
    "heroImage": "/images/applio-review-hero-ko.webp",
    "title": "Applio 리뷰: 내 컴퓨터에서 쓰는 무료 오픈소스 음성 변환 스위트",
    "seoTitle": "Applio 리뷰: 무료 MIT 음성 변환, 로컬 실행",
    "intro": "Applio는 오디오를 다른 목소리로 바꾸고, 실시간으로 목소리를 변조하며, 맞춤 음성 모델을 학습하는 무료 오픈소스 음성 변환 스위트입니다. Windows, macOS, Linux용 데스크톱 앱과 브라우저 화면을 가진 Python 앱으로 제공됩니다. 이 리뷰는 설치, 기능, 개인정보, 이용 약관, 한계를 다룹니다.",
    "metaDescription": "Applio는 Windows·macOS·Linux용 무료 MIT 라이선스 음성 변환 스위트로, 오디오 변환, 실시간 음성 변조, 모델 학습을 내 컴퓨터에서 실행합니다. 설치, 개인정보, 이용 약관을 확인했습니다.",
    "twitterDescription": "Applio 리뷰: 데스크톱 앱과 Gradio 화면을 갖춘 무료 오픈소스 음성 변환, 실시간 음성 변조와 모델 학습 지원. 출처 확인, 직접 테스트하지 않았습니다.",
    "audience": "음성 모델로 오디오를 변환하거나 커버하는 사람, 데이터셋으로 자기 목소리를 학습하려는 사람, 온라인 음성 변조기의 로컬 대안을 찾는 사람으로, 설치 절차와 이용 규칙을 알고 싶은 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "applio review",
    "targetKeywords": [
      "applio 리뷰",
      "applio 음성 변환",
      "applio 데스크톱 다운로드",
      "로컬 음성 변조기 오픈소스",
      "applio 음성 모델 학습"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Applio는 오디오를 다른 목소리로 바꾸고, 실시간으로 목소리를 변조하며, 내 컴퓨터에서 맞춤 음성 모델을 학습하는 무료 오픈소스(MIT) 음성 변환 스위트입니다.** Windows, macOS, Linux용 Applio Desktop과 Gradio 브라우저 화면을 가진 Python 앱으로 제공됩니다. 프로젝트는 계정과 텔레메트리 없이 로컬을 우선한다고 설명하지만, 설치와 다운로드, Edge TTS 음성에는 인터넷이 필요합니다. 이 리뷰는 웹사이트, 문서, 저장소를 근거로 했으며 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Applio는 로컬에서 실행됩니까?",
        "answer": "프로젝트에 따르면 그렇습니다. 변환과 학습은 내 컴퓨터에서 실행되며, 핵심 기능에는 계정, 텔레메트리, 클라우드 의존이 없습니다. 첫 설정, 모델 다운로드, Edge TTS의 음성 합성에는 인터넷이 필요합니다.",
        "bullets": [
          "MIT 라이선스, 무료. Windows, macOS, Linux용 데스크톱 설치 파일 제공.",
          "기능: 음성 변환, 실시간 음성 변조, 모델 학습, 목소리 블렌딩, 음성 합성, 오디오 분리.",
          "확인한 최신 릴리스: Desktop 1.1.1(2026년 12월 9일)과 엔진 3.7.2(2026년 11월 19일)."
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
        "label": "Applio 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "하는 일",
        "anchor": "what-is-applio"
      },
      {
        "label": "사용 방법",
        "anchor": "ai-and-limits"
      },
      {
        "label": "개인정보와 규칙",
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
            "text": "Applio는 오디오를 다른 목소리로 바꾸고, 실시간으로 목소리를 변조하며, 내 컴퓨터에서 맞춤 음성 모델을 학습하는 무료 오픈소스 음성 변환 스위트입니다."
          },
          {
            "type": "plain-terms",
            "text": "음성 모델을 불러오고 녹음을 추가하면 Applio가 같은 내용을 모델의 목소리로 돌려줍니다. 내 녹음으로 모델을 학습하거나 목소리를 실시간으로 바꿀 수도 있습니다."
          }
        ],
        "items": [
          "라이선스는 엔진과 데스크톱 앱이 MIT입니다. 공식 버전은 이용 약관 준수도 요구합니다.",
          "두 화면이 하나의 엔진을 공유합니다: Applio Desktop(버전 1.1.1)과 Gradio 브라우저 화면의 Python 앱(엔진 릴리스 3.7.2).",
          "보안 페이지는 핵심 기능에 계정, 텔레메트리, 클라우드 의존이 없다고 밝히며, 설치, 다운로드, Edge TTS 음성에는 인터넷이 필요합니다.",
          "엔진 README는 Applio가 더 이상 자주 업데이트되지 않고 보안 패치, 의존성 업데이트, 가끔의 기능 개선 위주가 된다고 밝힙니다.",
          "이용 약관은 유해하거나 기만적이거나 허가받지 않은 사용을 금지하며, 처리하는 오디오에 대한 권리를 갖거나 허락을 받을 것을 요구합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Applio 받기",
        "content": [
          "**Applio Desktop은 applio.org에서 Windows, macOS, Linux용으로 내려받거나, Python 앱을 GitHub에서 실행할 수 있습니다.** 다운로드 페이지에는 Windows 설치 .exe, Apple Silicon과 Intel용 macOS 디스크 이미지 및 휴대용 zip, Linux AppImage와 .deb 패키지가 있습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[applio.org](https://applio.org)"
          },
          {
            "항목": "데스크톱 다운로드",
            "링크": "[데스크톱 다운로드](https://applio.org/download)"
          },
          {
            "항목": "문서",
            "링크": "[문서](https://docs.applio.org)"
          },
          {
            "항목": "소스 코드",
            "링크": "[소스 코드](https://github.com/IAHispano/Applio)"
          },
          {
            "항목": "릴리스",
            "링크": "[릴리스](https://github.com/IAHispano/Applio-App/releases)"
          }
        ],
        "note": "다운로드 페이지에 따르면 macOS 빌드는 아직 Apple 공증을 받지 않았으며, macOS가 손상되었다고 표시할 때 격리 플래그를 제거하는 터미널 명령이 안내되어 있습니다. 첫 설정에서 Python 환경을 설치하며 인터넷이 필요합니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Applio"
        ],
        "rows": [
          {
            "항목": "버전",
            "Applio": "Desktop 1.1.1, 엔진 3.7.2"
          },
          {
            "항목": "공개일",
            "Applio": "Desktop 1.1.1: 2026년 12월 9일"
          },
          {
            "항목": "최근 업데이트",
            "Applio": "엔진 마지막 커밋 2026년 12월 19일"
          },
          {
            "항목": "라이선스",
            "Applio": "MIT(공식 이용 약관 병행)"
          },
          {
            "항목": "플랫폼",
            "Applio": "Windows, macOS, Linux"
          },
          {
            "항목": "가격",
            "Applio": "무료(후원 가능)"
          },
          {
            "항목": "개발자",
            "Applio": "IAHispano(커뮤니티 프로젝트)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-applio",
        "title": "Applio가 하는 일",
        "content": [
          "**Applio는 음성 모델을 사용해 오디오를 한 목소리에서 다른 목소리로 바꿉니다.** 웹사이트에는 음높이와 정리 설정이 있는 음성 변환, 실시간 음성 변조, 모델 학습, 보이스 블렌더, 음성 합성, 오디오 분석기, 오디오 분리가 나열되어 있습니다.",
          "학습은 데이터셋을 준비하고, 자동 또는 수동 학습을 고른 뒤, 모델을 내보내는 과정입니다. 문서에 따르면 내려받은 음성 모델은 로컬 변환에 사용할 수 있습니다.",
          "음성 합성 기능은 음성을 만든 뒤 음성 모델에 통과시키며, 문서에 따르면 Edge TTS 음성에는 인터넷이 필요합니다."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "Applio 설치와 실행 방법",
        "content": [
          "**데스크톱 앱, 컴파일된 Windows용 Gradio 패키지, 소스 설치 중 한 가지 경로를 고릅니다.** 문서에 따르면 두 화면을 모두 설치할 필요는 없습니다.",
          "PromptQuorum은 어느 것도 설치하거나 실행하지 않았습니다."
        ],
        "columns": [
          "경로",
          "프로젝트의 설명"
        ],
        "rows": [
          {
            "경로": "Applio Desktop",
            "프로젝트의 설명": "Windows 10/11 64비트, macOS 12 이상, Linux AppImage 또는 .deb"
          },
          {
            "경로": "Windows용 컴파일 Gradio",
            "프로젝트의 설명": "Hugging Face의 zip, 자체 Python 환경 포함"
          },
          {
            "경로": "소스에서 설치하는 Gradio",
            "프로젝트의 설명": "저장소를 복제, Windows·Linux·macOS용 설치 스크립트 제공"
          },
          {
            "경로": "클라우드 옵션",
            "프로젝트의 설명": "Google Colab과 커뮤니티 원클릭 실행기가 소개됨"
          },
          {
            "경로": "GPU",
            "프로젝트의 설명": "문서는 NVIDIA CUDA, 지원되는 AMD 구성, Apple MPS를 언급"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보, 이용 약관, 한계",
        "content": [
          "**Applio는 로컬 우선이라고 설명하지만, PromptQuorum은 개인정보 처리방침을 찾지 못했습니다.** applio.org/privacy 페이지는 “찾을 수 없음”으로 응답하며, PromptQuorum은 네트워크 트래픽을 확인하지 않았습니다."
        ],
        "items": [
          "보안 페이지에 따르면 Applio는 내 컴퓨터에서 실행되며, 직접 공유하지 않는 한 오디오와 모델은 기기를 떠나지 않습니다. 계정도 텔레메트리도 없습니다.",
          "문서에 따르면 설정, 다운로드, Edge TTS에는 인터넷이 필요하며, 오디오 분리는 처음 사용할 때 패키지와 모델을 내려받을 수 있습니다.",
          "이용 약관은 오디오에 대한 권리를 갖거나 허락을 받을 것을 요구하며, 타인을 비방하거나 해치는 콘텐츠, 허가받지 않은 배포, 기만적 행위를 금지합니다.",
          "이용 약관은 오남용에 대한 Applio와 기여자의 책임을 부인합니다. 목소리 유사성과 동의에 관한 법적 의무는 국가마다 다르며 여기서는 다루지 않습니다.",
          "엔진 README는 개발이 주로 보안 패치, 의존성 업데이트, 가끔의 개선에 집중된다고 밝힙니다. 회사나 주소 정보가 없어 본사 소재 국가는 표시하지 않습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Applio와 대안 비교",
        "content": [
          "디렉터리에는 다음 로컬 음성 도구도 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Applio",
            "이럴 때 선택": "학습된 음성 모델로 오디오를 변환하고 내 모델도 학습하고 싶을 때",
            "가격": "무료, MIT"
          },
          {
            "도구": "[Voicebox](/ko/power-local-llm/voicebox-review)",
            "이럴 때 선택": "여러 음성 엔진과 받아쓰기를 갖춘 음성 스튜디오가 필요할 때",
            "가격": "무료, MIT"
          },
          {
            "도구": "[XTTS-v2](/ko/power-local-llm/xtts-v2-review)",
            "이럴 때 선택": "짧은 샘플로 목소리를 복제하는 음성 합성 모델이 필요할 때",
            "가격": "무료, CPML 라이선스"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Applio는 무료입니까?",
            "a": "네. 웹사이트는 무료 오픈소스라고 설명하며 코드는 MIT 라이선스이고 프로젝트는 후원을 받습니다. 공식 버전은 이용 약관 준수도 요구합니다."
          },
          {
            "q": "인터넷 연결이 필요합니까?",
            "a": "설정, 다운로드, Edge TTS 음성에는 필요합니다. 문서에 따르면 내려받은 모델은 이후 로컬 변환에 사용할 수 있으며, PromptQuorum은 오프라인 사용을 테스트하지 않았습니다."
          },
          {
            "q": "상업적으로 사용할 수 있습니까?",
            "a": "README에 따르면 필요한 권리와 허락을 얻고 MIT 라이선스와 이용 약관을 따르면 상업적 사용이 허용되며, 먼저 프로젝트의 지원 주소로 문의할 것을 권합니다."
          },
          {
            "q": "Applio는 아직 개발됩니까?",
            "a": "네, 다만 속도는 느려졌습니다. README는 더 이상 자주 업데이트하지 않는다고 하며, 저장소에는 2026년 12월 19일까지의 커밋이 있었습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Applio는 데스크톱 앱과 브라우저 화면을 갖춘 무료 도구로 자기 컴퓨터에서 목소리를 변환하거나 커버하거나 학습하려 하고, 이용 약관을 받아들이는 사람에게 맞습니다.",
          "유의할 점: 설치에 인터넷이 필요하고 적절한 GPU가 권장되며, 개인정보 처리방침이 없고, macOS 빌드가 공증되지 않았으며, 프로젝트 스스로 밝힌 대로 업데이트 속도가 느려졌고, 직접 테스트하지 않았습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[프로젝트 웹사이트](https://applio.org) — 기능과 다운로드.",
          "[다운로드 페이지](https://applio.org/download) — 플랫폼과 설치 파일.",
          "[보안 페이지](https://applio.org/security) — 로컬 우선 설명.",
          "[설치 문서](https://docs.applio.org/getting-started/installation) — 설정, 하드웨어, 네트워크 안내.",
          "[엔진 GitHub 저장소](https://github.com/IAHispano/Applio) — README, 라이선스, 릴리스.",
          "[이용 약관](https://github.com/IAHispano/Applio/blob/main/TERMS_OF_USE.md) — 허용되는 사용과 금지되는 사용.",
          "[Desktop 릴리스](https://github.com/IAHispano/Applio-App/releases) — 버전 1.1.1과 릴리스 노트."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 LLM 음성·오디오 도구 비교](/ko/power-local-llm/local-llm-voice-audio-compared) — 음성 도구를 나란히 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
